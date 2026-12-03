package org.villife.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.drawable.Icon;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.SystemClock;

import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

 * Нативная часть плеера: MediaSession (экран блокировки, гарнитура, Bluetooth),
 * уведомление с кнопками, аудиофокус и работа в фоне.
 * Состояние воспроизведения приходит из веб-плеера Villife, команды уходят обратно в него.
 */
public class PlaybackService extends Service {
    static final String CHANNEL = "playback";
    static final int NOTIF_ID = 1;
    static final String ACT_PREV = "org.villife.app.PREV";
    static final String ACT_PLAY = "org.villife.app.PLAY_PAUSE";
    static final String ACT_NEXT = "org.villife.app.NEXT";

    static PlaybackService instance;
    static String title = "", artist = "", artUrl = "";
    static boolean playing;
    static long posMs, durMs;

    private final Handler main = new Handler(Looper.getMainLooper());
    private MediaSession session;
    private NotificationManager nm;
    private AudioManager am;
    private AudioFocusRequest focusRequest;
    private boolean hasFocus, resumeOnGain, inForeground, receiverRegistered;
    private Bitmap art;
    private String artLoaded = "";
    private String shownTitle = "", shownArtist = "", shownArtUrl = "";

    static void update(Context ctx, String t, String a, String art, boolean isPlaying, long pos, long dur) {
        title = t == null ? "" : t;
        artist = a == null ? "" : a;
        artUrl = art == null ? "" : art;
        playing = isPlaying;
        posMs = pos;
        durMs = dur;
        if (instance != null) {
            instance.refresh();
        } else if (isPlaying) {
            Intent i = new Intent(ctx, PlaybackService.class);
            if (Build.VERSION.SDK_INT >= 26) ctx.startForegroundService(i); else ctx.startService(i);
        }
    }

    @Override
    public void onCreate() {
        super.onCreate();
        instance = this;
        nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        am = (AudioManager) getSystemService(AUDIO_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel(CHANNEL, "Воспроизведение",
                    NotificationManager.IMPORTANCE_LOW);
            ch.setShowBadge(false);
            ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(ch);
        }
        session = new MediaSession(this, "Villife");
        if (Build.VERSION.SDK_INT < 26) {
            session.setFlags(MediaSession.FLAG_HANDLES_MEDIA_BUTTONS
                    | MediaSession.FLAG_HANDLES_TRANSPORT_CONTROLS);
        }
        session.setCallback(new MediaSession.Callback() {
            @Override public void onPlay() { MainActivity.send("play"); }
            @Override public void onPause() { MainActivity.send("pause"); }
            @Override public void onSkipToNext() { MainActivity.send("next"); }
            @Override public void onSkipToPrevious() { MainActivity.send("prev"); }
            @Override public void onSeekTo(long pos) { MainActivity.send("seek:" + pos); }
            @Override public void onStop() { MainActivity.send("pause"); }
        });
        session.setActive(true);
        registerReceiver(noisy, new IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY));
        receiverRegistered = true;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        String action = intent == null ? null : intent.getAction();
        if (ACT_PREV.equals(action)) MainActivity.send("prev");
        else if (ACT_NEXT.equals(action)) MainActivity.send("next");
        else if (ACT_PLAY.equals(action)) MainActivity.send(playing ? "pause" : "play");
        refresh();
        if (!inForeground && !playing) {
            startForegroundCompat(buildNotification());
        }
        return START_NOT_STICKY;
    }

    private final BroadcastReceiver noisy = new BroadcastReceiver() {
        @Override public void onReceive(Context c, Intent i) {
            if (playing) MainActivity.send("pause");
        }
    };

    private final AudioManager.OnAudioFocusChangeListener focusListener = change -> {
        switch (change) {
            case AudioManager.AUDIOFOCUS_LOSS:
                hasFocus = false;
                resumeOnGain = false;
                MainActivity.send("pause");
                break;
            case AudioManager.AUDIOFOCUS_LOSS_TRANSIENT:
                hasFocus = false;
                resumeOnGain = playing;
                if (playing) MainActivity.send("pause");
                break;
            case AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK:
                MainActivity.send("duck:1");
                break;
            case AudioManager.AUDIOFOCUS_GAIN:
                hasFocus = true;
                MainActivity.send("duck:0");
                if (resumeOnGain) { resumeOnGain = false; MainActivity.send("play"); }
                break;
            default:
                break;
        }
    };

    private void requestFocus() {
        if (hasFocus) return;
        int r;
        if (Build.VERSION.SDK_INT >= 26) {
            if (focusRequest == null) {
                focusRequest = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                        .setAudioAttributes(new AudioAttributes.Builder()
                                .setUsage(AudioAttributes.USAGE_MEDIA)
                                .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC).build())
                        .setOnAudioFocusChangeListener(focusListener, main)
                        .build();
            }
            r = am.requestAudioFocus(focusRequest);
        } else {
            r = am.requestAudioFocus(focusListener, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN);
        }
        hasFocus = r == AudioManager.AUDIOFOCUS_REQUEST_GRANTED;
    }

    private void abandonFocus() {
        if (!hasFocus || resumeOnGain) return;
        if (Build.VERSION.SDK_INT >= 26) {
            if (focusRequest != null) am.abandonAudioFocusRequest(focusRequest);
        } else {
            am.abandonAudioFocus(focusListener);
        }
        hasFocus = false;
    }

    void refresh() {
        if (session == null) return;

        if (!artUrl.equals(shownArtUrl)) {
            shownArtUrl = artUrl;
            art = null;
            loadArt(artUrl);
        }
        if (!title.equals(shownTitle) || !artist.equals(shownArtist) || durMs > 0) {
            shownTitle = title;
            shownArtist = artist;
            MediaMetadata.Builder md = new MediaMetadata.Builder()
                    .putString(MediaMetadata.METADATA_KEY_TITLE, title)
                    .putString(MediaMetadata.METADATA_KEY_ARTIST, artist)
                    .putLong(MediaMetadata.METADATA_KEY_DURATION, durMs > 0 ? durMs : -1);
            if (art != null) md.putBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART, art);
            session.setMetadata(md.build());
        }
        long actions = PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE
                | PlaybackState.ACTION_PLAY_PAUSE | PlaybackState.ACTION_SKIP_TO_NEXT
                | PlaybackState.ACTION_SKIP_TO_PREVIOUS | PlaybackState.ACTION_SEEK_TO
                | PlaybackState.ACTION_STOP;
        session.setPlaybackState(new PlaybackState.Builder()
                .setActions(actions)
                .setState(playing ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED,
                        posMs, playing ? 1f : 0f, SystemClock.elapsedRealtime())
                .build());

        Notification n = buildNotification();
        if (playing) {
            requestFocus();
            startForegroundCompat(n);
        } else {
            if (inForeground) {
                stopForeground(STOP_FOREGROUND_DETACH);
                inForeground = false;
            }
            nm.notify(NOTIF_ID, n);
            abandonFocus();
        }
    }

    private void startForegroundCompat(Notification n) {
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                startForeground(NOTIF_ID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            } else {
                startForeground(NOTIF_ID, n);
            }
            inForeground = true;
        } catch (Exception ignored) { }
    }

    private Notification.Action action(int icon, String label, String act) {
        PendingIntent pi = PendingIntent.getService(this, act.hashCode(),
                new Intent(this, PlaybackService.class).setAction(act),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new Notification.Action.Builder(Icon.createWithResource(this, icon), label, pi).build();
    }

    private Notification buildNotification() {
        PendingIntent open = PendingIntent.getActivity(this, 0,
                new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26
                ? new Notification.Builder(this, CHANNEL) : new Notification.Builder(this);
        b.setSmallIcon(R.drawable.ic_stat_villife)
                .setContentTitle(title.isEmpty() ? "Villife" : title)
                .setContentText(artist)
                .setContentIntent(open)
                .setOngoing(playing)
                .setOnlyAlertOnce(true)
                .setShowWhen(false)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .addAction(action(android.R.drawable.ic_media_previous, "Назад", ACT_PREV))
                .addAction(playing
                        ? action(android.R.drawable.ic_media_pause, "Пауза", ACT_PLAY)
                        : action(android.R.drawable.ic_media_play, "Играть", ACT_PLAY))
                .addAction(action(android.R.drawable.ic_media_next, "Далее", ACT_NEXT))
                .setStyle(new Notification.MediaStyle()
                        .setMediaSession(session.getSessionToken())
                        .setShowActionsInCompactView(0, 1, 2));
        if (art != null) b.setLargeIcon(art);
        return b.build();
    }

    private void loadArt(final String url) {
        if (url == null || url.isEmpty() || url.equals(artLoaded)) return;
        new Thread(() -> {
            Bitmap bmp = null;
            try {
                HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
                c.setConnectTimeout(8000);
                c.setReadTimeout(8000);
                try (InputStream in = c.getInputStream()) {
                    Bitmap raw = BitmapFactory.decodeStream(in);
                    if (raw != null) {
                        int max = 640;
                        float k = Math.min(1f, max / (float) Math.max(raw.getWidth(), raw.getHeight()));
                        bmp = k < 1f ? Bitmap.createScaledBitmap(raw,
                                Math.round(raw.getWidth() * k), Math.round(raw.getHeight() * k), true) : raw;
                    }
                }
            } catch (Exception ignored) { }
            final Bitmap result = bmp;
            main.post(() -> {
                artLoaded = url;
                if (url.equals(artUrl)) {
                    art = result;
                    shownTitle = "";       // принудительно обновить метаданные с обложкой
                    refresh();
                }
            });
        }).start();
    }

    @Override
    public void onTaskRemoved(Intent rootIntent) {
        stopSelf();
        super.onTaskRemoved(rootIntent);
    }

    @Override
    public void onDestroy() {
        instance = null;
        playing = false;
        if (receiverRegistered) {
            try { unregisterReceiver(noisy); } catch (Exception ignored) { }
        }
        hasFocus = true;
        resumeOnGain = false;
        abandonFocus();
        if (session != null) { session.setActive(false); session.release(); session = null; }
        stopForeground(true);
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) { return null; }
}

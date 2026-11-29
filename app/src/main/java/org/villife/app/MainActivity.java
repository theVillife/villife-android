package org.villife.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Bitmap;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.CookieManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

public class MainActivity extends Activity {
    static final String HOME = "https://web.villife.org/";

    private WebView web;
    private View customView;
    private WebChromeClient.CustomViewCallback customViewCallback;
    private FrameLayout root;
    private boolean failed;
    private String tabbarJs;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        if (Build.VERSION.SDK_INT >= 33) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
        }

        tabbarJs = readAsset("tabbar.js") + "\n" + readAsset("fullplayer.js");

        root = new FrameLayout(this);
        root.setBackgroundColor(0xFF12140F);
        web = new WebView(this);
        web.setBackgroundColor(0xFF12140F);
        root.addView(web, new ViewGroup.LayoutParams(-1, -1));
        setContentView(root);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setUserAgentString(s.getUserAgentString() + " VillifeAndroid/0.1.1");

        web.addJavascriptInterface(new Object() {
            @android.webkit.JavascriptInterface
            public void setBars(final int color) {
                runOnUiThread(() -> {
                    getWindow().setStatusBarColor(color);
                    getWindow().setNavigationBarColor(color);
                });
            }
        }, "VillifeNative");

        CookieManager cm = CookieManager.getInstance();
        cm.setAcceptCookie(true);
        cm.setAcceptThirdPartyCookie(web, true);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                String scheme = u.getScheme() == null ? "" : u.getScheme();
                String host = u.getHost() == null ? "" : u.getHost();
                boolean isWeb = scheme.equals("http") || scheme.equals("https");
                // Сайт Villife и вход через Microsoft остаются внутри приложения.
                boolean inApp = host.equals("villife.org") || host.endsWith(".villife.org")
                        || host.equals("login.live.com")
                        || host.endsWith(".microsoftonline.com");
                if (isWeb && inApp) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, u));
                } catch (Exception ignored) { }
                return true;
            }

            @Override
            public void onPageStarted(WebView v, String url, Bitmap icon) {
                failed = false;
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                // Нижняя панель навигации: Домой, Поиск, Мои коллекции, Профиль.
                if (url != null && url.startsWith("https://web.villife.org") && tabbarJs != null) {
                    v.evaluateJavascript(tabbarJs, null);
                }
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) {
                    failed = true;
                    v.loadDataWithBaseURL(null, offlineHtml(), "text/html", "utf-8", null);
                }
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onShowCustomView(View view, CustomViewCallback cb) {
                if (customView != null) { cb.onCustomViewHidden(); return; }
                customView = view;
                customViewCallback = cb;
                root.addView(view, new ViewGroup.LayoutParams(-1, -1));
                web.setVisibility(View.GONE);
            }

            @Override
            public void onHideCustomView() {
                if (customView == null) return;
                root.removeView(customView);
                customView = null;
                web.setVisibility(View.VISIBLE);
                if (customViewCallback != null) customViewCallback.onCustomViewHidden();
            }
        });

        if (state != null) {
            web.restoreState(state);
        } else if (online()) {
            web.loadUrl(HOME);
        } else {
            failed = true;
            web.loadDataWithBaseURL(null, offlineHtml(), "text/html", "utf-8", null);
        }
    }

    private String readAsset(String name) {
        try (java.io.InputStream in = getAssets().open(name)) {
            java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream();
            byte[] buf = new byte[4096];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            return out.toString("UTF-8");
        } catch (Exception e) {
            return "";
        }
    }

    private boolean online() {
        ConnectivityManager cm = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
        NetworkInfo ni = cm == null ? null : cm.getActiveNetworkInfo();
        return ni != null && ni.isConnected();
    }

    private String offlineHtml() {
        return "<html><head><meta name='viewport' content='width=device-width,initial-scale=1'></head>"
                + "<body style='margin:0;background:#12140f;color:#fff;font-family:sans-serif;"
                + "display:flex;align-items:center;justify-content:center;height:100vh;text-align:center'>"
                + "<div><h2>Villife</h2><p style='color:#9aa0ab'>Нет подключения к интернету</p>"
                + "<a href='" + HOME + "' style='display:inline-block;padding:12px 24px;border-radius:99px;"
                + "background:#fff;color:#000;font-weight:700;text-decoration:none'>Повторить</a>"
                + "</div></body></html>";
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onStart() {
        super.onStart();
        stopService(new Intent(this, PlaybackService.class));
    }

    @Override
    protected void onStop() {
        super.onStop();
        // Держим процесс живым, чтобы музыка играла при свёрнутом приложении.
        try {
            Intent i = new Intent(this, PlaybackService.class);
            if (Build.VERSION.SDK_INT >= 26) startForegroundService(i); else startService(i);
        } catch (Exception ignored) { }
    }

    @Override
    public void onBackPressed() {
        if (customView != null) { web.getWebChromeClient().onHideCustomView(); return; }
        web.evaluateJavascript("(function(){return window.__vlCloseFull&&window.__vlCloseFull()?1:0})()", v -> {
            if ("1".equals(v)) return;
            if (web.canGoBack() && !failed) web.goBack();
            else moveTaskToBack(true);
        });
    }

    @Override
    protected void onDestroy() {
        stopService(new Intent(this, PlaybackService.class));
        if (web != null) { root.removeView(web); web.destroy(); }
        super.onDestroy();
    }
}

package com.example

import android.annotation.SuppressLint
import android.content.Context
import android.content.pm.ActivityInfo
import android.os.Build
import android.os.Bundle
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.util.Log
import android.view.ViewGroup
import android.webkit.ConsoleMessage
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat

class MainActivity : ComponentActivity() {

  companion object {
    private const val TAG = "PortalDominion"
  }

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
    enableEdgeToEdge()

    // Enable fullscreen immersive sticky mode for 3D action game
    val windowInsetsController = WindowCompat.getInsetsController(window, window.decorView)
    windowInsetsController.systemBarsBehavior =
      WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
    windowInsetsController.hide(WindowInsetsCompat.Type.systemBars())

    setContent {
      Box(
        modifier = Modifier
          .fillMaxSize()
          .background(Color(0xFF0B0E14))
      ) {
        GameWebViewContainer()
      }
    }
  }

  @SuppressLint("SetJavaScriptEnabled")
  @Composable
  private fun GameWebViewContainer() {
    val context = this@MainActivity

    val webView = remember {
      WebView(context).apply {
        layoutParams = ViewGroup.LayoutParams(
          ViewGroup.LayoutParams.MATCH_PARENT,
          ViewGroup.LayoutParams.MATCH_PARENT
        )

        setBackgroundColor(android.graphics.Color.parseColor("#0B0E14"))

        settings.apply {
          javaScriptEnabled = true
          domStorageEnabled = true
          databaseEnabled = true
          allowFileAccess = true
          allowContentAccess = true
          allowFileAccessFromFileURLs = true
          allowUniversalAccessFromFileURLs = true
          mediaPlaybackRequiresUserGesture = false
          loadWithOverviewMode = true
          useWideViewPort = true
          cacheMode = WebSettings.LOAD_DEFAULT
        }

        webChromeClient = object : WebChromeClient() {
          override fun onConsoleMessage(consoleMessage: ConsoleMessage?): Boolean {
            Log.d(TAG, "[WebView Console] ${consoleMessage?.message()} (line ${consoleMessage?.lineNumber()})")
            return true
          }
        }

        webViewClient = object : WebViewClient() {
          override fun onPageFinished(view: WebView?, url: String?) {
            super.onPageFinished(view, url)
            Log.i(TAG, "Portal Dominion game canvas initialized: $url")
          }
        }

        addJavascriptInterface(AndroidBridge(context, this), "AndroidBridge")
        loadUrl("file:///android_asset/game/index.html")
      }
    }

    DisposableEffect(webView) {
      onDispose {
        webView.stopLoading()
        webView.destroy()
      }
    }

    AndroidView(
      factory = { webView },
      modifier = Modifier.fillMaxSize()
    )
  }

  /**
   * Native bridge exposed to Portal Dominion web runtime for haptics, alerts, and AI
   */
  class AndroidBridge(private val context: Context, private val webView: WebView) {

    @JavascriptInterface
    fun vibrate(durationMs: Long) {
      try {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
          val vibratorManager =
            context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as? VibratorManager
          vibratorManager?.defaultVibrator?.vibrate(
            VibrationEffect.createOneShot(durationMs.coerceAtMost(500L), VibrationEffect.DEFAULT_AMPLITUDE)
          )
        } else {
          @Suppress("DEPRECATION")
          val vibrator = context.getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
          @Suppress("DEPRECATION")
          vibrator?.vibrate(durationMs.coerceAtMost(500L))
        }
      } catch (e: Exception) {
        Log.w(TAG, "Vibration failed: ${e.message}")
      }
    }

    @JavascriptInterface
    fun showToast(message: String) {
      webView.post {
        Toast.makeText(context, message, Toast.LENGTH_SHORT).show()
      }
    }

    @JavascriptInterface
    fun askGeminiOracle(query: String) {
      Log.d(TAG, "War Oracle query received: $query")
      // Web layer has high thinking fallback logic built-in
    }
  }
}

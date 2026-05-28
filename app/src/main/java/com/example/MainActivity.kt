package com.example

import android.app.AlertDialog
import android.os.Bundle
import android.webkit.ConsoleMessage
import android.webkit.JsResult
import android.webkit.JsPromptResult
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.EditText
import android.widget.FrameLayout
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import com.example.ui.theme.MyApplicationTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            MyApplicationTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    AndroidView(
                        modifier = Modifier.fillMaxSize(),
                        factory = { context ->
                            WebView(context).apply {
                                // Enable performance features, DOM storage (essential for localStorage), and JS
                                settings.apply {
                                    javaScriptEnabled = true
                                    domStorageEnabled = true
                                    databaseEnabled = true
                                    allowFileAccess = true
                                    allowContentAccess = true
                                    loadWithOverviewMode = true
                                    useWideViewPort = true
                                    mixedContentMode = WebSettings.MIXED_CONTENT_ALWAYS_ALLOW
                                    cacheMode = WebSettings.LOAD_DEFAULT
                                    textZoom = 100 // Disable system font sizing breaking the web layout
                                }
                                
                                // Keep any page navigations internal
                                webViewClient = object : WebViewClient() {
                                    override fun shouldOverrideUrlLoading(view: WebView, url: String): Boolean {
                                        return false
                                    }
                                }

                                // Map JS alerts and console output to native Android equivalents
                                webChromeClient = object : WebChromeClient() {
                                    override fun onConsoleMessage(consoleMessage: ConsoleMessage?): Boolean {
                                        android.util.Log.d(
                                            "WebConsole", 
                                            "[${consoleMessage?.messageLevel()}] ${consoleMessage?.message()} " +
                                            "(line ${consoleMessage?.lineNumber()} of ${consoleMessage?.sourceId()})"
                                        )
                                        return true
                                    }

                                    override fun onJsAlert(
                                        view: WebView?,
                                        url: String?,
                                        message: String?,
                                        result: JsResult?
                                    ): Boolean {
                                        if (isFinishing || isDestroyed) {
                                            result?.cancel()
                                            return true
                                        }
                                        AlertDialog.Builder(this@MainActivity)
                                            .setTitle("Notification")
                                            .setMessage(message)
                                            .setPositiveButton(android.R.string.ok) { _, _ -> result?.confirm() }
                                            .setCancelable(false)
                                            .show()
                                        return true
                                    }

                                    override fun onJsConfirm(
                                        view: WebView?,
                                        url: String?,
                                        message: String?,
                                        result: JsResult?
                                    ): Boolean {
                                        if (isFinishing || isDestroyed) {
                                            result?.cancel()
                                            return true
                                        }
                                        AlertDialog.Builder(this@MainActivity)
                                            .setTitle("Confirm")
                                            .setMessage(message)
                                            .setPositiveButton(android.R.string.ok) { _, _ -> result?.confirm() }
                                            .setNegativeButton(android.R.string.cancel) { _, _ -> result?.cancel() }
                                            .setCancelable(false)
                                            .show()
                                        return true
                                    }

                                    override fun onJsPrompt(
                                        view: WebView?,
                                        url: String?,
                                        message: String?,
                                        defaultValue: String?,
                                        result: JsPromptResult?
                                    ): Boolean {
                                        if (isFinishing || isDestroyed) {
                                            result?.cancel()
                                            return true
                                        }
                                        val input = EditText(this@MainActivity).apply {
                                            setText(defaultValue)
                                            setSingleLine(true)
                                        }
                                        val container = FrameLayout(this@MainActivity).apply {
                                            val padding = (16 * resources.displayMetrics.density).toInt()
                                            setPadding(padding, padding / 2, padding, padding / 2)
                                            addView(input)
                                        }
                                        AlertDialog.Builder(this@MainActivity)
                                            .setTitle(message ?: "Input Required")
                                            .setView(container)
                                            .setPositiveButton(android.R.string.ok) { _, _ ->
                                                result?.confirm(input.text.toString())
                                            }
                                            .setNegativeButton(android.R.string.cancel) { _, _ ->
                                                result?.cancel()
                                            }
                                            .setCancelable(false)
                                            .setOnCancelListener {
                                                result?.cancel()
                                            }
                                            .show()
                                        return true
                                    }
                                }

                                loadUrl("file:///android_asset/index.html")
                            }
                        }
                    )
                }
            }
        }
    }
}

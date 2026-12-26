# Doomscroller user guide

[Home](../README.md) · [Setup](#set-up-your-first-loop) · [Help](#troubleshooting) · [Verify APK](#verify-the-download)

## Install on Android

<img src="../assets/doomscroller.png" align="right" width="72" height="72" alt="Doomscroller launcher icon: a silver switch and arrow on black" />

**[Download v111](https://github.com/V4TIME/Swipen-doomscrollen/releases/download/v111/app-debug.apk)** for Android 8.0 or later. Choose `app-debug.apk` for the silver switch icon (19.36 MB, signed debug build).

On the [v111 release page](https://github.com/V4TIME/Swipen-doomscrollen/releases/tag/v111), `app-debug-original.apk` has the previous icon. You only need one APK. The ZIP and tar.gz archives contain the public repository files and cannot be installed on Android.

1. [Check the download](#verify-the-download), then open the APK from **Downloads**.
2. If Android asks, allow your browser or file manager to **Install unknown apps** from this source. You can turn this off again after installation.
3. Tap **Install**, then **Open**.

**Already using v111?** Open `app-debug.apk` and choose **Update** if prompted. Both builds use the same signing certificate and Android version number. Only the launcher artwork changed. If Android declines the update, you can keep the previous build. Uninstalling clears your local settings.

## Set up your first loop

[Try the floating pill in your browser](https://v4time.github.io/Swipen-doomscrollen/#demo) using three sample apps. Tap or swipe the pill to switch apps. Drag it vertically to move it. You can also use the arrow buttons.

1. Tap **Choose App 1** and select your browser. Choose a notes app for slot 2. **Search apps** accepts app names and package IDs.
2. Tap the minus button **⊖** beside slot 3 for a two-app loop. This button appears once you’ve picked two apps. For a three-app loop, choose a calculator instead.
3. Tap **Allow → Grant Overlay Permission**. In Android settings, enable **Appear on top** (also called **Display over other apps**) for Doomscroller, then return to the home screen in Doomscroller.
4. Tap **Continue** to open your browser. Swipe right on the pill to open your notes. Swipe right again to open the calculator if you added one, or to return to the browser. Swipe left to reverse direction.

To change the loop, tap a slot to replace an app or use **Add App** for up to 12 different apps. Move them up or down in **Settings → Apps & Order**. Android controls whether an app resumes its last screen or opens a new one.

## Fit the pill to your hand

Drag the pill up or down until it sits under your thumb. **Settings → Appearance → Center** puts it back in the middle. If the pill is hard to grab, increase **Thickness** and check the live preview.

| Setting | Range (default) |
| :--- | :--- |
| Opacity | 25–95% (70%) |
| Thickness | 14–24 dp (18 dp) |
| Height | 56–92 dp (72 dp) |

In **Gestures & Buttons**, a shorter swipe distance takes less movement:

| Preset | Swipe distance |
| :--- | :--- |
| High | 18 dp for short swipes. |
| Balanced | 26 dp, the default. |
| Firm | 40 dp to avoid accidental switches. |

Set **Swipe Distance** to any value from 16 to 56 dp. You can also disable **Tap Pill to Switch**, turn on **Prev / Next Mini Buttons**, or switch off **Haptic Feedback** and **Subtle UI Sounds** independently.

## Permissions

Doomscroller needs overlay access to show the pill while other apps are open. Notifications are optional. The APK has no internet permission and uses neither an Accessibility Service nor screen recording.

| Android setting or capability | What it does |
| :--- | :--- |
| Appear on top | Draws the right-edge pill over other apps. The overlay needs this permission. |
| Foreground service | Keeps the pill available while you use another app. **Stop** ends the service. |
| Notifications | Offers **Prev**, **Next** and **Stop** in the notification shade. On Android 13 or later, denying notifications hides these controls. |
| App visibility | Finds apps with a launcher entry so the picker can show their names and icons. |
| Vibration | Provides optional tactile feedback. |

To end a session, use **Stop** in the notification or disable **Show Floating Pill** in Settings. To revoke overlay access, open **Settings → Permissions → Appear on top** in Doomscroller and turn off the permission in Android.

## Troubleshooting

- **The file won’t install.** Check that the filename ends in `.apk`, the phone runs Android 8.0 or later and the [checksum matches](#verify-the-download). If Android reports a package conflict, check the installed app’s origin before removing anything.
- **Continue is disabled.** Each visible slot needs a different, launchable app. Pick two apps, remove extra empty slots and replace any disabled or unavailable apps.
- **The pill is missing.** Check **Appear on top** and **Show Floating Pill**. Try the launcher or another app: Android can hide overlays on sensitive screens.
- **Swipes don’t register.** Start on the pill. Try **High** sensitivity, a wider pill or the mini buttons.
- **Notification controls are missing.** On Android 13+, check **Settings → Permissions → Notifications**. You can still stop the pill in Doomscroller.
- **My selections disappear.** Reselect two apps, close and reopen Doomscroller, then check the list. If it resets, note whether other settings such as pill thickness also reset. The Android 16 Robolectric test environment lacked Android Keystore and returned empty slots instead of four saved apps. This hasn’t been confirmed on a physical phone.

If the problem persists, [check existing issues](https://github.com/V4TIME/Swipen-doomscrollen/issues) or [report a bug](https://github.com/V4TIME/Swipen-doomscrollen/issues/new?template=bug.yml). Include your Android version, phone model and the steps that triggered it. Remove personal details from screenshots and logs before posting.

## Verify the download

**In your browser:** Open the [APK checker](https://v4time.github.io/Swipen-doomscrollen/#verify) and choose your downloaded file. The browser calculates SHA-256 locally and tells you which v111 build matches. Your APK stays on your device.

### Manual verification

Download [SHA256SUMS](https://github.com/V4TIME/Swipen-doomscrollen/releases/download/v111/SHA256SUMS) for the checksums of both v111 APKs. Compare the SHA-256 for **your filename**. The value for the current `app-debug.apk` is:

```text
99dc16e0e22a1107c1f11d2db2c8ce8ae7051b86f80e0cc719ab0157701518c7
```

**On Android**, if your file manager shows SHA-256 in the file details, compare all 64 characters. Uppercase and lowercase letters are equivalent.

**On a computer**, open a terminal in the download folder and run the command for your system. Substitute `app-debug-original.apk` if you chose the previous icon.

- Linux: `sha256sum app-debug.apk`
- macOS: `shasum -a 256 app-debug.apk`
- Windows PowerShell: `(Get-FileHash .\app-debug.apk -Algorithm SHA256).Hash`

On Linux with GNU Coreutils, save `SHA256SUMS` beside the APK and run `sha256sum --check --ignore-missing SHA256SUMS` to check just the files you downloaded. Look for `app-debug.apk: OK` for the current build.

**If the checksum differs, don’t install the file.** Delete it and download it again from the [release page](https://github.com/V4TIME/Swipen-doomscrollen/releases/tag/v111).

## Build details

- **File:** `app-debug.apk` · 19,355,970 bytes
- **Package:** `com.aistudio.swipelauncher.krmxpt`
- **Version:** v111 on GitHub, `1.0.0` (code `1`) on Android
- **Build:** Debug · APK Signature Scheme v2
- **Android:** Requires 8.0 (API 26) or later, targets 16 (API 36)
- **Architectures:** `arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`

With Android SDK Build Tools, run `apksigner verify --print-certs app-debug.apk`. The **signing certificate SHA-256** is the same for both APKs. It identifies the signer and is different from the file checksum above.

```text
c32eab9666db3cd9c2ae98e6932f04ed082d989b73a13e8dfd20d864e1326f51
```

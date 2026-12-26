# Doomscroller user guide

[Overview](../README.md) · [Download v111](https://github.com/V4TIME/Swipen-doomscrollen/releases/download/v111/app-debug.apk) · [Troubleshooting](#troubleshooting)

## Install on Android

1. On a phone running Android 8.0 or later, open the [v111 release](https://github.com/V4TIME/Swipen-doomscrollen/releases/tag/v111) and choose **app-debug.apk** under **Assets**.
2. Open the downloaded APK. If Android asks, allow your browser or file manager to install apps from this source. You can turn that permission off again after installation.
3. Tap **Install** or **Update**, then **Open**. Look for **Doomscroller** with a silver switch and arrow on a black background.

## Set up your first loop

For a two-app loop, select a browser in the first slot and a notes app in the second. Remove the empty third slot. For a three-app loop, put a calculator in the third slot instead.

- Tap a slot to choose or replace an app. **Search apps** matches names and package IDs. Choose a different app for each slot.
- Use **Add App** to expand your list to 12. Open **Settings → Apps & Order** to move apps up or down.
- Tap **Allow** on the home screen, then **Grant Overlay Permission**. Android may call this setting **Display over other apps**. Allow it for Doomscroller, then return to the app.
- Tap **Continue**. The browser opens first. Swipe right on the pill to open Notes. With three apps, another right swipe opens Calculator. Swipe left to go back to Notes.

Android controls whether an app resumes its last screen or opens a new one.

## Fit the pill to your hand

Drag the pill vertically to rest under your thumb. **Settings → Appearance → Center** puts it back in the middle. Start with the default **70% opacity**, **18 dp thickness** and **72 dp height**. Increasing the thickness makes the pill easier to grab.

In **Gestures & Buttons**, a shorter swipe distance takes less movement:

| Preset | Distance | Try this when… |
| :--- | ---: | :--- |
| High | 18 dp | You have little room for a sideways swipe. |
| Balanced | 26 dp | You want the default distance. |
| Firm | 40 dp | Small movements accidentally switch apps. |

For precise control, use **Swipe Distance**. You can also disable **Tap Pill to Switch**, turn on **Prev / Next Mini Buttons**, or switch off **Haptic Feedback** and **Subtle UI Sounds** independently.

## Permissions

| Android setting or capability | What it does |
| :--- | :--- |
| Appear on top | Draws the right-edge pill over other apps. The overlay needs this permission. |
| Foreground service | Keeps the pill available while you use another app. **Stop** ends the service. |
| Notifications | Offers **Prev**, **Next** and **Stop** in the notification shade. On Android 13 or later, denying notifications hides these controls. |
| App visibility | Finds apps with a launcher entry so the picker can show their names and icons. |
| Vibration | Provides optional tactile feedback. |

To end a session, use **Stop** in the notification or disable **Show Floating Pill** in Settings. To revoke overlay access, open **Settings → Permissions → Appear on top** in Doomscroller and turn off the permission in Android.

## Troubleshooting

| Symptom | What to check |
| :--- | :--- |
| **Continue** is disabled | Every visible slot needs a different, launchable app. After choosing two, remove any extra empty slots. Replace apps that Android marks disabled or unavailable. |
| The pill is missing | Check **Appear on top** and **Show Floating Pill**. Try the launcher or another app: Android can suppress overlays on sensitive screens. |
| A swipe is hard to trigger | Start on the pill. Try **High** sensitivity, a wider pill, or the mini buttons. |
| Notification controls are missing | On Android 13+, check **Settings → Permissions → Notifications**. You can still stop the pill in Doomscroller. |
| My selections disappear | Reselect two apps, close and reopen Doomscroller, then check whether the list survives. One Android 16 Robolectric test restored empty slots instead of the four saved selections. This hasn't been confirmed on a physical phone. |

If you can reproduce a problem, [report it](https://github.com/V4TIME/Swipen-doomscrollen/issues/new?template=bug.yml) with the Android version, phone model and steps. Keep personal information out of public issues.

## Verify the download

| v111 | Value |
| :--- | :--- |
| File | `app-debug.apk` · 19,355,970 bytes |
| Package | `com.aistudio.swipelauncher.krmxpt` |
| Android version name / code | `1.0.0` / `1` |
| Build | Debug · APK Signature Scheme v2 |
| Minimum / target Android | 8.0 (API 26) / 16 (API 36) |
| Architectures | `arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64` |

Calculate the file's SHA-256 using `sha256sum app-debug.apk` on Linux, `shasum -a 256 app-debug.apk` on macOS or `Get-FileHash .\app-debug.apk -Algorithm SHA256` in PowerShell. For v111, the result should match:

```text
99dc16e0e22a1107c1f11d2db2c8ce8ae7051b86f80e0cc719ab0157701518c7
```

If it differs, discard the file and download it again from the [release page](https://github.com/V4TIME/Swipen-doomscrollen/releases/tag/v111).

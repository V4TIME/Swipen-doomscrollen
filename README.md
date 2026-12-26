<h1 align="center">
  <picture>
    <source media="(max-width: 640px)" srcset="assets/banner-small.webp" />
    <img src="assets/banner.webp" width="100%" alt="Doomscroller — swipe between apps on Android" />
  </picture>
</h1>

<p align="center">
  <a href="https://github.com/V4TIME/Swipen-doomscrollen/releases/download/v111/app-debug.apk"><img src="assets/download.svg" alt="Download Doomscroller v111 APK for Android" width="244" /></a>
  <br />
  <sub>Android 8.0+ · 19.36 MB · Signed debug build</sub>
</p>

<p align="center">
  <a href="https://v4time.github.io/Swipen-doomscrollen/#demo">Try the demo</a> ·
  <a href="https://v4time.github.io/Swipen-doomscrollen/#verify">Verify APK</a> ·
  <a href="docs/guide.md">Guide</a>
</p>

**Doomscroller** lets you switch between **2–12 Android apps** without opening Recents. Arrange them in a loop, then swipe on the floating pill at the right edge of your screen. Swipe right for the next app or left for the previous one.

<p align="center">
  <a href="assets/home.png"><img src="assets/home.webp" width="31%" alt="Home: choose apps for the starting slots or add more" /></a>
  <a href="assets/settings.png"><img src="assets/settings.webp" width="31%" alt="Settings: reorder apps and adjust the floating pill with a live preview" /></a>
  <a href="assets/permissions.png"><img src="assets/permissions.webp" width="31%" alt="Permissions: allow the overlay and choose whether to enable notifications" /></a>
  <br />
  <sub>Home · Settings · Permissions<br />Android 16 (Robolectric) · Tap to enlarge</sub>
</p>

## Try it with two apps

1. **Install** [app-debug.apk](https://github.com/V4TIME/Swipen-doomscrollen/releases/download/v111/app-debug.apk) and open Doomscroller.
2. **Choose two apps.** Put a browser in slot 1 and a notes app in slot 2. Tap the minus button **⊖** beside the empty third slot.
3. **Enable the pill.** Tap **Allow → Grant Overlay Permission**. Turn on **Appear on top** for Doomscroller in Android settings, then return and tap **Continue**.

The browser opens first. Swipe right on the pill to take a note, then swipe left to return to the browser.

## Controls

| On the pill | Action |
| :--- | :--- |
| Swipe right → | Next app. The last app wraps to the first. |
| Swipe left ← | Previous app. The first wraps to the last. |
| Tap | Next app. Turn off **Tap Pill to Switch** for swipes only. |
| Drag up or down | Move the pill within thumb reach. **Center** resets its position. |

Prefer buttons? Enable **Prev / Next Mini Buttons** in Settings. You can also [adjust the pill and swipe sensitivity](docs/guide.md#fit-the-pill-to-your-hand).

**To stop**, tap **Stop** in the notification or turn off **Settings → Show Floating Pill**.

## Privacy and release details

**Privacy.** Doomscroller works offline. The APK requests no internet permission, uses no Accessibility Service and does not record the screen. The app picker lists launchable apps. [Why the overlay is required](docs/guide.md#permissions).

**Build.** GitHub calls this release [v111](https://github.com/V4TIME/Swipen-doomscrollen/releases/tag/v111). Android shows **1.0.0** (build **1**). Both APKs have the same app code and signing certificate. Choose `app-debug.apk` for the silver switch icon. [Manual verification](docs/guide.md#verify-the-download).

**Test limitation.** The Android 16 simulator lacked Android Keystore, so the saved-app test returned empty slots. This needs a physical-device check. [Troubleshoot missing selections](docs/guide.md#troubleshooting) or [report a bug](https://github.com/V4TIME/Swipen-doomscrollen/issues/new?template=bug.yml).

---

<p align="center">
  <a href="https://github.com/V4TIME/Swipen-doomscrollen/issues">Issues</a> ·
  <a href="https://github.com/V4TIME/Swipen-doomscrollen/issues/new?template=feature.yml">Share an idea</a> ·
  <a href="https://github.com/V4TIME/Swipen-doomscrollen/releases">Releases</a>
</p>

Doomscroller is **closed source**. The [MIT license](LICENSE) covers the repository documentation. GitHub’s source archives contain the public website, docs, images and support files only.

<p align="center"><sub>നിങ്ങൾക്ക് ഒരു തലയിണ ഉണ്ടെങ്കിൽ ഈ ആപ്പ് ഉപയോഗിക്കുക</sub></p>

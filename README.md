<h1 align="center">
  <img src="assets/banner.svg" width="100%" alt="Doomscroller — switch Android apps with a swipe from the edge" />
</h1>

<p align="center">
  <strong><a href="https://github.com/V4TIME/Swipen-doomscrollen/releases/download/v111/app-debug.apk">↓ Download APK · v111</a></strong>
  &nbsp; · &nbsp; <a href="https://github.com/V4TIME/Swipen-doomscrollen/releases/tag/v111">Release notes</a>
  &nbsp; · &nbsp; <a href="docs/guide.md">User guide</a>
  &nbsp; · &nbsp; <a href="https://github.com/V4TIME/Swipen-doomscrollen/issues/new/choose">Feedback</a>
  <br />
  <sub>Android 8.0+ &nbsp; / &nbsp; 19.36 MB &nbsp; / &nbsp; Signed debug build</sub>
</p>

<img src="assets/doomscroller.png" align="left" width="68" height="68" alt="Doomscroller launcher icon: a silver switch and arrow on black" />

**Doomscroller** puts a small floating control on the right edge of your screen. Pick **2–12 apps** and set their order. Swipe right on the pill for the next app or left for the previous one. The list loops, so you can get back to the first app without opening Recents.

## Screenshots

<p align="center">
  <a href="assets/home.png"><img src="assets/home.png" width="32%" alt="Home: choose apps for three slots or add another slot" /></a>
  <a href="assets/settings.png"><img src="assets/settings.png" width="32%" alt="Settings: reorder apps and preview the pill’s opacity and thickness" /></a>
  <a href="assets/permissions.png"><img src="assets/permissions.png" width="32%" alt="Permissions: allow the overlay and choose whether to enable notifications" /></a>
  <br />
  <sub>Home · Settings · Permissions — rendered on Android 16 with Robolectric. Tap a screen to enlarge.</sub>
</p>

## Get started

1. **Install** `app-debug.apk` from [Releases](https://github.com/V4TIME/Swipen-doomscrollen/releases/tag/v111). Open **Doomscroller**.
2. **Choose your apps.** Fill the three starting slots, or pick two and remove the empty third slot. Use **Add App** for a longer list.
3. **Allow Appear on top** in Android settings. Return to Doomscroller and tap **Continue** to open your first app.

To stop switching, tap **Stop** in the notification or turn off **Settings → Show Floating Pill**.

## Controls

| On the pill | What happens |
| :--- | :--- |
| Swipe right → | Move to the next app. The last app wraps to the first. |
| Swipe left ← | Move back one app. The first wraps to the last. |
| Tap | Advance one app. Turn off **Tap Pill to Switch** if you prefer swipes only. |
| Drag up or down | Move the pill along the right edge. Use **Center** to reset it. |
| Tap the optional **‹** or **›** buttons | Switch apps without swiping. Enable **Prev / Next Mini Buttons** in Settings. |

## Make it yours

| Setting | Options |
| :--- | :--- |
| **Apps & Order** | Search by app or package name, replace a selection, move it up or down, or remove it. Each app gets one slot. |
| **Appearance** | Opacity from 25–95%, thickness from 14–24 dp and height from 56–92 dp. |
| **Swipe Sensitivity** | Choose **High**, **Balanced** or **Firm**, or set a custom distance from 16–56 dp. |
| **Feedback** | Toggle haptics and subtle UI sounds independently. |
| **Notification** | Use **Prev**, **Next** and **Stop** while the pill is active. Notifications are optional on Android 13+. |

## Privacy and permissions

Doomscroller works offline. The APK requests no internet permission, uses no Accessibility Service and does not record your screen. It looks up launchable apps to populate the picker and uses a foreground service to keep the pill visible. [See what each permission does](docs/guide.md#permissions).

## Downloads and support

- **v111** is the GitHub release label. Android displays **1.0.0** (build **1**). [Verify the APK](docs/guide.md#verify-the-download).
- **Known test issue:** one Android 16 simulation failed to restore a four-app list. [Troubleshooting](docs/guide.md#troubleshooting) covers missing selections and overlay controls.
- [Report a bug](https://github.com/V4TIME/Swipen-doomscrollen/issues/new?template=bug.yml) or [suggest a feature](https://github.com/V4TIME/Swipen-doomscrollen/issues/new?template=feature.yml).

Doomscroller is a **closed-source app**. The [MIT license](LICENSE) covers the documentation in this repository. GitHub’s automatic source archives contain the public repository files, not the Android project.

---

<p align="center"><sub>നിങ്ങൾക്ക് ഒരു തലയിണ ഉണ്ടെങ്കിൽ ഈ ആപ്പ് ഉപയോഗിക്കുക</sub></p>

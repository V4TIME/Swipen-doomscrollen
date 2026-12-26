const builds = [
  {
    size: 19355970,
    sha256: '99dc16e0e22a1107c1f11d2db2c8ce8ae7051b86f80e0cc719ab0157701518c7',
    label: 'the current v111 build with the silver switch icon'
  },
  {
    size: 19247710,
    sha256: '6be452db5241be77126d00649164bc9027ce3af1e2d1ddaee68b1c7aefbfb1c2',
    label: 'the v111 build with the previous icon'
  }
];

const input = document.querySelector('#apk');
const message = document.querySelector('#check-result');
const mismatch = 'This file does not match either v111 APK. Don’t install it. Download a fresh copy from the release page.';

async function checkApk(file) {
  if (!file) return '';
  const build = builds.find(item => item.size === file.size);
  if (!build) return mismatch;
  const hash = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
  const hex = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
  return hex === build.sha256 ? `SHA-256 matches ${build.label}.` : mismatch;
}

if (window.crypto?.subtle && File.prototype.arrayBuffer) {
  document.querySelector('#checker').hidden = false;
  input.addEventListener('change', async () => {
    const file = input.files[0];
    message.textContent = 'Checking the file…';
    let result;
    try {
      result = await checkApk(file);
    } catch {
      result = 'Couldn’t read this file. Choose it again or use manual verification.';
    }
    if (input.files[0] === file) message.textContent = result;
  });
}

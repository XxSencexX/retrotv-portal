# RetroTV Portal

RetroTV Portal is a small, remote-friendly launcher for legacy Apple TV setups.
It provides one simple home screen with links to YouTube, Discord, Instagram,
Facebook, and Friv, plus a local configuration file for adding more services.

## What this project can and cannot do

Apple TV 1st–3rd generation devices do not support modern tvOS apps, and they
do not have an official general-purpose web browser. This project is therefore
an **open-source portal layer**, not a jailbreak or a replacement for Apple's
firmware. It is intended to run on a compatible local web view, Kodi-style web
launcher, or companion device connected to the Apple TV.

Modern services can change their login, DRM, TLS, and browser requirements at
any time. RetroTV Portal does not bypass those protections or scrape content;
it opens the official web destinations.

## Run locally

Requires Node.js 18+.

```sh
npm start
```

Then open `http://localhost:8080` on the compatible client. To make it visible
to another device on the same network:

```sh
npm run start:lan
```

Use the computer's local IP address in the client browser.

## Included services

- YouTube
- Discord
- Instagram
- Facebook
- Friv

The app is deliberately dependency-free and uses large focusable tiles so it
can be operated with a directional remote or keyboard. Edit `public/apps.js`
to add or reorder services.

## Legacy Apple TV notes

- Apple TV 1st gen: use a jailbreak/media-center environment or a companion
  device; this portal cannot be installed as a native app.
- Apple TV 2nd/3rd gen: use a compatible jailbreak/media-center web launcher
  if available for your firmware.
- Apple TV HD/4K: a native tvOS port would be a separate project and requires
  the Apple developer toolchain.

## License

MIT


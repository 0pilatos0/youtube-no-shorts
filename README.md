# YouTube No Shorts

<img src="icons/icon128.png" width="64" align="right" alt="">

A small Chrome extension that removes YouTube Shorts from YouTube.

- Hides Shorts shelves on the home page, subscriptions, search and watch pages
- Hides individual Shorts mixed into feeds, search results and the sidebar next to a video
- Removes the "Shorts" link from the left menu and the Shorts tab on channel pages
- Opens `youtube.com/shorts/...` links in the normal video player

No permissions, no tracking. It's just a CSS file and a few lines of JavaScript.

## Install

1. Download this repo (**Code → Download ZIP**) and unzip it, or `git clone` it.
2. Go to `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the folder.
4. Reload any open YouTube tabs.

Works in other Chromium browsers too (Edge, Brave, Opera).

## Something still showing?

YouTube changes its page code from time to time. If some Shorts start appearing again, open an issue and say where you saw them, or add a selector to [`hide-shorts.css`](hide-shorts.css).

## License

MIT

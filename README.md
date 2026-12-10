<p align="center"><a href="https://github.com/any-listen/any-listen"><img height="110" src="./docs/images/header-logo.svg" alt="any-listen logo"></a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://github.com/any-listen/any-listen"><img height="86" src="./docs/images/header-name.svg" alt="any-listen name"></a></p>

<p align="center">A cross-platform private music playback service</p>

<br />

**English** | [简体中文](./docs/README_zh.md) | [繁體中文](./docs/README_zh-tw.md)

This project is under active development and currently provides both a **Desktop version** and a **Web service version**.

## Features

- Add and play local songs (standard playlists and local lists)
- Add and play songs stored on WebDAV (remote lists)
- Online song metadata matching (cover, lyrics; install the relevant extension via Extension Manager)
- Add and play online resources (playlists, charts; install the relevant extension via Extension Manager)
- Experimental audio effects
- Karaoke lyrics and title bar lyrics

## Desktop Version

Grab the latest release and install it from: [https://github.com/any-listen/any-listen-desktop/releases](https://github.com/any-listen/any-listen-desktop/releases)

## Web Version

You can deploy it directly to your server, or use Docker for deployment. See the [guide](./docs/docker-server.md) for deployment steps, environment variables, and build from source code.

## Music Downloads

Download online songs from any song list:

- Select songs and click the download button in the list header, or right-click one or more songs and choose **Download**. Only online songs can be downloaded; local songs are skipped.
- Downloading requires an extension that provides music URLs (install one from the Extension Manager first).

Configure downloads under **Settings → Download**:

- **Download save folder**: leave empty to use the default folder (the system Downloads folder on the desktop version, and the `download` folder under the app data directory for the Web version).
- **File naming**: choose **Song - Artist**, **Artist - Song**, or **Song only**; options are shown as readable labels.
- **Download quality**: an independent option with 128k (default), 320k, FLAC, FLAC 24-bit, Atmos, or Master. It no longer follows the **Preferred quality** under **Settings → Player**.
- **Concurrent download tasks**: 1, 2, 3 (default) or 5.

Open the **Download** page from the sidebar to view the progress percentage, file size, save path, speed and status of each task. You can pause/resume tasks, retry failed tasks, open the containing folder (desktop version, completed tasks only), remove tasks, or clear the whole list. Download tasks are persisted, and unfinished tasks continue after the app restarts.

## Cache Settings

On the desktop version, the cache folder can be changed under **Settings → Other → Cache folder**:

- Leave empty to use the default folder (`AnyListenDatas/cache` under the app data directory).
- Song/resource proxy cache is stored in `<cache folder>/proxy`.
- Chromium browser cache (`Cache`, `Code Cache`, `GPUCache`, and per-partition cover image caches under `Partitions`, etc.) is also moved to `<cache folder>/sessionData`.
- Resource cache migrates immediately after the folder is changed, while browser cache takes effect only after restarting the app. Existing cache files are moved to the new folder.

## Other Improvements

- Reading song metadata (title, artist, cover, etc.) from WebDAV remote lists no longer repeatedly requests or re-downloads whole songs: files that fail to parse are skipped for a short while and parsing has a size cap. Partial (Range) requests are hardened too—when a server ignores Range and returns the whole file, only the requested slice is kept locally.

## Contributing

PRs are welcome! To ensure your PR can be merged smoothly, please note the following:

- For PRs adding new features, it is recommended to create an Issue first to confirm the necessity of the feature.
- For PRs fixing bugs, please provide explanations and reproduction steps before and after the fix.
- For other types of PRs, please include appropriate explanations.

Steps to contribute:

1. Clone the repository and switch to the `dev` branch for development;
2. Submit your PR to the `dev` branch.

## License

This project is licensed under the Affero General Public License (AGPL) v3.0 with the following additional terms:

- Commercial use is strictly prohibited unless written permission is obtained from the original author.
- For full details, please refer to the [LICENSE file](./LICENSE).

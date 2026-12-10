<p align="center"><a href="https://github.com/any-listen/any-listen"><img height="110" src="./images/header-logo.svg" alt="any-listen logo"></a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://github.com/any-listen/any-listen"><img height="86" src="./images/header-name.svg" alt="any-listen name"></a></p>

<p align="center">一款跨平台的私人音樂播放服務</p>

<br />

[English](../README.md) | [简体中文](README_zh.md) | **繁體中文**

專案仍在積極開發中，目前提供 **桌面版** 與 **網頁版服務**。

## 特性

- 新增並播放本機歌曲（普通清單、本機清單）
- 新增並播放儲存在 WebDAV 的歌曲（遠端清單）
- 線上匹配歌曲資訊（封面、歌詞，需至擴充管理安裝對應擴充）
- 新增並播放線上資源（歌單、排行榜等，需至擴充管理安裝對應擴充）
- 實驗性音效
- 卡拉 OK 歌詞、標題列歌詞

## 桌面版

前往 Release 下載最新版本並安裝即可：[https://github.com/any-listen/any-listen-desktop/releases](https://github.com/any-listen/any-listen-desktop/releases)

## 網頁版

可以直接部署到伺服器，或使用 Docker 部署。部署流程、環境變數和原始碼編譯，詳見[部署指南](docker-server_zh-tw.md)。

## 下載功能

在任意歌曲清單中下載線上歌曲：

- 選取歌曲後點擊清單頂部的下載按鈕，或右鍵點擊一首/多首歌曲選擇「下載」。僅支援線上歌曲，本機歌曲不會被下載。
- 下載需要已安裝提供歌曲下載網址的擴充功能（可先在擴充管理中安裝）。

可在「設定 → 下載」中調整下載設定：

- **下載儲存目錄**：留空時使用預設目錄（桌面版為系統「下載」目錄，網頁版為應用程式資料目錄下的 `download` 目錄）。
- **檔案命名方式**：`%name% - %singer%`、`%singer% - %name%` 或 `%name%`。
- **同時下載任務數**：1、2、3（預設）或 5。
- 下載音質使用「設定 → 播放器」中設定的「優先音質」。

從側邊欄進入「下載」頁面即可查看各任務的進度、速度、已下載大小與狀態，並可暫停/繼續、重試失敗任務、開啟所在目錄（僅桌面版，且任務已完成）、移除任務或清空清單。下載任務會被儲存，未完成的任務在應用程式重新啟動後會繼續下載。

## 快取設定

桌面版可在「設定 → 其他 → 快取目錄」中變更快取目錄：

- 留空時使用預設目錄（應用程式資料目錄下的 `AnyListenDatas/cache`）。
- 歌曲/資源代理快取會存放在 `<快取目錄>/proxy`。
- Chromium 瀏覽器快取（`Cache`、`Code Cache`、`GPUCache`、`Partitions` 下的封面快取等）也會一併遷移到 `<快取目錄>/sessionData`。
- 修改後資源快取會立即遷移，瀏覽器快取需重新啟動應用程式後才會生效；原有快取檔案會被移動到新目錄。

## 貢獻

歡迎貢獻 PR。為了讓 PR 更順利合併，請留意以下事項：

- 對於新增新功能的 PR，建議在提交 PR 前先建立 Issue 進行說明，以確認該功能是否確實需要。
- 對於修復 bug 的 PR，請提供修復前後的說明及重現方式。
- 對於其他類型的 PR，則適當附上說明。

貢獻步驟：

1. 複製本倉庫並切換至 `dev` 分支開發；
2. 提交 PR 至 `dev` 分支。

## 授權

本專案基於 Affero 通用公共授權條款（AGPL）v3.0 並附加以下條款：

- 嚴禁商業用途，除非已獲得原作者書面許可。
- 完整細則請參閱 [LICENSE 文件](../LICENSE)。

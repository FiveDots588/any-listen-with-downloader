<p align="center"><a href="https://github.com/any-listen/any-listen"><img height="110" src="./images/header-logo.svg" alt="any-listen logo"></a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://github.com/any-listen/any-listen"><img height="86" src="./images/header-name.svg" alt="any-listen name"></a></p>

<p align="center">一款跨平台的私人音乐播放服务</p>

<br />

[English](../README.md) | **简体中文** | [繁體中文](README_zh-tw.md)

项目仍在积极开发中，目前提供 **桌面版** 与 **网页版服务**。

## 特性

- 添加并播放本地歌曲（普通列表、本地列表）
- 添加并播放存储于 WebDAV 的歌曲（远程列表）
- 在线匹配歌曲信息（封面、歌词等，需到扩展管理安装对应扩展）
- 添加并播放在线资源（歌单、排行榜等，需到扩展管理安装对应扩展）
- 实验性音效
- 卡拉 OK 歌词与标题栏歌词

## 桌面版

前往 Release 下载最新版本并安装即可：[https://github.com/any-listen/any-listen-desktop/releases](https://github.com/any-listen/any-listen-desktop/releases)

## 网页版

可以直接部署到服务器，或使用 Docker 部署。部署流程、环境变量和源码编译，详见[部署指南](docker-server_zh.md)。

## 下载功能

在任意歌曲列表中下载在线歌曲：

- 选中歌曲后点击列表顶部的下载按钮，或右键点击一首/多首歌曲选择「下载」。仅支持在线歌曲，本地歌曲不会被下载。
- 下载需要已安装提供歌曲下载地址的扩展（可先在扩展管理中安装）。

可在「设置 → 下载」中调整下载设置：

- **下载保存目录**：留空时使用默认目录（桌面版为系统「下载」目录，网页版为应用数据目录下的 `download` 目录）。
- **文件命名方式**：`%name% - %singer%`、`%singer% - %name%` 或 `%name%`。
- **同时下载任务数**：1、2、3（默认）或 5。
- 下载音质使用「设置 → 播放器」中设置的「优先音质」。

从侧边栏进入「下载」页面即可查看各任务的进度、速度、已下载大小与状态，并可暂停/继续、重试失败任务、打开所在目录（仅桌面版，且任务已完成）、移除任务或清空列表。下载任务会被保存，未完成的任务在应用重启后会继续下载。

## 缓存设置

桌面版可在「设置 → 其他 → 缓存目录」中变更缓存目录：

- 留空时使用默认目录（应用数据目录下的 `AnyListenDatas/cache`）。
- 歌曲/资源代理缓存会存放在 `<缓存目录>/proxy`。
- Chromium 浏览器缓存（`Cache`、`Code Cache`、`GPUCache`、`Partitions` 下的封面缓存等）也会一并迁移到 `<缓存目录>/sessionData`。
- 修改后资源缓存会立即迁移，浏览器缓存需重新启动应用后才会生效；原有缓存文件会被移动到新目录。

## 贡献代码

欢迎贡献 PR。为确保顺利合并，请注意以下几点：

- 对于添加新功能的 PR，建议在提交 PR 前先创建 Issue 进行说明，以确认该功能是否确实需要。
- 对于修复 bug 的 PR，请提供修复前后的说明及重现方式。
- 对于其他类型的 PR，则适当附上说明。

贡献步骤：

1. 克隆本仓库代码并切换至 `dev` 分支进行开发；
2. 提交 PR 至 `dev` 分支。

## 许可证

本项目基于 Affero 通用公共许可证（AGPL）v3.0 授权，并附加以下条款：

- 严禁商业用途，除非已获得原作者的书面许可。
- 有关完整细则，请参阅 [LICENSE 文件](../LICENSE)。

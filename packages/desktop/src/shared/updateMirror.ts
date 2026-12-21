import type { OutgoingHttpHeaders } from 'node:http'

import { formatExtensionGHMirrorHosts } from '@any-listen/common/tools'
import { GitHubProvider } from 'electron-updater/out/providers/GitHubProvider'

import { appState } from '@/app'

const repoOwner = 'FiveDots588'
const repoName = 'any-listen-with-downloader'

const rawVersionFileUrl = `https://raw.githubusercontent.com/${repoOwner}/${repoName}/feat/music-download/packages/desktop/publish/version.json`
const jsdelivrVersionFileUrls = ['https://cdn.jsdelivr.net', 'https://fastly.jsdelivr.net', 'https://gcore.jsdelivr.net'].map(
  (host) => `${host}/gh/${repoOwner}/${repoName}/packages/desktop/publish/version.json`
)

type GitHubProviderCtorArgs = ConstructorParameters<typeof GitHubProvider>
type GitHubProviderRuntimeOptions = GitHubProviderCtorArgs[2]
type UpdateCancellationToken = Parameters<GitHubProviderRuntimeOptions['executor']['request']>[1]
type GitHubUpdateInfo = Parameters<GitHubProvider['resolveFiles']>[0]

/**
 * 获取「设置 - 扩展设置 - GitHub 镜像」中配置的镜像地址（设置项：`extension.ghMirrorHosts`）
 */
export const getUpdateMirrorHosts = (): string[] => {
  return formatExtensionGHMirrorHosts(appState.appSetting['extension.ghMirrorHosts'].split('\n'))
}

/**
 * 将 GitHub 地址改写为镜像地址，镜像站点的地址格式为 `<镜像地址>/<GitHub 原始地址>`
 */
const buildMirrorUrl = (url: string, host: string) => `${host}/${url}`

/**
 * 获取 `version.json` 的请求地址列表，配置了镜像时优先请求镜像地址，未配置时保持原来的直连地址
 */
export const getUpdateVersionFileUrls = (): string[] => {
  return [
    ...getUpdateMirrorHosts().map((host) => buildMirrorUrl(rawVersionFileUrl, host)),
    rawVersionFileUrl,
    ...jsdelivrVersionFileUrls,
  ]
}

/**
 * 使用 GitHub 镜像的 electron-updater provider
 * 在 GitHub provider 的基础上把请求地址（release feed、`latest.yml`、安装包等）改写为镜像地址，
 * 镜像不可用时回退为原来的 GitHub 地址
 */
export class UpdateMirrorGitHubProvider extends GitHubProvider {
  private useMirror = true
  protected override async httpRequest(
    url: URL,
    headers?: OutgoingHttpHeaders | null,
    cancellationToken?: UpdateCancellationToken
  ): Promise<string | null> {
    const mirrorUrls = this.useMirror ? getUpdateMirrorHosts().map((host) => buildMirrorUrl(url.href, host)) : []
    if (!mirrorUrls.length) return super.httpRequest(url, headers, cancellationToken)
    let lastError: unknown
    for (const mirrorUrl of mirrorUrls) {
      try {
        return await super.httpRequest(new URL(mirrorUrl), headers, cancellationToken)
      } catch (err) {
        lastError = err
      }
    }
    try {
      return await super.httpRequest(url, headers, cancellationToken)
    } catch {
      throw lastError instanceof Error ? lastError : new Error(String(lastError))
    }
  }
  override async getLatestVersion() {
    // 每次检查都重新尝试镜像，避免上一次镜像失败后一直直连
    this.useMirror = true
    try {
      return await super.getLatestVersion()
    } catch (err) {
      if (!getUpdateMirrorHosts().length) throw err
      // 镜像不可用（请求失败或返回内容异常）时，改为直连 GitHub 重新检查
      this.useMirror = false
      return super.getLatestVersion()
    }
  }
  override resolveFiles(updateInfo: GitHubUpdateInfo) {
    const files = super.resolveFiles(updateInfo)
    const [mirrorHost] = this.useMirror ? getUpdateMirrorHosts() : []
    if (!mirrorHost) return files
    return files.map((file) => ({ ...file, url: new URL(buildMirrorUrl(file.url.href, mirrorHost)) }))
  }
}

export const updateFeedOptions = {
  provider: 'custom',
  updateProvider: UpdateMirrorGitHubProvider,
  owner: repoOwner,
  repo: repoName,
} as const

# dshm-stock-fund-preset

DSHM（DeepSeek Harness，鸿蒙手机端）的**本地 bundle patch 插件**：把「股票与基金分析助手（本机版）」
这个 agent preset 挂进 profile 的 **bundle 层**。

## 为什么需要它

同一份 preset 如果写进用户层 `$DSH_HOME/cordis.patch.yml`，会因为**用户层校验**（大段 preset +
嵌套 plugins）不过而触发启动守卫，把**整份** `cordis.patch.yml` 隔离成
`cordis.patch.yml.quarantine-<ts>`——一次性带走续写入口、工具行排版、记忆库指向、llm 预算等所有
home 层配置。

bundle patch 走 profile 的 `dsh.profile.bundles` 加载，**不参与用户层校验**，所以是这类大段
preset 的正确放法。

## 安装（DSHM 端侧）

```bash
# 用端侧安装通道（pnpm/npm 假壳会投递到 Host 进程内安装器）
pnpm add github.com/longb0522-gif/dshm-stock-fund-preset
# 装完重启 App，助手预设里会出现「股票与基金分析助手（本机版）」
```

> 注意：本仓库是 **private**。端侧安装通道不带 GitHub token，**从私有库直接安装会 401**。
> 私有库的用途是「可重装配份」；安装时请先把包放到
> `$DSH_HOME/profiles/<profile>/node_modules/dshm-stock-fund-preset/`，并在 profile `package.json`
> 的 `dsh.profile.bundles` 里追加 `"dshm-stock-fund-preset"`，然后重启。

## 内容

| 文件 | 作用 |
| --- | --- |
| `cordis.patch.yml` | bundle patch：`- insert:` 一行 `preset-stock-fund`，config 内含完整 persona 前缀与 plugin 清单 |
| `lib/index.js` | 空宿主半边（仅为让 Loader 能解析这个包） |
| `package.json` | `dsh.bundle.patch` 指向上面的 patch |

## 回滚

从 profile `dsh.profile.bundles` 删掉 `dshm-stock-fund-preset`，重启 App 即可；包目录可保留。

## 边界

- 只读数据源、不交易；股票工具是 profile 全局行，preset 只能做**行为约束**，不能做工具级权限隔离。
- preset 里 `tool-bash` 启用、`tool-pwsh` 禁用（openharmony 平台求值结果）。
- `workflow-ptc` / `tool-workflow` 保持禁用（端侧 spawn 被拒）。

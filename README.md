# ai-toolkit

[![Validate](https://github.com/xvyu666/ai-toolkit/actions/workflows/validate.yml/badge.svg)](https://github.com/xvyu666/ai-toolkit/actions/workflows/validate.yml)
[![Code License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)
[![Docs License: CC BY 4.0](https://img.shields.io/badge/docs-CC%20BY%204.0-lightgrey.svg)](LICENSE-DOCS)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

> 我的常用 AI 方案、Agent Skill 与插件集合，欢迎分享与共建。

**English** — A curated, open collection of AI solutions, agent skills, and plugins. Built for reuse, sharing, and co-creation. Most content is written in Chinese.

## 内容导航

| 分类 | 放什么 | 入口 |
| --- | --- | --- |
| **Skills** | 可被 AI Agent 加载的技能，每个条目包含 `SKILL.md`、脚本与参考资料 | [skills/](skills/) |
| **Plugins** | 需要安装的扩展，如 DeepSeek Harness（DSH）插件 | [plugins/](plugins/) |
| **Solutions** | AI 方案：提示词、工作流、操作手册与示例 | [solutions/](solutions/) |
| **Templates** | 新增条目的模板，复制即用 | [templates/](templates/) |
| **Docs** | 分类命名、脱敏与版权、投稿指南 | [docs/](docs/) |

## 快速开始

- **使用 Skill**：把 `skills/<name>/` 整个目录复制到你的 Agent 技能目录（例如 `~/.agents/skills/`，Windows 为 `%USERPROFILE%\.agents\skills\`），或按你所用 Agent 的说明安装。
- **使用 Plugin**：进入 `plugins/<name>/`，按该条目 README 的「安装」步骤操作。
- **使用 Solution**：打开 `solutions/<name>/README.md`，按步骤与提示词使用。
- **新增条目**：复制 [templates/](templates/) 中对应模板，按 [docs/如何新增条目.md](docs/如何新增条目.md) 操作。

## 收录条目

> 首批条目正在整理中。欢迎通过 [Issue](https://github.com/xvyu666/ai-toolkit/issues) 推荐或自荐，也欢迎直接提 PR。

### Skills

| 名称 | 一句话简介 | 标签 | 状态 |
| --- | --- | --- | --- |

### Plugins

| 名称 | 一句话简介 | 适用平台 | 状态 |
| --- | --- | --- | --- |

### Solutions

| 名称 | 一句话简介 | 标签 | 状态 |
| --- | --- | --- | --- |

## 仓库结构

```text
ai-toolkit/
├─ skills/            # Agent Skills
├─ plugins/           # 插件
├─ solutions/         # AI 方案
├─ templates/         # 条目模板
├─ docs/              # 规范与指南
├─ scripts/           # 仓库校验脚本
└─ .github/           # Issue / PR 模板与 CI
```

## 贡献

欢迎一切形式的共建：新增条目、改进文档、报告问题、修正错别字。

1. 阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 与 [docs/脱敏与版权清单.md](docs/脱敏与版权清单.md)；
2. 按 [templates/](templates/) 准备内容，并更新对应索引表；
3. 本地运行 `node scripts/validate.mjs`；
4. 提交 Pull Request。

## 许可证

本仓库采用双许可证；条目内另有 `LICENSE` 或明确声明的，以条目声明为准：

- **代码**：`plugins/`、`scripts/`、`.github/` 及 `skills/` 中的脚本代码，适用 [MIT License](LICENSE)。
- **文档与方案**：`docs/`、`solutions/`、`skills/` 中的说明文档，适用 [CC BY 4.0](LICENSE-DOCS)。

转载、改编或再分发时请保留署名、出处与许可证声明。

## 声明

- 本仓库只收录自研或许可证明确允许再分发的内容；引用第三方作品时保留出处与协议。
- 仓库内容按「现状」提供，使用前请自行评估适用性与风险。
- 如你是权利人，认为本仓库内容侵犯了你的权益，请提 Issue 联系处理。

# Skills

可被 AI Agent 直接加载的技能。每个条目一个目录，核心文件是 `SKILL.md`。

## 索引

| 名称 | 一句话简介 | 标签 | 适用平台 | 状态 | 许可证 |
| --- | --- | --- | --- | --- | --- |

> 首批条目正在整理中。新增条目请复制 [templates/skill](../templates/skill/) 并更新本表。

## 如何使用

1. 打开条目目录，阅读 `SKILL.md` 中的说明与前置条件。
2. 把整个目录复制到你的 Agent 技能目录，例如 `~/.agents/skills/`（Windows 为 `%USERPROFILE%\.agents\skills\`）。
3. 重启或刷新 Agent，确认技能已被加载。

不同 Agent 的技能目录与加载方式可能不同，请以你所用工具的文档为准。

## 收录标准

- 自研或许可证明确允许再分发；
- 不含密钥、个人路径与隐私数据；
- `SKILL.md` 的 `description` 写清「做什么」与「何时使用」；
- 目录名与 `name` 一致，使用英文 kebab-case。

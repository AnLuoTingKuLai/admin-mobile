# AGENTS.md

本项目使用 `.agents/rules/` 目录管理 AI 编码规则。所有 AI 编码助手均通过本文件了解项目约定。

当前项目是 uni-app（Vue 3）+ TypeScript + Vite 的跨端移动端客户端，主要使用 Pinia、`pages.json`、`@dcloudio/uni-ui` 和本地 `src/components/common` 的 `ad-*` 组件。

## 规则索引

| 规则文件 | 说明 | 适用范围 |
|----------|------|----------|
| [Vue 规则](./.agents/rules/vue.md) | Vue 3 + TypeScript 开发规则（组件、响应式、组合式函数、页面路由、表单） | Vue / TS 文件 |
| [系统规则](./.agents/rules/system.md) | 项目概述、通用开发规则、目录结构、常用命令、API 约定 | 所有文件 |
| [组件规则](./.agents/rules/components.md) | 组件拆分原则、命名规范、easycom 与 `ad-*` 约定 | 组件文件 |
| [样式规则](./.agents/rules/styling.md) | 样式组织、移动端布局、SCSS 写法 | 样式文件 |
| [格式规则](./.agents/rules/format.md) | 代码风格、命名约定、ESLint 配置 | 源文件 |
| [注释规则](./.agents/rules/comments.md) | 注释原则；配置常量命名见 format.md | 源文件 |
| [Git 规则](./.agents/rules/git.md) | 提交格式、分支命名、协作规范 | 所有文件 |
| [安全规则](./.agents/rules/security.md) | 密钥管理、请求鉴权、输入验证 | 所有文件 |

## 阅读顺序

0. **首次使用**：先读 `system.md`，了解项目基本约束
1. **写 Vue / TypeScript 代码前**：读 `vue.md`
2. **写具体模块前**：根据当前任务选择对应规则文件
 - 写组件 / 写页面 → `components.md`
 - 写样式 → `styling.md`
 - 写 API / 工具函数 → `format.md`
 - 改登录 / 请求 / 环境变量 → `security.md`
3. **涉及 Git 操作前**：先读 `git.md`，禁止自动提交

## 核心原则（速查）

- 沟通语言：中文
- 最小改动：不修改无关代码、不删注释、不升级依赖
- 代码胜文档：代码与文档冲突时以代码为准
- 不过度设计：写当前需求的最简代码
- 配置型常量（选项列表、静态映射等）使用全大写下划线
- 新代码使用 Vue 3 Composition API 和 `<script setup lang="ts">`
- 新逻辑不使用 mixin，优先抽成组合式函数
- 不新增未明确要求的依赖、框架或 UI 组件库

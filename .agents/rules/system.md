---
description: "项目概述、通用开发规则与常用命令"
globs: **/*
alwaysApply: true
---

# 通用规则与项目描述

## 项目定位

- 本项目是基于 uni-app（Vue 3）、TypeScript 和 Vite 的跨端移动端客户端，当前主要面向 H5 与微信小程序。
- 新代码使用 Vue 3 Composition API（优先 `<script setup>`）和 Pinia。
- 页面与分包由 `src/pages.json` 管理，不使用 Vue Router。
- UI 优先使用 `@dcloudio/uni-ui`、uni-app 内置组件和本地 `src/components/common` 的 `ad-*` 组件，不随意引入新的 UI 依赖。

## 工作方式

- 沟通使用简体中文。
- 先读当前文件和相关调用点，再修改代码。
- 保持最小改动，不做无关重构，不升级依赖。
- 代码与文档冲突时，以代码和实际配置为准。
- 发现范围外问题时只说明风险，不擅自扩大修改范围。

## 目录结构

```text
src/
├── api/                  # 请求初始化、接口模块、接口类型
├── assets/               # 图片、字体、主题与公共样式
├── components/           # 公共组件与业务组件
├── config/               # 运行配置、城市等静态数据
├── constants/            # 常量与映射
├── hooks/                # 组合式函数
├── pages/                # 主包页面
├── packageCommon/        # 公共分包页面
├── static/               # 运行时可按 URL 访问的静态资源
├── stores/               # Pinia 状态模块
├── types/                # 跨模块共享类型
└── utils/                # 通用工具函数
```

## 运行环境

- Node.js 建议 18+ / 20+；包管理以 Yarn 1.x 和 `yarn.lock` 为准。
- 环境变量按项目分目录，当前项目为 `env/admin/env.dev`、`env/admin/env.test`、`env/admin/env.prod`；启动脚本通过 `--mode` 带上项目名（如 `devadmin`）。
- 不要擅自切换 npm、pnpm 或更新锁文件策略。

## 常用命令

- 本地开发：`yarn dev` / `yarn dev:h5-admin`
- 微信小程序开发：`yarn dev:mp-weixin-admin`
- 测试构建：`yarn test:h5-admin` / `yarn test:mp-weixin-admin`
- 生产构建：`yarn build:h5-admin` / `yarn build:mp-weixin-admin`

## 修改原则

- 修改公共接口、页面路由、状态、请求封装、登录逻辑前，必须先检查引用。
- 不新增未明确要求的功能、兜底逻辑或第三方依赖；错误应在靠近源头的位置暴露。
- 不为了“更优雅”引入额外抽象，除非能明确减少重复或降低复杂度。
- 禁止嵌套三元表达式（如 `const a = b ? c : d ? e : f`）；单层三元允许，多分支改用 `if/else`、映射对象或提取为函数/计算属性。
- 配置型常量（选项列表、静态映射等）使用全大写下划线命名，详见 `format.md`。
- 不自动提交 Git；用户明确要求提交时再提交，详见 `git.md`。
- 密钥与环境变量规范见 `security.md`。

## 验证原则

- 涉及页面、组件、路由、状态、构建配置时，交付前按改动范围做必要验证。
- 配置文件和构建脚本变更后，至少执行对应构建命令。
- 只改 Markdown 规则文件时，做路径和 UTF-8 内容检查即可。

## API 模块约定

- API 请求逻辑放在 `src/api/modules/*.ts`。
- 接口入参/出参类型放在 `src/api/types/*Api.ts`，不要与模块代码混写。
- 页面私有类型可放在对应页面目录。
- 请求统一走现有封装（`src/api/init.ts`、`uni.$mq.http`），不要在页面里直接发起裸请求。
- 当前部分接口仍返回本地 mock（如首页 `ticketApi.getList`），改真实请求前不要把 mock 逻辑散落到页面组件。

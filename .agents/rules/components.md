---
description: "组件规则描述"
globs: src/**/*.vue, src/components/**/*
alwaysApply: false
---

# 组件开发和使用规则

## 依赖规则

组件开发必须同时遵循以下规则文件：

- **格式规则**：`format.md`（缩进、命名、导入、TypeScript、Vue 规范）
- **样式规则**：`styling.md`（scoped 样式、组件库样式覆盖）
- **备注规则**：`comments.md`（文件头、分区标题、模板注释、JSDoc）

## 基本原则

- 新组件用 Vue 3 Composition API + `<script setup>`。
- 组件职责单一：页面组件管业务流程，公共组件管复用展示/交互。
- 公共 UI 优先复用 `src/components/common` 下已有 `ad-*` 组件，以及 `@dcloudio/uni-ui`。
- `ad-*` 组件通过 `pages.json` 的 easycom 自动引入，模板中直接使用，无需手动 import。
- 不用 mixin。旧代码已有 mixin 保留，新逻辑抽成 composable。
- 不提前抽象，有明确复用场景再抽取。

## 命名与目录

- 页面放 `src/pages` 或分包目录（如 `src/packageCommon/pages`），通用组件放 `src/components`。
- `src/components/common` 下组件目录与文件使用 `ad-` 前缀，例如 `ad-nav/ad-nav.vue`。
- 页面私有子组件放当前页面的 `components` 目录，不污染全局。
- 跨文件复用类型放同级 `types.ts`；Vue 组件 Props 类型放在当前 `.vue` 文件内。
- 文件名遵循目录已有风格。

## Props 与事件

遵循 `format.md` 中的「Props 与事件」和「`types.ts`、`index.ts` 与 `index.vue` 分工」规范。

## 模板与逻辑

- 模板保持简洁，复杂条件/过滤/格式化放计算属性或函数。
- 列表渲染必须提供稳定且唯一的 `key`。
- 异步逻辑明确加载态和错误态，不用无意义 fallback 掩盖真实错误。
- 事件处理函数命名表达意图，模板不写大段内联逻辑。

## 样式

遵循 `styling.md` 规范。

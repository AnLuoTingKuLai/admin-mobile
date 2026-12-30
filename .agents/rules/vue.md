---
description: "Vue 3 + TypeScript 开发规则"
globs: **/*.vue, **/*.ts, src/hooks/**/*.ts, src/stores/**/*.ts
alwaysApply: false
---

# Vue 3 开发规则

## 组件

- 组件优先使用 `<script setup lang="ts">`，避免 Options API。
- 组件职责单一，逻辑复杂时抽组合式函数。
- 模板保持简洁，复杂条件/过滤/格式化放计算属性或函数。
- Props / Emits 的类型声明、默认值与 `v-model` 约定遵循 `format.md` 的「Props 与事件」。
- 页面模板使用 uni-app 组件（如 `view`、`text`、`image`、`scroll-view`），不要按 PC DOM 标签习惯写 `div` / `span`。

## 响应式

- `ref` 用于基础值和需要整体替换的引用；`reactive` 仅用于属性稳定的复杂对象。
- `computed` 表达派生状态，不用 watcher 做同步计算。
- `watch` 只处理副作用，例如请求、缓存、外部事件同步。
- 解构 reactive 对象用 `toRefs`。
- 生命周期钩子只放与生命周期强相关的逻辑，业务流程拆到函数或组合式函数。
- 页面生命周期优先使用 uni-app 钩子（如 `onLoad`、`onShow`、`onHide`）。

## 组合式函数

- 可复用逻辑放 `src/hooks`，命名使用 `useXxx`。
- 组合式函数要暴露清晰输入和输出，不直接依赖页面内部变量。
- 涉及副作用的组合式函数要在内部处理清理逻辑，例如事件监听、定时器、订阅。
- 不新增 mixin；旧 mixin 只在明确需要改造时再迁移。

## TypeScript

- 页面、组件、组合式函数、状态模块都要保持明确类型，不用隐式 `any` 糊过去。
- 优先使用 `interface` 描述对象结构；简单联合类型、字面量类型可使用 `type`。
- `ref` 初始值不能准确推断时，显式写出类型；组件实例、定时器等容易推断错的值必须显式标注。
- 共享类型放在对应模块附近；跨模块复用时再提取到 `src/types` 或模块 `types.ts`。
- 善用类型推断，不过度注解。

## 状态管理

- 全局状态用 Pinia，按模块拆分 store，目录为 `src/stores`。
- Store 用 setup 语法 + 类型推导。

## 路由与页面

- 新增页面必须同步改 `src/pages.json`（主包 `pages` 或分包 `subPackages`）。
- 跳转使用 `uni.navigateTo` / `uni.redirectTo` / `uni.switchTab` / `uni.reLaunch`，或项目封装 `uni.$mq.route`。
- 页面参数从 `onLoad` 的 options 读取。
- tabBar 页面走 `switchTab`，不要用 `navigateTo` 打开。

## API 与数据

- 请求参数、响应数据、列表项、分页结构都要有类型定义，存放位置见 `system.md`「API 模块约定」。
- 不在页面里直接拼复杂请求结构，优先放到 API 模块或工具函数。
- 后端字段如果命名不符合前端规范，只在接口边界处理，业务层尽量使用清晰命名。

## 性能与模板

- 长列表优先用现有分页方案（如 `z-paging`），避免一次渲染过多节点。
- `v-show` 用于频繁切换，`v-if` 用于条件渲染。
- 列表必加稳定且唯一的 `key`，不要用 index。

## 表单

- `v-model` 绑定响应式数据。
- 提交时显示 loading，错误信息及时提示用户。

## 移动端页面

- 页面结构优先服务移动端：导航、列表、表单、底部操作区层次清楚。
- 注意安全区、自定义导航栏和 tabBar 占位，避免内容被遮挡。
- 点击热区足够大，文案考虑换行和溢出。

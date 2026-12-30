# 公共图片说明

本目录存放系统页面当前用到的公共图片，先放本地，便于联调。

页面运行时按 URL 访问的图片走 uni-app 静态目录 `src/static`，环境变量 `APP_IMAGE_DOMAIN=/static`。`concatWebPic('/common/xxx')` 会拼成 `/static/common/xxx`。

## 图片备注

| 文件 | 用途 | 原引用位置 |
| --- | --- | --- |
| `location.png` | 地图定位标记 | `packageCommon/pages/mapPage` |
| `userAvatarDefault.png` | 我的页默认头像 | `pages/my/myPage` |
| `bg1.jpg` | 页面预加载背景图 | `components/preloadFile` |
| `nav_bac.png` | 导航栏背景图 | `components/common/ad-nav`、`components/preloadFile` |
| `image1.png` | 首页影票卡片海报，当前 mock 先统一用这张 | `pages/home/components/ticketCardList` |

缺省图 `common/defaultDiagram/recommend.png`、`search.png`、`cinema.png` 原远程地址返回 404，本次未能下载。

开发有 OSS 的时候需要把图片抽离到 OSS。

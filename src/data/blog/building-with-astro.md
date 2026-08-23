---
title: 用 Astro 搭建一座自己的数字储物柜
description: 记录静态博客的技术选择、内容组织方式和部署思路。
publishedAt: 2026-08-20
category: 技术学习
tags:
  - Astro
  - 前端
  - Markdown
featured: true
---

Astro 很适合内容型网站：页面默认生成静态 HTML，只在需要互动的位置加载 JavaScript。

## 为什么选择静态博客

- 页面加载快
- Markdown 文章容易长期保存
- 不需要维护数据库
- 可以部署到 GitHub Pages

```ts
const message = "Hello, Huiii's Blog";
console.log(message);
```

这是一篇示例文章，用于展示代码块与文章目录。

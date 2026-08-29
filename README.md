# Huiii's Blog

一个使用 Astro、Markdown/MDX 和 Pagefind 构建的个人博客。网站采用互动储物柜首页，包含文章、分类、标签、归档热力图、项目、关于和全文搜索。

## 本地开发

依赖和缓存都保存在项目所在的 D 盘目录中：

- 依赖：`D:\Desktop\huiii_blog\node_modules`
- pnpm 仓库：`D:\Desktop\huiii_blog\.pnpm-store`
- npm 缓存：`D:\Desktop\huiii_blog\.npm-cache`
- Playwright 浏览器：`D:\Desktop\huiii_blog\.playwright-browsers`

```bash
pnpm install
pnpm dev
```

常用检查命令：

```bash
pnpm test
pnpm check
pnpm build
pnpm preview
```

## 写一篇文章

在 `src/data/blog/` 新建 Markdown 或 MDX 文件。生活随笔不必填写技术文章才需要的字段；最小内容如下：

```md
---
title: 一篇生活随笔
publishedAt: 2026-08-24
category: 生活随笔
---

正文写在这里。
```

可选字段包括 `description`、`updatedAt`、`tags`、`cover`、`draft` 和 `featured`。设置 `draft: true` 后文章不会公开，也不会点亮写作热力图。同一天发布多篇文章时，热力格颜色会更亮。

## 手动连接 GitHub 并部署

以下操作需要你亲自在终端和 GitHub 网页完成，本项目不会自动创建仓库或推送代码。

1. 在 GitHub 新建一个空仓库，不要勾选自动创建 README。
2. 在项目目录执行：

   ```bash
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   git push -u origin main
   ```

3. 打开仓库的 `Settings → Pages`，将 `Build and deployment` 的 `Source` 设为 `GitHub Actions`。
4. 打开 `Actions`，等待“部署到 GitHub Pages”工作流变为绿色。
5. 首次部署先使用 GitHub Pages 默认地址验证网站。部署成功后，在仓库 `Settings → Variables and secrets → Actions` 新建变量 `SITE_URL`，值填写你的 Pages 地址，例如 `https://你的用户名.github.io`。
6. 如果仓库不是 `你的用户名.github.io`，还需要把 `astro.config.mjs` 的 `base` 设置为 `/仓库名`；具体示例见 Astro 官方文档。
7. 确认默认地址运行正常后，再到域名服务商配置 DNS，并在 GitHub `Settings → Pages → Custom domain` 填写你的新域名，DNS 生效后开启 `Enforce HTTPS`。

当前版本不包含任何 `CNAME` 文件，也不绑定旧域名。等你确定新域名后，再添加 `public/CNAME` 并将 `site` 改为新域名，同时移除 `base`。

官方参考：[Astro 的 GitHub Pages 部署指南](https://docs.astro.build/en/guides/deploy/github/) 和 [GitHub 自定义域名说明](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site)。

## 更新网站

以后每次完成一个模块或较大的修改后提交并推送：

```bash
git add .
git commit -m "用中文概述本次修改"
git push
```

推送到 `main` 后，GitHub Actions 会自动重新构建并发布网站。

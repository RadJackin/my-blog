---
title: '搭建个人博客：从零开始的第一步'
description: '记录我用 Astro 搭建个人博客的完整过程——从选择工具到第一篇上线文章'
pubDate: 2026-07-22
tags: ['博客', 'Astro', '前端入门']
---

## 为什么想要一个博客？

刚开始学编程的时候，我每天被大量的信息淹没——HTML、CSS、JavaScript、Git、命令行…每次学到新东西，过两天就忘了。后来我发现，**写下来是最好的记忆方式**。

这就是我搭建这个博客的原因。

## 我选了 Astro

在决定用什么搭博客之前，我查了很多资料。最终选了 **Astro**，原因很简单：

1. **默认输出纯 HTML** —— 没有 JavaScript 也能正常显示，加载飞快
2. **用 Markdown 写文章** —— 不需要学模板语言，写 `.md` 文件就行了
3. **部署免费** —— 可以部署到 Cloudflare Pages 或 GitHub Pages，一分钱不花

## 这个博客的结构

现在这个博客还很简单，只有几个页面：

```
my-blog/
├── src/
│   ├── pages/
│   │   ├── index.astro      ← 首页（文章列表）
│   │   ├── about.astro      ← 关于我
│   │   └── blog/
│   │       └── [...slug].astro  ← 文章详情页
│   ├── layouts/
│   │   └── BaseLayout.astro ← 全局布局（导航、底部）
│   ├── components/
│   │   └── BlogCard.astro   ← 文章卡片组件
│   └── content/
│       └── blog/            ← 📝 所有文章都在这里
├── astro.config.mjs
└── package.json
```

## 怎么发布新文章？

超级简单，只需要两步：

1. 在 `src/content/blog/` 目录下新建一个 `.md` 文件
2. 在文件头部写上标题、日期、标签：

```markdown
---
title: '我的文章标题'
description: '文章简介'
pubDate: 2026-07-22
tags: ['标签1', '标签2']
---

这里是正文内容…
```

然后运行 `npm run dev`，刷新浏览器就能看到新文章了！

## 接下来要学的东西

- [ ] 把博客部署到 Cloudflare Pages，让全世界都能访问
- [ ] 添加 RSS 订阅
- [ ] 学习 CSS 让博客更好看
- [ ] 写一篇关于 Git 基础的文章
- [ ] 写一篇关于 Markdown 语法的文章

---

> 这篇文章是我搭建博客的起点。回头看的时候，希望能看到一路的成长 🌱

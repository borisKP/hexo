<div align="center">

# Boris 的备份库房

**Stay Hungry, Stay Foolish.**

一个用 Hexo 搭建、托管在 GitHub Pages 的个人博客，主要记录 macOS、NAS、VPS 与各种折腾笔记。

[![Site](https://img.shields.io/badge/site-boriskp.github.io-blue.svg)](https://boriskp.github.io/)
[![Hexo](https://img.shields.io/badge/Hexo-8.1.2-0e83cd.svg)](https://hexo.io/)
[![NexT](https://img.shields.io/badge/theme-NexT%208.29.0-green.svg)](https://theme-next.js.org/)
[![License](https://img.shields.io/badge/license-CC%20BY%204.0-orange.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Platform](https://img.shields.io/badge/platform-GitHub%20Pages-lightgrey.svg)](https://pages.github.com/)

</div>

---

## 📖 简介

本仓库是博客 **Boris 的备份库房** 的 Hexo 源码，静态站点托管在 [boriskp.github.io](https://boriskp.github.io/)。

博客始于 2019 年，定位是「另一个鸡蛋篮子」——把平时折腾 macOS、群晖 NAS、VPS、Hexo 建站等过程中踩过的坑和解决办法记录下来，既做备份，也方便有需要的人搜索到。

- **在线站点**：https://boriskp.github.io/
- **源码仓库**：https://github.com/borisKP/hexo
- **静态站点仓库**：https://github.com/borisKP/boriskp.github.io
- **内容许可**：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（署名即可转载）

---

## 🚀 快速开始

### 本地预览

```bash
git clone https://github.com/borisKP/hexo.git
cd hexo
npm install
npx hexo server
```

浏览器打开 `http://localhost:4000` 即可预览。

### 生成静态文件

```bash
npx hexo clean
npx hexo generate
```

生成结果在 `public/` 目录。部署时把该目录内容同步到 `boriskp.github.io` 仓库即可。

> **提示**：主题为 NexT 8.29.0，与 Hexo 8 搭配时需要 `@next-theme/plugins` 依赖（已写入 `package.json`）。修改主题或依赖后建议先 `hexo clean` 再生成，避免缓存残留。

### 新建文章

```bash
npx hexo new "文章标题"
```

然后在 `source/_posts/` 下编辑生成的 Markdown 文件。

---

## 📁 目录结构

```
hexo/
├── _config.yml            # 站点配置（标题、URL、主题等）
├── source/
│   ├── _posts/            # 文章 Markdown 源文件
│   ├── about/             # 关于页面
│   ├── blog-images/       # 文章配图（本地图片）
│   └── _data/             # 自定义数据（如有）
├── themes/
│   └── next-reloaded/     # NexT 主题（定制版）
├── scripts/               # Hexo 扩展脚本
├── package.json           # 依赖清单
└── README.md
```

---

## 🛠 技术栈

| 组件 | 版本 / 说明 |
| --- | --- |
| Hexo | 8.1.2 |
| NexT 主题 | 8.29.0（`next-reloaded` 定制版） |
| Node.js | 22.x |
| 托管 | GitHub Pages |
| 渲染 | hexo-renderer-marked / ejs / stylus |
| 图片 | 本地存放于 `source/blog-images/` |

---

## 📝 更新目录

> 以下保留原仓库的更新记录，并补充至 2026 年最新条目。

### 2026 年

- 12-06 把 MacBook 触控板变成一台电子秤——TrackWeight 翻译改造日志
- 12-06 Hexo 升级至 8.1.2，NexT 主题升级至 8.29.0
- 12-06 切换 CC BY 4.0 许可并完善文章版权声明

### 2021 年

- 07-10 非常好用的 Homebrew 图形化管理软件Cakebrew
- 07-05 安装brew的终极解决方法
- 07-04 关于我使用的MacBook Air M1的软件
- 01-01 听冀西南林路行(2020总结)有感

### 2020 年

- 10-09 群晖套件的离线安装与降级--含Transmission3.0降级至Transmission2.94
- 10-08 ESXi下OpenWRT/LEDE启动报错(对象类型需要托管的 I/O)
- 10-01 一款好用的通用Adobe授权激活工具 for Mac
- 09-14 macOS打开软件提示损坏/打不开/系统权限不足的解决方法(附Catalina系统目录写入权限的姿势)
- 09-07 SSRSpeed-基于Shadowsocks(R)的批量测速工具
- 09-07 git上传代码失败，报警正在向当前仓库加载另一个远程仓库的解决办法
- 09-03 群晖DSM系统获取root权限
- 09-01 hexo版本更新报错： "external_link"
- 09-01 解决Github打不开问题
- 08-28 LSI 9217-8i HBA阵列卡 介绍 以及 卡刷 IT/IR 模式
- 08-17 用hexo搭建github博客详细全图解-转自简书
- 更新最新版next主题

### 2019 年

- 08-27 BT种子获取更多连接的方案（增加trackerslist）
- 08-08 从广州火车站到广州南站的路书
- 08-05 更换电脑后继续更新HEXO博客的办法

### 更早

- 08-04 什么是VPS？多种VPS类型又该怎么选？
- 08-04 控制你的VPS
- 08-03 使用transmission命令行工具集直接制作种子的方法
- 08-03 代码高亮插件Prismjs
- 08-03 Linux Shell基础命令-----vim
- 08-03 缩略的网站标志(角标)的制作--Favicon.ico
- 08-03 关于我经常使用的图床
- 08-03 让你的网站加速-CDN网络服务cloudflare
- 08-03 再见或再也不见---记readfree的告别
- 08-03 给你的wordpress主题自由添加顶端页面加载进度条
- 08-03 揭开PT的真实面纱–PT（Private Tracker）萌新到小白的过程

---

## 🤝 贡献

这是个人博客仓库，一般不接受文章投稿。如果你发现文章中有错误、失效链接或技术问题，欢迎通过 [Issues](https://github.com/borisKP/hexo/issues) 指出，或 Fork 后提交 PR 修正。

---

## 📄 许可

博客文章内容采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可，转载请注明出处。代码部分遵循所用开源组件各自的许可协议。

---

## 🙏 致谢

- [Hexo](https://hexo.io/) — 博客框架
- [NexT](https://theme-next.js.org/) — 主题
- [GitHub Pages](https://pages.github.com/) — 静态托管

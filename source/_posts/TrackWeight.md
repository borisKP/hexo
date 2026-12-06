---
title: 把 MacBook 触控板变成一台电子秤——TrackWeight 翻译改造日志
date: 2026-12-06 10:30:00
tags:
- macOS
- GitHub
- AI
- 翻译
categories:
- 折腾笔记
---

![封面](/blog-images/00-cover.png)

某天在 GitHub 闲逛，刷到了 [KrishKrosh/TrackWeight](https://github.com/KrishKrosh/TrackWeight)。这东西挺有意思——把 MacBook 的触控板变成一台精密电子秤，靠的是 Force Touch 压力传感器，配合 Open Multitouch Support 库读出压力数据，能精确到克。作者脑洞确实大，项目挂了 9.2k star。

<!--more-->

唯一的问题：界面是纯英文的。

用着总觉得别扭，就萌生了翻译的念头。这一折腾，从 8 月拖到 12 月，中途换了模型，最后弄出了一个自己还算满意的版本。记录一下过程。

## 一、缘起：8 月 25 日的第一次翻译

那天用腾讯的 WorkBuddy，配当时的 hy3 模型，动手做第一版翻译。

目标不复杂：界面全翻成中文，关于页署上 aibanana，打包成一个能跑的 DMG。真正麻烦的是工程层面的坑：

- **SPM 拉不下来**。WorkBuddy 自己的沙箱不允许嵌套 `sandbox-exec`，依赖解析全挂。索性把 SPM 整个拿掉，Open Multitouch Support 的 Swift 封装并进主 target，底层 OC 框架单独编译成 arm64 + x86_64 的通用框架，丢进 `VendorFrameworks/` 本地链接。
- **签名**。没有开发者证书，只能 ad-hoc 签，再在 entitlements 里把 `disable-library-validation` 打开。
- **`#Preview` 报错**。这玩意会触发沙箱里的 SwiftUI 宏插件，全删了事。
- **一个验证上的坑**。别拿"连续字节"去搜编译后二进制里的中文——Swift 会把短字符串内联进指令流，字面量被操作码打断，连续搜索会误报"找不到"。当时 6 个字符串被误判，其实界面显示得好好的。

最后产出了一个能用的中文版 DMG。但说实话，hy3 那一版翻得比较生硬，细节也没顾上，凑合能用而已。就先搁那了。

## 二、转折：12 月 5 日又折腾了一次

昨天心血来潮，换了 hy4-flash，重新搞了一遍。

这次不只是翻译，干脆当成二次创作来做。翻译质量、交互细节、功能设计、对外发布，一口气理顺。中间大致是这么几步：

### 1. 先把基础体验修好

首页那句副标题老是被截断——SwiftUI 里长文本即使套了 `.frame(maxWidth:)` 也还是按单行排版，改成两条文本、加 `.fixedSize` 强制换行才解决。另外「开始」按钮经常被挤出窗口，元凶是三个贪婪的 `Spacer` 加过大 spacing，换成 `ScrollView` + 有限 spacing 就稳了。

先看看当时修好的样子：

![中文首页](/blog-images/01-home-chinese-v11.png)

### 2. Fork 仓库，搭多语言架构

Fork 到 [borisKP/TrackWeight](https://github.com/borisKP/TrackWeight)，加了一个 `LocalizationManager.swift`，把所有界面文案收进"语义键 → 文案"的语言表里。视图里统一用 `loc.t("...")` 取值，以后要加语言，只往表里加一条，界面代码一行都不用动。关于页也重新设计了，署名 aibanana，注明 AI 翻译。

核心代码长这样：

![多语言核心代码](/blog-images/07-code-localization.png)

一开始只做了英文和中文：

![英文原版首页](/blog-images/02-home-english.png)

### 3. Release 是空的

Fork 完发现 Releases 里空空如也。查了下，这不是哪里操作错了——GitHub 的 Fork 本来就不复制 Release 和它的附件，只复制 tag。于是自己打包，建了第一个 Release：`20251205-i18n`。

### 4. 一轮轮打磨

后面是几轮密集修改，每轮都是先本地编译、截图看过，再决定要不要传上去。

- **跟随系统语言不生效**。原因是 App 没带 `.lproj` 本地化包时，`Locale.current` 只会返回开发语言 en。改成读 `AppleLanguages` / `preferredLanguages`。
- **扩到 18 种语言，加阿拉伯语 RTL**。每种语言 54 个语义键，一个不缺。阿拉伯语靠 `layoutDirection` 自动镜像布局，截图看过，按钮和图标左右翻转都对：

![阿拉伯语 RTL 界面](/blog-images/03-home-arabic-rtl.png)

- **调试控制台弹性布局**，小窗口下也能自适应。
- **最大重量警告**。翻了原作者的 Issue #33，他说听人测到过 8kg 左右，没有官方精确值。就做了个可复用的 `WarningBanner`，首页、称重、引导、设置四处统一放提示。

![警告横幅](/blog-images/06-warning-banner.png)

- **重量单位换算**。加了 `WeightUnitManager`，克、千克、盎司、磅、市斤都支持，底层统一按克存，显示时再换算。
- **v1.1 精修**。警告上限改成约 3.5kg 的保守值，横幅重新美化，单位附带专业换算说明（查过中山市政府计量科普、国家市场监管总局的资料），版本号提到 1.1。

称重界面最终是这样：

![称重界面](/blog-images/05-weighing-page.png)

### 5. 正式发布

文档全部改成中英双语，文件名用英文的 `Multilingual Edition`，把调试过程中的那些反反复复都抹掉，正式发 v1.1。

## 三、成果

代码仓库：https://github.com/borisKP/TrackWeight

v1.1 下载：https://github.com/borisKP/TrackWeight/releases/tag/v1.1

现在这个版本：18 种界面语言加跟随系统，应用内随时切；简体中文完整翻译，阿拉伯语 RTL 镜像；最大重量警告约 3.5kg；克/千克/盎司/磅/市斤换算，附专业说明；首页和调试控制台的布局问题都修了；README 和升级报告是中英双语。

`TrackWeight-Multilingual-v1.1.dmg` 大约 1.2MB，Universal 双架构（x86_64 + arm64），CRC 和代码签名都校验过。老版本 Release 留着没删，两个版本并存。

## 四、给原作者留了个言

用别人的开源项目，总该有点表示。在原仓库提了 [Issue #74](https://github.com/KrishKrosh/TrackWeight/issues/74)，说明这个 Fork 的情况，也讲了想 PR 的意思——愿意拆成小 PR、按维护者的意见调整、最终决定尊重对方。同时把几处局限也写清楚了：除中文外的语种是 AI 翻的、警告值不是官方标定、构建方式那块不打算往上游推。

能不能合并随缘吧。原仓库 16 个月没更新，攒了 12 个没合并的 PR。就算不合并，这个 Fork 自己能用，也够了。

## 五、一点感想

同一个项目，8 月和 12 月各做一次，换了个模型，效果完全不是一回事。

hy3 那版"有点傻，凑合能用"；hy4-flash 这次，从翻译到功能、从布局到发布，基本到了自己想要的样子。工具的进化速度，确实快。

说到底，一开始只是想"看得懂"，后来变成"用得顺手"，最后干脆做成"别人也能用的版本"。从一个英文界面到一个 18 语言的多语言版，中间隔着的不是代码量，是工具进步，再加上一点点不肯将就。

以上。

*写于 2026/12/06*

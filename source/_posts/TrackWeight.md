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

我在 GitHub 上找东西时碰到 [KrishKrosh/TrackWeight](https://github.com/KrishKrosh/TrackWeight)。它把 MacBook 的触控板当成电子秤来用：Force Touch 压力传感器负责采集压力，Open Multitouch Support 负责读取数据，读数可以到克级。项目已经有 9.2k star，这个想法很少见。

<!--more-->

界面只有英文。

我用起来有点别扭，就动了翻译的念头。事情从 8 月拖到 12 月，中间换过一次模型，也改了不少代码，才有了一个自己愿意拿来用的版本。记录一下过程。

## 一、缘起：8 月 25 日的第一次翻译

8 月 25 日，我用腾讯 WorkBuddy 和当时的 hy3 模型做了第一版翻译。

目标很简单：界面改成中文，关于页署上 aibanana，再打出一个能运行的 DMG。麻烦都在工程细节：

- **SPM 拉不下来**。WorkBuddy 的沙箱不允许嵌套 `sandbox-exec`，依赖解析直接失败。我去掉 SPM，把 Open Multitouch Support 的 Swift 封装并进主 target，底层 OC 框架单独编译成 arm64 + x86_64 的通用框架，放到 `VendorFrameworks/` 做本地链接。
- **签名**。没有开发者证书，只能用 ad-hoc 签名，再在 entitlements 里打开 `disable-library-validation`。
- **`#Preview` 报错**。这个宏会触发沙箱里的 SwiftUI 宏插件，删掉就能继续编译。
- **验证上的坑**。别拿“连续字节”去搜编译后的二进制中文。Swift 会把短字符串内联进指令流，字面量被操作码打断，连续搜索会误报“找不到”。当时有 6 个字符串被误判，界面其实显示正常。

那版打出了一个能用的中文版 DMG。hy3 的译文比较生硬，细节也没来得及修，我先把它放着。

## 二、转折：12 月 5 日又折腾了一次

12 月 5 日，我又想起这个项目，换成 hy4-flash 重做了一遍。

这次我把它当成一次小改版来做，译文、交互、功能和发布流程一起处理。

### 1. 先把基础体验修好

首页副标题总被截断。SwiftUI 里的长文本套上 `.frame(maxWidth:)` 仍按单行排版，我拆成两条文本，再用 `.fixedSize` 强制换行。“开始”按钮也常被挤出窗口，三个贪婪的 `Spacer` 和过大的 spacing 是原因。改成 `ScrollView`，限制 spacing 后，窗口缩小时也能正常显示。

当时的首页如下：

![中文首页](/blog-images/01-home-chinese-v11.png)

### 2. Fork 仓库，搭多语言架构

我把仓库 Fork 到 [borisKP/TrackWeight](https://github.com/borisKP/TrackWeight)，新增了 `LocalizationManager.swift`。所有界面文案都放进“语义键 → 文案”的语言表，视图统一通过 `loc.t("...")` 取值。增加语言只改语言表，视图代码不用动。关于页重新做过，署名 aibanana，并标明使用了 AI 翻译。

核心代码如下：

![多语言核心代码](/blog-images/07-code-localization.png)

初版只放了英文和中文：

![英文原版首页](/blog-images/02-home-english.png)

### 3. Release 是空的

Fork 完，Releases 还是空的。GitHub 的 Fork 不会复制 Release 及附件，只会复制 tag。我自己打包，创建了第一个 Release：`20251205-i18n`。

### 4. 一轮轮打磨

我改了几轮。每轮都先本地编译，截图检查通过才上传。

- **跟随系统语言不生效**。App 没带 `.lproj` 本地化包时，`Locale.current` 会返回开发语言 en。代码改成读取 `AppleLanguages` / `preferredLanguages`。
- **扩到 18 种语言，加阿拉伯语 RTL**。每种语言都有 54 个语义键。阿拉伯语用 `layoutDirection` 自动镜像布局，截图里的按钮和图标左右翻转正常：

![阿拉伯语 RTL 界面](/blog-images/03-home-arabic-rtl.png)

- **调试控制台弹性布局**。小窗口也能自适应。
- **最大重量警告**。我翻了原作者的 Issue #33。原作者提到有人测到过约 8kg，但没有给出官方精确值。我做了一个可复用的 `WarningBanner`，放在首页、称重、引导和设置页。

![警告横幅](/blog-images/06-warning-banner.png)

- **重量单位换算**。增加 `WeightUnitManager`，支持克、千克、盎司、磅和市斤。程序内部统一按克保存，显示时再换算。
- **v1.1 精修**。警告上限改成约 3.5kg 的保守值，横幅重新美化，单位旁边补上专业换算说明，版本号提到 1.1。

称重界面如下：

![称重界面](/blog-images/05-weighing-page.png)

### 5. 正式发布

文档改成中英双语，DMG 文件名统一为英文的 `Multilingual Edition`。调试阶段留下的临时内容清掉后，发布 v1.1。

## 三、元旦再升级：v1.2

1 月 1 日，又做了 v1.2，这次集中在交互和视觉：

- **6 种称重动画**。数字、压缩条、柱状、雷达、极简、原版秤体六种样式，设置里随时切换，老粉还能切回原版秤的样子。
- **提示音**。接近 3.5kg 上限时响一声提醒，设置里可以关掉。
- **称重算法修正**。v1.1 的读数其实包含手指自身的压力，v1.2 改成扣除手指基线，只算放在触控板上的物品——这才是电子秤该有的语义。所以同一件东西，v1.2 显示的克数会比 v1.1 小一些，不是秤坏了，是读数更准了。
- **设置页补全本地化**。上一版有两条漏翻的英文（控制中心副标题、状态徽章），这次 18 种语言全部补齐。
- **发布更规范**。Release 附件附带 `SHA256SUMS.txt`，下载后可以自己校验文件完整性；README 也补上了首次打开时绕过 Gatekeeper 的具体步骤。

`TrackWeight-Multilingual-v1.2.dmg` 约 2.1MB，Universal 双架构。v1.2 下载：https://github.com/borisKP/TrackWeight/releases/tag/v1.2

## 四、成果

代码仓库：https://github.com/borisKP/TrackWeight

当前最新版本 v1.2，旧版 v1.1 Release 保留，两个版本并存。

v1.2 提供 18 种界面语言，支持跟随系统语言，也能在应用内切换。简体中文完整翻译，阿拉伯语支持 RTL 镜像。6 种称重动画和提示音可选，最大重量警告约 3.5kg，单位支持克、千克、盎司、磅和市斤，旁边附了换算说明。设置页全本地化，README 和升级报告提供中英双语。

## 五、给原作者留了个言

我在原仓库开了 [Issue #74](https://github.com/KrishKrosh/TrackWeight/issues/74)，说明这个 Fork 的情况，也提到愿意提交 PR。代码可以拆成小 PR，按维护者意见调整，是否合并由对方决定。帖子里写了几处限制：中文以外的语种由 AI 翻译，警告值没有官方标定，构建方式也不准备往上游推。

原仓库已经 16 个月没有更新，还有 12 个 PR 没合并。能不能合并就交给维护者决定。Fork 自己能用，我也会继续维护。

## 六、一点感想

同一个项目，我在 8 月和 12 月各做了一次，换了模型，结果差别很大。

hy3 那版“有点傻，凑合能用”。hy4-flash 这次，翻译、布局、功能和发布流程都达到我想要的程度。

这次改完，我更在意的是留下能复用的东西：语言表、单位换算、警告横幅都独立出来，后面接着改也不用从头翻一遍。

以上。

*写于 2026/12/06，2027/01/01 补记 v1.2*

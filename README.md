# 浮游纪 · 生命起源

[在线游玩](https://fuzzylogic112.github.io/pelagia-origins/) · [Windows x64 免安装版](https://github.com/FuzzyLogic112/pelagia-origins/releases/latest) · [原版 HTML 沙盒](https://fuzzylogic112.github.io/pelagia-origins/classic.html)

![自由沙盒实机](play.png)

用一条礁墙隔开两片海域，改变其中一侧的温度，在物种树上寻找分化的后代。游戏使用 Godot 4.8，模拟由玩家设备执行，无需账号、API 密钥或付费模型。

**第一次玩**　选择「创造世界 → 单一始祖」，用 20× 或「推演」观察一百天。点选个体，查看亲代、后代和性状变化。播放中可以造陆、投喂、引入居民，也能发起有对照组的气候实验。Esc 返回，空格暂停，右方向键走一天。

**实验范围**　21 项性状和 12 个行为权重随繁殖遗传。与本支始祖的归一化性状均方根差异连续三代超过 0.115 后，后代会加入相近子分支或建立新物种。光合、滤食、杂食与捕食是营养策略。该分类和实验均为虚构游戏规则。单一世界有数量和记录上限，物种没有预设进化路线。

**平台**　建议横屏，使用支持 WebGL 2 的浏览器。首次加载需下载运行时。桌面与网页存档相互独立，清除浏览器数据会丢失网页进度。桌面可离线运行，推演用后台线程，网页采用分帧计算。此仓库包含网页发行文件。Windows 版请解压后启动 Pelagia.exe。

Godot Engine [MIT](Godot-LICENSE.txt) · [引擎第三方声明](Godot-COPYRIGHT.txt) · [Noto Sans SC / OFL](OFL.txt)。菜单插画由生成工具创作，生物形态由游戏根据基因实时绘制。

# 涌现 · 数字生命　1.0

[在线游玩](https://fuzzylogic112.github.io/pelagia-origins/emergence/)　·　[安装包和源码](https://github.com/FuzzyLogic112/pelagia-emergence/releases/latest)　·　[玩法手册](https://github.com/FuzzyLogic112/pelagia-emergence/blob/main/docs/PLAY.md)　·　[反馈问题](https://github.com/FuzzyLogic112/pelagia-emergence/issues)

从单一始祖开始追踪后代，或直接接管一座城邦。为新城铺路，派骑兵越过边境，在旱灾与继承危机中决定王朝的命运。想知道换一个决定会怎样，可以先在「实验」中建立对照，让两个世界同时演化。

![王朝交接后的首都与盛世目标](https://raw.githubusercontent.com/FuzzyLogic112/pelagia-emergence/main/docs/dynasty.png)

## 第一次执政

1. 从「帝国时代」进入，点「王朝」或按 R。选择国号，花 5 金册立继承人。
2. 进入「新区」，点选地块，再选建筑，核对费用后建造。开局可在第 11、27、31 号地块分别建农田、民居和市集。道路从中心王城向外延伸，拆路会让沿线设施停产。城墙无需供给。
3. 点「+ 1 天」四次。在「朝政」处置旱灾。急报有四天时限，每十四天出现一次。在位满十二天可主动禅让，满三十六天自动交接。未立储或民望低于 35 会触发五天内乱。
4. 顺利交接、保持至少三处新区设施运转、民望达到 65 即达成「盛世之约」。之后可继续经营或切换观察其他国家。

![新区规划与道路供给](https://raw.githubusercontent.com/FuzzyLogic112/pelagia-emergence/main/docs/suburb.png)

## 战役与生态

从「外交」选择中立邻国并宣战，在「帝国疆域 → 军团」调兵。「战场」中固守可减少损失，攻城在军团抵达敌都后获得更高加成。战役按天结算，3D 场景表现阵形与兵种。定格只停止画面，暂停才停止时间。

![前线军团与攻城器械](https://raw.githubusercontent.com/FuzzyLogic112/pelagia-emergence/main/docs/battlefield.png)

在主菜单选择「新建世界」可从生态模拟开始。24 种形态可在图鉴中追踪或引入。繁殖、变异、迁徙和灭绝共同影响聚落发展，没有保证通向人类的固定路线。模拟规则是虚构的游戏设定。

## 安装与操作

- Windows x64 运行 Setup.exe，可从开始菜单启动。免安装版请解压整个目录，运行 Emergence.exe。未使用 Windows 商业代码签名证书。
- Android 可使用发布页的 APK 或网页。iPhone 与 iPad 可用 Safari 打开网页版并添加到主屏幕。首次在线加载后，等待离线资源缓存完成。横屏使用，宽屏两侧有快捷操作。
- 触屏轻点选择、拖动平移或旋转、双指缩放。键盘用空格暂停，右方向键前进一天，B 打开图鉴，C 查看聚落，K 查看列国，E 进入帝国疆域，V 进入首都，Esc 返回。
- 桌面、浏览器和移动应用各自存档。只有本地存档，每三十天自动保存，另有四个手动槽。更新后可读旧档，建议先留一份备份。清除网站数据或卸载移动应用可能导致进度丢失。
- Web 使用单线程推演。低性能设备可在偏好设置中关闭画面细节，使用较小的初始种群。不同平台可能因浮点运算产生不同轨迹。

## 一起维护

[构建指南](https://github.com/FuzzyLogic112/pelagia-emergence/blob/main/docs/BUILD.md) · [移动端](https://github.com/FuzzyLogic112/pelagia-emergence/blob/main/docs/APP.md) · [设计与范围](https://github.com/FuzzyLogic112/pelagia-emergence/blob/main/docs/DESIGN.md) · [验证范围](https://github.com/FuzzyLogic112/pelagia-emergence/blob/main/docs/TESTS.md) · [贡献指南](https://github.com/FuzzyLogic112/pelagia-emergence/blob/main/CONTRIBUTING.md)

游戏由 Godot 4.8 和 C++20 构成。模拟在本机运行，无需账号或外部 AI 服务。欢迎提交复现步骤、性能记录、翻译和小范围改进。原创代码使用 [MIT](LICENSE)，模型、字体和引擎的授权见 [第三方声明](NOTICE.md)。

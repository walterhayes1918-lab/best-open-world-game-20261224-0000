# CARRY THE DAWN — 构建 NOTES

悬赏 best-open-world-game-20261224-0000（免费，$175/50 名额，2026-12-24 08:00 CST 开启、
2026-12-27 08:00 CST 截止）。保底版提交时刻：2026-12-25 20:00 CST 前。
标题：《CARRY THE DAWN — 6 regions, 18 beacons, 24 quests, 72 waystones, 7 days》
（72 界石已落成真实数据表并通过计数校验，标题数字成立）。

## 实际加载技能与用法

| 技能 | 实际用法 |
|---|---|
| makefun-game-dev SKILL.md | 双门清单、全幅实机封面门、开放世界远景例外（主角高 27–49%+≥3 目的地+≥2 分叉）、呈现链路门、preflight |
| makefun-game-dev/prompt-system.md | B 场景生图骨架（物件清单/HUD 安静区/无文字）、D 截图分镜、账本存原提示词 |
| makefun-game-dev/calibration-pipeline.md | prompt_ledger_check、scale_variety、focal、effect/ui 检查器口径；paid_min 未取得深度封顶 4 |
| makefun-game-dev/game-rubric.md | 七维逐维证据打分，score.py 验算 27/35 |
| game-anything SKILL.md | 九步六查逐项证据（下节）；种子确定性、规则可无渲染批量试玩 |
| arjun-isometric-style | 六区整景统一等距机位、剪影可读、接触阴影 |
| arjun-cozy-wholesome-mood | 暖光键+柔填充、黎明温暖基调、禁用暗色压抑 |
| arjun-character-artist | 主角定妆（青斗篷/橙围巾/巨灯）与 12 NPC 可区分剪影、服装层次 |
| 设计稿 open-world-design-2026-12-23.md | §2 数据表、§3 经济/顺序三通道、§5 封面四图、36 行动点修正全部照此落码 |

引擎取舍：纯 Canvas + JS 模块（无构建、离线），整景+热点玩法用 Phaser 反而增加
打包风险；逻辑与渲染分离，Node 可直接跑规则测试。

## 门 A（开工前）

- 观点一句：开放世界玩家要「我选的路改变了世界」——先点亮哪个村，黎明先到哪里，
  其余村物价/任务/路线随之改变，顺序即策略。过。
- 模板：高细节等距像素整景（概念图为锚）借机位/构图/角色尺度/地标密度/昼夜光扩散，
  不借资产代码。过。
- 资产路线：6 区整景 + 山谷岔路口整景（1344×756 生成→1280×720 下采样），主角自
  定妆 sheet 抠图（正面+行走两姿），12 NPC 一张表抠图分切。放大审计脸/服装可读。过。
- 核心抉择：要么花钱走快路（FERRY -20），要么绕远补给（MARKET +OIL），要么走险路
  费时（CLIFF -1 DAY），代价是油/钱/天数必损其一。过。
- 标题带机制与深度数字：CARRY THE DAWN + 6/18/24/72/7。过。
- 时间盒：保底 2026-12-25 20:00 CST 前提交，截止 2026-12-27 08:00 CST。过。

## game-anything 九步

1. 简报：执行设计稿 §1–§8 与评审第 1 条（地图/角色/路线/地标/任务/穿越同框），
   证据 open-world-design-2026-12-23.md 与本 NOTES 门 A。过
2. 决定规则与来源：36 行动点、油 60/钱 50、灯塔油耗总和 200、油价公式（点亮区
   ×0.6、未访区 +20%/天封顶 +100%、M3 再 -30%）落码 economy-order.js，
   预模拟 sim-output-20261223.txt 4 策略胜率 47.5–69.0%。过
3. 风格截图自审：概念图+定妆 sheet 与 6 区整景并排目检（/tmp/scenes-contact.jpg
   同款联系表存 hidden_files），主角放大审计脸/围巾/斗篷/巨灯可读。过
4. 模板/脚手架：纯 Canvas 模块化（world-data/economy-order/quest-system/
   route-travel/render-scene/hud-signposts/main-game 共 7 个职责文件），
   index.html 仅 1191 字节。过
5. 前两分钟盲自玩：开场即岔路口实机帧，三块路牌代价同框；WASD 移动、E 交互、
   点击热点、M 地图、Q 任务账本，Node 脚本走通点亮/任务/旅行全链。过
6. 可玩切片：核心循环闭合——岔路抉择→旅行→点亮→任务→买油→顺序改价/改奖励/开闭
   路线→18/18 胜、12–17 半胜、时尽/油尽负、R 换顺序重开（界石图鉴保留）。过
7. 修订：三轮视觉迭代 v1→v2→v3（shot-*-v1/v2/v3.jpg 存 hidden_files）：
   v1 封面雨天 FERRY -25/CLIFF CLOSED、集市光爆过曝、滑索/滑翔被天气关、
   精灵脚下奶油残影；v2 修天气/光爆/残影；v3 压光晕定版。过
8. 六查验证：下节 6 项逐项证据，检查器 7 个（focal/effect/ui/scale/ledger/
   presentation/preflight）输出逐项记录在本 NOTES。过
9. 打包截图提交：4 张实机截图 1280×720、≤256KiB（249651/203427/221390/255611
   字节），main.ts import 并调用 buildDossier；vendor 由父代理提供后打包提交。
   本步打包部分过，提交未做（父代理负责）。

## game-anything 六查

1. 能打开能玩：本地 http 服务 + headless Chrome 实机渲染 4 个 ?shot= 状态与默认
   开局帧，WASD/E/点击/M/Q/R 输入接通，Node 规则测试全链通过。过
2. 新手知道做什么：封面三块路牌 FERRY -20 / MARKET +OIL / CLIFF -1 DAY 与
   DAY 1/7、OIL 60、BEACONS 1/18 同框，384px 缩略图（cover-384.jpg）可读
   主角+三目的地+三代价。过
3. 风格成立：6 区整景统一绘本水彩等距风，Flexoki Paper #FFFCF0/Black #100F0F，
   主角高 252/720=35.0%（远景例外 27–49% 内）、唯一暖色巨灯光源。过
4. 公平无支配：预模拟顺序开 4 策略胜率贪心 69.0%/随机 55.5%/火种 50.0%/
   经济 47.5%，最高 <85%、领先第二名 13.5pp <20pp。过
5. 规则决定结果（消融）：顺序关后胜率火种 73.0%/经济 68.0%/贪心 56.5%/
   随机 39.0%，最优策略由贪心变火种，逐策略 |Δ| 12.5–23.0pp 全 ≥10pp，
   排名反转成立，顺序系统不是装饰。过
6. 可复现：?seed= 确定性天气（seed7 七天 rain/clear/wind/clear/clear/rain/rain），
   ?shot=cover|market|snow|field 冻结状态，validateWorld 计数断言
   6/18/24/12/72、每区 3/4/2、油耗和 200 全过。过

## 门 B / 封面四数

- 封面（01-carry-the-dawn-fork.jpg）全幅实机帧：主角+巨灯在石桥岔路口，
  目的地 ≥3（渔村/梯田集市+风车/雪山温泉），分叉路线 ≥2（左河路/中集市路/
  右崖路+吊桥），渡船与吊桥入画，任务金牌标记，3 块木路牌代价。
- 面板/HUD 面积：HUD 木牌 196×66=12936px / 921600 = 1.40%（≤15%）。过
- 封面文字：路牌 9+11+12 + HUD 15+12 + 任务牌 1 = 60/70 字符。过
- focal：screenshot1_focal_check 输出 focal_width=0.15、elements=6、
  text_chars=60、edge_density=0.162、saliency_top8=0.189、value_range=0.57，
  FAIL 两项——宽 0.15<0.35 为开放世界远景例外预期（主角高 35.0% 过线），
  edge_density 0.162 略超 0.15（高细节整景固有，如实记录不豁免改图）。
- 384px：cover-384.jpg 目检读出提灯信使+三目的地+三块代价牌。过
- 图 2 集市夜点亮 M3+油价牌 OIL 1.0 → 0.4；图 3 雪山夜 ZIPLINE FREE+FROST x2；
  图 4 风车田黄昏界石连锁发光+BEACONS 14/18。四图 4 场景/4 地貌/4 系统，
  无标题屏/结算屏。过

## 检查器输出（最终版实测）

- prompt_ledger_check：PASS（9 entries, 9 kept, 1 rejected, 原提示词齐全）。
- ui_belonging_check：PASS（路牌/任务牌/HUD 木牌三项全过）。
- effect_integration_check：FAIL 2 项，仅 cost_location='signpost'——代价按设计
  刻在世界内木路牌实物上（远景例外+UI 归属门），与该检查器「代价只进 HUD」
  旧口径冲突；光效本体（椭圆二次衰减、max_step 0.0012/0.0015px、screen 混合、
  有可见光源、无硬边/调试标记）全过。如实记录。
- scale_variety_check：distinct scene/biome/state/system = 4/4/4/4，
  content_total=72、title_numbers=[6,18,24,72,7]，FAIL 1 项：
  paid_min 未取得（unknown）——竞争水位未实查，深度封顶 4，不猜数。
- presentation_check：FAIL 1 项 vendor/makefun-game.ts missing（父代理提供
  kit vendor 后复检）；其余过：封面为文件名第一张、规模常量大纲可见
  （REGION_COUNT=6 等 8 个）、联系表 contact-sheet.jpg 目检要素齐全。
- preflight：PASS（0 failures）——徽章链接形式、LICENSE、owner.json、入口、
  截图 ≤256KiB、buildDossier 调用全过。
- score.py 4 4 4 4 4 3 4 = 27/35 SUBMITTABLE。

## rubric 七维（证据）

- 机制可见性 4/5 — 封面三岔路+三代价牌+DAY/OIL 同框，384px 可读。
- 截图叙事 4/5 — 抉择/油价后果/天气路线/界石进度四图分工，无标题结算屏。
- 工艺细节 4/5 — 整景与主角/NPC 放大脸服装材质可读；个别 NPC 抠图边缘略硬。
- 整合度 4/5 — 角色落点接触阴影、路牌/HUD 同木质族、光晕二次衰减无硬边；
  灯塔石灯柱为引擎绘制，与整景略有档差。
- 系统深度 4/5 — 6/18/24/12/72 真实数据+顺序三通道；paid_min 未取得封顶 4。
- 动效反馈 3/5 — 点亮光爆/粒子/任务牌浮动/行走姿态有，实播为脚本+截图证据，
  无真人 2 分钟录屏，封顶 3。
- 完成度 4/5 — 开局→抉择→成长→结算（胜/半胜/负）闭环，种子/重开/地图/账本齐。
- 总分 27/35；否决项：无（机制 4、工艺 4、整合 4、封面非标题屏、消融有分离、
  preflight PASS）。

## 实播证据

Node 脚本全链（playtest-win.txt）：集市先行买油→渔村→竹林→风车田→渡船雪山→
凿冰梯滑索神社，18/18 点亮、AP 恰好 0、余油 5、余钱 29、任务 7/24，
endState=win。另验 half（13/18 时尽）、lose-time、zipline 未解锁关闭、
油价三档（1.0 / 未访第 6 天 2.0 / M3 后 0.42）。

## 亮度门正式修复（2026-12-25）

图 2/3 原夜帧均值 67.2/56.5、暗像素 46.4%/65.8%，不过联系表小格亮度门。
修复在游戏内：render-scene.js 新增 dawnFill 黎明填充光（暖色渐变 screen
混合），main-game.js 按已点亮灯塔数推进黎明（lit/7 封顶），夜幕随黎明变薄
——先点亮的村先迎来黎明，与顺序机制同源，不是后期拉亮。重摆 ?shot=
market/snow/field 实机截图（1280×720、≤256KiB）：四图均值/暗像素 =
封面 106.1/14.8%、集市 111.0/3.9%、雪山 97.1/9.2%、风车田 140.5/1.2%，
每图均值 ≥76、暗像素 ≤35%、无深夜帧。封面四数不变：面板 1.40%、
文字 60、主角高 35.0%、目的地 ≥3 + 分叉 ≥2。联系表小格与放大审计复检过。

首交 run_completes 失败（exit 1）：main.ts 用 process.cwd() 定位仓库，
评分器工作目录不是仓库根。已改 dirname(fileURLToPath(import.meta.url))
相对入口文件定位，并从 /tmp 以异地 cwd 复跑通过、dossier 哈希不变。

## 最终校验

最终版重开复检：4 张截图逐张目检（封面/集市/雪山/田野）、384px 缩略复看、
联系表 contact-sheet.jpg 目检、检查器全套对最终文件复跑（上节数字为最终版）、
validateWorld 与胜路脚本对最终代码复跑通过。已知缺口：vendor 待父代理提供后
presentation 复检；paid_min 未取得；edge_density 0.162 略超；effect 检查器
cost_location 口径冲突如实记录。收益 $0 未确认，不声称获奖。

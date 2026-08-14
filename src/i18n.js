// Bilingual copy dictionary + language engine.
// v4.0: rebuilt on the Figma board "11111" real copy (EN/CN filled variants),
// merged with the site's editorial voice. Board source: spec/real-copy.txt.

export const COPY = {
  zh: {
    "nav.settings":"游戏设定","nav.iteration":"开发迭代","nav.mechanics":"核心机制","nav.level":"关卡制作","nav.art":"美术创作","nav.playtest":"测试与展望",
    "meta.team":"四人团队","meta.role":"游戏设计 / 美术",
    "cta.play":"▶ 在线试玩","cta.playNote":"（WebGL 版筹备中）","cta.playHint":"WebGL 版本发布到 itch.io 后上线",
    "cta.video":"🎬 观看介绍视频","cta.videoNote":"（54 秒 · 配乐版）","cta.videoHint":"点击播放网站介绍视频",
    "cta.scroll":"↓ 向下滚动，翻开这个案例",
    "info.dateL":"制作时间","info.dateV":"2026 年 7 月","info.teamL":"团队","info.genreL":"类型","info.genreV":"叙事解谜 · 2D 平台跳跃","info.techL":"技术栈",

    "c.cover.eyebrow":"00 / 精选作品",
    "c.cover.lead":"一个纸面上的 2D 小人，通过消耗自身线条，闯关穿越整座房间，救赎创造出他的那个三维世界里失败的游戏制作者。",
    "c.cover.body0":"四人团队项目，我担任游戏设计与美术，主导视觉方向、交互与关卡呈现。",

    "s1.eyebrow":"01 / 游戏设定","s1.title":"把「想离开舒适圈」做成一款游戏",
    "s1.inspT":"灵感 · Inspiration",
    "s1.insp":"围绕职场焦虑、自我实现和人生选择的讨论，也反映出人们渴望突破舒适圈、重新寻找生活方向的共同需求，这成为《Paper Man》的创作灵感。",
    "s1.resT":"调研 · Research",
    "s1.res":"当今社会工作压力不断增加，许多心怀理想的人被稳定却重复的生活束缚，逐渐陷入自我怀疑与固有思维。",
    "s1.refT":"参考 · Reference",
    "s1.ref.ped":"The Pedestrian — 2D 小人穿行于公共标识世界","s1.ref.line":"Line Rider — 线条即轨道的经典玩法","s1.ref.mario":"Super Mario Bros — 2D 像素平台跳跃原型",
    "s1.mechT":"玩法机制 · Mechanics Description",
    "s1.mech":"玩家可以按 Tab 进入操控 2D 小人的页面，通过消耗自身线条资源绘制跳跃平台，与纸面上原有的平台关卡相结合前进通关。每一回合关卡都设有一枚隐藏钥匙，获取钥匙可增加自身线条长度资源，以绘制更多平台；只有获取钥匙后方可进入下一关卡。游戏过程中小人无法离开纸面以外的地方，玩家需要平衡自身线条资源与通关路径长度的规划。",
    "s1.loopT":"玩法循环 · Game Loop",
    "s1.loop1":"进入游戏，Tab 进入 2D 小人操控模式","s1.loop2":"游览地图，触发三件物体剧情，被引导至电脑桌前","s1.loop3":"阅读展板上小票内的键位与操作提示","s1.loop4":"消耗身体线条闯关，获得钥匙与线条长度资源","s1.loop5":"通过 1–3 关，获得 key5 后关闭柜门前进","s1.loop6":"抵达图片后再开柜门，位移至墙上海报","s1.loop7":"开锁失败：线条不足，回退旧关积攒资源","s1.loop8":"回到门锁旁，成功抵达锁扣，开门","s1.loop9":"3D 角色走出房间，游戏成功",
    "s1.inputT":"输入方式 · Player Input",
    "s1.receiptCap":"展板上的蓝色小票：游戏操作键位指南（剧情道具）",
    "ctrl.move":"方向移动","ctrl.tab":"进入 / 退出 2D 小人操控模式","ctrl.space":"跳跃","ctrl.r":"重置关卡","ctrl.mouse":"画线条（消耗身体资源）","ctrl.e":"互动","ctrl.mouseK":"鼠标左键",

    "s2.eyebrow":"02 / 开发迭代","s2.title":"十二个场景，一条穿越房间的路线",
    "s2.lead":"机制版本历经四轮迭代，最终把房间里的纸面、海报、抽屉与电脑屏幕串成一条从诞生地到门锁的完整旅程。",
    "s2.j1t":"场景 1–4 · 从展板到电脑",
    "s2.j1":"玩家阅读展板上右侧蓝色小票状「游戏操作键位指南」后，由图 1 出发，通过为自己画线寻找出口获得图中黄色星 key，而后回到山路上跳跃前往图 2 海报，绘制路线从两纸交界处通往图 3，在图 3 第二层获取 key2 后画线回到第一层，翻过墙面的线前往电脑中的图 4。",
    "s2.j2t":"场景 5–6 · 转折层与云朵",
    "s2.j2":"玩家通过电脑中图 4 过渡层前往摆放在墙角的图 5 转折层，画线寻找路径后于云朵中找到藏匿着的 key3，前往图 6，通过画线及平台跳跃通关。",
    "s2.j3t":"场景 7–9 · 素描、曲线与瀑布",
    "s2.j3":"玩家通过云朵图 6 来到素描线稿图 7，翻越素描线稿的斜坡和山，在几何体背后找到 key4，随后通过画线抵达图右上角的平台，进入图 8「Line Rider」过渡图，在下方曲线图中跳跃绘制平台，前往位于衣柜上垂下来的图纸图 9，顺着图纸一路向下抵达「瀑布」的最底端。",
    "s2.j4t":"场景 10–12 · 柜门、门锁与结局",
    "s2.j4":"玩家通过图 9 瀑布过渡图抵达图 10，通过画线及关卡原有平台跳跃前往木箱找到 key5。图 11 位于半开的衣柜门上，无法直接到达；获取 key5 后可关闭对面柜门，使图 10 与图 11 交汇。玩家前往图 11 后再次打开柜门，柜门完整打开后图 11 与墙面上的图 12 相重合，2D 小人被「粘贴」至图 12 中。此时玩家前往右下角的门锁，会发现线条资源并不足以支撑抵达——需要重返以前所有地图二次积攒线条资源后再来。门锁打开，2D 小人帮助 3D 游戏失败者走出房间，前往光明的世界，游戏成功。",
    "s2.emoT":"情感变化 / 关卡节奏 · Emotion Flow",
    "s2.emo":"新奇探索（观察场景）—— 压抑疑惑（研究小人基础操作）—— 明朗（认识基础操作及玩法）—— 有趣（闯关中操作逐渐熟练）—— 深思（通关后理解游戏传达含义）",
    "alt.scWindmill":"场景 1 · 风车山丘与蓝色小票键位指南","alt.scMountain":"场景 3 · 山丘纸面关卡的上下两层","alt.scWall":"墙面上的可进入海报与线稿关卡","alt.scRoutes":"蓝色标注的规划路线与钥匙位置",
    "alt.scDesk":"电脑桌区域的海报与纸张布置","alt.scDoor":"房门区域的红蓝路线标注","alt.scWardrobe":"衣柜区域的图纸与路线标注","alt.scMirror":"衣柜与镜面区域的游戏画面",
    "alt.scCorner":"墙角转折层的游戏画面","alt.scSubtitle":"剧情字幕画面：「这次真的要走出房间」",

    "s3.eyebrow":"03 / 核心机制","s3.title":"身体就是线",
    "s3.charT":"角色设定 · Character Setting",
    "s3.char":"由这个 3D 游戏失败者创造出来的 2D 小人，企图拯救 ta 的创造者，决定消耗自身的线条来帮助他走出「房间」。",
    "s3.charNote":"2D 小人在行走消耗自身线条时，外观发生变化，他的身体部位逐渐减少。",
    "s3.narrT":"叙事设定 · Narrative Setting",
    "s3.narr":"一个失败的游戏制作者待在自己名为「舒适圈」的阴暗逼仄房间内，他终于意识到自己应该离开当前困境，却发现由于内心的限制，他无法真正「离开」这座房间——房间即是他物理意义下的当前生活困境，也是他精神上的囚笼。而一个由他创造的、诞生在这座「囚笼」内的 2D 小人，企图帮助 ta 的主人成功离开这间房间：他需要从自己诞生地一路追逐，抵达门锁，代价是燃烧自身的线条资源才可以前进。线条小人不仅是这个作者笔下的角色，也是他的精神象征——在前进的路上，只有愿意取舍，方可突破。",
    "s3.camT":"相机控制 · Camera Control",
    "s3.cam":"3D 下第一视角可游览场景房间；Tab 切换操控 2D 小人后转为观察 2D 小人的第三视角，摄像机平行于所有 2D 海报纸面，与小人同步移动旋转。",
    "s3.goalT":"目标层级 · Goals Hierarchy",
    "s3.goal1k":"短期","s3.goal1":"完成小的单一场景跳跃关卡，确保基础操作技术及美术场景的呈现",
    "s3.goal2k":"中期","s3.goal2":"构建一个房间内的 3D 场景及背景，完成场景内多个小关卡的串联及游戏方式",
    "s3.goal3k":"长期","s3.goal3":"计划构建更多场景，将初始房间场景与多个多样化场景相串联，如街道、美术博物馆等，拓展 2D 小人带领 3D 创作者探索多元世界",
    "s3.flowT":"游戏流程图 · Game Flow","s3.flowCap":"机制第一版游戏流程图","s3.metricsCap":"关卡规尺与流程单位图",
    "alt.charSketch":"小人粉笔画设定稿（黑板底）","alt.charSketch2":"小人铅笔设定稿：对白气泡与山","alt.narrFail":"剧情字幕画面：「为什么我总是失败？」",
    "demo.title":"亲手试试 · 画线救小人","demo.badge":"可交互演示",
    "demo.hint":"按住鼠标画一条连接两岸的线（会消耗身体线条），然后点「出发」。",
    "demo.go":"出发 →","demo.reset":"R 重置","demo.meter":"身体线条",
    "demo.win":"拿到钥匙！身体线条恢复了 ✦","demo.fall":"线不够长，小人掉下去了…… 再画一次",
    "demo.need":"先画一条线再出发",

    "s4.eyebrow":"04 / 关卡制作","s4.title":"从草图、灰模到可玩的房间",
    "s4.lead":"Level 01 的美术制作按「3D 场景草图与灰模 → 2D 贴图与关卡设计 → 贴图与场景整合」推进，每一步都同时验证空间可读性。",
    "s4.sub1":"3D Scene Sketching & Blockout · 场景草图与灰模","s4.sub1a":"Sketching · 草图","s4.sub1b":"Asset & Blockout · 资产准备与灰模搭建","s4.sub1c":"Scene Construction · 场景搭建过程",
    "s4.sub2":"2D Texturing & Level Design · 贴图与关卡设计","s4.sub2a":"Level Design & Texture Sketches · 关卡与贴图草图","s4.sub2b":"Texture Showcase · 部分游戏贴图",
    "s4.sub3":"Integration & Layout · 贴图与 3D 场景整合",
    "alt.skRoom":"房间透视草图","alt.skPersp":"房间角落线稿","alt.skWindmill":"风车山丘关卡草图（红蓝路线与钥匙）","alt.skFigure":"独处的小人草图","alt.skRoutes":"带红蓝路线标注的关卡草图",
    "alt.boRender":"房间灰模渲染","alt.boBlender":"Blender 中的灰模搭建","alt.texBlender":"Blender 中的贴图绘制","alt.topdown":"房间俯视图（贴图版）","alt.topdownGray":"房间俯视图（灰模版）",
    "alt.texFlats":"门与家具贴图平面稿","alt.texWindmill":"风车山丘贴图稿","alt.unityPapers":"Unity 中整合纸面贴图","alt.unityRoom":"Unity 中的房间场景",

    "s5.eyebrow":"05 / 美术创作","s5.title":"脆弱纸面与压迫房间",
    "s5.dc1t":"设计理念 · 房间即囚笼",
    "s5.dc1":"设计了阴暗逼仄的房间，工作室与住所等生活场景均在一起，杂乱且无窗的房间及昏暗破旧的灯光和设施，以丰富三维「游戏创作失败者」的形象；墙上各类游戏海报反映角色的喜好、热爱和现状，糟糕的置景意在引发玩家「逃离」的想法，与操控 2D 小人闯关出门相应和。",
    "s5.dc2t":"设计理念 · 线稿与像素",
    "s5.dc2":"场景内放置了多个与「线」类相关的游戏及动漫海报，如「Line Rider」「Stone Free」，暗示消耗 2D 小人身体资源以前进的游戏玩法。设计了多个像素画场景，借鉴马里奥中最经典的 2D 像素风平台跳跃类游戏玩法；局内关卡也多用线稿化或像素画展示。",
    "s5.guideT":"引导设计 · Guidance Design",
    "s5.guide":"不同颜色线条代表原设计中规划玩家闯关动向的不同路径方案，红线代表设计碰撞体「地面可踩」部位，加设了钥匙位置，以及规划了获取钥匙后完整的通关路径。引导处设计了游戏开始视角固定，以吸引玩家注意力，将核心关卡放置于视觉中心处，在最显眼位置放置「小票」样的操作键位指南；场景内多海报设计，因此将有效闯关海报风格化为线稿模式，与普通美术场景做明显引导区分。",
    "s5.msT":"创作日程 · Milestone",
    "s5.ms1d":"7.17","s5.ms1":"头脑风暴后确立游戏整体风格及核心玩法",
    "s5.ms2d":"7.18","s5.ms2":"丰富拓展背景及游戏整体基调，核定主要美术风格及角色设定，整体场景建模及资产准备完毕",
    "s5.ms3d":"7.20","s5.ms3":"白模场景搭建完毕",
    "s5.ms4d":"7.21","s5.ms4":"场景材质制作完毕，转入 Unity 中协助技术进行进一步程序开发",
    "s5.ms5d":"7.22","s5.ms5":"优化调整 2D 美术中关卡设计，落定最终关卡的视觉呈现及玩法",
    "s5.ms6d":"7.23","s5.ms6":"完成场景音乐音效创作和收集，游戏局内音效反映落地",
    "s5.processT":"模型工作流程展示",
    "alt.roomWide":"房间全景渲染（暖光）","alt.roomPosters":"贴满海报的墙面渲染","alt.roomDesk":"电脑桌区域渲染","alt.roomBright":"房间渲染（亮光版本）","alt.roomDim":"房间渲染（暗光版本）","alt.roomGray":"房间灰模对照",
    "alt.guideArrows":"蓝色引导线串联可进入海报的动线设计","alt.processBlender":"Blender 中的房间制作工作界面",

    "s6.eyebrow":"06 / 测试与展望","s6.title":"把新奇概念变成可理解的体验",
    "s6.lead":"展会与内部试玩的反馈直接推动了四轮改动：关卡完整度、视觉呈现、引导方式与操作手感。",
    "s6.fbT":"试玩反馈与更新 · Playtesting Feedbacks & Updates",
    "s6.f1k":"反馈","s6.f1":"游戏玩法较为新颖，但关卡完整度欠缺","s6.u1k":"更新","s6.u1":"完善了关卡完整度及音效、视觉表现",
    "s6.f2":"游戏完整度仍需提升，2D 小人的视觉展示换用 2D 平面模式比 3D 火柴人视效更好","s6.u2":"将场景内所有有弯曲度的关卡海报美术形式转为平面，便于攻克 2D 投影技术难题，将小人形象换为 2D 视觉效果",
    "s6.f3":"关卡引导性欠缺，场景视觉操作及核心玩法引导性弱","s6.u3":"改变了主关卡的视觉呈现形式，将所有需经过的关卡改为风格化线稿效果呈现",
    "s6.f4":"目前角色操作的流畅度和反馈感仍有提升空间，部分操作可能让玩家感到不够顺手","s6.u4":"优化场景内物体「卡脚」逻辑，角色移动、跳跃与交互的手感",
    "s6.photoT":"试玩现场 · Playtest Photos","s6.mgmtT":"项目管理 · Project Screenshots",
    "s6.futureT":"未来计划 · Future Plan",
    "s6.future":"下一轮迭代将更严格地定义线条消耗、钥匙恢复与失败条件，并强化路线引导与视听状态反馈；长期计划构建更多场景（街道、美术博物馆等），拓展 2D 小人带领 3D 创作者探索多元世界。",
    "alt.ptLaptop":"玩家在笔记本与数位屏上测试绘制机制","alt.ptPlayer":"玩家试玩电脑中的 2D 关卡","alt.ptExhibition":"展会现场的试玩展位","alt.ptCrowd":"团队围看试玩并记录反馈",
    "alt.mgmtAssets":"资产项目文件管理","alt.mgmtFiles":"工程文件版本管理","alt.mgmtUv":"贴图 UV 项目管理","alt.mgmtGrid":"素材资产库管理",
    "gal.hint":"⌕ 点击图片可放大查看",

    "footer.tagline":"消耗自己，画出离开的路",
    "footer.meta1":"四人团队项目 · 2026.7","footer.meta2":"游戏设计 / 美术","footer.video":"介绍视频已上线 · 实机演示（待补充）",
    "footer.note":"文案与图片素材取自项目 Figma 设计文档与展会试玩记录 · 团队成果按共同协作呈现"
  },
  en: {
    "nav.settings":"Settings","nav.iteration":"Iteration","nav.mechanics":"Mechanics","nav.level":"Level 01","nav.art":"Art Direction","nav.playtest":"Playtest",
    "meta.team":"Team of four","meta.role":"Game Designer / Artist",
    "cta.play":"▶ Play in Browser","cta.playNote":"(WebGL build in preparation)","cta.playHint":"Available once the WebGL build ships to itch.io",
    "cta.video":"🎬 Watch the Intro Film","cta.videoNote":"(54s · with music)","cta.videoHint":"Play the portfolio intro video",
    "cta.scroll":"↓ Scroll to open the case study",
    "info.dateL":"Production","info.dateV":"July 2026","info.teamL":"Team","info.genreL":"Genre","info.genreV":"Narrative puzzle · 2D platformer","info.techL":"Tech stack",

    "c.cover.eyebrow":"00 / Selected Work",
    "c.cover.lead":"A 2D figure confined on a sheet of paper consumes its own lines to traverse the entire room through level challenges, in order to redeem its creator — a failed game developer living in three-dimensional space.",
    "c.cover.body0":"A four-person team project — I worked as game designer and artist, leading visual direction, interaction, and level presentation.",

    "s1.eyebrow":"01 / Settings","s1.title":"Turning the urge to leave the comfort zone into a game",
    "s1.inspT":"Inspiration",
    "s1.insp":"Discussions surrounding workplace anxiety, self-actualization and life choices reflect people’s universal desire to break out of their comfort zones and rediscover life direction, which serves as the creative inspiration for Paper Man.",
    "s1.resT":"Research",
    "s1.res":"As work pressure grows in contemporary society, numerous people with aspirations are confined by monotonous, steady lives, slipping into self-doubt and fixed thinking patterns.",
    "s1.refT":"Reference",
    "s1.ref.ped":"The Pedestrian — a 2D figure crossing public signage","s1.ref.line":"Line Rider — the classic line-as-track play","s1.ref.mario":"Super Mario Bros — the 2D pixel platformer archetype",
    "s1.mechT":"Mechanics Description",
    "s1.mech":"Players can press Tab to switch to the interface for controlling a 2D stick figure. By consuming their line resources, players are able to draw jump platforms, which can be combined with the pre-existing platforms on the paper to advance and clear levels. Each stage contains a hidden key. Collecting the key extends the available line resource, allowing players to draw more platforms. Moreover, players can only proceed to the next level after obtaining the key. During gameplay, the stick figure cannot move outside the paper boundary. Players need to balance their line resources and plan the length of their routes to complete levels.",
    "s1.loopT":"Game Loop",
    "s1.loop1":"Enter the game; press Tab for 2D character control","s1.loop2":"Explore the map; three story objects guide you to the desk","s1.loop3":"Read the key-mapping receipt on the display board","s1.loop4":"Spend body line to clear stages; earn keys and line length","s1.loop5":"Clear stages 1–3; claim key5, close the cabinet door","s1.loop6":"Reach the picture, reopen the door, shift to the wall poster","s1.loop7":"Unlocking fails: not enough line — backtrack to stock up","s1.loop8":"Return to the lock, reach the latch, open the door","s1.loop9":"The 3D character walks out. Game complete",
    "s1.inputT":"Player Input",
    "s1.receiptCap":"The blue receipt on the board: the in-game control guide (narrative prop)",
    "ctrl.move":"Move","ctrl.tab":"Enter / exit the 2D paper mode","ctrl.space":"Jump","ctrl.r":"Reset level","ctrl.mouse":"Draw lines (costs body resource)","ctrl.e":"Interact","ctrl.mouseK":"LMB",

    "s2.eyebrow":"02 / Development Iteration","s2.title":"Twelve scenes, one route across the room",
    "s2.lead":"Across four mechanic iterations, the room’s sheets, posters, drawers, and computer screen were connected into one continuous journey from birthplace to door lock.",
    "s2.j1t":"Scenes 1–4 · From the board to the computer",
    "s2.j1":"After players read the blue receipt-shaped Game Control Guide on the right side of the exhibition board, they start from Scene 1. Players draw lines to seek the exit and collect the yellow star-shaped key within the scene. Afterwards, they return to the mountain path and jump toward the poster in Scene 2. Players draw a route leading to Scene 3 across the boundary between the two papers. After obtaining key2 on the second layer of Scene 3, draw lines to head back to the first layer, then climb over the wall’s line to reach Scene 4 inside the computer.",
    "s2.j2t":"Scenes 5–6 · The turning layer and the clouds",
    "s2.j2":"Players travel from the transitional Scene 4 inside the computer to Scene 5, the turning layer placed in the corner — draw lines to navigate the path and discover hidden key3 among the clouds — proceed to Scene 6 and clear the level via line drawing and platform jumping.",
    "s2.j3t":"Scenes 7–9 · Sketch, curves, and the waterfall",
    "s2.j3":"Players travel through Scene 6 (cloud illustration) to reach Scene 7 (sketch line art) — climb over slopes and mountains in the sketch, and locate key4 behind geometric shapes — then draw lines to the platform in the upper right corner and enter Scene 8, the transitional Line Rider stage — jump and draw platforms within the curved graph below to head toward the paper hanging down from the wardrobe, Scene 9 — players follow the paper all the way down to the very bottom of the “waterfall”.",
    "s2.j4t":"Scenes 10–12 · Cabinet doors, the lock, and the ending",
    "s2.j4":"Players reach Scene 10 via Scene 9, the waterfall transition — draw lines and use existing platforms to jump to the crate and collect key5. Scene 11 lies on the half-open wardrobe door and is initially inaccessible; after obtaining key5, close the opposing cabinet door to link Scene 10 and Scene 11. Enter Scene 11 and reopen the door — when fully extended, Scene 11 overlaps with wall-mounted Scene 12, and the 2D stick figure is “pasted” into Scene 12. Players travel to the bottom-right lock but lack enough line resources — revisit earlier areas to collect extra line, then return with sufficient length to reach the lock. The lock opens. The 2D stick figure leads the defeated 3D developer out of the room into a bright world, completing the game.",
    "s2.emoT":"Emotion Flow / Level Pace",
    "s2.emo":"Curious Exploration (scene observation) — Dismay & Confusion (learning stick figure basics) — Enlightenment (mastering core operations) — Fun (improving skill during progression) — Contemplation (comprehending the game’s theme after finishing)",
    "alt.scWindmill":"Scene 1 · windmill hill and the blue receipt control guide","alt.scMountain":"Scene 3 · the two layers of the mountain stage","alt.scWall":"Enterable posters and line-art levels on the wall","alt.scRoutes":"Planned routes and key positions marked in blue",
    "alt.scDesk":"Poster and paper arrangement around the desk","alt.scDoor":"Red and blue route annotations near the door","alt.scWardrobe":"Papers and route notes around the wardrobe","alt.scMirror":"Gameplay around the wardrobe and mirror",
    "alt.scCorner":"The turning layer in the room corner","alt.scSubtitle":"Story caption: “Out of this room. For real this time.”",

    "s3.eyebrow":"03 / Core Mechanic","s3.title":"The body is the line",
    "s3.charT":"Character Setting",
    "s3.char":"Born from a defeated 3D game developer, the 2D stick figure sets out to save its maker. It chooses to expend its own lines, striving to lead the creator out of the “room”.",
    "s3.charNote":"Whenever the 2D stick figure travels and expends its lines, its form alters; segments of its body fade away little by little.",
    "s3.narrT":"Narrative Setting",
    "s3.narr":"A defeated game developer dwells inside his dim, cramped room named “The Comfort Zone”. He finally realizes he must escape his predicament, yet inner restraints prevent him from truly stepping outside. The room embodies both his tangible struggles in life and a spiritual cage trapping his mind. The 2D stick figure he created, born within this “cage”, strives to help its maker break free. It must journey all the way from its birthplace toward the door lock, paying the price by burning its own line resources to move forward. More than merely a character drawn by the creator, the stick figure serves as his spiritual avatar — on this journey, breakthroughs can only be achieved through willingness to make sacrifices.",
    "s3.camT":"Camera Control",
    "s3.cam":"Players explore the room in first-person 3D view. Press Tab to take control of the 2D stick figure, switching to a third-person perspective that observes the character. The camera stays parallel to all 2D poster surfaces and moves and rotates in sync with the stick figure.",
    "s3.goalT":"Goals Hierarchy",
    "s3.goal1k":"Short-term","s3.goal1":"Finish single-scene jumping levels to realize basic controls and art presentation",
    "s3.goal2k":"Mid-term","s3.goal2":"Construct the 3D room environment, connect internal levels and polish core gameplay",
    "s3.goal3k":"Long-term","s3.goal3":"Create more varied scenes — streets, art galleries — linked to the starting room, extending how the 2D figure guides the 3D creator through diverse worlds",
    "s3.flowT":"Game Flow Diagram","s3.flowCap":"First-version game flow diagram","s3.metricsCap":"Level metrics and flow units",
    "alt.charSketch":"Chalk character studies on black","alt.charSketch2":"Pencil character study: speech bubble and mountain","alt.narrFail":"Story caption: “Why do I always fail?”",
    "demo.title":"Try it · Draw the line","demo.badge":"Interactive demo",
    "demo.hint":"Hold and drag to draw a bridge across the gap (it costs body line), then press Go.",
    "demo.go":"Go →","demo.reset":"R Reset","demo.meter":"Body line",
    "demo.win":"Key collected! Your body line is restored ✦","demo.fall":"Not enough line… the little man fell. Draw again",
    "demo.need":"Draw a line first",

    "s4.eyebrow":"04 / Level 01 Production","s4.title":"From sketches and gray-box to a playable room",
    "s4.lead":"Level 01 art production moved through 3D scene sketching & blockout, 2D texturing & level design, then texture-and-scene integration — each step validating spatial readability.",
    "s4.sub1":"3D Scene Sketching & Blockout","s4.sub1a":"Sketching","s4.sub1b":"Asset Preparation & Blockout","s4.sub1c":"Scene Construction Process",
    "s4.sub2":"2D Texturing & Level Design","s4.sub2a":"Level Design & Texture Sketches","s4.sub2b":"Partial Game Texture Showcase",
    "s4.sub3":"Texture & 3D Scene Integration · Level Layout Showcase",
    "alt.skRoom":"Room perspective sketch","alt.skPersp":"Room corner line sketch","alt.skWindmill":"Windmill-hill level sketch with red/blue routes and key","alt.skFigure":"Sketch of the lone figure","alt.skRoutes":"Level sketch with red/blue route annotations",
    "alt.boRender":"Gray-box room render","alt.boBlender":"Blockout assembly in Blender","alt.texBlender":"Texture painting in Blender","alt.topdown":"Top-down room view (textured)","alt.topdownGray":"Top-down room view (gray-box)",
    "alt.texFlats":"Flat textures for the door and furniture","alt.texWindmill":"Windmill-hill texture sheet","alt.unityPapers":"Integrating paper textures in Unity","alt.unityRoom":"The room scene in Unity",

    "s5.eyebrow":"05 / Art Creation","s5.title":"Fragile paper, oppressive room",
    "s5.dc1t":"Design Concept · The room as a cage",
    "s5.dc1":"The scene features a dim, cramped room that combines a living space and a workspace. The windowless, cluttered interior, along with dim lighting and worn facilities, fully shapes the three-dimensional character’s identity as a failed game creator. Various game posters on the wall reflect his passion and persistent love for game development, contrasting sharply with his stagnant, defeated reality. The oppressive environment is intentionally designed to evoke a strong desire for escape, echoing the core gameplay of guiding the 2D figure to break out of the confined space.",
    "s5.dc2t":"Design Concept · Line art and pixels",
    "s5.dc2":"Multiple line-themed game and anime posters, including Line Rider and Stone Free, are placed within the scene. These details subtly hint at the core gameplay mechanic, where the 2D figure consumes its own physical resources to move forward. The project adopts classic 2D pixel platformer gameplay inspired by the Super Mario series, with a series of original pixel scene designs created for the level. The in-game levels are uniformly presented through line art and pixel visual styles, unifying the overall artistic tone of the entire game.",
    "s5.guideT":"Guidance Design",
    "s5.guide":"Different colored lines mark alternative player traversal routes planned in the original level design. The red lines define walkable collision areas on the ground, marking the key spawn position and outlining the complete clear route after obtaining the key. The opening camera perspective is fixed at the game start to focus player attention, placing the core level area at the visual center. A receipt-style control guide is positioned in the most prominent visual spot for intuitive operation reference. Considering the large number of posters in the environment, valid gameplay-related posters are stylized with line art rendering, creating a clear visual distinction from ordinary scene decorations to guide player judgment.",
    "s5.msT":"Milestone",
    "s5.ms1d":"Jul 17","s5.ms1":"Established the overall art style and core gameplay through brainstorming",
    "s5.ms2d":"Jul 18","s5.ms2":"Expanded the background and tonal atmosphere; finalized art style and character settings; completed scene modeling and asset preparation",
    "s5.ms3d":"Jul 20","s5.ms3":"Finished white-box scene layout and construction",
    "s5.ms4d":"Jul 21","s5.ms4":"Completed scene materials; imported assets into Unity to assist technical development",
    "s5.ms5d":"Jul 22","s5.ms5":"Optimized the 2D level art; locked the final visual presentation and gameplay rules",
    "s5.ms6d":"Jul 23","s5.ms6":"Collected and produced music and sound effects; completed in-game audio implementation",
    "s5.processT":"Model Workflow Showcase",
    "alt.roomWide":"Wide render of the room (warm light)","alt.roomPosters":"Render of the poster-covered wall","alt.roomDesk":"Render of the desk area","alt.roomBright":"Room render (bright pass)","alt.roomDim":"Room render (dim pass)","alt.roomGray":"Gray-box comparison of the room",
    "alt.guideArrows":"Blue guidance arrows linking the enterable posters","alt.processBlender":"Blender workspace used to build the room",

    "s6.eyebrow":"06 / Playtest & Future Plan","s6.title":"Turning a novel premise into a legible experience",
    "s6.lead":"Feedback from exhibition and internal playtests drove four concrete rounds of changes: level completeness, visual presentation, guidance, and control feel.",
    "s6.fbT":"Playtesting Feedbacks & Updates",
    "s6.f1k":"Feedback","s6.f1":"The gameplay features innovative mechanics, yet the overall level completeness is lacking.","s6.u1k":"Update","s6.u1":"Polished and enriched level content, and optimized in-game sound effects and visual performance to improve overall level completion quality.",
    "s6.f2":"The game needs further polish. A flat 2D visual for the character works better than the 3D stick-figure version.","s6.u2":"Curved level posters were converted to flat planes to simplify 2D projection challenges. The character was reworked into a 2D visual style.",
    "s6.f3":"The level guidance is insufficient, with weak visual cues for scene interaction and core gameplay.","s6.u3":"Revised the visual presentation of primary levels. All playable levels are rendered in stylized line art.",
    "s6.f4":"Character movement lacks smoothness and feedback; certain controls feel awkward.","s6.u4":"Resolved collision sticking issues and refined movement, jump and interaction feel.",
    "s6.photoT":"Playtest Photos","s6.mgmtT":"Project Screenshots",
    "s6.futureT":"Future Plan",
    "s6.future":"The next iteration will define line expenditure, key recovery, and failure states more rigorously while strengthening route guidance and audiovisual feedback. Long-term, more scenes — streets, art galleries — will extend how the 2D figure leads the 3D creator through diverse worlds.",
    "alt.ptLaptop":"A player testing the drawing mechanic on laptop and pen display","alt.ptPlayer":"A player running a 2D level on the laptop","alt.ptExhibition":"The exhibition playtest booth","alt.ptCrowd":"The team observing playtest sessions",
    "alt.mgmtAssets":"Asset file management","alt.mgmtFiles":"Project file version management","alt.mgmtUv":"Texture UV project management","alt.mgmtGrid":"Shared asset library management",
    "gal.hint":"⌕ Click any image to enlarge",

    "footer.tagline":"Draw yourself a way out",
    "footer.meta1":"Team of four · Jul 2026","footer.meta2":"Game Designer / Artist","footer.video":"Intro film online · gameplay video coming soon",
    "footer.note":"Copy and imagery from the project’s Figma boards and exhibition playtest records · Team outcomes credited collectively"
  }
};

let LANG = localStorage.getItem('pm-lang') || 'en';

export function getLang(){ return LANG; }

export function applyLang(){
  const dict = COPY[LANG];
  document.documentElement.lang = LANG === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const v = dict[el.dataset.i18n]; if (v) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el=>{
    const v = dict[el.dataset.i18nAlt]; if (v) el.alt = v;
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el=>{
    const v = dict[el.dataset.i18nTitle]; if (v) el.title = v;
  });
  const btn = document.getElementById('langBtn');
  if (btn) btn.textContent = LANG === 'zh' ? 'English' : '中文';
  document.title = LANG === 'zh' ? 'Paper Man 纸面小人 — 游戏设计案例'
                                 : 'Paper Man — Game Design Case Study';
}

export function toggleLang(){
  LANG = LANG === 'zh' ? 'en' : 'zh';
  localStorage.setItem('pm-lang', LANG);
  applyLang();
}

export function t(key){ return COPY[LANG][key] || key; }

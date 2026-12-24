# 漫游与相机录制

[在线漫游](https://tesla-sht.github.io/westlake-yungu-3d/) · [返回项目首页](../README.md)

## 怎么逛

| 操作 | 电脑 | 触屏 |
| --- | --- | --- |
| 步行 | W A S D 移动，Shift 加速 | 左侧摇杆，拉远加速 |
| 转头与变焦 | 拖动和滚轮，双击锁定鼠标，Esc 释放 | 滑动、双指缩放 |
| 切换机位 | 1–7 选择地标，R 回到南门 | 轻触底部缩略图 |
| 高清环视 | V 进入或退出，移动时回到三维场景 | 右侧 360° 按钮 |
| 自由飞行 | F 切换，E 上升，Q 下降 | 点飞行，再用上下箭头 |
| 跟随航拍 | T 开始，空格暂停，拖动进度条定位 | 点「跟随航拍」，再点播放或暂停 |
| 地图传送 | M 展开地图，点选位置或搜索地标，回车前往首个结果 | 点左下角「地图」，点地图或地标列表 |
| 云影远景 | G 开关 | 漫游指南 → 云影远景，过山车可点顶栏按钮 |
| 精细建筑 | L 开关 | 漫游指南 → 精细建筑 |
| 记录运镜 | K 开始或结束，按画面提示导出 | 漫游指南 → 记录运镜，点顶部计时按钮结束 |
| 取景 | H 隐藏界面，P 保存 PNG | 点相机或打开帮助菜单 |
| 氛围 | 晴天、蓝调、落雪与音乐开关在右上角 | 同左 |

地图提供 23 个地标和机位。点地图空白处会保留朝向，落在附近可站立的地面上。选「图书中心南侧」可以从楼前开始走，选「图书中心露台」可以直接到楼上。地图传送会退出跟随航拍和高清环视。

一分钟航拍来自 11 个外景镜头，前 40 秒为日景，后 20 秒进入蓝调。在落雪模式下开始，整段航线会保留雪景。点击「自由飞行」可离开航线。最后的远景飞出漫游范围后，系统会把你带回俯瞰校园的机位。关闭声音时不加载背景音乐。漫游配乐为《雪落云谷》和《门前初雪》，跟飞使用《环上的光》。

可在地址末尾添加 `#gate`、`#water`、`#arcade`、`#hall`、`#beacon`、`#field` 或 `#overview`，从指定地点打开网页。

## 从学术环看杭州西站

在地图里搜索「西站」，或直接打开[西站远眺](https://tesla-sht.github.io/westlake-yungu-3d/#skyline)。晴天可以沿高架寻找行驶的列车，切到蓝调观察西站、楼宇和街道灯光。[周边楼群](horizon.md)包含规划建筑与估算细节。远景只供观赏，步行和飞行范围仍在校园周边。

[![从学术会堂上空看亮灯的学术环，远处是杭州西站与群山](skyline-dusk.jpg)](https://tesla-sht.github.io/westlake-yungu-3d/#skyline)

电脑通常会先显示校园，再加载约 24 MB 的云影和街区。手机、小窗口、低内存设备和省流量模式默认用标准画面。按 G 或点「云影远景」切换，网页会在浏览器允许时记住手动选择，漫游和过山车共用此设置。下载失败可以继续逛校园，稍后点同一按钮重试。实时云影用于三维场景，按 V 仍可查看原有的高清环视。

## 校园路线

- 从[图书中心西梯](https://tesla-sht.github.io/westlake-yungu-3d/#library-west)向前，沿墙上到转角平台，左转前往[三层门厅](https://tesla-sht.github.io/westlake-yungu-3d/#library-terrace)。从[北廊](https://tesla-sht.github.io/westlake-yungu-3d/#library-north)可以走上有顶的外梯，从花池间绕到二层入口。
- 在[书院前坪](https://tesla-sht.github.io/westlake-yungu-3d/#college-lawn)看长草坪、坐缘和折面门廊。步行经过[北中轴桥](https://tesla-sht.github.io/westlake-yungu-3d/#north-bridge)时，沿树池两侧都可以过桥。

- 在[东桥侧面](https://tesla-sht.github.io/westlake-yungu-3d/#east-bridge)观察桥面起拱。切到[西桥](https://tesla-sht.github.io/westlake-yungu-3d/#bridge)，向前走过桥顶。
- 从[格构桥](https://tesla-sht.github.io/westlake-yungu-3d/#lattice)向前走，穿过白色拱架。到[图书中心北岸](https://tesla-sht.github.io/westlake-yungu-3d/#reading)可以沿台阶走到水边。
- 从[体育馆](https://tesla-sht.github.io/westlake-yungu-3d/#stadium)沿外梯直行，经过四段台阶，到顶后从左侧栏杆开口进入露台，转身可俯瞰田径场。

## 把自己的运镜送到 Blender

1. 先选好晴天、蓝调或落雪，确定步行、飞行或原地环视。结束自动航线后按 K，开始移动、转头或变焦。按 K 结束，或等 15 秒后自动结束。打开帮助和地图期间暂停计时。跳转地标、切换天气或步行与飞行模式、大幅改变窗口比例都会结束当前镜头。
2. 在导出窗口保存 JSON 和 [Blender 导入脚本](../tools/import_camera.py)。轨迹存在本机，只含虚拟相机数据。横屏和竖屏都支持，保留录制时的窗口比例，长边取 1920 像素，短边取最接近的偶数。浏览器里保存 PNG 请按 P。
3. 解压 [Yungu-Blender.zip](https://github.com/Tesla-SHT/westlake-yungu-3d/releases/download/v2.0.0/Yungu-Blender.zip)。晴天和蓝调用 `Yungu-Campus.blend`，落雪用 `winter/Yungu-Snow.blend`。打开工程，切到「脚本 / Scripting」，在文本编辑器打开并运行 `import_camera.py`，选择 JSON。脚本在新场景中创建相机，不自动保存。回到布局，按小键盘 0 检查相机视图，然后另存工程。
4. 每条轨迹固定为 24 fps，最多 360 帧。新场景从原工程对应光照区间内开始，晴天从 121、蓝调从 1081、落雪从 169 起。按 F12 试渲一帧，满意后再输出动画。雪景会在新轨迹附近生成独立的预览雪粒，未逐一计算屋檐遮挡。建筑、树木、动态人物与网站预览有细节差异。

也可以从命令行导入，输出必须用新文件名。

```sh
blender -b Yungu-Campus.blend --python-exit-code 1 -P tools/import_camera.py -- take.json --save My-Take.blend
```

轨迹中的坐标是 Blender 的东、北、上，单位米。每帧依次给出位置、旋转四元数 `w x y z` 和垂直视场角。相机前方为局部负 Z，上方为局部正 Y。恒定帧率插值只在当前镜头内进行。

## 直接生成取景视频

在支持 WebCodecs 和 VP8 编码的浏览器中，按 K 结束运镜，在对话框点「生成彩色和深度视频」。页面会在本机从同一帧中提取彩色与深度画面，保留相同的时间戳。等待生成完成，再分别保存彩色与深度 WebM。可随时取消。生成时间取决于显卡，可能长于片长。导出内容没有界面、声音或定位信息。无需摄像头和屏幕录制权限。

- 24 帧/秒，长边 1280 像素。深度以近白远黑表示相机前轴距离，0.25 至 1600 米按对数映射。天空为黑色。雪粒使用透明混合，只出现在彩色画面。WebM 有压缩，不适合精确测量。
- 图像来自实时几何场景，运镜取自 JSON。即使录制时在看高清环视图，导出时仍渲染几何。植被、人物和灯光会与全景图有差别。
- 浏览器没有生成按钮时，可以换用支持视频编码的新版 Chromium 系浏览器，使用独立离线文件、回环地址或 HTTPS 打开。相机 JSON 和 Blender 导入脚本可独立使用。

## 三维场景与环视

- 步行和飞行使用 [校园 GLB](../assets/campus.glb) 及周边地形。世界坐标以米为单位，glTF 的 +X 向东、+Y 向上、−Z 向北。步行使用 25 厘米网格，处理水体、桥面、台阶、墙体与地面高度。网格大小代表模拟采样间距。
- 第一次启用精细建筑时会载入约 7 MB 的附加建筑与花境数据。靠近建筑才切换到来自三维母版的精细网格，远景和碰撞继续使用基础模型。桌面端另有约 8 MB 的太阳光、树影和 12 向天空遮挡数据。水环和南门镜池附近用反射相机计算水面倒影。手机默认为标准画质，不加载精细光照和动态倒影。独立 HTML 已内嵌这些文件。
- 环视图由同一套 Blender 场景的等距柱状投影相机渲染。7 个机位各有晴天、蓝调、落雪 3 版，共 21 张，每张为 5760 × 2880，正北位于图像中心。按地标和天气加载，移动时使用实时几何。两种渲染的光线和植被细节会有差异。具体机位和文件哈希见 [环视清单](../assets/panorama/views.json)。
- 跟飞直接读取每帧的坐标、旋转四元数和视场角。轨迹为 25 fps，播放按时间插值，在剪辑点立即切换镜头。可查看 [时间线](../assets/flight/minute.json)。
- 资源随仓库本地提供。页面无需访问外部地图、CDN 或账号，也不会上传取景照片。素材与许可链接只在手动打开时访问。

## 改代码与导出

首次开发前安装锁定的依赖。修改 `src/` 后重新编译，提交时同时更新 `app.js` 和 `coaster/app.js`。

```sh
npm ci
npm run build
npm test
npm run offline
```

最后一条命令生成 `release/Westlake-Walk.html`。它内嵌网站运行所需的脚本、样式、模型、环视、纹理与音乐，可单独拷贝。若要同时生成离线过山车，请改用 `npm run offline -- --both`，将 `Westlake-Walk.html` 和 `Westlake-Coaster.html` 保存在同一目录即可离线互相跳转。离线文件无需提交。

`npm run navigation` 从随附校园 GLB 重算地形、地图和光照。生成工具使用此场景的材质与图层约定。换用其他模型时应一起调整 `tools/terrain.mjs` 和 `tools/lighting.mjs`。精细建筑与种植数据由配套三维工程的 `source/walk_detail.py` 生成，精细光照用 `source/walk_light.py` 烘焙。两者共用外景模型的坐标。这两个脚本位于 [影视重建目录](../models/yungu-campus-film/source/)。

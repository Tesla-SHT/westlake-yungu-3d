# 西湖大学云谷校区 · Westlake Yungu 3D

## [点击进入网页版西湖大学 →](https://tesla-sht.github.io/westlake-yungu-3d/)

[![点击进入网页版西湖大学，在线漫游云谷校区](docs/enter-campus.jpg)](https://tesla-sht.github.io/westlake-yungu-3d/)

**手机、电脑打开就能逛，无需安装。** 从[南门广场](https://tesla-sht.github.io/westlake-yungu-3d/#gate)出发，拖动画面环视，点「跟随航拍」看一分钟的云谷日夜。点左下角「地图」，可以在地图上点选位置，也可以搜索 23 个地标和机位，直接传送。

**v2.1.0 · 云影远景**　从[西站远眺](https://tesla-sht.github.io/westlake-yungu-3d/#skyline)看学术环、杭州西站和远山，切到「蓝调」看街区亮灯。漫游和过山车都可以按 G 切换云影远景。手机默认使用标准画面，可在漫游指南或过山车顶栏手动开启，首次加载约 24 MB。站区包含规划建筑，列车按模拟时刻运行。

[四季过山车](#云谷四季过山车) · [校园画廊](#校园画廊) · [操作指南](docs/walk.md) · [下载离线版和 Blender 工程](#选择下载内容) · [建模流程](models/yungu-campus-film/)

## 云谷四季过山车

**[坐上第一排，在线体验 →](https://tesla-sht.github.io/westlake-yungu-3d/coaster/)**　·　[在 B 站看《两分钟，带你乘过山车穿越西湖大学的一年四季》](https://www.bilibili.com/video/BV1PgSKzeE5V/)

第一次乘坐，建议保留默认的 **全校环线**，点「开声音」听配乐《云谷生长》。列车从南门爬升到学术环上空，向春花环绕的中心草坪俯冲，在西区遇上一场夏雨。转过北门，夕阳照亮水边的红叶。等你绕回南门，广场已经落满了雪。

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/coaster-spring.jpg" alt="从第一排越过学术环，前方是开满粉色花朵的树木和图书中心标志塔"><br>春 · 俯瞰学术环
    </td>
    <td align="center" width="50%">
      <img src="docs/coaster-summer.jpg" alt="从车尾看红色列车在雨中沿西区公寓旁的轨道爬升"><br>夏 · 雨中的西区公寓
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/coaster-autumn.jpg" alt="夕阳下，列车从北门附近的水道与红叶上方驶过"><br>秋 · 掠过北门水岸
    </td>
    <td align="center">
      <img src="docs/coaster-winter.jpg" alt="雪夜的南门广场亮起暖灯，轨道从门楼上方穿过"><br>冬 · 雪夜回到南门
    </td>
  </tr>
</table>

点左下角 **「地图与路线」** 预览四条轨道。选好路线后，点「从南门发车」坐完全程，或点地图上的地标、列表里的站名直接跳站。点地图其他位置，列车会移到所选线路上最近的轨道。

| 路线 | 里程 | 沿途地标 |
| --- | --- | --- |
| 全校环线 | 4.32 公里 | 串联南北门和东西两区，共 18 站 |
| 学术环线 | 1.95 公里 | 学术环、学术会堂、图书中心和东西水环 |
| 西区水岸 | 2.30 公里 | C 区食堂、研究生宿舍、讲席教授公寓和西侧水环 |
| 东区飞驰 | 2.86 公里 | 北门、实训楼、本科生书院、体育馆和操场 |

<details>
<summary>查看路线图，试试从「东区飞驰」直达操场</summary>

在「地图与路线」里选「东区飞驰」，点右侧列表里的「操场」（2.14 公里）。手机竖屏时，列表在地图下方。到站后点「暂停」，拖动画面环视操场。点「视角」切到车尾，再点「继续」看列车过弯。

![东区飞驰路线图，标出从南门到学术交流中心的 12 个沿途地标和各站里程](docs/coaster-east-map.jpg)

地图 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)

</details>

点「前进」「后退」切换方向，拖动画面环视，双击回正。页面默认静音，开声音后配乐会循环播放，倒车和换向都不会中断。手机建议横屏，首次载入需要下载校园模型。这是非官方的虚拟体验。

键盘可用 W / S 或 ↑ / ↓ 前进、后退，A / D 或 ← / → 转头，P 暂停或继续，C 切换镜头，M 打开地图，R 在当前线路重新发车。

网页入口在 [coaster/](coaster/)，源码在 [src/coaster/](src/coaster/)，和原漫游共用场景与资源。`npm run build` 同时构建两种体验，`npm start` 后访问 `/coaster/` 即可本地预览。配乐《云谷生长》使用 [Versilian Studios VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/) 的 CC0 乐器采样，`sync.json` 记录全校环线的帧率和逐帧里程。其他三条线根据高度和弯道计算车速。

## 校园画廊

<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://tesla-sht.github.io/westlake-yungu-3d/#overview"><img src="docs/campus-overview.webp" alt="从南门上空俯瞰中轴广场、学术环与田径场"><br>校园全景</a>
    </td>
    <td align="center" width="50%">
      <a href="https://tesla-sht.github.io/westlake-yungu-3d/#arcade"><img src="docs/academic-ring.webp" alt="围绕中心草坪展开的弧形连廊与院楼"><br>学术环</a>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="https://tesla-sht.github.io/westlake-yungu-3d/#hall"><img src="docs/academic-hall.webp" alt="暮色中亮灯的圆形会堂与柱廊"><br>学术会堂</a>
    </td>
    <td align="center">
      <a href="https://tesla-sht.github.io/westlake-yungu-3d/#beacon"><img src="docs/library.webp" alt="图书中心的玻璃幕墙、层层退台和外梯"><br>图书中心</a>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://tesla-sht.github.io/westlake-yungu-3d/#library-west"><img src="docs/stairs-top.webp" alt="图书中心西梯的转角平台和内退门厅"><br>西侧外梯</a>
    </td>
    <td align="center" width="33%">
      <a href="https://tesla-sht.github.io/westlake-yungu-3d/#college-lawn"><img src="docs/lawn.webp" alt="橙色窗框下的长草坪和石框坐缘"><br>书院前坪</a>
    </td>
    <td align="center" width="33%">
      <a href="https://tesla-sht.github.io/westlake-yungu-3d/#north-bridge"><img src="docs/north.webp" alt="北中轴桥的玻璃栏杆和树池"><br>北中轴桥</a>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="https://tesla-sht.github.io/westlake-yungu-3d/#east-bridge"><img src="assets/spots/03-waterside.webp" alt="水面上方的桥拱"><br>水环东桥</a>
    </td>
    <td align="center">
      <a href="https://tesla-sht.github.io/westlake-yungu-3d/#lattice"><img src="docs/lattice.webp" alt="西侧格构桥的白色拱架与交叉拉杆"><br>格构桥</a>
    </td>
    <td align="center">
      <a href="https://tesla-sht.github.io/westlake-yungu-3d/#stadium"><img src="docs/stadium.webp" alt="体育馆的弧形屋盖、外梯与露台"><br>体育馆</a>
    </td>
  </tr>
</table>

这是非官方三维重建。校园外景依据公开地图、建筑摄影和航拍资料搭建，建筑细节和尺寸含估算。雪景为模拟，室内镜头使用独立设计的布景。请勿用于测绘、实地导航或飞行规划。

## 漫游与取景

选好晴天、蓝调或落雪后，可以录下自己的运镜，带到 Blender 继续拍摄。

- **步行与飞行**　拖动画面转头，WASD 移动，F 切换飞行，E 上升、Q 下降。手机上用左侧摇杆移动，右侧滑动调整视角。
- **地图与全景**　M 打开地图，数字 1–7 切换地标，V 进入 360° 环视。七个机位各有三种光景，共 21 张 5760 × 2880 全景图。
- **相机与视频**　P 保存取景图，K 开始或结束最长 15 秒的运镜。可导出相机 JSON 和 [Blender 导入脚本](tools/import_camera.py)。支持 WebCodecs 和 VP8 的浏览器还能在本机生成同步的彩色与深度 WebM。

## 选择下载内容

| 文件 | 适合谁 | 怎么用 |
|---|---|---|
| [Westlake-Walk.zip](https://github.com/Tesla-SHT/westlake-yungu-3d/releases/latest/download/Westlake-Walk.zip) · 最新已发布版 | 想离线逛校园 | 解压后打开 Westlake-Walk.html。自 v2.1.0 起可打开同目录的 Westlake-Coaster.html 乘坐过山车 |
| [campus.glb](https://github.com/Tesla-SHT/westlake-yungu-3d/raw/refs/heads/main/assets/campus.glb) · 37 MB | 在其他三维软件里查看布局 | 导入 glTF 2.0 模型，单位为米 |
| [Yungu-Blender.zip](https://github.com/Tesla-SHT/westlake-yungu-3d/releases/download/v2.0.0/Yungu-Blender.zip) · 1.90 GB | 需要改模型、灯光或相机 | 含五套贴图内嵌的场景、相机表和录制样例。先打开 Yungu-Campus.blend |
| [Yungu-Assets.zip](https://github.com/Tesla-SHT/westlake-yungu-3d/releases/download/v2.0.0/Yungu-Assets.zip) · 340 MB | 要从脚本重新建模或制作配乐 | 把解压后的 assets 和 sound 放到 models/yungu-campus-film/，保留根目录下的网站资源 |
| [早期分楼底模](models/yungu-campus/) · 15 MB | 想按楼号编辑 81 组建筑 | 打开 source/Yungu.blend。此版本独立保留上游 MIT 许可 |

三个 ZIP 可分别下载。浏览网站无需安装 Blender。需要重新构建时，先阅读[建模和相机说明](models/yungu-campus-film/README.md)。成片、渲染缓存和第三方参考照片不随源码分发。

[![落雪模式下的学术会堂](docs/hall-snow.png)](https://tesla-sht.github.io/westlake-yungu-3d/#hall)

## 本地运行

仓库已包含编译后的网页和运行资源。使用 Node.js 20 或更高版本，在终端运行以下命令并打开 [本地网站](http://127.0.0.1:4173/)。

```sh
git clone https://github.com/Tesla-SHT/westlake-yungu-3d.git
cd westlake-yungu-3d
npm start
```

建议使用支持 WebGL 2 的浏览器并开启硬件加速。开发时修改 [src/](src/) 的源代码，提交时同步更新 `app.js` 和 `coaster/app.js`。下列命令会运行测试、重新构建网页并生成新版离线漫游和过山车。

```sh
npm ci
npm test
npm run build
npm run offline -- --both
```

打开 `release/` 目录，双击 `Westlake-Walk.html` 进入漫游，或双击 `Westlake-Coaster.html` 乘坐过山车。将两份文件保存在同一目录即可离线互相跳转。

欢迎通过 [Issues](https://github.com/Tesla-SHT/westlake-yungu-3d/issues) 反馈问题。建筑位置或外观有偏差时，请附上地标、观察方向和有权分享的参考资料。请勿提交非公开图纸、个人信息或无权分发的图片。

## 来源与许可

桥梁、图书中心和书院等场景参考 [woxing2023 的 V37.1 与 V44 公开资料](https://github.com/woxing2023/westlake-yungu/commit/c3b0672c824769abfa2e5c8dc9f32a1828d6ef5b)以及 [SH0526313 与 WestlakeHive 的云谷模型分件](https://github.com/westlakehive/open-campus-3d/pull/1)。[早期底模](models/yungu-campus/references/SOURCES.md)改编自 Westlake Campus Game，保留 [MIT 声明](models/yungu-campus/references/LICENSE.txt)。影视模型和漫游的公开资料、制作方式及许可见[场景来源](models/yungu-campus-film/SOURCES.md)、[网站素材](docs/SOURCES.md)和 [LICENSE](LICENSE)。

原创脚本采用 Apache-2.0，原创模型、渲染、配乐和文档采用 CC BY-SA 4.0。地图 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，派生数据库沿用 ODbL 1.0。Contains modified Copernicus Sentinel data 2026. Terrain from Mapzen / Tilezen. 校名、标志与第三方素材的权利归各自权利人。

## English

[Explore Yungu Campus](https://tesla-sht.github.io/westlake-yungu-3d/) in a browser, [ride the four-season roller coaster](https://tesla-sht.github.io/westlake-yungu-3d/coaster/), or [download the offline viewer and editable Blender scenes](https://github.com/Tesla-SHT/westlake-yungu-3d/releases/latest). Drag to look around, use WASD to move, press F to fly, T for a guided flight and K to record a camera path. This independent reconstruction of Westlake University includes estimated geometry, simulated weather and fictional interiors. It is intended for creative use.

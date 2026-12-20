# 西湖大学云谷校区 · Westlake Yungu 3D

**[进入校园](https://tesla-sht.github.io/westlake-yungu-3d/)**　[下载离线版与 Blender 工程](https://github.com/Tesla-SHT/westlake-yungu-3d/releases/latest)　[操作指南](docs/walk.md)　[建模流程](models/yungu-campus-film/)

从南门出发，沿水环走到学术会堂，或按 **T** 跟随一分钟航拍，从白天飞到亮灯时分。选好晴天、蓝调或落雪后，可以录下自己的运镜，带到 Blender 继续拍摄。

[![云谷校区南门广场，点击进入三维漫游](docs/preview.png)](https://tesla-sht.github.io/westlake-yungu-3d/#gate)

| [水环](https://tesla-sht.github.io/westlake-yungu-3d/#water) | [学术环](https://tesla-sht.github.io/westlake-yungu-3d/#arcade) | [校园全景](https://tesla-sht.github.io/westlake-yungu-3d/#overview) |
|:---:|:---:|:---:|
| [![水环桥边](assets/spots/03-waterside.webp)](https://tesla-sht.github.io/westlake-yungu-3d/#water) | [![学术环步道](assets/spots/04-academic-loop.webp)](https://tesla-sht.github.io/westlake-yungu-3d/#arcade) | [![学术环上空](assets/spots/01-first-light.webp)](https://tesla-sht.github.io/westlake-yungu-3d/#overview) |

这是非官方三维重建。校园外景依据公开地图、建筑摄影和航拍资料搭建，建筑细节和尺寸含估算。雪景为模拟，室内镜头使用独立设计的布景。请勿用于测绘、实地导航或飞行规划。

## 漫游与取景

- **步行与飞行**　拖动画面转头，WASD 移动，F 切换飞行，E 上升、Q 下降。手机上用左侧摇杆移动，右侧滑动调整视角。
- **地图与全景**　M 打开地图，数字 1–7 切换地标，V 进入 360° 环视。七个机位各有三种光景，共 21 张 5760 × 2880 全景图。
- **相机与视频**　P 保存取景图，K 开始或结束最长 15 秒的运镜。可导出相机 JSON 和 [Blender 导入脚本](tools/import_camera.py)。支持 WebCodecs 和 VP8 的浏览器还能在本机生成同步的彩色与深度 WebM。

## 选择下载内容

| 文件 | 适合谁 | 怎么用 |
|---|---|---|
| [Westlake-Walk.zip](https://github.com/Tesla-SHT/westlake-yungu-3d/releases/download/v1.0.0/Westlake-Walk.zip) · 74 MB | 想离线逛校园 | 解压后双击 Westlake-Walk.html |
| [campus.glb](https://github.com/Tesla-SHT/westlake-yungu-3d/raw/refs/heads/main/assets/campus.glb) · 34 MB | 在其他三维软件里查看布局 | 导入 glTF 2.0 模型，单位为米 |
| [Yungu-Blender.zip](https://github.com/Tesla-SHT/westlake-yungu-3d/releases/download/v1.0.0/Yungu-Blender.zip) · 1.81 GB | 需要改模型、灯光或相机 | 含五套贴图内嵌的场景、相机表和录制样例。先打开 Yungu-Campus.blend |
| [Yungu-Assets.zip](https://github.com/Tesla-SHT/westlake-yungu-3d/releases/download/v1.0.0/Yungu-Assets.zip) · 335 MB | 要从脚本重新建模或制作配乐 | 把解压后的 assets 和 sound 放到 models/yungu-campus-film/，保留根目录下的网站资源 |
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

建议使用支持 WebGL 2 的浏览器并开启硬件加速。开发时修改 [src/](src/) 的源代码，提交时同步更新 app.js。下列命令会运行测试、重新构建网页并生成单文件离线版。

```sh
npm ci
npm test
npm run build
npm run offline
```

欢迎通过 [Issues](https://github.com/Tesla-SHT/westlake-yungu-3d/issues) 反馈问题。建筑位置或外观有偏差时，请附上地标、观察方向和有权分享的参考资料。请勿提交非公开图纸、个人信息或无权分发的图片。

## 来源与许可

制作方法参考 [Open Campus 3D](https://github.com/westlakehive/open-campus-3d)。[早期底模](models/yungu-campus/references/SOURCES.md)改编自 Westlake Campus Game，保留 [MIT 声明](models/yungu-campus/references/LICENSE.txt)。影视模型和漫游的公开资料、制作方式及许可见[场景来源](models/yungu-campus-film/SOURCES.md)、[网站素材](docs/SOURCES.md)和 [LICENSE](LICENSE)。

原创脚本采用 Apache-2.0，原创模型、渲染、配乐和文档采用 CC BY-SA 4.0。地图 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，派生数据库沿用 ODbL 1.0。Contains modified Copernicus Sentinel data 2026. Terrain from Mapzen / Tilezen. 校名、标志与第三方素材的权利归各自权利人。

## English

[Explore Yungu Campus](https://tesla-sht.github.io/westlake-yungu-3d/) in a browser, or [download the offline viewer and editable Blender scenes](https://github.com/Tesla-SHT/westlake-yungu-3d/releases/latest). Drag to look around, use WASD to move, press F to fly, T for a guided flight and K to record a camera path. This independent reconstruction of Westlake University includes estimated geometry, simulated weather and fictional interiors. It is intended for creative use.

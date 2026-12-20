# 地图、模型与素材

本项目是一份独立的校园外景重建。学校未提供这个模型的竣工图或测量验收。建筑外观、植被分布、灯光、积雪与人物活动均含视觉推估。校名、字样和标志的权利归各自权利人。项目没有获得学校背书。

## 校园与环境

- 地图 © OpenStreetMap contributors，采用 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)，见 [署名说明](https://www.openstreetmap.org/copyright)。依据 [Geofabrik 浙江摘录](https://download.geofabrik.de/asia/china/zhejiang.html) 整理的 [校园图层](../assets/data/campus-osm.json) 与 [道路图层](../assets/data/city-arteries.json) 继续按 ODbL 1.0 提供。本项目的模型包含由这些图层生成的建筑、道路与水系。
- Contains modified Copernicus Sentinel data 2026. 使用 [Sentinel-2 Level-2A](https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a) 的多期地表反射率估算远景色彩和建成区轮廓。影像编号为 S2C_51RTP_20260731_0_L2A、S2C_51RTP_20261009_0_L2A 和 S2A_51RTP_20261130_0_L2A。见 [Copernicus 数据说明](https://dataspace.copernicus.eu/terms-and-conditions)。
- 远景高程由 [Mapzen / Tilezen Terrarium](https://registry.opendata.aws/terrain-tiles/) 瓦片采样，见 [Joerd 上游数据来源](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。远景城市采用估算体量。图上的道路和建筑不得用于实际导航或测绘。
- 建筑比例参考 [HENN](https://www.henn.com/en/project/westlake-university)、[UAD 一期项目](https://www.gooood.cn/westlake-university-yungu-campus-phase-i-by-uad.htm)、[校园建筑摄影](https://www.archiposition.com/items/114f1da559) 与 [西湖大学公开导览图](https://en.westlake.edu.cn/campus_life/visit_westlake/202309/W020230925509907989484.png)。南门立体铜字依据 [校方公开场景照片](https://medai.lab.westlake.edu.cn/__local/E/E6/21/C8B008A8822CEFE5F220D91F09A_5AF79BC2_1EF549.png) 重建。拍摄视角对照了 [校园航拍](https://youtu.be/1m0MSogWywU)。站内缩略图与环视素材由本项目的 Blender 场景生成。
- 项目方法参考 [西湖校园项目](https://github.com/Westlake-AGI-Lab/westlake-campus-game)、[Shuimu-Tsinghua](https://github.com/FangWHao/Shuimu-Tsinghua)、[DUT-Modeling](https://github.com/ruihong1109-ctrl/DUT-Modeling)。未收录上述项目的源码或游戏资源，也没有放入参考片音画或原始建筑摄影。

## 实时素材

- 三维加载、动画和渲染使用 [Three.js](https://threejs.org/) r180，MIT 许可，许可文本见 [three-MIT.txt](../LICENSES/three-MIT.txt)。编译使用 esbuild，页面运行时无 CDN 依赖。
- 天空来自 Poly Haven 的 [Kloofendal 48d Partly Cloudy](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)、[Kloofendal Overcast](https://polyhaven.com/a/kloofendal_overcast_puresky) 与 [Qwantani Dusk 2](https://polyhaven.com/a/qwantani_dusk_2_puresky)，作者包括 Greg Zaal 与 Jarod Guest。地面纹理采用 granite_tile、clean_asphalt、concrete_pavement_02、grass_ground 与 asphalt_snow。见 [Poly Haven CC0 许可](https://polyhaven.com/license) 与 [原始素材清单](assets.json)。
- 参与实时漫游的两个人物由 Grab3D 的 [Man in T-shirt](https://grab3d.com/models/characters/man-in-t-shirt/) 与 [Woman in Sweater](https://grab3d.com/models/characters/woman-in-sweater/) 通用绑定模型本地转换，使用已有的步行骨骼动画。素材按 CC0 提供。清单另列出 Blender 渲染画面中使用的公共领域通用角色与车辆。
- 11 种树型为本项目程序化生成。各树型用 Cycles 分别渲染 5°、42° 和 83° 的正交视图。三维漫游中的树冠按观察角度选择投影，树干保留独立几何。
- 配乐为独立作品。采样来自 Sam Gossner 与贡献者的 [Versilian Studios VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/)，参阅 [CC0 版本记录](https://github.com/sgossner/VSCO-2-CE/blob/440300901dfe9275fd84e0b7763af1f8443ae62e/LICENSE)。
- 本仓库脚本以 [Apache-2.0](../LICENSES/Apache-2.0.txt) 提供。原创模型、渲染图、音乐与文档以 [CC BY-SA 4.0](../LICENSES/CC-BY-SA-4.0.txt) 提供。二次发布截图、模型和影像时请保留项目、OSM 与数据来源署名。

## 近景、光照与运镜

- `architecture.gz` 是本项目的 Blender 航拍母版外景近景层。150 个网格批次，合计 2,771,114 个三角面。坐标按网格范围分轴量化。仍以 `campus.glb` 为场景底图，按整栋建筑切换细节。
- `understory.bin` 和 `understory.webp` 包含 35,376 处灌木与花境的布局和在 Blender 中渲染的树种图集。`sunlight.gz` 记录同一场景的太阳直射、天空遮挡与树冠投影。水面用镜像相机和水线截面渲染，采用 Eric Lengyel 的斜截视锥原理，参照 Three.js Reflector 实现。
- 导出的彩色画面、深度视频和截图均为校园模拟，沿用上述模型和地图的署名要求。编码在浏览器内完成，不包含实拍素材。

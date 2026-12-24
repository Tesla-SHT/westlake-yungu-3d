# 地图、模型与素材

本项目是一份独立的校园外景重建。学校未提供这个模型的竣工图或测量验收。建筑外观、植被分布、灯光、积雪与人物活动均含视觉推估。校名、字样和标志的权利归各自权利人。项目没有获得学校背书。

## 图书中心、书院和北中轴桥的建模依据

本项目直接参考 [woxing2023 / westlake-yungu v0.7.0 · V37.1 与 V44](https://github.com/woxing2023/westlake-yungu/commit/c3b0672c824769abfa2e5c8dc9f32a1828d6ef5b) 的公开结构数据、现场校核记录和[模型对照说明](https://github.com/woxing2023/westlake-yungu/blob/c3b0672c824769abfa2e5c8dc9f32a1828d6ef5b/docs/V37.1_VS_V44_COMPARISON.md)。V37.1 的局部观察经 V44 的数据和记录引用。下列构件按本项目的坐标、地面和建筑重建，沿用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)。未分发上游照片、原生网格或程序。

- [E12 外梯](https://github.com/woxing2023/westlake-yungu/blob/c3b0672c824769abfa2e5c8dc9f32a1828d6ef5b/v44/master/steps.json)参考分跑与转向关系。[总图](https://github.com/woxing2023/westlake-yungu/blob/c3b0672c824769abfa2e5c8dc9f32a1828d6ef5b/v44/master/campus.json)给出西南、东南、北侧宽度约 7.08、11.90、6.02 米。模型沿用本地平台标高 5.81、12.159 米，外梯分别设 40、41、40 级，西侧贴墙窄梯转向上层。休息段、门洞和顶棚尺寸含推估，通行范围止于玻璃门。按[三线检查方法](https://github.com/woxing2023/westlake-yungu/blob/c3b0672c824769abfa2e5c8dc9f32a1828d6ef5b/v44/checks/V44/library.json)验证网页版行走。
- H3 与 H4 前坪取 [V44-H34-GRASS 和石框](https://github.com/woxing2023/westlake-yungu/blob/c3b0672c824769abfa2e5c8dc9f32a1828d6ef5b/v44/master/campus.json)的相对边界，约 20.07 × 4.72 米，以 H3 西南角配准。草坪单独开孔，坐缘与停车位置按本地庭院布置。
- 北中轴双汊桥参考 [HY-BR-18](https://github.com/woxing2023/westlake-yungu/blob/c3b0672c824769abfa2e5c8dc9f32a1828d6ef5b/v44/master/crossings44.json) 中的桥南树池与支承关系。桥面开口、桥台、树木和栏杆依据本地河道布置。保留东侧曲桥走向。南侧两桥采用各自的设计纵断面作为参考，[设计升幅、桥头高差](https://github.com/woxing2023/westlake-yungu/blob/c3b0672c824769abfa2e5c8dc9f32a1828d6ef5b/v44/master/bridges.json)与生成脚本采用的相对水位分开处理。
- 三维场景使用米制局部坐标。设计资料、航拍观察和重建参数均不具备竣工测量精度。

## 水环与建筑参考

参考 SH0526313 与 WestlakeHive 贡献的 [云谷模型 PR #1](https://github.com/westlakehive/open-campus-3d/pull/1)，采用 [aadc248 · iter20 分件与校核记录](https://github.com/westlakehive/open-campus-3d/tree/aadc24829799269b139406a81b1f11ea68a99c38/models/yungu-campus/source) 中的形体信息。上述 WestlakeHive 分件中的部分建筑改编自 [woxing2023 / westlake-yungu v0.6.0](https://github.com/woxing2023/westlake-yungu)。模型与本次重建按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 署名和共享。上游脚本采用 MIT 许可。本次保留本地坐标与道路端点，按参考轮廓重新生成几何，未并入上游脚本或网格。

- 对照[《西湖大学建设工程水土保持方案（变更）报告书》附图 4、6-3、6-4](https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web1838/site/attach/0/fcb9608bd1e2425e8666287dfb0457da.pdf#page=187)、上游 06 和 07 号桥与[航拍 6–11 秒](https://youtu.be/1m0MSogWywU?t=6)，重建师生服务中心前东桥和行政楼前西桥。模型桥面相对路端分别抬高 1.30 米和 1.08 米。桥长沿用本地路网，支点按本地河岸布置。开孔、栏杆、绿化和救生圈参照画面估算。
- 对照上游行政楼和师生服务中心的网格包络，将两处穹顶最高点从约 29.2 米调至约 23.9 米。重做分层金属檐、玻璃带与屋面绿化，并细化学术交流中心的幕墙、屋顶分区和设备遮棚。
- 参考上游图书中心北岸坐阶布局，在现有水岸与树隙间设计六组石阶和座面。树位、材料、数量与高差按本地场景推估。学术会堂入口标识、柱廊地面、图书中心退台铺装按航拍观察补充。
- 对照 10 号组院楼立面，调整九栋院楼的基座、外挑框、竖向采光带与分层遮阳。柱网和楼层高度按本模型对齐。会堂入口补入门框与门楣。
- 参考 11 号桥和[航拍约 74 秒](https://youtu.be/1m0MSogWywU?t=74)的进桥位置，调整西侧格构桥首道拱架，补上交叉拉杆和铺装。格构间距按镜头估算。
- 对照 30 号体育馆和[航拍约 132 秒](https://youtu.be/1m0MSogWywU?t=132)，重建两段弧形屋盖、高窗和外廊。南侧楼梯采用四跑布局，接入标高 13.46 米的露台。跑道和球门增加标线、侧网。

尺寸是本模型的参数。设计阶段图纸、上游重建与实景有偏差，未做竣工测绘。

## 校园与环境

- 地图 © OpenStreetMap contributors，采用 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)，见 [署名说明](https://www.openstreetmap.org/copyright)。依据 [Geofabrik 浙江摘录](https://download.geofabrik.de/asia/china/zhejiang.html) 整理的 [校园图层](../assets/data/campus-osm.json) 与 [道路图层](../assets/data/city-arteries.json) 继续按 ODbL 1.0 提供。本项目的模型包含由这些图层生成的建筑、道路与水系。
- Contains modified Copernicus Sentinel data 2026. 使用 [Sentinel-2 Level-2A](https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a) 的多期地表反射率估算远景色彩和建成区轮廓。影像编号为 S2C_51RTP_20260731_0_L2A、S2C_51RTP_20261009_0_L2A 和 S2A_51RTP_20261130_0_L2A。见 [Copernicus 数据说明](https://dataspace.copernicus.eu/terms-and-conditions)。
- 远景高程由 [Mapzen / Tilezen Terrarium](https://registry.opendata.aws/terrain-tiles/) 瓦片采样，见 [Joerd 上游数据来源](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。远景城市采用估算体量。图上的道路和建筑不得用于实际导航或测绘。
- 建筑比例参考 [HENN](https://www.henn.com/en/project/westlake-university)、[UAD 一期项目](https://www.gooood.cn/westlake-university-yungu-campus-phase-i-by-uad.htm)、[校园建筑摄影](https://www.archiposition.com/items/114f1da559) 与 [西湖大学公开导览图](https://en.westlake.edu.cn/campus_life/visit_westlake/202309/W020230925509907989484.png)。南门立体铜字依据 [校方公开场景照片](https://medai.lab.westlake.edu.cn/__local/E/E6/21/C8B008A8822CEFE5F220D91F09A_5AF79BC2_1EF549.png) 重建。拍摄视角对照了 [校园航拍](https://youtu.be/1m0MSogWywU)。站内缩略图与环视素材由本项目的 Blender 场景生成。
- 项目方法参考 [西湖校园项目](https://github.com/Westlake-AGI-Lab/westlake-campus-game)、[Shuimu-Tsinghua](https://github.com/FangWHao/Shuimu-Tsinghua)、[DUT-Modeling](https://github.com/ruihong1109-ctrl/DUT-Modeling)。未收录上述项目的源码或游戏资源，也没有放入参考片音画或原始建筑摄影。

## 云影远景

「西站远眺」机位朝向杭州西站。高铁沿场景内的两条轨道运行，时刻为模拟。站区和周围街区包含规划方案与估算楼群。地形、线路与楼宇的资料见[远景来源与建模说明](horizon.md)。分区地形使用 Three.js 随附的 meshoptimizer 解码器，见 [MIT 许可](../LICENSES/meshoptimizer-MIT.md)。

## 实时素材

- 三维加载、动画和渲染使用 [Three.js](https://threejs.org/) r180，MIT 许可，许可文本见 [three-MIT.txt](../LICENSES/three-MIT.txt)。编译使用 esbuild，页面运行时无 CDN 依赖。
- 天空来自 Poly Haven 的 [Kloofendal 48d Partly Cloudy](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)、[Kloofendal Overcast](https://polyhaven.com/a/kloofendal_overcast_puresky) 与 [Qwantani Dusk 2](https://polyhaven.com/a/qwantani_dusk_2_puresky)，作者包括 Greg Zaal 与 Jarod Guest。地面纹理采用 granite_tile、clean_asphalt、concrete_pavement_02、grass_ground 与 asphalt_snow。见 [Poly Haven CC0 许可](https://polyhaven.com/license) 与 [原始素材清单](assets.json)。
- 参与实时漫游的两个人物由 Grab3D 的 [Man in T-shirt](https://grab3d.com/models/characters/man-in-t-shirt/) 与 [Woman in Sweater](https://grab3d.com/models/characters/woman-in-sweater/) 通用绑定模型本地转换，使用已有的步行骨骼动画。素材按 CC0 提供。清单另列出 Blender 渲染画面中使用的公共领域通用角色与车辆。
- 11 种树型为本项目程序化生成。各树型用 Cycles 分别渲染 5°、42° 和 83° 的正交视图。三维漫游中的树冠按观察角度选择投影，树干保留独立几何。
- 配乐为独立作品。采样来自 Sam Gossner 与贡献者的 [Versilian Studios VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/)，参阅 [CC0 版本记录](https://github.com/sgossner/VSCO-2-CE/blob/440300901dfe9275fd84e0b7763af1f8443ae62e/LICENSE)。
- 本仓库脚本以 [Apache-2.0](../LICENSES/Apache-2.0.txt) 提供。原创模型、渲染图、音乐与文档以 [CC BY-SA 4.0](../LICENSES/CC-BY-SA-4.0.txt) 提供。二次发布截图、模型和影像时请保留项目、OSM 与数据来源署名。

## 近景、光照与运镜

- `architecture.gz` 是本项目的 Blender 航拍母版外景近景层。150 个网格批次，合计 2,984,975 个三角面。坐标按网格范围分轴量化。仍以 `campus.glb` 为场景底图，按整栋建筑切换细节。
- `understory.bin` 和 `understory.webp` 包含 35,635 处灌木与花境的布局和在 Blender 中渲染的树种图集。`sunlight.gz` 记录同一场景的太阳直射、天空遮挡与树冠投影。水面用镜像相机和水线截面渲染，采用 Eric Lengyel 的斜截视锥原理，参照 Three.js Reflector 实现。
- 导出的彩色画面、深度视频和截图均为校园模拟，沿用上述模型和地图的署名要求。编码在浏览器内完成，不包含实拍素材。

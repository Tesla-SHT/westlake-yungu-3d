# 云谷校区的素材与重建依据

这是一个非官方的西湖大学云谷校区三维作品。建筑、材质、陈设、人物活动、冬季天气和夜景都含视觉推估。学校没有提供本项目的竣工模型或测绘验收。片中的室内段使用独立搭建的场景。

## 地图、地形与远景

- © OpenStreetMap contributors · [署名及版权说明](https://www.openstreetmap.org/copyright) · [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)。采用 2026 年 12 月 18 日的 [Geofabrik 浙江省摘录](https://download.geofabrik.de/asia/china/zhejiang.html)。保留建筑轮廓、部件、桥段、水体和道路等信息，在本地米制坐标中整理为 [校区图层](references/campus-osm.json) 和 [周边路网](references/city-arteries.json)。两份派生数据库均继续按 ODbL 1.0 提供。建筑轮廓条目中含附楼和部件，计数不等于楼栋数。
- Contains modified Copernicus Sentinel data 2026. [Copernicus 数据说明](https://dataspace.copernicus.eu/terms-and-conditions) · [Element 84 Earth Search](https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a) · [AWS Sentinel COGs](https://registry.opendata.aws/sentinel-2-l2a-cogs/)。使用 S2C_51RTP_20260731_0_L2A、S2C_51RTP_20261009_0_L2A 和 S2A_51RTP_20261130_0_L2A 的红、绿、蓝及近红外通道。按 10 米网格重投影和筛选，用于远景颜色、植被分布和粗略位置核对。保存在 [覆盖层](references/cover.npz) 与 [远景底图](references/hinterland.png)。
- 地形来自 [Mapzen / Tilezen Terrarium](https://registry.opendata.aws/terrain-tiles/) 的高程瓦片。[Joerd 来源及署名](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) 列出包括 USGS 和 NASA 在内的上游数据提供者。[高程采样](references/relief.npz) 用于远山轮廓。校内铺地以局部零高程为基准，远景天际线和亮灯状态由脚本推估。

## 建筑与摄影参考

| 依据 | 使用范围 |
| --- | --- |
| [HENN 项目页](https://www.henn.com/en/project/westlake-university)及[谷德项目刊载](https://www.gooood.cn/westlake-university-by-henn.htm)，摄影包括田方方 | 鸟瞰构图、院楼间距、屋面和环廊层次 |
| [浙江大学建筑设计研究院 UAD 的一期项目](https://www.gooood.cn/westlake-university-yungu-campus-phase-i-by-uad.htm)及[公开航拍](https://youtu.be/ricdemTkcJo) | 梁柱和开间比例、会堂柱廊、图书中心退台与多视角核对 |
| [有方，西湖大学云谷校区建筑摄影](https://www.archiposition.com/items/114f1da559)，陈曦工作室 | 南北轴、近景外立面和夜景参考 |
| [上海建工，西湖大学建设工程施工总承包资料](https://www.hzxh.gov.cn/module/download/downfile.jsp?classid=0&filename=374d7028c9ae45e381dab3edeb95d8b7.pdf#page=5) | 早期体量、层数和分区交叉核对，设计指标与现状可能不同 |
| [西湖大学校园介绍](https://zh-ugadmissions.westlake.edu.cn/WhyWestlake/WestlakeCampus/)、[校园导览图](https://en.westlake.edu.cn/campus_life/visit_westlake/202309/W020230925509907989484.png)、[书院相关报道](https://www.westlake.edu.cn/news_events/westlakenews/UniversityNews/202503/t20250321_53557.shtml)、[图书中心相关报道](https://en.westlake.edu.cn/news_events/westlakenews/UniversityNews/202605/t20260520_66795.html) | 各建筑之间的关系、名称和近年开放情况 |
| [校门铭牌参考照片](https://medai.lab.westlake.edu.cn/__local/E/E6/21/C8B008A8822CEFE5F220D91F09A_5AF79BC2_1EF549.png)及[国旗制法说明](https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_5e1206b52a484dfdba6ea8b76d75a7f0.html) | 按实景测读铭牌字形轮廓并重建金属立体字，按比例生成旗面。校名、字样和标志权利归各自权利人，未取得学校背书 |
| [西湖大学航拍](https://youtu.be/1m0MSogWywU) | 对照 25 fps 时间线、机位变化、日夜镜头和局部建筑细节。选取特征点拟合部分构图，其余相机路径与室内布景重新设计 |

以上网页、照片和视频用于观察与校核。成片全部由本项目的三维场景、独立配乐和新绘制的片尾生成。交付包没有收录参考片的原始画面、音轨、原照片、视频截图或院校标志资源包。屋面和取景误差统计只衡量选定图像中的对齐程度。控制点中有参与拟合和建模的点，数值不能解释为独立的地理精度。

## 制作方法的参考

- [Westlake-AGI-Lab / westlake-campus-game](https://github.com/Westlake-AGI-Lab/westlake-campus-game) 的校园场景与资料清单用于了解已有工作。
- [FangWHao / Shuimu-Tsinghua](https://github.com/FangWHao/Shuimu-Tsinghua) 与 [ruihong1109-ctrl / DUT-Modeling](https://github.com/ruihong1109-ctrl/DUT-Modeling) 用于比较程序化建筑、植被、环境与镜头组织方法。
- [清华校园建模展示](https://www.bilibili.com/video/BV16HC2zdEtz/) 用作观看效果参考。本目录的影视重建独立生成。仓库另收录早期试作底模，其上游 MIT 许可与转换记录单独放在 models/yungu-campus/references/。

## 可再用的素材

- 灯光环境、树皮、铺地、木材及雪材质来自 [Poly Haven](https://polyhaven.com/license)。人形、自行车及车辆采用 [Tevy](https://tevy.dev/) 与 [Grab3D](https://grab3d.com/) 的通用模型。选用的条目按 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 提供。[素材清单](references/assets.json) 列出每个入选页面、下载地址、作者或提供者、文件大小和 SHA-256。使用其中 32 个材质与天空文件和 15 个本地转换的 Blender 素材库。人物为通用角色，未转录参考视频里的真人形象。
- 文字排版使用 [Noto Sans CJK、Noto Serif CJK](https://github.com/notofonts/noto-cjk)，[SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/)。字幕、图集和片尾渲染为图像，场景文字转成网格。包内不含字体文件。
- 乐谱和混音由本项目独立制作。乐器采样选自 [Versilian Studios VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/)，Sam Gossner 与贡献者，[CC0 版本记录](https://github.com/sgossner/VSCO-2-CE/blob/440300901dfe9275fd84e0b7763af1f8443ae62e/LICENSE)。[乐器清单](references/samples.json) 固定了 Git 版本与 102 个采样的路径和校验值。制作未使用航拍原声。

## 使用说明

原创建模、预览和文档遵循 Open Campus 3D 的 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)，本项目代码遵循 [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0)。源码包内附仓库的 LICENSE 和 LICENSES 目录。地图、公共数据和第三方素材保留各自的来源与许可。将图片或成片独立使用时，请一并保留地图、卫星数据与项目署名。雪景宜标明为三维模拟。

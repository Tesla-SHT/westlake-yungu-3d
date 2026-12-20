# 西湖大学云谷校区 · 影视重建

[五套可编辑的 Blender 场景](https://github.com/Tesla-SHT/westlake-yungu-3d/releases/download/v2.0.0/Yungu-Blender.zip) · [建模与配乐素材](https://github.com/Tesla-SHT/westlake-yungu-3d/releases/download/v2.0.0/Yungu-Assets.zip) · [校园 GLB](https://github.com/Tesla-SHT/westlake-yungu-3d/blob/main/assets/campus.glb) · [网页录制相机](https://github.com/Tesla-SHT/westlake-yungu-3d/blob/main/docs/walk.md)

在 Blender 里改模型、换机位，只需下载第一个压缩包。打开 `Yungu-Campus.blend`，跳到第 121 帧，按小键盘 0 查看南门。场景已打包贴图，可直接离线渲染。网页版在仓库根目录的 `assets/campus.glb` 使用同一套建筑的轻量几何。

这里保留了建模、相机、灯光、雪景、配乐和后期制作脚本。下表前五项是发布的场景，其余剪辑工程、完整影片及控制序列可在本地制作。后文「交付目录」指按流程生成的 `finished/`。用于生成该目录的[文档模板](templates/)按成片目录组织路径。

![云谷校区白天轻量模型](preview.webp)

## 校园取景

[图书中心西梯](https://tesla-sht.github.io/westlake-yungu-3d/#library-west)沿墙向东上行，转过平台可以看到三层凹入的玻璃门。[北廊](https://tesla-sht.github.io/westlake-yungu-3d/#library-north)下的阶梯通向二层露台，花池之间留有步道。

学术环外围的院楼有分层遮阳与竖向采光带。南侧两座拱桥的桥面从路端抬向跨中，东桥和西桥的升幅分别为 1.30 米、1.08 米。沿水岸还能看到格构拱架、图书中心北岸坐阶、北中轴桥的石框树池和玻璃栏杆。有关几何、材质和估算依据，见[来源记录](SOURCES.md)。

## 场景划分

| 文件 | 帧号 | 用途 |
| --- | --- | --- |
| `Yungu-Campus.blend` | 1–1440，24 fps | 12 段各 5 秒的机位，另有 121–720 帧连续航线。已输出其中 5 段 4K 动画和全部 12 张代表帧 |
| `FPV/Westlake-FPV.blend` | 0–3970 与 6639–7583，25 fps | 根据公开航拍重建的日间和暮色外景，22 个镜头 |
| `FPV/Yungu-Studio.blend` | 3971–6638，25 fps | 15 个独立室内布景。坐标与真实校园内部无关 |
| `winter/Yungu-Snow.blend` | 1–1332，24 fps | 雪景的 8 段运动机位和 12 个静态机位，合计 20 幅照片 |
| `winter/South-Gate-Match.blend` | 121–240，24 fps | 首发竖片的南门匹配镜头，使用与夏季相同的相机轨迹 |
| `FPV/Yungu-FPV-Edit.blend` | 0–1499，25 fps | 一分钟穿越云谷，11 镜 Cycles，40 秒日景、20 秒夜景 |
| `FPV/Exterior-Edit.blend` | 0–4915，25 fps | 环行云谷，22 镜全外景，1920 × 1080 |
| `FPV/Study-Edit.blend` | 0–7759，25 fps | 掠过云谷，37 镜预演和 176 帧独立片尾，1280 × 720 |
| `video/Yungu-Campus-Edit.blend` | 600 帧，24 fps | 云谷一日，5 段 4K 画面 |
| `social/First-Snow-Edit.blend` | 576 帧，24 fps | 如果西湖大学下雪了，十段晴雪竖片 |
| `social/three-skies/Three-Skies-Edit.blend` | 600 帧，24 fps | 同一处云谷，三种光景，三个可替换画面层 |
| `winter/Snowfall-Edit.blend` | 1–1008 或 1–144，24 fps | 横屏合集和两个竖屏场景 |

室外场景中一个 Blender 单位等于一米，原点靠近学术环中央。+X 向东，+Y 向北，+Z 向上。通过 OpenStreetMap、建筑摄影、设计资料和公开视频约束轮廓、尺度及机位。主楼、屋顶设备、内部陈设和校外环境都有推估。详细依据和许可见 [SOURCES.md](SOURCES.md)。没有测绘精度承诺。

## 从交付项目改机位

1. 用 Blender 打开三维工程的副本，按小键盘 0 进入相机。拖到对应帧，按 F12 渲染。检查输出宽高，特别是竖向构图。
2. 场景按时间轴标记换镜头。改已有轨迹时，选中当前标记绑定的相机，在图形编辑器中修改位置与四元数曲线。换成任意相机时，先在副本中解除相关标记的相机绑定。
3. 校园母版的 Flight 相机在 121–720 帧另有连续动画。下方的 `--flight` 选项只在渲染进程里切换，不会写回磁盘。
4. 雪景时间轴在 667 帧进入蓝调时刻。F12 使用集合 00X 中的原生降雪。正式合成时用 `--rgb-z` 关闭这层，按相同的三维雪粒初始条件和光轴深度计算前后遮挡、运动模糊、景深和受光。仅渲染 F12 时，雪粒外观与成片会略有差异。
5. 视频剪辑工程依赖相对路径。打包移动时保留 `FPV/minute/`、`FPV/exterior/clips/`、`FPV/study/`、`winter/clean/`、`social/`、`ai/main/clips/` 和 `score/`。三维文件单独移动时不依赖这些目录。

## 从源码构建

以下命令在仓库的 `models/yungu-campus-film/` 目录运行。先解压 `Yungu-Assets.zip`，将其中的 `assets/` 和 `sound/` 放到本目录。仓库根目录的同名 `assets/` 是网页资源，请分开保留。使用新的输出目录，避免同名的已有文件。参考环境为 Linux x86-64、CPython 3.11、bpy 4.5.3 LTS、FFmpeg 与 ffprobe、支持 C++17 的 g++、系统 Noto Sans CJK 和 Noto Serif CJK。渲染时使用 Cycles。Blender 桌面端 4.5 和 5.2 可打开交付工程，生成脚本使用固定的 4.5 API。

```bash
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
export PYTHONPATH="$PWD/source"
export YUNGU_ASSETS="$PWD/assets"
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1
OUT="$PWD/finished"
RAW="$PWD/production"
WALK="$(cd ../.. && pwd)"
mkdir -p "$OUT"/{ai,FPV,winter,review,score,video,stills,social} "$RAW"
cp -r "$WALK/LICENSE" "$WALK/LICENSES" references SOURCES.md "$OUT/"
cp templates/使用说明.md.in "$OUT/使用说明.md"
cp templates/AI视频指南.md.in "$OUT/ai/使用说明.md"
cp templates/发布建议.md.in "$OUT/social/发布建议.md"
```

下文是 Bash 命令。`WALK` 指向解压后含 assets、src 和 package.json 的网站根目录。按实际解压位置调整。建模与 Cycles 渲染可以独立运行，EGL 航拍、全景打包与网页资源检查要先准备好该目录。EGL 需要可用的 OpenGL 计算着色器及相应图形驱动。素材包解压时请核验 `sha256sum -c --quiet SHA256SUMS`。在源代码仓库直接运行时，LICENSE 与 LICENSES 位于仓库根目录。

若使用 uv，在新虚拟环境中可用 `uv pip install --default-index https://pypi.org/simple -r requirements.txt`。实际测试的 bpy 4.5.3 轮子内部 WHEEL 元数据标为 cp39，uv 的安装后平台检查会提示不匹配。在本项目使用的 CPython 3.11 环境中，该轮子能完成导入、建模和渲染。在新机器上请首先验证实际导入。

```bash
python -c "import bpy, OpenEXR, cv2, numpy, shapely, scipy; print(bpy.app.version_string)"
```

解压后的素材包包含开放素材和乐器采样，以下两条命令只校验本地文件。

```bash
python source/fetch_assets.py --check-prepared
python -m soundtrack.samples sound/vsco --verify
```

如果不下载预制素材包，选择从上游重新获取，先执行以下获取步骤，再校验。素材版本已固定。本地重新烘焙出的 Blender 库可能因 Blender 的序列化而与原准备包的文件哈希不同，`--check-prepared` 只用于原准备包。自行烘焙时用 `--offline` 校验下载源文件。

```bash
npm ci --prefix source/conversion --ignore-scripts
python source/fetch_assets.py --prepare
python source/fetch_assets.py --offline
python -m soundtrack.samples sound/vsco
```

下列步骤可以分别运行。创建轻量网页模型不必导入行人和车辆库。静态网页模型保留建筑组、道路、水体和实例化植物，适合快速查看布局。

```bash
python source/build.py "$OUT/Yungu-Campus.blend"
python source/export_cameras.py "$OUT/Yungu-Campus.blend" "$OUT/ai"
python -m drone.build_flight "$OUT/Yungu-Campus.blend" "$OUT/FPV/Westlake-FPV.blend"
python -m drone.build_studio "$OUT/FPV/Yungu-Studio.blend"
python -m winter.build "$OUT/Yungu-Campus.blend" "$OUT/winter/Yungu-Snow.blend"
python source/web.py "$OUT/Yungu-Campus.glb"
python -m winter.match "$OUT/winter/Yungu-Snow.blend" "$OUT/ai/main/cameras.json" "$OUT/winter/South-Gate-Match.blend"
python -m soundtrack.master sound/vsco "$OUT/score"
for cue in waltz circuit windows; do
  python -m soundtrack.reels sound/vsco "$OUT/score" --cue "$cue"
done
python -m soundtrack.exterior sound/vsco "$OUT/score"
python -m winter.flakes "$RAW/snow.so"
```

## 渲染与组片

完整制作需要长时间 GPU 渲染，并会生成数十 GB 的原始帧。试拍可先在单独的输出目录运行一帧。每个生产目录都有 `settings.json`，记录工程哈希、画幅、采样、降噪、快门等设置。`receipts` 中每帧的记录在文件检查完成后写入。使用相同命令可从缺帧继续。如果修改了工程、采样或分辨率，请用新的输出目录。

下列命令使用 NVIDIA OptiX。可用 `--match` 加设备名片段选择一台设备，或切换到 `--backend CPU`。CPU 版使用 OpenImageDenoise。不同设备渲染的像素和降噪结果会有差异。两个进程可以处理同一目录中互不重叠的帧区间。

```bash
python source/render.py "$OUT/Yungu-Campus.blend" "$RAW/test" \
  --backend OPTIX --frames 60 --width 960 --samples 12 --minimum 3 --rgb-only

python source/render.py "$OUT/Yungu-Campus.blend" "$RAW/main" \
  --backend OPTIX --width 3840 --frames 1-480,540,660,780,900,1020,1140,1201-1320,1380 \
  --samples 100 --minimum 11 --threshold .025 --brief
python source/boards.py "$RAW" "$OUT" main
python source/encode.py "$RAW" "$OUT" main --ready
python source/selected.py "$OUT"
python source/score_selected.py "$OUT"
python source/keyframes.py "$RAW" "$OUT" --main-only
python source/plates.py "$RAW" "$OUT"
python source/gate_kit.py "$OUT"
```

这里共渲染 607 帧。首四镜和第十一镜各 120 帧，另七个机位各取一张代表帧。先用 `encode.py --ready` 只处理完整镜头，再由 `selected.py` 生成单独的 600 帧精选时间线。相机文件中的 master_frame 可回溯到原三维母版。原始图层压缩包体积较大，试运行可以先跳过 plates.py。

### 一分钟精选、完整外景和分镜预演

航拍的日景、室内、夜景共用以 0 开始的帧号。外景三维文件的 3971–6638 帧留给室内工程。渲染分段时保留原帧号。下面仅渲染交付版本使用的 Cycles 时间段。第 22 镜自 4369 帧起走 720p 室内流程。

```bash
FPV="$OUT/FPV/Westlake-FPV.blend"
ROOM="$OUT/FPV/Yungu-Studio.blend"
python source/render.py "$FPV" "$RAW/fpv-day" \
  --frames 0-280,715-1196,1591-1703,3780-3929 --backend OPTIX --width 1920 \
  --samples 32 --minimum 6 --threshold .048 --rgb-only --bounces 3 --steady-set --shutter .32 --batch 96 --brief
python source/render.py "$FPV" "$RAW/fpv-night" \
  --frames 7072-7583 --backend OPTIX --width 1920 --samples 36 --minimum 6 --threshold .045 \
  --rgb-only --bounces 3 --steady-set --shutter .32 --batch 96 --brief
python source/render.py "$ROOM" "$RAW/studio" \
  --frames 3971-4368 --backend OPTIX --width 1920 --samples 36 --minimum 6 --threshold .045 \
  --rgb-only --bounces 5 --shutter .30 --batch 64 --brief
python source/render.py "$ROOM" "$RAW/draft-studio" \
  --frames 4369-6638 --backend OPTIX --width 1280 --samples 12 --minimum 4 --threshold .07 \
  --rgb-only --bounces 4 --shutter .29 --batch 64 --brief

# 先生成合并的相机表、分镜、地点字幕和已有的整段样片。
python -m drone.cut "$RAW" "$OUT" --ready
python -m drone.minute "$RAW" "$OUT"
python -m drone.night_reel "$OUT"
```

完整外景与长版预演共享 14 镜的 EGL 场景和相机。先从同一外景母版准备建筑、植物、逐帧人物和车辆缓存。场景还用到漫游项目里的远景、树、路灯与环境数据。日夜时段相同镜头按各自的分辨率和调色重新渲染。首次运行将全部计算，重跑会先核对已完成段的参数和文件哈希。

```bash
GEO="$RAW/architecture-v2"
python -m drone.architecture "$FPV" "$GEO"
python -m drone.garden "$FPV" "$GEO"
python -m drone.cast_cache "$FPV" "$GEO/cast"
python -m drone.study "$RAW" "$OUT" "$WALK" --architecture "$GEO" --width 2560 --samples 2 --group all
python -m drone.exterior_cut "$RAW" "$OUT" "$WALK" "$GEO" --width 3072 --samples 2 --group all
```

`drone.exterior` 定义外景相机和路径，`drone.exterior_cut` 使用已经重建的相机组片。完整外景 4916 帧，成片第 3971 帧接回母版 6639。全长预演 7760 帧，其中 176 帧为重新绘制的片尾。室内只参加全长预演。两种组片命令都支持 `--group gpu` 与 `--group cycles` 预先分批准备素材，最后仍需以相同设置运行 `--group all`。

雪景横片与竖片的画幅、相机与雪粒分别设置。以下 4K 画幅中的 20 个帧号与 `winter/cameras/views.json` 中的 `still` 对应。生成雪景时保留深度图。

```bash
SNOW="$OUT/winter/Yungu-Snow.blend"
python source/render.py "$SNOW" "$RAW/snow-prints/h" \
  --frames 84,252,420,650,653,656,659,662,750,918,1086,1316,1319,1322,1328 \
  --width 3840 --height 2160 --backend OPTIX --samples 112 --minimum 12 --threshold .022 \
  --rgb-z --bounces 5 --steady-set --brief
python source/render.py "$SNOW" "$RAW/snow-prints/v" \
  --frames 576,665,1242,1325,1331 --width 2160 --height 3840 \
  --backend OPTIX --samples 112 --minimum 12 --threshold .022 --rgb-z --bounces 5 --steady-set --brief
python source/render.py "$SNOW" "$RAW/winter" \
  --frames 1-504,667-1170 --width 1920 --height 1080 --backend OPTIX \
  --samples 38 --minimum 6 --threshold .042 --rgb-z --bounces 3 --steady-set --batch 84 --brief
python source/render.py "$SNOW" "$RAW/winter-portraits" \
  --frames 505-648,1171-1314 --width 1080 --height 1920 --backend OPTIX \
  --samples 38 --minimum 6 --threshold .042 --rgb-z --bounces 3 --steady-set --batch 84 --brief
python -m winter.cut "$RAW" "$OUT" --threads 4
python -m winter.loops "$RAW" "$OUT" --threads 4
python source/album.py "$OUT" winter
python source/edit_project.py "$OUT" winter
python source/delivery.py "$OUT" prints
```

另有两条 12 秒 4K 定机位循环。它们使用第 659 和 1325 帧的无粒子 RGB 底片、16 位深度图与高度遮挡图。每片雪独立运动，回到初始位置前先渐隐。程序在第 288 帧额外计算一次曝光，与第 0 帧逐像素对照，只编码前 288 帧。建筑和相机保持固定。

`--steady-set` 固定切点之间的常值光照，关闭树冠的小幅摆动，保留角色、水波、交通和旗面动画。

### 全景、晴雪短片与网页资源

重新生成网页素材时，在网站副本操作。保留发行版中所有已经预制的素材。全景的 WebP 必须与当前视点记录一致，所以在新的副本里使用新目录生成，再替换副本内旧的 panorama 目录。选择 GPU 时请把下方 3090 改为实机设备名片段。

```bash
for weather in day dusk snow; do
  python source/panoramas.py "$OUT" "$RAW/spheres" "$weather" --match 3090
done
python source/compose_views.py "$RAW/spheres" "$RAW/panorama"
mkdir -p "$RAW/views-check/assets"
cp -r "$RAW/panorama" "$RAW/views-check/assets/"
python source/package_views.py "$RAW/spheres" "$OUT" "$RAW/views-check"

python source/render.py "$OUT/winter/South-Gate-Match.blend" "$RAW/match" \
  --frames 162-230 --width 1080 --height 1920 --backend OPTIX \
  --samples 32 --minimum 6 --threshold .045 --rgb-z --bounces 3 --steady-set --brief
python -m winter.social "$RAW" "$OUT" --kernel "$RAW/snow.so" --cache "$RAW/reel-frames"
python -m winter.social_strips "$RAW/reel-frames" "$OUT"
python -m winter.three_skies "$RAW/spheres" "$OUT" --kernel "$RAW/snow.so"
python -m winter.sky_strips "$RAW/spheres" "$OUT" --kernel "$RAW/snow.so"

for project in minute study exterior uhd social skies; do
  python source/edit_project.py "$OUT" "$project"
done
```

单独更新漫游站点时，`walk_flight.py` 使用一分钟版的 1500 个镜头位姿，`walk_detail.py` 和 `walk_light.py` 由同一份几何缓存导出精细建筑与光照。网站已含这些文件，直接浏览时无需重建。网页相机导入器和样例在交付版的 ai/walk/。仓库根目录的 README 说明了启动、构建和离线打包方法。

```bash
# 仅在新的工作副本里运行
python source/walk_flight.py "$OUT" "$WALK"
python source/walk_detail.py "$GEO" "$WALK"
python source/walk_light.py "$GEO" "$WALK"
(cd "$WALK" && npm ci && npm test && npm run build && npm run offline)
```

### 南门、图书中心和夜航的机位核对

南门参考摄影为 4:3。保持焦距和水平视场，恢复主点后，在相同相机下改变光照与积雪。另两个视角使用航拍相机的第 1671 和 7500 帧。核对页中的青点完全由交付相机计算，橙圈为人工标注。图书中心页的三点偏差采用实际影片镜头。独立的 check_roof.py 采用五帧径向标定，统计口径不同。

```bash
python validation/check_axis.py "$OUT/ai/scouts.json" "$OUT/review"
for view in axis-day axis-dusk axis-winter library night; do
  python source/landmark_view.py "$OUT" "$OUT/ai/landmarks" "$view"
done
python source/landmark_gallery.py "$OUT" --package
```

### 4:3 连续运镜《中轴入冬》

第 144 帧通过南门中轴参考位置。晴天、雪中白昼与暮色各 96 帧，三段共用一条连续的空间路径。开始前需要上一步的 axis-day/camera.json。生成的是制作副本，不更改五个主场景。下列命令与交付的收尾流程相同。若只想在 Blender 中调整机位，可直接运行中轴素材包里的 install_axis.py，选择同包的 cameras.json。

```bash
AXIS="$RAW/south-axis"
python source/axis_motion.py "$OUT" "$AXIS" day
python source/axis_motion.py "$OUT" "$AXIS" snow
python source/render.py "$AXIS/south-day.blend" "$AXIS/day" \
  --frames 132-227 --width 1920 --height 1440 --backend OPTIX --samples 32 \
  --minimum 5 --threshold .045 --rgb-z --steady-set --bounces 3 --batch 96 --brief
python source/render.py "$AXIS/south-snow.blend" "$AXIS/snow" \
  --frames 204-299,1038-1133 --width 1920 --height 1440 --backend OPTIX --samples 24 \
  --minimum 5 --threshold .045 --rgb-z --steady-set --bounces 3 --batch 96 --brief
python source/axis_finish.py "$RAW" "$OUT" --kernel "$RAW/snow.so" --package
python source/render.py "$AXIS/south-snow.blend" "$AXIS/poster/snow" \
  --frames 1086 --width 3840 --height 2880 --backend OPTIX --samples 112 \
  --minimum 12 --threshold .022 --rgb-z --steady-set --bounces 5 --brief
python source/axis_finish.py "$RAW" "$OUT" --kernel "$RAW/snow.so" --poster
python validation/check_axis_take.py "$OUT" "$OUT/winter/axis" "$OUT/review/axis-rig-45.json"
```

### 另行渲染全量素材

如果希望增加另外七段 4K 视频、连续航线或全长 1080p Cycles 版本，在独立的交付目录和生产目录重做上游建模与相机数据。以下扩展使用另外的帧集，其中有与精选版相同的文件名。请勿在已交付的目录运行全量命令。连续航线在三维母版内可直接取用，交付版提供了完整相机表。

```bash
# OUT 和 RAW 须已切换到独立目录，模型和相机表须先生成。
python source/render.py "$OUT/Yungu-Campus.blend" "$RAW/main" \
  --backend OPTIX --width 3840 --frames 1-1440 --samples 100 --minimum 11 --threshold .025 --brief
python source/render.py "$OUT/Yungu-Campus.blend" "$RAW/flight" --flight \
  --backend OPTIX --width 3840 --frames 121-720 --samples 72 --minimum 8 --threshold .031 --batch 48 --brief
for name in main flight; do
  python source/boards.py "$RAW" "$OUT" "$name"
  python source/encode.py "$RAW" "$OUT" "$name"
done
python source/keyframes.py "$RAW" "$OUT"
```

如需再渲染 37 镜全长 1080p，采用前面的 1920 宽度和各场景参数，把 fpv-day、studio、fpv-night 的帧段分别换为 0–3970、3971–6638、6639–7583。然后依次执行 `python -m drone.cut "$RAW" "$OUT"` 和 `python source/edit_project.py "$OUT" fpv`。它们分别复用一分钟版的成片与剪辑文件名。交付版本始终以 `minute` 工程和单独的 `study`、`exterior` 为准。

## 控制图供视频生成使用

- 每 5 秒一组，已交付的 `ai/main/clips` 有 5 组。每组内的 4K 视频、1080p 视频、首尾 PNG 和 4 条控制轨使用同一段时间。相机参数分别与各自的分辨率配套。
- `depth.mp4` 为便于观看的非线性近白远黑图，参数在同目录 `clip.json`。`classes.mp4` 为着色分区，`normals.mp4` 为相机空间法线，`edges.mp4` 为结构边缘。所有 MP4 都有视频压缩和色度抽样。
- 无损数据在 `$RAW/main` 与 `$RAW/flight` 的同名帧中。PNG16 深度像素 0 表示无效或裁切，其他位置沿光轴的米数为 `1600 − 1599.75 × p / 65535`。法线 RGB8 经 `RGB / 127.5 − 1` 后单位化，三个轴分别向右、向上、朝向相机。类别为 uint8，组件为 uint16。实例可以共用组件编号。导出世界法线 EXR 时加 `--retain-world`。
- `ai/scene.json`、`ai/objects.json` 和序列的 `cameras.json` 记录上述约定。OpenCV 外参为右、下、前，首个像素中心为 (0.5, 0.5)。将 Blender 位姿转为 OpenCV 坐标时要翻转相机的 Y 和 Z 方向。

## 校验与交付

```bash
python validation/check_packed.py "$OUT/Yungu-Campus.blend" "$OUT/review/packed-45.json"
python validation/check_motion.py "$OUT/Yungu-Campus.blend" "$OUT/review/motion.json"
python validation/check_axis.py "$OUT/ai/scouts.json" "$OUT/review"
python validation/check_roof.py "$OUT/review/library-roof.csv"
python validation/check_night.py "$OUT/review/night-pullback.json"
python validation/check_drone.py "$OUT/FPV/Westlake-FPV.blend" "$OUT/review/flight-clearance.json" --steps 5
python validation/check_drone.py "$OUT/winter/Yungu-Snow.blend" "$OUT/review/winter-clearance.json" --steps 5 --winter
python validation/check_studio.py "$OUT/FPV/Yungu-Studio.blend" "$OUT/review/studio-clearance.json"
python validation/check_release.py "$OUT/FPV/Westlake-FPV.blend" "$OUT/review/fpv-outdoor-45.json" "$OUT/FPV/outdoor"
python validation/check_release.py "$OUT/FPV/Yungu-Studio.blend" "$OUT/review/fpv-studio-45.json" "$OUT/FPV/studio"
python validation/check_release.py "$OUT/winter/Yungu-Snow.blend" "$OUT/review/winter-45.json" \
  "$OUT/winter/cameras/landscape" "$OUT/winter/cameras/portrait"
python validation/check_geometry_passes.py "$OUT/Yungu-Campus.blend" "$RAW/main" "$OUT/ai/main/cameras.json" \
  "$OUT/review/geometry-main.json" --frames 60,180,300,420,540,660,780,900,1020,1140,1260,1380
python validation/check_gate_match.py "$OUT" "$OUT/review/gate-match-45.json"
python validation/check_portrait_edits.py "$OUT" "$OUT/review/portrait-strips.json"
for scope in selected scored study exterior winter loops prints score; do
  python validation/check_media.py "$OUT" "$OUT/review/$scope.json" --scope "$scope"
done
for folder in FPV FPV/night social social/three-skies winter/axis; do
  python validation/check_short.py "$OUT" "$folder"
done
for project in minute study exterior winter uhd social skies; do
  python validation/check_edit.py "$OUT" "$project" "$OUT/review/edit-$project-45.json" --each-take
done
```

`check_media.py` 逐帧解码，核对时间戳、尺寸、字幕、音频、分段和完整剪辑。拼接的一致性检查按降低分辨率后的亮度帧比较。几何检查验证深度、组件、相机和当前网格的一致性。对参考照片做的像素拟合不能用来推断测绘精度。

### 交付文件与离线索引

下列命令针对所有资源齐备的新目录。生成索引前先准备网站 ZIP、Git bundle、离线网页、网页相机样例与导入器。若只生成了部分文件，可暂用 `gallery.py --available`。它仍然需要两项基础内容，即竖屏首发片和雪景原图合集。重建后的 ZIP 含时间戳，哈希可能改变。打包脚本会保留不同内容的已有 ZIP，需选择一个新的目标目录。

```bash
mkdir -p "$OUT/ai/walk"
cp "$WALK/tools/import_camera.py" "$OUT/ai/walk/"
cp "$WALK/release/Westlake-Walk.html" "$OUT/"
# 如使用包含提交历史的本地站点仓库
git -C "$WALK" archive --format=zip --prefix=westlake-yungu-walk/ -o "$OUT/westlake-yungu-walk.zip" HEAD
git -C "$WALK" bundle create "$OUT/westlake-yungu-walk.bundle" HEAD refs/heads/main
python source/delivery.py "$OUT" social
python source/delivery.py "$OUT" blender
python source/delivery.py "$OUT" source
python source/gallery.py "$OUT" --available
python source/pocket.py "$OUT" "$RAW/pocket"
python source/gallery.py "$OUT"
python source/delivery.py "$OUT" hashes
(cd "$OUT" && sha256sum -c --quiet SHA256SUMS)
```

Yungu-Pocket.zip 复用放映页和五条配乐片的剪辑点，视频保持原画幅与帧率，另以两遍 H.264 压缩，雪景图的长边缩为 2048 像素。先生成一次含素材索引的放映页，再制作便携版，最后运行严格检查的完整放映页。便携版的影片和图像只用于选片。

更新原始地图是可选步骤。脚本使用已固定的参考图层，不需要重复下载。若主动更换 OSM 提取日期或重新烘焙积雪遮挡高度图，请在独立副本中安装 `requirements-map.txt`，查看 `source/extract_site.py`、`source/extract_roads.py`、`source/extract_landscape.py` 和 `source/winter/shelter.py`，随后重新检查建筑编号、机位间距和相机。

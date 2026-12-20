# 云谷校区素材来源

本模型基于 Westlake Campus Game contributors 发布的 [westlake-campus-game v1.14.0](https://github.com/Westlake-AGI-Lab/westlake-campus-game/tree/179eb66bc408e66090b72848653aa5d6cdff270c)，固定版本为 `179eb66bc408e66090b72848653aa5d6cdff270c`。原项目将原创代码和生成素材按 [MIT 许可](./LICENSE.txt) 发布。模型文件中保留了版权和许可声明。原始照片和图纸不在授权范围内，本目录未收录这些文件。

## 位置与形状

- [campus-layout.json](./campus-layout.json) 从上游 [data/campus.json](https://github.com/Westlake-AGI-Lab/westlake-campus-game/blob/179eb66bc408e66090b72848653aa5d6cdff270c/data/campus.json) 筛选出室外建模相关数据和 29 个参考视角，省略游戏碰撞体、出生点等数据。建筑组的 `id` 对应 Blender 对象的 `source_id`，公开楼号见 `codes`。多个翼楼有时属于同一组。
- 上游的平面坐标以学术环圆心为原点，X 向东、Z 向南。Blender 坐标为 `(x, -z, y)`，其中 `y` 是上游高度。GLB 保持 Y 向上。单位均按米估算。
- [重建说明](https://github.com/Westlake-AGI-Lab/westlake-campus-game/blob/179eb66bc408e66090b72848653aa5d6cdff270c/docs/reconstruction-notes.md) 和 [已知限制](https://github.com/Westlake-AGI-Lab/westlake-campus-game/blob/179eb66bc408e66090b72848653aa5d6cdff270c/docs/known-limitations.md) 记录了总图比例、外观取舍及未校验项。当前工程只做室外展示，楼高、立面和场地标高未经过竣工测绘校验。

## Blender 转换

用上游 [client](https://github.com/Westlake-AGI-Lab/westlake-campus-game/tree/179eb66bc408e66090b72848653aa5d6cdff270c/client) 中的 `scene.ts`、`academic-loop.ts`、`landmarks.ts`、`landscape.ts` 生成室外几何。在实例合并之前记录楼组 ID，将重复构件按楼组和材质写入可编辑网格。81 组建筑共用一个坐标系。场地包含 285 条道路记录、91 个水面多边形、12 座主桥、2 条连接通道及简化植被。

调整了草地、水面和部分屋顶配色，保留基础材质，增加有厚度的底板、灯光、机位、运镜与深度输出。省略角色、动态效果、路牌文字和程序纹理。上游参数没有绑定到 Blender 修改器，修改参考 JSON 不会自动更新网格。

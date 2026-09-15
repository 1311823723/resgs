# UI特效动画

<cite>
**本文档引用文件**  
- [biaojichufa/numChange.json](file://client/assets/animation/biaojichufa/numChange.json)
- [border/qy_tx_jinengfadong.json](file://client/assets/animation/border/qy_tx_jinengfadong.json)
- [face/meigui/Ss_BiaoQing_PengBei_meigui.json](file://client/assets/animation/face/meigui/Ss_BiaoQing_PengBei_meigui.json)
- [face/pengbei/Ss_BiaoQing_PengBei.json](file://client/assets/animation/face/pengbei/Ss_BiaoQing_PengBei.json)
- [huanhua_bagua/aar_huanhua_bagua.json](file://client/assets/animation/huanhua_bagua/aar_huanhua_bagua.json)
- [client/src/core/ani.config.ts](file://client/src/core/ani.config.ts)
- [client/src/comps/ChooseItemComp.ts](file://client/src/comps/ChooseItemComp.ts)
- [client/src/comps/player/PlayerComp.ts](file://client/src/comps/player/PlayerComp.ts)
- [client/src/comps/room/RoomGameComp.ts](file://client/src/comps/room/RoomGameComp.ts)
- [client/src/comps/room/GameAniComp.ts](file://client/src/comps/room/GameAniComp.ts)
- [client/src/ui/UICard.ts](file://client/src/ui/UICard.ts)
</cite>

## 目录
1. [标记触发与边框特效实现](#标记触发与边框特效实现)
2. [数字变化动画配置与优化](#数字变化动画配置与优化)
3. [表情动画分类与调用接口](#表情动画分类与调用接口)
4. [幻化八卦粒子特效原理](#幻化八卦粒子特效原理)
5. [UI动画与用户交互绑定](#ui动画与用户交互绑定)
6. [图层管理与叠加关系](#图层管理与叠加关系)

## 标记触发与边框特效实现

项目中的标记触发（biaojichufa）和边框（border）特效通过LayaAir引擎的Spine骨骼动画系统实现。`numChange.json`用于数字变化动画，而`qy_tx_jinengfadong.json`则用于技能发动时的边框高亮效果。动画配置在`ani.config.ts`中定义，通过`AniConfig`类型统一管理。

标记触发机制通过`PlayerComp`组件中的`refreshMark`属性实现，当标记状态变化时，触发UI更新。边框特效通过`UICard`组件的`setCard`方法动态加载，结合`AssetsUrlMapping`映射资源路径，实现技能发动时的视觉反馈。

**本节内容分析了具体源文件中的实现逻辑**

**章节来源**
- [client/src/core/ani.config.ts](file://client/src/core/ani.config.ts#L0-L47)
- [client/src/comps/player/PlayerComp.ts](file://client/src/comps/player/PlayerComp.ts#L821-L861)
- [client/src/ui/UICard.ts](file://client/src/ui/UICard.ts#L468-L511)

## 数字变化动画配置与优化

`numChange.json`是基于Spine的数字变化补间动画配置文件，位于`client/assets/animation/biaojichufa/`目录下。该动画通过关键帧插值实现平滑的数字递增或递减效果，常用于血量、手牌数等数值变化场景。

在`ani.config.ts`中，`CardAni`枚举定义了多种卡牌动画状态，包括`PandingGood`、`PindianWin`等，这些状态通过`playAni`方法在`UICard`组件中触发。性能优化方面，采用对象池（Object Pool）机制复用动画实例，通过`Laya.Pool.getItemByClass`和`Laya.Pool.recover`管理资源生命周期，避免频繁创建销毁带来的性能损耗。

动画播放时使用`useFastRender`参数控制渲染模式，对于高频触发的动画（如手牌数变化）启用快速渲染以提升帧率。同时，通过`Laya.Tween.killAll`在组件回收时清除所有缓动，防止内存泄漏。

**本节内容分析了具体源文件中的动画配置和性能优化策略**

**章节来源**
- [client/src/core/ani.config.ts](file://client/src/core/ani.config.ts#L0-L47)
- [client/src/ui/UICard.ts](file://client/src/ui/UICard.ts#L468-L511)
- [client/assets/animation/biaojichufa/numChange.json](file://client/assets/animation/biaojichufa/numChange.json)

## 表情动画分类与调用接口

表情动画（face）系统采用分类体系管理，主要分为`meigui`（玫瑰）和`pengbei`（膨胀）两类，分别对应不同的情感表达。动画资源以Spine格式存储，如`Ss_BiaoQing_PengBei_meigui.json`和`Ss_BiaoQing_PengBei.json`。

调用接口通过`PlayerComp`的`playFaceAni`方法实现，该方法接收动画名称和数据参数。在`playFaceAni`中，首先检查`FaceAni`配置表获取动画配置，然后通过`Laya.loader.load`异步加载Spine资源。加载完成后，从对象池获取`Laya.Sprite`实例，设置位置、缩放等属性，并添加到指定容器。

动画播放完成后通过`once(Laya.Event.STOPPED)`监听事件，自动从父容器移除并回收到对象池，实现资源的高效管理。对于特殊动画如`chain`（连环）和`huihe`（回合），在方法内部有专门的逻辑处理。

**本节内容分析了具体源文件中的动画分类体系和调用机制**

**章节来源**
- [client/src/comps/player/PlayerComp.ts](file://client/src/comps/player/PlayerComp.ts#L821-L861)
- [client/assets/animation/face/meigui/Ss_BiaoQing_PengBei_meigui.json](file://client/assets/animation/face/meigui/Ss_BiaoQing_PengBei_meigui.json)
- [client/assets/animation/face/pengbei/Ss_BiaoQing_PengBei.json](file://client/assets/animation/face/pengbei/Ss_BiaoQing_PengBei.json)

## 幻化八卦粒子特效原理

`huanhua_bagua`（幻化八卦）特效通过`aar_huanhua_bagua.json` Spine动画实现，位于`client/assets/animation/huanhua_bagua/`目录。该特效采用粒子系统模拟八卦图旋转、光效扩散等视觉效果，结合骨骼动画实现复杂的运动轨迹。

在`ani.config.ts`中，`GlobalAni`配置表定义了全局动画，但`huanhua_bagua`作为特殊技能动画，其播放逻辑在`GameAniComp`的`skills`方法中处理。该方法通过`Laya.loader.load`加载`.lh`预制体，创建动画节点并添加到场景。

粒子特效的实现依赖于Spine的插槽（slot）和附件（attachment）机制，通过关键帧控制粒子发射器的参数（如发射速率、粒子寿命、颜色渐变等）。在`RoomGameComp`中，当检测到特定技能触发时，调用`ani.skills`方法播放对应动画，实现技能释放时的华丽视觉效果。

**本节内容分析了具体源文件中的粒子特效实现原理**

**章节来源**
- [client/src/comps/room/RoomGameComp.ts](file://client/src/comps/room/RoomGameComp.ts#L1036-L1068)
- [client/src/comps/room/GameAniComp.ts](file://client/src/comps/room/GameAniComp.ts#L100-L138)
- [client/assets/animation/huanhua_bagua/aar_huanhua_bagua.json](file://client/assets/animation/huanhua_bagua/aar_huanhua_bagua.json)

## UI动画与用户交互绑定

UI动画与用户交互通过事件监听机制绑定。`ChooseItemComp`组件提供`onClick`和`onLongClick`接口，分别处理点击和长按事件。在`onClick`中，通过`clickNode.on(Laya.Event.CLICK)`注册点击回调，执行传入的函数。

长按检测通过`MOUSE_DOWN`事件结合`Laya.timer.once`实现，设置500ms延迟触发`onHold`方法。`isApeHold`标志位防止在长按过程中触发点击事件。交互反馈动画如按钮点击、选项选中等，通过`setSelected`和`setCanClick`方法控制UI状态。

在`RoomGameComp`中，通过`owner.bg.on(Laya.Event.CLICK)`等语句将UI元素与游戏逻辑绑定，实现点击背景隐藏日志、点击设置按钮打开设置面板等功能。动画播放与交互紧密结合，如点击技能按钮时播放技能释放动画。

**本节内容分析了具体源文件中的用户交互绑定机制**

**章节来源**
- [client/src/comps/ChooseItemComp.ts](file://client/src/comps/ChooseItemComp.ts#L44-L92)
- [client/src/comps/room/RoomGameComp.ts](file://client/src/comps/room/RoomGameComp.ts#L1096-L1133)

## 图层管理与叠加关系

UI图层管理通过LayaAir的显示列表（Display List）实现，组件的`z-index`由添加顺序和`addChild`层级决定。核心原则是：后添加的组件覆盖先添加的组件，容器内部的子组件遵循文档流顺序。

在`PlayerComp`中，动画播放时通过`addTo.addChild?.(sprite)`指定父容器，确保动画出现在正确图层。例如，回合动画`huihe`添加到玩家组件，而全局动画如`gamestart`则添加到游戏根节点。

`UICard`组件的`moveTo`方法使用贝塞尔曲线动画，通过`Laya.Tween.create`创建缓动，确保卡牌移动时的视觉流畅性。动画组件如`panding_ani`（判定动画）通过`getComponent`获取，其层级由UI设计器预设。

图层叠加关系遵循：背景 < 卡牌/武将 < 动画特效 < 弹窗/提示。通过`visible`属性和`removeSelf`方法动态控制组件显隐，避免不必要的渲染开销。

**本节内容分析了具体源文件中的图层管理策略**

**章节来源**
- [client/src/comps/player/PlayerComp.ts](file://client/src/comps/player/PlayerComp.ts#L821-L861)
- [client/src/ui/UICard.ts](file://client/src/ui/UICard.ts#L468-L511)
- [client/src/comps/room/GameAniComp.ts](file://client/src/comps/room/GameAniComp.ts#L100-L138)
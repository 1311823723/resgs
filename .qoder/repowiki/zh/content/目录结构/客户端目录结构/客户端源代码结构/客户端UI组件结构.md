# 客户端UI组件结构

<cite>
**本文档中引用的文件**  
- [UICard.ts](file://client/src/ui/UICard.ts)
- [UICard.generated.ts](file://client/src/ui/UICard.generated.ts)
- [UIRoom.ts](file://client/src/ui/UIRoom.ts)
- [UIRoom.generated.ts](file://client/src/ui/UIRoom.generated.ts)
- [UISkillButton.ts](file://client/src/ui/UISkillButton.ts)
- [UISkillButton.generated.ts](file://client/src/ui/UISkillButton.generated.ts)
- [UIGeneralHp.ts](file://client/src/ui/UIGeneralHp.ts)
- [UIGeneralHp.generated.ts](file://client/src/ui/UIGeneralHp.generated.ts)
- [UIEquip.ts](file://client/src/ui/UIEquip.ts)
- [UIEquip.generated.ts](file://client/src/ui/UIEquip.generated.ts)
- [UIChooseCards.ts](file://client/src/ui/UIChooseCards.ts)
- [UIChooseCards.generated.ts](file://client/src/ui/UIChooseCards.generated.ts)
- [UITablePlayer.ts](file://client/src/ui/UITablePlayer.ts)
- [UITablePlayer.generated.ts](file://client/src/ui/UITablePlayer.generated.ts)
- [RoomTableComp.ts](file://client/src/comps/room/RoomTableComp.ts)
- [RoomState.ts](file://client/src/models/RoomStata.ts)
- [ChooseItemComp.ts](file://client/src/comps/ChooseItemComp.ts)
- [singleton.ts](file://client/src/singleton.ts)
</cite>

## 目录
1. [项目结构概述](#项目结构概述)
2. [核心UI组件解析](#核心ui组件解析)
3. [UI组件状态管理](#ui组件状态管理)
4. [事件处理机制](#事件处理机制)
5. [UI与游戏逻辑绑定](#ui与游戏逻辑绑定)
6. [generated.ts文件生成机制](#generatedts文件生成机制)
7. [UI组件复用与组合](#ui组件复用与组合)
8. [使用规范与最佳实践](#使用规范与最佳实践)
9. [UI组件层次图示](#ui组件层次图示)

## 项目结构概述

resgs项目的客户端UI组件主要位于`client/src/ui`目录下，采用LayaAir引擎的组件化架构。UI组件分为两类：基础组件（.ts）和自动生成的视图基类（.generated.ts）。这种分离设计实现了逻辑与视图的解耦，提高了代码的可维护性。

**Section sources**
- [UICard.ts](file://client/src/ui/UICard.ts)
- [UIRoom.ts](file://client/src/ui/UIRoom.ts)
- [UISkillButton.ts](file://client/src/ui/UISkillButton.ts)

## 核心UI组件解析

### UICard组件

UICard是游戏中的核心卡牌组件，负责渲染各种类型的卡牌（游戏牌、武将牌、军令牌、技能牌）。该组件通过静态工厂方法`createCard`、`createGeneral`、`createCommand`和`createSkill`实现不同类型的卡牌创建。

组件内部通过`type`控制器管理三种显示模式：'card'（卡牌）、'general'（武将）、'command'（军令）。`setCardData`方法根据卡牌数据动态加载图像资源，支持火杀、雷杀等特殊属性的视觉表现。

**Section sources**
- [UICard.ts](file://client/src/ui/UICard.ts#L26-L543)
- [UICard.generated.ts](file://client/src/ui/UICard.generated.ts)

### UIRoom组件

UIRoom是游戏房间的主界面组件，负责管理整个游戏房间的UI状态。组件通过`bindRoom`方法与后端Room实例绑定，建立双向通信。`openParams`参数用于接收房间初始化数据，支持回放功能的数据传递。

组件在`onAwake`生命周期中自动添加`RoomTableComp`组件，实现房间逻辑与UI的集成。通过`$`属性存储状态回调函数，实现对房间状态变化的响应式更新。

**Section sources**
- [UIRoom.ts](file://client/src/ui/UIRoom.ts#L9-L44)
- [RoomTableComp.ts](file://client/src/comps/room/RoomTableComp.ts)

### UISkillButton组件

UISkillButton是技能按钮组件，用于显示和交互角色技能。组件通过`set`方法根据技能标签（SkillTag）动态切换按钮外观：主动技能（proactive）、锁定技（lock）、觉醒技（awake）、限定技（limit）。

组件实现了对象池模式，通过`S.ui.getObjectFromPool`和`S.ui.retObjectFromPool`进行实例的获取和回收，优化内存使用。`mode`参数支持两种宽度模式（85px和173px），适应不同布局需求。

**Section sources**
- [UISkillButton.ts](file://client/src/ui/UISkillButton.ts#L8-L73)
- [UISkillButton.generated.ts](file://client/src/ui/UISkillButton.generated.ts)

## UI组件状态管理

UI组件采用基于对象池的状态管理模式。所有可复用的UI组件都实现`ObjectPoolItem`接口，通过`onGet`和`onRet`生命周期方法管理组件的激活和回收状态。

```mermaid
flowchart TD
A[组件创建] --> B{对象池中存在?}
B --> |是| C[从对象池获取]
B --> |否| D[创建新实例]
C --> E[调用onGet初始化]
D --> E
E --> F[组件使用]
F --> G[组件销毁]
G --> H[调用onRet重置]
H --> I[返回对象池]
```

**Diagram sources**
- [UICard.ts](file://client/src/ui/UICard.ts#L26-L543)
- [UISkillButton.ts](file://client/src/ui/UISkillButton.ts#L8-L73)
- [singleton.ts](file://client/src/singleton.ts)

## 事件处理机制

UI组件通过`ChooseItemComp`组件实现统一的事件处理。每个可交互的UI组件都会在`onAwake`阶段获取`ChooseItemComp`实例，用于处理点击、长按等用户交互。

事件处理采用观察者模式，通过`onClick`、`onLongClick`等方法注册事件回调。组件销毁时在`onRet`方法中清除所有事件监听，防止内存泄漏。`item.setCanClick`方法控制组件的可点击状态，实现交互逻辑的统一管理。

**Section sources**
- [UICard.ts](file://client/src/ui/UICard.ts#L26-L543)
- [UISkillButton.ts](file://client/src/ui/UISkillButton.ts#L8-L73)
- [ChooseItemComp.ts](file://client/src/comps/ChooseItemComp.ts)

## UI与游戏逻辑绑定

UI组件与游戏逻辑通过双向绑定机制实现同步。以UIRoom为例，`bindRoom`方法将UI实例赋值给Room的`ui`属性，建立从逻辑到UI的引用。同时，UI组件通过`$`存储的状态回调函数监听Room状态变化。

```mermaid
sequenceDiagram
participant Room as 游戏房间
participant UIRoom as UI房间组件
participant S as 单例管理器
Room->>UIRoom : bindRoom(room)
UIRoom->>Room : room.ui = this
UIRoom->>UIRoom : $ = getStateCallbacks(room)
S->>UIRoom : 触发状态更新
UIRoom->>UIRoom : 执行回调函数
UIRoom->>UI组件 : 更新界面显示
```

**Diagram sources**
- [UIRoom.ts](file://client/src/ui/UIRoom.ts#L9-L44)
- [RoomState.ts](file://client/src/models/RoomStata.ts)

## generated.ts文件生成机制

`.generated.ts`文件由LayaAirIDE自动生成，包含UI视图的元素声明。这些文件遵循"基类"模式，以`Base`后缀命名（如`UICardBase`），包含所有UI元素的类型化引用。

主组件类（如`UICard`）继承自生成的基类，实现具体业务逻辑。这种分离确保了设计工具修改不会影响业务代码。生成文件包含注释警告"请勿修改"，防止手动编辑导致的冲突。

```typescript
// 自动生成的基类
export class UICardBase extends Laya.GWidget {
    public card_image!: Laya.GImage;
    public number!: Laya.GImage;
    // ... 其他UI元素
}

// 业务逻辑类
@regClass()
export class UICard extends UICardBase implements ObjectPoolItem {
    // 业务逻辑实现
}
```

**Section sources**
- [UICard.generated.ts](file://client/src/ui/UICard.generated.ts)
- [UICard.ts](file://client/src/ui/UICard.ts)

## UI组件复用与组合

### 组件复用模式

UI组件广泛采用对象池模式实现复用。通过`EntityTypeEnum`枚举定义不同类型的对象池，如`Card`、`Button2`等。`S.ui.getObjectFromPool`方法负责从对应池中获取实例，避免频繁创建销毁带来的性能开销。

```mermaid
classDiagram
class ObjectPoolItem {
<<interface>>
onGet()
onRet()
}
class UICard {
+static prefab : HierarchyResource
+static createCard()
+static _create()
+onGet()
+onRet()
}
class UISkillButton {
+static prefab : HierarchyResource
+static create()
+onGet()
+onRet()
}
ObjectPoolItem <|-- UICard
ObjectPoolItem <|-- UISkillButton
UICard --> "1" S : 使用
UISkillButton --> "1" S : 使用
```

**Diagram sources**
- [UICard.ts](file://client/src/ui/UICard.ts)
- [UISkillButton.ts](file://client/src/ui/UISkillButton.ts)
- [singleton.ts](file://client/src/singleton.ts)

### 组件组合方式

UI组件通过嵌套组合构建复杂界面。例如`UITablePlayer`组件包含多个`UICard`实例，`UIRoom`组件包含多个`UITablePlayer`实例。这种树状结构实现了界面的模块化设计。

组件间通过事件冒泡和回调函数实现通信。父组件通过`addComponent`方法注入子组件逻辑，如`UIRoom`添加`RoomTableComp`实现房间控制逻辑。

**Section sources**
- [UIRoom.ts](file://client/src/ui/UIRoom.ts)
- [UITablePlayer.ts](file://client/src/ui/UITablePlayer.ts)
- [RoomTableComp.ts](file://client/src/comps/room/RoomTableComp.ts)

## 使用规范与最佳实践

### 组件创建规范

1. 使用静态工厂方法创建组件实例，避免直接调用构造函数
2. 创建组件时确保所需资源已加载完成
3. 为可复用组件实现`ObjectPoolItem`接口

### 状态管理最佳实践

1. 在`onGet`方法中初始化组件状态
2. 在`onRet`方法中重置所有状态和事件监听
3. 使用对象池管理频繁创建销毁的组件

### 性能优化建议

1. 合理使用对象池，减少GC压力
2. 避免在频繁调用的方法中创建临时对象
3. 使用`Laya.Tween.killAll`清理动画，防止内存泄漏
4. 及时清理定时器和事件监听

**Section sources**
- [UICard.ts](file://client/src/ui/UICard.ts)
- [UISkillButton.ts](file://client/src/ui/UISkillButton.ts)
- [singleton.ts](file://client/src/singleton.ts)

## UI组件层次图示

```mermaid
graph TD
A[UIRoot] --> B[UIRoom]
B --> C[UITablePlayer]
C --> D[UICard]
C --> E[UISkillButton]
C --> F[UIEquip]
C --> G[UIGeneralHp]
B --> H[UIChat]
B --> I[UIOptionButton]
D --> J[UICard_ViewAs]
F --> K[UIEquipHalf]
F --> L[UIEquipSelf]
M[ChooseItemComp] --> D
M --> E
M --> I
N[RoomTableComp] --> B
O[Singleton S] --> D
O --> E
O --> F
style A fill:#f9f,stroke:#333
style B fill:#bbf,stroke:#333
style C fill:#bfb,stroke:#333
style D fill:#fbb,stroke:#333
style E fill:#fbb,stroke:#333
style F fill:#fbb,stroke:#333
style G fill:#fbb,stroke:#333
```

**Diagram sources**
- [UIRoom.ts](file://client/src/ui/UIRoom.ts)
- [UITablePlayer.ts](file://client/src/ui/UITablePlayer.ts)
- [UICard.ts](file://client/src/ui/UICard.ts)
- [UISkillButton.ts](file://client/src/ui/UISkillButton.ts)
- [UIEquip.ts](file://client/src/ui/UIEquip.ts)
- [UIGeneralHp.ts](file://client/src/ui/UIGeneralHp.ts)
- [ChooseItemComp.ts](file://client/src/comps/ChooseItemComp.ts)
- [RoomTableComp.ts](file://client/src/comps/room/RoomTableComp.ts)
- [singleton.ts](file://client/src/singleton.ts)
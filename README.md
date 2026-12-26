# 国战·尅乐 · RESGS V1

本分支从 [lilystudent2016/resgs 的 V1 备份](https://github.com/lilystudent2016/resgs/commit/75f4bc76c73bb81a373b9ecb765dfbf59ef668f2) 继续开发，保留上游历史和 [LICENSE](LICENSE)。上游项目为 [WentaoHu/resgs](https://github.com/WentaoHu/resgs)。

「国战·尅乐」基于国战 2019 阵势规则，去掉君主。默认将池包含 76 名基础武将和 52 名扩展武将。七个正式包可分别启停，另有两张轮换牌和五张只供预览的筹备牌。59 名自制武将共 132 个技能位，部分技能仍在验证中。

本分支提供本地测试用的网页入口。自制立绘和原始卡稿保存在本地，缺图时显示势力题签。这里不包含本地账户、数据库、对局记录或运行库安装包。

## 在 Windows 上运行这个分支

使用 Windows x64、Node.js 24、Python 3.10 以上版本及 npm。在仓库根目录执行以下命令。构建脚本会同步共享源码，无需手动创建符号链接。

```powershell
npm ci --prefix server
npm ci --prefix client
python runtime/build.py
.\Check-V1-Gameplay.cmd
```

运行网页还需要准备以下本地依赖。

1. 从 [LayaAir 3.3.0](https://github.com/layabox/LayaAir/releases/tag/v3.3.0) 的运行库中将 `laya.core.js`、`laya.webgl_2D.js`、`laya.ui2.js`、`spine-core-3.8.js`、`laya.spine.js`、`laya.ani.js` 放入 `runtime/laya/`。
2. 将 [MongoDB Community](https://www.mongodb.com/try/download/community) 的 Windows x64 版 `mongod.exe` 放入 `runtime/`。本地测试使用 8.0.16。
3. 执行 `python runtime/run.py`，看到启动成功后访问 [本机游戏](http://127.0.0.1:27691/)，创建房间并选择「国战·尅乐」。用 Ctrl+C 停止本次沙盒。启动器仅监听本机，游戏和数据库分别使用 27691、27698 端口，数据保存在 `.kele-db/`。

有 Microsoft Edge 的开发机可执行 `npm ci --prefix runtime/webtest` 和 `node runtime/webtest/kele-web-check.cjs`，检查牌面、头像裁剪、势力标记和体力显示。

### 开发位置

- 武将和技能配置在 `server/src/extensions/diy/kele.json`，技能行为在同目录的 `kele.ts` 和 `kele-kit.ts`。
- 实装武将资料与分包清单在 `runtime/roster/`。修改后运行 `python runtime/build.py`，由脚本生成客户端和服务端共用的数据文件。
- 自备立绘放在 `runtime/diy-assets/`，文件名匹配 `runtime/roster/cards.json` 的 `file` 字段。该文件夹已加入忽略规则。
- 现有双版本沙盒继续使用外层的启动器。两种启动方式使用相同端口，请分别运行。

---

## RESGS - 实时三国杀游戏服务器

RESGS是一个基于TypeScript和Node.js开发的实时多人三国杀游戏服务器及客户端实现。本项目使用Colyseus作为实时游戏服务器框架，提供稳定、可扩展的游戏体验。

### 准备工作

#### Windows用户

```bash
git config --global core.symlinks true
```

这是必要的设置，因为本项目在客户端和服务器端之间使用了符号链接来共享代码。

### 项目概览

#### 主要功能

- **多种游戏模式支持**：标准三国杀、国战模式、斗地主等多种游戏模式
- **武将技能系统**：丰富的武将技能实现，支持触发技、状态技等多种技能类型
- **回合制战斗**：完整实现三国杀的回合制战斗系统
- **多人在线对战**：支持多人实时在线对战，包括托管、投降等功能
- **断线重连**：支持玩家断线重连，保持游戏状态
- **游戏录像**：支持游戏录像保存和回放
- **用户系统**：完整的用户注册、登录、权限管理系统

#### 技术架构

- **服务器**：基于Node.js和TypeScript，使用Colyseus框架
- **客户端**：LayaAir引擎实现的Web客户端
- **数据存储**：MongoDB用于存储用户数据、游戏记录等
- **代码共享**：通过symlink实现客户端和服务器共享游戏逻辑代码

#### 项目结构

- **client/**：客户端代码
  - **src/**：客户端源代码
  - **assets/**：游戏资源
  - **bin/**：编译后的客户端代码
  
- **server/**：服务器代码
  - **src/**：服务器源代码
    - **core/**：核心游戏逻辑
    - **extensions/**：游戏扩展包(武将、卡牌、技能等)
    - **rooms/**：游戏房间实现
    - **db/**：数据库操作
  - **build/**：编译后的服务器代码
  
### 准备工作

本项目中server/src/core以及server/src/extensions目录下的代码都是通过符号链接方式在服务端与客户断进行引用。请于开发前在client/src目录下对上述两个目录进行符号链接。

### 扩展系统

项目采用模块化设计，支持通过扩展包方式添加：

- 新武将及其技能
- 新游戏牌及效果
- 新游戏模式规则
- 新游戏效果和动画

### 开发指南

#### 环境需求

- Node.js >= 20.9.0
- MongoDB服务器
- Git (启用符号链接支持)

#### 本地开发

1. Fork and Clone
2. 安装服务器和客户端依赖
3. 配置MongoDB连接
4. 启动服务器和客户端
5. 开始开发或游戏测试

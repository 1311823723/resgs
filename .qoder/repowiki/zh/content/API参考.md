# API参考

<cite>
**本文档中引用的文件**  
- [auth.ts](file://server/src/middleware/auth.ts)
- [lobby.ts](file://server/src/rooms/lobby.ts)
- [game.ts](file://server/src/rooms/game.ts)
- [auth.ts](file://server/src/routes/auth.ts)
- [admin.ts](file://server/src/routes/admin.ts)
- [LobbyState.ts](file://server/src/models/LobbyState.ts)
- [RoomStata.ts](file://server/src/models/RoomStata.ts)
- [UserService.ts](file://server/src/db/services/UserService.ts)
- [UserManager.ts](file://server/src/UserManager.ts)
</cite>

## 目录
1. [简介](#简介)
2. [WebSocket接口](#websocket接口)
3. [HTTP API接口](#http-api接口)
4. [认证与安全](#认证与安全)
5. [错误处理与状态码](#错误处理与状态码)
6. [客户端调用示例](#客户端调用示例)
7. [集成指南](#集成指南)

## 简介
resgs项目是一个基于Colyseus框架的多人在线游戏服务器，支持WebSocket实时通信和HTTP RESTful API。本API文档详细说明了系统的通信协议、接口设计、认证机制和客户端集成方式，旨在为第三方开发者提供完整的集成参考。

## WebSocket接口

### Colyseus房间连接处理
服务器通过Colyseus框架管理游戏房间，主要包含两个核心房间类型：`CustomLobbyRoom`（大厅房间）和`GameRoom`（游戏房间）。

```mermaid
flowchart TD
A[客户端连接] --> B{连接类型}
B --> |大厅连接| C[CustomLobbyRoom]
B --> |游戏连接| D[GameRoom]
C --> E[认证检查]
D --> E
E --> F[会话管理]
F --> G[状态同步]
G --> H[消息广播]
```

**Diagram sources**
- [lobby.ts](file://server/src/rooms/lobby.ts#L1-L59)
- [game.ts](file://server/src/rooms/game.ts#L1-L861)

**Section sources**
- [lobby.ts](file://server/src/rooms/lobby.ts#L1-L59)
- [game.ts](file://server/src/rooms/game.ts#L1-L861)

### 消息格式与事件类型
WebSocket通信采用JSON格式的消息体，包含类型、数据和时间戳等字段。系统定义了多种事件类型用于实时交互。

#### 游戏状态同步事件
```mermaid
flowchart TD
A[游戏开始] --> B[广播初始状态]
B --> C[玩家回合开始]
C --> D[技能触发]
D --> E[卡牌使用]
E --> F[生命值变化]
F --> G[玩家死亡]
G --> H[游戏结束]
```

**Diagram sources**
- [game.ts](file://server/src/rooms/game.ts#L150-L200)
- [message.ts](file://server/src/core/message/message.ts)

#### 实时交互模式
系统通过`onMessage`监听器处理各种客户端消息，实现双向实时通信。

```mermaid
sequenceDiagram
participant 客户端
participant GameRoom
participant 游戏逻辑
客户端->>GameRoom : ready(准备)
GameRoom->>游戏逻辑 : 更新玩家准备状态
游戏逻辑-->>GameRoom : 状态变更
GameRoom->>客户端 : 状态同步
客户端->>GameRoom : chat(聊天)
GameRoom->>GameRoom : 验证发言权限
GameRoom->>客户端 : 广播聊天消息
客户端->>GameRoom : game_surrender(投降)
GameRoom->>游戏逻辑 : 处理投降逻辑
游戏逻辑-->>GameRoom : 游戏结束判定
GameRoom->>客户端 : 广播游戏结果
```

**Diagram sources**
- [game.ts](file://server/src/rooms/game.ts#L100-L150)
- [room.ts](file://server/src/core/room/room.ts)

**Section sources**
- [game.ts](file://server/src/rooms/game.ts#L1-L861)

## HTTP API接口

### 认证端点
提供用户登录/注册功能，返回认证令牌用于后续请求。

#### 登录/注册
- **方法**: POST
- **路径**: `/auth/login`
- **请求头**: 无特殊要求
- **请求体**:
```json
{
  "username": "用户名",
  "password": "密码",
  "client_version": "客户端版本"
}
```
- **成功响应**:
```json
{
  "token": "认证令牌",
  "user": {
    "username": "用户名",
    "profile": {
      "avatar": "头像URL",
      "title": "称号"
    },
    "privileges": {
      "admin": "是否管理员",
      "tester": "是否测试员"
    }
  }
}
```
- **认证方式**: 基于令牌的认证，通过`x-user-name`和`x-user-token`请求头传递

**Section sources**
- [auth.ts](file://server/src/routes/auth.ts#L1-L60)

### 用户管理接口
提供用户数据查询和管理功能。

#### 获取用户信息
- **方法**: GET
- **路径**: `/user/profile`
- **认证方式**: 需要有效的`x-user-name`和`x-user-token`

### 管理功能
为管理员提供系统管理接口，需要管理员权限。

#### 封禁IP
- **方法**: POST
- **路径**: `/admin/ban-ip`
- **请求体**:
```json
{
  "ip": "IP地址",
  "reason": "封禁原因",
  "times": "封禁时长(毫秒)"
}
```

#### 封禁用户
- **方法**: POST
- **路径**: `/admin/ban-user`
- **请求体**:
```json
{
  "username": "用户名",
  "reason": "封禁原因",
  "times": "封禁时长(毫秒)",
  "banIp": "是否同时封禁IP"
}
```

#### 广播公告
- **方法**: POST
- **路径**: `/admin/broadcast`
- **请求体**:
```json
{
  "message": "广播内容"
}
```

**Section sources**
- [admin.ts](file://server/src/routes/admin.ts#L1-L230)

## 认证与安全

### 中间件auth.ts的作用
`auth.ts`文件定义了两个核心认证中间件，用于保护API端点的安全。

#### authenticateAdmin
验证管理员权限，检查用户是否具有管理员特权。

```mermaid
flowchart TD
A[接收请求] --> B[提取用户名]
B --> C{是否提供用户名}
C --> |否| D[返回401]
C --> |是| E[检查管理员权限]
E --> F{是否为管理员}
F --> |否| G[返回403]
F --> |是| H[继续处理]
```

**Diagram sources**
- [auth.ts](file://server/src/middleware/auth.ts#L1-L25)

#### authenticateUser
验证普通用户身份，检查用户名和令牌的匹配性。

```mermaid
flowchart TD
A[接收请求] --> B[提取用户名和令牌]
B --> C{是否提供用户名}
C --> |否| D[返回401]
C --> |是| E[检查令牌匹配]
E --> F{令牌是否匹配}
F --> |否| G[返回403]
F --> |是| H[继续处理]
```

**Diagram sources**
- [auth.ts](file://server/src/middleware/auth.ts#L27-L52)

**Section sources**
- [auth.ts](file://server/src/middleware/auth.ts#L1-L52)

## 错误处理与状态码

### 状态码说明
| 状态码 | 含义 | 说明 |
|--------|------|------|
| 200 | OK | 请求成功 |
| 204 | No Content | 请求成功，无返回内容 |
| 400 | Bad Request | 请求参数错误 |
| 401 | Unauthorized | 未授权，需要认证 |
| 403 | Forbidden | 禁止访问，权限不足 |
| 500 | Internal Server Error | 服务器内部错误 |

### 自定义错误码
系统定义了`ServerCode`枚举用于WebSocket通信中的错误处理：

- `AuthError`: 认证失败
- `NotTester`: 非测试员无法进入测试房间
- `PasswordError`: 房间密码错误
- `ProhibitStand`: 禁止旁观
- `AlreadyJoined`: 已加入房间
- `AccountIsBanGame`: 账号被禁止游戏
- `RoomIsStarted`: 房间已开始
- `PlayerCountMax`: 玩家人数达到上限

**Section sources**
- [enums.ts](file://server/src/core/enums.ts)
- [game.ts](file://server/src/rooms/game.ts#L50-L100)

## 客户端调用示例

### WebSocket连接示例
```javascript
// 连接大厅
const lobby = await client.joinOrCreate('lobby', {
  username: 'player1',
  token: 'user_token'
});

// 监听重连令牌
lobby.onMessage('reconnectToken', (roomId) => {
  console.log('可重连房间:', roomId);
});

// 发送准备消息
lobby.send('ready', {});
```

### HTTP API调用示例
```javascript
// 登录请求
fetch('/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    username: 'player1',
    password: 'password123',
    client_version: '1.0.92'
  })
})
.then(response => response.json())
.then(data => {
  // 存储令牌用于后续请求
  const token = data.token;
});
```

**Section sources**
- [auth.ts](file://server/src/routes/auth.ts#L1-L60)
- [game.ts](file://server/src/rooms/game.ts#L1-L861)

## 集成指南
为第三方开发者提供以下集成建议：

1. **认证流程**：先通过HTTP API登录获取令牌，再使用令牌建立WebSocket连接
2. **错误处理**：实现重试机制和友好的错误提示
3. **状态管理**：本地缓存游戏状态，减少服务器请求
4. **安全性**：妥善保管认证令牌，避免泄露
5. **版本兼容**：注意客户端版本号的验证要求
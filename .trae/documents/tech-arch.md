## 1. 架构设计

```mermaid
graph TB
    subgraph 前端层
        A["游戏主界面 (Game.tsx)"]
        B["机甲角色组件 (MechCharacter.tsx)"]
        C["血量条组件 (HealthBar.tsx)"]
        D["操作提示组件 (Controls.tsx)"]
        E["战斗结算组件 (GameResult.tsx)"]
    end
    
    subgraph 逻辑层
        F["游戏状态管理 (useGameStore)"]
        G["战斗系统 (combatSystem)"]
        H["动画系统 (animationSystem)"]
        I["输入系统 (inputSystem)"]
    end
    
    subgraph 数据层
        J["角色数据 (mechData)"]
        K["战斗配置 (gameConfig)"]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    F --> G
    F --> H
    F --> I
    G --> J
    G --> K
    H --> J
```

## 2. 技术选型

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式方案**: Tailwind CSS 3 + 自定义像素风格样式
- **状态管理**: Zustand
- **游戏渲染**: Canvas API + CSS 动画
- **图标**: Lucide React

## 3. 项目结构

```
src/
├── components/
│   ├── Game.tsx              # 游戏主组件
│   ├── MechCharacter.tsx     # 机甲角色组件
│   ├── HealthBar.tsx         # 血量条组件
│   ├── Controls.tsx          # 操作提示组件
│   └── GameResult.tsx        # 战斗结果组件
├── stores/
│   └── useGameStore.ts       # 游戏状态管理
├── utils/
│   ├── combatSystem.ts       # 战斗系统逻辑
│   ├── inputSystem.ts        # 输入处理系统
│   └── constants.ts          # 游戏常量配置
├── types/
│   └── game.ts               # 类型定义
├── App.tsx
├── main.tsx
└── index.css
```

## 4. 类型定义

### 4.1 游戏类型

```typescript
interface MechState {
  id: string;
  name: string;
  color: string;
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  isAttacking: boolean;
  isDefending: boolean;
  isHurt: boolean;
  isDead: boolean;
  facingRight: boolean;
  attackCooldown: number;
  heavyAttackCooldown: number;
}

interface GameState {
  player1: MechState;
  player2: MechState;
  isGameOver: boolean;
  winner: string | null;
  gameStarted: boolean;
  timer: number;
}

interface AttackConfig {
  damage: number;
  range: number;
  cooldown: number;
  animationDuration: number;
}
```

## 5. 核心系统设计

### 5.1 战斗系统

**普通攻击**:
- 伤害: 10-15 点
- 攻击范围: 60px
- 冷却时间: 300ms

**重攻击**:
- 伤害: 25-35 点
- 攻击范围: 80px
- 冷却时间: 800ms

**防御**:
- 减伤比例: 70%
- 持续时间: 无限（按住按键）
- 取消条件: 松开按键或被重攻击破防

**伤害计算**:
```
实际伤害 = 基础伤害 × (1 - 防御减伤)
```

### 5.2 输入系统

**玩家1按键映射**:
| 按键 | 动作 |
|------|------|
| W / ArrowUp | 向上移动 |
| S / ArrowDown | 向下移动 |
| A / ArrowLeft | 向左移动 |
| D / ArrowRight | 向右移动 |
| J / 1 | 普通攻击 |
| K / 2 | 重攻击 |
| L / 3 | 防御 |

**玩家2按键映射**:
| 按键 | 动作 |
|------|------|
| ArrowUp | 向上移动 |
| ArrowDown | 向下移动 |
| ArrowLeft | 向左移动 |
| ArrowRight | 向右移动 |
| 1 | 普通攻击 |
| 2 | 重攻击 |
| 3 | 防御 |

### 5.3 动画系统

**角色状态帧**:
- 待机状态: 2帧循环
- 移动状态: 4帧循环
- 攻击状态: 3帧（准备-攻击-恢复）
- 防御状态: 1帧
- 受伤状态: 闪烁效果
- 死亡状态: 倒地动画

**动画实现**:
- 使用 CSS keyframes 实现像素动画
- Canvas 绘制角色精灵
- 状态切换时触发对应动画

### 5.4 游戏状态管理

使用 Zustand 管理全局游戏状态:
- 玩家血量实时更新
- 攻击/防御状态切换
- 游戏胜负判定
- 倒计时管理

## 6. 技术实现细节

### 6.1 渲染方案

**方案一**: Canvas 绑定渲染
- 使用 Canvas 绘制像素角色和场景
- 支持复杂动画和特效
- 性能较好，适合游戏场景

**方案二**: CSS Sprite 动画
- 使用 CSS 背景图定位实现帧动画
- 实现简单，适合像素风格
- 需要预先生成 sprite 图

**最终方案**: 混合方案
- Canvas 绘制游戏场景和角色主体
- CSS 实现 UI 元素和简单动画

### 6.2 碰撞检测

**攻击判定**:
- 矩形碰撞检测
- 根据角色朝向计算攻击范围
- 检测对手是否在攻击范围内

**移动限制**:
- 边界检测，防止角色移出屏幕
- 角色间距检测，防止重叠

### 6.3 性能优化

- 使用 requestAnimationFrame 实现流畅动画
- 状态变更时才重绘 Canvas
- 使用 useMemo 缓存计算结果
- 避免不必要的 re-render

## 7. 开发计划

### 7.1 第一阶段：基础架构
1. 项目初始化（Vite + React + TypeScript）
2. 安装依赖（Tailwind CSS, Zustand）
3. 创建类型定义
4. 配置状态管理

### 7.2 第二阶段：核心组件
1. 游戏主界面组件
2. 机甲角色组件
3. 血量条组件
4. 操作提示组件

### 7.3 第三阶段：游戏逻辑
1. 输入系统实现
2. 战斗系统实现
3. 动画系统实现
4. 碰撞检测

### 7.4 第四阶段：优化测试
1. 性能优化
2. 边界情况处理
3. 测试和调试
4. 界面美化
// @ts-nocheck
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface EditorState {
  content: string;
  setContent: (content: string) => void;
}

const useEditorStore = create<EditorState>(
  persist(
    (set) => ({
      content: `# 强化学习入门

强化学习的核心是**智能体**通过与环境交互来学习最优策略。

## 基本概念

在每个时间步 $t$，智能体观察状态 $s_t$，选择动作 $a_t$，获得奖励 $r_t$。

### 贝尔曼方程

状态价值函数满足：

$$V^\\pi(s) = \\sum_{a} \\pi(a|s) \\left[ R(s,a) + \\gamma \\sum_{s'} P(s'|s,a) V^\\pi(s') \\right]$$

其中 $\\gamma \\in [0, 1]$ 是折扣因子。

### Q-Learning 更新规则

$$Q(s_t, a_t) \\leftarrow Q(s_t, a_t) + \\alpha \\left[ r_t + \\gamma \\max_a Q(s_{t+1}, a) - Q(s_t, a_t) \\right]$$

## 策略梯度

> 策略梯度方法直接优化参数化策略 $\\pi_\\theta$。

目标函数的梯度为：

$$\\nabla_\\theta J(\\theta) = \\mathbb{E}_{\\pi_\\theta} \\left[ \\nabla_\\theta \\log \\pi_\\theta(a|s) \\cdot G_t \\right]$$

| 算法 | 类型 | 特点 |
|------|------|------|
| Q-Learning | Value-based | 离线学习 |
| SARSA | Value-based | 在线学习 |
| PPO | Policy-based | 稳定高效 |

---

这就是强化学习的基础框架。
`,
      setContent: (content: string) => set({ content }),
    }),
    {
      name: "editor-storage",
    },
  ),
);

export default useEditorStore;

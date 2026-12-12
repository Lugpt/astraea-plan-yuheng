# 玉衡计划 · Astraea Plan

> **企业级智能体部署架构** — 面向连锁多门店场景的私有化 AI 全域自治管理系统
>
> 设计者：大军 ｜ 已生产落地：魔方小镇城市书房（188 家门店 / 20 省 / 50 城市）

## 🎯 这是什么

玉衡计划（Astraea Plan）是一套 **企业级智能体集群架构**，解决"Agent 一多就失控"的企业级问题：

- **谁负责调度** → 主控智能体统一指挥
- **谁调用谁** → 星型拓扑 + A2A 对等协作
- **任务失败怎么办** → 单点自愈，5 分钟内拉起
- **上下文怎么恢复** → 永久记忆库，人走业务不断
- **权限怎么隔离** → 部门垂直隔离，物理隔离不泄密
- **怎么审计** → 全链路日志 + 每日闭环复盘

## 🏗️ 核心架构

```text
                    ┌─────────────────┐
                    │   总控智能体    │  统一调度/学习/沉淀/汇报
                    └────────┬────────┘
           ┌────────────────┼────────────────┐
           ▼                ▼                ▼
     ┌──────────┐    ┌──────────┐    ┌──────────┐
     │ 内部办公  │    │  对外    │    │  门店    │
     │  智能体   │    │  智能体  │    │  智能体  │
     └──────────┘    └──────────┘    └──────────┘
       财务/运营         招聘/客服        数据/物料
       图书/市场         物理隔离         实时管控
```

## ✨ 关键能力

| 能力 | 说明 |
|:--|:--|
| **Agent Network** | 基于 Linux 基金会 A2A 标准协议，智能体间跨设备互联（已投入生产） |
| **双模型通道** | 本地私有化大模型 + 云端大模型，按任务特性灵活选择 |
| **永久记忆** | 长期记忆库持续累积，经验沉淀为组织资产 |
| **工作经验沉淀** | 技能体系随使用进化，新人对接智能体即可快速入岗 |
| **单点自愈** | 任一智能体故障 5 分钟拉起，记忆无损、工作不断 |
| **每日闭环** | 23:55 工作总结 → 23:57 总控复盘 → 23:59 管理层汇报 |

## 🚀 部署形态

| 规模 | 设备投入 | 说明 |
|:--|:--|:--|
| 小团队 | 数万元起 | 单机工作站承载整套集群，每月调度费约千元起 |
| 中大型团队 | 数十万元起 | 本地私有化部署超强模型，大幅节省 token |

软件部署成本极低，token 使用量低、维护费用低，能力对标云端旗舰模型。

## 📂 仓库结构

```text
├── index.html          # 官网主页
├── robots.txt          # 爬虫放行
├── sitemap.xml         # 站点地图
├── CNAME               # 域名绑定
└── 2026-07-30-*.md/pdf # 架构文档
    2026-08-09-*.pdf    # 架构文档 v2
```

## 📝 文章（英文 · GitHub Discussions）

> 纯 markdown 版（可被搜索引擎直接收录）：[`articles/`](articles/)

按主题看这套架构在真实业务里的落地与观察：

- **2026-12-12** [How Should a Company Grow AI Talent? Make One Department Work, Then Move One Person Out](https://github.com/Lugpt/astraea-plan/discussions/7) — 先跑通一个部门再调一个人出去：AI 人才培养的顺序与跨部门复制法
- **2026-12-11** [People Step Out, Tasks Keep Running: Three Shifts I've Seen in Human-Agent Work](https://github.com/Lugpt/astraea-plan/discussions/6) — 把业务真正交给智能体后，人身上发生的三类变化：工时、单人任务量、部门人员规模
- **2026-09-18** [It Starts With One Correct Prompt: Why Prompting Is Only the Entry Point](https://github.com/Lugpt/astraea-plan/discussions/5) — 提示词只是入口，不是终点
- **2026-09-05** [Don't Rush to Deploy a Hundred AI Agents — First Ask: Is Your Data Foundation Ready?](https://github.com/Lugpt/astraea-plan/discussions/4) — 智能体数量之前，先问数据底座
- **2026-08-23** [I Tested Enterprise AI Transformation Across 188 Stores: Skip the Workflow Rebuild and 95% of Your Investment Is Wasted](https://github.com/Lugpt/astraea-plan/discussions/3) — 188 家门店实测：不换工作流的 AI 转型等于白花钱
- **2026-08-18** [The Hardest Part of Enterprise AI Isn't the Agent Technology. It's the People.](https://github.com/Lugpt/astraea-plan/discussions/2) — 最难的不是智能体技术，是人
- **2026-08-18** [I Actually Deployed an Enterprise-Grade Agent Cluster Into a Chain Retail Brand](https://github.com/Lugpt/astraea-plan/discussions/1) — 企业级智能体集群真正部署进连锁零售品牌

## 🌐 链接

- 官网：**[luhongshuai.com](https://luhongshuai.com/)**
- 项目咨询：`longjunhao01@gmail.com`

## 📄 License

[MIT](LICENSE) © 大军

---

*企业级智能体标准化系统：人走业务不断，智能体对接新人照样推进，标准靠新人经验反向沉淀持续进化。*

<!-- build-trigger 2026-08-18 -->

/**
 * 星际游戏大厅（Interstellar Arcade）游戏数据配置表。
 * 新增游戏只需在此追加一条记录，并在 public/ 下放置对应目录即可。
 */

export type GameStatus = "ONLINE" | "HOT" | "NEW";

export interface GameControl {
	/** 按键/操作名 */
	key: string;
	/** 按键对应的动作说明 */
	desc: string;
}

export interface GameRules {
	/** 游戏目标 */
	goal: string;
	/** 胜负判定 */
	judge: string;
	/** 技巧提示 */
	tips: string[];
}

export interface Game {
	id: string;
	/** 游戏名称 */
	title: string;
	/** 一句话简介 */
	subtitle: string;
	/** 类型标签 */
	category: string;
	/** 状态徽章 */
	status: GameStatus;
	/** 封面 emoji 图标 */
	emoji: string;
	/** 专属霓虹渐变背景（CSS gradient 字符串） */
	coverGradient: string;
	/** 相对 public/ 的路径（以 / 结尾），iframe 用 BASE_URL + path 拼接 */
	path: string;
	/** 操作按键说明 */
	controls: GameControl[];
	/** 玩法规则说明 */
	rules: GameRules;
}

export const GAMES: Game[] = [
	{
		id: "deepseek-ox",
		title: "深空井字棋 DeepSeek OX",
		subtitle: "与 AI 对弈的霓虹井字棋，先手后手皆可胜",
		category: "益智",
		status: "HOT",
		emoji: "⭕",
		coverGradient: "linear-gradient(135deg, #38bdf8 0%, #a855f7 100%)",
		path: "games/deepseek-ox/",
		controls: [
			{ key: "鼠标左键", desc: "落子 / 交互" },
		],
		rules: {
			goal: "在 3×3 棋盘上率先连成一线（横 / 竖 / 斜）获胜",
			judge: "先连成三子者胜；棋盘下满未分胜负则为平局",
			tips: ["抢占中心格胜率最高", "同时制造两条连线让 AI 无法兼顾", "AI 露出破绽时果断封堵"],
		},
	},
	{
		id: "neon-2048",
		title: "量子 2048 Neon 2048",
		subtitle: "滑动合并数字方块，冲击 2048",
		category: "策略",
		status: "ONLINE",
		emoji: "🔢",
		coverGradient: "linear-gradient(135deg, #f472b6 0%, #a855f7 100%)",
		path: "games/neon-2048/",
		controls: [
			{ key: "↑ ↓ ← →", desc: "滑动 / 移动方块" },
			{ key: "W A S D", desc: "移动方块（备选）" },
			{ key: "触屏滑动", desc: "移动方块（移动端）" },
		],
		rules: {
			goal: "滑动方块，让相同数字合并，合成 2048 方块",
			judge: "合成出 2048 方块即通关；无空格且无法合并则游戏结束",
			tips: ["把最大数字固定在一个角落", "避免大数中间隔着小数字", "尽量朝一个主方向滑动"],
		},
	},
	{
		id: "neondash",
		title: "霓虹疾驰 Neon Dash",
		subtitle: "三车道假 3D 无尽跑酷，最高分自动存档",
		category: "街机",
		status: "ONLINE",
		emoji: "🏎️",
		coverGradient: "linear-gradient(135deg, #22d3ee 0%, #3b82f6 100%)",
		path: "games/play/",
		controls: [
			{ key: "← →", desc: "切换跑道" },
			{ key: "Space / ↑", desc: "跳跃" },
			{ key: "↓", desc: "滑铲" },
			{ key: "P / Esc", desc: "暂停" },
		],
		rules: {
			goal: "在三条车道上狂奔，躲避障碍物，冲击最高分",
			judge: "撞上障碍物游戏结束；跑得越远、得分越高越好",
			tips: ["提前切道预判障碍位置", "跳跃可越过矮墙", "滑铲可钻过高栏"],
		},
	},
];

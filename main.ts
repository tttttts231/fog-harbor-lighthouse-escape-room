// 雾港灯塔 · 守夜人的最后一班 — 交付校验入口
// 运行：node main.ts（Node 22+）
// 校验交付结构完整并打印游玩方式；游戏本体在 game/index.html，
// 用桌面浏览器直接打开即可离线游玩，无需服务器、无网络请求。

import { existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));

const required: string[] = [
  "main.ts",
  "game/index.html",
  "README.md",
  "LICENSE",
  "vendor/makefun-game.ts",
];

let ok = true;
for (const rel of required) {
  const p = join(root, rel);
  const present = existsSync(p);
  const size = present ? statSync(p).size : 0;
  console.log(`${present ? "✓" : "✗"} ${rel}${present ? ` (${size} bytes)` : " — 缺失"}`);
  if (!present || size === 0) ok = false;
}

const shotsDir = join(root, "screenshots");
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f) => f.toLowerCase().endsWith(".png"))
  : [];
console.log(`${shots.length >= 3 ? "✓" : "✗"} screenshots/ 共 ${shots.length} 张 PNG`);
if (shots.length < 3) ok = false;

console.log("");
console.log("游玩方式：用桌面浏览器打开 game/index.html（离线、静态文件）。");
console.log("操作：鼠标点击场景物件；键盘 Tab/Enter 调查，H 提示，Esc 关闭弹窗，密码盘打开时按 1/2/3 拨位。");

if (!ok) {
  console.error("交付结构不完整，请补齐缺失文件。");
  process.exit(1);
}
console.log("交付结构校验通过。");

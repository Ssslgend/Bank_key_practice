# 同步前端文件到 Tauri 桌面版资源目录
# 用法: powershell -File scripts\sync-tauri-ui.ps1  或  node scripts/sync-tauri-ui.js
# 修改了 index.html / app.js / practice-core.js / style.css 后运行本脚本，
# 然后重新 cargo build 即可打包最新界面。
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const ui = path.join(root, 'src-tauri', 'ui');
const files = ['index.html', 'app.js', 'practice-core.js', 'style.css'];

fs.mkdirSync(ui, { recursive: true });
for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(ui, file));
  console.log('synced', file);
}
console.log('前端资源已同步到 src-tauri/ui/');

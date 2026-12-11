'use strict';
/* ==========================================================================
   check-mirror.js · 白标仓侧镜像自检（WO-449）
   @description 以 whiteLabel 仓（对外分发真相源）为源，逐字节校验内嵌在
     main-api/scripts/wl-kit/white-label/ 的镜像；缺失、多余或任一字节不同即 exit 1。
     与 main-api/scripts/sync-wl-kit.js --check 形成双向门禁，但方向以本仓为源。
     零依赖，仅用 Node 内置 fs/path，不改任何文件。

   用法：
     npm run check:mirror
     WL_KIT_MIRROR=/path/to/mirror node scripts/check-mirror.js
   ========================================================================== */

const fs = require('fs');
const path = require('path');

const SOURCE = path.resolve(__dirname, '..');
const MIRROR = process.env.WL_KIT_MIRROR
  ? path.resolve(process.env.WL_KIT_MIRROR)
  : path.resolve(SOURCE, '..', 'main-api', 'scripts', 'wl-kit', 'white-label');

// 与 main-api/scripts/sync-wl-kit.js 的同步范围保持一致
const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', '.workbuddy', '.user.ini']);

function listFiles(base, dir = '', out = []) {
  const full = dir ? path.join(base, dir) : base;
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      listFiles(base, dir ? `${dir}/${entry.name}` : entry.name, out);
    } else if (entry.isFile()) {
      out.push(dir ? `${dir}/${entry.name}` : entry.name);
    }
  }
  return out;
}

function readBuf(file) {
  try {
    return fs.readFileSync(file);
  } catch (e) {
    return null;
  }
}

function main() {
  if (!fs.existsSync(MIRROR) || !fs.statSync(MIRROR).isDirectory()) {
    console.error(`[check:mirror] 镜像目录不存在：${MIRROR}`);
    console.error('可在 HBuilderProjects 下 clone main-api，或用 WL_KIT_MIRROR 指定路径。');
    process.exit(1);
  }

  const sourceFiles = listFiles(SOURCE).sort();
  const mirrorFiles = listFiles(MIRROR).sort();
  const sourceSet = new Set(sourceFiles);
  const drift = [];

  for (const rel of sourceFiles) {
    const expected = readBuf(path.join(SOURCE, rel));
    const actual = readBuf(path.join(MIRROR, rel));
    if (!actual) drift.push(`镜像缺失: ${rel}`);
    else if (!expected.equals(actual)) drift.push(`字节不同: ${rel}`);
  }
  for (const rel of mirrorFiles) {
    if (!sourceSet.has(rel)) drift.push(`镜像多余: ${rel}`);
  }

  if (drift.length) {
    console.error(`[check:mirror] 检测到 ${drift.length} 处漂移（源: ${SOURCE} / 镜像: ${MIRROR}）：`);
    drift.forEach((d) => console.error('  - ' + d));
    console.error('\n修复：在 HBuilderProjects 下运行 node main-api/scripts/sync-wl-kit.js 后提交 main-api。');
    console.error('若仅因 CRLF/LF 行尾差异报红，请用 core.autocrlf=input 的 LF 克隆作为工作副本。');
    process.exit(1);
  }

  console.log(`[check:mirror] 一致：${sourceFiles.length} 个文件逐字节匹配（源: ${SOURCE} / 镜像: ${MIRROR}）。`);
}

main();

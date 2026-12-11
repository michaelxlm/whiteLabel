# whiteLabel · 协作记忆

<!-- HOT:START (build-hotmem.js，勿手改块内) -->

# whiteLabel · 热记忆片段（自动生成，勿手改）

> 由 `knowledge/scripts/build-hotmem.js` 从库内 `hot: true` 条目编译，事实源是知识库仓。
> 生成时间：2026-12-11 13:17Z　条数：4
- **架构口径：开源免费的白标静态站套件，对外分发真相源（wl-kit 为内置镜像）**（2026-12-09）
  whiteLabel（零站 · 白标静态站套件）是**开源交付物、非自有站**，商业化口径已改为**开源免费，不再有买断/交付链路**。它是**对外分发真相源**；`main-api/scripts/wl-kit/white-label/` 是随中台发布的内置镜像，镜像漂移由 `whiteLabel` 仓 `npm run check:mirror` 门禁拦截（WO-449），不再表述为「下游镜像 / 双源」。
  出处：`10-projects/whiteLabel/decisions.md:16`
- **`sync-wl-kit.js --check` 的「内容不含」多数是 CRLF 假漂移**（2026-12-08）
  同级 `whiteLabel` 工作区是 `sync-wl-kit.js --check` 的**内容源**；若它是 CRLF 而 `main-api` 检出为 LF，会一次报出几十处「内容不含」——这是行尾差异不是内容差异。处置：用 `WL_KIT_SOURCE=<LF 克隆路径>` 指向一份 `core.autocrlf=input` 的克隆，或确保两边行尾一致，再判红。
  出处：`10-projects/whiteLabel/pitfalls.md:16`
- **真相源与内置镜像：站点仓三件套 → main-api wl-kit**（2026-12-08）
  `whiteLabel/README.md` / `INSTALL.md` / `deploy/README.md` 是**对外分发真相源**，`main-api/scripts/wl-kit/white-label/` 是随中台发布的内置镜像；一致性由 whiteLabel `npm run check:mirror`（WO-449）与 main-api `sync-wl-kit.js --check` 双向钉住（某次发布基线为 59 文件一致）。`main-api/scripts/wl-kit/white-label/INSTALL.md` 被同目录 README 引用，**删了会让门禁变红**——它不是可清理的冗余副本。
  出处：`10-projects/whiteLabel/pitfalls.md:31`
- **商业化口径已改：开源免费，不再有买断/交付链路**（2026-12-08）
  owner 2026-11-05 拍板白标开店**开源化**（D-whitelabel-open=A）——由「支付买断 + ZIP 逐客户打包交付」改为「开源免费 + git 统一分发 + 赏赞引导」。连带口径：运营手册 §7.6 的 `price` 只是**历史展示价、无交易**；`settingsRegistry.js` 白标 4 项标签已去掉「下单 / 买断 / 交付」旧措辞、group 随品牌更名改「零站」（**key 与默认值不变**）；支付链路下架时清理了 4 条 rateLimit 规则与 config 遗留支付字段。新文档不得再写 ¥599 买断。
  出处：`10-projects/whiteLabel/pitfalls.md:46`
<!-- HOT:END -->

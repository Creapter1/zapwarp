/*! ZapWarp - created by Creapter (github.com/Creapter1/zapwarp). Copyright (c) 2026 Creapter. MIT License: keep this notice in every copy. */
/* 15 Dec 2026 (owner): Customization - the "Light purple" theme: the whole editor white with light purple accents.
   Every rule starts with html.zwc-light, and the whole style sheet is removed again when Dark comes back, so Dark is exactly
   ZapWarp's own colours. Blocks, the stage and the category colours are not changed. */
window.GW_CUSTOMIZE?.define('light', {
  css: `
html.zwc-light{color-scheme:light;--bg-dark:#ffffff;--panel-bg:#f6f4ff;--workspace-bg:#fbfaff;
  --gw154-panel:#f6f4ff;--gw154-panel-2:#ffffff;--gw154-border:#ddd6fb;--gw154-muted:#6b6394;--gw154-text:#2c2360;
  --gw7-ink0:#ffffff;--gw7-ink1:#f8f6ff;--gw7-ink2:#f1edff;--gw7-ink3:#e6e0ff;--gw7-line:#dcd5fb;--gw7-text:#2c2360;--gw7-mute:#5f5790;--gw7-faint:#8f88b5}
html.zwc-light #gwCostumeEditorV15.gwpe{--gwp-ink0:#ffffff;--gwp-ink1:#f8f6ff;--gwp-panel:#f6f4ff;--gwp-btn:#ffffff;--gwp-btn-hover:#efeaff;--gwp-line:#e0daff;--gwp-line2:#d6cff8;--gwp-line-hover:#a99bff;--gwp-text:#2c2360;--gwp-mute:#5f5790;--gwp-faint:#8f88b5;--gwp-icon:#6d4bd3;--gwp-icon-hover:#2c2360;--gwp-off:#c9c2e8}
html.zwc-light body{background:#ffffff!important;color:#2c2360!important}

/* Tailwind's dark surfaces, as the editor uses them */
html.zwc-light .bg-slate-950{background-color:#f6f4ff!important}
html.zwc-light .bg-slate-900{background-color:#ffffff!important}
html.zwc-light .bg-slate-900\\/50{background-color:rgba(246,244,255,.7)!important}
html.zwc-light .bg-slate-800{background-color:#efeaff!important}
html.zwc-light .bg-slate-700{background-color:#e3ddff!important}
html.zwc-light .border-slate-800,html.zwc-light .border-slate-700,html.zwc-light .border-slate-600{border-color:#e0daff!important}
html.zwc-light .text-slate-100,html.zwc-light .text-slate-200,html.zwc-light .text-slate-300,html.zwc-light .text-white.bg-slate-950,html.zwc-light .text-white.bg-slate-900,html.zwc-light .text-white.bg-slate-800{color:#2c2360!important}
html.zwc-light .text-slate-400,html.zwc-light .text-slate-500{color:#6b6394!important}
html.zwc-light .hover\\:bg-slate-700:hover,html.zwc-light .hover\\:bg-slate-800:hover{background-color:#e6e0ff!important}
html.zwc-light .hover\\:text-white:hover{color:#2c2360!important}

/* top bar */
html.zwc-light .g-wrapper-header{background:#ece8ff!important;border-bottom-color:#d8d2ff!important}
html.zwc-light .app-title{color:#2c2360!important}
html.zwc-light .app-version{background:#ffffff!important;color:#4a4180!important;border-color:#d8d2ff!important}
html.zwc-light #lanShareBtn{background:#ffffff!important;border-color:#d8d2ff!important;color:#6d4bd3!important}
html.zwc-light .gw154-project-pill{background:#ffffff!important;border-color:#d8d2ff!important;box-shadow:none!important}
html.zwc-light .gw154-project-pill #projectTitle{color:#2c2360!important}
html.zwc-light .gw154-project-icon{background:#ece8ff!important;color:#6d4bd3!important}
html.zwc-light .ctrl-btn,html.zwc-light .menu-btn{background:#ffffff!important;border-color:#d8d2ff!important}
html.zwc-light .menu-btn{color:#2c2360!important}
html.zwc-light .ctrl-start{color:#15803d!important}
html.zwc-light .ctrl-pause{color:#a16207!important}
html.zwc-light .ctrl-stop{color:#dc2626!important}
html.zwc-light .ctrl-btn:hover,html.zwc-light .menu-btn:hover{background:#f3f0ff!important}

/* tabs row */
html.zwc-light #gwMainTabsRow{background:#f6f4ff!important;border-color:#e4dfff!important}
html.zwc-light .gw-main-tab{background:#ece8ff!important;color:#4a4180!important;border-color:#ddd6fb!important}
html.zwc-light .gw-main-tab.active{background:#ffffff!important;color:#2c2360!important}
html.zwc-light .gw-ui-tool-btn{background:#ffffff!important;border-color:#d8d2ff!important;color:#2c2360!important}
html.zwc-light #gwMainTabs i{filter:brightness(.78) saturate(1.3)}
html.zwc-light #gwcSaveSb3{color:#15803d!important;border-color:#4ade80!important}
html.zwc-light #gwcSaveSb3:hover{background:#dcfce7!important;color:#14532d!important}

/* category rail, palette, code area */
html.zwc-light #gwCategoryRail,html.zwc-light .w-16.bg-slate-950 > #gw10ExtRailBtn,html.zwc-light #gwCategoryRail #gw10ExtRailBtn{background:#f6f4ff!important;box-shadow:none!important}
html.zwc-light #gwCategoryRail .cat-btn span,html.zwc-light #gwCategoryRail .cat-btn:not(.active) span[class*="text-[10px]"]:not([class*="text-purple"]){color:#4a4180!important}
html.zwc-light #gwCategoryRail #gw10ExtRailBtn span{color:#6d4bd3!important}
html.zwc-light #gwCategoryRail .cat-btn > div i{color:#ffffff}
html.zwc-light #paletteContainer{background:#ffffff!important;border-color:#e4dfff!important}
html.zwc-light #paletteContainer [id^="sec-"] > div.text-xs{filter:brightness(.72) saturate(1.3)}
html.zwc-light #gw154PaletteSearchInput{background:#f8f6ff!important;border-color:#e0daff!important;color:#2c2360!important}
html.zwc-light #trashZoneOverlay{background:rgba(254,226,226,.92)!important;border-color:#fca5a5!important}
html.zwc-light #trashZoneOverlay i,html.zwc-light #trashZoneOverlay span{color:#b91c1c!important}
html.zwc-light .gw4970-empty{color:#6b6394!important}
html.zwc-light .gw4970-empty svg [fill="#0b0b14"]{fill:#f3f0ff}
html.zwc-light .gw4970-empty svg [fill="#141425"]{fill:#ffffff}
html.zwc-light .gw4970-empty svg [stroke="#2a2a48"]{stroke:#d8d2ff}
html.zwc-light .gw4970-empty svg text[fill="#ececf6"]{fill:#2c2360}
html.zwc-light .gw4970-empty svg text[fill="#a3a3c2"]{fill:#6b6394}
html.zwc-light #workspace{background-color:#fbfaff!important;background-image:radial-gradient(rgba(44,35,96,.13) 1px,transparent 1px)!important}
html.zwc-light .gw9-zoom-dock{background:rgba(255,255,255,.95)!important;border-color:#d8d2ff!important}
html.zwc-light .gw9-zoom-btn,html.zwc-light #gw9ZoomPct{color:#2c2360!important}
html.zwc-light #blockContextMenu{background:#ffffff!important;border-color:#d8d2ff!important;box-shadow:0 12px 30px rgba(60,52,137,.18)!important}
html.zwc-light #blockContextMenu button{color:#2c2360!important}
html.zwc-light #blockContextMenu button:hover{background:#efeaff!important}
html.zwc-light #blockContextMenu i{filter:brightness(.78) saturate(1.4)}

/* stage and sprites */
html.zwc-light #gwStageDock{background:#f6f4ff!important;border-left-color:#e4dfff!important}
html.zwc-light .gw154-stage-tools{background:transparent!important;border-color:#e4dfff!important}
html.zwc-light .gw154-stage-btn{background:#ffffff!important;border-color:#d8d2ff!important;color:#4a4180!important}
html.zwc-light .gw154-stage-btn:hover{background:#efeaff!important;color:#2c2360!important}
html.zwc-light .gw154-stage-btn.active{background:#7c5cff!important;border-color:#7c5cff!important;color:#ffffff!important}
html.zwc-light #gw154StageFrame{border-color:#d8d2ff!important}
html.zwc-light #gwStageDock .gw154-section-label,html.zwc-light #gwStageDock #gw27BdCount,html.zwc-light #gwStageDock .gw27-bd-none{color:#6b6394!important}
html.zwc-light #gwStageDock .gw154-stage-card,html.zwc-light #gwStageDock#gwStageDock #gw154BackdropCard{background:#ffffff!important;border-color:#e0daff!important}
html.zwc-light #gwStageDock #panelSprites > div:first-child{background:#ffffff!important;border-color:#e0daff!important}
html.zwc-light #gwStageDock #panelSprites #propName,html.zwc-light #gwStageDock #panelSprites #propX,html.zwc-light #gwStageDock #panelSprites #propY,html.zwc-light #gwStageDock #panelSprites #propSize,html.zwc-light #gwStageDock #panelSprites #propDirection,html.zwc-light #gwStageDock#gwStageDock #gwcSpriteSearch{background:#f8f6ff!important;border-color:#ddd6fb!important;color:#2c2360!important}
html.zwc-light #gwStageDock #panelSprites label,html.zwc-light #gwStageDock #panelSprites .gwsi-showlbl,html.zwc-light #gwStageDock#gwStageDock #panelSprites label.text-slate-400{color:#4a4180!important}
html.zwc-light #gwStageDock #panelSprites .block > i{color:#7a72a6!important}
html.zwc-light .gwsi-eyes{border-color:#d8d2ff!important}
html.zwc-light .gwsi-eyes button{background:#ffffff!important;color:#6b6394!important}
html.zwc-light .gwsi-eyes button[aria-pressed="true"]{background:#7c5cff!important;color:#ffffff!important}
html.zwc-light #gwcLayoutBtn{background:#ffffff!important;border-color:#d8d2ff!important;color:#6d4bd3!important}
html.zwc-light #gwcLayoutBtn.on{background:#7c5cff!important;color:#ffffff!important}
html.zwc-light .gw27-bd{background:#ffffff!important;border-color:#e0daff!important;color:#2c2360!important}
html.zwc-light .gw27-bd.active{background:#efeaff!important;border-color:#8b5cf6!important}
html.zwc-light .gw27-bd.active b{color:#2c2360!important}
html.zwc-light .gw27-bd-n{background:#ece8ff!important;color:#4a4180!important}
html.zwc-light #spritesGrid > *{background:#ffffff!important}
html.zwc-light #spritesGrid > * span{color:#2c2360!important}
html.zwc-light #spritesGrid img{background:#f6f4ff!important}
html.zwc-light #gw28Menu{background:#ffffff!important;border-color:#d8d2ff!important}
html.zwc-light #gw28Menu button{color:#2c2360!important}
html.zwc-light #gw28Menu button:hover{background:#7c5cff!important;color:#ffffff!important}

/* Costumes and Sounds tabs */
html.zwc-light #gwCreativeRegion{background:#f6f4ff!important}
html.zwc-light .gw7-tab[aria-selected="true"]{color:#2c2360!important;background:#ffffff!important}
html.zwc-light #gwcCentre,html.zwc-light #gwcLineUp{background:#ffffff!important;border-color:#d8d2ff!important;color:#2c2360!important}
html.zwc-light #gwVectorStrokeWidthV15{background:#ffffff!important;border-color:#d8d2ff!important;color:#2c2360!important}
html.zwc-light .gwpe-lb > span{color:#6b6394!important}
html.zwc-light .gw7-cos-item .gwc-cos-size{color:#6b6394!important}
html.zwc-light #gwCreateMelody{background:#ffffff!important;border-color:#e0daff!important;color:#2c2360!important}
html.zwc-light #gwCreateMelody .gwcm-sub,html.zwc-light .gwsp-inst,html.zwc-light #gwcmGrid .gwcm-lab,html.zwc-light .gwcm-row > label{color:#6b6394!important}
html.zwc-light #gwCreateMelody button,html.zwc-light #gwCreateMelody select,html.zwc-light .gwcm-chip{background:#f8f6ff!important;color:#2c2360!important;border-color:#ddd6fb!important}
html.zwc-light #gwCreateMelody button.gwcm-go{color:#15803d!important;border-color:#4ade80!important}
html.zwc-light .gwcm-cell{background:#efeaff!important;border-color:#e0daff!important}
html.zwc-light .gwcm-cell.beat{background:#e6e0ff!important}
html.zwc-light .gwcm-cell.on{background:#8b5cf6!important;border-color:#6d4bd3!important}
html.zwc-light .gwcm-cell.hold{background:#b9a6f5!important;border-color:#8b5cf6!important}
html.zwc-light .gwcm-cell.on.drum{background:#4ade80!important;border-color:#16a34a!important}
html.zwc-light .gwsh-head{background:linear-gradient(135deg,#efeaff,#f8f6ff)!important;border-color:#ddd6fb!important}
html.zwc-light .gwsh-title{color:#2c2360!important}
html.zwc-light .gwsh-title i{color:#d97706!important}
html.zwc-light .gwsh-sub{color:#5f5790!important}
html.zwc-light .gwsh-sub b{color:#2c2360!important}
html.zwc-light .gwsh-mode{background:#f6f4ff!important;border-color:#ddd6fb!important}
html.zwc-light .gwsh-mode button:not([aria-pressed="true"]){color:#4a4180!important}
html.zwc-light .gwsh-parts button{background:#ffffff!important;border-color:#ddd6fb!important;color:#2c2360!important}
html.zwc-light .gwsh-parts button[aria-selected="true"]{background:color-mix(in srgb,var(--c) 18%,#ffffff)!important;border-color:var(--c)!important}
html.zwc-light #gwspAll{background:#fff1f2!important}
html.zwc-light #gwspAll b{color:#b91c1c!important}
html.zwc-light #gwspAll button:not(.go),html.zwc-light .gwsp2 .gwcm-row button{background:#ffffff!important;border-color:#ddd6fb!important;color:#2c2360!important}
html.zwc-light .gwsp-inst select{background:#ffffff!important;color:#2c2360!important}
html.zwc-light #gwspHelp{background:#ffffff!important;color:#4a4180!important;border-color:#ddd6fb!important}

/* menus, dialogs, toasts */
html.zwc-light .gw16-menu{background:#ffffff!important;border-color:#d8d2ff!important;color:#2c2360!important;box-shadow:0 22px 60px rgba(60,52,137,.22)!important}
html.zwc-light .gw16-menu button{color:#2c2360!important}
html.zwc-light .gw16-menu button:hover,html.zwc-light .gw16-menu button:focus-visible{background:#efeaff!important}
html.zwc-light .gw16-menu button i{color:#6d4bd3!important}
html.zwc-light .gw16-menu .gw16-sec,html.zwc-light .gw16-menu button kbd{color:#7a72a6!important}
html.zwc-light .gw16-menu hr{border-top-color:#e4dfff!important}
html.zwc-light #extra-apps-dropdown{background:#ffffff!important;border-color:#d8d2ff!important;color:#2c2360!important}
html.zwc-light .extra-menu-action{color:#2c2360!important}
html.zwc-light .extra-menu-action:hover{background:#efeaff!important}
html.zwc-light .gw181-group-btn[aria-expanded="true"]{background:#ece8ff!important;color:#2c2360!important}
html.zwc-light .gw181-group-btn .gw181-chev{color:#7c5cff!important}
html.zwc-light .fps-pill{background:#f6f4ff!important;border-color:#e0daff!important;color:#4a4180!important}
html.zwc-light .gw8-state{background:#e6e0ff;color:#4a4180}
html.zwc-light .gw8-q-l{color:#4a4180!important}
html.zwc-light .gw16-check b,html.zwc-light .gw9-adv-row b{color:#2c2360!important}
html.zwc-light .gw8-dlg-ov{background:rgba(44,35,96,.28)!important}
html.zwc-light .gw8-dlg{background:#ffffff!important;border-color:#d8d2ff!important;color:#2c2360!important;box-shadow:0 25px 80px rgba(60,52,137,.25)!important}
html.zwc-light .gw8-dlg-head{border-bottom-color:#e4dfff!important}
html.zwc-light .gw8-dlg-foot{border-top-color:#e4dfff!important}
html.zwc-light .gw8-dlg-x{background:#f6f4ff!important;border-color:#e0daff!important;color:#4a4180!important}
html.zwc-light .gw8-dlg-small{color:#6b6394!important}
html.zwc-light .gw7-btn:not(.primary):not(.danger){background:#ffffff!important;border-color:#d8d2ff!important;color:#2c2360!important}
html.zwc-light .gw8-q-in{background:#ffffff!important;border-color:#d8d2ff!important;color:#2c2360!important}
html.zwc-light .gw16-check{background:#f8f6ff!important;border-color:#e4dfff!important}
html.zwc-light .gw16-check small{color:#6b6394!important}
html.zwc-light .gw16-list-bar button{background:#ffffff!important;border-color:#d8d2ff!important;color:#2c2360!important}
html.zwc-light .gw16-list-bar button:hover{background:#efeaff!important}
html.zwc-light .gw16-sec-title{color:#6b6394!important;border-top-color:#e4dfff!important}
html.zwc-light .gw9-adv-row{background:#f8f6ff!important;border-color:#e4dfff!important;color:#2c2360!important}
html.zwc-light .gw9-adv-row small{color:#6b6394!important}
html.zwc-light #toast{background:#ffffff!important;color:#2c2360!important;border-color:#d8d2ff!important;box-shadow:0 10px 30px rgba(60,52,137,.2)!important}
/* 15 Dec 2026 (bug hunt, Light theme readability check): parts that kept dark colours or got dark words on a dark chip */
html.zwc-light #gw9AdvFpsNow{background:#ccfbf1!important;color:#115e59!important}
html.zwc-light .gw-prev-tag{color:#92400e!important;background:#fef3c7!important;border-color:#f59e0b!important}
html.zwc-light #gwCreateMelody .gwcm-status{color:#a16207!important}
html.zwc-light #gwCreateMelody .gwcm-title{filter:brightness(.62) saturate(1.4)}
html.zwc-light{--gw7-ok:#047857;--gw7-warn:#b45309;--gw7-bad:#b91c1c}
html.zwc-light .gw-ai-window{background:#ffffff!important;border-color:#d8d2ff!important;box-shadow:0 20px 60px rgba(60,52,137,.25)!important;color:#2c2360!important}
html.zwc-light .gw-ai-window-head{background:#f6f4ff!important;border-bottom-color:#e4dfff!important}
html.zwc-light .gw-ai-card{background:#f8f6ff!important;border-color:#e0daff!important;color:#2c2360!important}
html.zwc-light .gw-ai-card h4,html.zwc-light .gw-ai-window .text-violet-300{color:#5b3fd0!important}
html.zwc-light .gw-ai-window .text-violet-200,html.zwc-light .gw-ai-window code{color:#3b2f80!important}
html.zwc-light .gw-ai-window .bg-violet-700{color:#ffffff!important}
html.zwc-light .gw-ai-pass{background:#d1fae5!important;color:#065f46!important}
html.zwc-light .gw-ai-warn{background:#fef3c7!important;color:#92400e!important}
html.zwc-light .gw-ai-fail{background:#fee2e2!important;color:#991b1b!important}
html.zwc-light .gw8-about h3{color:#2c2360!important}
html.zwc-light .gw8-about p,html.zwc-light .gw8-about ul,html.zwc-light .gw8-about ol{color:#4a4180!important}
html.zwc-light .gw8-about-hero small{color:#6b6394!important}
html.zwc-light .gw31-name{color:#2c2360!important}
html.zwc-light .gw31-kicker{color:#5b3fd0!important}
html.zwc-light .gw31-what,html.zwc-light #gw31Panel b{color:#4a4180!important}
html.zwc-light .gw31-line{color:#92400e!important}
html.zwc-light .gw31-taunt{color:#a21caf!important}
html.zwc-light .gw31-x{color:#6b6394!important}
html.zwc-light .gw31-btns button:not(.gw31-go){background:#f6f4ff!important;border-color:#d8d2ff!important;color:#2c2360!important}
html.zwc-light .gw46-bug p,html.zwc-light .gw46-bug-row{color:#4a4180!important}
html.zwc-light .gw46-bug details,html.zwc-light .gw8-dlg .gw46-bug-small{color:#6b6394!important}
html.zwc-light .gw46-bug-text,html.zwc-light .gw46-bug-prev{background:#f8f6ff!important;border-color:#e0daff!important;color:#2c2360!important}
html.zwc-light .gw10-lib-card{background:#ffffff!important;border-color:#e0daff!important}
html.zwc-light .gw10-lib-card b{color:#2c2360!important}
html.zwc-light .gw10-lib-card p{color:#4a4180!important}
html.zwc-light .gw10-lib-card small,html.zwc-light .gw10-lib-empty{color:#6b6394!important}
html.zwc-light .gw10-lib-src{color:#6d4bd3!important}
html.zwc-light .gw10-lib-tab:not([aria-selected="true"]){background:#f6f4ff!important;border-color:#e0daff!important;color:#4a4180!important}
html.zwc-light .gw10-lib-search{background:#ffffff!important;border-color:#e0daff!important;color:#2c2360!important}
html.zwc-light .gw10-lib-card a,html.zwc-light .gw10-lib-card .gw12-link{color:#4338ca!important}
/* 28 Dec 2026 (bug hunt): Loop maker, Effect maker, Cloud variables and the category names could not be read */
html.zwc-light .gw8-loop-l>span:first-child{color:#86198f!important}
html.zwc-light .gw8-q-check,html.zwc-light .gw8-loop-why,html.zwc-light .gw8-loop-why b{color:#2c2360!important}
html.zwc-light .gw8-loop-why p,html.zwc-light #sp3Status{color:#4a4180!important}
html.zwc-light #gwfx :is(h4,.gwfx-sl span,.gwfx-live,.gwfx-kind){color:#2c2360!important}
html.zwc-light #gwfx .gwfx-sl output{color:#5f5790!important}
html.zwc-light #gwfx .gwfx-kind[aria-pressed="true"]{background:#e9e2ff!important;border-color:#7c5cf0!important}
html.zwc-light #gwfx .gwfx-save input[type=text]{background:#ffffff!important}
html.zwc-light .gw15-cloud-level{background:#fef3c7!important;border-color:#d97706!important;color:#78350f!important}
html.zwc-light .gw15-cloud-level b{color:#78350f!important}
html.zwc-light .gw15-cloud-facts,html.zwc-light .gw15-cloud-never{color:#2c2360!important}
html.zwc-light .gw15-cloud-small,html.zwc-light .gw15-cloud-status{color:#4a4180!important}
html.zwc-light .gw15-cloud-small a{color:#4338ca!important}
html.zwc-light .gw9-adv .gwSui-reset b,html.zwc-light .gwSui-reset span b{color:#2c2360!important}
html.zwc-light #paletteBlocks .cat-section>div:first-child.font-extrabold{color:#2c2360!important}
html.zwc-light .gw7-myblocks-empty{color:#5f5790!important}
html.zwc-light .gw-costab:not(.active):not([aria-selected="true"]){color:#5f5790!important}
html.zwc-light #gwStageDock #panelSprites .gw154-sprite-info-grid label{color:#5f5790!important}
`
});

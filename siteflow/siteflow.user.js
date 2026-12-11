// ==UserScript==
// @name         SiteFlow Engine
// @name:zh-CN   站点流程引擎
// @namespace    https://siteflow.engine/if
// @version      4.5.302
// @updateURL    https://raw.githubusercontent.com/FYL04232019/uscripts/main/siteflow/siteflow.user.js
// @downloadURL  https://raw.githubusercontent.com/FYL04232019/uscripts/main/siteflow/siteflow.user.js
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiB2aWV3Qm94PSIwIDAgNDAgNDAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDE9IjAuMiIgeTE9IjAiIHgyPSIwLjgiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM3REQzRkYiLz48c3RvcCBvZmZzZXQ9IjAuNTUiIHN0b3AtY29sb3I9IiM0RUE2RUYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxRjdBRTAiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9InVybCgjZykiLz48ZyAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjAgMjApIHNjYWxlKDEuMTgpIHRyYW5zbGF0ZSgtMTIgLTEyKSI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMC45IC0yKSI+PHBhdGggZD0iTTQgOGgxMGEzIDMgMCAwIDEgMCA2SDlhMyAzIDAgMCAwIDAgNmgxMSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTE3LjUgMTcuNUwyMCAyMGwtMi41IDIuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PGNpcmNsZSBjeD0iNCIgY3k9IjgiIHI9IjIuNjMiIGZpbGw9IiNmZmYiLz48L2c+PC9nPjwvc3ZnPg==
// @description  SiteFlow Engine: configurable site workflow automation with diagnostics and safe run controls.
// @description:zh-CN 站点流程引擎：支持 AI 配置说明书、诊断、站点流程自动运行与安全确认。
// @author       IF
// @match        *://*/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @grant        GM_registerMenuCommand
// @grant        GM_openInTab
// @connect      *
// @run-at       document-end
// @iris-home
// ==/UserScript==

(function () {
  'use strict';

  const APP = {
    name: 'SiteFlow Engine',
    zhName: '站点流程引擎',
    version: '4.5.302',
    storagePrefix: 'siteflow_engine_v4_'
  };

  const UI_KERNEL = {
    version: '1.3',
    foundationVersion: '4.4.8.13.1',
    tokenVersion: '11.9',
    componentContractVersion: '11.9',
    status: 'foundation',
    componentContractRegistry: true,
    legacyRouteCompatibility: true,
    frozenDomains: [
      'search-discovery-prune',
      'form-select-textarea',
      'modal-detail-structure',
      'console-high-specificity',
      'root-panel-canvas',
      'runner-and-execution-semantics'
    ]
  };

  const UI_COMPONENT_CONTRACT_REGISTRY = [
    {
      id: 'appearance-kernel',
      label: 'Appearance Kernel',
      status: 'foundation',
      ownership: 'Appearance Resolver / Token Pipeline',
      tokenOwnership: ['--sfe-appearance-*', '--sfe-ui-*'],
      routeCompatibility: 'compatibility-marker-only',
      nextAllowedAction: 'regression-audit-or-domain-bridge',
      notes: 'Authoritative entry for theme mode, appearance effect, visual tone, and appearance parameters.'
    },
    {
      id: 'surface-clip',
      label: 'Surface / Clip Contract',
      status: 'verified-foundation',
      ownership: 'rounded surfaces own background, radius, border, shadow, and clipping',
      tokenOwnership: ['--sfe-ui-surface-*', '--sfe-ui-radius-*', '--sfe-ui-shadow-*'],
      routeCompatibility: 'legacy-surface-compatibility-protected',
      nextAllowedAction: 'no-broad-prune; use domain readiness audit',
      notes: 'v10.6 square-corner fix is user-verified; avoid overflow visible on rounded surfaces.'
    },
    {
      id: 'floating-choice-sheet',
      label: 'Choice Sheet Contract',
      status: 'completed-this-cycle',
      ownership: 'body-level sheet surface/header/close/options use canonical floating tokens',
      tokenOwnership: ['--sfe-ui-floating-*', '--sfe-ui-choice-*'],
      routeCompatibility: 'route-surface-ownership-pruned',
      nextAllowedAction: 'regression-only unless new bug appears',
      notes: 'Choice sheet route surface/header/close ownership was removed; portal token adapter owns propagation.'
    },
    {
      id: 'floating-menu-portal',
      label: 'Floating Menu / Run Menu Portal Contract',
      status: 'completed-this-cycle',
      ownership: 'portal surface/text/disabled/danger use canonical floating tokens',
      tokenOwnership: ['--sfe-ui-floating-*'],
      routeCompatibility: 'route-surface-text-disabled-danger-pruned',
      nextAllowedAction: 'regression-only unless new bug appears',
      notes: 'Geometry, positioning, z-index, and event behavior remain base rules, not route-prune targets.'
    },
    {
      id: 'notice-subsurface',
      label: 'Notice / Sub-surface Contract',
      status: 'completed-this-cycle',
      ownership: 'risk notes and permission rows are sub-surfaces, not layout containers',
      tokenOwnership: ['--sfe-ui-notice-*', '--sfe-ui-subsurface-*'],
      routeCompatibility: 'broad-route-surface-ownership-pruned',
      nextAllowedAction: 'regression-only unless new bug appears',
      notes: 'Do not mix risk/permission rows back into large surface route lists.'
    },
    {
      id: 'card-list-site-hover',
      label: 'Card / List / Site Hover Contract',
      status: 'partially-pruned',
      ownership: 'low-risk hover states use canonical surface hover/border tokens',
      tokenOwnership: ['--sfe-ui-surface-hover', '--sfe-ui-surface-border'],
      routeCompatibility: 'console/running/high-risk states protected',
      nextAllowedAction: 'readiness-audit-before-any-further-prune',
      notes: 'Console and is-running states remain frozen.'
    },
    {
      id: 'info-surface',
      label: 'Info / Metadata Surface Contract',
      status: 'partially-pruned',
      ownership: 'metadata/helper/description surfaces use canonical info tokens',
      tokenOwnership: ['--sfe-ui-info-*'],
      routeCompatibility: 'readonly/code/sync/editor compatibility protected',
      nextAllowedAction: 'dedicated-readiness-audit-only',
      notes: 'Broad info-route deletion is not allowed.'
    },
    {
      id: 'readonly-code-sync-info',
      label: 'Readonly / Code / Sync Info Contract',
      status: 'partially-pruned',
      ownership: 'display-only code/pre and sync preview/list use canonical readonly/code tokens',
      tokenOwnership: ['--sfe-ui-readonly-*', '--sfe-ui-code-*'],
      routeCompatibility: 'raw/log/json-editor and real readonly controls protected',
      nextAllowedAction: 'regression-audit-or-new-readiness-audit',
      notes: 'Do not touch sync/health logic, raw/log/json editors, or real input/textarea readonly behavior.'
    },
    {
      id: 'search-discovery',
      label: 'Search / Discovery Contract',
      status: 'light-solid-narrow-pruned',
      ownership: 'search segmented control owns outer shell; internal select/input/button remain transparent segments',
      tokenOwnership: ['--sfe-ui-search-*'],
      routeCompatibility: 'light-solid-direct-search-visual-duplicates-pruned; glass/filter/result/protected-rules-retained',
      nextAllowedAction: 'search-discovery-light-solid-prune-regression-audit',
      notes: 'v11.9 prunes only light-solid direct search segmented-control visual duplicates after v11.6 token bridge; no DOM changes and no glass/filter/result pruning.'
    },
    {
      id: 'form-select-textarea',
      label: 'Form / Select / Textarea Contract',
      status: 'frozen-requires-readiness-audit',
      ownership: 'real controls own control surfaces and focus/disabled states',
      tokenOwnership: ['pending'],
      routeCompatibility: 'protected',
      nextAllowedAction: 'readiness-audit',
      notes: 'Mobile focus, select shell, and native/theme choice sync make this high risk.'
    },
    {
      id: 'modal-detail-panel',
      label: 'Modal / Detail Panel Contract',
      status: 'frozen-requires-readiness-audit',
      ownership: 'modal/detail rounded surfaces and header/body/footer clipping',
      tokenOwnership: ['pending'],
      routeCompatibility: 'protected',
      nextAllowedAction: 'readiness-audit',
      notes: 'Do not change header layout or clip-sensitive surfaces without dedicated audit.'
    },
    {
      id: 'console-mode',
      label: 'Console Mode Contract',
      status: 'frozen-requires-readiness-audit',
      ownership: 'console high-specificity surfaces and runtime readability',
      tokenOwnership: ['pending'],
      routeCompatibility: 'protected',
      nextAllowedAction: 'readiness-audit',
      notes: 'Console mode contains high-specificity route compatibility and runtime state styling.'
    },
    {
      id: 'glass-large-surface',
      label: 'Glass Large Surface Pipeline',
      status: 'removed',
      notes: 'v4.4.8.13.0 明暗收口审计结论：glass 效果与 tone/params 参数机制整体移除；运行时色板冻结为 FROZEN_TONE_VARS（原 clear 预设输出，像素等值）。'
    },
    {
      id: 'dark-open-contract-pair',
      label: 'Dark Open-State Contract Pair (paren-invalid since 11.9)',
      status: 'removed',
      notes: 'v4.4.8.13.8: 两条 :where 契约选择器多写右括号,浏览器自 11.9 起整条丢弃,从未生效;经排除性兜底验证(六属性均有活规则接管)后删除。同版本移除 Route Stack Token Bridge 中转层(10组定义):6组彻底死透连同下游别名一并删除,4组存活别名塌缩直连 --sfe-ui-* canonical,解析值不变。'
    },
    {
      id: 'semantic-status-reward-tag',
      label: 'Semantic Status / Reward Tag Contract',
      status: 'token-coverage-partial',
      ownership: 'semantic colors for success/done/failed/reward/permission/confirm states',
      tokenOwnership: [
        '--sfe-tone-success-bg/-text (alpha2 冻结)', '--sfe-tone-done-bg/-text (alpha2 冻结)',
        '--sfe-tone-failed-bg/-text (alpha2 冻结)', '--sfe-tone-wait-bg/-text (alpha2 冻结)',
        '--sfe-tone-reward-bg', '--sfe-tone-permission-{on,off,warn}-bg/-border',
        '--sfe-tone-confirm-{warning,danger}-bg/-border'
      ],
      routeCompatibility: 'protected',
      nextAllowedAction: 'none',
      notes: 'v4.4.8.13.2 batch1: bg/border 补齐 token 化，逐值验证与原硬编码相等。status-*/reward 的 border-color 在 dark 主题下 .sfe-open 与 .sfe-console-mode 两态取值不同（浮动面板态对比度更高，历史设计），不纳入 token，原样保留双态差异。permission-state 的 color 与 confirm-card 的危险文字色未纳入本批。'
    },
    {
      id: 'root-panel-canvas',
      label: 'Root / Panel / Canvas Contract',
      status: 'frozen-requires-readiness-audit',
      ownership: 'outer canvas, panel, root background, and layout shell',
      tokenOwnership: ['pending'],
      routeCompatibility: 'protected',
      nextAllowedAction: 'readiness-audit-only',
      notes: 'High impact: do not prune root/panel/canvas route blocks casually.'
    },
    {
      id: 'main-top-layout',
      label: 'Main Top Layout Contract',
      status: 'frozen-do-not-change',
      ownership: 'main top layout must remain unchanged',
      tokenOwnership: ['not-applicable'],
      routeCompatibility: 'not-a-route-prune-target',
      nextAllowedAction: 'do-not-change',
      notes: 'Operations go to panel; features go to Settings → Appearance & Language.'
    },
    {
      id: 'runner-execution',
      label: 'Runner / Execution Semantics',
      status: 'out-of-scope-frozen',
      ownership: 'runner, site configs, site library, sync/health logic, execution semantics',
      tokenOwnership: ['not-applicable'],
      routeCompatibility: 'not-a-ui-route-target',
      nextAllowedAction: 'do-not-touch-in-ui-kernel-work',
      notes: 'UI Kernel work must not modify execution behavior.'
    }
  ];

  function componentContractSummary() {
    return UI_COMPONENT_CONTRACT_REGISTRY.reduce((acc, item) => {
      acc.total += 1;
      acc.byStatus[item.status] = (acc.byStatus[item.status] || 0) + 1;
      acc.nextAllowedActions[item.nextAllowedAction] = (acc.nextAllowedActions[item.nextAllowedAction] || 0) + 1;
      return acc;
    }, { version: UI_KERNEL.componentContractVersion, total: 0, byStatus: {}, nextAllowedActions: {} });
  }

  // v4.5.100: schema 版本单一真源。此前 4.0 这个字面量散在三处 ——
  // 导入校验 `!== '4.0'`、数据管理页的 schemaVersion 标签、管理中心角标，
  // 升版本必漏其一。
  const SCHEMA_VERSION = '4.0';

  const STATUS = {
    idle: '空闲',
    running: '运行中',
    waiting: '等待中',
    navigating: '跳转中',
    done: '已完成',
    success: '成功',
    already: '已完成',
    failed: '失败',
    login_required: '需登录',
    manual_verify: '需验证',
    verify_waiting: '等待验证',
    skipped: '已跳过',
    stopped: '已停止',
    not_run: '未运行',
    disabled: '已禁用',
    unknown: '未知'
  };

  // v4.5.33: branch 中被视为「继续执行」的状态。其余状态维持既有终止行为。
  const BRANCH_CONTINUE_STATES = ['running', 'matched'];
  // v4.5.43: match 的终止态集合（与 ActionRuntime.match 内的判定同源）。
  const MATCH_TERMINAL_STATES = ['failed', 'login_required', 'manual_verify', 'verify_waiting'];
  // v4.5.35: 运行结果会写入 lastResult 并可被导出，故对 vars 里的敏感键名脱敏。
  // 新代码应改用 ctx.secret（不进结果），此处是对既有配置的兜底。
  const SENSITIVE_VAR_KEY = /token|secret|cookie|csrf|xsrf|auth|password|passwd|session|credential/i;
  function redactVarsForResult(vars) {
    const out = {};
    Object.keys(vars || {}).forEach(key => {
      out[key] = SENSITIVE_VAR_KEY.test(key) ? '[REDACTED]' : vars[key];
    });
    return out;
  }
  // v4.5.33: 只有最终状态属于这些才提交奖励。
  const REWARD_COMMIT_STATES = ['success', 'done', 'already'];
  const VALID_ACTIONS = new Set(['open', 'match', 'extract', 'click', 'request', 'submit', 'set', 'branch', 'probe', 'navigate', 'liveSubmit', 'pageClick', 'finish', 'tabRead', 'tabAction', 'privileged-get', 'privileged-post', 'trustedScript', 'trusted-script', 'pageScript', 'page-script', 'liveEval', 'live-eval']);
  const VALID_STATUSES = new Set(Object.keys(STATUS).concat(['matched', 'no_match']));
  const DEFAULT_CONSOLE_URL = '';   // v4.5.208: 不内置任何具体地址，由使用者在管理页填

  const DEFAULT_SETTINGS = {
    runPlan: {
      type: 'all',
      groupIds: [],
      siteIds: [],
      intervalMs: 1000,
      retry: 0,
      manualVerifyAction: 'mark-and-continue'
    },
    homeView: {
      scope: 'plan'
    },
    consoleMode: {
      enabled: true,
      url: DEFAULT_CONSOLE_URL
    },
    appearance: {
      theme: 'dark',
      language: 'zh-CN'
    },
    logger: {
      mode: 'normal',
      historyGroup: 'all',
      historySiteId: 'all',
      historyStatus: 'all',
      historyLimit: '100'
    },
    advanced: {
      allowPageScript: false,
      allowTrustedScript: false,
      warnOnImportScriptConfig: true
    }
  };

  const I18N = {
    'zh-CN': {
      // v4.5.277: 标签页读取
      trNoOpenInTab: '当前环境无法开新标签（缺少 GM_openInTab 授权）',
      trOpening: '在新标签打开：{url}',
      trTimeout: '新标签 {sec} 秒内未回传页面内容：{url}',
      trRead: '已从新标签读取：{url}',
      trStopped: '标签读取已停止',
      taNoOpenInTab: '当前环境无法开真实动作标签（缺少 GM_openInTab 授权）',
      taOpening: '在真实标签执行页面动作：{url}',
      taWaiting: '等待真实页面通过验证并出现目标表单：{url}',
      taDone: '真实标签页面动作已完成：{url}',
      taTimeout: '真实标签 {sec} 秒内未完成页面动作：{url}',
      taStopped: '真实标签页面动作已停止',
      taActionFailed: '真实标签页面动作失败',
      taFailOrigin: '真实标签离开了配置目标站点',
      taFailExpired: '真实标签页面动作已过期',
      taInvalidFormSelector: '真实标签 formSelector 无效',
      taInvalidSubmitSelector: '真实标签 submitSelector 无效',
      taMissingField: '真实表单缺少字段：{name}',
      taRadioValueMissing: '真实表单字段 {name} 没有匹配的选项',
      taFieldSetFailed: '无法设置真实表单字段：{name}',
      taFormSubmitFailed: '真实表单无法提交',
      vsTabActionNoFormSelector: 'tabAction 应声明 formSelector',
      // v4.5.276: 站点管理与批量操作
      smSiteRemoved: '{name} 已从站点列表移除。',
      smInverted: '已反选：选中 {n} / {total}',
      smDefaultPlan: '当前默认方案：{plan}',
      smCountItems: '{n} 个',
      smOnlyFirstN: '仅显示前 {n} 条。',
      smBatchFormatIds: '批量格式化站点 ID：{n} 个站点',
      // v4.5.275: 健康检查与修复工作台
      chLocation: '定位',
      chNoIssueForSite: '未发现该站点的健康检查问题。',
      rwModalMissing: '未找到修复工作台弹窗。',
      rwNotObject: '站点配置必须是 JSON 对象',
      rwNoDomain: '缺少 domain',
      rwJsonFailed: 'JSON 校验失败',
      // v4.5.274: 存储诊断
      sdManualRecon: '手动存储对账',
      sdRewritten: '当前配置已重写双存储',
      sdRestoredFrom: '已从 {label} 恢复存储',
      // v4.5.269: 人工验证回查
      mvResumeOk: '本次人工验证后回查成功',
      // v4.5.268: 导入文件校验
      impNotObject: '导入文件不是 JSON 对象。',
      impUnsupported: '不支持的导入文件。支持 siteflow.configs、siteflow.backup。',
      // v4.5.267: 站点运行与手动跳过
      rsNoSteps: '站点没有 flow.steps',
      rsResumeFrom: '从步骤 {i}/{n} 续跑',
      rsSkippedManually: '已手动跳过此站',
      rsGotoNotFound: '找不到 goto 步骤：{id}',
      // v4.5.266: click 未找到目标与候选数
      clkTailCandidates: '；候选 {n} 个，见完整详情',
      clkNotFoundSkip: '未找到点击目标 {name}，已跳过{tail}',
      clkNotFoundSkipAnon: '未找到点击目标，已跳过{tail}',
      clkNotFoundFail: '未找到点击目标：{name}{tail}',
      clkNotFoundFailAnon: '未找到点击目标{tail}',
      // v4.5.265: click 自足消息
      clkNoDoc: '没有可点击页面上下文',
      clkDryRun: 'dryRun 已跳过点击：{target}',
      clkSaveReturnUrl: '保存页面点击续跑回跳地址：{url}',
      clkDone: '已点击',
      clkBgSkipped: '后台页面点击无法模拟，已跳过',
      clkBgFailed: '后台页面中的点击目标无法模拟，请使用 request/submit 或在目标页面测试',
      // v4.5.264: 真实页面提交与点击
      lsWrongPage: '当前页面不是 {domain}，无法执行真实页面提交；请先打开目标页面后再运行当前站点',
      lsNoTarget: '未找到真实页面提交目标：{target}',
      lsDryRun: 'dryRun 已跳过真实页面提交',
      lsNoForm: '真实页面目标不在 form 内，无法收集弹窗验证码字段',
      pcWrongPage: '当前页面不是 {domain}，无法执行真实页面点击；请先打开目标页面后再运行当前站点',
      // v4.5.263: navigate 步骤
      navAlreadyWait: '已在目标页，等待渲染 {ms}ms 后读取页面',
      navAlreadyOn: '已在目标页面：{url}',
      navSaveResume: '保存续跑任务：{name}',
      navReturnUrl: '回跳地址：{url}',
      navSaveReturnUrl: '保存跨页面续跑回跳地址：{url}',
      navJumping: '正在跳转到 {url}，页面加载后将自动续跑',
      // v4.5.262: 高危脚本步骤
      hrMissingCode: '{kind} 缺少 {fields}',
      hrStepNative: '原生 {kind} 高危步骤',
      hrSite: '站点：{name} / {domain}',
      hrCodeLen: '代码长度：{n}',
      hrCodeHash: 'codeHash：{hash}',
      hrLog: '高危脚本 {kind} {id} · codeHash {hash}',
      // v4.5.261: 显示层零碎
      dtNoResult: '暂无结果',
      dtNoCapability: '未声明能力',
      dtProgress: '进度',
      dtSkipThisSite: '点击跳过此站',
      dtScriptGate: '脚本权限门控',
      dtSideEffectDefault: '此站点包含会实际触发站点操作的请求，测试运行也可能产生真实效果。',
      // v4.5.260: 返回与续跑的日志
      rtBackContinue: '已回到执行网页，继续批量运行',
      rtBackShowResult: '已回到执行网页，显示运行结果',
      rtReturnConsole: '返回控制台/执行网页：{url}',
      rtSyncResults: '返回页同步运行结果：{n} 条',
      // v4.5.257: probe 合成消息的分段标签
      pbHits: '命中',
      pbNoHit: '未命中',
      pbLinks: '链接',
      pbForms: '表单',
      pbContexts: '片段',
      // v4.5.256: 高权限请求处理器
      actPrivGetLabel: '高权限后台 GET',
      actPrivPostLabel: '高权限后台 POST',
      // v4.5.255: ActionRuntime 小处理器的步骤结果
      actMissingAction: '缺少 action',
      actUnknownAction: '未知 action：{action}',
      actOpened: '已打开 {url}',
      actDryRunRequest: 'dryRun 已跳过请求：{method} {url}',
      actMissingVarName: '缺少变量名',
      actVarSet: '设置变量 {name}：{value}',
      actRuleMatched: '命中规则：{status}',
      actNoMatchOptional: '未命中，可选步骤',
      actNoMatch: '未命中',
      actBranchMatched: '分支命中',
      actNoBranch: '未命中分支',
      // v4.5.254: extract 步骤结果消息
      exReward: '提取奖励 {reward}',
      exSecret: '提取 {name}（已隐藏取值，长度 {len}）',
      exValue: '提取 {name}：{value}',
      exFailed: '提取失败',
      exNoData: '未提取到目标数据',
      // v4.5.253: 配置原则、配置说明、脚本结果、运行报告
      noteScriptSteps: '包含脚本 step：pageScript {page}，trustedScript {trusted}。需要在管理中心 → 高级能力中开启对应权限。',
      noteNone: '暂无额外说明。',
      tsDone: 'trusted-script 执行完成',
      tsReturned: 'trusted-script 返回：{value}',
      reportTitle: 'SiteFlow Engine 站点运行报告',
      // v4.5.252: 六个零碎函数
      idNormSubtitle: '{n} 个站点的 ID 将归一为「域名主标签，撞号退完整域名」。',
      idNormConfirm: '执行格式化',
      logSiteUpdated: '站点更新：{from} → {to}{idPart}',
      logSiteCloned: '按域名复制站点：{from} → {to} ({id})',
      svConfigVer: '配置 {v}',
      svEngineMin: '最低引擎 {v}',
      svNoVersion: '未声明版本信息',
      permNoHighRisk: '未声明高风险能力',
      smCurrentPos: '当前位置',
      capScript: '脚本',
      capPlain: '普通',
      idNormKeepRest: '站点配置的其他内容不变。',
      idNormMigrateRefs: '历史与运行记录中的引用会一并迁移。',
      logSiteIdPart: ' · ID {from} → {to}（历史引用迁移 {n} 条）',
      permNoHighRiskDesc: '未从配置中推断到 privileged / pageScript / trustedScript 等高风险 step。',
      permLowRisk: '低风险',
      smPosOf: '第 {pos} / {total} 位',
      // v4.5.251: 修复应用、排序弹窗、请求错误、脚本拦截
      chRepairApplied: '配置健康修复已应用：{n} 个站点',
      chRepairToast: '已应用 {n} 个站点修复{restore}',
      smAnchorHint: '选择一个参照站点，把「{name}」移至它的前面或后面。序号为全局位置。',
      smJumpHint: '当前第 {pos} / {total} 位。输入目标位置 1 – {total}，移动后该站点即位于该位。',
      smConfirmMove: '确认移至',
      errGmUnavailable: 'GM_xmlhttpRequest 不可用',
      errRequestFailed: '请求失败',
      errRequestTimeout: '请求超时',
      sabPageScript: '页面脚本 pageScript',
      sabBlocked: '{label} 已被阻止：请在“管理中心 → 高级能力”启用对应脚本 step，并确保配置已显式声明 allowScriptActions / scriptRiskAccepted。',
      chRestoreSaved: '，已保存恢复点',
      sabTrustedScript: '可信脚本 trustedScript',
      // v4.5.250: 首页概览、筛选条、问题定位、规则摘要
      homeNoPlanMatch: '当前运行方案没有匹配的启用站点。点“全部”查看所有站点。',
      homeStatusOverview: '状态概览',
      smFilters: '筛选条件',
      smClear: '清除',
      locSite: '站点',
      locStep: '步骤',
      locName: '名称',
      locField: '字段',
      ruleText: '文本',
      ruleRegex: '正则',
      rulePath: '路径',
      ruleFallback: '规则',
      // v4.5.249: 启动与存储对账日志
      menuSetConsole: '设为 SiteFlow 控制台',
      menuOpenConsole: '打开 SiteFlow 控制台',
      logRunStateRestored: '运行状态恢复：最近一次运行 {id}，结果 {n} 条，状态原样恢复',
      logStorageReconPrefix: '存储对账',
      storageDiffer: '内容不同',
      logStorageRecon: '{prefix}：采用 {source}，GM {gmCount} 个站点 hash {gmHash}，localStorage {localCount} 个站点 hash {localHash}，{same}',
      // v4.5.248: 站点管理、历史删除、复制标签、排序提示
      smAdjustOrder: '调整顺序',
      dhResultCount: '结果数',
      smNoFilterMatch: '没有符合筛选条件的站点。',
      dhTag: '历史记录',
      dhSubtitle: '此操作只删除本地历史记录条目，不改变站点配置或最近运行状态。',
      dhConfirm: '确认删除',
      rcFullDetail: '完整详情',
      rcPatchTrace: 'Patch 追踪',
      rcRunReport: '运行报告',
      smMovedTo: '已移至「{anchor}」{place}：第 {pos} 位',
      smSiteCount: '{n} 个站点',
      smShownOf: '显示 {m} / {n} 个站点',
      smBefore: '之前',
      smAfter: '之后',
      // v4.5.247: 配置校验报告与站点菜单
      vrTitle: '配置校验',
      vrFailed: '未通过',
      smViewDetail: '查看详情',
      smExportConfig: '导出配置',
      smCopyJson: '复制 JSON',
      // v4.5.246: 导入文件的警告与预检日志
      impNotFullBackup: '你点击的是“从备份恢复”，但文件不是完整备份；仍可按配置包合并/覆盖导入。',
      impScriptSteps: '该配置包含 {n} 个脚本 step：pageScript {page}，trustedScript {trusted}。',
      impSideEffectSites: '该配置包含 {n} 个执行型站点；测试运行也可能真实触发。',
      impVersionIssues: '有 {n} 个站点要求的最低引擎版本高于当前版本。',
      impPreflightLog: '导入预检：站点 {sites}，执行型 {side}',
      // v4.5.245: 全局发现界面
      gdRemoveFilter: '移除筛选',
      gdTop30Only: '仅显示前 30 条，请输入更具体的关键词。',
      gdScopeAll: '全部范围',
      gdScopeSite: '站点',
      gdScopeLog: '日志',
      gdScopeHistory: '历史',
      gdResults: '搜索结果 · {n} 条',
      gdNoResults: '没有匹配结果。可以尝试站点名、域名、action、path、能力名或日志关键词。',
      // v4.5.243: 有效规则预览
      erpRawRules: 'flow 原始规则 {n} 条',
      erpRawPatterns: 'flow 原始正则 {n} 条',
      erpTitle: '有效规则预览',
      erpMatchChain: '状态判断规则链',
      erpExtractChain: '奖励提取规则链',
      erpNoMatchRules: '暂无 match 规则。',
      erpNoExtractRules: '暂无 extract 规则。',
      // v4.5.242: 站点配置详情
      scdNoSteps: '无 steps',
      scdSiteId: '站点 ID',
      scdConfigSummary: '配置摘要',
      scdActions: '动作',
      scdLastRun: '最近运行',
      scdNotesAndRisk: '说明与风险提示',
      scdNameAndDomain: '名称与域名',
      scdActionsCard: '操作',
      scdThisSite: '当前站点',
      scdConfigJson: '配置 JSON（不含运行数据）',
      // v4.5.241: 修复预览
      repairMatchFallback: 'flow.steps[{index}] match 默认兜底已转为最后一条 rule',
      rpSummaryTag: '摘要',
      rpNoChange: '配置无变化。',
      rpWillUpdate: '将更新',
      rpTitle: '修复预览',
      rpWillApply: '将应用',
      rpDiffDetail: '差异明细',
      rpNothingSelected: '没有选中修复项。',
      rpUnchanged: '未变化',
      rpChangeCount: '{n} 项变化',
      rpWillApplyNote: '只有有变化的站点会写入。',
      rpUnchangedNote: '选中但配置一致的站点会跳过。',
      rpSummaryOnly: '只显示改动摘要',
      // v4.5.240: 人工验证面板
      mvCurrentPageHint: '请在当前页面弹窗中完成验证码/人机验证，完成后点击“我已完成”。',
      mvOnPage: '当前页验证',
      mvDone: '我已完成',
      mvSkipSite: '跳过本站',
      mvStopAll: '停止全部',
      mvTitle: '人工验证',
      mvNeedVerify: '需验证',
      mvBtnVerify: '验证',
      mvBtnPass: '通过',
      mvFallbackHint: '请手动完成验证。完成后点击通过。',
      mvStep1: '点「{btn}」打开验证页',
      mvStep2: '在打开的页面完成验证码/人机验证，然后返回此面板',
      mvStep3: '点「{btn}」继续后续站点',
      // v4.5.239: 存储诊断
      sdInUse: '当前采用',
      sdReason: '原因',
      sdStatus: '状态',
      sdStorage: '存储',
      sdSiteCount: '站点数',
      sdConfigHash: '配置 hash',
      sdLastWrite: '最近写入',
      sdRepairActions: '修复操作',
      sdRepairNote: '普通情况下只需要“重新对账”。如果某一边明显是正确配置，再使用恢复按钮。',
      sdValid: '有效',
      sdInvalid: '无效/缺失',
      sdUseWithCare: '谨慎使用',
      // v4.5.238: 导入预检
      pfNoDeclaration: '未声明/未推断',
      pfVersionMayLack: '引擎版本可能不足',
      pfCurrentEngine: '当前引擎',
      pfRequires: '{site} 要求 {ver}',
      pfVersionCheck: '引擎版本检查',
      pfNoHigherReq: '。未发现高于当前版本的最低引擎要求。',
      pfTitle: '导入预检',
      pfRiskLevel: '风险等级',
      pfSideEffectSites: '执行型站点',
      pfHighCapSites: '高级能力站点',
      pfReadOnlyNote: '导入预检只读取配置，不会运行站点，也不会改变首页运行状态。',
      pfCapNeeds: '能力需求',
      pfHighCap: '高级能力',
      pfAvailable: '可用',
      // v4.5.234: 高级能力页
      advScriptStepPerm: '脚本 step 权限',
      advPermActions: '权限设置操作',
      advSaveResetNote: '保存或重置只更新本地权限设置，不会运行任何站点。',
      advHighRisk: '高危',
      advLocalOnly: '本地设置',
      // v4.5.233: 配置健康修复工作台
      rwNoAutoSuggestion: '未生成确定性自动建议；可人工编辑后预览。',
      rwApplyThisSite: '应用此站点修复',
      rwAutoSuggestion: '自动建议',
      rwManualGuidance: '人工处理指引',
      rwEditAreaNote: '人工编辑区。可以改 name、风险字段、notes、vars、flow 等；预览时会做 JSON 校验。默认只展开第一个站点，其他站点可按需展开，避免长列表刷屏。',
      rwTitle: '配置健康修复工作台',
      rwWriteBoundary: '写入边界',
      rwWriteBoundaryNote: '确认应用前会创建当前站点配置恢复点；当前站点列表中的 lastResult / raw / lastRunAt / reward 属于运行状态，不作为健康问题，也不会被修复工作台删除。未勾选的站点不会写入。',
      rwNoItems: '无修复项',
      rwAuto: '自动',
      rwManual: '人工',
      rwHint: '提示',
      rwManualConfirm: '人工确认',
      rwCardSitesDesc: '进入工作台的站点数',
      rwCardAutoDesc: '可直接生成差异，但仍需确认',
      rwCardManualDesc: '需人工判断站点流程',
      rwCardHintDesc: '用于核对',
      rwSemiAuto: '半自动',
      rwRollbackable: '可回滚',
      rwNoItemsNote: '当前健康检查没有定位到需要进入工作台的站点。',
      // v4.5.232: 配置健康检查界面
      healthFilterAllDesc: '完整问题清单可在下方按处理方式、站点、类别展开。',
      healthFilterAutoDesc: '工作台可生成确定性建议，确认后才写入。',
      healthFilterManualDesc: '需要人工判断站点流程，不能安全自动猜。',
      configHealthTitle: '配置健康检查',
      healthAuditSubtitle: '只读检查当前站点配置，不访问站点、不运行、不自动修复。当前站点列表里的 lastResult / raw / lastRunAt / reward 属于运行状态，允许存在，不作为配置污染。',
      healthPrinciples: '检查原则',
      healthPrinciplesText: '前置判断已完成 => done；执行后稳定页验证成功 => success；收益从稳定页面提取；执行入口只负责执行或人工验证入口；name 只保留站点名；运行现场字段只在可导入配置/导出配置场景检查，当前站点运行状态不在此处修复。健康问题分为“可自动建议 / 需人工确认 / 仅提示”，不会静默修改配置。',
      groupByHandling: '按处理方式筛选',
      groupBySite: '按站点折叠',
      groupByCategory: '按类别折叠',
      noHealthIssues: '未发现配置健康问题。',
      levelError: '错误',
      levelWarning: '警告',
      levelInfo: '提示',
      healthNoBlocker: '无阻塞',
      healthHasBlocker: '有阻塞',
      labelProblems: '问题',
      readOnlyTag: '只读',
      passed: '通过',
      // v4.5.231: 风险等级与风险权限卡
      riskL4: '可信脚本',
      riskL3: '页面脚本',
      riskL2: '高权限请求',
      riskL1: '执行型请求',
      riskL0: '只读/普通',
      riskDescL4: '可信脚本，高风险能力',
      riskDescL3: '页面脚本，在页面上下文执行',
      riskDescL2: '高权限请求，使用 GM_xmlhttpRequest',
      riskDescL1: '执行型请求，可能触发站点操作',
      riskDescL0: '只读或普通配置',
      riskPermTitle: '风险与权限',
      riskPermNote: '此卡片只展示配置声明、风险级别和权限门控状态；查看或导入不会运行站点，也不会改变站点运行状态。',
      notMarkedSideEffect: '未标记执行型',
      // v4.5.230: 健康检查建议正文
      guidancePrefix: '处理建议',
      gdNaming: 'name 只保留站点名；签到路线、快速选择、手机页判断等写入 template / notes / sideEffectLabel。',
      gdMatchFallback: '把 match 的 defaultStatus/defaultMessage/goto 转成 rules 最后一条无条件兜底；工作台可自动生成建议。',
      gdStableVerify: '执行型 GET/POST/pageClick 后增加稳定页 open/privileged-get 回查，再由稳定页规则判断 success；不要直接把执行响应当最终完成。',
      gdRewardSource: '确认 reward 提取发生在首页、入口页、用户页或验证页；如果当前来自 POST/AJAX/执行响应，请迁移到稳定页回查之后。',
      gdStatusSemantics: '运行前已完成用 done/already；本次执行后经稳定页验证成功才用 success。',
      gdRiskFlag: '执行型配置应明确 sideEffect、sideEffectType、sideEffectLabel 和 riskLevel；GET/POST/pageClick 不要混写。',
      gdCapAddGet: 'requiresCapabilities 增加 privilegedGet，并核对是否确实需要高权限后台读取。',
      gdCapAddPost: 'requiresCapabilities 增加 privilegedPost，并确认该步骤是执行型 POST。',
      gdCapByType: '按步骤类型补充 normalGet / normalPost / privilegedGet / privilegedPost / pageClick / manualVerify / extractText。',
      gdStructure: '补齐站点基础字段和 flow.steps；结构错误不建议自动修。',
      gdWorkbench: '进入修复工作台人工编辑 JSON，预览差异后再应用。',
      snStableVerify: '执行步骤后追加：open_home_verify / verify_entry / verify_user_home，再由稳定页 match 规则 goto extract_reward_success 或 finish success。',
      snRewardSource: 'reward extract 应放在 open_home_verify / verify_entry / verify_user_home 之后，或由 done/success 稳定页规则 goto 到奖励提取步骤。',
      // v4.5.228: 健康检查分类的显示名
      catStableVerify: '稳定页验证',
      catRewardSource: '收益来源',
      catStatusSemantics: '状态语义',
      catRiskFlag: '风险标识',
      catCapability: '能力声明',
      // v4.5.227: 配置健康检查的诊断文案
      chSiteNotObject: '站点不是对象。',
      chNameOnlySite: 'name 只保留站点名；签到/打卡方式、快速选择、手机页判断、-hp 等应放到 template / notes / sideEffect。',
      chNoSteps: '缺少 flow.steps，无法健康检查流程。',
      chNoSiteSideEffect: '包含执行型步骤，但站点级 sideEffect/testRunHasSideEffect 未明确标记。',
      chNoSideEffectLabel: '执行型配置应声明 sideEffectType/sideEffectLabel，便于测试运行风险识别。',
      chNoRiskLevel: '执行型配置建议明确 riskLevel。',
      chMatchNoDefaults: 'match 不处理 step.defaultStatus/defaultMessage/defaultFinish/goto；请改成 rules 最后一条无条件兜底，或改用 branch。',
      chStepNoSideEffect: '执行型步骤缺少 sideEffect 标识，测试运行风险不清晰。',
      chCapMissGet: '使用 privileged-get 但 requiresCapabilities 缺少 privilegedGet。',
      chCapMissPost: '使用 privileged-post 但 requiresCapabilities 缺少 privilegedPost。',
      chCapCheckNormal: '执行请求步骤建议核对 requiresCapabilities 是否覆盖 normalGet/normalPost。',
      chSuccessMeaning: 'success 应表示本次执行后稳定页验证成功；前置判断建议使用 done。',
      chFinalSuccess: '执行动作后的最终完成应使用 success；done/already 只表示运行前已完成并跳过执行。',
      chRewardStable: '收益应从稳定页面提取；当前奖励步骤疑似来自执行入口响应或未能关联到前置/回查稳定页。',
      chNoVerifyAfter: '执行型步骤后未识别到稳定页回查/验证步骤。',
      // v4.5.226: validateRule 与 validateSiteflowConfig 的诊断信息
      vrNotObject: '规则不是对象，可能不会生效。',
      vcNotObject: '配置不是 JSON 对象。',
      vcTypeMust: 'type 必须是 siteflow.configs。',
      vcSitesArray: 'sites 必须是数组。',
      vrTerminalGoto: '终止态不会执行 goto：运行器先结束流程再处理跳转，此 goto 永不生效。',
      vrUnknownVerifyPolicy: '未知人工验证策略：{action}',
      vcSchemaHint: '建议使用 schemaVersion: {v}。',
      vcDupSiteId: '站点 id 重复：{id}',
      vcDupDomain: '站点 domain 重复：{domain}',
      // v4.5.225: validateSite 的诊断信息
      vsNotObject: '站点配置不是对象。',
      vsPatchesGone: 'patches 字段已不再支持：引擎不提供动态修正层，配置必须完整表达于 flow.steps。请先移除该字段再导入。',
      vsDomainEmpty: 'domain 不能为空。',
      vsDomainBare: 'domain 建议只写域名，不要包含 https:// 或路径。导入时会自动归一化。',
      vsNameEmpty: 'name 为空，导入后会使用域名或默认名称。',
      vsNameOnlySite: 'name 只应保留站点名；签到/打卡方式、快速选择、手机页判断、-hp 等应放入 template / notes / sideEffect 字段。',
      vsStepsNotArray: 'flow.steps 必须是数组。',
      vsStepsEmpty: 'flow.steps 不能为空。',
      vsStepNotObject: 'step 必须是对象。',
      vsStepIdEmpty: 'step.id 不能为空。',
      vsActionEmpty: 'action 不能为空。',
      vsMatchNoDefaults: 'match action 不处理 step.defaultStatus/defaultMessage/defaultFinish/goto；请改为 rules 最后一条无条件兜底规则，或改用 branch。',
      vsMatchNoRules: 'match action 没有 rules，通常不会改变状态。',
      vsBranchNoCases: 'branch action 没有 cases。',
      vsBranchCaseNotObject: 'branch case 不是对象。',
      vsBranchTopGoto: 'branch 不读取顶层 goto/next，此跳转会被静默丢弃；默认跳转请改用 defaultGoto。',
      vsDefaultTerminal: '默认状态为终止态，defaultGoto 不会执行。',
      vsExtractNoPatterns: 'extract action 没有 patterns。',
      vsClickNoTarget: 'click action 没有 selector/text，通常无法点击。',
      vsMarkSideEffect: '执行型步骤建议显式标记 sideEffect / sideEffectLabel，避免测试运行风险不清晰。',
      vsRewardFromStable: '收益应从稳定状态页提取；不要把执行入口响应作为唯一收益来源。',
      vsRiskLevelRange: 'riskLevel 只接受 L0–L4，收到：{got}。引擎将忽略该值并按能力推断，请改为 L0–L4。',
      vsDupStepId: '步骤 id 重复：{id}',
      vsUnknownAction: '不支持的 action：{action}',
      vsGotoMissing: 'goto 目标步骤不存在：{id}',
      vsUnknownStatus: '未知状态：{status}',
      vsDefaultGotoMissing: 'defaultGoto 目标步骤不存在：{id}',
      vsUnknownDefaultStatus: '未知默认状态：{status}',
      vsNoPathUrl: '{action} action 没有 path/url，将默认使用 /。',
      vsUndefinedVar: '变量引用可能未定义：{{{key}}}',
      // v4.5.224: 时间单位与三个小标签函数
      durSeconds: '{n} 秒',
      typeSite: '站点',
      typeConfig: '配置',
      typeLog: '日志',
      typeHistory: '历史',
      typeResult: '结果',
      storageUnknown: '未知',
      storageBothEmpty: '两边均无有效站点配置',
      storageSame: '内容一致',
      draftNoName: '缺少站点名称。',
      draftNoBaseUrl: '缺少 baseUrl。',
      draftNoSteps: '尚未添加步骤。',
      draftNoMatchStep: '尚未配置状态判断步骤。',
      draftNoVerifyAfter: '存在执行型步骤，但尚未配置执行后验证。',
      durMinutes: '{n} 分',
      durHours: '{n} 小时',
      durHoursMinutes: '{h} 小时 {m} 分',
      durMinutesSeconds: '{m} 分 {s} 秒',
      storageDiff: '内容不一致',
      storageDiffSynced: '内容不一致，已自动同步',
      // v4.5.223: 站点运行详情
      stepsTitle: '步骤',
      moreActions: '更多操作',
      openSiteDetail: '进入站点详情',
      copyFullDetail: '复制完整详情',
      // v4.5.222: 运行日志与运行入口提示
      logResumeLiveRun: '恢复真实页面续跑：{name}',
      logForcedReturnUrl: '本次续跑强制回跳地址：{url}',
      logLockBatchReturn: '锁定本轮运行回跳地址：{url}',
      logLockSingleReturn: '锁定单站运行回跳地址：{url}',
      logStartRun: '开始运行 {name}',
      logStartTestRun: '开始测试运行 {name}',
      logResumeBatch: '恢复批量运行 {name}',
      logContinueBatch: '继续批量运行 {name}',
      msgNotRunBatchStopped: '本轮未运行：批量运行已停止',
      noPlanConfigured: '请在管理中心配置运行方案或导入站点。',
      runInProgressStop: '当前已有运行任务。请先停止或等待完成。',
      // v4.5.221: 导入预览
      showFirst12Items: '仅显示前 12 项。',
      showFirst12Entries: '仅显示前 12 条。',
      configImport: '配置导入',
      willAdd: '将新增',
      willUpdate: '将更新',
      unchanged: '未变更',
      noticeWarning: '提示 / 警告',
      importStrategy: '导入策略',
      mergeRecommended: '默认推荐合并',
      importStrategyDesc: '合并：按 domain 新增或更新，不删除本地其他站点。覆盖：用导入包站点替换当前站点。完整恢复：恢复备份中的设置、日志、历史与 UI 偏好。导入本身不会运行站点，也不会更新站点运行状态。',
      countAdded: '新增',
      countUpdated: '更新',
      countUnchanged: '未变更',
      // v4.5.220: 人工验证的日志与结果消息
      msgNeedManualVerify: '需要手动完成验证',
      msgStillNeedVerify: '仍需人工验证',
      logVerifyReturnConsole: '当前页面验证完成后将返回控制台：{url}',
      logNeedVerifyContinue: '{name} 需要人工验证，按策略继续后续任务',
      logVerifyResumeFrom: '{name} 人工验证后从步骤 {step} 之后续跑',
      logVerifyThenRecheck: '{name} 人工验证后继续检测',
      logSkippedNeedVerify: '{name} 已跳过：需要人工验证',
      logStoppedAtVerify: '{name} 人工验证阶段停止运行',
      // v4.5.219: 通用确认卡片
      needsConfirm: '需要确认',
      confirmThisAction: '确认执行此操作',
      confirmScopeFirst: '请确认操作范围和影响后再继续。',
      cancelWord: '取消',
      typePhraseHintPre: '为避免误操作，请输入 ',
      typePhraseHintPost: '后继续。',
      typePhrasePlaceholder: '请输入',
      confirmTag: '确认',
      confirmWord: '确认',
      // v4.5.218: 测试运行确认框
      labelSideEffectFlag: '执行型标记',
      // v4.5.217: 删除站点确认框
      deleteConfigTitle: '删除配置',
      deleteSiteDesc2: '此操作会从当前站点列表移除该站点配置；历史记录不会删除，也不会运行任何站点。',
      deleteSiteRestoreHint: '删除后可通过备份或配置导入重新添加。',
      confirmDeleteSitePhrase: '确认删除站点',
      // v4.5.216: 清空日志确认框
      clearLogsTitle: '日志清理',
      clearLogsDesc: '此操作只清空当前结构化日志，不删除站点配置、历史记录或运行状态。',
      noRunTriggered: '不会触发站点运行。',
      latestStatesUnchanged: '不会改变任何站点最近运行状态。',
      confirmClearLogsPhrase: '确认清空日志',
      // v4.5.215: 摘要与报告文本
      labelVersion: '版本',
      labelTime: '时间',
      labelDuration: '耗时',
      labelSites: '站点',
      labelSummary: '汇总',
      labelDomain: '域名',
      labelReward: '奖励',
      labelMessage: '结果',
      labelGroup: '分组',
      labelStatus: '状态',
      labelRunTime: '运行时间',
      labelType: '类型',
      labelRecent: '最近',
      labelActions: '动作',
      labelCaps: '能力',
      labelSideEffect: '副作用',
      labelSteps: '步骤',
      runResultTitle: '运行结果',
      runHistoryTitle: '历史运行',
      summaryNone: '暂无',
      noStepResults: '暂无步骤结果。',
      noDetail: '暂无详情',
      noLogs: '暂无日志',
      // v4.5.214: 能力与风险标签
      capPlainGet: '普通 GET',
      capPlainPost: '普通 POST',
      capPrivilegedGet: '高权限 GET',
      capPrivilegedPost: '高权限 POST',
      capPageScript: '页面脚本',
      capTrustedScript: '可信脚本',
      capTextExtract: '文本提取',
      capCrossPageResume: '跨页面续跑',
      capGmStorage: 'GM 存储',
      capLocalMirror: 'localStorage 镜像',
      riskReadOnly2: '只读',
      riskLikelyGet: '疑似执行型 GET',
      riskReadOnlyGet: '只读 GET',
      riskSideEffectClick: '执行型页面点击',
      riskVerifyAfter: '执行后只读验证',
      riskReadOnlyTest: '只读规则测试',
      reasonUrlLooksAction: 'URL 疑似签到/打卡/执行路径。',
      reasonHasSubmitCreds: '请求包含 formhash/token/signKey 等提交凭据。',
      reasonPathKeyword: '路径包含常见签到/打卡关键词。',
      reasonAuthHeaders: '请求头包含认证或 CSRF 相关字段。',
      reasonRealClick: '真实页面点击可能触发站点按钮。',
      reasonScriptContext: '脚本步骤可操作页面上下文。',
      fieldGroupName: '分组名',
      fieldType: '类型',
      fieldSiteType: '站点类型',
      fieldTemplate: '模板',
      fieldStatusPage: '状态页',
      fieldActionEntry: '执行入口',
      fieldSideEffectFlag: '执行型标记',
      fieldSideEffectType: '执行类型',
      fieldSideEffectLabel: '执行标识',
      fieldSideEffectDesc: '执行说明',
      fieldRiskLevel: '风险级别',
      fieldConfigVersion: '配置版本',
      changedCapabilities: '能力声明有变化',
      changedNotes: '说明 notes 有变化',
      changedVars: '变量 vars 有变化',
      changedSteps: 'flow.steps 有变化',
      riskSideEffectMethod: '执行型 {method}',
      reasonMethodSubmits: '{method} 会提交数据，属于执行型请求。',
      // v4.5.212: 七个确认框
      confirmTitleClearRunState: '状态清理',
      confirmTitleRestoreStorage: '存储恢复',
      confirmTitleClearHistory: '历史清理',
      confirmTitleResetPrefs: '偏好重置',
      confirmTitleRepairStorage: '存储修复',
      clearRunStateDesc: '此操作会移除 lastResult、lastRunAt、reward 和当前运行会话，但不会删除站点配置。',
      noSiteContacted: '不会访问站点。',
      noFlowStepRuns: '不会执行任何 flow step。',
      homeBackToNotRun: '首页会回到未运行/无最近状态。',
      clearState: '清空状态',
      confirmClearState: '确认清空状态',
      clearAllDataDesc: '此操作会删除站点、设置、日志、历史、当前运行会话与 UI 偏好。建议先导出完整备份。',
      noSiteContactedDataErased: '不会访问任何站点，但本地数据会被清空。',
      confirmClearAllData: '确认清空全部数据',
      restoreStorageDetail: '此操作会用指定存储源覆盖当前站点列表，并同步回 GM 与 localStorage。',
      noSiteRun: '不会运行站点。',
      mayReplaceInMemory: '可能替换当前内存中的站点配置。',
      exportBackupFirst: '建议先导出完整备份。',
      restoreStorage: '恢复存储',
      confirmRestoreStorage: '确认恢复存储',
      repairStorageDesc: '此操作会把当前站点配置写回两个存储位置，用于修复双存储不一致。',
      inMemoryUnchanged: '不会改变当前内存中的站点列表。',
      exportConfigOrBackupFirst: '建议先导出配置或完整备份。',
      confirmRewriteStorage: '确认重写存储',
      clearHistoryDesc: '此操作会删除本地保存的运行历史，但不会删除站点配置，也不会触发任何站点运行。',
      latestStateUntouched: '最近运行状态不会因此被刷新或重算。',
      confirmClearHistory: '确认清空历史',
      resetPrefsDesc: '将恢复控制台模式、日志筛选、外观语言、高级能力开关和悬浮按钮位置。',
      siteConfigsKept: '不会删除站点配置。',
      runHistoryKept: '不会清空运行历史。',
      noSiteRunAtAll: '不会运行任何站点。',
      confirmResetPrefs: '确认重置偏好',
      importFullRestore: '完整恢复备份',
      importOverwriteSites: '覆盖导入站点配置',
      importMergeSites: '合并导入站点配置',
      restoreOverwritesAll: '会覆盖当前站点、设置、历史、日志和 UI 偏好。',
      continueAfterBackup: '建议已导出完整备份后再继续。',
      importNeverRunsSite: '导入/恢复本身不会运行任何站点。',
      overwriteReplacesList: '当前站点列表会被替换，最近运行会话会清空。',
      overwriteKeepsLogs: '历史记录和日志不会因为覆盖导入自动运行或刷新。',
      importItselfNeverRuns: '导入本身不会运行任何站点。',
      mergeUpdatesSameDomain: '同域名站点会更新，新增域名会追加。',
      mergeKeepsOrder: '会尽量保留已有顺序和本地最近运行信息。',
      mergeNeverRunsSite: '合并导入本身不会运行任何站点。',
      confirmImportScope: '请确认导入策略和影响范围。确认前不会写入当前配置。',
      confirmFullRestore: '确认完整恢复',
      confirmOverwriteImport: '确认覆盖导入',
      confirmMergeImport: '确认合并导入',
      countSites: '站点：{n} 个',
      countHistory: '历史：{n} 条',
      countLogs: '日志：{n} 条',
      currentHistoryCount: '当前历史记录：{n} 条',
      aboutToRestoreN: '即将恢复 {n} 个站点。',
      aboutToImportN: '即将导入 {n} 个站点。',
      aboutToMergeN: '即将合并 {n} 个站点。',
      containsRiskyScripts: '包含高危脚本 step：{n} 个。运行时仍受高级能力开关和配置显式声明门控。',
      // v4.5.211: 模板分类标签与全局发现筛选标签
      tplTagUser: '用户模板',
      riskSideEffectPost: '执行型 POST',
      riskSideEffectGet: '执行型 GET',
      chipStatus: '状态',
      chipCapability: '能力',
      chipRisk: '风险',
      chipScope: '范围',
      chipKeyword: '关键词',
      chipFilter: '条件',
      chipDoneOrExists: '已完成/已存在',
      chipScript: '脚本',
      chipSite: '站点',
      chipConfig: '配置',
      chipLog: '日志',
      chipHistory: '历史',
      chipColon: '：',
      // v4.5.209: 以下为 209 接入 t() 时新增
      historyNotFound: '找不到历史记录',
      historySummaryCopied: '已复制历史摘要',
      copyFailedRetry: '复制失败，请重试',
      historyJsonExported: '已导出历史 JSON',
      noLogsToCopy: '暂无日志可复制',
      allLogsCopied: '已复制全部日志',
      copyFailedSelectManually: '复制失败：请手动选择',
      noProblemLogs: '暂无问题日志',
      problemLogsCopied: '已复制问题日志',
      noProblemLogsToExport: '暂无问题日志可导出',
      noLogsToExport: '暂无日志可导出',
      txtExported: '已导出 TXT',
      jsonExported: '已导出 JSON',
      logsCleared: '日志已清空',
      matchedFailureRule: '命中失败规则',
      matchedDoneRule: '命中完成规则',
      reward: '奖励',
      notRunYet: '尚未运行',
      notRunThisRound: '本轮未运行',
      outOfRunScope: '不在本次运行范围',
      invalidRegex: '正则无效',
      resumeFailed: '续跑失败',
      noRunnableSites: '没有可运行站点',
      runInProgress: '正在运行',
      manualVerifyResumeAdjusted: '人工验证续跑阶段：done/already 已按本次执行结果修正为 success',
      skippedManualVerify: '已跳过：需要人工验证',
      stoppedManualVerify: '已停止：人工验证',
      viewFullDescription: '查看完整说明',
      siteListShowAll: '站点列表显示全部',
      siteListShowCurrentPlan: '站点列表显示当前方案',
      zeroStepOpen: '打开页面 / 只读 GET',
      zeroStepReadCurrent: '读取当前页面',
      zeroStepExtract: '提取变量',
      zeroStepMatch: '判断状态',
      zeroStepRequest: 'HTTP 请求',
      zeroStepPageClick: '页面点击',
      zeroStepVerifyAfter: '执行后验证',
      zeroStepReward: '奖励提取',
      groupCommunity: '社区',
      groupPt: 'PT站',
      groupTool: '工具',
      groupCustom: '自定义',
      tplDiscuzPaulsign: 'Discuz / dsu_paulsign 签到',
      tplDiscuzLjdaka: 'Discuz / ljdaka 打卡',
      tplDiscuzZqlj: 'Discuz / zqlj_sign 打卡',
      tplNexusAttendance: 'NexusPHP / attendance 签到',
      tplNexusCaptcha: 'NexusPHP / 人工验证码签到',
      tplGenericTokenPost: '通用 token/formhash POST',
      tplGenericSideEffectGet: '通用执行型 GET',
      tplGenericPageClick: '通用页面点击',
      tplWordpressClick: 'WordPress / 页面点击签到',
      tplPhpwindClick: 'phpwind / 页面点击打卡',
      unknownStep: '未知步骤',
      newSiteDraft: '新站点配置草稿',
      draftSaveReadFailed: '保存失败：未能从本地草稿库读取到该草稿',
      allowPageScriptLabel: '允许页面脚本 step（pageScript / liveEval）',
      allowPageScriptDesc: '仅在你信任目标站点页面和配置来源时开启。',
      allowTrustedScriptLabel: '允许可信脚本 step（trustedScript）',
      allowTrustedScriptDesc: '可信脚本可以访问引擎上下文和高权限能力，风险最高。',
      warnScriptImportLabel: '导入含脚本配置时强提醒',
      warnScriptImportDesc: '仅改变导入提醒行为，不自动运行配置。',
      siteSearchPlaceholder: '搜索站点 / 域名 / ID / 配置关键词',
      search: '搜索',
      reset: '重置',
      collapse: '收起',
      enabledStateLabel: '启用状态',
      enabledOn: '已启用',
      enabledOff: '已禁用',
      capabilityType: '能力类型',
      capNormal: '普通配置',
      capSideEffect: '执行型',
      capPrivileged: '高权限',
      capScriptStep: '脚本 step',
      siteIdNormalize: '站点 ID 归一',
      allNormalized: '已全部规范',
      doNothing: '不执行',
      format: '格式化',
      preview: '预览',
      choseDoNothing: '已选择不执行',
      searchScope: '搜索范围',
      discoverySearchPlaceholder: '搜索站点、域名、配置...',
      allOptions: '全部选项',
      exportCleanConfig: '导出干净配置',
      configHealthCheck: '配置健康检查',
      positionUnchanged: '位置未变化',
      ungrouped: '未分组',
      moveUp: '上移',
      moveDown: '下移',
      confirmSortByGroup: '确认按分组重排',
      alreadyGroupOrder: '当前已是分组顺序',
      sortByGroup: '按分组重排',
      movedToTop: '已移至顶部',
      movedToBottom: '已移至底部',
      confirmAction: '确认操作',
      noPendingImport: '没有待导入配置',
      deleteHistoryEntry: '删除历史记录',
      deleteThisHistoryEntry: '删除这条历史记录',
      clearAllRunHistory: '清空全部运行历史',
      clearAllSiteRunState: '清空所有站点的最近运行状态',
      resetUiPrefsAndAdvanced: '重置 UI 偏好与高级设置',
      clearAllLocalData: '清空全部 SiteFlow 本地数据',
      rewriteDualStorage: '重写双存储',
      rewriteDualStorageDesc: '用当前内存配置重写 GM 与 localStorage',
      nothingToInvert: '当前范围没有可反选的项',
      runPlanSaved: '运行方案已保存',
      consolePageSet: '已将当前页面设为控制台页',
      advancedSaved: '高级能力设置已保存',
      advancedReset: '高级能力已恢复默认',
      allSiteIdsValid: '全部站点 ID 已符合规范',
      formatSiteIds: '格式化站点 ID',
      enterNewDomain: '请填写新域名',
      domainLooksWrong: '域名格式看起来不对',
      domainAlreadyUsed: '已存在使用该域名的站点',
      updatedPrefix: '已更新：',
      domainAlreadyNormalized: '已按域名归一，无需改动',
      siteAddedPrefix: '已新增站点：',
      deleteSite: '删除站点',
      deletedSiteRiskInfo: '被删除站点的风险信息',
      deleteSiteDesc: '删除只是本地配置操作，不访问目标站点。',
      siteDeleted: '已删除站点',
      healthHintOnly: '仅提示',
      healthHintOnlyDesc: '用于核对，不建议直接修改。',
      healthNaming: '命名',
      healthMatchFallback: 'match 兜底',
      healthAutoSuggest: '可自动建议',
      healthAutoSuggestDesc: '工作台可生成确定性建议，仍需预览确认后写入。',
      healthStructure: '结构',
      healthManualFix: '需人工处理',
      healthStructureDesc: '结构问题需要人工确认完整配置。',
      healthManualConfirm: '需人工确认',
      healthNoGuessDesc: '脚本不能安全猜测站点真实流程，需要人工核对。',
      healthUseWorkbenchDesc: '建议进入工作台人工编辑并预览差异。',
      openWorkbench: '进入工作台处理',
      unknownSite: '未知站点',
      healthModeAutoDesc: '结构确定，可由工作台生成建议，仍需确认。',
      healthModeManualDesc: '需要理解站点流程，不可安全自动猜。',
      buildRepairWorkbench: '生成修复工作台',
      previewSelectedRepairs: '预览选中修复',
      backToHealthCheck: '返回健康检查',
      repairWorkbenchTitle: '配置健康修复工作台',
      applySelectedRepairs: '应用选中修复',
      backToEditing: '返回编辑',
      repairPreviewFailed: '修复预览失败',
      noRepairSelected: '没有选中修复项',
      repairPreviewTitle: '配置健康修复预览',
      noRepairPreviewToApply: '没有可应用的修复预览',
      selectedConfigUnchanged: '选中配置没有变化',
      exportedCleanCurrent: '已导出干净当前配置：不含 lastResult/raw/history/logs 等运行现场',
      exportedConfigPack: '已导出配置包，已清理运行详情',
      exportedFullBackup: '已导出完整备份，包含本机运行详情',
      exportedRunData: '已导出运行数据，可能包含 raw 详情',
      fileTypeFullBackup: 'SiteFlow Engine 完整备份',
      fileTypeConfigPack: 'SiteFlow Engine 配置包',
      importMerge: '合并导入',
      importOverwrite: '覆盖导入',
      importRestore: '完整恢复',
      importFailedValidation: '导入失败：配置校验未通过',
      importPreview: '导入预览',
      importFailed: '导入失败',
      notAFullBackup: '当前文件不是完整备份',
      fullBackupRestored: '完整备份已恢复',
      suffixSaved: '，已保存',
      suffixRefreshLater: '，请稍后再刷新',
      siteRunStateCleared: '站点运行状态已清空',
      uiPrefsReset: 'UI 偏好已重置',
      allDataCleared: '全部数据已清空',
      globallyOn: '全局已开启',
      globallyOff: '全局关闭',
      pageScriptStillNeedsDecl: '还需要站点/flow/step 显式声明 allowPageScript 或 scriptRiskAccepted，才允许执行。',
      trustedScriptStillNeedsDecl: '还需要站点/flow/step 显式声明 allowTrustedScript 或 scriptRiskAccepted，才允许执行。',
      privilegedDesc: '使用 GM_xmlhttpRequest 后台请求；运行仍只会发生在明确点名的站点命令中。',
      mayWrite: '可能执行',
      mayWriteDesc: '普通 POST 可能触发站点写操作，需依赖站点 sideEffect 标记和运行前提示。',
      plainRequest: '普通请求',
      plainRequestDesc: '普通 GET/open/request 能力可用；若路径本身执行操作，应由配置标记为执行型。',
      crossPage: '跨页面',
      crossPageDesc: '需要离开控制台并续跑；完成后按控制台返回目标恢复。',
      available: '可用',
      availableDesc: '只读解析或本地判断能力，不单独扩大执行权限。',
      siteDetail: '站点详情',
      capRiskPermission: '能力、风险与权限',
      nameField: '名称',
      siteDisplayName: '站点显示名',
      domainField: '域名',
      domainPlaceholder: '例如 example.com',
      update: '更新',
      addNew: '新增',
      viewRunDetail: '查看运行详情',
      copyJson: '复制 JSON',
      exportConfigBtn: '导出配置',
      siteConfigJsonCopied: '已复制站点配置 JSON，已清理运行详情',
      siteConfigExported: '已导出站点配置，已清理运行详情',
      runRiskPermission: '运行风险与权限',
      runRiskCardDesc: '此卡片只说明当前站点的运行风险；查看运行详情不会运行站点，也不会改变任何站点状态。',
      siteRunDetail: '站点运行详情',
      copySteps: '复制步骤',
      stepsRegionHint: '步骤内容，长按可只选中本区域内容',
      copyRawFullDetail: '复制原始完整详情',
      fullDetailRegionHint: '紧凑显示的完整详情内容，长按可只选中本区域内容',
      runThisSiteNow: '立即运行本站',
      nothingToCopy: '没有可复制的内容',
      copyFailedLongPress: '复制失败，请长按手动选择',
      runResult: '运行结果',
      regionSelected: '已选中当前区域',
      siteSkippedManually: '{name} 被手动跳过',
      skippedSite: '已跳过 {name}',
      pageScriptFailed: 'pageScript 执行失败：{err}',
      jumpToStep: '跳转到步骤：{id}',
      draftSaved: '已保存到本地草稿库：{name}',
      nSearchable: '{n} 项可搜',
      nLogs: '{n} 条日志',
      nPending: '{n} 个待处理',
      noValidSitesIn: '{label} 中没有有效站点配置',
      moveBesideTitle: '{name} — 移至某站点旁',
      reorderedByGroup: '已按分组重排：{groups}',
      sortMenuTitle: '{name} — 排序',
      moveToTitle: '{name} — 移至',
      movedToPosition: '已移至第 {pos} 位',
      logModeIs: '日志模式：{mode}',
      typePhraseFirst: '请先输入「{phrase}」再确认',
      restoreStorageFrom: '从 {label} 恢复存储',
      restoreStorageDesc: '以 {label} 中的站点配置为准',
      formattedNSiteIds: '已格式化 {n} 个站点 ID',
      deleteNamedSite: '删除 {name}',
      siteN: '站点 {n}',
      importedOverwriteN: '已覆盖导入 {n} 个站点',
      importedMergeN: '已合并导入 {n} 个站点',
      copiedPart: '已复制{part}',
      invertedToNone: '已反选：全部 → 全不选（0 / {n} 个站点）',
      moveToTop: '移至顶部',
      moveToEllipsis: '移至…',
      moveBeside: '移至某站点旁…',
      moveToBottom: '移至底部',
      appName: 'SiteFlow Engine',
      headerHomeShortcut: '返回首页',
      back: '返回',
      stop: '停止运行',
      settings: '管理中心',
      close: '关闭',
      runDefaultPlan: '执行默认运行方案',
      openApp: '打开 SiteFlow Engine',
      managementCenter: '管理中心',
      runPlans: '运行方案',
      siteManagement: '站点管理',
      globalDiscovery: '全局发现',
      logsAndHistory: '日志与历史',
      dataManagement: '数据管理',
      appearanceLanguage: '外观与语言',
      advancedCapabilities: '高级能力',
      running: '运行中',
      current: '当前',
      waiting: '等待',
      preparing: '准备中',
      sites: '站点',
      enabled: '启用',
      completed: '已签到',
      highRisk: '高风险',
      needsVerify: '需验证',
      siteList: '站点列表',
      noSitesImportHint: '尚未导入站点。请进入 ⚙ 管理中心 → 数据管理 → 导入配置。',
      viewSiteRunDetail: '查看站点运行详情',
      viewSiteConfigDetail: '查看站点配置详情',
      theme: '主题',
      language: '语言',
      darkTheme: '深色主题',
      lightTheme: '浅色主题',
      followSystem: '跟随系统',
      simplifiedChinese: '简体中文',
      english: 'English',
      followBrowser: '跟随浏览器',
      saveSettings: '保存设置',
      resetDefaults: '恢复默认',
      defaultRunScope: '默认运行范围',
      allEnabledSites: '全部',
      selectedGroups: '分组',
      selectedSites: '站点',
      invertSelection: '反选',
      noGroups: '暂无分组',
      noSites: '暂无站点',
      runIntervalMs: '运行间隔，毫秒',
      manualVerifyBehavior: '遇到人工验证',
      markVerifyContinue: '标记需验证并继续后续站点',
      pauseAndWait: '暂停等待手动处理',
      saveRunPlan: '保存设置',
      toastPlanDefaultsRestored: '运行方案已恢复默认',
      selectGroupsEmpty: '未选择',
      selectSitesEmpty: '未选择',
      sort: '排序',
      noManagedSitesHint: '暂无站点。请从数据管理导入配置。',
      currentLogs: '当前日志',
      problemLogs: '问题日志',
      historyRecords: '历史记录',
      logSettings: '日志设置',
      entries: '条',
      copyAll: '复制全部',
      copyProblems: '复制问题',
      exportTxt: '导出 TXT',
      exportJson: '导出 JSON',
      clearLogs: '清空日志',
      noProblem: '暂无问题',
      foundProblems: '发现问题',
      viewAllLogs: '看全部日志',
      filter: '筛选',
      group: '分组',
      site: '站点',
      status: '状态',
      count: '数量',
      all: '全部',
      recentN: '最近 {n}',
      applyFilter: '应用筛选',
      resetFilter: '重置筛选',
      exportFilteredJson: '导出筛选 JSON',
      clearHistory: '清空历史',
      chooseOption: '选择',
      closeSheet: '关闭选择面板',
      noOptions: '暂无可选项',
      timeUnknown: '未知时间',
      duration: '耗时',
      viewResult: '查看结果',
      copySummary: '复制摘要',
      delete: '删除',
      noHistoryMatched: '暂无符合筛选条件的历史记录。',
      loggerMode: '日志模式',
      logModeNormal: '普通',
      logModeDetail: '详细',
      logModeDebug: '调试',
      logModeNormalHint: '默认模式，适合日常使用；隐藏 debug-only 记录。',
      logModeDetailHint: '保留请求、步骤、跳转和运行链路，适合排查站点流程。',
      logModeDebugHint: '允许写入 debug 级别日志。建议只在排查期间开启。',
      dataCurrent: '当前数据',
      groups: '分组',
      templates: '模板',
      history: '历史记录',
      logs: '当前日志',
      appearanceShort: '外观',
      languageShort: '语言',
      schemaTag: `schema v${SCHEMA_VERSION}`,
      estimatedSize: '估算数据体积',
      configManagement: '配置管理',
      migrationShare: '迁移 / 分享',
      importConfig: '导入配置',
      exportConfig: '导出配置',
      validateCurrentConfig: '校验当前配置',
      exportRunData: '导出运行数据',
      backupRestore: '备份与恢复',
      fullBackup: '个人完整备份',
      exportBackup: '导出完整备份',
      importBackup: '从备份恢复',
      storageDiagnostics: '存储诊断',
      storageRecheck: '重新对账',
      storageRewriteCurrent: '用当前配置重写双存储',
      storageGmToLocal: 'GM → localStorage',
      storageLocalToGm: 'localStorage → GM',
      dataCleanup: '数据清理',
      dangerOps: '危险操作',
      clearCurrentLogs: '清空当前日志',
      clearRunHistory: '清空运行历史',
      clearSiteRunState: '清空站点运行状态',
      resetUiPrefs: '重置 UI 偏好',
      clearAllData: '清空全部数据',
      toastAppearanceSaved: '外观与语言设置已保存',
      toastAppearanceReset: '外观与语言已恢复默认',
      toastFilterApplied: '筛选已应用',
      toastFilterReset: '筛选已重置',
      toastNoHistoryExport: '暂无历史可导出',
      toastHistoryExported: '已导出筛选历史',
      toastHistoryNotFound: '找不到历史记录',
      toastHistoryDeleted: '历史记录已删除',
      toastHistoryCleared: '历史记录已清空',
      status_idle: '空闲',
      status_running: '运行中',
      status_waiting: '等待中',
      status_done: '已完成',
      status_success: '成功',
      status_already: '已完成',
      status_failed: '失败',
      status_login_required: '需登录',
      status_manual_verify: '需验证',
      status_verify_waiting: '等待验证',
      status_navigating: '跳转中',
      status_skipped: '已跳过',
      status_stopped: '已停止',
      status_not_run: '未运行',
      status_disabled: '已禁用',
      status_unknown: '未知'
    },
    'en-US': {
      // v4.5.277: 标签页读取
      trNoOpenInTab: 'Cannot open a new tab here (GM_openInTab is not granted)',
      trOpening: 'Opening in a new tab: {url}',
      trTimeout: 'The new tab did not return page content within {sec}s: {url}',
      trRead: 'Read from a new tab: {url}',
      trStopped: 'Tab read stopped',
      taNoOpenInTab: 'Cannot open a real-action tab here (GM_openInTab is not granted)',
      taOpening: 'Running a page action in a real tab: {url}',
      taWaiting: 'Waiting for the real page to pass verification and expose the target form: {url}',
      taDone: 'Real-tab page action completed: {url}',
      taTimeout: 'The real tab did not complete the page action within {sec}s: {url}',
      taStopped: 'Real-tab page action stopped',
      taActionFailed: 'Real-tab page action failed',
      taFailOrigin: 'The real-action tab left the configured target origin',
      taFailExpired: 'The real-tab page action expired',
      taInvalidFormSelector: 'Invalid real-tab formSelector',
      taInvalidSubmitSelector: 'Invalid real-tab submitSelector',
      taMissingField: 'Missing real form field: {name}',
      taRadioValueMissing: 'No matching option for real form field {name}',
      taFieldSetFailed: 'Cannot set real form field: {name}',
      taFormSubmitFailed: 'The real form cannot be submitted',
      vsTabActionNoFormSelector: 'tabAction should declare formSelector',
      // v4.5.276: 站点管理与批量操作
      smSiteRemoved: '{name} has been removed from the site list.',
      smInverted: 'Selection inverted: {n} / {total} selected',
      smDefaultPlan: 'Current default plan: {plan}',
      smCountItems: '{n} items',
      smOnlyFirstN: 'Showing only the first {n}.',
      smBatchFormatIds: 'Batch-formatted site IDs: {n} sites',
      // v4.5.275: 健康检查与修复工作台
      chLocation: 'Location',
      chNoIssueForSite: 'No health-check issues found for this site.',
      rwModalMissing: 'The repair workbench dialog was not found.',
      rwNotObject: 'The site config must be a JSON object',
      rwNoDomain: 'Missing domain',
      rwJsonFailed: 'JSON validation failed',
      // v4.5.274: 存储诊断
      sdManualRecon: 'Manual storage reconciliation',
      sdRewritten: 'Current config rewritten to both stores',
      sdRestoredFrom: 'Storage restored from {label}',
      // v4.5.269: 人工验证回查
      mvResumeOk: 'Re-check after manual verification succeeded',
      // v4.5.268: 导入文件校验
      impNotObject: 'The import file is not a JSON object.',
      impUnsupported: 'Unsupported import file. Supported: siteflow.configs, siteflow.backup.',
      // v4.5.267: 站点运行与手动跳过
      rsNoSteps: 'The site has no flow.steps',
      rsResumeFrom: 'Resuming from step {i}/{n}',
      rsSkippedManually: 'This site was skipped manually',
      rsGotoNotFound: 'goto step not found: {id}',
      // v4.5.266: click 未找到目标与候选数
      clkTailCandidates: '; {n} candidates, see full details',
      clkNotFoundSkip: 'Click target {name} not found, skipped{tail}',
      clkNotFoundSkipAnon: 'Click target not found, skipped{tail}',
      clkNotFoundFail: 'Click target not found: {name}{tail}',
      clkNotFoundFailAnon: 'Click target not found{tail}',
      // v4.5.265: click 自足消息
      clkNoDoc: 'No clickable page context',
      clkDryRun: 'dryRun skipped the click: {target}',
      clkSaveReturnUrl: 'Saved page-click resume return URL: {url}',
      clkDone: 'Clicked',
      clkBgSkipped: 'Clicks on a background page cannot be simulated, so this step was skipped',
      clkBgFailed: 'A click target on a background page cannot be simulated. Use request/submit, or test on the target page.',
      // v4.5.264: 真实页面提交与点击
      lsWrongPage: 'The current page is not {domain}, so real page submission cannot run. Open the target page first, then run this site.',
      lsNoTarget: 'Real page submit target not found: {target}',
      lsDryRun: 'dryRun skipped the real page submission',
      lsNoForm: 'The real page target is not inside a form, so popup captcha fields cannot be collected.',
      pcWrongPage: 'The current page is not {domain}, so a real page click cannot run. Open the target page first, then run this site.',
      // v4.5.263: navigate 步骤
      navAlreadyWait: 'Already on the target page; waiting {ms}ms for rendering before reading',
      navAlreadyOn: 'Already on the target page: {url}',
      navSaveResume: 'Saved resume task: {name}',
      navReturnUrl: 'Return URL: {url}',
      navSaveReturnUrl: 'Saved cross-page resume return URL: {url}',
      navJumping: 'Navigating to {url}; the run will resume automatically after the page loads',
      // v4.5.262: 高危脚本步骤
      hrMissingCode: '{kind} is missing {fields}',
      hrStepNative: 'Native {kind} high-risk step',
      hrSite: 'Site: {name} / {domain}',
      hrCodeLen: 'Code length: {n}',
      hrCodeHash: 'codeHash: {hash}',
      hrLog: 'High-risk script {kind} {id} · codeHash {hash}',
      // v4.5.261: 显示层零碎
      dtNoResult: 'No results',
      dtNoCapability: 'No declared capabilities',
      dtProgress: 'Progress',
      dtSkipThisSite: 'Tap to skip this site',
      dtScriptGate: 'Script permission gate',
      dtSideEffectDefault: 'This site includes requests that actually trigger site actions; a test run may also have real effects.',
      // v4.5.260: 返回与续跑的日志
      rtBackContinue: 'Back on the execution page, continuing the batch run',
      rtBackShowResult: 'Back on the execution page, showing the run results',
      rtReturnConsole: 'Returning to console / execution page: {url}',
      rtSyncResults: 'Synced {n} run results on the return page',
      // v4.5.257: probe 合成消息的分段标签
      pbHits: 'Hits',
      pbNoHit: 'No hits',
      pbLinks: 'Links',
      pbForms: 'Forms',
      pbContexts: 'Snippets',
      // v4.5.256: 高权限请求处理器
      actPrivGetLabel: 'Privileged background GET',
      actPrivPostLabel: 'Privileged background POST',
      // v4.5.255: ActionRuntime 小处理器的步骤结果
      actMissingAction: 'Missing action',
      actUnknownAction: 'Unknown action: {action}',
      actOpened: 'Opened {url}',
      actDryRunRequest: 'dryRun skipped request: {method} {url}',
      actMissingVarName: 'Missing variable name',
      actVarSet: 'Set variable {name}: {value}',
      actRuleMatched: 'Rule matched: {status}',
      actNoMatchOptional: 'No match (optional step)',
      actNoMatch: 'No match',
      actBranchMatched: 'Branch matched',
      actNoBranch: 'No branch matched',
      // v4.5.254: extract 步骤结果消息
      exReward: 'Extracted reward {reward}',
      exSecret: 'Extracted {name} (value hidden, length {len})',
      exValue: 'Extracted {name}: {value}',
      exFailed: 'Extraction failed',
      exNoData: 'Target data not found',
      // v4.5.253: 配置原则、配置说明、脚本结果、运行报告
      noteScriptSteps: 'Contains script steps: pageScript {page}, trustedScript {trusted}. Enable the matching permission under Management → Advanced capabilities.',
      noteNone: 'No extra notes.',
      tsDone: 'trusted-script finished',
      tsReturned: 'trusted-script returned: {value}',
      reportTitle: 'SiteFlow Engine — site run report',
      // v4.5.252: 六个零碎函数
      idNormSubtitle: 'The IDs of {n} sites will be normalized to the domain’s main label, falling back to the full domain on collision.',
      idNormConfirm: 'Normalize',
      logSiteUpdated: 'Site updated: {from} → {to}{idPart}',
      logSiteCloned: 'Site cloned by domain: {from} → {to} ({id})',
      svConfigVer: 'Config {v}',
      svEngineMin: 'Min engine {v}',
      svNoVersion: 'No version declared',
      permNoHighRisk: 'No high-risk capability declared',
      smCurrentPos: 'Current position',
      capScript: 'Script',
      capPlain: 'Plain',
      idNormKeepRest: 'The rest of each site config is unchanged.',
      idNormMigrateRefs: 'References in history and run records are migrated too.',
      logSiteIdPart: ' · ID {from} → {to} ({n} history references migrated)',
      permNoHighRiskDesc: 'No privileged / pageScript / trustedScript high-risk step was inferred from the config.',
      permLowRisk: 'Low risk',
      smPosOf: '{pos} of {total}',
      // v4.5.251: 修复应用、排序弹窗、请求错误、脚本拦截
      chRepairApplied: 'Config health repair applied to {n} sites',
      chRepairToast: 'Applied fixes to {n} sites{restore}',
      smAnchorHint: 'Pick a reference site to move “{name}” before or after it. Numbers are global positions.',
      smJumpHint: 'Currently {pos} of {total}. Enter a target position 1 – {total}; the site moves there.',
      smConfirmMove: 'Move',
      errGmUnavailable: 'GM_xmlhttpRequest is unavailable',
      errRequestFailed: 'Request failed',
      errRequestTimeout: 'Request timed out',
      sabPageScript: 'Page script (pageScript)',
      sabBlocked: '{label} was blocked. Enable the matching script step under “Management → Advanced capabilities”, and make sure the config declares allowScriptActions / scriptRiskAccepted explicitly.',
      chRestoreSaved: '; a restore point was saved',
      sabTrustedScript: 'Trusted script (trustedScript)',
      // v4.5.250: 首页概览、筛选条、问题定位、规则摘要
      homeNoPlanMatch: 'No enabled site matches the current run plan. Tap “All” to see every site.',
      homeStatusOverview: 'Status overview',
      smFilters: 'Filters',
      smClear: 'Clear',
      locSite: 'Site',
      locStep: 'Step',
      locName: 'Name',
      locField: 'Field',
      ruleText: 'Text',
      ruleRegex: 'Regex',
      rulePath: 'Path',
      ruleFallback: 'Rule',
      // v4.5.249: 启动与存储对账日志
      menuSetConsole: 'Set as the SiteFlow console',
      menuOpenConsole: 'Open the SiteFlow console',
      logRunStateRestored: 'Run state restored: latest run {id}, {n} results, state kept as-is',
      logStorageReconPrefix: 'Storage reconciliation',
      storageDiffer: 'Contents differ',
      logStorageRecon: '{prefix}: using {source}; GM {gmCount} sites hash {gmHash}; localStorage {localCount} sites hash {localHash}; {same}',
      // v4.5.248: 站点管理、历史删除、复制标签、排序提示
      smAdjustOrder: 'Reorder',
      dhResultCount: 'Results',
      smNoFilterMatch: 'No site matches the filter.',
      dhTag: 'History entry',
      dhSubtitle: 'This only deletes the local history entry; site configs and latest run states are unchanged.',
      dhConfirm: 'Confirm deletion',
      rcFullDetail: 'Full detail',
      rcPatchTrace: 'Patch trace',
      rcRunReport: 'Run report',
      smMovedTo: 'Moved {place} “{anchor}” — position {pos}',
      smSiteCount: '{n} sites',
      smShownOf: 'Showing {m} of {n} sites',
      smBefore: 'before',
      smAfter: 'after',
      // v4.5.247: 配置校验报告与站点菜单
      vrTitle: 'Config validation',
      vrFailed: 'Failed',
      smViewDetail: 'View detail',
      smExportConfig: 'Export config',
      smCopyJson: 'Copy JSON',
      // v4.5.246: 导入文件的警告与预检日志
      impNotFullBackup: 'You chose “Restore from backup”, but this file is not a full backup. You can still merge or overwrite it as a config package.',
      impScriptSteps: 'This config has {n} script steps: pageScript {page}, trustedScript {trusted}.',
      impSideEffectSites: 'This config has {n} side-effect sites; a test run may trigger them for real.',
      impVersionIssues: '{n} sites require a newer engine than the current version.',
      impPreflightLog: 'Import preflight: {sites} sites, {side} side-effect',
      // v4.5.245: 全局发现界面
      gdRemoveFilter: 'Remove filter',
      gdTop30Only: 'Showing the first 30 only — try a more specific keyword.',
      gdScopeAll: 'All scopes',
      gdScopeSite: 'Sites',
      gdScopeLog: 'Logs',
      gdScopeHistory: 'History',
      gdResults: 'Results · {n}',
      gdNoResults: 'No matches. Try a site name, domain, action, path, capability or log keyword.',
      // v4.5.243: 有效规则预览
      erpRawRules: '{n} raw flow rules',
      erpRawPatterns: '{n} raw flow patterns',
      erpTitle: 'Effective rules preview',
      erpMatchChain: 'Status rule chain',
      erpExtractChain: 'Reward extraction rule chain',
      erpNoMatchRules: 'No match rules.',
      erpNoExtractRules: 'No extract rules.',
      // v4.5.242: 站点配置详情
      scdNoSteps: 'No steps',
      scdSiteId: 'Site ID',
      scdConfigSummary: 'Config summary',
      scdActions: 'Actions',
      scdLastRun: 'Last run',
      scdNotesAndRisk: 'Notes and risk',
      scdNameAndDomain: 'Name and domain',
      scdActionsCard: 'Actions',
      scdThisSite: 'This site',
      scdConfigJson: 'Config JSON (no run data)',
      // v4.5.241: 修复预览
      repairMatchFallback: 'flow.steps[{index}] match default fallback moved into the last rule',
      rpSummaryTag: 'Summary',
      rpNoChange: 'No config change.',
      rpWillUpdate: 'Will update',
      rpTitle: 'Repair preview',
      rpWillApply: 'Will apply',
      rpDiffDetail: 'Diff detail',
      rpNothingSelected: 'No repair item selected.',
      rpUnchanged: 'Unchanged',
      rpChangeCount: '{n} changes',
      rpWillApplyNote: 'Only sites with changes are written.',
      rpUnchangedNote: 'Selected sites whose config is identical are skipped.',
      rpSummaryOnly: 'Summary of changes only',
      // v4.5.240: 人工验证面板
      mvCurrentPageHint: 'Complete the captcha or human check in the popup on this page, then tap “Done”.',
      mvOnPage: 'Verify on this page',
      mvDone: 'Done',
      mvSkipSite: 'Skip this site',
      mvStopAll: 'Stop all',
      mvTitle: 'Manual verification',
      mvNeedVerify: 'Verification needed',
      mvBtnVerify: 'Verify',
      mvBtnPass: 'Pass',
      mvFallbackHint: 'Complete the verification by hand, then tap Pass.',
      mvStep1: 'Tap “{btn}” to open the verification page',
      mvStep2: 'Complete the captcha or human check on that page, then come back here',
      mvStep3: 'Tap “{btn}” to continue with the remaining sites',
      // v4.5.239: 存储诊断
      sdInUse: 'Currently used',
      sdReason: 'Reason',
      sdStatus: 'Status',
      sdStorage: 'storage',
      sdSiteCount: 'Sites',
      sdConfigHash: 'Config hash',
      sdLastWrite: 'Last write',
      sdRepairActions: 'Repair actions',
      sdRepairNote: 'Normally a re-check is enough. Use a restore button only if one side is clearly the correct config.',
      sdValid: 'Valid',
      sdInvalid: 'Invalid / missing',
      sdUseWithCare: 'Use with care',
      // v4.5.238: 导入预检
      pfNoDeclaration: 'Not declared / not inferred',
      pfVersionMayLack: 'Engine version may be too old',
      pfCurrentEngine: 'Current engine',
      pfRequires: '{site} requires {ver}',
      pfVersionCheck: 'Engine version check',
      pfNoHigherReq: '. No site requires a newer engine than this.',
      pfTitle: 'Import preflight',
      pfRiskLevel: 'Risk levels',
      pfSideEffectSites: 'Side-effect sites',
      pfHighCapSites: 'Privileged-capability sites',
      pfReadOnlyNote: 'The preflight only reads the config: no site is run and no home-page run state changes.',
      pfCapNeeds: 'Capability requirements',
      pfHighCap: 'Privileged capabilities',
      pfAvailable: 'Available',
      // v4.5.234: 高级能力页
      advScriptStepPerm: 'Script step permissions',
      advPermActions: 'Permission settings',
      advSaveResetNote: 'Saving or resetting only updates local permission settings; no site is run.',
      advHighRisk: 'High risk',
      advLocalOnly: 'Local setting',
      // v4.5.233: 配置健康修复工作台
      rwNoAutoSuggestion: 'No deterministic suggestion was generated; edit by hand and preview.',
      rwApplyThisSite: 'Apply the fix for this site',
      rwAutoSuggestion: 'Auto suggestion',
      rwManualGuidance: 'Manual handling guidance',
      rwEditAreaNote: 'Manual edit area. You can change name, risk fields, notes, vars, flow and so on; the JSON is validated when you preview. Only the first site is expanded by default; expand the others as needed to avoid a long list.',
      rwTitle: 'Config health repair workbench',
      rwWriteBoundary: 'Write boundary',
      rwWriteBoundaryNote: 'A restore point of the current site configs is created before applying. lastResult / raw / lastRunAt / reward in the current list are run state: they are not health issues and the workbench never deletes them. Unchecked sites are not written.',
      rwNoItems: 'Nothing to fix',
      rwAuto: 'Auto',
      rwManual: 'Manual',
      rwHint: 'Hint',
      rwManualConfirm: 'Manual confirmation',
      rwCardSitesDesc: 'Sites brought into the workbench',
      rwCardAutoDesc: 'A diff can be generated directly, but still needs your confirmation',
      rwCardManualDesc: 'Requires judging the site flow by hand',
      rwCardHintDesc: 'For cross-checking',
      rwSemiAuto: 'Semi-automatic',
      rwRollbackable: 'Rollbackable',
      rwNoItemsNote: 'The current health check found no site that needs the workbench.',
      // v4.5.232: 配置健康检查界面
      healthFilterAllDesc: 'The full issue list can be expanded below by handling, site or category.',
      healthFilterAutoDesc: 'The workbench can generate a deterministic suggestion; it is written only after you confirm.',
      healthFilterManualDesc: 'Requires judging the site flow by hand; it cannot be guessed safely.',
      configHealthTitle: 'Config health check',
      healthAuditSubtitle: 'A read-only check of the current site configs: no site is contacted, run or auto-fixed. lastResult / raw / lastRunAt / reward in the current list are run state, allowed, and not treated as config pollution.',
      healthPrinciples: 'Checking principles',
      healthPrinciplesText: 'Already done before the run => done; verified on the stable page after the action => success; the reward comes from a stable page; the action entry only performs the action or opens manual verification; name holds the site name only; run-state fields are checked only for importable / exported configs and are not repaired here. Issues are split into auto-suggestable / needs manual confirmation / advisory, and the config is never changed silently.',
      groupByHandling: 'Filter by handling',
      groupBySite: 'Group by site',
      groupByCategory: 'Group by category',
      noHealthIssues: 'No config health issues found.',
      levelError: 'Error',
      levelWarning: 'Warning',
      levelInfo: 'Info',
      healthNoBlocker: 'No blockers',
      healthHasBlocker: 'Has blockers',
      labelProblems: 'Issues',
      readOnlyTag: 'Read-only',
      passed: 'Passed',
      // v4.5.231: 风险等级与风险权限卡
      riskL4: 'Trusted script',
      riskL3: 'Page script',
      riskL2: 'Privileged request',
      riskL1: 'Side-effect request',
      riskL0: 'Read-only / plain',
      riskDescL4: 'Trusted script, high-risk capabilities',
      riskDescL3: 'Page script, runs in the page context',
      riskDescL2: 'Privileged request, uses GM_xmlhttpRequest',
      riskDescL1: 'Side-effect request, may trigger a site action',
      riskDescL0: 'Read-only or plain config',
      riskPermTitle: 'Risk and permissions',
      riskPermNote: 'This card only shows the config declarations, risk level and permission gates. Viewing or importing never runs the site and never changes its run state.',
      notMarkedSideEffect: 'not marked as side-effect',
      // v4.5.230: 健康检查建议正文
      guidancePrefix: 'Suggestion',
      gdNaming: 'Keep only the site name in name; check-in route, quick pick and mobile-page detection belong in template / notes / sideEffectLabel.',
      gdMatchFallback: 'Turn match\'s defaultStatus/defaultMessage/goto into an unconditional last rule; the workbench can generate that for you.',
      gdStableVerify: 'After a side-effect GET/POST/pageClick, add a stable-page open/privileged-get re-check and let the stable-page rules decide success. Do not treat the action response as the final result.',
      gdRewardSource: 'Make sure reward is extracted from the home, entry, user or verification page. If it currently comes from a POST/AJAX/action response, move it after the stable-page re-check.',
      gdStatusSemantics: 'Use done/already when it was already finished before the run; use success only after this run is verified on the stable page.',
      gdRiskFlag: 'A side-effect config should state sideEffect, sideEffectType, sideEffectLabel and riskLevel. Do not mix GET/POST/pageClick.',
      gdCapAddGet: 'Add privilegedGet to requiresCapabilities, and check whether privileged background reads are really needed.',
      gdCapAddPost: 'Add privilegedPost to requiresCapabilities, and confirm this step is a side-effect POST.',
      gdCapByType: 'Fill in normalGet / normalPost / privilegedGet / privilegedPost / pageClick / manualVerify / extractText according to the step type.',
      gdStructure: 'Fill in the basic site fields and flow.steps. Structural errors should not be auto-fixed.',
      gdWorkbench: 'Open the repair workbench, edit the JSON by hand, preview the diff, then apply.',
      snStableVerify: 'After the action step add open_home_verify / verify_entry / verify_user_home, then let the stable-page match rules goto extract_reward_success or finish success.',
      snRewardSource: 'Put the reward extract after open_home_verify / verify_entry / verify_user_home, or goto the reward step from a done/success stable-page rule.',
      // v4.5.228: 健康检查分类的显示名
      catStableVerify: 'Stable-page verification',
      catRewardSource: 'Reward source',
      catStatusSemantics: 'Status semantics',
      catRiskFlag: 'Risk flag',
      catCapability: 'Capability declaration',
      // v4.5.227: 配置健康检查的诊断文案
      chSiteNotObject: 'Site is not an object.',
      chNameOnlySite: 'name should hold the site name only; check-in method, quick pick, mobile-page detection, -hp and the like belong in template / notes / sideEffect.',
      chNoSteps: 'flow.steps is missing, so the flow cannot be checked.',
      chNoSiteSideEffect: 'Contains side-effect steps, but site-level sideEffect/testRunHasSideEffect is not set.',
      chNoSideEffectLabel: 'A side-effect config should declare sideEffectType/sideEffectLabel so the test-run risk is visible.',
      chNoRiskLevel: 'A side-effect config should state riskLevel explicitly.',
      chMatchNoDefaults: 'match ignores step.defaultStatus/defaultMessage/defaultFinish/goto. Use an unconditional last rule in rules, or switch to branch.',
      chStepNoSideEffect: 'This side-effect step has no sideEffect flag, so the test-run risk is unclear.',
      chCapMissGet: 'Uses privileged-get but requiresCapabilities lacks privilegedGet.',
      chCapMissPost: 'Uses privileged-post but requiresCapabilities lacks privilegedPost.',
      chCapCheckNormal: 'Check that requiresCapabilities covers normalGet/normalPost for request steps.',
      chSuccessMeaning: 'success should mean the stable page verified after this run; use done for a pre-check.',
      chFinalSuccess: 'Use success for completion after an action; done/already only mean it was already done and skipped.',
      chRewardStable: 'Extract the reward from a stable page; this reward step seems to read the action response, or is not tied to a pre-check / re-check page.',
      chNoVerifyAfter: 'No stable-page re-check or verification step found after the side-effect step.',
      // v4.5.226: validateRule 与 validateSiteflowConfig 的诊断信息
      vrNotObject: 'Rule is not an object; it may have no effect.',
      vcNotObject: 'Config is not a JSON object.',
      vcTypeMust: 'type must be siteflow.configs.',
      vcSitesArray: 'sites must be an array.',
      vrTerminalGoto: 'A terminal status never runs goto: the runner ends the flow before handling the jump, so this goto never takes effect.',
      vrUnknownVerifyPolicy: 'Unknown manual-verification policy: {action}',
      vcSchemaHint: 'Consider using schemaVersion: {v}.',
      vcDupSiteId: 'Duplicate site id: {id}',
      vcDupDomain: 'Duplicate site domain: {domain}',
      // v4.5.225: validateSite 的诊断信息
      vsNotObject: 'Site config is not an object.',
      vsPatchesGone: 'The patches field is no longer supported: the engine has no dynamic patch layer, so the config must be fully expressed in flow.steps. Remove the field before importing.',
      vsDomainEmpty: 'domain must not be empty.',
      vsDomainBare: 'domain should be the bare host, without https:// or a path. It is normalized on import.',
      vsNameEmpty: 'name is empty; the domain or a default name will be used after import.',
      vsNameOnlySite: 'name should hold the site name only; check-in method, quick pick, mobile-page detection, -hp and the like belong in template / notes / sideEffect.',
      vsStepsNotArray: 'flow.steps must be an array.',
      vsStepsEmpty: 'flow.steps must not be empty.',
      vsStepNotObject: 'step must be an object.',
      vsStepIdEmpty: 'step.id must not be empty.',
      vsActionEmpty: 'action must not be empty.',
      vsMatchNoDefaults: 'A match action ignores step.defaultStatus/defaultMessage/defaultFinish/goto. Use an unconditional last rule in rules, or switch to branch.',
      vsMatchNoRules: 'This match action has no rules, so it usually changes nothing.',
      vsBranchNoCases: 'This branch action has no cases.',
      vsBranchCaseNotObject: 'A branch case is not an object.',
      vsBranchTopGoto: 'branch ignores a top-level goto/next and drops it silently. Use defaultGoto instead.',
      vsDefaultTerminal: 'The default status is terminal, so defaultGoto never runs.',
      vsExtractNoPatterns: 'This extract action has no patterns.',
      vsClickNoTarget: 'This click action has no selector/text, so it usually cannot click anything.',
      vsMarkSideEffect: 'Mark side-effect steps explicitly with sideEffect / sideEffectLabel so the test-run risk is clear.',
      vsRewardFromStable: 'Extract the reward from a stable status page; do not rely on the action response alone.',
      vsRiskLevelRange: 'riskLevel accepts L0–L4 only, got: {got}. The engine ignores it and infers from capabilities; please use L0–L4.',
      vsDupStepId: 'Duplicate step id: {id}',
      vsUnknownAction: 'Unsupported action: {action}',
      vsGotoMissing: 'goto target step does not exist: {id}',
      vsUnknownStatus: 'Unknown status: {status}',
      vsDefaultGotoMissing: 'defaultGoto target step does not exist: {id}',
      vsUnknownDefaultStatus: 'Unknown default status: {status}',
      vsNoPathUrl: 'This {action} action has no path/url; / will be used.',
      vsUndefinedVar: 'Variable reference may be undefined: {{{key}}}',
      // v4.5.224: 时间单位与三个小标签函数
      durSeconds: '{n} s',
      typeSite: 'Site',
      typeConfig: 'Config',
      typeLog: 'Log',
      typeHistory: 'History',
      typeResult: 'Result',
      storageUnknown: 'Unknown',
      storageBothEmpty: 'Neither store has a valid site config',
      storageSame: 'Contents match',
      draftNoName: 'Site name is missing.',
      draftNoBaseUrl: 'baseUrl is missing.',
      draftNoSteps: 'No steps added yet.',
      draftNoMatchStep: 'No status-check step configured yet.',
      draftNoVerifyAfter: 'There are side-effect steps but no verify-after-action step.',
      durMinutes: '{n} min',
      durHours: '{n} h',
      durHoursMinutes: '{h} h {m} min',
      durMinutesSeconds: '{m} min {s} s',
      storageDiff: 'Contents differ',
      storageDiffSynced: 'Contents differ, auto-synced',
      // v4.5.223: 站点运行详情
      stepsTitle: 'Steps',
      moreActions: 'More actions',
      openSiteDetail: 'Open site detail',
      copyFullDetail: 'Copy full detail',
      // v4.5.222: 运行日志与运行入口提示
      logResumeLiveRun: 'Resuming live-page run: {name}',
      logForcedReturnUrl: 'Forced return URL for this resume: {url}',
      logLockBatchReturn: 'Locked return URL for this batch: {url}',
      logLockSingleReturn: 'Locked return URL for this single run: {url}',
      logStartRun: 'Starting {name}',
      logStartTestRun: 'Starting test run: {name}',
      logResumeBatch: 'Resuming batch run: {name}',
      logContinueBatch: 'Continuing batch run: {name}',
      msgNotRunBatchStopped: 'Not run this round: batch run stopped',
      noPlanConfigured: 'Configure a run plan or import sites in the management center.',
      runInProgressStop: 'A run is already in progress. Stop it or wait for it to finish.',
      // v4.5.221: 导入预览
      showFirst12Items: 'Showing the first 12 items only.',
      showFirst12Entries: 'Showing the first 12 entries only.',
      configImport: 'Config import',
      willAdd: 'Will add',
      willUpdate: 'Will update',
      unchanged: 'Unchanged',
      noticeWarning: 'Notices / warnings',
      importStrategy: 'Import strategy',
      mergeRecommended: 'Merge is recommended',
      importStrategyDesc: 'Merge: add or update by domain, keeping other local sites. Overwrite: replace the current sites with those in the package. Full restore: restore settings, logs, history and UI preferences from the backup. Importing never runs a site and never updates site run states.',
      countAdded: 'Added',
      countUpdated: 'Updated',
      countUnchanged: 'Unchanged',
      // v4.5.220: 人工验证的日志与结果消息
      msgNeedManualVerify: 'Manual verification required',
      msgStillNeedVerify: 'Manual verification still required',
      logVerifyReturnConsole: 'Returns to the console after verification: {url}',
      logNeedVerifyContinue: '{name} needs manual verification; continuing by policy',
      logVerifyResumeFrom: '{name} resumes after step {step} once verified',
      logVerifyThenRecheck: '{name} will be re-checked after manual verification',
      logSkippedNeedVerify: '{name} skipped: manual verification required',
      logStoppedAtVerify: '{name} stopped at the manual verification stage',
      // v4.5.219: 通用确认卡片
      needsConfirm: 'Needs confirmation',
      confirmThisAction: 'Confirm this action',
      confirmScopeFirst: 'Confirm the scope and impact before continuing.',
      cancelWord: 'Cancel',
      typePhraseHintPre: 'To avoid mistakes, type ',
      typePhraseHintPost: 'to continue.',
      typePhrasePlaceholder: 'Type',
      confirmTag: 'Confirm',
      confirmWord: 'Confirm',
      // v4.5.218: 测试运行确认框
      labelSideEffectFlag: 'Side-effect flag',
      // v4.5.217: 删除站点确认框
      deleteConfigTitle: 'Delete config',
      deleteSiteDesc2: 'Removes this site config from the list. History is kept and no site is run.',
      deleteSiteRestoreHint: 'You can add it back later from a backup or config import.',
      confirmDeleteSitePhrase: 'Confirm deleting site',
      // v4.5.216: 清空日志确认框
      clearLogsTitle: 'Clear logs',
      clearLogsDesc: 'Clears the current structured logs only. Site configs, history and run states are kept.',
      noRunTriggered: 'No site run is triggered.',
      latestStatesUnchanged: 'No site latest run state is changed.',
      confirmClearLogsPhrase: 'Confirm clearing logs',
      // v4.5.215: 摘要与报告文本
      labelVersion: 'Version',
      labelTime: 'Time',
      labelDuration: 'Duration',
      labelSites: 'Sites',
      labelSummary: 'Summary',
      labelDomain: 'Domain',
      labelReward: 'Reward',
      labelMessage: 'Message',
      labelGroup: 'Group',
      labelStatus: 'Status',
      labelRunTime: 'Run time',
      labelType: 'Type',
      labelRecent: 'Latest',
      labelActions: 'Actions',
      labelCaps: 'Capabilities',
      labelSideEffect: 'Side effect',
      labelSteps: 'Steps',
      runResultTitle: 'Run result',
      runHistoryTitle: 'Run history',
      summaryNone: 'None',
      noStepResults: 'No step results.',
      noDetail: 'No detail',
      noLogs: 'No logs',
      // v4.5.214: 能力与风险标签
      capPlainGet: 'Plain GET',
      capPlainPost: 'Plain POST',
      capPrivilegedGet: 'Privileged GET',
      capPrivilegedPost: 'Privileged POST',
      capPageScript: 'Page script',
      capTrustedScript: 'Trusted script',
      capTextExtract: 'Text extraction',
      capCrossPageResume: 'Cross-page resume',
      capGmStorage: 'GM storage',
      capLocalMirror: 'localStorage mirror',
      riskReadOnly2: 'Read-only',
      riskLikelyGet: 'Likely side-effect GET',
      riskReadOnlyGet: 'Read-only GET',
      riskSideEffectClick: 'Side-effect page click',
      riskVerifyAfter: 'Read-only verify after action',
      riskReadOnlyTest: 'Read-only rule test',
      reasonUrlLooksAction: 'The URL looks like a check-in or action path.',
      reasonHasSubmitCreds: 'The request carries submit credentials such as formhash/token/signKey.',
      reasonPathKeyword: 'The path contains common check-in keywords.',
      reasonAuthHeaders: 'Headers include authentication or CSRF fields.',
      reasonRealClick: 'A real page click may trigger a button on the site.',
      reasonScriptContext: 'Script steps can manipulate the page context.',
      fieldGroupName: 'Group name',
      fieldType: 'Type',
      fieldSiteType: 'Site type',
      fieldTemplate: 'Template',
      fieldStatusPage: 'Status page',
      fieldActionEntry: 'Action entry',
      fieldSideEffectFlag: 'Side-effect flag',
      fieldSideEffectType: 'Side-effect type',
      fieldSideEffectLabel: 'Side-effect label',
      fieldSideEffectDesc: 'Side-effect description',
      fieldRiskLevel: 'Risk level',
      fieldConfigVersion: 'Config version',
      changedCapabilities: 'Capability declaration changed',
      changedNotes: 'notes changed',
      changedVars: 'vars changed',
      changedSteps: 'flow.steps changed',
      riskSideEffectMethod: 'Side-effect {method}',
      reasonMethodSubmits: '{method} submits data — it is a side-effect request.',
      // v4.5.212: 七个确认框
      confirmTitleClearRunState: 'Clear run state',
      confirmTitleRestoreStorage: 'Restore storage',
      confirmTitleClearHistory: 'Clear history',
      confirmTitleResetPrefs: 'Reset preferences',
      confirmTitleRepairStorage: 'Repair storage',
      clearRunStateDesc: 'Removes lastResult, lastRunAt, reward and the current run session; site configs are kept.',
      noSiteContacted: 'No site is contacted.',
      noFlowStepRuns: 'No flow step runs.',
      homeBackToNotRun: 'The home page returns to not-run / no recent state.',
      clearState: 'Clear state',
      confirmClearState: 'Confirm clearing state',
      clearAllDataDesc: 'Deletes sites, settings, logs, history, the current run session and UI preferences. Export a full backup first.',
      noSiteContactedDataErased: 'No site is contacted, but all local data is erased.',
      confirmClearAllData: 'Confirm clearing all data',
      restoreStorageDetail: 'Overwrites the current site list from the chosen store and syncs back to GM and localStorage.',
      noSiteRun: 'No site is run.',
      mayReplaceInMemory: 'May replace the in-memory site config.',
      exportBackupFirst: 'Export a full backup first.',
      restoreStorage: 'Restore storage',
      confirmRestoreStorage: 'Confirm restoring storage',
      repairStorageDesc: 'Writes the current site config back to both stores to repair a mismatch.',
      inMemoryUnchanged: 'The in-memory site list is unchanged.',
      exportConfigOrBackupFirst: 'Export the config or a full backup first.',
      confirmRewriteStorage: 'Confirm rewriting storage',
      clearHistoryDesc: 'Deletes locally saved run history; site configs are kept and no site is run.',
      latestStateUntouched: 'Latest run states are neither refreshed nor recomputed.',
      confirmClearHistory: 'Confirm clearing history',
      resetPrefsDesc: 'Restores console mode, log filters, appearance and language, advanced toggles and the floating button position.',
      siteConfigsKept: 'Site configs are kept.',
      runHistoryKept: 'Run history is kept.',
      noSiteRunAtAll: 'No site is run.',
      confirmResetPrefs: 'Confirm resetting preferences',
      importFullRestore: 'Full restore from backup',
      importOverwriteSites: 'Overwrite import',
      importMergeSites: 'Merge import',
      restoreOverwritesAll: 'Overwrites current sites, settings, history, logs and UI preferences.',
      continueAfterBackup: 'Continue only after exporting a full backup.',
      importNeverRunsSite: 'Importing or restoring never runs a site.',
      overwriteReplacesList: 'The current site list is replaced and the latest run session is cleared.',
      overwriteKeepsLogs: 'Overwrite import neither runs nor refreshes history and logs.',
      importItselfNeverRuns: 'Importing never runs a site.',
      mergeUpdatesSameDomain: 'Sites on the same domain are updated; new domains are appended.',
      mergeKeepsOrder: 'Existing order and local run state are preserved where possible.',
      mergeNeverRunsSite: 'Merge import never runs a site.',
      confirmImportScope: 'Confirm the import strategy and its scope. Nothing is written until you confirm.',
      confirmFullRestore: 'Confirm full restore',
      confirmOverwriteImport: 'Confirm overwrite import',
      confirmMergeImport: 'Confirm merge import',
      countSites: 'Sites: {n}',
      countHistory: 'History: {n}',
      countLogs: 'Logs: {n}',
      currentHistoryCount: 'Current history: {n}',
      aboutToRestoreN: 'About to restore {n} sites.',
      aboutToImportN: 'About to import {n} sites.',
      aboutToMergeN: 'About to merge {n} sites.',
      containsRiskyScripts: 'Contains {n} high-risk script steps. They remain gated by the advanced toggles and explicit config declarations at run time.',
      // v4.5.211: 模板分类标签与全局发现筛选标签
      tplTagUser: 'User template',
      riskSideEffectPost: 'Side-effect POST',
      riskSideEffectGet: 'Side-effect GET',
      chipStatus: 'Status',
      chipCapability: 'Capability',
      chipRisk: 'Risk',
      chipScope: 'Scope',
      chipKeyword: 'Keyword',
      chipFilter: 'Filter',
      chipDoneOrExists: 'Completed / exists',
      chipScript: 'Script',
      chipSite: 'Site',
      chipConfig: 'Config',
      chipLog: 'Logs',
      chipHistory: 'History',
      chipColon: ': ',
      // v4.5.209: 以下为 209 接入 t() 时新增
      historyNotFound: 'History entry not found',
      historySummaryCopied: 'History summary copied',
      copyFailedRetry: 'Copy failed, please try again',
      historyJsonExported: 'History JSON exported',
      noLogsToCopy: 'No logs to copy',
      allLogsCopied: 'All logs copied',
      copyFailedSelectManually: 'Copy failed — please select manually',
      noProblemLogs: 'No problem logs',
      problemLogsCopied: 'Problem logs copied',
      noProblemLogsToExport: 'No problem logs to export',
      noLogsToExport: 'No logs to export',
      txtExported: 'TXT exported',
      jsonExported: 'JSON exported',
      logsCleared: 'Logs cleared',
      matchedFailureRule: 'Matched a failure rule',
      matchedDoneRule: 'Matched a completion rule',
      reward: 'Reward',
      notRunYet: 'Not run yet',
      notRunThisRound: 'Not run this round',
      outOfRunScope: 'Outside this run scope',
      invalidRegex: 'Invalid regular expression',
      resumeFailed: 'Resume failed',
      noRunnableSites: 'No runnable sites',
      runInProgress: 'Run in progress',
      manualVerifyResumeAdjusted: 'Manual-verify resume: done/already corrected to success based on this run',
      skippedManualVerify: 'Skipped — manual verification required',
      stoppedManualVerify: 'Stopped — manual verification',
      viewFullDescription: 'View full description',
      siteListShowAll: 'Site list shows all',
      siteListShowCurrentPlan: 'Site list shows current plan',
      zeroStepOpen: 'Open page / read-only GET',
      zeroStepReadCurrent: 'Read current page',
      zeroStepExtract: 'Extract variables',
      zeroStepMatch: 'Check status',
      zeroStepRequest: 'HTTP request',
      zeroStepPageClick: 'Page click',
      zeroStepVerifyAfter: 'Verify after action',
      zeroStepReward: 'Extract reward',
      groupCommunity: 'Community',
      groupPt: 'PT tracker',
      groupTool: 'Tool',
      groupCustom: 'Custom',
      tplDiscuzPaulsign: 'Discuz / dsu_paulsign check-in',
      tplDiscuzLjdaka: 'Discuz / ljdaka check-in',
      tplDiscuzZqlj: 'Discuz / zqlj_sign check-in',
      tplNexusAttendance: 'NexusPHP / attendance check-in',
      tplNexusCaptcha: 'NexusPHP / check-in with captcha',
      tplGenericTokenPost: 'Generic token/formhash POST',
      tplGenericSideEffectGet: 'Generic side-effect GET',
      tplGenericPageClick: 'Generic page click',
      tplWordpressClick: 'WordPress / click-to-check-in',
      tplPhpwindClick: 'phpwind / click-to-check-in',
      unknownStep: 'Unknown step',
      newSiteDraft: 'New site config draft',
      draftSaveReadFailed: 'Save failed — could not read that draft from local storage',
      allowPageScriptLabel: 'Allow page script steps (pageScript / liveEval)',
      allowPageScriptDesc: 'Enable only if you trust both the target page and the config source.',
      allowTrustedScriptLabel: 'Allow trusted script steps (trustedScript)',
      allowTrustedScriptDesc: 'Trusted scripts reach the engine context and privileged capabilities — highest risk.',
      warnScriptImportLabel: 'Warn loudly when importing configs containing scripts',
      warnScriptImportDesc: 'Changes the import warning only; configs are never run automatically.',
      siteSearchPlaceholder: 'Search site / domain / ID / config keyword',
      search: 'Search',
      reset: 'Reset',
      collapse: 'Collapse',
      enabledStateLabel: 'Enabled state',
      enabledOn: 'Enabled',
      enabledOff: 'Disabled',
      capabilityType: 'Capability type',
      capNormal: 'Plain config',
      capSideEffect: 'Side-effect',
      capPrivileged: 'Privileged',
      capScriptStep: 'Script step',
      siteIdNormalize: 'Normalize site IDs',
      allNormalized: 'All already normalized',
      doNothing: 'Do nothing',
      format: 'Format',
      preview: 'Preview',
      choseDoNothing: 'Chose to do nothing',
      searchScope: 'Search scope',
      discoverySearchPlaceholder: 'Search sites, domains, configs…',
      allOptions: 'All options',
      exportCleanConfig: 'Export clean config',
      configHealthCheck: 'Config health check',
      positionUnchanged: 'Position unchanged',
      ungrouped: 'Ungrouped',
      moveUp: 'Move up',
      moveDown: 'Move down',
      confirmSortByGroup: 'Confirm reorder by group',
      alreadyGroupOrder: 'Already in group order',
      sortByGroup: 'Reorder by group',
      movedToTop: 'Moved to top',
      movedToBottom: 'Moved to bottom',
      confirmAction: 'Confirm action',
      noPendingImport: 'No config pending import',
      deleteHistoryEntry: 'Delete history entry',
      deleteThisHistoryEntry: 'Delete this history entry',
      clearAllRunHistory: 'Clear all run history',
      clearAllSiteRunState: 'Clear the latest run state of every site',
      resetUiPrefsAndAdvanced: 'Reset UI preferences and advanced settings',
      clearAllLocalData: 'Clear all local SiteFlow data',
      rewriteDualStorage: 'Rewrite both stores',
      rewriteDualStorageDesc: 'Rewrite GM storage and localStorage from the in-memory config',
      nothingToInvert: 'Nothing to invert in the current scope',
      runPlanSaved: 'Run plan saved',
      consolePageSet: 'Current page set as the console page',
      advancedSaved: 'Advanced capability settings saved',
      advancedReset: 'Advanced capabilities restored to defaults',
      allSiteIdsValid: 'All site IDs already conform',
      formatSiteIds: 'Format site IDs',
      enterNewDomain: 'Enter the new domain',
      domainLooksWrong: 'That domain does not look valid',
      domainAlreadyUsed: 'Another site already uses that domain',
      updatedPrefix: 'Updated: ',
      domainAlreadyNormalized: 'Already normalized by domain — nothing to change',
      siteAddedPrefix: 'Site added: ',
      deleteSite: 'Delete site',
      deletedSiteRiskInfo: 'Risk info for the site being deleted',
      deleteSiteDesc: 'Deleting only changes local config; the target site is never contacted.',
      siteDeleted: 'Site deleted',
      healthHintOnly: 'Advisory only',
      healthHintOnlyDesc: 'For cross-checking; direct edits are not advised.',
      healthNaming: 'Naming',
      healthMatchFallback: 'Match fallback',
      healthAutoSuggest: 'Auto-suggestable',
      healthAutoSuggestDesc: 'The workbench can generate deterministic suggestions; they are written only after you preview and confirm.',
      healthStructure: 'Structure',
      healthManualFix: 'Needs manual work',
      healthStructureDesc: 'Structural issues need the full config checked by hand.',
      healthManualConfirm: 'Needs manual confirmation',
      healthNoGuessDesc: 'The script cannot safely guess the real site flow — check it by hand.',
      healthUseWorkbenchDesc: 'Open the workbench, edit by hand, and preview the diff.',
      openWorkbench: 'Open workbench',
      unknownSite: 'Unknown site',
      healthModeAutoDesc: 'Structure is unambiguous; the workbench can suggest a fix, still needs confirmation.',
      healthModeManualDesc: 'Requires understanding the site flow; cannot be guessed safely.',
      buildRepairWorkbench: 'Build repair workbench',
      previewSelectedRepairs: 'Preview selected repairs',
      backToHealthCheck: 'Back to health check',
      repairWorkbenchTitle: 'Config health repair workbench',
      applySelectedRepairs: 'Apply selected repairs',
      backToEditing: 'Back to editing',
      repairPreviewFailed: 'Repair preview failed',
      noRepairSelected: 'No repair selected',
      repairPreviewTitle: 'Config health repair preview',
      noRepairPreviewToApply: 'No repair preview to apply',
      selectedConfigUnchanged: 'Selected configs are unchanged',
      exportedCleanCurrent: 'Clean current config exported — no lastResult/raw/history/logs run data included',
      exportedConfigPack: 'Config pack exported with run details stripped',
      exportedFullBackup: 'Full backup exported, including local run details',
      exportedRunData: 'Run data exported — may include raw details',
      fileTypeFullBackup: 'SiteFlow Engine full backup',
      fileTypeConfigPack: 'SiteFlow Engine config pack',
      importMerge: 'Merge import',
      importOverwrite: 'Overwrite import',
      importRestore: 'Full restore',
      importFailedValidation: 'Import failed — config validation did not pass',
      importPreview: 'Import preview',
      importFailed: 'Import failed',
      notAFullBackup: 'This file is not a full backup',
      fullBackupRestored: 'Full backup restored',
      suffixSaved: ' — saved',
      suffixRefreshLater: ' — refresh in a moment',
      siteRunStateCleared: 'Site run state cleared',
      uiPrefsReset: 'UI preferences reset',
      allDataCleared: 'All data cleared',
      globallyOn: 'Enabled globally',
      globallyOff: 'Disabled globally',
      pageScriptStillNeedsDecl: 'The site, flow or step must also declare allowPageScript or scriptRiskAccepted before it runs.',
      trustedScriptStillNeedsDecl: 'The site, flow or step must also declare allowTrustedScript or scriptRiskAccepted before it runs.',
      privilegedDesc: 'Uses GM_xmlhttpRequest for background requests; runs still happen only for sites you name explicitly.',
      mayWrite: 'May write',
      mayWriteDesc: 'A plain POST can trigger a write on the site; relies on the site sideEffect flag and the pre-run prompt.',
      plainRequest: 'Plain request',
      plainRequestDesc: 'Plain GET/open/request is available; if the path itself acts, the config should mark it as side-effect.',
      crossPage: 'Cross-page',
      crossPageDesc: 'Leaves the console and resumes; afterwards it returns via the configured console target.',
      available: 'Available',
      availableDesc: 'Read-only parsing or local checks; does not widen execution permission on its own.',
      siteDetail: 'Site detail',
      capRiskPermission: 'Capabilities, risk and permissions',
      nameField: 'Name',
      siteDisplayName: 'Site display name',
      domainField: 'Domain',
      domainPlaceholder: 'e.g. example.com',
      update: 'Update',
      addNew: 'Add',
      viewRunDetail: 'View run detail',
      copyJson: 'Copy JSON',
      exportConfigBtn: 'Export config',
      siteConfigJsonCopied: 'Site config JSON copied with run details stripped',
      siteConfigExported: 'Site config exported with run details stripped',
      runRiskPermission: 'Run risk and permissions',
      runRiskCardDesc: 'This card only describes the risk for this site; viewing run detail neither runs the site nor changes its state.',
      siteRunDetail: 'Site run detail',
      copySteps: 'Copy steps',
      stepsRegionHint: 'Step content — long-press to select only this region',
      copyRawFullDetail: 'Copy raw full detail',
      fullDetailRegionHint: 'Full detail shown compactly — long-press to select only this region',
      runThisSiteNow: 'Run this site now',
      nothingToCopy: 'Nothing to copy',
      copyFailedLongPress: 'Copy failed — long-press to select manually',
      runResult: 'Run result',
      regionSelected: 'Current region selected',
      siteSkippedManually: '{name} was skipped manually',
      skippedSite: 'Skipped {name}',
      pageScriptFailed: 'pageScript failed: {err}',
      jumpToStep: 'Jump to step: {id}',
      draftSaved: 'Saved to local drafts: {name}',
      nSearchable: '{n} searchable',
      nLogs: '{n} logs',
      nPending: '{n} pending',
      noValidSitesIn: 'No valid site config in {label}',
      moveBesideTitle: '{name} — move beside a site',
      reorderedByGroup: 'Reordered by group: {groups}',
      sortMenuTitle: '{name} — sort',
      moveToTitle: '{name} — move to',
      movedToPosition: 'Moved to position {pos}',
      logModeIs: 'Log mode: {mode}',
      typePhraseFirst: 'Type "{phrase}" before confirming',
      restoreStorageFrom: 'Restore storage from {label}',
      restoreStorageDesc: 'Take the site config in {label} as authoritative',
      formattedNSiteIds: 'Formatted {n} site IDs',
      deleteNamedSite: 'Delete {name}',
      siteN: 'Site {n}',
      importedOverwriteN: 'Overwrote {n} sites on import',
      importedMergeN: 'Merged {n} sites on import',
      copiedPart: 'Copied {part}',
      invertedToNone: 'Inverted: all → none (0 / {n} sites)',
      moveToTop: 'Move to top',
      moveToEllipsis: 'Move to…',
      moveBeside: 'Move beside a site…',
      moveToBottom: 'Move to bottom',
      appName: 'SiteFlow Engine',
      headerHomeShortcut: 'Back to home',
      back: 'Back',
      stop: 'Stop',
      settings: 'Management Center',
      close: 'Close',
      runDefaultPlan: 'Run default plan',
      openApp: 'Open SiteFlow Engine',
      managementCenter: 'Management Center',
      runPlans: 'Run Plans',
      siteManagement: 'Site Management',
      globalDiscovery: 'Global Discovery',
      logsAndHistory: 'Logs & History',
      dataManagement: 'Data Management',
      appearanceLanguage: 'Appearance & Language',
      advancedCapabilities: 'Advanced Capabilities',
      running: 'Running',
      current: 'Current',
      waiting: 'Waiting',
      preparing: 'Preparing',
      sites: 'Sites',
      enabled: 'Enabled',
      completed: 'Signed in',
      highRisk: 'High risk',
      needsVerify: 'Needs verification',
      siteList: 'Site List',
      noSitesImportHint: 'No sites imported yet. Open ⚙ Management Center → Data Management → Import Config.',
      viewSiteRunDetail: 'View site run details',
      viewSiteConfigDetail: 'View site config details',
      theme: 'Theme',
      language: 'Language',
      darkTheme: 'Dark theme',
      lightTheme: 'Light theme',
      followSystem: 'Follow system',
      simplifiedChinese: 'Simplified Chinese',
      english: 'English',
      followBrowser: 'Follow browser',
      saveSettings: 'Save settings',
      resetDefaults: 'Reset defaults',
      defaultRunScope: 'Default run scope',
      allEnabledSites: 'All',
      selectedGroups: 'Groups',
      selectedSites: 'Sites',
      invertSelection: 'Invert',
      noGroups: 'No groups',
      noSites: 'No sites',
      runIntervalMs: 'Run interval, ms',
      manualVerifyBehavior: 'When manual verification is needed',
      markVerifyContinue: 'Mark as needs verification and continue',
      pauseAndWait: 'Pause and wait for manual handling',
      saveRunPlan: 'Save settings',
      toastPlanDefaultsRestored: 'Run plan restored to defaults',
      selectGroupsEmpty: 'None selected',
      selectSitesEmpty: 'None selected',
      sort: 'Sort',
      noManagedSitesHint: 'No sites yet. Import a config from Data Management.',
      currentLogs: 'Current Logs',
      problemLogs: 'Problem Logs',
      historyRecords: 'History Records',
      logSettings: 'Log Settings',
      entries: 'entries',
      copyAll: 'Copy all',
      copyProblems: 'Copy problems',
      exportTxt: 'Export TXT',
      exportJson: 'Export JSON',
      clearLogs: 'Clear logs',
      noProblem: 'No problems',
      foundProblems: 'Problems found',
      viewAllLogs: 'View all logs',
      filter: 'Filter',
      group: 'Group',
      site: 'Site',
      status: 'Status',
      count: 'Count',
      all: 'All',
      recentN: 'Recent {n}',
      applyFilter: 'Apply filter',
      resetFilter: 'Reset filter',
      exportFilteredJson: 'Export filtered JSON',
      clearHistory: 'Clear history',
      chooseOption: 'Choose',
      closeSheet: 'Close selection sheet',
      noOptions: 'No options',
      timeUnknown: 'Unknown time',
      duration: 'Duration',
      viewResult: 'View result',
      copySummary: 'Copy summary',
      delete: 'Delete',
      noHistoryMatched: 'No history records match the filters.',
      loggerMode: 'Logger mode',
      logModeNormal: 'Normal',
      logModeDetail: 'Detailed',
      logModeDebug: 'Debug',
      logModeNormalHint: 'Default mode for daily use; hides debug-only records.',
      logModeDetailHint: 'Keeps request, step, navigation, and run-chain logs for troubleshooting site flows.',
      logModeDebugHint: 'Allows debug-level logs. Enable only during troubleshooting.',
      dataCurrent: 'Current Data',
      groups: 'Groups',
      templates: 'Templates',
      history: 'History',
      logs: 'Current logs',
      appearanceShort: 'Theme',
      languageShort: 'Language',
      schemaTag: `schema v${SCHEMA_VERSION}`,
      estimatedSize: 'Estimated data size',
      configManagement: 'Config Management',
      migrationShare: 'Migration / Sharing',
      importConfig: 'Import config',
      exportConfig: 'Export config',
      validateCurrentConfig: 'Validate current config',
      exportRunData: 'Export run data',
      backupRestore: 'Backup & Restore',
      fullBackup: 'Personal full backup',
      exportBackup: 'Export full backup',
      importBackup: 'Restore from backup',
      storageDiagnostics: 'Storage diagnostics',
      storageRecheck: 'Reconcile again',
      storageRewriteCurrent: 'Rewrite both stores from current config',
      storageGmToLocal: 'GM → localStorage',
      storageLocalToGm: 'localStorage → GM',
      dataCleanup: 'Data Cleanup',
      dangerOps: 'Dangerous operations',
      clearCurrentLogs: 'Clear current logs',
      clearRunHistory: 'Clear run history',
      clearSiteRunState: 'Clear site run state',
      resetUiPrefs: 'Reset UI preferences',
      clearAllData: 'Clear all data',
      toastAppearanceSaved: 'Appearance and language settings saved',
      toastAppearanceReset: 'Appearance and language reset to defaults',
      toastFilterApplied: 'Filter applied',
      toastFilterReset: 'Filter reset',
      toastNoHistoryExport: 'No history to export',
      toastHistoryExported: 'Filtered history exported',
      toastHistoryNotFound: 'History record not found',
      toastHistoryDeleted: 'History record deleted',
      toastHistoryCleared: 'History cleared',
      status_idle: 'Idle',
      status_running: 'Running',
      status_waiting: 'Waiting',
      status_done: 'Completed',
      status_success: 'Success',
      status_already: 'Completed',
      status_failed: 'Failed',
      status_login_required: 'Login required',
      status_manual_verify: 'Verify',
      status_verify_waiting: 'Waiting for verify',
      status_navigating: 'Navigating',
      status_skipped: 'Skipped',
      status_stopped: 'Stopped',
      status_not_run: 'Not run',
      status_disabled: 'Disabled',
      status_unknown: 'Unknown'
    }
  };

  const Store = {
    diagnostics: {},
    key(name) { return APP.storagePrefix + name; },
    encode(value) {
      return JSON.stringify({ __siteflowSerialized: true, __siteflowStoredAt: Date.now(), value });
    },
    decode(raw, fallback) {
      return this.decodeRecord(raw, fallback).value;
    },
    decodeRecord(raw, fallback) {
      if (raw === undefined || raw === null) return { exists: false, value: fallback, storedAt: 0, valid: false, raw: '' };
      if (typeof raw !== 'string') return { exists: true, value: raw, storedAt: 0, valid: true, raw };
      try {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.__siteflowSerialized) {
          return {
            exists: true,
            value: parsed.value,
            storedAt: Number(parsed.__siteflowStoredAt || 0) || 0,
            valid: true,
            raw
          };
        }
        return { exists: true, value: parsed, storedAt: 0, valid: true, raw };
      } catch (err) {
        return { exists: true, value: fallback, storedAt: 0, valid: false, raw };
      }
    },
    readSources(name, fallback) {
      const key = this.key(name);
      let gmRaw;
      try {
        if (typeof GM_getValue === 'function') gmRaw = GM_getValue(key);
      } catch (err) { gmRaw = undefined; }
      let localRaw;
      try {
        localRaw = localStorage.getItem(key);
      } catch (err) { localRaw = null; }
      return {
        key,
        gm: this.decodeRecord(gmRaw, fallback),
        local: this.decodeRecord(localRaw == null ? undefined : localRaw, fallback)
      };
    },
    jsonLength(value) {
      try { return JSON.stringify(value || []).length; }
      catch (err) { return 0; }
    },
    stableSortObject(value) {
      if (Array.isArray(value)) return value.map(item => this.stableSortObject(item));
      if (!value || typeof value !== 'object') return value;
      const out = {};
      Object.keys(value).sort().forEach(key => { out[key] = this.stableSortObject(value[key]); });
      return out;
    },
    stableStringify(value) {
      try { return JSON.stringify(this.stableSortObject(value)); }
      catch (err) { return ''; }
    },
    shortHash(text) {
      const input = String(text || '');
      let h = 2166136261;
      for (let i = 0; i < input.length; i += 1) {
        h ^= input.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return (h >>> 0).toString(16).padStart(8, '0').slice(0, 8);
    },
    comparableSite(site) {
      const clean = structuredCloneSafe(site || {});
      ['lastResult', 'lastRunAt', 'reward', 'lastStatus', 'lastMessage', 'manualVerify', 'verifyUrl', 'runtime', 'runState', 'currentRunState', 'batchStatus', 'lastBatchId'].forEach(key => { delete clean[key]; });
      if (clean.flow && Array.isArray(clean.flow.steps)) clean.flow.steps = clean.flow.steps.map(step => this.stableSortObject(step));
      return this.stableSortObject(clean);
    },
    comparableSites(list) {
      return (Array.isArray(list) ? list : [])
        .map(normalizeSite)
        .filter(site => site.domain)
        .map(site => this.comparableSite(site))
        .sort((a, b) => String(a.id || a.domain || '').localeCompare(String(b.id || b.domain || '')));
    },
    scoreSites(value) {
      const list = (Array.isArray(value) ? value : []).map(normalizeSite).filter(site => site.domain);
      const ids = new Set(list.map(site => String(site.id || site.domain || '').toLowerCase()).filter(Boolean));
      const domains = new Set(list.map(site => String(site.domain || '').toLowerCase()).filter(Boolean));
      let flowSteps = 0;
      list.forEach(site => { flowSteps += Array.isArray(site.flow && site.flow.steps) ? site.flow.steps.length : 0; });
      const comparable = this.comparableSites(list);
      const comparableText = this.stableStringify(comparable);
      return {
        list,
        count: list.length,
        ids: ids.size,
        domains: domains.size,
        flowSteps,
        jsonLength: this.jsonLength(value || []),
        hash: this.shortHash(comparableText),
        contentHash: this.shortHash(comparableText),
        comparableLength: comparableText.length
      };
    },
    chooseSitesSource(sources, fallback) {
      const gmScore = this.scoreSites(sources.gm.value || fallback || []);
      const localScore = this.scoreSites(sources.local.value || fallback || []);
      const gmValid = sources.gm.exists && sources.gm.valid;
      const localValid = sources.local.exists && sources.local.valid;
      const contentSame = gmValid && localValid && gmScore.contentHash === localScore.contentHash;
      let source = 'fallback';
      let value = fallback || [];
      let reason = 'both-missing';
      if (gmValid && !localValid) {
        source = 'gm'; value = gmScore.list; reason = 'only-gm-valid';
      } else if (!gmValid && localValid) {
        source = 'localStorage'; value = localScore.list; reason = 'only-local-valid';
      } else if (gmValid && localValid) {
        const gmAt = Number(sources.gm.storedAt || 0) || 0;
        const localAt = Number(sources.local.storedAt || 0) || 0;
        if (gmScore.count === 0 && localScore.count > 0) {
          source = 'localStorage'; value = localScore.list; reason = 'recover-nonempty-localStorage';
        } else if (localScore.count === 0 && gmScore.count > 0) {
          source = 'gm'; value = gmScore.list; reason = 'recover-nonempty-gm';
        } else if (contentSame && gmAt && localAt && localAt > gmAt) {
          source = 'localStorage'; value = localScore.list; reason = 'same-content-newer-localStorage';
        } else if (contentSame) {
          source = 'gm'; value = gmScore.list; reason = 'same-content-gm-default';
        } else if (gmAt || localAt) {
          if (localAt > gmAt) { source = 'localStorage'; value = localScore.list; reason = 'newer-localStorage'; }
          else if (gmAt > localAt) { source = 'gm'; value = gmScore.list; reason = 'newer-gm'; }
          else if (localScore.flowSteps > gmScore.flowSteps) { source = 'localStorage'; value = localScore.list; reason = 'same-time-more-local-flow-steps'; }
          else if (gmScore.flowSteps > localScore.flowSteps) { source = 'gm'; value = gmScore.list; reason = 'same-time-more-gm-flow-steps'; }
          else if (localScore.count > gmScore.count) { source = 'localStorage'; value = localScore.list; reason = 'same-time-more-local-sites'; }
          else { source = 'gm'; value = gmScore.list; reason = 'same-time-gm-default'; }
        } else if (localScore.count > gmScore.count) {
          source = 'localStorage'; value = localScore.list; reason = 'more-local-sites';
        } else if (gmScore.count > localScore.count) {
          source = 'gm'; value = gmScore.list; reason = 'more-gm-sites';
        } else if (localScore.flowSteps > gmScore.flowSteps) {
          source = 'localStorage'; value = localScore.list; reason = 'more-local-flow-steps';
        } else if (gmScore.flowSteps > localScore.flowSteps) {
          source = 'gm'; value = gmScore.list; reason = 'more-gm-flow-steps';
        } else if (localScore.jsonLength > gmScore.jsonLength) {
          source = 'localStorage'; value = localScore.list; reason = 'larger-local-payload';
        } else {
          source = 'gm'; value = gmScore.list; reason = 'gm-default';
        }
      }
      const chosenScore = source === 'localStorage' ? localScore : (source === 'gm' ? gmScore : this.scoreSites(value || []));
      const needsSync = source !== 'fallback' && (!gmValid || !localValid || !contentSame || sources.gm.storedAt !== sources.local.storedAt);
      return {
        source,
        value,
        reason,
        repaired: !!needsSync,
        contentSame: !!contentSame,
        gmCount: gmScore.count,
        localCount: localScore.count,
        gmHash: gmScore.contentHash,
        localHash: localScore.contentHash,
        chosenHash: chosenScore.contentHash,
        gmStoredAt: Number(sources.gm.storedAt || 0) || 0,
        localStoredAt: Number(sources.local.storedAt || 0) || 0,
        gmValid,
        localValid
      };
    },
    inspectSitesStorage(fallback) {
      const sources = this.readSources('sites', fallback || []);
      const chosen = this.chooseSitesSource(sources, fallback || []);
      const diagnostic = Object.assign({ time: new Date().toISOString() }, chosen);
      delete diagnostic.value;
      this.diagnostics.sites = diagnostic;
      return diagnostic;
    },
    getReconciledSites(fallback) {
      const sources = this.readSources('sites', fallback || []);
      const chosen = this.chooseSitesSource(sources, fallback || []);
      const diagnostic = Object.assign({ time: new Date().toISOString() }, chosen);
      delete diagnostic.value;
      this.diagnostics.sites = diagnostic;
      if (chosen.source !== 'fallback' && chosen.repaired) this.set('sites', chosen.value);
      return chosen.value;
    },
    readSitesFromSource(sourceName, fallback) {
      const sources = this.readSources('sites', fallback || []);
      const record = sourceName === 'localStorage' ? sources.local : sources.gm;
      if (!record.exists || !record.valid) return null;
      return this.scoreSites(record.value || []).list;
    },
    syncSitesFromSource(sourceName, fallback) {
      const list = this.readSitesFromSource(sourceName, fallback || []);
      if (!Array.isArray(list)) return null;
      this.set('sites', list);
      this.inspectSitesStorage(list);
      return list;
    },
    get(name, fallback) {
      if (name === 'sites') return this.getReconciledSites(fallback || []);
      const key = this.key(name);
      let gmValue;
      try {
        if (typeof GM_getValue === 'function') gmValue = GM_getValue(key);
      } catch (err) { gmValue = undefined; }
      if (gmValue !== undefined) return this.decode(gmValue, fallback);
      try {
        const raw = localStorage.getItem(key);
        return raw == null ? fallback : this.decode(raw, fallback);
      } catch (err) {
        return fallback;
      }
    },
    set(name, value) {
      const key = this.key(name);
      const encoded = this.encode(value);
      let wrote = false;
      try {
        if (typeof GM_setValue === 'function') {
          const result = GM_setValue(key, encoded);
          if (result && typeof result.then === 'function') result.catch(() => {});
          wrote = true;
        }
      } catch (err) {}
      try {
        localStorage.setItem(key, encoded);
        wrote = true;
      } catch (err) {}
      return wrote;
    },
    async setAsync(name, value) {
      const key = this.key(name);
      const encoded = this.encode(value);
      let wrote = false;
      try {
        if (typeof GM_setValue === 'function') {
          const result = GM_setValue(key, encoded);
          if (result && typeof result.then === 'function') await result;
          wrote = true;
        }
      } catch (err) {}
      try {
        localStorage.setItem(key, encoded);
        wrote = true;
      } catch (err) {}
      return wrote;
    }
  };

  const state = {
    sites: [],
    settings: structuredCloneSafe(DEFAULT_SETTINGS),
    history: [],
    logs: [],
    running: false,
    stopRequested: false,
    skipSiteId: '',        // v4.5.87 请求跳过的站点 id（单站，批次继续）
    currentView: 'home',
    currentPageTitle: '',
    modal: null,
    modalMeta: null,
    modalStack: [],
    activeRunSummary: null,
    activeRunSummaryLazy: false,
    runProgress: null,
    currentRun: null,
    pendingImport: null,
    siteSyncRestorePoints: [],
    siteManageSortMode: false,
    siteManageFilters: { query: '', group: 'all', enabled: 'all', capability: 'all' },
    siteManageFilterOpen: false,     // v4.5.49 内联筛选面板展开状态
    siteSortGroupOrder: [],          // v4.5.59 按分组重排时用户调整过的组序
    globalDiscoveryFilters: { query: '', scope: 'all' },
    viewStack: [],
    activeChoiceSelect: null,
    pendingChoiceSelect: null,
    storageDiagnostics: {},
    configDrafts: [],
    activeConfigDraftId: '',
    zeroOptionLibrary: { groups: [], types: [], templates: [] },
    choiceOpenSuppressUntil: 0,
    choiceOpenSuppressSelect: null,
    choiceSheetGesture: null,
    choiceSheetSuppressClickUntil: 0,
    choiceSheetClickThroughSuppressUntil: 0,
    runMenuDismissSwallowUntil: 0,
    siteListDirtyAfterMenu: false,
    choiceSheetClickThroughBlockNext: false
  };

  function stableConfigString(value) {
    if (value == null || typeof value !== 'object') return JSON.stringify(value);
    if (Array.isArray(value)) return '[' + value.map(stableConfigString).join(',') + ']';
    const keys = Object.keys(value).sort();
    return '{' + keys.map(key => JSON.stringify(key) + ':' + stableConfigString(value[key])).join(',') + '}';
  }

  function comparableCurrentSiteConfig(site) {
    const clean = sanitizeSiteForConfigExport(site || {});
    ['enabled', 'order', 'patches', 'samples'].forEach(key => { delete clean[key]; });
    return clean;
  }

  function currentSiteImportantChanges(localSite, incomingSite) {
    const fields = [
      ['name', t('nameField')], ['domain', t('domainField')], ['group', t('group')], ['groupName', t('fieldGroupName')],
      ['type', t('fieldType')], ['siteType', t('fieldSiteType')], ['template', t('fieldTemplate')],
      ['statusPath', t('fieldStatusPage')], ['executePath', t('fieldActionEntry')], ['sideEffect', t('fieldSideEffectFlag')],
      ['sideEffectType', t('fieldSideEffectType')], ['sideEffectLabel', t('fieldSideEffectLabel')], ['sideEffectDescription', t('fieldSideEffectDesc')],
      ['riskLevel', t('fieldRiskLevel')], ['configVersion', t('fieldConfigVersion')]
    ];
    const changes = [];
    fields.forEach(([key, label]) => {
      const before = localSite && localSite[key] != null ? String(localSite[key]) : '';
      const after = incomingSite && incomingSite[key] != null ? String(incomingSite[key]) : '';
      if (before !== after) changes.push(`${label}${t('chipColon')}${before || '-'} → ${after || '-'}`);
    });
    const beforeCaps = JSON.stringify((localSite && localSite.requiresCapabilities || []).slice().sort());
    const afterCaps = JSON.stringify((incomingSite && incomingSite.requiresCapabilities || []).slice().sort());
    if (beforeCaps !== afterCaps) changes.push(t('changedCapabilities'));
    const beforeNotes = stableConfigString(localSite && localSite.notes || []);
    const afterNotes = stableConfigString(incomingSite && incomingSite.notes || []);
    if (beforeNotes !== afterNotes) changes.push(t('changedNotes'));
    const beforeVars = stableConfigString(localSite && localSite.vars || {});
    const afterVars = stableConfigString(incomingSite && incomingSite.vars || {});
    if (beforeVars !== afterVars) changes.push(t('changedVars'));
    const beforeFlow = stableConfigString(localSite && localSite.flow || {});
    const afterFlow = stableConfigString(incomingSite && incomingSite.flow || {});
    if (beforeFlow !== afterFlow) changes.push(t('changedSteps'));
    return changes;
  }

  function normalizeSiteSyncRestorePoints(list) {
    return (Array.isArray(list) ? list : []).filter(point => point && point.id && Array.isArray(point.sites)).slice(0, 5);
  }

  function saveSiteSyncRestorePoints() {
    state.siteSyncRestorePoints = normalizeSiteSyncRestorePoints(state.siteSyncRestorePoints || []);
    Store.set('siteSyncRestorePoints', state.siteSyncRestorePoints);
  }

  function siteSyncRestoreSnapshot(sites) {
    return (Array.isArray(sites) ? sites : []).map(site => normalizeSite(sanitizeSiteForConfigExport(site))).filter(site => site.domain);
  }

  function createSiteSyncRestorePoint(source, plan) {
    const writable = Number(plan && plan.writable || 0);
    if (!writable) return null;
    const point = {
      id: `site_sync_restore_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      createdAt: nowIso(),
      appVersion: APP.version,
      source: source || 'config-sync',
      siteCount: (state.sites || []).length,
      summary: { add: plan.add || 0, update: plan.update || 0, same: plan.same || 0, conflict: plan.conflict || 0, writable },
      sites: siteSyncRestoreSnapshot(state.sites || [])
    };
    state.siteSyncRestorePoints = [point].concat(normalizeSiteSyncRestorePoints(state.siteSyncRestorePoints || [])).slice(0, 5);
    saveSiteSyncRestorePoints();
    return point;
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[ch]));
  }


  // v4.5.121: 图标由 Unicode 字形改为内联 SVG。原七个码位主字体栈均无，
  // 逐个回退到不同字体，各字体墨迹相对基线的位置不同，同一居中规则产出不同结果
  // （实测 ▶ 偏下 1.33 / ⚙ 偏下 0.33 / ✕ 正，盒子逐像素相同）。
  // SVG 的位置由 viewBox 决定，与字体无关，故盒子居中即视觉居中。
  // 全部使用 currentColor，既有着色规则（--sfe-accent / .is-on / .danger）无需改动。
  const SFE_ICON_PATHS = Object.freeze({
    back:    '<g transform="translate(-0.692 -0.185) scale(1.0154)" stroke-width="1.773"><path d="M19 12H6"/><path d="M11.5 6.5 6 12l5.5 5.5"/></g>',
    run:     '<g transform="translate(-4.512 -2.516) scale(1.2097)" stroke-width="1.488"><path d="M8.5 5.8v12.4L18.8 12z" fill="currentColor" stroke="none"/></g>',
    // v4.5.122: 运行中态，原为 Unicode ■（U+25A0），121 漏收
    // v4.5.125: 边长取 12.4，与 ▶ 的垂直跨度（5.8–18.2）等高。
    // 4.5.124 曾取 11 以补偿方块面积更大，真机判定后改为等高。中心仍为 12.0。
    stop:    '<g transform="translate(-2.516 -2.516) scale(1.2097)" stroke-width="1.488"><rect x="5.8" y="5.8" width="12.4" height="12.4" rx="2" fill="currentColor" stroke="none"/></g>',
    close:   '<g transform="translate(-3.231 -3.231) scale(1.2692)" stroke-width="1.418"><path d="M6.8 6.8l10.4 10.4"/><path d="M17.2 6.8 6.8 17.2"/></g>',
    // v4.5.122: 原为圆+8 辐条，18px 下读作太阳/亮度，与设置语义不符，改滑杆
    settings:'<g transform="translate(2.1 2.1) scale(0.825)" stroke-width="2.182"><path d="M4 8.4h7.2M16.4 8.4H20M4 15.6h3.6M12.8 15.6H20"/><circle cx="13.8" cy="8.4" r="2.4"/><circle cx="10.2" cy="15.6" r="2.4"/></g>',
    more:    '<g transform="translate(1.157 1.157) scale(0.9036)" stroke-width="1.992"><circle cx="5.4" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="18.6" cy="12" r="1.7" fill="currentColor" stroke="none"/></g>',
    // v4.5.135: 后纸终点原停在 (20.4,13) 悬空，补 H16.4 收至前纸右边缘
    // v4.5.136: 上述补笔形成直角外拐，与周围 2.6 圆角语言不一致；
    // 改为完整后纸——右下同样 2.6 圆角后收进前纸，左下角由前纸遮挡
    copy:    '<g transform="translate(2.571 2.571) scale(0.7857)" stroke-width="2.291"><rect x="3.6" y="7.6" width="12.8" height="12.8" rx="2.6"/><path d="M8.4 7.6V6.2A2.6 2.6 0 0 1 11 3.6h6.8A2.6 2.6 0 0 1 20.4 6.2v6.8a2.6 2.6 0 0 1-2.6 2.6h-1.4"/></g>',
    info:    '<g transform="translate(2.791 2.791) scale(0.7674)" stroke-width="2.345"><circle cx="12" cy="12" r="8.6"/><path d="M12 11.2v5"/><circle cx="12" cy="7.9" r="1.15" fill="currentColor" stroke="none"/></g>',
    // v4.5.123: 第二批第 1 步 —— 纯符号按钮与悬浮球
    search:  '<g transform="translate(1.891 1.891) scale(0.8354)" stroke-width="2.155"><circle cx="10.6" cy="10.6" r="6.4"/><path d="M15.4 15.4 20 20"/></g>',
    // v4.5.141: 五条横线的净空隙仅 +0.09 CSS px（约 0.3 设备 px），实际并成一团。
    // 改为两个实心方块各带一条横线（两个组、各有内容），净空隙 +3.50 px。
    // 方块用填充而非描边：5×5 描边方框在此尺寸下内腔仅约 1.2px，同样会糊。
    // v4.5.133: 原四格网格语义为网格视图，与本按钮的「按分组重排」不符，
    // 且需与相邻的 swap（排序模式）区分；改为分组条目（组标题 + 缩进子项）
    group:   '<g transform="translate(2.571 2.571) scale(0.7857)" stroke-width="2.291"><rect x="3.6" y="5" width="5" height="5" rx="1.4" fill="currentColor" stroke="none"/><path d="M12 7.5h8.4"/><rect x="3.6" y="14" width="5" height="5" rx="1.4" fill="currentColor" stroke="none"/><path d="M12 16.5h8.4"/></g>',
    // v4.5.142: 拨盘展开按钮。双层图层（选一层 / 其下还有若干层），
    // 净空隙 +1.35 px（约 4.0 设备px），远高于 0.35 的糊合线。
    stack:   '<g transform="translate(3 3.6) scale(0.75)" stroke-width="2.4"><path d="M12 3.6 3.2 8.4 12 13.2l8.8-4.8z"/><path d="M3.2 14 12 18.8l8.8-4.8"/></g>',
    format:  '<g transform="translate(2.1 2.1) scale(0.825)" stroke-width="2.182"><path d="M4 6h16M4 12h10M4 18h13"/></g>',
    up:      '<g transform="translate(0.686 0.686) scale(0.9429)" stroke-width="1.909"><path d="M12 19V5"/><path d="M6.2 10.8 12 5l5.8 5.8"/></g>',
    down:    '<g transform="translate(0.686 0.686) scale(0.9429)" stroke-width="1.909"><path d="M12 5v14"/><path d="M17.8 13.2 12 19l-5.8-5.8"/></g>',
    // v4.5.126: 混排按钮（第二批第 2 步）
    top:     '<g transform="translate(2.1 2.1) scale(0.825)" stroke-width="2.182"><path d="M4.6 4h14.8"/><path d="M12 20V8.4"/><path d="M6.8 14.2 12 9l5.2 5.2"/></g>',
    bottom:  '<g transform="translate(2.1 2.1) scale(0.825)" stroke-width="2.182"><path d="M4.6 20H19.4"/><path d="M12 4v11.6"/><path d="M17.2 9.8 12 15l-5.2-5.2"/></g>',
    beside:  '<g transform="translate(2.1 2.1) scale(0.825)" stroke-width="2.182"><path d="M20 4.6v14.8"/><path d="M4 12h11.6"/><path d="M9.8 6.8 15 12l-5.2 5.2"/></g>',
    swap:    '<g transform="translate(2.571 2.571) scale(0.7857)" stroke-width="2.291"><path d="M8 20V4"/><path d="M3.6 8.4 8 4l4.4 4.4"/><path d="M16 4v16"/><path d="M20.4 15.6 16 20l-4.4-4.4"/></g>',
    // v4.5.128: 管理中心模块图标，原为 emoji（各平台字形不同且为彩色）
    // v4.5.131: 去掉圈内加号，20px 下过挤；放大镜本身已足够表意
    discovery:'<g transform="translate(2.378 2.378) scale(0.7952)" stroke-width="2.264"><circle cx="10.4" cy="10.4" r="6.6"/><path d="M15.3 15.3 20.4 20.4"/></g>',
    // v4.5.131: 罗盘指针 20px 下糊成一团，改清单 + 勾（方案即待办列表）
    plan:    '<g transform="translate(1.846 1.846) scale(0.8462)" stroke-width="2.127"><path d="M5.4 4.2h13.2v15.6H5.4z"/><path d="M8.6 9.6l1.8 1.8 3.6-3.6"/><path d="M8.6 15.2h6.8"/></g>',
    globe:   '<g transform="translate(2.791 2.791) scale(0.7674)" stroke-width="2.345"><circle cx="12" cy="12" r="8.6"/><path d="M3.4 12h17.2"/><path d="M12 3.4c2.4 2.6 3.6 5.5 3.6 8.6s-1.2 6-3.6 8.6c-2.4-2.6-3.6-5.5-3.6-8.6s1.2-6 3.6-8.6z"/></g>',
    // v4.5.131: 交叉扳手 20px 下认不出，且隐喻错（数据管理非工具），改数据库柱体
    tools:   '<g transform="translate(0.353 1.712) scale(0.9706)" stroke-width="1.855"><ellipse cx="12" cy="6.6" rx="6.8" ry="2.8"/><path d="M5.2 6.6v10.8c0 1.5 3 2.8 6.8 2.8s6.8-1.3 6.8-2.8V6.6"/><path d="M5.2 12c0 1.5 3 2.8 6.8 2.8s6.8-1.3 6.8-2.8"/></g>',
    logs:    '<g transform="translate(2.571 2.571) scale(0.7857)" stroke-width="2.291"><path d="M6.4 3.6h11.2v16.8H6.4z"/><path d="M9.4 8h5.2M9.4 12h5.2M9.4 16h3.2"/></g>',
    // v4.5.131: 调色板轮廓弧线过繁，20px 下成不规则疙瘩；改半明半暗圆（主题对比）
    palette: '<g transform="translate(2.571 2.571) scale(0.7857)" stroke-width="2.291"><circle cx="12" cy="12" r="8.4"/><path d="M12 3.6a8.4 8.4 0 0 1 0 16.8z" fill="currentColor" stroke="none"/></g>',
    // v4.5.131: 原三角 3.8–19.4，含线宽后中心 11.60，偏上；改为对称的 4.2–19.8，中心 12.0
    warning: '<g transform="translate(2.571 2.571) scale(0.7857)" stroke-width="2.291"><path d="M12 4.2 20.4 19.8H3.6z"/><path d="M12 10.2v4.2"/><circle cx="12" cy="17" r="1.15" fill="currentColor" stroke="none"/></g>',
    // v4.5.210: 站点列表范围切换。四宫格＝全部，右上格转 45°＝当前。
    // 两者共用同一组 scale/translate，三个方块逐像素对齐，切换时只有右上角在变。
    // 菱形不做 ÷√2 的尺寸补偿：缩进格内后同样粗细的描边压在更小的形上显得过重，
    // 且两个图标的方块位置会错开、切换网格跳动。现让菱形自然探出格外
    // （跨度 17.45 而非 16，超出 9%；先例：tools 的 scale 为 0.9706）。
    'scope-all':     '<g transform="translate(2.1 2.1) scale(0.825)" stroke-width="2.182"><rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/></g>',
    'scope-current': '<g transform="translate(2.1 2.1) scale(0.825)" stroke-width="2.182"><rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8" transform="rotate(45 16.5 7.5)"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/></g>'
  });

  function sfeIcon(name) {
    const body = SFE_ICON_PATHS[name];
    if (!body) return '';
    return '<svg class="sfe-svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"'
      + ' fill="none" stroke="currentColor" stroke-width="2.4"'
      + ' stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  }

  // v4.5.178: 运行期间保持屏幕常亮。熄屏后后台标签的定时器被降频/冻结，
  // 同页跑卡在 sleep、跨页跑接力断。脚本能做的只有不让屏幕熄。
  // 四条约束：需安全上下文（脚本的 match 覆盖全站，也会跑在 http 页面上，故静默容错）；
  // 申请时页面须可见；页面一隐藏锁自动释放；跨页跳转后锁丢失 ——
  // 后两条都由下面的 visibilitychange 重申覆盖。
  let sfeWakeLock = null;

  async function acquireWakeLock() {
    if (sfeWakeLock) return;
    if (!navigator.wakeLock || document.hidden) return;
    try {
      sfeWakeLock = await navigator.wakeLock.request('screen');
      sfeWakeLock.addEventListener('release', () => { sfeWakeLock = null; });
    } catch (err) { sfeWakeLock = null; }
  }

  function releaseWakeLock() {
    if (!sfeWakeLock) return;
    const lock = sfeWakeLock;
    sfeWakeLock = null;
    try { lock.release(); } catch (err) {}
  }

  // 运行开关的唯一入口：7 处赋值全部改走它，
  // 以后新增运行路径不会漏掉锁。
  function setRunning(value) {
    state.running = !!value;
    if (state.running) acquireWakeLock();
    else releaseWakeLock();
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function generateId(prefix) {
    return `${prefix || 'id'}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function normalizePath(path) {
    if (!path) return '/';
    if (/^https?:\/\//i.test(path)) return path;
    return path.startsWith('/') ? path : '/' + path;
  }

  function buildUrl(site, path) {
    const normalized = normalizePath(path);
    if (/^https?:\/\//i.test(normalized)) return normalized;
    return `https://${site.domain}${normalized}`;
  }

  function getCtxValue(ctx, key) {
    if (!key) return '';
    if (ctx && ctx.vars && Object.prototype.hasOwnProperty.call(ctx.vars, key)) return ctx.vars[key];
    const parts = String(key).split('.');
    let cur = ctx;
    for (const part of parts) cur = cur && cur[part];
    if (cur == null && ctx && ctx.vars) cur = ctx.vars[String(key).replace(/^vars\./, '')];
    return cur == null ? '' : cur;
  }

  function renderTemplate(value, ctx) {
    return String(value ?? '').replace(/\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g, (_, key) => String(getCtxValue(ctx, key)));
  }

  function renderTemplateDeep(value, ctx) {
    if (typeof value === 'string') return renderTemplate(value, ctx);
    if (Array.isArray(value)) return value.map(item => renderTemplateDeep(item, ctx));
    if (value && typeof value === 'object') {
      const out = {};
      Object.keys(value).forEach(k => { out[k] = renderTemplateDeep(value[k], ctx); });
      return out;
    }
    return value;
  }

  function stripText(html) {
    return String(html || '')
      .replace(/<\?xml[\s\S]*?\?>/gi, ' ')
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi, ' $1 ')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&#(\d+);/g, (_, n) => {
        try { return String.fromCharCode(Number(n)); } catch (err) { return ' '; }
      })
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractResponseBody(response) {
    if (!response) return '';
    if (typeof response.responseText === 'string') return response.responseText;
    if (typeof response.response === 'string') return response.response;
    if (response.responseXML) {
      try { return new XMLSerializer().serializeToString(response.responseXML); } catch (err) {}
    }
    return '';
  }

  function responseHeaderValue(response, name) {
    const headers = String(response && response.responseHeaders || '');
    const target = String(name || '').toLowerCase();
    const line = headers.split(/\r?\n/).find(row => row.toLowerCase().startsWith(target + ':'));
    return line ? line.slice(line.indexOf(':') + 1).trim() : '';
  }

  function decodeHtmlEntity(value) {
    return String(value || '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&#(\d+);/g, (_, n) => {
        try { return String.fromCharCode(Number(n)); } catch (err) { return _; }
      });
  }

  function getAttr(tag, name) {
    const re = new RegExp('\\s' + name + '\\s*=\\s*(["\\\'])([\\s\\S]*?)\\1', 'i');
    const m = String(tag || '').match(re);
    if (m) return decodeHtmlEntity(m[2]);
    const re2 = new RegExp('\\s' + name + '\\s*=\\s*([^\\s>]+)', 'i');
    const m2 = String(tag || '').match(re2);
    return m2 ? decodeHtmlEntity(m2[1]) : '';
  }

  function absoluteUrlMaybe(value, baseUrl, site) {
    const raw = String(value || '').trim();
    if (!raw) return '';
    try { return new URL(raw, baseUrl || `https://${site.domain}/`).href; }
    catch (err) { return raw; }
  }

  function compactLine(value, maxLen) {
    const text = String(value || '').replace(/\s+/g, ' ').trim();
    const limit = Number(maxLen || 180);
    return text.length > limit ? text.slice(0, limit - 1) + '…' : text;
  }

  function keywordMatches(haystack, keywords) {
    const text = String(haystack || '').toLowerCase();
    const list = (Array.isArray(keywords) ? keywords : []).map(v => String(v || '').trim()).filter(Boolean);
    if (!list.length) return true;
    return list.some(k => text.includes(k.toLowerCase()));
  }

  function inspectAnchors(html, baseUrl, site, keywords, limit, captureAll) {
    const out = [];
    const max = Number(limit || 8);
    const allMode = captureAll === true;
    const re = /<a\b([\s\S]*?)>([\s\S]*?)<\/a>/gi;
    let m;
    while ((m = re.exec(String(html || ''))) && out.length < max) {
      const openTag = '<a ' + m[1] + '>';
      const href = getAttr(openTag, 'href');
      const text = compactLine(stripText(m[2]), 120);
      const all = `${href} ${text} ${m[2]}`;
      if (!allMode && !keywordMatches(all, keywords)) continue;
      out.push({ text, href, url: absoluteUrlMaybe(href, baseUrl, site) });
    }
    return out;
  }

  function inspectForms(html, baseUrl, site, keywords, limit) {
    const out = [];
    const max = Number(limit || 5);
    const formRe = /<form\b([\s\S]*?)>([\s\S]*?)<\/form>/gi;
    let m;
    while ((m = formRe.exec(String(html || ''))) && out.length < max) {
      const openTag = '<form ' + m[1] + '>';
      const body = m[2] || '';
      const action = getAttr(openTag, 'action') || baseUrl || '/';
      const method = (getAttr(openTag, 'method') || 'GET').toUpperCase();
      const text = compactLine(stripText(body), 120);
      const inputSummary = [];
      const inputRe = /<(input|textarea|select)\b([\s\S]*?)(?:>|>[\s\S]*?<\/\1>)/gi;
      let im;
      while ((im = inputRe.exec(body)) && inputSummary.length < 12) {
        const tag = '<' + im[1] + ' ' + im[2] + '>';
        const name = getAttr(tag, 'name');
        if (!name) continue;
        const value = getAttr(tag, 'value');
        inputSummary.push(value ? `${name}=${compactLine(value, 60)}` : name);
      }
      const all = `${action} ${method} ${text} ${inputSummary.join(' ')}`;
      if (!keywordMatches(all, keywords) && !/formhash/i.test(all)) continue;
      out.push({ method, action, url: absoluteUrlMaybe(action, baseUrl, site), text, inputs: inputSummary });
    }
    return out;
  }

  function inspectContexts(source, keywords, radius, limit) {
    const out = [];
    const text = String(source || '');
    const max = Number(limit || 8);
    const r = Number(radius || 120);
    const seen = new Set();
    (Array.isArray(keywords) ? keywords : []).map(v => String(v || '').trim()).filter(Boolean).forEach(kw => {
      if (out.length >= max) return;
      const lower = text.toLowerCase();
      const idx = lower.indexOf(kw.toLowerCase());
      if (idx < 0) return;
      const start = Math.max(0, idx - r);
      const end = Math.min(text.length, idx + kw.length + r);
      const snippet = compactLine(text.slice(start, end), r * 2 + 60);
      if (seen.has(snippet)) return;
      seen.add(snippet);
      out.push({ keyword: kw, snippet });
    });
    return out;
  }

  const LOG_LIMIT = 300;
  const LOG_PROBLEM_STATUSES = new Set(['failed', 'error', 'login_required', 'manual_verify', 'verify_waiting', 'stopped', 'unknown']);
  const LOG_PROBLEM_LEVELS = new Set(['failed', 'error']);

  function fileStamp() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
  }

  // v4.5.101: 导出文件名单一真源。此前模板散在 10 个调用点，
  // 版本号有的带有的不带、备份那处还带的是 schema 版本、单站配置漏时间戳。
  function exportFileName(kind, ext, safeId) {
    const parts = ['siteflow', kind];
    if (safeId) parts.push(safeId);
    return `${parts.join('-')}-v${APP.version}-${fileStamp()}.${ext}`;
  }

  function redactSecretValue(value) {
    const raw = String(value || '');
    if (raw.length <= 8) return '****';
    return `${raw.slice(0, 4)}****${raw.slice(-4)}`;
  }

  function redactSensitiveText(value) {
    return String(value ?? '')
      .replace(/(formhash=)([a-z0-9_-]{6,})/gi, (_, p, v) => p + redactSecretValue(v))
      .replace(/(PHPSESSID=)([^&;\s]+)/gi, (_, p, v) => p + redactSecretValue(v))
      .replace(/\b(cookie|authorization|token|auth|password|pass|secret)\b(\s*[:=]\s*)([^&;\s]+)/gi, (_, k, sep, v) => `${k}${sep}${redactSecretValue(v)}`);
  }

  function compactLogText(value, maxLen) {
    const text = String(value ?? '').replace(/\r/g, '').trim();
    const limit = Number(maxLen || 1600);
    return text.length > limit ? text.slice(0, limit - 1) + '…' : text;
  }

  function displayTimeFromIso(iso) {
    try { return new Date(iso).toLocaleTimeString(); } catch (err) { return new Date().toLocaleTimeString(); }
  }

  function inferSiteForLog(message, meta) {
    if (meta && meta.site && typeof meta.site === 'object') return meta.site;
    if (meta && meta.siteId) return state.sites.find(site => site.id === meta.siteId) || null;
    const text = String(message || '');
    return (state.sites || []).find(site => {
      if (!site) return false;
      return (site.name && text.includes(site.name)) || (site.domain && text.includes(site.domain));
    }) || null;
  }

  function inferLogLevel(message, meta) {
    if (meta && meta.level) return String(meta.level);
    const text = String(message || '');
    if (/DRY-RUN|GET\s+https?:|POST\s+https?:|PUT\s+https?:|DELETE\s+https?:|PATCH\s+https?:/i.test(text)) return 'request';
    if (/失败|错误|超时|HTTP\s*[45]\d\d|不可用|找不到|异常|failed|error/i.test(text)) return 'error';
    if (/需要人工验证|人工验证|验证码|等待验证|需验证/i.test(text)) return 'verify';
    if (/已跳过|已停止|跳过|停止/i.test(text)) return 'warning';
    if (/成功|已完成|签到成功|恭喜|loaded|已创建/i.test(text)) return 'success';
    if (/LIVE-NAVIGATE|跳转|返回执行网页|续跑|恢复/i.test(text)) return 'navigate';
    return 'info';
  }

  function inferLogStatus(message, meta, level) {
    if (meta && meta.status) return String(meta.status);
    const text = String(message || '');
    if (/HTTP\s*[45]\d\d|失败|错误|超时|不可用|找不到|异常|failed|error/i.test(text)) return 'failed';
    if (/需要人工验证|人工验证|验证码|等待验证|需验证/i.test(text)) return 'verify_waiting';
    if (/已跳过|跳过/i.test(text)) return 'skipped';
    if (/已停止|停止/i.test(text)) return 'stopped';
    if (/成功|已完成|签到成功|恭喜/i.test(text)) return 'done';
    if (level === 'request' || level === 'navigate') return 'running';
    return 'running';
  }

  function normalizeLegacyLogEntry(entry, index) {
    if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
      const message = compactLogText(entry.message || entry.msg || entry.text || '', 1600);
      const detail = compactLogText(entry.detail || entry.extra || entry.data || '', 2400);
      const time = entry.time || entry.createdAt || nowIso();
      const level = String(entry.level || inferLogLevel(`${message}\n${detail}`, entry));
      const status = String(entry.status || inferLogStatus(`${message}\n${detail}`, entry, level));
      return Object.assign({}, entry, {
        id: entry.id || generateId('log'),
        time,
        displayTime: entry.displayTime || displayTimeFromIso(time),
        level,
        status,
        message,
        detail
      });
    }
    const raw = String(entry ?? '');
    const match = raw.match(/^\[([^\]]+)\]\s*([\s\S]*)$/);
    const messageAndDetail = match ? match[2] : raw;
    const lines = messageAndDetail.split(/\n/);
    const message = compactLogText(lines.shift() || '', 1600);
    const detail = compactLogText(lines.join('\n'), 2400);
    const level = inferLogLevel(raw, {});
    const status = inferLogStatus(raw, {}, level);
    return {
      id: generateId(`legacy_log_${index || 0}`),
      time: nowIso(),
      displayTime: match ? match[1] : displayTimeFromIso(nowIso()),
      siteId: '',
      siteName: '',
      group: '',
      level,
      status,
      phase: '',
      stepId: '',
      action: '',
      message,
      detail,
      legacy: true
    };
  }

  function normalizeLogList(logs) {
    return (Array.isArray(logs) ? logs : []).map(normalizeLegacyLogEntry).slice(0, LOG_LIMIT);
  }

  function isProblemLog(entry) {
    const normalized = normalizeLegacyLogEntry(entry);
    const text = `${normalized.status || ''} ${normalized.level || ''} ${normalized.message || ''} ${normalized.detail || ''}`;
    return LOG_PROBLEM_STATUSES.has(normalized.status) || LOG_PROBLEM_LEVELS.has(normalized.level) || /失败|错误|超时|HTTP\s*[45]\d\d|需要人工验证|等待验证|已停止|failed|error/i.test(text);
  }

  function formatLogText(logs, options = {}) {
    const list = normalizeLogList(logs);
    const selected = options.problemOnly ? list.filter(isProblemLog) : list;
    if (!selected.length) return options.problemOnly ? t('noProblemLogs') : t('noLogs');
    const redact = options.redact !== false;
    return selected.map(item => {
      const time = item.displayTime || displayTimeFromIso(item.time || nowIso());
      const siteName = item.siteName || item.site || 'System';
      const level = String(item.level || 'info').toUpperCase();
      const status = item.status ? `/${statusLabel(item.status)}` : '';
      const action = item.action ? ` ${item.action}` : '';
      const step = item.stepId ? ` #${item.stepId}` : '';
      const message = redact ? redactSensitiveText(item.message) : String(item.message || '');
      const detail = item.detail ? '\n' + (redact ? redactSensitiveText(item.detail) : String(item.detail || '')) : '';
      return `[${time}] [${siteName}] [${level}${status}]${action}${step} ${message}${detail}`;
    }).join('\n\n');
  }

  function formatLogJson(logs, options = {}) {
    const list = normalizeLogList(logs);
    const selected = options.problemOnly ? list.filter(isProblemLog) : list;
    const redact = options.redact !== false;
    const out = selected.map(item => {
      const copy = Object.assign({}, item);
      if (redact) {
        copy.message = redactSensitiveText(copy.message || '');
        copy.detail = redactSensitiveText(copy.detail || '');
      }
      return copy;
    });
    return JSON.stringify({
      app: APP.name,
      version: APP.version,
      exportedAt: nowIso(),
      redacted: redact,
      problemOnly: !!options.problemOnly,
      logs: out
    }, null, 2);
  }

  function getLoggerSettings() {
    state.settings.logger = Object.assign(structuredCloneSafe(DEFAULT_SETTINGS.logger), (state.settings && state.settings.logger) || {});
    return state.settings.logger;
  }

  function getLoggerMode() {
    const mode = getLoggerSettings().mode || 'normal';
    return ['normal', 'detail', 'debug'].includes(mode) ? mode : 'normal';
  }

  function loggerModeLabel(mode) {
    if (mode === 'debug') return t('logModeDebug');
    if (mode === 'detail') return t('logModeDetail');
    return t('logModeNormal');
  }

  function getLogsForCurrentMode(logs) {
    const mode = getLoggerMode();
    const list = normalizeLogList(logs);
    if (mode === 'debug') return list;
    if (mode === 'detail') return list.filter(item => item.level !== 'debug');
    return list.filter(item => item.level !== 'debug' && item.debugOnly !== true);
  }

  function countByStatus(items) {
    const counts = {};
    (items || []).forEach(item => {
      const status = item && item.status ? item.status : 'unknown';
      counts[status] = (counts[status] || 0) + 1;
    });
    return counts;
  }

  function buildRunSummaryText(summary) {
    const run = summary || {};
    const results = Array.isArray(run.results) ? sortRunResultsBySiteOrder(run.results) : [];
    const counts = run.counts || countByStatus(results);
    const lines = [
      `${APP.name} ${t('runResultTitle')}`,
      `${t('labelVersion')}${t('chipColon')}${APP.version}`,
      `${t('labelTime')}${t('chipColon')}${run.time ? new Date(run.time).toLocaleString() : ''}`,
      `${t('labelDuration')}${t('chipColon')}${formatDurationHuman(run.durationMs || 0)}`,
      `${t('labelSites')}${t('chipColon')}${results.length}`,
      `${t('labelSummary')}${t('chipColon')}${Object.entries(counts).map(([k, v]) => `${statusLabel(k)}${t('chipColon')}${v}`).join(' · ') || t('summaryNone')}`,
      ''
    ];
    results.forEach((r, index) => {
      lines.push(`${index + 1}. ${r.siteName || r.siteId || t('unknownSite')} · ${statusLabel(r.status)}`);
      if (r.domain) lines.push(`   ${t('labelDomain')}${t('chipColon')}${r.domain}`);
      const reward = formatReward(r.reward);
      if (reward) lines.push(`   ${t('labelReward')}${t('chipColon')}${reward}`);
      if (r.message) lines.push(`   ${t('labelMessage')}${t('chipColon')}${r.message}`);
    });
    return lines.join('\n');
  }

  function formatRunSummaryJson(summary) {
    return JSON.stringify({
      app: APP.name,
      version: APP.version,
      exportedAt: nowIso(),
      summary: summary || null
    }, null, 2);
  }

  function historyFilterSettings() {
    const logger = getLoggerSettings();
    return {
      group: logger.historyGroup || 'all',
      siteId: logger.historySiteId || 'all',
      status: logger.historyStatus || 'all',
      limit: logger.historyLimit || '100'
    };
  }

  function historyRunMatchesFilter(run, filter) {
    const results = Array.isArray(run && run.results) ? run.results : [];
    if (filter.group !== 'all' && !results.some(r => r && r.group === filter.group)) return false;
    if (filter.siteId !== 'all' && !results.some(r => r && r.siteId === filter.siteId)) return false;
    if (filter.status !== 'all' && !results.some(r => r && r.status === filter.status)) return false;
    return true;
  }

  function getFilteredHistoryWithIndex() {
    const filter = historyFilterSettings();
    const limit = filter.limit === 'all' ? Infinity : Math.max(1, Number(filter.limit || 100));
    const rows = [];
    (Array.isArray(state.history) ? state.history : []).forEach((run, index) => {
      if (rows.length >= limit) return;
      if (historyRunMatchesFilter(run, filter)) rows.push({ run, index });
    });
    return rows;
  }

  function getHistoryRunByIndex(index) {
    const n = Number(index);
    if (!Number.isFinite(n)) return null;
    return (Array.isArray(state.history) ? state.history : [])[n] || null;
  }

  function runSummaryCountsText(summary) {
    const results = Array.isArray(summary && summary.results) ? summary.results : [];
    const counts = (summary && summary.counts) || countByStatus(results);
    return Object.entries(counts).map(([k, v]) => `${statusLabel(k)}${t('chipColon')}${v}`).join(' · ') || t('dtNoResult');
  }

  function copyHistorySummary(index) {
    const summary = getHistoryRunByIndex(index);
    if (!summary) { showToast(t('historyNotFound')); return; }
    const text = buildRunSummaryText(summary);
    copyText(text).then(() => showToast(t('historySummaryCopied'))).catch(() => showToast(t('copyFailedRetry')));
  }

  function exportHistorySummaryJson(index) {
    const summary = getHistoryRunByIndex(index);
    if (!summary) { showToast(t('historyNotFound')); return; }
    downloadText(exportFileName('history', 'json'), formatRunSummaryJson(summary), 'application/json;charset=utf-8');
    showToast(t('historyJsonExported'));
  }

  function showHistoryRunSummary(index) {
    const summary = getHistoryRunByIndex(index);
    if (!summary) { showToast(t('historyNotFound')); return; }
    showRunSummary(summary, { preserveCurrentView: true });
  }

  function getSummaryResultForSite(siteId) {
    if (!state.activeRunSummary || !Array.isArray(state.activeRunSummary.results)) return null;
    return state.activeRunSummary.results.find(r => r && r.siteId === siteId) || null;
  }

  const Logger = {
    limit: LOG_LIMIT,
    normalizeList: normalizeLogList,
    add(message, data, meta = {}) {
      const base = (message && typeof message === 'object' && !Array.isArray(message)) ? Object.assign({}, message) : { message: String(message ?? '') };
      if (data != null && typeof data === 'object' && !Array.isArray(data)) meta = Object.assign({}, data, meta || {});
      else if (data != null) base.detail = String(data);
      meta = meta || {};
      const fullText = `${base.message || ''}\n${base.detail || ''}`;
      const site = inferSiteForLog(fullText, meta);
      const level = inferLogLevel(fullText, Object.assign({}, base, meta));
      const status = inferLogStatus(fullText, Object.assign({}, base, meta), level);
      const configuredLevel = String(base.level || meta.level || level);
      if (configuredLevel === 'debug' && getLoggerMode() !== 'debug') return null;
      const entry = {
        id: base.id || generateId('log'),
        time: base.time || nowIso(),
        displayTime: base.displayTime || new Date().toLocaleTimeString(),
        runId: base.runId || meta.runId || '',
        batchId: base.batchId || meta.batchId || '',
        siteId: base.siteId || meta.siteId || (site && site.id) || '',
        siteName: base.siteName || meta.siteName || (site && site.name) || '',
        domain: base.domain || meta.domain || (site && site.domain) || '',
        group: base.group || meta.group || (site && site.group) || '',
        level: configuredLevel,
        status: String(base.status || meta.status || status),
        debugOnly: !!(base.debugOnly || meta.debugOnly),
        phase: base.phase || meta.phase || '',
        stepId: base.stepId || meta.stepId || '',
        action: base.action || meta.action || '',
        message: compactLogText(base.message || '', 1600),
        detail: compactLogText(base.detail || base.extra || '', 2400),
        durationMs: base.durationMs || meta.durationMs || undefined
      };
      state.logs = normalizeLogList(state.logs);
      state.logs.unshift(entry);
      if (state.logs.length > this.limit) state.logs.length = this.limit;
      Store.set('logs', state.logs);
      return entry;
    },
    getProblemLogs() {
      return normalizeLogList(state.logs).filter(isProblemLog);
    },
    copyAll() {
      const text = formatLogText(state.logs);
      if (!normalizeLogList(state.logs).length) { showToast(t('noLogsToCopy')); return; }
      copyText(text).then(() => showToast(t('allLogsCopied'))).catch(() => showModal(t('copyFailedSelectManually'), `<pre class="sfe-pre">${escapeHtml(text)}</pre>`));
    },
    copyProblems() {
      const text = formatLogText(state.logs, { problemOnly: true });
      if (!this.getProblemLogs().length) { showToast(t('noProblemLogs')); return; }
      copyText(text).then(() => showToast(t('problemLogsCopied'))).catch(() => showModal(t('copyFailedSelectManually'), `<pre class="sfe-pre">${escapeHtml(text)}</pre>`));
    },
    exportTxt(problemOnly) {
      const list = problemOnly ? this.getProblemLogs() : normalizeLogList(state.logs);
      if (!list.length) { showToast(problemOnly ? t('noProblemLogsToExport') : t('noLogsToExport')); return; }
      const kind = problemOnly ? 'problem-logs' : 'logs';
      downloadText(exportFileName(kind, 'txt'), formatLogText(state.logs, { problemOnly: !!problemOnly }), 'text/plain;charset=utf-8');
      showToast(t('txtExported'));
    },
    exportJson(problemOnly) {
      const list = problemOnly ? this.getProblemLogs() : normalizeLogList(state.logs);
      if (!list.length) { showToast(problemOnly ? t('noProblemLogsToExport') : t('noLogsToExport')); return; }
      const kind = problemOnly ? 'problem-logs' : 'logs';
      downloadText(exportFileName(kind, 'json'), formatLogJson(state.logs, { problemOnly: !!problemOnly }), 'application/json;charset=utf-8');
      showToast(t('jsonExported'));
    },
    clear() {
      state.logs = [];
      Store.set('logs', state.logs);
      render();
      showToast(t('logsCleared'));
    }
  };

  function addLog(message, data, meta) {
    return Logger.add(message, data, meta);
  }

  function normalizeSite(input) {
    const site = structuredCloneSafe(input || {});
    site.id = site.id || site.siteId || generateId('site');
    site.name = String(site.name || site.siteName || site.domain || 'Unnamed Site');
    site.domain = String(site.domain || '').replace(/^https?:\/\//i, '').replace(/\/.*$/, '').trim();
    site.group = String(site.group || 'default');
    site.groupName = String(site.groupName || site.groupLabel || site.group || '默认');
    site.enabled = site.enabled !== false;
    if (site.order != null && Number.isFinite(Number(site.order))) site.order = Number(site.order);
    else if (site.order === null) delete site.order;
    site.flow = site.flow || { version: '4.0', steps: [] };
    site.flow.version = site.flow.version || '4.0';
    site.flow.steps = Array.isArray(site.flow.steps) ? site.flow.steps : [];
    site.schemaVersion = site.schemaVersion || '1.0';
    site.engineMinVersion = site.engineMinVersion || (site.flow && site.flow.engineMinVersion) || '4.2.9';
    site.configVersion = site.configVersion || (site.flow && site.flow.configVersion) || site.version || '4.2.9';
    site.author = site.author || 'IF';
    if (!site.siteType && site.flow && site.flow.siteType) site.siteType = site.flow.siteType;
    delete site.samples;   // v4.5.161: 样本功能已删，遗留数据一律剥掉
    if (!Array.isArray(site.requiresCapabilities) || !site.requiresCapabilities.length) {
      try { site.requiresCapabilities = inferSiteCapabilities(site); } catch (err) { site.requiresCapabilities = []; }
    }
    if (!site.riskLevel) {
      try { site.riskLevel = siteRiskLevel(site); } catch (err) { site.riskLevel = 'L0'; }
    }
    if (site.sideEffect == null && site.flow && site.flow.sideEffect != null) site.sideEffect = !!site.flow.sideEffect;
    return site;
  }

  function zeroRuntimePatternBuckets(patterns) {
    const buckets = { text: [], html: [], css: [], regex: [] };
    zeroPatterns(patterns).forEach(item => {
      const raw = String(item || '').trim();
      if (!raw) return;
      const lower = raw.toLowerCase();
      if (lower.startsWith('text:')) buckets.text.push(raw.slice(5).trim());
      else if (lower.startsWith('html:')) buckets.html.push(raw.slice(5).trim());
      else if (lower.startsWith('css:')) buckets.css.push(raw.slice(4).trim());
      else if (lower.startsWith('regex:')) buckets.regex.push(raw.slice(6).trim());
      else if (zeroPatternLooksRegex(raw)) buckets.regex.push(raw);
      else if (zeroPatternLooksHtml(raw)) buckets.html.push(raw);
      else buckets.text.push(raw);
    });
    return buckets;
  }

  function assignRuntimeRuleBuckets(rule, buckets, negative) {
    if (!rule || !buckets) return rule;
    const map = negative ? { text: 'notText', html: 'notHtml', css: 'notCss', regex: 'notRegex' } : { text: 'text', html: 'html', css: 'css', regex: 'regex' };
    Object.keys(map).forEach(key => {
      if (buckets[key] && buckets[key].length) rule[map[key]] = (rule[map[key]] || []).concat(buckets[key]);
    });
    return rule;
  }

  function zeroRuntimeRuleFromPatterns(patterns, absentPatterns, extra) {
    const rule = Object.assign({}, extra || {});
    assignRuntimeRuleBuckets(rule, zeroRuntimePatternBuckets(patterns), false);
    assignRuntimeRuleBuckets(rule, zeroRuntimePatternBuckets(absentPatterns), true);
    return rule;
  }

  function zeroPatternsLookLikeLogin(patterns) {
    return zeroPatterns(patterns).some(p => /登录|登入|請先登|请先登|login|sign\s*in/i.test(p));
  }

  function legacyZeroStatusRulesForRuntime(step) {
    if (!step || (!step.donePatterns && !step.pendingPatterns && !step.failurePatterns && !step.absentPatterns)) return [];
    const rules = [];
    if (zeroPatterns(step.failurePatterns).length) {
      rules.push(zeroRuntimeRuleFromPatterns(step.failurePatterns, '', {
        status: zeroPatternsLookLikeLogin(step.failurePatterns) ? 'login_required' : 'failed',
        message: t('matchedFailureRule')
      }));
    }
    if (zeroPatterns(step.donePatterns).length) {
      rules.push(zeroRuntimeRuleFromPatterns(step.donePatterns, step.absentPatterns, { status: 'done', message: t('matchedDoneRule') }));
    }
    return rules;
  }

  function getEffectiveMatchRules(step, ctx) {
    const base = Array.isArray(step && step.rules) ? step.rules : [];
    const legacyZeroRules = legacyZeroStatusRulesForRuntime(step);
    return base.concat(legacyZeroRules);
  }

  function getEffectiveExtractPatterns(step, ctx) {
    const base = [];
    if (Array.isArray(step && step.patterns)) base.push(...step.patterns.filter(Boolean));
    if (step && step.pattern) base.push(step.pattern);
    if (Array.isArray(step && step.rewardPatterns)) base.push(...step.rewardPatterns.filter(Boolean));
    const target = step && (step.target || 'var');
    if (target !== 'reward') return base;
    return base;
  }

  function rewardMetaForPattern(step, ctx, pattern) {
    return { name: step.name || t('reward'), unit: step.unit || '' };
  }

  function loadState() {
    state.sites = (Store.get('sites', []) || []).map(normalizeSite).filter(s => s.domain);
    state.storageDiagnostics = structuredCloneSafe(Store.diagnostics || {});
    state.settings = normalizeSettings(Store.get('settings', {}) || {});
    state.history = Store.get('history', []) || [];
    state.logs = Logger.normalizeList(Store.get('logs', []) || []);
    state.currentRun = normalizePersistedRunSession(Store.get('currentRun', null), state.sites);
    state.siteSyncRestorePoints = normalizeSiteSyncRestorePoints(Store.get('siteSyncRestorePoints', []) || []);
    Store.set('siteSyncRestorePoints', state.siteSyncRestorePoints);
    state.configDrafts = readStoredConfigDrafts();
    state.zeroOptionLibrary = readStoredZeroOptionLibrary();
    state.activeConfigDraftId = String(Store.get('activeConfigDraftId', '') || '');
    if (!state.activeConfigDraftId && state.configDrafts.length) state.activeConfigDraftId = state.configDrafts[0].id;
    if (state.activeConfigDraftId && !state.configDrafts.some(d => d.id === state.activeConfigDraftId) && state.configDrafts.length) state.activeConfigDraftId = state.configDrafts[0].id;
    if (state.currentRun && state.currentRun.__needsSave) {
      delete state.currentRun.__needsSave;
      saveCurrentRunSession();
    }
    Store.set('logs', state.logs);
  }

  function saveSites() {
    Store.set('sites', state.sites);
  }

  function verifySitesPersisted(expectedCount) {
    try {
      const saved = (Store.get('sites', []) || []).map(normalizeSite).filter(s => s.domain);
      return saved.length >= Number(expectedCount || 0);
    } catch (err) {
      return false;
    }
  }

  function siteOrderValue(site, fallbackIndex) {
    const n = Number(site && site.order);
    return Number.isFinite(n) ? n : (Number(fallbackIndex || 0) + 1) * 10;
  }

  function orderedSites(list) {
    return (list || state.sites || [])
      .map((site, index) => ({ site, index, order: siteOrderValue(site, index) }))
      .sort((a, b) => (a.order - b.order) || (a.index - b.index))
      .map(item => item.site);
  }

  function siteOrderIndexMap() {
    const map = new Map();
    orderedSites().forEach((site, index) => map.set(site.id, index));
    return map;
  }

  function sortRunResultsBySiteOrder(results) {
    const orderMap = siteOrderIndexMap();
    return (results || []).slice().sort((a, b) => {
      const ai = orderMap.has(a && a.siteId) ? orderMap.get(a.siteId) : 999999;
      const bi = orderMap.has(b && b.siteId) ? orderMap.get(b.siteId) : 999999;
      return ai - bi;
    });
  }

  function nextSiteOrder() {
    const values = (state.sites || []).map((site, index) => siteOrderValue(site, index)).filter(Number.isFinite);
    return (values.length ? Math.max(...values) : 0) + 10;
  }

  function applySiteOrderFromIds(ids) {
    const byId = new Map((state.sites || []).map(site => [site.id, site]));
    const seen = new Set();
    const sorted = [];
    (ids || []).forEach(id => {
      const site = byId.get(id);
      if (site && !seen.has(id)) {
        seen.add(id);
        sorted.push(site);
      }
    });
    orderedSites().forEach(site => {
      if (!seen.has(site.id)) sorted.push(site);
    });
    sorted.forEach((site, index) => { site.order = (index + 1) * 10; });
    state.sites = sorted;
    saveSites();
  }

  function saveSettings() {
    state.settings = normalizeSettings(state.settings);
    Store.set('settings', state.settings);
  }

  function normalizeSettings(input) {
    const settings = Object.assign(structuredCloneSafe(DEFAULT_SETTINGS), input || {});
    settings.runPlan = Object.assign(structuredCloneSafe(DEFAULT_SETTINGS.runPlan), settings.runPlan || {});
    settings.homeView = Object.assign(structuredCloneSafe(DEFAULT_SETTINGS.homeView), settings.homeView || {});
    settings.homeView.scope = ['plan', 'all'].includes(settings.homeView.scope) ? settings.homeView.scope : 'plan';
    settings.consoleMode = Object.assign(structuredCloneSafe(DEFAULT_SETTINGS.consoleMode), settings.consoleMode || {});
    settings.logger = Object.assign(structuredCloneSafe(DEFAULT_SETTINGS.logger), settings.logger || {});
    settings.appearance = Object.assign(structuredCloneSafe(DEFAULT_SETTINGS.appearance), settings.appearance || {});
    settings.advanced = Object.assign(structuredCloneSafe(DEFAULT_SETTINGS.advanced), settings.advanced || {});
    settings.advanced.allowPageScript = settings.advanced.allowPageScript === true;
    settings.advanced.allowTrustedScript = settings.advanced.allowTrustedScript === true;
    settings.advanced.warnOnImportScriptConfig = settings.advanced.warnOnImportScriptConfig !== false;
    // v4.4.8.10.13: parameterized appearance schema with low-risk card/list/site hover route extraction.
    // theme-route and visualStyle are retained as compatibility markers; appearanceEffect is the canonical effect field.
    if (settings.appearance.theme === 'auto') settings.appearance.theme = 'system';
    settings.appearance.theme = ['system', 'dark', 'light'].includes(settings.appearance.theme) ? settings.appearance.theme : 'dark';
    settings.appearance.language = ['zh-CN', 'en-US', 'auto'].includes(settings.appearance.language) ? settings.appearance.language : 'zh-CN';
    // v4.4.8.13.0 明暗收口:effect/tone/params 机制移除,旧字段一次性清除(任何旧值就近落 dark/light,由 theme 保留)。
    ['appearanceEffect', 'visualStyle', 'visualTone', 'visualToneCustom', 'appearanceParams'].forEach(key => { delete settings.appearance[key]; });
    return settings;
  }

  function getAppearanceSettings() {
    state.settings = normalizeSettings(state.settings);
    return state.settings.appearance;
  }

  function getAdvancedSettings() {
    state.settings = normalizeSettings(state.settings);
    return state.settings.advanced;
  }

  function resolveAppearanceTheme(theme) {
    const value = ['system', 'dark', 'light', 'auto'].includes(theme) ? theme : 'dark';
    if (value !== 'system' && value !== 'auto') return value;
    try {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    } catch (err) {
      return 'dark';
    }
  }


  function resolveAppearanceLanguage(language) {
    const value = ['zh-CN', 'en-US', 'auto'].includes(language) ? language : 'zh-CN';
    if (value !== 'auto') return value;
    const nav = String((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
    return nav.startsWith('en') ? 'en-US' : 'zh-CN';
  }

  function updateAppearanceClass() {
    const cfg = getAppearanceSettings();
    const root = document.getElementById('sfe-root');
    const resolved = resolveAppearance(cfg);
    const pipeline = buildTokenPipeline(resolved);
    if (root) {
      applyAppearanceAttributes(root, resolved, 'root');
      applyTokenPipelineVars(root, pipeline);
    }
    applyAppearanceAttributes(document.documentElement, resolved, 'document');
  }

  function appearanceThemeLabel(value) {
    return ({ system: t('followSystem'), auto: t('followSystem'), dark: t('darkTheme'), light: t('lightTheme') })[value] || t('darkTheme');
  }

  function appearanceLanguageLabel(value) {
    return ({ 'zh-CN': t('simplifiedChinese'), 'en-US': t('english'), auto: t('followBrowser') })[value] || t('simplifiedChinese');
  }

  // v4.4.8.13.0 冻结色板:原 tone 引擎在 clear 预设(全 100)下的确切输出,逐值相等,保证收口后像素不变。
  const FROZEN_TONE_VARS = {
    dark: {
      '--sfe-tone-header-open-bg': '#07111f',
      '--sfe-tone-header-open-border': 'rgba(226,232,240,.24)',
      '--sfe-tone-reward-bg': '#0f3f3d',
      '--sfe-tone-permission-on-bg': 'rgba(22,101,52,.24)',
      '--sfe-tone-permission-on-border': 'rgba(34,197,94,.35)',
      '--sfe-tone-permission-off-bg': 'rgba(127,29,29,.22)',
      '--sfe-tone-permission-off-border': 'rgba(239,68,68,.36)',
      '--sfe-tone-permission-warn-bg': 'rgba(120,53,15,.18)',
      '--sfe-tone-permission-warn-border': 'rgba(245,158,11,.36)',
      '--sfe-tone-confirm-warning-bg': 'rgba(120,53,15,.14)',
      '--sfe-tone-confirm-warning-border': 'rgba(245,158,11,.36)',
      '--sfe-tone-confirm-danger-bg': 'rgba(127,29,29,.18)',
      '--sfe-tone-confirm-danger-border': 'rgba(239,68,68,.42)',
      '--sfe-tone-bg': 'hsl(222 48% 8%)',
      '--sfe-tone-panel': 'hsl(222 48% 9%)',
      '--sfe-tone-panel-2': 'hsl(220 46% 11%)',
      '--sfe-tone-card': 'hsl(220 42% 14%)',
      '--sfe-tone-card-2': 'hsl(220 40% 16%)',
      '--sfe-tone-card-hover': 'hsl(218 38% 20%)',
      '--sfe-tone-control': 'hsl(217 34% 24%)',
      '--sfe-tone-control-hover': 'hsl(216 32% 30%)',
      '--sfe-tone-border': 'rgba(226,232,240,0.34)',
      '--sfe-tone-border-soft': 'rgba(226,232,240,0.24)',
      '--sfe-tone-text': 'hsl(214 32% 90%)',
      '--sfe-tone-strong': 'hsl(210 40% 95%)',
      '--sfe-tone-muted': 'hsl(214 28% 77%)',
      '--sfe-tone-pre-bg': 'hsl(222 50% 7%)',
      '--sfe-tone-tag-bg': 'hsl(217 33% 22%)',
      '--sfe-tone-tag-border': 'rgba(226,232,240,0.46)',
      '--sfe-tone-tag-text': 'hsl(213 36% 94%)',
      '--sfe-tone-success-bg': 'hsl(158 72% 17%)',
      '--sfe-tone-success-text': '#34d399',
      '--sfe-tone-done-bg': 'hsl(224 78% 20%)',
      '--sfe-tone-done-text': '#60a5fa',
      '--sfe-tone-failed-bg': 'hsl(0 78% 23%)',
      '--sfe-tone-failed-text': '#f87171',
      '--sfe-tone-wait-bg': 'hsl(36 80% 22%)',
      '--sfe-tone-wait-text': '#fbbf24',
      '--sfe-tone-action-primary-bg': 'hsl(217 91% 52%)',
      '--sfe-tone-action-primary-text': 'hsl(0 0% 100%)',
      '--sfe-tone-action-pending-bg': 'hsl(38 92% 50%)',
      '--sfe-tone-action-pending-text': 'hsl(26 84% 22%)',
      '--sfe-tone-action-danger-bg': 'hsl(0 63% 26%)',
      '--sfe-tone-action-danger-text': 'hsl(0 91% 76%)',
      '--sfe-ds-bg': 'hsl(222 48% 8%)',
      '--sfe-ds-canvas': 'hsl(222 48% 8%)',
      '--sfe-ds-panel': 'hsl(222 48% 9%)',
      '--sfe-ds-card': 'hsl(220 42% 14%)',
      '--sfe-ds-modal-body': 'hsl(220 42% 14%)',
      '--sfe-accent': 'hsl(210 40% 95%)',
      '--sfe-ds-card-hover': '#111827',
      '--sfe-ds-control': 'hsl(217 34% 24%)',
      '--sfe-ds-control-hover': 'hsl(216 32% 30%)',
      '--sfe-ds-control-pressed': 'hsl(217 34% 22%)',
      '--sfe-ds-list-hover': 'hsl(218 38% 20%)',
      '--sfe-ds-deep': 'hsl(222 50% 7%)',
      '--sfe-ds-text': 'hsl(214 32% 90%)',
      '--sfe-ds-text-strong': 'hsl(210 40% 95%)',
      '--sfe-ds-text-white': 'hsl(210 40% 95%)',
      '--sfe-ds-text-white-short': 'hsl(210 40% 95%)',
      '--sfe-ds-muted': 'hsl(214 28% 77%)',
      '--sfe-ds-muted-strong': 'hsl(214 30% 85%)',
      '--sfe-ds-line-white-08': 'rgba(226,232,240,0.24)',
      '--sfe-ds-line-white-10': 'rgba(226,232,240,0.27)',
      '--sfe-ds-line-white-12': 'rgba(226,232,240,0.34)',
      '--sfe-ds-line-white-14': 'rgba(226,232,240,0.37)',
      '--sfe-ds-line-slate-12': 'rgba(226,232,240,0.24)',
      '--sfe-ds-line-slate-14': 'rgba(226,232,240,0.27)',
      '--sfe-ds-line-slate-16': 'rgba(226,232,240,0.29)',
      '--sfe-ds-line-slate-18': 'rgba(226,232,240,0.34)',
      '--sfe-ds-line-slate-22': 'rgba(226,232,240,0.37)',
      '--sfe-ds-line-slate-24': 'rgba(226,232,240,0.39)',
      '--sfe-ds-line-slate-26': 'rgba(226,232,240,0.41)',
      '--sfe-ds-line-slate-28': 'rgba(226,232,240,0.43)',
      '--sfe-ds-line-slate-30': 'rgba(226,232,240,0.45)',
      '--sfe-surface-root': 'var(--sfe-ds-bg)',
      '--sfe-surface-canvas': 'var(--sfe-ds-canvas)',
      '--sfe-surface-panel': 'var(--sfe-ds-panel)',
      '--sfe-surface-card': 'var(--sfe-ds-card)',
      '--sfe-surface-control': 'var(--sfe-ds-control)',
      '--sfe-content-primary': 'var(--sfe-ds-text)',
      '--sfe-content-strong': 'var(--sfe-ds-text-strong)',
      '--sfe-content-muted': 'var(--sfe-ds-muted)',
      '--sfe-content-muted-strong': 'var(--sfe-ds-muted-strong)',
      '--sfe-line-default': 'var(--sfe-ds-line-white-08)',
      '--sfe-line-soft': 'var(--sfe-ds-line-slate-12)'
    },
    light: {
      '--sfe-tone-header-open-bg': '#ffffff',
      '--sfe-tone-header-open-border': 'rgba(15,23,42,.14)',
      '--sfe-tone-reward-bg': 'rgba(20,184,166,.16)',
      '--sfe-tone-permission-on-bg': 'rgba(34,197,94,.14)',
      '--sfe-tone-permission-on-border': 'rgba(22,101,52,.24)',
      '--sfe-tone-permission-off-bg': 'rgba(239,68,68,.13)',
      '--sfe-tone-permission-off-border': 'rgba(153,27,27,.22)',
      '--sfe-tone-permission-warn-bg': 'rgba(245,158,11,.17)',
      '--sfe-tone-permission-warn-border': 'rgba(146,64,14,.24)',
      '--sfe-tone-confirm-warning-bg': 'rgba(245,158,11,.08)',
      '--sfe-tone-confirm-warning-border': 'rgba(146,64,14,.24)',
      '--sfe-tone-confirm-danger-bg': 'rgba(239,68,68,.08)',
      '--sfe-tone-confirm-danger-border': 'rgba(153,27,27,.24)',
      '--sfe-tone-bg': 'hsl(210 35% 97%)',
      '--sfe-tone-panel': 'hsl(0 0% 99%)',
      '--sfe-tone-panel-2': 'hsl(210 35% 95%)',
      '--sfe-tone-card': 'hsl(0 0% 98%)',
      '--sfe-tone-card-2': 'hsl(210 35% 96%)',
      '--sfe-tone-card-hover': 'hsl(214 32% 91%)',
      '--sfe-tone-control': 'hsl(214 32% 94%)',
      '--sfe-tone-control-hover': 'hsl(214 30% 91%)',
      '--sfe-tone-border': 'rgba(15,23,42,0.34)',
      '--sfe-tone-border-soft': 'rgba(15,23,42,0.24)',
      '--sfe-tone-text': 'hsl(222 47% 15%)',
      '--sfe-tone-strong': 'hsl(224 55% 11%)',
      '--sfe-tone-muted': 'hsl(215 18% 44%)',
      '--sfe-tone-pre-bg': 'hsl(214 32% 94%)',
      '--sfe-tone-tag-bg': 'hsl(214 32% 92%)',
      '--sfe-tone-tag-border': 'rgba(15,23,42,0.46)',
      '--sfe-tone-tag-text': 'hsl(222 45% 25%)',
      '--sfe-tone-success-bg': 'rgba(34,197,94,0.14)',
      '--sfe-tone-success-text': '#166534',
      '--sfe-tone-done-bg': 'rgba(59,130,246,0.14)',
      '--sfe-tone-done-text': '#1d4ed8',
      '--sfe-tone-failed-bg': 'rgba(239,68,68,0.14)',
      '--sfe-tone-failed-text': '#991b1b',
      '--sfe-tone-wait-bg': 'rgba(245,158,11,0.18)',
      '--sfe-tone-wait-text': '#92400e',
      '--sfe-tone-action-primary-bg': 'hsl(217 91% 52%)',
      '--sfe-tone-action-primary-text': 'hsl(0 0% 100%)',
      '--sfe-tone-action-pending-bg': 'hsl(38 92% 50%)',
      '--sfe-tone-action-pending-text': 'hsl(26 84% 22%)',
      '--sfe-tone-action-danger-bg': 'hsl(0 72% 51%)',
      '--sfe-tone-action-danger-text': 'hsl(0 0% 100%)',
      '--sfe-ds-bg': 'hsl(210 35% 97%)',
      '--sfe-ds-canvas': 'hsl(210 35% 95%)',
      '--sfe-ds-panel': 'hsl(0 0% 99%)',
      '--sfe-ds-card': 'hsl(0 0% 98%)',
      '--sfe-ds-modal-body': 'hsl(210 35% 92%)',
      '--sfe-accent': 'hsl(217 91% 45%)',
      '--sfe-ds-card-hover': 'rgba(248,250,252,.98)',
      '--sfe-ds-control': 'hsl(214 30% 90%)',
      '--sfe-ds-control-hover': 'hsl(214 28% 86%)',
      '--sfe-ds-control-pressed': 'hsl(214 28% 82%)',
      '--sfe-ds-list-hover': 'hsl(214 32% 91%)',
      '--sfe-ds-deep': 'hsl(214 32% 94%)',
      '--sfe-ds-text': 'hsl(222 47% 15%)',
      '--sfe-ds-text-strong': 'hsl(224 55% 11%)',
      '--sfe-ds-text-white': '#ffffff',
      '--sfe-ds-text-white-short': '#fff',
      '--sfe-ds-muted': 'hsl(215 18% 44%)',
      '--sfe-ds-muted-strong': 'hsl(215 22% 32%)',
      '--sfe-ds-line-white-08': 'rgba(15,23,42,0.24)',
      '--sfe-ds-line-white-10': 'rgba(15,23,42,0.24)',
      '--sfe-ds-line-white-12': 'rgba(15,23,42,0.34)',
      '--sfe-ds-line-white-14': 'rgba(15,23,42,0.34)',
      '--sfe-ds-line-slate-12': 'rgba(15,23,42,0.24)',
      '--sfe-ds-line-slate-14': 'rgba(15,23,42,0.24)',
      '--sfe-ds-line-slate-16': 'rgba(15,23,42,0.34)',
      '--sfe-ds-line-slate-18': 'rgba(15,23,42,0.34)',
      '--sfe-ds-line-slate-22': 'rgba(15,23,42,0.38)',
      '--sfe-ds-line-slate-24': 'rgba(15,23,42,0.40)',
      '--sfe-ds-line-slate-26': 'rgba(15,23,42,0.42)',
      '--sfe-ds-line-slate-28': 'rgba(15,23,42,0.44)',
      '--sfe-ds-line-slate-30': 'rgba(15,23,42,0.46)',
      '--sfe-surface-root': 'var(--sfe-ds-bg)',
      '--sfe-surface-canvas': 'var(--sfe-ds-canvas)',
      '--sfe-surface-panel': 'var(--sfe-ds-panel)',
      '--sfe-surface-card': 'var(--sfe-ds-card)',
      '--sfe-surface-control': 'var(--sfe-ds-control)',
      '--sfe-content-primary': 'var(--sfe-ds-text)',
      '--sfe-content-strong': 'var(--sfe-ds-text-strong)',
      '--sfe-content-muted': 'var(--sfe-ds-muted)',
      '--sfe-content-muted-strong': 'var(--sfe-ds-muted-strong)',
      '--sfe-line-default': 'var(--sfe-ds-line-slate-18)',
      '--sfe-line-soft': 'var(--sfe-ds-line-slate-12)'
    }
  };

  function visualToneCssVars(cfg) {
    const appearance = cfg || getAppearanceSettings();
    return FROZEN_TONE_VARS[resolveAppearanceTheme(appearance.theme) === 'light' ? 'light' : 'dark'];
  }

  const UI_KERNEL_PORTAL_TOKEN_NAMES = [
    '--sfe-text',
    '--sfe-text-strong',
    '--sfe-muted',
    '--sfe-floating-bg',
    '--sfe-floating-bg-raised',
    '--sfe-floating-border',
    '--sfe-floating-item-hover',
    '--sfe-floating-item-active',
    '--sfe-floating-text',
    '--sfe-floating-text-strong',
    '--sfe-floating-text-muted',
    '--sfe-floating-danger-text',
    '--sfe-floating-disabled-text',
    '--sfe-floating-shadow',
    '--sfe-ds-bg',
    '--sfe-ds-canvas',
    '--sfe-ds-panel',
    '--sfe-ds-card',
    '--sfe-ds-control',
    '--sfe-ds-control-hover',
    '--sfe-ds-text',
    '--sfe-ds-text-strong',
    '--sfe-ds-text-white',
    '--sfe-ds-muted',
    '--sfe-ds-line-slate-18',
    '--sfe-ds-line-slate-12',
    '--sfe-ds-accent-blue',
    '--sfe-ds-accent-blue-12',
    '--sfe-ds-accent-blue-18',
    '--sfe-ui-radius-card',
    '--sfe-ui-radius-control',
    '--sfe-ui-radius-choice',
    '--sfe-ui-blur-card',
    '--sfe-ui-blur-control',
    '--sfe-ui-surface-bg',
    '--sfe-ui-surface-hover',
    '--sfe-ui-surface-border',
    '--sfe-ui-notice-bg',
    '--sfe-ui-notice-border',
    '--sfe-ui-subsurface-bg',
    '--sfe-ui-subsurface-border',
    '--sfe-ui-control-bg',
    '--sfe-ui-control-border',
    '--sfe-ui-search-bg',
    '--sfe-ui-search-border',
    '--sfe-ui-search-divider',
    '--sfe-ui-search-text',
    '--sfe-ui-search-placeholder',
    '--sfe-ui-search-icon',
    '--sfe-ui-search-segment-hover',
    '--sfe-ui-search-focus-ring',
    '--sfe-ui-search-filter-bg',
    '--sfe-ui-search-filter-border',
    '--sfe-ui-search-filter-shadow',
    '--sfe-ui-choice-bg',
    '--sfe-ui-choice-hover',
    '--sfe-ui-choice-selected',
    '--sfe-ui-choice-border',
    '--sfe-ui-divider-border',
    '--sfe-ui-shadow-card',
    '--sfe-ui-floating-bg',
    '--sfe-ui-floating-surface',
    '--sfe-ui-floating-border',
    '--sfe-ui-floating-shadow',
    '--sfe-ui-floating-item-hover',
    '--sfe-ui-floating-item-active',
    '--sfe-ui-floating-item-border',
    '--sfe-ui-floating-text',
    '--sfe-ui-floating-text-strong',
    '--sfe-ui-floating-text-muted',
    '--sfe-ui-floating-danger-text',
    '--sfe-ui-floating-disabled-text',
    '--sfe-ui-floating-disabled-opacity',
    '--sfe-ui-info-bg',
    '--sfe-ui-info-bg-strong',
    '--sfe-ui-info-border',
    '--sfe-ui-info-text',
    '--sfe-ui-info-text-strong',
    '--sfe-ui-info-muted',
    '--sfe-ui-info-code-bg',
    '--sfe-ui-readonly-bg',
    '--sfe-ui-readonly-border',
    '--sfe-ui-readonly-text',
    '--sfe-ui-readonly-muted',
    '--sfe-ui-code-bg',
    '--sfe-ui-code-border',
    '--sfe-ui-code-text',
    '--sfe-ui-code-muted',
    '--sfe-appearance-background',
    '--sfe-appearance-blur',
    '--sfe-appearance-blur-px',
    '--sfe-appearance-opacity',
    '--sfe-appearance-card-effect'
  ];

  function legacyRouteCompatibility(resolved) {
    const r = resolved || resolveAppearance();
    return {
      enabled: UI_KERNEL.legacyRouteCompatibility,
      themeRoute: r.themeRoute,
      note: 'Compatibility marker only; new UI work must use canonical appearance tokens and component contracts.'
    };
  }

  function resolveAppearance(cfg) {
    const appearance = cfg || getAppearanceSettings();
    const themeSettingRaw = ['system', 'dark', 'light', 'auto'].includes(appearance.theme) ? appearance.theme : 'dark';
    const themeSetting = themeSettingRaw === 'auto' ? 'system' : themeSettingRaw;
    const theme = resolveAppearanceTheme(themeSetting);
    const themeRoute = theme === 'light' ? 'light-solid' : 'dark-solid';
    return {
      kernelVersion: UI_KERNEL.version,
      tokenVersion: UI_KERNEL.tokenVersion,
      source: appearance,
      themeSetting,
      theme,
      mode: theme,
      themeRoute,
      language: resolveAppearanceLanguage(appearance.language),
      languageSetting: appearance.language,
      legacy: {
        route: themeRoute,
        routeCompatibility: UI_KERNEL.legacyRouteCompatibility
      }
    };
  }

  function buildTokenPipeline(resolved) {
    const r = resolved || resolveAppearance();
    return {
      kernelVersion: UI_KERNEL.version,
      tokenVersion: UI_KERNEL.tokenVersion,
      resolved: r,
      visualToneVars: visualToneCssVars(r.source),
      portalTokenNames: UI_KERNEL_PORTAL_TOKEN_NAMES.slice(),
      componentContracts: componentContractSummary(),
      legacy: legacyRouteCompatibility(r)
    };
  }

  function applyAppearanceAttributes(target, resolved, scope = 'root') {
    if (!target) return;
    const r = resolved || resolveAppearance();
    if (scope === 'document') {
      target.dataset.sfeTheme = r.theme;
      target.dataset.sfeThemeSetting = r.themeSetting;
      target.dataset.sfeThemeRoute = r.themeRoute;
      target.dataset.sfeThemeTokenVersion = UI_KERNEL.tokenVersion;
      target.dataset.sfeUiKernel = UI_KERNEL.status;
      target.dataset.sfeComponentContractVersion = UI_KERNEL.componentContractVersion;
      target.dataset.sfeLang = r.language;
      return;
    }
    if (scope === 'portal') {
      target.setAttribute('data-sfe-theme', r.theme);
      target.setAttribute('data-sfe-theme-route', r.themeRoute);
      target.setAttribute('data-sfe-ui-kernel', UI_KERNEL.status);
      target.setAttribute('data-sfe-component-contract-version', UI_KERNEL.componentContractVersion);
      return;
    }
    target.dataset.theme = r.theme;
    target.dataset.themeSetting = r.themeSetting;
    target.dataset.themeRoute = r.themeRoute;
    target.dataset.themeTokenVersion = UI_KERNEL.tokenVersion;
    target.dataset.uiKernel = UI_KERNEL.status;
    target.dataset.componentContractVersion = UI_KERNEL.componentContractVersion;
    target.dataset.lang = r.language;
    target.dataset.langSetting = r.languageSetting;
  }

  function applyTokenPipelineVars(target, pipeline) {
    if (!target || !pipeline) return;
    Object.keys(pipeline.visualToneVars || {}).forEach(name => target.style.setProperty(name, pipeline.visualToneVars[name]));
  }

  function copyPortalTokens(layer, root, options = {}) {
    if (!layer || !root) return;
    const resolved = resolveAppearance();
    const pipeline = buildTokenPipeline(resolved);
    applyAppearanceAttributes(layer, resolved, 'portal');
    if (options.floating) layer.setAttribute('data-sfe-floating', options.floating);
    if (options.portal) layer.setAttribute('data-sfe-portal', options.portal);
    try {
      const cs = window.getComputedStyle(root);
      pipeline.portalTokenNames.forEach(name => {
        const value = cs.getPropertyValue(name);
        if (value && value.trim()) layer.style.setProperty(name, value.trim());
      });
    } catch (err) {}
  }

  function t(key, vars) {
    const lang = resolveAppearanceLanguage((state.settings && state.settings.appearance && state.settings.appearance.language) || 'zh-CN');
    const dict = I18N[lang] || I18N['zh-CN'];
    const fallback = I18N['zh-CN'] || {};
    let value = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : fallback[key];
    if (value == null) value = key;
    if (vars && typeof vars === 'object') {
      Object.keys(vars).forEach(name => {
        value = String(value).replace(new RegExp('\\{' + name + '\\}', 'g'), String(vars[name]));
      });
    }
    return String(value);
  }

  function statusLabel(status) {
    const key = 'status_' + String(status || 'unknown');
    const label = t(key);
    return label === key ? (STATUS[status] || status || t('status_unknown')) : label;
  }

  function normalizeConsoleUrl(url) {
    try {
      const u = new URL(String(url || ''), location.href);
      u.hash = '';
      return u.href;
    } catch (err) {
      return '';
    }
  }

  function getConsoleModeSettings() {
    state.settings.consoleMode = Object.assign(structuredCloneSafe(DEFAULT_SETTINGS.consoleMode), state.settings.consoleMode || {});
    // v4.5.300: 同 Consora，控制台模式一直开着（没有停用开关；设置里那张卡片已删，只从脚本菜单设）。
    state.settings.consoleMode.enabled = true;
    // v4.5.208: 原有「检测到 example.com 就回填默认值」的兼容已去掉 ——
    // 默认值现在是空串，回填等于把 url 清掉，反而会抹掉使用者填过的值。
    return state.settings.consoleMode;
  }

  // v4.5.287: 在 Iris（安卓 App）里，SiteFlow 有自己的页面（Iris 首页上它的图标）：那就是控制台，
  // 全屏打开主界面，不显示启动按钮；✕ 关掉这一页回 Iris 首页（v4.5.291）。状态栏和手势条的高度由
  // Iris 告诉（GM_info.iris.top / bottom，CSS px）：顶栏从状态栏下面开始，内容照常滚到状态栏底下。
  function irisHome() {
    try {
      return typeof GM_info === 'object' && GM_info && GM_info.scriptHandler === 'Iris' && !!(GM_info.iris && GM_info.iris.home);
    } catch (err) { return false; }
  }

  function isConsolePage() {
    if (irisHome()) return true;
    const cfg = getConsoleModeSettings();
    if (!cfg.enabled || !cfg.url) return false;
    return comparableUrl(location.href) === comparableUrl(cfg.url);
  }

  function getRunOriginUrl() {
    const cfg = getConsoleModeSettings();
    if (cfg.enabled && cfg.url) return normalizeConsoleUrl(cfg.url);
    return location.href;
  }

  function updateConsoleModeClass() {
    const active = isConsolePage();
    const root = document.getElementById('sfe-root');
    if (root) root.classList.toggle('sfe-console-mode', active);
    document.documentElement.classList.toggle('sfe-console-active', active);
    if (document.body) document.body.classList.toggle('sfe-console-active', active);
    updateAppearanceClass();
  }

  function saveHistory() {
    Store.set('history', state.history.slice(0, 1000));
  }

  function getGroups() {
    const map = new Map();
    orderedSites().forEach(site => {
      if (!map.has(site.group)) map.set(site.group, { id: site.group, name: site.groupName || site.group });
    });
    return Array.from(map.values());
  }

  function getSiteResult(site) {
    return site.lastResult || { status: 'unknown', message: t('notRunYet') };
  }

  // v4.5.87: 跳过信号。runDefaultPlan 用 Promise.race 等它，实现步骤内中断 ——
  // JS 无法真正取消 Promise，被放弃的 runSite 仍在后台跑，但 state.skipSiteId 已置，
  // 它会在下一个步骤边界自行 break；其返回值因不再被 await 而自然丢弃。
  const skipWaiters = new Map();

  function waitForSkipSignal(siteId) {
    const key = String(siteId || '');
    return new Promise(resolve => { skipWaiters.set(key, resolve); });
  }

  function clearSkipWaiter(siteId) {
    skipWaiters.delete(String(siteId || ''));
  }

  function requestSkipSite(siteId) {
    const key = String(siteId || '');
    if (!key || !state.running) return;
    if (String(state.skipSiteId || '') === key) return;
    state.skipSiteId = key;
    const site = state.sites.find(item => item && item.id === key);
    addLog(t('siteSkippedManually', { name: site ? site.name : key }), null, { site, level: 'info', status: 'skipped', phase: 'skip' });
    showToast(t('skippedSite', { name: site ? site.name : key }));
    const resolve = skipWaiters.get(key);
    if (resolve) { skipWaiters.delete(key); resolve('skipped'); }
    renderHomeIfVisible();
  }

  // v4.5.89: 跳过 = 步骤边界检查（在 FlowEngine.runSite 内，三条路径共享）
  // + 本函数的竞速（覆盖卡在步骤内部、永远到不了下一个边界的情形）。
  // 4.5.87 只把竞速内联在 runDefaultPlan 里，导致跨页跳转后由 resumeBatchRun 接手时
  // 真卡死跳不掉 —— 而「跳到目标页卡死」恰是最需要跳过的场景。故抽为共用函数，
  // runDefaultPlan / resumeBatchRun / runSingleSite 三处统一调用，避免再漏。
  //
  // 返回 { result, skipped }。skipped 为真时调用方应跳过 handleManualVerifyIfNeeded ——
  // 站点已被放弃，不该再走人工验证重试。
  async function runSiteWithSkip(site, options) {
    let skipped = false;
    const result = await Promise.race([
      FlowEngine.runSite(site, options),
      waitForSkipSignal(site.id).then(() => { skipped = true; return makeSkippedResult(site); })
    ]);
    clearSkipWaiter(site.id);
    if (String(state.skipSiteId || '') === String(site.id)) state.skipSiteId = '';
    return { result, skipped };
  }

  function makeSkippedResult(site) {
    return Object.assign(makeNotRunResult(site, t('rsSkippedManually')), { status: 'skipped' });
  }

  function makeNotRunResult(site, message) {
    return {
      siteId: site && site.id || '',
      siteName: site && site.name || '',
      domain: site && site.domain || '',
      group: site && site.group || '',
      groupName: site && (site.groupName || site.group) || '',
      status: 'not_run',
      message: message || t('notRunThisRound'),
      reward: null,
      manualVerify: null,
      verifyUrl: '',
      steps: [],
      vars: {},
      raw: '',
      durationMs: 0,
      time: nowIso()
    };
  }

  function normalizePersistedRunSession(run, sites) {
    if (!run || typeof run !== 'object') return null;
    const siteMap = new Map((Array.isArray(sites) ? sites : []).map(site => [site.id, site]));
    const siteIds = Array.isArray(run.siteIds) ? run.siteIds.filter(id => id && (!siteMap.size || siteMap.has(id))) : [];
    const rawResults = run.results && typeof run.results === 'object' ? run.results : {};
    const results = {};
    Object.keys(rawResults).forEach(siteId => {
      const result = rawResults[siteId];
      if (!result || typeof result !== 'object') return;
      const id = result.siteId || siteId;
      if (!id || (siteMap.size && !siteMap.has(id))) return;
      results[id] = Object.assign({}, result, { siteId: id });
      if (!siteIds.includes(id)) siteIds.push(id);
    });
    const normalized = {
      id: run.id || generateId('run'),
      mode: run.mode || 'batch',
      startedAt: Number(run.startedAt || Date.now()),
      finishedAt: run.finishedAt || 0,
      siteIds,
      results,
      finished: run.finished === true,
      activeSiteId: run.activeSiteId || '',
      activeSiteName: run.activeSiteName || ''
    };
    if (!normalized.finished) {
      // v4.2.8.11: page lifecycle events are not run commands.
      // Refresh, browser close/reopen, panel open, storage reconcile, and detail views
      // must restore the persisted state exactly instead of marking any site stopped,
      // not-run, done, or failed. A site state changes only when an explicit command
      // targets that site.
      normalized.lifecyclePreserved = true;
    }
    return normalized;
  }

  function saveCurrentRunSession() {
    try {
      Store.set('currentRun', state.currentRun ? structuredCloneSafe(state.currentRun) : null);
    } catch (err) {}
  }

  function startCurrentRunSession(sites, runId, startedAt, seedResults, mode) {
    markRunStarted();
    state.currentRun = {
      id: runId || generateId('run'),
      mode: mode || 'batch',
      startedAt: startedAt || Date.now(),
      siteIds: Array.isArray(sites) ? sites.map(site => site && site.id).filter(Boolean) : [],
      results: {},
      finished: false,
      activeSiteId: '',
      activeSiteName: ''
    };
    (Array.isArray(seedResults) ? seedResults : []).forEach(result => setCurrentRunResult(result, { silentSave: true }));
    saveCurrentRunSession();
  }

  function startSingleRunScope(site, runId, startedAt) {
    // v4.2.8.10: single-site test runs must be scoped to the selected site.
    // Keep the existing per-site status table anchored, only mark the selected
    // site as active/running, and let setCurrentRunResult() replace that site's
    // result after the run completes. Batch runs still use startCurrentRunSession()
    // and may reset all planned enabled sites.
    if (!site) return;
    if (!state.currentRun || typeof state.currentRun !== 'object') {
      markRunStarted();
      state.currentRun = {
        id: runId || generateId('single'),
        mode: 'single',
        startedAt: startedAt || Date.now(),
        siteIds: [],
        results: {},
        finished: false,
        activeSiteId: '',
        activeSiteName: ''
      };
    } else {
      state.currentRun.id = runId || state.currentRun.id || generateId('single');
      state.currentRun.mode = state.currentRun.mode === 'batch' ? 'mixed' : (state.currentRun.mode || 'single');
      state.currentRun.startedAt = state.currentRun.startedAt || startedAt || Date.now();
      state.currentRun.finished = false;
      state.currentRun.finishedAt = 0;
      state.currentRun.interrupted = false;
      if (!state.currentRun.results || typeof state.currentRun.results !== 'object') state.currentRun.results = {};
      if (!Array.isArray(state.currentRun.siteIds)) state.currentRun.siteIds = Object.keys(state.currentRun.results || {});
    }
    if (!state.currentRun.siteIds.includes(site.id)) state.currentRun.siteIds.push(site.id);
    state.currentRun.activeSiteId = site.id || '';
    state.currentRun.activeSiteName = site.name || '';
    saveCurrentRunSession();
  }

  function setCurrentRunActiveSite(site) {
    if (!state.currentRun || !site) return;
    state.currentRun.activeSiteId = site.id || '';
    state.currentRun.activeSiteName = site.name || '';
    saveCurrentRunSession();
  }

  function setCurrentRunResult(result, options) {
    if (!result || !result.siteId) return;
    if (!state.currentRun) {
      markRunStarted();
      state.currentRun = { id: generateId('run'), mode: 'single', startedAt: Date.now(), siteIds: [], results: {}, finished: false, activeSiteId: '', activeSiteName: '' };
    }
    if (!state.currentRun.results) state.currentRun.results = {};
    state.currentRun.results[result.siteId] = result;
    if (!state.currentRun.siteIds.includes(result.siteId)) state.currentRun.siteIds.push(result.siteId);
    if (state.currentRun.activeSiteId === result.siteId) {
      state.currentRun.activeSiteId = '';
      state.currentRun.activeSiteName = '';
    }
    if (!options || !options.silentSave) saveCurrentRunSession();
  }

  function finishCurrentRunSession() {
    if (state.currentRun) {
      state.currentRun.finished = true;
      state.currentRun.finishedAt = Date.now();
      state.currentRun.activeSiteId = '';
      state.currentRun.activeSiteName = '';
      saveCurrentRunSession();
    }
  }

  function isSiteInCurrentRunScope(site) {
    if (!site || !state.currentRun || typeof state.currentRun !== 'object') return true;
    const ids = Array.isArray(state.currentRun.siteIds) ? state.currentRun.siteIds.filter(Boolean) : [];
    if (!ids.length) return true;
    return ids.includes(site.id);
  }

  function makeOutOfScopeRunResult(site) {
    return {
      siteId: site && site.id || '',
      siteName: site && site.name || '',
      domain: site && site.domain || '',
      group: site && site.group || '',
      groupName: site && (site.groupName || site.group) || '',
      status: 'idle',
      message: t('outOfRunScope'),
      reward: null,
      manualVerify: null,
      verifyUrl: '',
      steps: [],
      vars: {},
      raw: '',
      durationMs: 0,
      time: nowIso(),
      outOfScope: true
    };
  }

  function getCurrentRunResult(site) {
    if (!site) return { status: 'not_run', message: t('notRunThisRound') };
    const current = state.currentRun && state.currentRun.results ? state.currentRun.results[site.id] : null;
    if (current) return current;
    if (!isSiteInCurrentRunScope(site)) return site.lastResult || makeOutOfScopeRunResult(site);
    return makeNotRunResult(site);
  }

  function getAnchoredRunResult(site) {
    if (!site) return null;
    const current = state.currentRun && state.currentRun.results ? state.currentRun.results[site.id] : null;
    if (current) return current;
    if (!isSiteInCurrentRunScope(site)) return site.lastResult || null;
    return site.lastResult || null;
  }

  function formatReward(reward) {
    if (!reward || reward.value == null || reward.value === '') return '';
    const value = reward.value;
    const numeric = Number(value);
    const unit = reward.unit || reward.name || '';
    if (Number.isFinite(numeric)) {
      const displayValue = String(value);
      const prefix = numeric >= 0 ? '+' : '';
      return `${prefix}${displayValue} ${unit}`.trim();
    }
    return `${value} ${unit}`.trim();
  }

  function normalizeRunTimeValue(value) {
    if (!value && value !== 0) return null;
    if (typeof value === 'number' && Number.isFinite(value)) return new Date(value);
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function pad2(value) {
    return String(value).padStart(2, '0');
  }

  function formatRunDateTimeFull(value) {
    const date = normalizeRunTimeValue(value);
    if (!date) return '';
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
  }

  // v4.5.169: 首页状态概览的「最近运行」日期。取所有站点 lastRunAt 中最晚的一个。
  // 归一沿用 normalizeRunTimeValue（已处理数字/字符串/非法值），不新写解析。
  // 从未运行过返回空串，调用方据此整个标签不渲染。
  // v4.5.171: 任何运行动作都记一次时间。不依赖任何站点级字段 ——
  // 169 读 lastRunAt（全库无写入点）、170 读 lastResult（只有跑完才有），
  // 单站、中途停止、失败、跳过都取不到值。此处改为全局时间戳。
  function markRunStarted() {
    if (!state.settings || typeof state.settings !== 'object') return;
    state.settings.lastRunAt = Date.now();
    Store.set('settings', state.settings);
  }

  function latestRunDateText() {
    const date = normalizeRunTimeValue(state.settings && state.settings.lastRunAt);
    if (!date) return '';
    const d = date;
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function formatRunDateTimeShort(value) {
    const date = normalizeRunTimeValue(value);
    if (!date) return '';
    return `${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
  }

  function runResultTimeValue(result) {
    if (!result || typeof result !== 'object') return '';
    return result.time || result.finishedAt || result.endTime || result.startedAt || '';
  }

  function formatDurationHuman(ms) {
    const n = Number(ms);
    if (!Number.isFinite(n) || n < 0) return '';
    if (n === 0) return '0 ms';
    if (n < 1000) return `${Math.round(n)} ms`;
    if (n < 60000) {
      const seconds = n / 1000;
      const precision = seconds < 10 ? 1 : 0;
      const text = seconds.toFixed(precision).replace(/\.0$/, '');
      if (Number(text) >= 60) return t('durMinutes', { n: 1 });
      return t('durSeconds', { n: text });
    }
    const totalMinutes = Math.floor(n / 60000);
    if (totalMinutes >= 60) {
      const hours = Math.floor(totalMinutes / 60);
      const restMinutes = totalMinutes % 60;
      return restMinutes ? t('durHoursMinutes', { h: hours, m: restMinutes })
        : t('durHours', { n: hours });
    }
    if (totalMinutes >= 10) return t('durMinutes', { n: totalMinutes });
    const seconds = Math.round((n % 60000) / 1000);
    return seconds ? t('durMinutesSeconds', { m: totalMinutes, s: seconds })
      : t('durMinutes', { n: totalMinutes });
  }

  function shouldShowRunTime(result) {
    if (!result || !runResultTimeValue(result)) return false;
    return !['not_run', 'unknown'].includes(String(result.status || ''));
  }

  function formatRecentRunLine(result) {
    if (!result) return t('notRunYet');
    const parts = [statusLabel(result.status)];
    const reward = formatReward(result.reward);
    if (reward) parts.push(reward);
    if (shouldShowRunTime(result)) {
      const shortTime = formatRunDateTimeShort(runResultTimeValue(result));
      if (shortTime) parts.push(shortTime);
    }
    return parts.join(' · ');
  }

  function isSideEffectSite(site) {
    return !!(site && (site.sideEffect === true || site.sideEffect === 'true' || (site.flow && (site.flow.sideEffect === true || site.flow.sideEffect === 'true'))));
  }

  function sideEffectLabel(site) {
    if (!isSideEffectSite(site)) return '';
    return String(site.sideEffectLabel || site.sideEffectName || t('capSideEffect'));
  }

  function sideEffectDescription(site) {
    if (!isSideEffectSite(site)) return '';
    return String(site.sideEffectDescription || t('dtSideEffectDefault'));
  }

  function httpRequest(options) {
    const opts = options || {};
    return new Promise((resolve, reject) => {
      if (typeof GM_xmlhttpRequest !== 'function') {
        reject(new Error(t('errGmUnavailable')));
        return;
      }
      GM_xmlhttpRequest({
        method: opts.method || 'GET',
        url: opts.url,
        headers: opts.headers || undefined,
        data: opts.data == null ? undefined : opts.data,
        timeout: opts.timeout || 15000,
        responseType: opts.responseType || 'text',
        overrideMimeType: opts.overrideMimeType || 'text/plain; charset=utf-8',
        anonymous: false,
        onload: response => resolve(response),
        onerror: err => reject(new Error(err && err.error ? err.error : t('errRequestFailed'))),
        ontimeout: () => reject(new Error(t('errRequestTimeout')))
      });
    });
  }

  function httpGet(url) {
    return httpRequest({ method: 'GET', url });
  }

  function actionHandlerName(action) {
    return String(action || '').replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
  }


  function scriptActionKindFromName(action) {
    const name = String(action || '');
    if (name === 'pageScript' || name === 'page-script' || name === 'liveEval' || name === 'live-eval') return 'pageScript';
    if (name === 'trustedScript' || name === 'trusted-script') return 'trustedScript';
    return '';
  }

  function collectScriptActions(obj, found = [], path = 'config', depth = 0) {
    if (!obj || depth > 32) return found;
    if (Array.isArray(obj)) {
      obj.forEach((item, index) => collectScriptActions(item, found, `${path}[${index}]`, depth + 1));
      return found;
    }
    if (typeof obj !== 'object') return found;
    const action = obj.action || obj.type;
    const kind = scriptActionKindFromName(action);
    if (kind) {
      found.push({ kind, action: String(action || ''), id: String(obj.id || obj.name || ''), path });
    }
    Object.keys(obj).forEach(key => {
      const value = obj[key];
      if (value && typeof value === 'object') collectScriptActions(value, found, `${path}.${key}`, depth + 1);
    });
    return found;
  }

  function scriptRiskSummaryForSites(sites) {
    const found = [];
    (Array.isArray(sites) ? sites : []).forEach(site => {
      const entries = collectScriptActions(site && site.flow ? site.flow : site, [], `site:${site && (site.name || site.domain) || 'unknown'}`);
      entries.forEach(entry => found.push(Object.assign({ siteName: site && site.name || '', domain: site && site.domain || '' }, entry)));
    });
    const pageScriptCount = found.filter(item => item.kind === 'pageScript').length;
    const trustedScriptCount = found.filter(item => item.kind === 'trustedScript').length;
    return { found, pageScriptCount, trustedScriptCount, total: found.length };
  }

  function getScriptActionSettings(ctx) {
    const site = (ctx && ctx.site) || {};
    const flow = site.flow || {};
    const siteScript = site.scriptActions || {};
    const flowScript = flow.scriptActions || {};
    return { site, flow, siteScript, flowScript };
  }

  function isScriptActionAllowed(kind, step, ctx) {
    const cfg = getScriptActionSettings(ctx);
    const site = cfg.site;
    const flow = cfg.flow;
    const siteScript = cfg.siteScript;
    const flowScript = cfg.flowScript;
    const advanced = getAdvancedSettings();
    const genericAllowed = step.trusted === true || step.scriptRiskAccepted === true || step.allowScriptActions === true || flow.allowScriptActions === true || flow.scriptRiskAccepted === true || site.allowScriptActions === true || site.scriptRiskAccepted === true || siteScript.enabled === true || siteScript.riskAccepted === true || flowScript.enabled === true || flowScript.riskAccepted === true;
    if (kind === 'pageScript') {
      if (advanced.allowPageScript !== true) return false;
      return genericAllowed || step.allowPageScript === true || flow.allowPageScript === true || site.allowPageScript === true || siteScript.allowPageScript === true || flowScript.allowPageScript === true;
    }
    if (kind === 'trustedScript') {
      if (advanced.allowTrustedScript !== true) return false;
      return genericAllowed || step.allowTrustedScript === true || flow.allowTrustedScript === true || flow.trustedScript === true || site.allowTrustedScript === true || siteScript.allowTrustedScript === true || flowScript.allowTrustedScript === true;
    }
    return genericAllowed;
  }

  function scriptCodeHash(code) {
    const str = String(code || '');
    let hash = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }

  function scriptActionBlockedMessage(kind) {
    const label = kind === 'pageScript' ? t('sabPageScript') : (kind === 'trustedScript' ? t('sabTrustedScript') : kind);
    return t('sabBlocked', { label });
  }

  function normalizeTrustedScriptResult(value, step, ctx) {
    if (value == null) return ActionRuntime.stepResult(step, 'success', t('tsDone'));
    if (typeof value === 'string') return ActionRuntime.stepResult(step, 'success', value);
    if (value && typeof value === 'object') {
      if (value.vars && typeof value.vars === 'object') Object.assign(ctx.vars, value.vars);
      if (value.page && typeof value.page === 'object') {
        ctx.page = Object.assign({}, ctx.page || {}, value.page);
        if (ctx.page.raw && !ctx.page.text) ctx.page.text = stripText(ctx.page.raw);
        if (ctx.page.html && !ctx.page.raw) ctx.page.raw = ctx.page.html;
      }
      if (value.reward) ctx.result.reward = value.reward;
      if (value.status && value.finish) {
        ctx.result.status = value.status;
        ctx.result.message = value.message || STATUS[value.status] || String(value.status);
      }
      return ActionRuntime.stepResult(step, value.status || 'success', value.message || t('tsDone'), value.finish === true, { goto: value.goto || value.next || '', returned: value });
    }
    return ActionRuntime.stepResult(step, 'success', t('tsReturned', { value: String(value) }));
  }

  function encodeBody(data, ctx) {
    if (data == null) return undefined;
    if (typeof data === 'string') return renderTemplate(data, ctx);
    if (data && typeof data === 'object') {
      const rendered = renderTemplateDeep(data, ctx);
      return Object.keys(rendered).map(k => `${encodeURIComponent(k)}=${encodeURIComponent(rendered[k] == null ? '' : rendered[k])}`).join('&');
    }
    return String(data);
  }

  function updatePageFromResponse(ctx, response, requestedUrl, method) {
    const raw = extractResponseBody(response);
    const finalUrl = response.finalUrl || requestedUrl;
    const text = stripText(raw);
    const contentType = responseHeaderValue(response, 'content-type');
    // v4.5.34: 保留原始响应头，供 extract 以 source: 'page.headers' 提取
    // (如从 Set-Cookie 取 csrftoken —— 后台运行读不到目标站 document.cookie)。
    const responseHeaders = String(response && response.responseHeaders || '');
    ctx.page = { url: finalUrl, status: response.status, html: raw, text, raw, responseText: raw, contentType, headers: responseHeaders };
    const lines = [`${method || 'GET'} ${requestedUrl}`, `HTTP ${response.status} ${finalUrl}`];
    if (contentType) lines.push(`CONTENT-TYPE: ${contentType}`);
    // v4.5.34: 只记录响应头「名称」，不记录取值 —— 头里可能含 Set-Cookie / 授权令牌，
    // 而运行详情会被导出。名称已足够判断某个头是否存在。
    const headerNames = responseHeaders.split(/\r?\n/)
      .map(row => row.slice(0, row.indexOf(':')).trim())
      .filter(Boolean);
    if (headerNames.length) lines.push(`HEADERS: ${headerNames.join(', ')}`);
    lines.push(`TEXT: ${text.slice(0, 4000)}`);
    const rawHead = String(raw || '').slice(0, 500);
    if (raw && (text.length === 0 || /<!\[CDATA\[|<root|<\?xml/i.test(rawHead))) {
      lines.push(`RAW: ${String(raw).slice(0, 4000)}`);
    }
    ctx.rawParts.push(lines.join('\n'));
  }

  const SELF_UI_SNAPSHOT_SELECTORS = [
    '#sfe-root',
    '.sfe-modal',
    '.sfe-choice-sheet-layer',
    '.sfe-run-menu-portal',
    '.sfe-toast',
    '[data-sfe]',
    'script',
    'style'
  ];

  function cleanCurrentDocumentSnapshot() {
    let html = '';
    let text = '';
    const removed = [];
    try {
      const source = document.documentElement || document.body;
      if (!source) return { html: '', text: '', removed: [], cleanedSelfUi: true };
      const clone = source.cloneNode(true);
      SELF_UI_SNAPSHOT_SELECTORS.forEach(sel => {
        try {
          clone.querySelectorAll(sel).forEach(node => {
            removed.push(sel);
            node.remove();
          });
        } catch (_) {}
      });
      html = clone.outerHTML || '';
      text = String(clone.textContent || stripText(html));
    } catch (err) {
      html = document.documentElement ? document.documentElement.outerHTML : '';
      text = String(document.body && document.body.innerText || stripText(html));
    }
    return { html, text, removed: Array.from(new Set(removed)), cleanedSelfUi: true };
  }

  function liveCurrentDocumentPage(contentType) {
    const cleaned = cleanCurrentDocumentSnapshot();
    const html = String(cleaned.html || '');
    const text = String(cleaned.text || stripText(html));
    return {
      url: location.href,
      status: 200,
      html,
      text,
      raw: html,
      responseText: html,
      contentType: contentType || 'text/html; live-current-document',
      cleanedSelfUi: true,
      removedSelectors: cleaned.removed || []
    };
  }

  function updatePageFromCurrentDocument(ctx, contentType, label) {
    ctx.page = liveCurrentDocumentPage(contentType);
    const lines = [label || 'LIVE-CURRENT-DOCUMENT', `URL ${ctx.page.url}`, `TEXT: ${ctx.page.text.slice(0, 4000)}`];
    if (ctx.page.removedSelectors && ctx.page.removedSelectors.length) {
      lines.splice(2, 0, `CLEANED-SFE-UI: ${ctx.page.removedSelectors.join(', ')}`);
    }
    ctx.rawParts.push(lines.join('\n'));
    return ctx.page;
  }

  function getSourceText(source, ctx) {
    const page = ctx.page || {};
    const key = source || 'page.text';
    if (key === 'page.html' || key === 'html') return String(page.html || '');
    if (key === 'page.raw' || key === 'raw' || key === 'page.responseText' || key === 'responseText') return String(page.raw || page.responseText || page.html || '');
    if (key === 'page.contentType' || key === 'contentType') return String(page.contentType || '');
    // v4.5.34: 响应头源。注意其中可能含 Set-Cookie，提取结果请只写入 vars 后用于请求头，
    // 不要提取进 message/reward 等会出现在日志或导出里的字段。
    if (key === 'page.headers' || key === 'headers' || key === 'responseHeaders') return String(page.headers || '');
    if (key === 'page.url' || key === 'url') return String(page.url || '');
    if (key === 'page.status' || key === 'status') return String(page.status || '');
    if (key.startsWith('vars.')) return String(ctx.vars[key.slice(5)] ?? '');
    return String(page.text || '');
  }

  const ActionRuntime = {
    async execute(step, ctx) {
      const action = step.action;
      if (!action) return this.stepResult(step, 'failed', t('actMissingAction'), true);
      const handler = this[action] || this[actionHandlerName(action)];
      if (!handler) return this.stepResult(step, 'failed', t('actUnknownAction', { action: action }), true);
      return handler.call(this, step, ctx);
    },

    stepResult(step, status, message, finish, data) {
      return { stepId: step.id || '', action: step.action || '', status, message: message || '', finish: !!finish, data: data || {} };
    },

    // v4.5.277: 开新标签读页面，控制台不跳转（说明见 maybeServeTabRead 上方）
    async tabRead(step, ctx) {
      const path = renderTemplate(step.path || step.url || '/', ctx);
      const url = buildUrl(ctx.site, path);
      if (typeof GM_openInTab !== 'function') {
        return this.stepResult(step, 'failed', t('trNoOpenInTab'), true);
      }
      const token = generateId('tr');
      const timeoutMs = Math.max(5000, Number(step.timeoutMs || step.timeout || 45000));
      tabReadSet('tabReadReq:' + token, { token, url, origin: new URL(url, location.href).origin, createdAt: Date.now(), expiresAt: Date.now() + timeoutMs });
      const target = new URL(url, location.href);
      target.hash = TAB_READ_HASH + token;
      addLog(t('trOpening', { url: url }), null, { site: ctx.site, level: 'request', status: 'running', phase: 'step', stepId: step.id || '', action: 'tabRead', batchId: ctx.options && ctx.options.batchId });
      let handle = null;
      try { handle = GM_openInTab(target.href, { active: true, insert: true, setParent: true }); } catch (err) { handle = null; }
      const deadline = Date.now() + timeoutMs;
      let got = null;
      while (Date.now() < deadline && !state.stopRequested) {
        const res = tabReadGet('tabReadRes:' + token);
        if (res && res.token === token) { got = res; break; }
        await sleep(400);
      }
      tabReadSet('tabReadReq:' + token, null);
      tabReadSet('tabReadRes:' + token, null);
      try { if (handle && typeof handle.close === 'function') handle.close(); } catch (err) {}
      if (!got) {
        const msg = state.stopRequested ? t('trStopped') : t('trTimeout', { sec: Math.round(timeoutMs / 1000), url: url });
        ctx.result.status = 'failed';
        ctx.result.message = msg;
        return this.stepResult(step, 'failed', msg, true);
      }
      ctx.page = {
        url: got.url,
        status: 200,
        html: String(got.html || ''),
        text: String(got.text || ''),
        raw: String(got.html || ''),
        responseText: String(got.html || ''),
        contentType: 'text/html; tab-read',
        cleanedSelfUi: true,
        removedSelectors: []
      };
      ctx.rawParts.push(`TAB-READ ${url}\nURL ${got.url}\nTEXT: ${String(got.text || '').slice(0, 4000)}`);
      return this.stepResult(step, 'success', t('trRead', { url: got.url }));
    },

    // v4.5.301: 真实标签受控动作。与 tabRead 共用一次性 GM 通信，但不把
    // Cloudflare/验证码本身自动化：目标表单未出现时只等待用户在真实标签完成验证。
    // 表单出现后才按配置写入字段并触发站点原生 submit；绝不回落到 this.request/GM_xmlhttpRequest。
    async tabAction(step, ctx) {
      const path = renderTemplate(step.path || step.url || '/', ctx);
      const url = buildUrl(ctx.site, path);
      if (typeof GM_openInTab !== 'function') {
        return this.stepResult(step, 'failed', t('taNoOpenInTab'), true);
      }
      const token = generateId('ta');
      const timeoutMs = Math.max(10000, Number(step.timeoutMs || step.timeout || 300000));
      const renderedData = renderTemplateDeep(step.data || step.fields || {}, ctx);
      const req = {
        token,
        url,
        origin: new URL(url, location.href).origin,
        formSelector: String(step.formSelector || 'form'),
        submitSelector: String(step.submitSelector || ''),
        data: renderedData && typeof renderedData === 'object' ? renderedData : {},
        createMissingFields: step.createMissingFields === true,
        omitEmptyFields: Array.isArray(step.omitEmptyFields) ? step.omitEmptyFields.map(String) : [],
        resultWaitMs: Math.max(300, Number(step.resultWaitMs || 2200)),
        createdAt: Date.now(),
        expiresAt: Date.now() + timeoutMs,
        stage: 'waiting'
      };
      tabReadSet('tabActionReq:' + token, req);
      const target = new URL(url, location.href);
      target.hash = TAB_ACTION_HASH + token;
      addLog(t('taOpening', { url: url }), null, { site: ctx.site, level: 'request', status: 'running', phase: 'step', stepId: step.id || '', action: 'tabAction', batchId: ctx.options && ctx.options.batchId });
      let handle = null;
      try { handle = GM_openInTab(target.href, { active: true, insert: true, setParent: true }); } catch (err) { handle = null; }
      const deadline = Date.now() + timeoutMs;
      let got = null;
      while (Date.now() < deadline && !state.stopRequested) {
        const res = tabReadGet('tabActionRes:' + token);
        if (res && res.token === token) { got = res; break; }
        await sleep(400);
      }
      tabReadSet('tabActionReq:' + token, null);
      tabReadSet('tabActionRes:' + token, null);
      try { if (handle && typeof handle.close === 'function') handle.close(); } catch (err) {}
      if (!got) {
        const msg = state.stopRequested ? t('taStopped') : t('taTimeout', { sec: Math.round(timeoutMs / 1000), url: url });
        ctx.result.status = 'failed';
        ctx.result.message = msg;
        return this.stepResult(step, 'failed', msg, true);
      }
      if (got.ok !== true) {
        const msg = String(got.message || t('taActionFailed'));
        ctx.result.status = 'failed';
        ctx.result.message = msg;
        return this.stepResult(step, 'failed', msg, true);
      }
      ctx.page = {
        url: got.url || url,
        status: 200,
        html: String(got.html || ''),
        text: String(got.text || ''),
        raw: String(got.html || ''),
        responseText: String(got.html || ''),
        contentType: 'text/html; tab-action',
        cleanedSelfUi: true,
        removedSelectors: []
      };
      ctx.rawParts.push(`TAB-ACTION ${url}\nURL ${ctx.page.url}\nTEXT: ${String(ctx.page.text || '').slice(0, 4000)}`);
      return this.stepResult(step, 'success', t('taDone', { url: ctx.page.url }));
    },

    async open(step, ctx) {
      const path = renderTemplate(step.path || step.url || '/', ctx);
      const url = buildUrl(ctx.site, path);
      addLog(`GET ${url}`, null, { site: ctx.site, level: 'request', status: 'running', phase: 'step', stepId: step.id || '', action: 'open', batchId: ctx.options && ctx.options.batchId });
      const response = await httpGet(url);
      updatePageFromResponse(ctx, response, url, 'GET');
      if (response.status >= 400 && step.allowHttpError !== true) {
        ctx.result.status = 'failed';
        ctx.result.message = `HTTP ${response.status}`;
        return this.stepResult(step, 'failed', `HTTP ${response.status}`, true);
      }
      return this.stepResult(step, 'success', t('actOpened', { url: ctx.page.url }));
    },

    async request(step, ctx) {
      const method = String(step.method || 'GET').toUpperCase();
      const path = renderTemplate(step.path || step.url || '/', ctx);
      const url = buildUrl(ctx.site, path);
      const headers = renderTemplateDeep(step.headers || {}, ctx);
      const data = encodeBody(step.body != null ? step.body : step.data, ctx);
      const reqHeaders = Object.assign({}, headers);
      if (data != null && !Object.keys(reqHeaders).some(k => k.toLowerCase() === 'content-type')) {
        reqHeaders['Content-Type'] = step.contentType || 'application/x-www-form-urlencoded; charset=UTF-8';
      }
      if (step.dryRun === true) {
        const bodyText = data == null ? '' : `\nBODY: ${String(data).slice(0, 1000)}`;
        const msg = `DRY-RUN ${method} ${url}${bodyText}`;
        addLog(msg, null, { site: ctx.site, level: 'request', status: 'skipped', phase: 'step', stepId: step.id || '', action: 'request', batchId: ctx.options && ctx.options.batchId });
        ctx.page = { url, status: 0, html: msg, text: msg, raw: msg, responseText: msg, contentType: 'text/plain; dry-run' };
        ctx.rawParts.push(msg);
        return this.stepResult(step, 'skipped', t('actDryRunRequest', { method: method, url: url }), false, { dryRun: true, url, method, body: data || '' });
      }
      addLog(`${method} ${url}`, null, { site: ctx.site, level: 'request', status: 'running', phase: 'step', stepId: step.id || '', action: 'request', batchId: ctx.options && ctx.options.batchId });
      const response = await httpRequest({ method, url, headers: reqHeaders, data, timeout: Number(step.timeout || 15000) });
      updatePageFromResponse(ctx, response, url, method);
      if (response.status >= 400 && step.allowHttpError !== true) {
        ctx.result.status = 'failed';
        ctx.result.message = `HTTP ${response.status}`;
        return this.stepResult(step, 'failed', `HTTP ${response.status}`, true);
      }
      return this.stepResult(step, 'success', `${method} ${response.status}`);
    },

    async submit(step, ctx) {
      const merged = Object.assign({ method: 'POST' }, step);
      return this.request(merged, ctx);
    },

    async privilegedGet(step, ctx) {
      const merged = Object.assign({}, step, { action: 'request', method: 'GET' });
      const label = step.sideEffectLabel || t('actPrivGetLabel');
      addLog(`${label}${t('chipColon')}${step.path || step.url || '/'}`, null, { site: ctx.site, level: 'request', status: 'running', phase: 'step', stepId: step.id || '', action: 'privileged-get', batchId: ctx.options && ctx.options.batchId });
      const result = await this.request(merged, ctx);
      result.action = 'privileged-get';
      if (result.status === 'success') result.message = result.message.replace(/^GET /, t('capPrivilegedGet') + ' ');
      return result;
    },

    async privilegedPost(step, ctx) {
      const merged = Object.assign({}, step, { action: 'request', method: 'POST' });
      const label = step.sideEffectLabel || t('actPrivPostLabel');
      addLog(`${label}${t('chipColon')}${step.path || step.url || '/'}`, null, { site: ctx.site, level: 'request', status: 'running', phase: 'step', stepId: step.id || '', action: 'privileged-post', batchId: ctx.options && ctx.options.batchId });
      const result = await this.request(merged, ctx);
      result.action = 'privileged-post';
      if (result.status === 'success') result.message = result.message.replace(/^POST /, t('capPrivilegedPost') + ' ');
      return result;
    },

    async trustedScript(step, ctx) {
      if (!isScriptActionAllowed('trustedScript', step, ctx)) {
        const msg = scriptActionBlockedMessage('trustedScript');
        ctx.result.status = 'failed';
        ctx.result.message = msg;
        addLog(msg, null, { site: ctx.site, level: 'warning', status: 'failed', phase: 'trustedScript', stepId: step.id || '', action: 'trustedScript', highRisk: true, batchId: ctx.options && ctx.options.batchId });
        return this.stepResult(step, 'failed', msg, true, { highRisk: true, blocked: true });
      }
      const code = String(step.code || step.script || step.run || '');
      if (!code.trim()) return this.stepResult(step, 'failed', t('hrMissingCode', { kind: 'trustedScript', fields: 'code/script/run' }), true);
      const hash = scriptCodeHash(code);
      const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
      const api = {
        app: APP,
        site: ctx.site,
        vars: ctx.vars,
        page: ctx.page,
        result: ctx.result,
        rawParts: ctx.rawParts,
        location,
        document,
        window,
        unsafeWindow: (typeof unsafeWindow !== 'undefined' ? unsafeWindow : window),
        httpRequest,
        httpGet,
        buildUrl: path => buildUrl(ctx.site, renderTemplate(path, ctx)),
        renderTemplate: value => renderTemplate(value, ctx),
        sleep,
        stripText,
        addLog: message => addLog(message, null, { site: ctx.site, level: 'debug', status: 'running', phase: 'trustedScript', stepId: step.id || '', action: 'trustedScript', highRisk: true, codeHash: hash, batchId: ctx.options && ctx.options.batchId })
      };
      ctx.rawParts.push(`TRUSTED-SCRIPT ${step.id || ''}
${t('hrStepNative', { kind: 'trustedScript' })}
${t('hrSite', { name: ctx.site.name, domain: ctx.site.domain })}
${t('hrCodeLen', { n: code.length })}
${t('hrCodeHash', { hash: hash })}`);
      addLog(t('hrLog', { kind: 'trustedScript', id: step.id || '', hash: hash }), null, { site: ctx.site, level: 'warning', status: 'running', phase: 'trustedScript', stepId: step.id || '', action: 'trustedScript', highRisk: true, codeHash: hash, batchId: ctx.options && ctx.options.batchId });
      const fn = new AsyncFunction('ctx', 'api', 'site', 'vars', 'page', 'result', 'unsafeWindow', 'GM_xmlhttpRequest', code);
      const returned = await fn(ctx, api, ctx.site, ctx.vars, ctx.page, ctx.result, api.unsafeWindow, (typeof GM_xmlhttpRequest !== 'undefined' ? GM_xmlhttpRequest : undefined));
      return normalizeTrustedScriptResult(returned, Object.assign({}, step, { action: 'trustedScript' }), ctx);
    },

    async pageScript(step, ctx) {
      if (!isScriptActionAllowed('pageScript', step, ctx)) {
        const msg = scriptActionBlockedMessage('pageScript');
        ctx.result.status = 'failed';
        ctx.result.message = msg;
        addLog(msg, null, { site: ctx.site, level: 'warning', status: 'failed', phase: 'pageScript', stepId: step.id || '', action: 'pageScript', highRisk: true, batchId: ctx.options && ctx.options.batchId });
        return this.stepResult(step, 'failed', msg, true, { highRisk: true, blocked: true });
      }
      const expression = String(step.expression || step.script || step.code || step.run || '');
      if (!expression.trim()) return this.stepResult(step, 'failed', t('hrMissingCode', { kind: 'pageScript', fields: 'expression/script/code' }), true);
      const hash = scriptCodeHash(expression);
      const uw = (typeof unsafeWindow !== 'undefined' ? unsafeWindow : window);
      ctx.rawParts.push(`PAGE-SCRIPT ${step.id || ''}
${t('hrStepNative', { kind: 'pageScript' })}
${t('hrSite', { name: ctx.site.name, domain: ctx.site.domain })}
${t('hrCodeLen', { n: expression.length })}
${t('hrCodeHash', { hash: hash })}`);
      addLog(t('hrLog', { kind: 'pageScript', id: step.id || '', hash: hash }), null, { site: ctx.site, level: 'warning', status: 'running', phase: 'pageScript', stepId: step.id || '', action: 'pageScript', highRisk: true, codeHash: hash, batchId: ctx.options && ctx.options.batchId });
      let returned;
      try {
        if (uw && typeof uw.Function === 'function') {
          returned = uw.Function(`return (${expression});`)();
        } else {
          returned = (new Function(`return (${expression});`))();
        }
        if (returned && typeof returned.then === 'function') returned = await returned;
      } catch (err) {
        ctx.result.status = 'failed';
        ctx.result.message = t('pageScriptFailed', { err: err && err.message ? err.message : err });
        return this.stepResult(step, 'failed', ctx.result.message, true, { highRisk: true, codeHash: hash, error: String(err && err.stack || err) });
      }
      return normalizeTrustedScriptResult(returned, Object.assign({}, step, { action: 'pageScript' }), ctx);
    },

    async liveEval(step, ctx) {
      return this.pageScript(Object.assign({}, step, { action: 'pageScript' }), ctx);
    },

    async set(step, ctx) {
      const name = step.name || step.saveAs || step.key;
      if (!name) return this.stepResult(step, 'failed', t('actMissingVarName'), true);
      ctx.vars[name] = renderTemplateDeep(step.value, ctx);
      return this.stepResult(step, 'success', t('actVarSet', { name: name, value: ctx.vars[name] }));
    },

    async navigate(step, ctx) {
      const path = renderTemplate(step.path || step.url || '/', ctx);
      const url = buildUrl(ctx.site, path);
      const target = new URL(url, location.href);
      const current = new URL(location.href);
      const mode = step.match || step.matchMode || 'exact';
      let isHere = false;
      if (mode === 'host' || mode === 'domain') {
        isHere = current.hostname === target.hostname || current.hostname.endsWith('.' + target.hostname);
      } else if (mode === 'origin') {
        isHere = current.origin === target.origin;
      } else if (mode === 'path') {
        isHere = current.origin === target.origin && current.pathname === target.pathname;
      } else {
        isHere = current.href === target.href;
      }

      if (isHere) {
        const waitMs = Number(step.waitMs || step.wait || step.renderWaitMs || 0);
        if (waitMs > 0) {
          addLog(`LIVE-NAVIGATE ${t('navAlreadyWait', { ms: waitMs })}`, null, { site: ctx.site, level: 'info', status: 'running', phase: 'step', stepId: step.id || '', action: 'navigate', batchId: ctx.options && ctx.options.batchId });
          await sleep(waitMs);
        }
        updatePageFromCurrentDocument(ctx, 'text/html; live-navigate', 'LIVE-NAVIGATE already here');
        return this.stepResult(step, 'success', t('navAlreadyOn', { url: location.href }));
      }

      const pending = buildLivePendingPayload(ctx, step, 'navigate', { targetUrl: url });
      await setPendingLiveRunAsync(pending);
      ctx.rawParts.push(`LIVE-NAVIGATE ${location.href} -> ${url}\n${t('navSaveResume', { name: ctx.site.name })}\n${t('navReturnUrl', { url: pending.originUrl || '' })}`);
      addLog(t('navSaveReturnUrl', { url: pending.originUrl || '' }), null, { site: ctx.site, level: 'info', status: 'running', phase: 'return-url', stepId: step.id || '', action: 'navigate', batchId: ctx.options && ctx.options.batchId });
      addLog(`LIVE-NAVIGATE ${ctx.site.name}${t('chipColon')}${url}`, null, { site: ctx.site, level: 'navigate', status: 'running', phase: 'step', stepId: step.id || '', action: 'navigate', batchId: ctx.options && ctx.options.batchId });
      location.href = url;
      await sleep(Number(step.waitMs || 2500));
      // v4.5.75: 此处原用 'verify_waiting'。那是**人工验证**语义 —— 会被归一成
      // manual_verify、进入 handleManualVerifyIfNeeded 重试、计入首页「需验证」统计、
      // 并被 LOG_PROBLEM_STATUSES 当作问题日志聚合。而这里是自动跨页跳转 + 自动续跑，
      // 不需要用户做任何事。改用独立状态 'navigating'，不进入上述任一人工验证通路。
      // 终止行为不受影响: stepResult 的 finish 由第 4 参数显式控制，与状态无关；
      // 续跑同样不受影响: 回跳信息独立存于 setPendingLiveRunAsync，不依赖结果状态。
      ctx.result.status = 'navigating';
      ctx.result.message = t('navJumping', { url: url });
      return this.stepResult(step, 'navigating', ctx.result.message, true);
    },

    async liveSubmit(step, ctx) {
      const sameHost = location.hostname === ctx.site.domain || location.hostname.endsWith('.' + ctx.site.domain);
      const optional = step.optional === true || step.required === false;
      if (!sameHost) {
        const msg = t('lsWrongPage', { domain: ctx.site.domain });
        if (optional) return this.stepResult(step, 'skipped', msg);
        ctx.result.status = 'failed';
        ctx.result.message = msg;
        return this.stepResult(step, 'failed', msg, true);
      }

      const selectors = [];
      if (step.selector) selectors.push(...(Array.isArray(step.selector) ? step.selector : [step.selector]));
      if (step.selectors) selectors.push(...(Array.isArray(step.selectors) ? step.selectors : [step.selectors]));
      const texts = [];
      if (step.text) texts.push(...(Array.isArray(step.text) ? step.text : [step.text]));
      if (step.texts) texts.push(...(Array.isArray(step.texts) ? step.texts : [step.texts]));
      const timeout = Number(step.timeout || 8000);
      const interval = Number(step.intervalMs || 200);
      const started = Date.now();
      let el = null;

      const findTarget = () => {
        let found = null;
        for (const selector of selectors) {
          try { found = document.querySelector(renderTemplate(selector, ctx)); } catch (err) { found = null; }
          if (found) return found;
        }
        if (texts.length) {
          const candidates = Array.from(document.querySelectorAll('button,a,input[type="button"],input[type="submit"],[role="button"]'));
          found = candidates.find(node => {
            const label = (node.innerText || node.textContent || node.value || node.getAttribute('aria-label') || node.getAttribute('title') || '').trim();
            return texts.some(t => label.includes(renderTemplate(t, ctx)));
          });
        }
        return found;
      };

      while (Date.now() - started <= timeout) {
        el = findTarget();
        if (el) break;
        await sleep(interval);
      }

      if (!el) {
        const msg = t('lsNoTarget', { target: selectors[0] || texts[0] || '' });
        if (optional) return this.stepResult(step, 'skipped', msg);
        ctx.result.status = 'failed';
        ctx.result.message = msg;
        return this.stepResult(step, 'failed', msg, true);
      }

      if (step.dryRun === true) {
        const label = selectors[0] || texts[0] || el.outerHTML || '';
        const msg = `DRY-RUN LIVE-SUBMIT ${compactLine(label, 500)}\nURL ${location.href}`;
        ctx.rawParts.push(msg);
        return this.stepResult(step, 'skipped', t('lsDryRun'), false, { dryRun: true });
      }

      const form = (step.formSelector ? document.querySelector(renderTemplate(step.formSelector, ctx)) : null) || (el.closest && el.closest('form'));
      if (!form) {
        const msg = t('lsNoForm');
        ctx.result.status = 'failed';
        ctx.result.message = msg;
        return this.stepResult(step, 'failed', msg, true);
      }

      const data = {};
      Array.from(form.querySelectorAll('input,textarea,select')).forEach(input => {
        const name = input.getAttribute('name');
        if (!name) return;
        const tag = String(input.tagName || '').toLowerCase();
        const type = String(input.type || '').toLowerCase();
        if ((type === 'checkbox' || type === 'radio') && !input.checked) return;
        if ((type === 'submit' || type === 'button' || type === 'image' || type === 'reset') && input !== el) return;
        if (tag === 'select' && input.multiple) {
          const selected = Array.from(input.options).filter(opt => opt.selected).map(opt => opt.value);
          data[name] = selected.length ? selected[selected.length - 1] : '';
          return;
        }
        data[name] = input.value != null ? input.value : (input.getAttribute('value') || '');
      });
      if (el && el.getAttribute && el.getAttribute('name')) {
        data[el.getAttribute('name')] = el.value || el.getAttribute('value') || '';
      }
      Object.assign(data, renderTemplateDeep(step.extraData || {}, ctx));

      const method = String(step.method || form.getAttribute('method') || 'POST').toUpperCase();
      const action = step.path || step.url || form.getAttribute('action') || location.href;
      const url = new URL(renderTemplate(action, ctx), location.href).href;
      const headers = Object.assign({ Referer: location.href }, renderTemplateDeep(step.headers || {}, ctx));
      ctx.rawParts.push(`LIVE-SUBMIT ${method} ${url}\nBODY: ${encodeBody(data, ctx) || ''}`);
      return this.request(Object.assign({}, step, { action: 'liveSubmit', method, path: url, data, headers }), ctx);
    },

    async pageClick(step, ctx) {
      const sameHost = location.hostname === ctx.site.domain || location.hostname.endsWith('.' + ctx.site.domain);
      const optional = step.optional === true || step.required === false;
      if (!sameHost) {
        const msg = t('pcWrongPage', { domain: ctx.site.domain });
        if (optional) return this.stepResult(step, 'skipped', msg);
        ctx.result.status = 'failed';
        ctx.result.message = msg;
        return this.stepResult(step, 'failed', msg, true);
      }
      return this.click(Object.assign({}, step, { action: 'pageClick', optional: optional }), ctx);
    },

    async click(step, ctx) {
      const selectors = [];
      if (step.selector) selectors.push(...(Array.isArray(step.selector) ? step.selector : [step.selector]));
      if (step.selectors) selectors.push(...(Array.isArray(step.selectors) ? step.selectors : [step.selectors]));
      const texts = [];
      if (step.text) texts.push(...(Array.isArray(step.text) ? step.text : [step.text]));
      if (step.texts) texts.push(...(Array.isArray(step.texts) ? step.texts : [step.texts]));

      const sameHost = location.hostname === ctx.site.domain || location.hostname.endsWith('.' + ctx.site.domain);
      let doc = null;
      let live = false;
      if (sameHost) {
        doc = document;
        live = true;
      } else if (ctx.page && ctx.page.html) {
        doc = new DOMParser().parseFromString(ctx.page.html, 'text/html');
      }
      if (!doc) return this.stepResult(step, 'failed', t('clkNoDoc'), true);

      const optional = step.optional === true || step.required === false;
      const getNodeLabel = node => {
        if (!node) return '';
        const parts = [
          node.innerText,
          node.textContent,
          node.value,
          node.getAttribute && node.getAttribute('value'),
          node.getAttribute && node.getAttribute('aria-label'),
          node.getAttribute && node.getAttribute('title'),
          node.getAttribute && node.getAttribute('alt')
        ].filter(v => v != null && String(v).trim() !== '').map(v => String(v).trim());
        return parts[0] || '';
      };
      const describeTarget = node => {
        if (!node) return '';
        const tag = String(node.tagName || '').toLowerCase();
        const id = node.id ? `#${node.id}` : '';
        const cls = node.className && typeof node.className === 'string' ? `.${node.className.trim().split(/\s+/).filter(Boolean).slice(0, 3).join('.')}` : '';
        const type = node.getAttribute && node.getAttribute('type') ? `[type=${node.getAttribute('type')}]` : '';
        const name = node.getAttribute && node.getAttribute('name') ? `[name=${node.getAttribute('name')}]` : '';
        const value = node.getAttribute && node.getAttribute('value') ? `[value=${node.getAttribute('value')}]` : '';
        const label = getNodeLabel(node);
        return `${tag}${id}${cls}${type}${name}${value}${label ? ` · ${label}` : ''}`;
      };
      const listClickCandidates = () => {
        const selector = 'button,a[href],input,textarea,select,[role="button"],[onclick],[aria-label],[title],[id*="submit" i],[class*="submit" i]';
        let nodes = [];
        try { nodes = Array.from(doc.querySelectorAll(selector)); } catch (err) { nodes = []; }
        return nodes
          .filter(node => {
            const label = getNodeLabel(node);
            const tag = String(node.tagName || '').toLowerCase();
            const type = String((node.getAttribute && node.getAttribute('type')) || '').toLowerCase();
            const id = String(node.id || '');
            const cls = String(node.className || '');
            return label || ['button','a','input'].includes(tag) || id || cls || type;
          })
          .slice(0, Number(step.candidateLimit || 20))
          .map((node, i) => `  ${i + 1}. ${compactLine(describeTarget(node), 220)}`);
      };
      const findClickTarget = () => {
        let found = null;
        for (const selector of selectors) {
          try { found = doc.querySelector(renderTemplate(selector, ctx)); } catch (err) { found = null; }
          if (found) return found;
        }
        if (texts.length) {
          const candidates = Array.from(doc.querySelectorAll('button,a,input,textarea,select,[role="button"],[onclick],[aria-label],[title]'));
          found = candidates.find(node => {
            const label = getNodeLabel(node);
            return texts.some(t => label.includes(renderTemplate(t, ctx)));
          });
        }
        return found;
      };

      let el = findClickTarget();
      const timeout = live ? Number(step.timeout || 0) : 0;
      const interval = Number(step.intervalMs || 200);
      const started = Date.now();
      while (!el && live && timeout > 0 && Date.now() - started <= timeout) {
        await sleep(interval);
        el = findClickTarget();
      }

      if (!el) {
        const targetName = selectors[0] || texts[0] || '';
        const shouldListCandidates = step.captureCandidates !== false && (!optional || step.debugCandidates === true);
        const candidates = shouldListCandidates ? listClickCandidates() : [];
        if (shouldListCandidates) {
          if (candidates.length) {
            ctx.rawParts.push(`CLICK TARGET NOT FOUND ${targetName || ''}\nURL ${location.href || (ctx.page && ctx.page.url) || ''}\nCANDIDATES:\n${candidates.join('\n')}`);
          } else {
            ctx.rawParts.push(`CLICK TARGET NOT FOUND ${targetName || ''}\nURL ${location.href || (ctx.page && ctx.page.url) || ''}\nCANDIDATES: none`);
          }
        }
        const tail = candidates.length ? t('clkTailCandidates', { n: candidates.length }) : '';
        if (optional) return this.stepResult(step, 'skipped', targetName ? t('clkNotFoundSkip', { name: targetName, tail: tail }) : t('clkNotFoundSkipAnon', { tail: tail }));
        return this.stepResult(step, 'failed', targetName ? t('clkNotFoundFail', { name: targetName, tail: tail }) : t('clkNotFoundFailAnon', { tail: tail }), true);
      }

      if (step.dryRun === true) {
        const label = selectors[0] || texts[0] || describeTarget(el) || el.outerHTML || '';
        const msg = `DRY-RUN CLICK ${compactLine(label, 500)}\nTARGET ${compactLine(describeTarget(el), 500)}\nURL ${location.href || (ctx.page && ctx.page.url) || ''}`;
        ctx.rawParts.push(msg);
        return this.stepResult(step, 'skipped', t('clkDryRun', { target: describeTarget(el) || label }), false, { dryRun: true, target: describeTarget(el) });
      }

      if (live) {
        let liveClickPending = null;
        let liveClickBeforeUrl = '';
        if (step.resumeAfterClick === true && step.id) {
          liveClickBeforeUrl = location.href;
          liveClickPending = buildLivePendingPayload(ctx, step, 'pageClick', {
            startAfterStepId: String(step.id),
            clickedTarget: selectors[0] || texts[0] || describeTarget(el) || '',
            beforeClickUrl: liveClickBeforeUrl
          });
          await setPendingLiveRunAsync(liveClickPending);
          addLog(t('clkSaveReturnUrl', { url: liveClickPending.originUrl || '' }), null, { site: ctx.site, level: 'info', status: 'running', phase: 'return-url', stepId: step.id || '', action: 'pageClick', batchId: ctx.options && ctx.options.batchId });
        }
        el.click();
        await sleep(Number(step.waitMs || step.wait || 1200));
        if (step.resumeAfterClick === true && step.id && liveClickPending) {
          const cleanupDelay = Number(step.pendingCleanupMs || step.resumeCleanupMs || 15000);
          const pendingCreatedAt = liveClickPending.createdAt;
          const pendingSiteId = liveClickPending.siteId;
          const beforeUrl = liveClickBeforeUrl;
          setTimeout(() => {
            const pending = Store.get('pendingLiveRun', null);
            if (!pending || pending.createdAt !== pendingCreatedAt || pending.siteId !== pendingSiteId) return;
            if (beforeUrl && comparableUrl(location.href) !== comparableUrl(beforeUrl)) return;
            clearPendingLiveRun();
          }, Math.max(3000, cleanupDelay));
        }
        updatePageFromCurrentDocument(ctx, 'text/html; live-click', `CLICK ${selectors[0] || texts[0] || ''}`);
        return this.stepResult(step, 'success', t('clkDone'));
      }

      const hrefEl = el.closest && el.closest('a[href]');
      if (hrefEl) {
        const href = hrefEl.getAttribute('href');
        return this.open(Object.assign({}, step, { path: new URL(href, ctx.page.url || `https://${ctx.site.domain}/`).href }), ctx);
      }
      const form = el.closest && el.closest('form');
      if (form) {
        const action = form.getAttribute('action') || ctx.page.url || '/';
        const method = (form.getAttribute('method') || 'GET').toUpperCase();
        const data = {};
        Array.from(form.querySelectorAll('input,textarea,select')).forEach(input => {
          const name = input.getAttribute('name');
          if (!name) return;
          if ((input.type === 'checkbox' || input.type === 'radio') && !input.checked && !input.hasAttribute('checked')) return;
          data[name] = input.value || input.getAttribute('value') || '';
        });
        if (el.name) data[el.name] = el.value || el.getAttribute('value') || '';
        return this.request(Object.assign({}, step, { method, path: new URL(action, ctx.page.url || `https://${ctx.site.domain}/`).href, data }), ctx);
      }
      if (optional) return this.stepResult(step, 'skipped', t('clkBgSkipped'));
      return this.stepResult(step, 'failed', t('clkBgFailed'), true);
    },

    async match(step, ctx) {
      const rules = getEffectiveMatchRules(step, ctx);
      for (const rule of rules) {
        if (matchesRule(rule, ctx)) {
          const status = String(rule.status || 'matched');
          const message = rule.message || t('actRuleMatched', { status: status });
          ctx.matches.push({ stepId: step.id || '', status, message });
          if (status && status !== 'matched') {
            ctx.result.status = status;
            ctx.result.message = message;
          }
          if (status === 'manual_verify' || status === 'verify_waiting') {
            const verifyPath = rule.verifyPath || rule.url || rule.pathToOpen || (ctx.page && ctx.page.url) || '/';
            const verifyUrl = /^https?:\/\//i.test(String(verifyPath)) ? String(verifyPath) : (ctx.page && ctx.page.url) || buildUrl(ctx.site, verifyPath);
            const action = rule.action || rule.mode || (state.settings.runPlan && state.settings.runPlan.manualVerifyAction) || 'mark-and-continue';
            const currentPageVerify = rule.currentPageVerify === true || rule.verifyMode === 'currentPage' || rule.verifyMode === 'current-page';
            const currentPageHint = rule.currentPageHint || rule.currentPageMessage || '';
            ctx.result.manualVerify = {
              action,
              message,
              verifyUrl,
              timeoutSeconds: Number(rule.timeoutSeconds || rule.timeout || 180),
              currentPageVerify,
              currentPageHint
            };
            ctx.result.verifyUrl = verifyUrl;
            ctx.result.currentPageVerify = currentPageVerify;
            ctx.result.currentPageHint = currentPageHint;
          }
          const terminal = rule.finish === true || ['failed', 'login_required', 'manual_verify', 'verify_waiting'].includes(status);
          return this.stepResult(step, status, message, terminal, { rule, goto: rule.goto || rule.next || '' });
        }
      }
      return this.stepResult(step, 'no_match', step.optional ? t('actNoMatchOptional') : t('actNoMatch'));
    },

    async extract(step, ctx) {
      const target = step.target || 'var';
      const source = getSourceText(step.source || step.from || 'page.text', ctx);
      const patterns = getEffectiveExtractPatterns(step, ctx);
      for (const pattern of patterns) {
        let re;
        try { re = new RegExp(pattern, step.flags || 'i'); }
        catch (err) { return this.stepResult(step, 'failed', `${t('invalidRegex')}${t('chipColon')}${pattern}`, true); }
        const m = source.match(re);
        if (!m) continue;
        const rawValue = (m[1] || '').replace(/,/g, '');
        const numeric = Number(rawValue);
        const keepString = step.asString === true || step.valueType === 'string' || step.cast === 'string';
        if (step.ignoreZero && (!numeric || numeric <= 0)) continue;
        if (target === 'reward') {
          const meta = rewardMetaForPattern(step, ctx, pattern);
          ctx.result.reward = { name: meta.name || step.name || t('reward'), value: keepString ? rawValue : (Number.isFinite(numeric) ? numeric : rawValue), unit: meta.unit || step.unit || '' };
          return this.stepResult(step, 'success', t('exReward', { reward: formatReward(ctx.result.reward) }));
        }
        const name = step.name || step.saveAs || target;
        const value = keepString ? rawValue : (Number.isFinite(numeric) ? numeric : rawValue);
        // v4.5.35: secret:true 的提取写入 ctx.secret（不进运行结果），且日志不回显取值。
        if (step.secret === true) {
          ctx.secret[name] = value;
          return this.stepResult(step, 'success', t('exSecret', { name: name, len: String(value).length }));
        }
        ctx.vars[name] = value;
        return this.stepResult(step, 'success', t('exValue', { name: name, value: ctx.vars[name] }));
      }
      if (step.required) {
        ctx.result.status = 'failed';
        ctx.result.message = t('exFailed');
        return this.stepResult(step, 'failed', t('exNoData'), true);
      }
      return this.stepResult(step, 'no_match', t('exNoData'));
    },

    async probe(step, ctx) {
      if (step.source === 'currentDocument' || step.source === 'currentPage' || step.readCurrentDocument === true) {
        updatePageFromCurrentDocument(ctx, 'text/html; live-probe', `LIVE-PROBE ${step.label || step.name || step.id || 'currentDocument'}`);
      }
      const page = ctx.page || {};
      const label = String(step.label || step.name || step.id || 'probe');
      const saveAs = String(step.saveAs || step.name || step.id || 'probe').replace(/[^a-zA-Z0-9_]+/g, '_');
      const text = String(page.text || '');
      const html = String(page.html || '');
      const sourceKey = step.source || 'page.html';
      const source = getSourceText(sourceKey, ctx);
      const patterns = Array.isArray(step.patterns) ? step.patterns : [];
      const contains = Array.isArray(step.contains) ? step.contains : [];
      const hits = [];

      patterns.forEach(pattern => {
        let re;
        try { re = new RegExp(pattern, step.flags || 'i'); }
        catch (err) { hits.push({ type: 'regex_error', pattern, value: err && err.message ? err.message : t('invalidRegex') }); return; }
        const m = source.match(re);
        if (m) hits.push({ type: 'regex', pattern, value: m[1] || m[0] || '' });
      });

      contains.forEach(item => {
        const needle = renderTemplate(item, ctx);
        if (needle && source.includes(needle)) hits.push({ type: 'contains', pattern: needle, value: needle });
      });

      const detailLimit = Number(step.detailLimit || 8);
      const linkLimit = Number(step.linkLimit || detailLimit);
      const linkKeywords = Array.isArray(step.linkKeywords) ? step.linkKeywords : contains;
      const formKeywords = Array.isArray(step.formKeywords) ? step.formKeywords : contains;
      const contextKeywords = Array.isArray(step.contextKeywords) ? step.contextKeywords : contains.concat(patterns);
      const anchors = step.captureLinks ? inspectAnchors(html, page.url || `https://${ctx.site.domain}/`, ctx.site, linkKeywords, linkLimit, step.captureAllLinks === true) : [];
      const forms = step.captureForms ? inspectForms(html, page.url || `https://${ctx.site.domain}/`, ctx.site, formKeywords, detailLimit) : [];
      const contexts = step.captureContext ? inspectContexts(source, contextKeywords, step.contextRadius || 160, detailLimit) : [];

      ctx.vars[`${saveAs}_url`] = String(page.url || '');
      ctx.vars[`${saveAs}_status`] = String(page.status || '');
      ctx.vars[`${saveAs}_textLength`] = text.length;
      ctx.vars[`${saveAs}_htmlLength`] = html.length;
      ctx.vars[`${saveAs}_hitCount`] = hits.length;
      ctx.vars[`${saveAs}_anchorCount`] = anchors.length;
      ctx.vars[`${saveAs}_formCount`] = forms.length;
      ctx.vars[`${saveAs}_contextCount`] = contexts.length;
      if (hits.length) ctx.vars[`${saveAs}_firstHit`] = hits[0].value;
      if (anchors.length) ctx.vars[`${saveAs}_firstAnchorUrl`] = anchors[0].url || anchors[0].href || '';
      if (forms.length) ctx.vars[`${saveAs}_firstFormUrl`] = forms[0].url || forms[0].action || '';

      const detailLines = [];
      detailLines.push(`PROBE ${label}`);
      detailLines.push(`URL ${page.url || ''}`);
      detailLines.push(`HTTP ${page.status || '-'} / TEXT ${text.length} / HTML ${html.length}${page.contentType ? ' / TYPE ' + page.contentType : ''}`);
      if (hits.length) {
        detailLines.push('HITS:');
        hits.slice(0, detailLimit).forEach((h, i) => detailLines.push(`  ${i + 1}. ${h.type}: ${compactLine(h.value || h.pattern || '', 220)}`));
      }
      if (anchors.length) {
        detailLines.push('LINKS:');
        anchors.forEach((a, i) => detailLines.push(`  ${i + 1}. ${a.text || '(no text)'} -> ${a.url || a.href || ''}`));
      }
      if (forms.length) {
        detailLines.push('FORMS:');
        forms.forEach((f, i) => detailLines.push(`  ${i + 1}. ${f.method} ${f.url || f.action || ''} | inputs: ${f.inputs.join(', ') || '-'}`));
      }
      if (contexts.length) {
        detailLines.push('CONTEXT:');
        contexts.forEach((c, i) => detailLines.push(`  ${i + 1}. [${c.keyword}] ${c.snippet}`));
      }
      if (detailLines.length > 3) ctx.rawParts.push(detailLines.join('\n'));

      const hitText = hits.length ? ` / ${t('pbHits')} ${hits.length}${t('chipColon')}${hits.map(h => h.value).filter(Boolean).slice(0, 3).join(', ')}` : ` / ${t('pbNoHit')}`;
      const linkText = step.captureLinks ? ` / ${t('pbLinks')} ${anchors.length}${anchors[0] ? ': ' + compactLine((anchors[0].text || '') + ' -> ' + (anchors[0].url || anchors[0].href || ''), 120) : ''}` : '';
      const formText = step.captureForms ? ` / ${t('pbForms')} ${forms.length}${forms[0] ? ': ' + forms[0].method + ' ' + compactLine(forms[0].url || forms[0].action || '', 90) : ''}` : '';
      const contextText = step.captureContext ? ` / ${t('pbContexts')} ${contexts.length}` : '';
      const typeText = page.contentType ? ` / TYPE ${compactLine(page.contentType, 40)}` : '';
      return this.stepResult(step, 'success', `${label}${t('chipColon')}HTTP ${page.status || '-'} / TEXT ${text.length} / HTML ${html.length}${typeText}${hitText}${linkText}${formText}${contextText}`, false, { hits, anchors, forms, contexts });
    },

    async branch(step, ctx) {
      const cases = Array.isArray(step.cases) ? step.cases : [];
      for (const item of cases) {
        if (matchesRule(item.when || item, ctx)) {
          const status = item.status || item.finish;
          if (status) {
            ctx.result.status = status;
            ctx.result.message = item.message || STATUS[status] || String(status);
            // v4.5.33: 此前任何带 status 的命中一律终止，且 item.goto 被丢弃，
            // 使 status:'running' 这类明确的继续态也结束流程。改为只终止非继续态。
            // 刻意不照搬 match 的终止集(其不含 done/success) —— 那会让现有配置里
            // 「今日已签到」的 done 分支由终止变继续，直接走到执行步造成重复签到。
            const terminal = item.finish === true || !BRANCH_CONTINUE_STATES.includes(String(status));
            return this.stepResult(step, status, ctx.result.message, terminal, { matched: item, goto: item.goto || item.next || '' });
          }
          return this.stepResult(step, 'matched', item.message || t('actBranchMatched'), false, { matched: item, goto: item.goto || item.next || '' });
        }
      }
      if (step.defaultStatus || step.defaultFinish) {
        const status = step.defaultStatus || step.defaultFinish;
        ctx.result.status = status;
        ctx.result.message = step.defaultMessage || STATUS[status] || String(status);
        // v4.5.33: 默认分支同上；顶层 goto 仍不读(校验器报错要求改用 defaultGoto)。
        const terminal = step.defaultFinish === true || !BRANCH_CONTINUE_STATES.includes(String(status));
        return this.stepResult(step, status, ctx.result.message, terminal, { goto: step.defaultGoto || step.defaultNext || '' });
      }
      return this.stepResult(step, 'no_match', t('actNoBranch'));
    },

    async finish(step, ctx) {
      const current = ctx.result.status;
      if (!current || current === 'unknown') {
        ctx.result.status = step.status || 'done';
      }
      if (!ctx.result.message) ctx.result.message = step.message || STATUS[ctx.result.status] || '完成';
      return this.stepResult(step, ctx.result.status, ctx.result.message, true);
    }
  };

  function listValue(value) {
    if (Array.isArray(value)) return value.map(item => String(item || '').trim()).filter(Boolean);
    if (value == null || value === '') return [];
    return [String(value).trim()].filter(Boolean);
  }

  function parseRuntimeRegex(pattern, fallbackFlags) {
    const raw = String(pattern || '').trim();
    if (!raw) return null;
    if (raw.startsWith('/') && raw.lastIndexOf('/') > 0) {
      const last = raw.lastIndexOf('/');
      try { return new RegExp(raw.slice(1, last), raw.slice(last + 1) || fallbackFlags || 'i'); }
      catch (err) { return null; }
    }
    try { return new RegExp(raw, fallbackFlags || 'i'); }
    catch (err) { return null; }
  }

  function htmlMatchesSelector(html, selector) {
    const raw = String(selector || '').trim();
    if (!raw || !html) return false;
    try {
      const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
      return !!doc.querySelector(raw);
    } catch (err) {
      return false;
    }
  }

  function ruleAnyContains(source, values, ctx) {
    const text = String(source || '');
    return listValue(values).some(value => text.includes(renderTemplate(value, ctx || {})));
  }

  function ruleAnyRegex(source, values, flags) {
    const text = String(source || '');
    return listValue(values).some(pattern => {
      const re = parseRuntimeRegex(pattern, flags || 'i');
      return re ? re.test(text) : false;
    });
  }

  function matchesRule(rule, ctx) {
    if (!rule || typeof rule !== 'object') return false;
    const page = ctx.page || {};
    const text = String(page.text || '');
    const html = String(page.html || '');
    const raw = String(page.raw || page.responseText || page.html || '');
    const haystack = text + '\n' + raw;
    const url = String(page.url || '');
    let ok = true;
    if (rule.httpOk === true) ok = ok && Number(page.status) >= 200 && Number(page.status) < 400;
    if (listValue(rule.text).length) ok = ok && ruleAnyContains(haystack, rule.text, ctx);
    if (listValue(rule.notText).length) ok = ok && !ruleAnyContains(haystack, rule.notText, ctx);
    if (listValue(rule.contains).length) ok = ok && ruleAnyContains(haystack, rule.contains, ctx);
    if (listValue(rule.notContains).length) ok = ok && !ruleAnyContains(haystack, rule.notContains, ctx);
    if (listValue(rule.html).length) ok = ok && ruleAnyContains(html || raw, rule.html, ctx);
    if (listValue(rule.notHtml).length) ok = ok && !ruleAnyContains(html || raw, rule.notHtml, ctx);
    if (listValue(rule.path).length) ok = ok && listValue(rule.path).some(p => url.includes(renderTemplate(p, ctx)));
    if (listValue(rule.notPath).length) ok = ok && !listValue(rule.notPath).some(p => url.includes(renderTemplate(p, ctx)));
    if (listValue(rule.css).length) ok = ok && listValue(rule.css).some(sel => htmlMatchesSelector(html || raw, renderTemplate(sel, ctx)));
    if (listValue(rule.notCss).length) ok = ok && !listValue(rule.notCss).some(sel => htmlMatchesSelector(html || raw, renderTemplate(sel, ctx)));
    if (listValue(rule.regex).length) ok = ok && ruleAnyRegex(haystack, rule.regex, rule.flags || 'i');
    if (listValue(rule.notRegex).length) ok = ok && !ruleAnyRegex(haystack, rule.notRegex, rule.flags || 'i');
    if (listValue(rule.htmlRegex).length) ok = ok && ruleAnyRegex(html || raw, rule.htmlRegex, rule.flags || 'i');
    if (listValue(rule.notHtmlRegex).length) ok = ok && !ruleAnyRegex(html || raw, rule.notHtmlRegex, rule.flags || 'i');
    return ok;
  }

  const FlowEngine = {
    async runSite(site, options = {}) {
      const startedAt = Date.now();
      const ctx = {
        site,
        options: options || {},
        page: {},
        vars: Object.assign({}, site.vars || {}, { siteDomain: site.domain, siteName: site.name }),
      // v4.5.35: 与 vars 平行的敏感值容器。模板以 {{secret.名称}} 取用，
      // **不进 makeSiteResult**，因此不会随运行结果导出或写入 lastResult。
      secret: {},
        matches: [],
        rawParts: [],
        result: { status: 'unknown', message: '', reward: null },
        steps: []
      };
      const steps = (site.flow && Array.isArray(site.flow.steps)) ? site.flow.steps : [];
      if (!steps.length) {
        return makeSiteResult(site, 'failed', t('rsNoSteps'), ctx, startedAt);
      }
      const stepIndexById = new Map();
      steps.forEach((step, index) => {
        if (step && step.id) stepIndexById.set(String(step.id), index);
      });
      let startIndex = 0;
      if (options && options.startStepId && stepIndexById.has(String(options.startStepId))) {
        startIndex = stepIndexById.get(String(options.startStepId));
      }
      if (options && options.startAfterStepId && stepIndexById.has(String(options.startAfterStepId))) {
        startIndex = stepIndexById.get(String(options.startAfterStepId)) + 1;
      }
      if (startIndex > 0) {
        ctx.steps.push({ stepId: '', action: 'resume', status: 'success', message: t('rsResumeFrom', { i: startIndex + 1, n: steps.length }) });
      }
      for (let i = startIndex; i < steps.length; i += 1) {
        const step = steps[i];
        if (state.stopRequested) {
          ctx.result.status = 'stopped';
          ctx.result.message = '已停止';
          break;
        }
        // v4.5.87: 单站跳过。与 stopRequested 同在步骤边界检查 —— 这一层零风险，
        // 覆盖「站点在慢慢跑、你不想等」的情形。卡在步骤内部的情形由
        // runDefaultPlan 的 Promise.race 兜（见该处注释）。
        if (state.skipSiteId && String(state.skipSiteId) === String(site.id)) {
          ctx.result.status = 'skipped';
          ctx.result.message = t('rsSkippedManually');
          break;
        }
        let stepResult;
        try {
          stepResult = await ActionRuntime.execute(step, ctx);
        } catch (err) {
          ctx.result.status = 'failed';
          ctx.result.message = err && err.message ? err.message : String(err);
          stepResult = { stepId: step.id || '', action: step.action || '', status: 'failed', message: ctx.result.message, finish: true };
        }
        ctx.steps.push(stepResult);
        addLog(stepResult.message || `${stepResult.action || step.action || 'step'} ${stepResult.status || ''}`, null, { site, level: stepResult.status === 'failed' ? 'error' : 'step', status: stepResult.status || 'running', phase: 'step', stepId: stepResult.stepId || step.id || '', action: stepResult.action || step.action || '', batchId: options && options.batchId });
        if (stepResult.finish) break;
        const gotoId = stepResult && stepResult.data && stepResult.data.goto;
        if (gotoId) {
          const nextIndex = stepIndexById.get(String(gotoId));
          if (nextIndex != null) {
            ctx.steps.push({ stepId: step.id || '', action: 'goto', status: 'success', message: t('jumpToStep', { id: gotoId }) });
            i = nextIndex - 1;
          } else {
            ctx.result.status = 'failed';
            ctx.result.message = t('rsGotoNotFound', { id: gotoId });
            ctx.steps.push({ stepId: step.id || '', action: 'goto', status: 'failed', message: ctx.result.message, finish: true });
            break;
          }
        }
      }
      return makeSiteResult(site, ctx.result.status, ctx.result.message, ctx, startedAt);
    }
  };

  function makeSiteResult(site, status, message, ctx, startedAt) {
    const finalStatus = status || 'done';
    return {
      siteId: site.id,
      siteName: site.name,
      domain: site.domain,
      group: site.group,
      groupName: site.groupName,
      status: finalStatus,
      message: message || STATUS[finalStatus] || finalStatus,
      // v4.5.33: 奖励事务化。extract 命中即写入 ctx.result.reward 供中途日志显示，
      // 但只有最终状态属成功类才提交；否则丢弃，避免「状态失败仍显示奖励」。
      reward: REWARD_COMMIT_STATES.includes(String(finalStatus)) ? (ctx.result.reward || null) : null,
      manualVerify: ctx.result.manualVerify || null,
      verifyUrl: ctx.result.verifyUrl || (ctx.result.manualVerify && ctx.result.manualVerify.verifyUrl) || '',
      steps: ctx.steps,
      vars: redactVarsForResult(ctx.vars),
      raw: ctx.rawParts.join('\n\n'),
      durationMs: Date.now() - startedAt,
      time: nowIso()
    };
  }

  async function setPendingLiveRunAsync(payload) {
    return Store.setAsync('pendingLiveRun', payload || null);
  }

  function clearPendingLiveRun() {
    Store.set('pendingLiveRun', null);
  }

  async function setPendingOriginReturnAsync(payload) {
    return Store.setAsync('pendingOriginReturn', payload || null);
  }

  function clearPendingOriginReturn() {
    Store.set('pendingOriginReturn', null);
  }

  let activeLiveResumeReturnUrl = '';

  function setActiveLiveResumeReturnUrl(url) {
    activeLiveResumeReturnUrl = String(url || '').trim();
  }

  function clearActiveLiveResumeReturnUrl() {
    activeLiveResumeReturnUrl = '';
  }

  function liveResumeReturnUrlFromPayload(payload) {
    if (!payload || typeof payload !== 'object') return '';
    return resolveRunReturnUrl(payload.__liveResumeReturnUrl || payload.consoleReturnUrl || payload.originUrl || '') || '';
  }

  function comparableUrl(url) {
    try {
      const u = new URL(String(url || ''), location.href);
      u.hash = '';
      return u.href;
    } catch (err) {
      return String(url || '').split('#')[0];
    }
  }

  function isCurrentOriginUrl(originUrl) {
    if (!originUrl) return true;
    return comparableUrl(location.href) === comparableUrl(originUrl);
  }

  function getConfiguredConsoleReturnUrl() {
    try {
      const cfg = getConsoleModeSettings();
      if (cfg && cfg.enabled && cfg.url) return normalizeConsoleUrl(cfg.url);
    } catch (err) {}
    return '';
  }

  function resolveRunReturnUrl(originUrl) {
    const consoleUrl = getConfiguredConsoleReturnUrl();
    if (consoleUrl) return consoleUrl;
    return originUrl || '';
  }

  async function returnToOriginIfNeeded(payload) {
    const originUrl = resolveRunReturnUrl((payload && (payload.consoleReturnUrl || payload.originUrl)) || '');
    if (!originUrl || isCurrentOriginUrl(originUrl)) return false;
    const nextPayload = Object.assign({ createdAt: Date.now(), version: APP.version }, payload || {}, {
      originUrl,
      consoleReturnUrl: originUrl,
      createdFromUrl: (payload && payload.createdFromUrl) || location.href
    });
    await setPendingOriginReturnAsync(nextPayload);
    addLog(t('rtReturnConsole', { url: originUrl }), null, { level: 'info', status: 'running' });
    location.href = originUrl;
    return true;
  }

  function inferRunSummaryMode(summary, fallback) {
    const explicit = String(fallback || (summary && (summary.runMode || summary.mode)) || '').trim();
    if (explicit) return explicit;
    const results = Array.isArray(summary && summary.results) ? summary.results : [];
    return results.length > 1 ? 'batch' : 'single';
  }

  function ensureSummaryHistory(summary) {
    if (!summary || !Array.isArray(summary.results)) return;
    const key = summary.id || summary.time || '';
    const exists = state.history.some(item => {
      if (!item) return false;
      if (key && (item.id === key || item.time === key)) return true;
      return item.time && summary.time && item.time === summary.time && JSON.stringify(item.counts || {}) === JSON.stringify(summary.counts || {});
    });
    if (!exists) {
      state.history.unshift(structuredCloneSafe(summary));
      if (state.history.length > 1000) state.history.length = 1000;
      saveHistory();
    }
  }

  function applyReturnedRunSummaryToState(summary, options = {}) {
    const results = Array.isArray(summary && summary.results) ? summary.results.filter(r => r && r.siteId) : [];
    if (!results.length) return false;
    const mode = inferRunSummaryMode(summary, options.mode || options.runMode);
    const now = Date.now();

    // v4.4.3.1: a show-summary origin return is still part of the explicit run command.
    // The summary is available on the return page before GM/localStorage reconciliation is
    // guaranteed to expose the target-page currentRun writes, so hydrate only the sites that
    // were explicitly returned in this summary. Ordinary view/search/import flows never call this.
    if (mode === 'batch' || mode === 'default') {
      markRunStarted();
      state.currentRun = {
        id: summary.id || generateId('run'),
        mode: 'batch',
        startedAt: Number(summary.startedAt || 0) || (summary.durationMs ? now - Number(summary.durationMs || 0) : now),
        finishedAt: now,
        siteIds: [],
        results: {},
        finished: true,
        activeSiteId: '',
        activeSiteName: ''
      };
      results.forEach(result => {
        state.currentRun.results[result.siteId] = result;
        if (!state.currentRun.siteIds.includes(result.siteId)) state.currentRun.siteIds.push(result.siteId);
      });
    } else {
      if (!state.currentRun || typeof state.currentRun !== 'object') {
        markRunStarted();
        state.currentRun = {
          id: summary.id || generateId('single'),
          mode: 'single',
          startedAt: Number(summary.startedAt || 0) || (summary.durationMs ? now - Number(summary.durationMs || 0) : now),
          finishedAt: now,
          siteIds: [],
          results: {},
          finished: true,
          activeSiteId: '',
          activeSiteName: ''
        };
      } else {
        state.currentRun.mode = state.currentRun.mode === 'batch' ? 'mixed' : (state.currentRun.mode || 'single');
        state.currentRun.finished = true;
        state.currentRun.finishedAt = now;
        state.currentRun.activeSiteId = '';
        state.currentRun.activeSiteName = '';
        if (!Array.isArray(state.currentRun.siteIds)) state.currentRun.siteIds = [];
        if (!state.currentRun.results || typeof state.currentRun.results !== 'object') state.currentRun.results = {};
      }
      results.forEach(result => {
        state.currentRun.results[result.siteId] = result;
        if (!state.currentRun.siteIds.includes(result.siteId)) state.currentRun.siteIds.push(result.siteId);
      });
    }

    results.forEach(result => {
      const site = state.sites.find(item => item.id === result.siteId);
      if (!site) return;
      site.lastResult = result;
    });
    saveCurrentRunSession();
    saveSites();
    ensureSummaryHistory(summary);
    addLog(t('rtSyncResults', { n: results.length }), { mode, summaryId: summary.id || '' }, { level: 'info', status: 'done', phase: 'run-state' });
    return true;
  }

  async function showSummaryOrReturnToOrigin(summary, originUrl, options = {}) {
    const fallbackUrl = options.__liveResumeReturnUrl || options.consoleReturnUrl || activeLiveResumeReturnUrl || '';
    const targetUrl = resolveRunReturnUrl(originUrl || fallbackUrl);
    const mode = inferRunSummaryMode(summary, options.mode || options.runMode);
    if (targetUrl && !isCurrentOriginUrl(targetUrl)) {
      await returnToOriginIfNeeded({
        type: 'show-summary',
        originUrl: targetUrl,
        consoleReturnUrl: targetUrl,
        createdFromUrl: location.href,
        summary,
        runMode: mode,
        createdAt: Date.now()
      });
      return true;
    }
    clearActiveLiveResumeReturnUrl();
    showRunSummary(summary);
    return false;
  }

  function maybeResumeOriginReturn() {
    const pending = Store.get('pendingOriginReturn', null);
    if (!pending || !pending.type) return false;
    const age = Date.now() - Number(pending.createdAt || 0);
    if (!Number.isFinite(age) || age > 300000) {
      clearPendingOriginReturn();
      return false;
    }
    if (pending.originUrl && !isCurrentOriginUrl(pending.originUrl)) {
      location.href = pending.originUrl;
      return true;
    }
    clearPendingOriginReturn();
    setTimeout(() => {
      if (pending.type === 'batch-continue') {
        togglePanel(true);
        addLog(t('rtBackContinue'), null, { level: 'info', status: 'running' });
        Promise.resolve(Runner.resumeBatchRun(pending)).catch(err => {
          console.error('[SiteFlow Engine] origin resume failed', err);
          showModal(t('resumeFailed'), `<p>${escapeHtml(err && err.message ? err.message : String(err))}</p>`);
        });
        return;
      }
      if (pending.type === 'show-summary' && pending.summary) {
        addLog(t('rtBackShowResult'), null, { level: 'info', status: 'running' });
        applyReturnedRunSummaryToState(pending.summary, { runMode: pending.runMode || pending.mode });
        renderHomeIfVisible();
        showRunSummary(pending.summary, { lazyHome: true });
      }
    }, 800);
    return true;
  }

  function buildLivePendingPayload(ctx, step, reason, extra = {}) {
    const opts = ctx.options || {};
    const lockedReturnUrl = resolveRunReturnUrl(opts.consoleReturnUrl || opts.originUrl) || getRunOriginUrl() || location.href;
    const payload = Object.assign({
      type: opts.runMode === 'batch' ? 'batch-site' : 'single-site',
      runMode: opts.runMode || 'single',
      siteId: ctx.site.id,
      originUrl: lockedReturnUrl,
      consoleReturnUrl: lockedReturnUrl,
      createdFromUrl: opts.createdFromUrl || location.href,
      reason,
      createdAt: Date.now(),
      version: APP.version
    }, extra || {});
    if (step && step.id && !payload.startAfterStepId && reason === 'pageClick') {
      payload.startAfterStepId = String(step.id);
    }
    if (opts.runMode === 'batch') {
      payload.batchId = opts.batchId || generateId('batch');
      payload.batchSiteIds = Array.isArray(opts.batchSiteIds) ? opts.batchSiteIds : [];
      payload.batchIndex = Number.isFinite(Number(opts.batchIndex)) ? Number(opts.batchIndex) : 0;
      payload.batchResults = Array.isArray(opts.batchResults) ? opts.batchResults : [];
      payload.batchStartedAt = opts.batchStartedAt || Date.now();
    }
    return payload;
  }

  // v4.5.277: 标签页读取（tabRead）。
  // 控制台不跳转：需要读某页时开新标签去打开，那个标签里的本脚本读完 DOM、
  // 经油猴存储把结果递回，再关掉自己。用于后台请求被站点拦截的站点
  // （如 nginx 按 Sec-Fetch-* 拦脚本请求）—— 新标签是真正的浏览器导航。
  // 结果只走 GM_getValue / GM_setValue，不经 Store：Store.set 会顺手写当前站点的
  // localStorage，读页标签在目标站上，那等于把整页内容塞进目标站的存储且不清理。
  const TAB_READ_HASH = 'sfe-tabread=';
  const TAB_ACTION_HASH = 'sfe-tabaction=';
  const TAB_READ_SESSION_KEY = APP.storagePrefix + 'tabReadToken';
  const TAB_ACTION_SESSION_KEY = APP.storagePrefix + 'tabActionToken';

  function tabReadGet(name) {
    try {
      if (typeof GM_getValue !== 'function') return null;
      const raw = GM_getValue(APP.storagePrefix + name);
      return raw ? Store.decode(raw, null) : null;
    } catch (err) { return null; }
  }

  function tabReadSet(name, value) {
    try {
      if (typeof GM_setValue !== 'function') return false;
      const result = GM_setValue(APP.storagePrefix + name, value == null ? '' : Store.encode(value));
      if (result && typeof result.then === 'function') result.catch(() => {});
      return true;
    } catch (err) { return false; }
  }

  // 真实动作标签一侧：hash 只负责第一次把 token 带进标签；随后把 token 放进
  // sessionStorage，以便 Cloudflare/验证码完成后的同源刷新仍能关联原 Run。
  // 不自动点击挑战、不求解验证码；只在配置声明的 formSelector 真正出现后执行普通站点表单动作。
  function tabActionTokenFromPage() {
    const hash = String(location.hash || '');
    const at = hash.indexOf(TAB_ACTION_HASH);
    let token = '';
    if (at >= 0) token = hash.slice(at + TAB_ACTION_HASH.length).split('&')[0];
    if (/^ta[\w-]+$/.test(token)) {
      try { sessionStorage.setItem(TAB_ACTION_SESSION_KEY, token); } catch (err) {}
      try { history.replaceState(null, '', location.href.replace(/#.*$/, '')); } catch (err) {}
      return token;
    }
    try { token = sessionStorage.getItem(TAB_ACTION_SESSION_KEY) || ''; } catch (err) { token = ''; }
    return /^ta[\w-]+$/.test(token) ? token : '';
  }

  function tabActionClearSessionToken() {
    try { sessionStorage.removeItem(TAB_ACTION_SESSION_KEY); } catch (err) {}
  }

  function tabActionDispatchFieldEvents(el) {
    try { el.dispatchEvent(new Event('input', { bubbles: true })); } catch (err) {}
    try { el.dispatchEvent(new Event('change', { bubbles: true })); } catch (err) {}
  }

  function tabActionApplyField(form, name, rawValue, createMissingFields) {
    const value = rawValue == null ? '' : String(rawValue);
    const fields = Array.from(form.querySelectorAll('[name]')).filter(el => String(el.getAttribute('name') || '') === String(name));
    if (!fields.length) {
      if (!createMissingFields) return { ok: false, message: t('taMissingField', { name: name }) };
      const hidden = document.createElement('input');
      hidden.type = 'hidden';
      hidden.name = String(name);
      hidden.value = value;
      form.appendChild(hidden);
      return { ok: true };
    }

    const radios = fields.filter(el => String(el.type || '').toLowerCase() === 'radio');
    if (radios.length) {
      let matched = false;
      radios.forEach(el => {
        const shouldCheck = String(el.value || el.getAttribute('value') || '') === value;
        el.checked = shouldCheck;
        if (shouldCheck) { matched = true; tabActionDispatchFieldEvents(el); }
      });
      return matched ? { ok: true } : { ok: false, message: t('taRadioValueMissing', { name: name }) };
    }

    const checkboxes = fields.filter(el => String(el.type || '').toLowerCase() === 'checkbox');
    if (checkboxes.length) {
      checkboxes.forEach(el => {
        const ownValue = String(el.value || el.getAttribute('value') || 'on');
        const shouldCheck = value === ownValue || /^(1|true|yes|on|checked)$/i.test(value);
        el.checked = shouldCheck;
        tabActionDispatchFieldEvents(el);
      });
      return { ok: true };
    }

    const el = fields[0];
    try { el.value = value; } catch (err) { return { ok: false, message: t('taFieldSetFailed', { name: name }) }; }
    tabActionDispatchFieldEvents(el);
    return { ok: true };
  }

  function tabActionSendResult(token, ok, message) {
    const snap = cleanCurrentDocumentSnapshot();
    const url = location.href.replace(/#.*$/, '');
    tabReadSet('tabActionRes:' + token, {
      token, ok: ok === true, message: String(message || ''), url,
      html: String(snap.html || ''), text: String(snap.text || ''), at: Date.now()
    });
    tabActionClearSessionToken();
    setTimeout(() => { try { window.close(); } catch (err) {} }, 450);
  }

  function maybeServeTabAction() {
    const token = tabActionTokenFromPage();
    if (!token) return false;
    const req = tabReadGet('tabActionReq:' + token);
    if (!req || req.token !== token || Date.now() > Number(req.expiresAt || 0)) {
      tabActionClearSessionToken();
      return false;
    }
    if (req.origin && location.origin !== req.origin) {
      tabActionSendResult(token, false, t('taFailOrigin'));
      return true;
    }

    // 这个标签只承载目标站页面动作，不显示 SiteFlow 自身界面，避免遮挡移动端人机验证。
    try { const root = document.getElementById('sfe-root'); if (root) root.remove(); } catch (err) {}

    if (String(req.stage || '') === 'submitted') {
      const finishAfterLoad = (left) => {
        if (document.readyState === 'complete' || left <= 0) {
          tabActionSendResult(token, true, 'submitted');
          return;
        }
        setTimeout(() => finishAfterLoad(left - 1), 250);
      };
      setTimeout(() => finishAfterLoad(40), 250);
      return true;
    }

    let completed = false;
    const fail = message => {
      if (completed) return;
      completed = true;
      tabActionSendResult(token, false, message);
    };
    const attempt = () => {
      if (completed) return;
      const liveReq = tabReadGet('tabActionReq:' + token);
      if (!liveReq || liveReq.token !== token) { tabActionClearSessionToken(); return; }
      if (Date.now() > Number(liveReq.expiresAt || 0)) { fail(t('taFailExpired')); return; }
      if (String(liveReq.stage || '') === 'submitted') return;
      let form = null;
      try { form = document.querySelector(String(liveReq.formSelector || 'form')); } catch (err) { fail(t('taInvalidFormSelector')); return; }
      if (!form) {
        // 可能仍处于 Cloudflare/验证码页；不自动交互，只等待用户完成后页面刷新/表单出现。
        setTimeout(attempt, 500);
        return;
      }

      const data = liveReq.data && typeof liveReq.data === 'object' ? liveReq.data : {};
      const omitEmptyFields = new Set(Array.isArray(liveReq.omitEmptyFields) ? liveReq.omitEmptyFields.map(String) : []);
      for (const [name, value] of Object.entries(data)) {
        if (omitEmptyFields.has(String(name)) && String(value == null ? '' : value) === '') continue;
        const applied = tabActionApplyField(form, name, value, liveReq.createMissingFields === true);
        if (!applied.ok) { fail(applied.message); return; }
      }

      let submitter = null;
      if (liveReq.submitSelector) {
        try { submitter = form.querySelector(String(liveReq.submitSelector)); } catch (err) { fail(t('taInvalidSubmitSelector')); return; }
      }
      if (!submitter) {
        try { submitter = form.querySelector('button[type="submit"], input[type="submit"], button:not([type])'); } catch (err) {}
      }

      const submittedReq = Object.assign({}, liveReq, { stage: 'submitted', submittedAt: Date.now() });
      tabReadSet('tabActionReq:' + token, submittedReq);
      completed = true;
      try {
        if (submitter && typeof submitter.click === 'function') submitter.click();
        else if (typeof form.requestSubmit === 'function') form.requestSubmit();
        else if (typeof form.submit === 'function') form.submit();
        else { tabActionSendResult(token, false, t('taFormSubmitFailed')); return; }
      } catch (err) {
        tabActionSendResult(token, false, err && err.message ? err.message : t('taFormSubmitFailed'));
        return;
      }

      // 若站点用 AJAX/同页更新，不会触发新文档；等待一小段后直接回传当前页。
      const waitMs = Math.max(300, Number(submittedReq.resultWaitMs || 2200));
      setTimeout(() => {
        const currentReq = tabReadGet('tabActionReq:' + token);
        if (!currentReq || currentReq.token !== token) return;
        if (String(currentReq.stage || '') === 'submitted') tabActionSendResult(token, true, 'submitted');
      }, waitMs);
    };
    setTimeout(attempt, 300);
    return true;
  }

  // v4.5.302: 读页标签同样保留一次性 token 到 sessionStorage。
  // Cloudflare interstitial 自身也会 readyState=complete，不能因此把挑战页当成目标页回传。
  // 这里不自动点击/求解挑战；只等待用户完成验证，直到同一标签真正进入非挑战页面后才回传 DOM。
  function tabReadTokenFromPage() {
    const hash = String(location.hash || '');
    const at = hash.indexOf(TAB_READ_HASH);
    let token = '';
    if (at >= 0) token = hash.slice(at + TAB_READ_HASH.length).split('&')[0];
    if (/^tr[\w-]+$/.test(token)) {
      try { sessionStorage.setItem(TAB_READ_SESSION_KEY, token); } catch (err) {}
      try { history.replaceState(null, '', location.href.replace(/#.*$/, '')); } catch (err) {}
      return token;
    }
    try { token = sessionStorage.getItem(TAB_READ_SESSION_KEY) || ''; } catch (err) { token = ''; }
    return /^tr[\w-]+$/.test(token) ? token : '';
  }

  function tabReadClearSessionToken() {
    try { sessionStorage.removeItem(TAB_READ_SESSION_KEY); } catch (err) {}
  }

  function tabReadLooksLikeChallenge(snap) {
    const html = String(snap && snap.html || '');
    const text = String(snap && snap.text || '');
    const body = `${text}\n${html}`;
    return /Just\s+a\s+moment|Performing\s+security\s+verification|Verification\s+successful\.\s*Waiting\s+for|Checking\s+your\s+browser|Enable\s+JavaScript\s+and\s+cookies\s+to\s+continue|cf-chl-|challenge-platform/i.test(body);
  }

  // 读页标签一侧：只有真实目标页才回传；Cloudflare 过渡页保持等待。
  function maybeServeTabRead() {
    const token = tabReadTokenFromPage();
    if (!token) return false;
    const req = tabReadGet('tabReadReq:' + token);
    if (!req || req.token !== token || Date.now() > Number(req.expiresAt || 0)) {
      tabReadClearSessionToken();
      return false;
    }
    if (req.origin && location.origin !== req.origin) {
      tabReadClearSessionToken();
      return false;
    }

    // 读页 worker 不显示 SiteFlow 自己的 UI，避免遮住 Android Edge 上的人工验证。
    try { const root = document.getElementById('sfe-root'); if (root) root.remove(); } catch (err) {}

    let sent = false;
    const send = snap => {
      if (sent) return;
      sent = true;
      const url = location.href.replace(/#.*$/, '');
      tabReadSet('tabReadRes:' + token, { token, url, html: String(snap.html || ''), text: String(snap.text || ''), at: Date.now() });
      tabReadClearSessionToken();
      setTimeout(() => { try { window.close(); } catch (err) {} }, 400);
    };
    const waitReady = () => {
      if (sent) return;
      const liveReq = tabReadGet('tabReadReq:' + token);
      if (!liveReq || liveReq.token !== token) { tabReadClearSessionToken(); return; }
      if (Date.now() > Number(liveReq.expiresAt || 0)) { tabReadClearSessionToken(); return; }
      if (document.readyState !== 'complete' && document.readyState !== 'interactive') {
        setTimeout(waitReady, 300);
        return;
      }
      const snap = cleanCurrentDocumentSnapshot();
      if (tabReadLooksLikeChallenge(snap)) {
        // 验证页可能原地更新，也可能同源刷新/跳转；当前文档继续轮询，刷新后由 session token 重新接管。
        setTimeout(waitReady, 500);
        return;
      }
      send(snap);
    };
    setTimeout(waitReady, 300);
    return true;
  }

  function maybeResumePendingLiveRun() {
    const pending = Store.get('pendingLiveRun', null);
    if (!pending || !pending.siteId) return;
    const age = Date.now() - Number(pending.createdAt || 0);
    if (!Number.isFinite(age) || age > 180000) {
      clearPendingLiveRun();
      return;
    }
    const site = state.sites.find(s => s.id === pending.siteId);
    if (!site) {
      clearPendingLiveRun();
      return;
    }
    const sameHost = location.hostname === site.domain || location.hostname.endsWith('.' + site.domain);
    if (!sameHost) return;
    const liveReturnUrl = liveResumeReturnUrlFromPayload(pending);
    const pendingForResume = Object.assign({}, pending, {
      __liveResumeReturnUrl: liveReturnUrl,
      originUrl: liveReturnUrl || pending.originUrl || '',
      consoleReturnUrl: liveReturnUrl || pending.consoleReturnUrl || pending.originUrl || ''
    });
    setActiveLiveResumeReturnUrl(liveReturnUrl);
    clearPendingLiveRun();
    setTimeout(() => {
      addLog(t('logResumeLiveRun', { name: site.name }), null, { level: 'navigate', status: 'running' });
      if (liveReturnUrl) addLog(t('logForcedReturnUrl', { url: liveReturnUrl }), { originUrl: liveReturnUrl, consoleReturnUrl: liveReturnUrl }, { level: 'info', status: 'running', phase: 'return-url' });
      const task = pendingForResume.runMode === 'batch'
        ? Runner.resumeBatchRun(pendingForResume)
        : Runner.runSingleSite(site.id, Object.assign({}, pendingForResume, { runMode: 'single' }));
      Promise.resolve(task).catch(err => {
        console.error('[SiteFlow Engine] resume failed', err);
        showModal(t('resumeFailed'), `<p>${escapeHtml(err && err.message ? err.message : String(err))}</p>`);
      });
    }, 700);
  }

  const Runner = {
    getPlannedSites() {
      const plan = state.settings.runPlan || DEFAULT_SETTINGS.runPlan;
      let sites = orderedSites().filter(s => s.enabled !== false);
      if (plan.type === 'groups') {
        const ids = new Set(plan.groupIds || []);
        sites = sites.filter(s => ids.has(s.group));
      } else if (plan.type === 'sites') {
        const ids = new Set(plan.siteIds || []);
        sites = sites.filter(s => ids.has(s.id));
      }
      return sites;
    },

    async runDefaultPlan() {
      if (state.running) {
        state.stopRequested = true;
        render();
        return;
      }
      const sites = this.getPlannedSites();
      if (!sites.length) {
        showModal(t('noRunnableSites'), `<p>${t('noPlanConfigured')}</p>`);
        return;
      }
      const results = [];
      const startedAt = Date.now();
      const originUrl = resolveRunReturnUrl(getRunOriginUrl()) || getRunOriginUrl();
      addLog(t('logLockBatchReturn', { url: originUrl || location.href }), { originUrl }, { level: 'info', status: 'running', phase: 'return-url' });
      const batchId = generateId('batch');
      setRunning(true);
      state.stopRequested = false;
      state.skipSiteId = '';
      state.runProgress = makeRunProgress(sites, 'default');
      startCurrentRunSession(sites, batchId, startedAt, results);
      render();
      for (let i = 0; i < sites.length; i++) {
        const site = sites[i];
        setRunProgressCurrent(sites, i);
        setCurrentRunActiveSite(site);
        renderHomeIfVisible();
        if (state.stopRequested) {
          const notRun = makeNotRunResult(site, t('msgNotRunBatchStopped'));
          results.push(notRun);
          setCurrentRunResult(notRun);
          renderHomeIfVisible();
          continue;
        }
        addLog(t('logStartRun', { name: site.name }), null, { level: 'info', status: 'running' });
        // v4.5.87: 与跳过信号竞速，使卡在步骤内部（如迟迟不返回的请求）时也能立即跳过。
        // 谁先到算谁；跳过胜出后 state.skipSiteId 已置，被放弃的 runSite 会在下一个
        // 步骤边界自行终止，其返回值不再被 await，自然丢弃。
        // 注: navigate / pageClick 触发跳转的那一刻整个页面上下文即将卸载，此时无法中断。
        const ran = await runSiteWithSkip(site, {
          runMode: 'batch',
          batchId: batchId,
          batchSiteIds: sites.map(s => s.id),
          batchIndex: i,
          batchResults: results,
          batchStartedAt: startedAt,
          originUrl,
          consoleReturnUrl: originUrl,
          createdFromUrl: location.href
        });
        let result = ran.result;
        if (!ran.skipped) {
          result = await handleManualVerifyIfNeeded(site, result, { batch: true, originUrl, consoleReturnUrl: originUrl });
        }
        results.push(result);
        setCurrentRunResult(result);
        site.lastResult = result;
        markRunProgressCompleted(site.id);
        saveSites();
        renderHomeIfVisible();
        if (state.settings.runPlan.intervalMs > 0) await sleep(state.settings.runPlan.intervalMs);
      }
      setRunning(false);
      state.stopRequested = false;
      state.skipSiteId = '';
      state.runProgress = null;
      finishCurrentRunSession();
      const summary = buildRunSummary(results, startedAt);
      state.history.unshift(summary);
      if (state.history.length > 1000) state.history.length = 1000;
      saveHistory();
      saveSites();
      render();
      await showSummaryOrReturnToOrigin(summary, originUrl, { mode: 'batch', __liveResumeReturnUrl: activeLiveResumeReturnUrl });
    },

    async resumeBatchRun(pending) {
      if (state.running) {
        showModal(t('runInProgress'), `<p>${t('runInProgressStop')}</p>`);
        return;
      }
      const siteIds = Array.isArray(pending.batchSiteIds) && pending.batchSiteIds.length ? pending.batchSiteIds : [pending.siteId];
      const sites = siteIds.map(id => state.sites.find(s => s.id === id)).filter(Boolean);
      const requestedIndex = Number(pending.batchIndex || 0);
      const currentIndex = Math.max(0, Number.isFinite(requestedIndex) ? requestedIndex : 0);
      const results = Array.isArray(pending.batchResults) ? pending.batchResults.slice() : [];
      const startedAt = Number(pending.batchStartedAt || Date.now());
      const batchId = pending.batchId || generateId('batch');
      const originUrl = resolveRunReturnUrl(pending.__liveResumeReturnUrl || pending.consoleReturnUrl || pending.originUrl) || '';
      if (currentIndex >= sites.length) {
        const summary = buildRunSummary(results, startedAt);
        state.history.unshift(summary);
        if (state.history.length > 1000) state.history.length = 1000;
        saveHistory();
        saveSites();
        render();
        await showSummaryOrReturnToOrigin(summary, originUrl, { mode: 'batch', __liveResumeReturnUrl: (pending && pending.__liveResumeReturnUrl) || activeLiveResumeReturnUrl });
        return;
      }
      setRunning(true);
      state.stopRequested = false;
      state.runProgress = makeRunProgress(sites, 'default');
      startCurrentRunSession(sites, batchId, startedAt, results);
      results.forEach(r => { if (r && r.siteId && r.status !== 'not_run') markRunProgressCompleted(r.siteId); });
      render();
      try {
        for (let i = currentIndex; i < sites.length; i++) {
          const site = sites[i];
          setRunProgressCurrent(sites, i);
          setCurrentRunActiveSite(site);
          renderHomeIfVisible();
          if (state.stopRequested) {
            const notRun = makeNotRunResult(site, t('msgNotRunBatchStopped'));
            results.push(notRun);
            setCurrentRunResult(notRun);
            renderHomeIfVisible();
            continue;
          }
          addLog(i === currentIndex ? t('logResumeBatch', { name: site.name }) : t('logContinueBatch', { name: site.name }),
          null, { level: i === currentIndex ? 'navigate' : 'info', status: 'running' });
          const options = i === currentIndex ? Object.assign({}, pending, {
            runMode: 'batch',
            batchId,
            batchSiteIds: sites.map(s => s.id),
            batchIndex: i,
            batchResults: results,
            batchStartedAt: startedAt,
            originUrl,
            consoleReturnUrl: originUrl,
            createdFromUrl: pending.createdFromUrl || location.href
          }) : {
            runMode: 'batch',
            batchId,
            batchSiteIds: sites.map(s => s.id),
            batchIndex: i,
            batchResults: results,
            batchStartedAt: startedAt,
            originUrl,
            consoleReturnUrl: originUrl,
            createdFromUrl: pending.createdFromUrl || location.href
          };
          const ran = await runSiteWithSkip(site, options);
          let result = ran.result;
          if (!ran.skipped) {
            result = await handleManualVerifyIfNeeded(site, result, { batch: true, originUrl, consoleReturnUrl: originUrl });
          }
          results.push(result);
          setCurrentRunResult(result);
          site.lastResult = result;
          markRunProgressCompleted(site.id);
          saveSites();
          renderHomeIfVisible();
          const nextIndex = i + 1;
          if (originUrl && !isCurrentOriginUrl(originUrl) && nextIndex < sites.length) {
            setRunning(false);
            state.stopRequested = false;
            state.runProgress = null;
            await returnToOriginIfNeeded({
              type: 'batch-continue',
              originUrl,
              consoleReturnUrl: originUrl,
              createdFromUrl: location.href,
              runMode: 'batch',
              batchId,
              batchSiteIds: sites.map(s => s.id),
              batchIndex: nextIndex,
              batchResults: results,
              batchStartedAt: startedAt
            });
            return;
          }
          if (state.settings.runPlan.intervalMs > 0) await sleep(state.settings.runPlan.intervalMs);
        }
      } finally {
        setRunning(false);
        state.stopRequested = false;
        state.runProgress = null;
      }
      finishCurrentRunSession();
      const summary = buildRunSummary(results, startedAt);
      state.history.unshift(summary);
      if (state.history.length > 1000) state.history.length = 1000;
      saveHistory();
      saveSites();
      render();
      await showSummaryOrReturnToOrigin(summary, originUrl, { mode: 'batch', __liveResumeReturnUrl: (pending && pending.__liveResumeReturnUrl) || activeLiveResumeReturnUrl });
    },

    async runSingleSite(siteId, options = {}) {
      if (state.running) {
        showModal(t('runInProgress'), `<p>${t('runInProgressStop')}</p>`);
        return;
      }
      const site = state.sites.find(s => s.id === siteId);
      if (!site) return;
      const startedAt = Date.now();
      setRunning(true);
      state.stopRequested = false;
      state.runProgress = makeRunProgress([site], 'single');
      startSingleRunScope(site, generateId('single'), startedAt);
      setRunProgressCurrent([site], 0);
      setCurrentRunActiveSite(site);
      closeModal();
      render();
      const originUrl = resolveRunReturnUrl(options.__liveResumeReturnUrl || options.consoleReturnUrl || options.originUrl) || getRunOriginUrl();
      options = Object.assign({}, options, {
        runMode: options.runMode || 'single',
        originUrl,
        consoleReturnUrl: originUrl,
        createdFromUrl: options.createdFromUrl || location.href
      });
      addLog(t('logLockSingleReturn', { url: originUrl || location.href }), { originUrl }, { level: 'info', status: 'running', phase: 'return-url' });
      addLog(t('logStartTestRun', { name: site.name }), null, { level: 'info', status: 'running' });
      let result;
      try {
        const ran = await runSiteWithSkip(site, options);
        result = ran.result;
        if (!ran.skipped) {
          result = await handleManualVerifyIfNeeded(site, result, Object.assign({}, options, { batch: false, originUrl, consoleReturnUrl: originUrl }));
        }
      } catch (err) {
        result = {
          siteId: site.id,
          siteName: site.name,
          domain: site.domain,
          group: site.group,
          groupName: site.groupName,
          status: 'failed',
          message: err && err.message ? err.message : String(err),
          reward: null,
          steps: [],
          raw: '',
          durationMs: Date.now() - startedAt,
          time: nowIso()
        };
      }
      setCurrentRunResult(result);
      site.lastResult = result;
      markRunProgressCompleted(site.id);
      saveSites();
      setRunning(false);
      state.stopRequested = false;
      state.runProgress = null;
      finishCurrentRunSession();
      const summary = buildRunSummary([result], startedAt);
      state.history.unshift(summary);
      if (state.history.length > 1000) state.history.length = 1000;
      saveHistory();
      render();
      await showSummaryOrReturnToOrigin(summary, originUrl, { mode: 'single', __liveResumeReturnUrl: options.__liveResumeReturnUrl || activeLiveResumeReturnUrl });
    }
  };

function findManualVerifyStepId(result) {
    const steps = Array.isArray(result && result.steps) ? result.steps : [];
    for (let i = steps.length - 1; i >= 0; i -= 1) {
      const item = steps[i] || {};
      const status = String(item.status || '');
      if ((status === 'manual_verify' || status === 'verify_waiting') && item.stepId) return String(item.stepId);
    }
    return '';
  }

  function markManualVerifyResumeResult(result, resumeStepId) {
    if (!result) return result;
    const status = String(result.status || '');
    if (status === 'done' || status === 'already') {
      const next = Object.assign({}, result, {
        status: 'success',
        message: result.message && !/已完成|今日已签到|今日已簽到/.test(result.message)
          ? result.message
          : t('mvResumeOk')
      });
      next.manualVerifyResumed = true;
      next.manualVerifyResumeStepId = resumeStepId || '';
      if (Array.isArray(next.steps)) {
        next.steps = next.steps.concat([{
          stepId: resumeStepId || '',
          action: 'manual-verify-resume',
          status: 'success',
          message: t('manualVerifyResumeAdjusted')
        }]);
      }
      return next;
    }
    result.manualVerifyResumed = true;
    result.manualVerifyResumeStepId = resumeStepId || '';
    return result;
  }

  async function handleManualVerifyIfNeeded(site, result, options) {
    if (!result || !['manual_verify', 'verify_waiting'].includes(result.status)) return result;
    options = options || {};
    const manualVerify = result.manualVerify || {};
    const currentPageVerify = manualVerify.currentPageVerify === true || result.currentPageVerify === true;
    const manualReturnUrl = currentPageVerify
      ? (resolveRunReturnUrl(options.__liveResumeReturnUrl || options.consoleReturnUrl || options.originUrl) || activeLiveResumeReturnUrl || getConfiguredConsoleReturnUrl() || '')
      : '';
    if (currentPageVerify && manualReturnUrl) {
      setActiveLiveResumeReturnUrl(manualReturnUrl);
      addLog(t('logVerifyReturnConsole', { url: manualReturnUrl }), { originUrl: manualReturnUrl, consoleReturnUrl: manualReturnUrl }, { site, level: 'info', status: 'running', phase: 'return-url' });
    }
    const action = manualVerify.action || (state.settings.runPlan && state.settings.runPlan.manualVerifyAction) || 'mark-and-continue';
    if (action !== 'pause-and-wait') {
      result.message = result.message || t('msgNeedManualVerify');
      addLog(t('logNeedVerifyContinue', { name: site.name }), null, { level: 'verify', status: 'verify_waiting' });
      return result;
    }

    const decision = await showManualVerifyWait(site, result);
    if (decision === 'continue') {
      const resumeStepId = findManualVerifyStepId(result);
      addLog(resumeStepId ? t('logVerifyResumeFrom', { name: site.name, step: resumeStepId }) : t('logVerifyThenRecheck', { name: site.name }), null, { level: 'verify', status: 'verify_waiting' });
      const retryBaseOptions = Object.assign({}, options || {});
      if (manualReturnUrl) {
        retryBaseOptions.__liveResumeReturnUrl = manualReturnUrl;
        retryBaseOptions.originUrl = manualReturnUrl;
        retryBaseOptions.consoleReturnUrl = manualReturnUrl;
      }
      const retryOptions = resumeStepId ? Object.assign({}, retryBaseOptions, {
        startAfterStepId: resumeStepId,
        resumedFromManualVerify: true,
        manualVerifyResumeStepId: resumeStepId
      }) : Object.assign({}, retryBaseOptions, {
        resumedFromManualVerify: true
      });
      // v4.5.89: 人工验证后的重跑同样可能卡死，故也走带跳过的封装。
      const retryRan = await runSiteWithSkip(site, retryOptions);
      let retryResult = retryRan.result;
      if (['manual_verify', 'verify_waiting'].includes(retryResult.status)) {
        retryResult.message = retryResult.message || t('msgStillNeedVerify');
      } else {
        retryResult = markManualVerifyResumeResult(retryResult, resumeStepId);
      }
      if (manualReturnUrl) {
        retryResult.__manualVerifyReturnUrl = manualReturnUrl;
      }
      return retryResult;
    }
    if (decision === 'skip') {
      addLog(t('logSkippedNeedVerify', { name: site.name }), null, { level: 'verify', status: 'verify_waiting' });
      return Object.assign({}, result, { status: 'skipped', message: t('skippedManualVerify'), time: nowIso() });
    }
    if (decision === 'stop') {
      state.stopRequested = true;
      addLog(t('logStoppedAtVerify', { name: site.name }), null, { level: 'verify', status: 'verify_waiting' });
      return Object.assign({}, result, { status: 'stopped', message: t('stoppedManualVerify'), time: nowIso() });
    }
    return result;
  }

  function showManualVerifyWait(site, result) {
    return new Promise(resolve => {
      closeModal();
      const root = document.getElementById('sfe-root');
      if (!root) { resolve('skip'); return; }
      const manualVerify = result.manualVerify || {};
      const verifyUrl = manualVerify.verifyUrl || result.verifyUrl || `https://${site.domain}/`;
      const currentPageVerify = manualVerify.currentPageVerify === true || result.currentPageVerify === true;
      const currentPageHint = manualVerify.currentPageHint || result.currentPageHint || t('mvCurrentPageHint');
      const modal = document.createElement('div');
      if (currentPageVerify) {
        modal.className = 'sfe-current-verify-dock';
        modal.style.cssText = [
          'position:fixed',
          'left:12px',
          'right:12px',
          'bottom:16px',
          'z-index:2147483646',
          'pointer-events:none',
          'display:flex',
          'justify-content:center'
        ].join(';');
        modal.innerHTML = `
          <div class="sfe-card" style="pointer-events:auto;width:min(520px,calc(100vw - 24px));max-height:34vh;overflow:auto;background:var(--sfe-surface,#0f172a);border:1px solid var(--sfe-border,rgba(148,163,184,.25));box-shadow:0 18px 50px rgba(0,0,0,.45);border-radius:18px;padding:12px;">
            <div class="sfe-row" style="gap:8px;align-items:center;">
              <strong>${escapeHtml(site.name)}</strong>
              <span class="sfe-tag status-manual_verify">${t('mvOnPage')}</span>
            </div>
            <div class="sfe-muted" style="margin-top:6px;">${escapeHtml(currentPageHint)}</div>
            <div class="sfe-grid" style="margin-top:10px;grid-template-columns:1fr 1fr;gap:8px;">
              <button class="sfe-btn" data-verify-action="continue">${t('mvDone')}</button>
              <button class="sfe-btn" data-verify-action="skip">${t('mvSkipSite')}</button>
            </div>
            <button class="sfe-btn danger full" style="margin-top:8px;" data-verify-action="stop">${t('mvStopAll')}</button>
          </div>
        `;
      } else {
        modal.className = 'sfe-modal';
        modal.innerHTML = `
          <div class="sfe-modal-card">
            <div class="sfe-modal-head">
              <span>${t('mvTitle')}</span>
              <div class="sfe-modal-head-actions">
                <button class="sfe-icon" data-verify-info="1" title="${t('viewFullDescription')}" aria-label="${t('viewFullDescription')}">${sfeIcon('info')}</button>
              </div>
            </div>
            <div class="sfe-modal-body">
              <div class="sfe-card">
                <div class="sfe-row"><strong>${escapeHtml(site.name)}</strong><span class="sfe-tag status-manual_verify">${t('mvNeedVerify')}</span></div>
                <div class="sfe-muted" style="margin-top:4px;">${escapeHtml(site.domain)}</div>

                <div class="sfe-grid" style="margin-top:12px;">
                  <button class="sfe-btn pending" data-verify-open="1">${t('mvBtnVerify')}</button>
                  <button class="sfe-btn primary" data-verify-action="continue">${t('mvBtnPass')}</button>
                </div>
                <div class="sfe-verify-detail" data-verify-detail hidden>
                  <div class="sfe-muted">${escapeHtml(result.message || t('mvFallbackHint'))}</div>
                  <div class="sfe-verify-step">
                    <div class="sfe-verify-step-index">1</div>
                    <div class="sfe-verify-step-body"><div class="sfe-muted">${t('mvStep1', { btn: t('mvBtnVerify') })}</div><div class="sfe-verify-url">${escapeHtml(verifyUrl)}</div></div>
                  </div>
                  <div class="sfe-verify-step">
                    <div class="sfe-verify-step-index">2</div>
                    <div class="sfe-verify-step-body"><div class="sfe-muted">${t('mvStep2')}</div></div>
                  </div>
                  <div class="sfe-verify-step">
                    <div class="sfe-verify-step-index">3</div>
                    <div class="sfe-verify-step-body"><div class="sfe-muted">${t('mvStep3', { btn: t('mvBtnPass') })}</div></div>
                  </div>
                  <div class="sfe-grid" style="margin-top:14px;">
                    <button class="sfe-btn small" data-verify-action="skip">${t('mvSkipSite')}</button>
                    <button class="sfe-btn small danger" data-verify-action="stop">${t('mvStopAll')}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }
      modal.addEventListener('click', event => {
        const infoBtn = event.target.closest('[data-verify-info]');
        if (infoBtn) {
          event.preventDefault();
          const detail = modal.querySelector('[data-verify-detail]');
          if (detail) {
            const open = detail.hasAttribute('hidden');
            if (open) detail.removeAttribute('hidden'); else detail.setAttribute('hidden', '');
            infoBtn.classList.toggle('is-on', open);
          }
          return;
        }
        const openBtn = event.target.closest('[data-verify-open]');
        if (openBtn) {
          event.preventDefault();
          try { window.open(verifyUrl, '_blank', 'noopener'); }
          catch (err) { window.location.href = verifyUrl; }
          return;
        }
        const btn = event.target.closest('[data-verify-action]');
        if (!btn) return;
        const value = btn.dataset.verifyAction || 'skip';
        modal.remove();
        state.modal = null;
        resolve(value);
      });
      root.appendChild(modal);
      state.modal = modal;
    });
  }

  function buildRunSummary(results, startedAt) {
    const counts = {};
    results.forEach(r => { counts[r.status] = (counts[r.status] || 0) + 1; });
    return {
      id: generateId('run'),
      time: nowIso(),
      durationMs: Date.now() - startedAt,
      counts,
      results: sortRunResultsBySiteOrder(results)
    };
  }

  // v4.5.95: 运行方案范围的统一标签。此前三处各写各的 ——
  // 概览用 planLabel() 拼全名、管理中心角标用「N 个分组」计数、折叠标题不存在。
  // 同一个东西三种写法，且「短了显示名称、长了显示计数」这种条件切换本身即复杂度。
  // 现统一为: 一律拼名称，超出宽度就截断加省略号。规则只有一条，只是各处宽度不同。
  function planScopeNames() {
    const plan = state.settings.runPlan || DEFAULT_SETTINGS.runPlan;
    if (plan.type === 'groups') {
      const ids = plan.groupIds || [];
      return { kind: 'groups', names: getGroups().filter(g => ids.includes(g.id)).map(g => g.name) };
    }
    if (plan.type === 'sites') {
      const ids = plan.siteIds || [];
      return { kind: 'sites', names: orderedSites().filter(x => ids.includes(x.id)).map(x => x.name) };
    }
    return { kind: 'all', names: [] };
  }

  // 宽度按「英文字符宽」计：CJK 与全角占 2，其余占 1 ——
  // 用 String.length 会把「PT站 + 社区」算作 6，实际显示宽度是 9，截断因此失效。
  function displayWidth(text) {
    let width = 0;
    for (const ch of String(text || '')) {
      const code = ch.codePointAt(0);
      const wide = (code >= 0x1100 && code <= 0x115f) || (code >= 0x2e80 && code <= 0xa4cf)
        || (code >= 0xac00 && code <= 0xd7a3) || (code >= 0xf900 && code <= 0xfaff)
        || (code >= 0xfe30 && code <= 0xfe6f) || (code >= 0xff00 && code <= 0xff60)
        || (code >= 0xffe0 && code <= 0xffe6) || (code >= 0x20000 && code <= 0x3fffd);
      width += wide ? 2 : 1;
    }
    return width;
  }

  function planScopeLabel(maxWidth) {
    const { kind, names } = planScopeNames();
    if (kind === 'all') return t('allEnabledSites');
    if (!names.length) return t(kind === 'groups' ? 'selectGroupsEmpty' : 'selectSitesEmpty');
    const limit = Number(maxWidth) > 0 ? Number(maxWidth) : 0;
    const full = names.join(' + ');
    if (!limit || displayWidth(full) <= limit) return full;
    const kept = [];
    let used = 0;
    for (const name of names) {
      const add = (kept.length ? 3 : 0) + displayWidth(name);
      if (used + add > limit - 2) break;
      kept.push(name);
      used += add;
    }
    if (!kept.length) kept.push(names[0]);
    return `${kept.join(' + ')} …`;
  }

  function planLabel() {
    const plan = state.settings.runPlan || DEFAULT_SETTINGS.runPlan;
    if (plan.type === 'all') return t('allEnabledSites');
    if (plan.type === 'groups') {
      const names = getGroups().filter(g => (plan.groupIds || []).includes(g.id)).map(g => g.name);
      return names.length ? names.join(' + ') : t('selectGroupsEmpty');
    }
    if (plan.type === 'sites') {
      const names = orderedSites().filter(s => (plan.siteIds || []).includes(s.id)).map(s => s.name);
      return names.length ? names.join(' + ') : t('selectSitesEmpty');
    }
    return t('allEnabledSites');
  }

  function getSitesForRunPlan() {
    const plan = state.settings.runPlan || DEFAULT_SETTINGS.runPlan;
    let sites = orderedSites().filter(s => s.enabled !== false);
    if (plan.type === 'groups') {
      const ids = new Set(plan.groupIds || []);
      sites = sites.filter(s => ids.has(s.group));
    } else if (plan.type === 'sites') {
      const ids = new Set(plan.siteIds || []);
      sites = sites.filter(s => ids.has(s.id));
    }
    return sites;
  }

  function getHomeViewSettings() {
    state.settings.homeView = Object.assign(structuredCloneSafe(DEFAULT_SETTINGS.homeView), state.settings.homeView || {});
    state.settings.homeView.scope = ['plan', 'all'].includes(state.settings.homeView.scope) ? state.settings.homeView.scope : 'plan';
    return state.settings.homeView;
  }

  function isHomeFollowingRunPlan() {
    return getHomeViewSettings().scope !== 'all';
  }

  function getHomeVisibleSites() {
    if (!isHomeFollowingRunPlan()) return orderedSites();
    if (state.running && state.currentRun && Array.isArray(state.currentRun.siteIds) && state.currentRun.siteIds.length) {
      const ids = new Set(state.currentRun.siteIds);
      return orderedSites().filter(site => ids.has(site.id));
    }
    return getSitesForRunPlan();
  }

  function toggleHomeViewScope() {
    const cfg = getHomeViewSettings();
    cfg.scope = cfg.scope === 'all' ? 'plan' : 'all';
    saveSettings();
    renderHomeIfVisible();
    showToast(cfg.scope === 'all' ? t('siteListShowAll') : t('siteListShowCurrentPlan'));
  }

  function siteCounts(list) {
    const source = Array.isArray(list) ? list : state.sites;
    const enabled = source.filter(s => s.enabled !== false).length;
    // v4.5.90: 原 done / verify 为全量统计，未排除停用站点 —— 停用一个卡在 verify_waiting
    // 的站，「需验证」计数会一直挂着，而它本轮根本不参与运行。与 enabled 口径对齐。
    const active = source.filter(s => s.enabled !== false);
    const done = active.filter(s => ['done', 'already', 'success'].includes(getCurrentRunResult(s).status)).length;
    const verify = active.filter(s => ['manual_verify', 'verify_waiting'].includes(getCurrentRunResult(s).status)).length;
    return { total: source.length, enabled, done, verify };
  }

  function makeRunProgress(sites, mode) {
    return {
      mode: mode || 'default',
      total: sites.length,
      currentIndex: 0,
      currentSiteId: '',
      currentSiteName: '',
      pendingSiteIds: sites.map(site => site.id),
      completedSiteIds: [],
      waitingCount: sites.length,
      startedAt: Date.now()
    };
  }

  function setRunProgressCurrent(sites, index) {
    if (!state.runProgress) return;
    const site = sites[index];
    state.runProgress.currentIndex = index + 1;
    state.runProgress.currentSiteId = site ? site.id : '';
    state.runProgress.currentSiteName = site ? site.name : '';
    state.runProgress.pendingSiteIds = sites.slice(index + 1).map(item => item.id);
    state.runProgress.waitingCount = Math.max(0, sites.length - index - 1);
  }

  function markRunProgressCompleted(siteId) {
    if (!state.runProgress || !siteId) return;
    if (!state.runProgress.completedSiteIds.includes(siteId)) state.runProgress.completedSiteIds.push(siteId);
  }

  function getRunDisplayStatus(site) {
    const progress = state.runProgress;
    // v4.5.90: 停用的站点显示「已禁用」，而不是继续挂着上一轮的运行结果。
    // 停用是当前事实，历史结果是过去时 —— 后者会造成假待办
    // （如停用一个卡在 verify_waiting 的站，标签一直提示「等待验证」，而它根本不会再跑）。
    // 历史结果未丢，点进运行详情仍可查看。
    // 例外: 正在跑的不判禁用 —— 单站测试运行允许对停用站点执行。
    if (site && site.enabled === false && !(state.running && progress && progress.currentSiteId === site.id)) {
      return 'disabled';
    }
    if (state.running && progress) {
      if (!isSiteInCurrentRunScope(site)) return (site.lastResult && site.lastResult.status) || 'idle';
      if (progress.currentSiteId === site.id) return 'running';
      // v4.5.88: 批次进行中，未轮到的站点应显示「等待中」而非「未运行」——
      // 前者是「排着，马上到」，后者是「本轮不会跑了」。
      // 注: 批次运行时卡片状态不读 site.lastResult，而是由本函数从 runProgress 直接算，
      // 故 4.5.87 往 lastResult 写 waiting 对显示无效，真正的开关在这一行。
      if ((progress.pendingSiteIds || []).includes(site.id)) return 'waiting';
    }
    const result = getCurrentRunResult(site);
    return (result && result.status) || 'not_run';
  }

  // v4.5.41: 此处原有第二份 clampNumber(不处理非有限数)。函数声明提升下后定义覆盖前定义，
  // 全部调用点实际使用的一直是下方 11xxx 行那份(遇 NaN 返回 min)，故删除该重复定义，行为不变。
  function createStyles() {
    const style = document.createElement('style');
    style.id = 'siteflow-engine-style';
    style.textContent = `
      /* v4.5.17: 命中区 52px 保证触摸目标,可见圆 44px 由 ::before 绘制(对齐 V5 visualSize/hitSize 分离) */
      #sfe-root[data-theme="light"]{--sfe-header-ring:rgba(255,255,255,.38);}
      #sfe-root[data-theme="dark"]{--sfe-header-ring:rgba(148,163,184,.09);}
      #sfe-root,#sfe-root *{-webkit-tap-highlight-color:transparent !important;}
      #sfe-root button,#sfe-root [role="button"],#sfe-root a,#sfe-root .sfe-icon,#sfe-root .sfe-btn,#sfe-root .sfe-switch,#sfe-root .sfe-site,#sfe-root .sfe-result-card,#sfe-root .sfe-drag-handle,#sfe-root .sfe-copy-btn,#sfe-root .sfe-menu-item,#sfe-root .sfe-run-menu button{outline:none !important;-webkit-tap-highlight-color:transparent !important;touch-action:manipulation;}
      #sfe-root button,#sfe-root .sfe-icon,#sfe-root .sfe-btn,#sfe-root .sfe-switch,#sfe-root .sfe-drag-handle,#sfe-root .sfe-copy-btn,#sfe-root .sfe-menu-item{appearance:none;-webkit-appearance:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;}
      /* v4.5.107: 原生控件默认不继承 font-family，其文字会落到设备系统字体，
         与 #sfe-root 的字体栈不是同一套（中文字形、度量、居中落点均受影响）。
         此前 .sfe-title-home / button.sfe-list-card / .sfe-menu-card /
         .sfe-discovery-chip button 各自单点补过，此处收口。
         textarea 不纳入：.sfe-textarea 显式用等宽字体，本规则特异度会压过它。 */
      #sfe-root button,#sfe-root input,#sfe-root select{font-family:inherit;}
      #sfe-root button:focus,#sfe-root button:focus-visible,#sfe-root button:active,#sfe-root .sfe-icon:focus,#sfe-root .sfe-icon:focus-visible,#sfe-root .sfe-icon:active,#sfe-root .sfe-btn:focus,#sfe-root .sfe-btn:focus-visible,#sfe-root .sfe-btn:active,#sfe-root .sfe-switch:focus,#sfe-root .sfe-switch:focus-visible,#sfe-root .sfe-switch:active,#sfe-root .sfe-copy-btn:focus,#sfe-root .sfe-copy-btn:focus-visible,#sfe-root .sfe-copy-btn:active,#sfe-root .sfe-menu-item:focus,#sfe-root .sfe-menu-item:focus-visible,#sfe-root .sfe-menu-item:active,#sfe-root .sfe-result-card:focus,#sfe-root .sfe-result-card:focus-visible,#sfe-root .sfe-result-card:active,#sfe-root .sfe-site:focus,#sfe-root .sfe-site:focus-visible,#sfe-root .sfe-site:active{outline:none !important;-webkit-tap-highlight-color:transparent !important;}
      #sfe-root .sfe-icon:active,#sfe-root .sfe-btn:active,#sfe-root .sfe-copy-btn:active,#sfe-root .sfe-menu-item:active{background:var(--sfe-ds-line-slate-12,rgba(226,232,240,0.24)) !important;box-shadow:none !important;transform:scale(.96);}
      #sfe-root .sfe-switch:active,#sfe-root .sfe-drag-handle:active{box-shadow:none !important;}
      #sfe-root,#sfe-root *{-webkit-tap-highlight-color:rgba(0,0,0,0) !important;-webkit-touch-callout:none;}
      #sfe-root button,#sfe-root [role="button"],#sfe-root [data-action],#sfe-root [data-modal-close],#sfe-root .sfe-site,#sfe-root .sfe-result-card,#sfe-root .sfe-drag-handle,#sfe-root .sfe-switch,#sfe-root .sfe-menu-card,.sfe-run-menu-item{background-clip:padding-box;outline:none !important;-webkit-tap-highlight-color:rgba(0,0,0,0) !important;}
      #sfe-root button:focus,#sfe-root button:focus-visible,#sfe-root [role="button"]:focus,#sfe-root [role="button"]:focus-visible,#sfe-root [data-action]:focus,#sfe-root [data-action]:focus-visible,#sfe-root [data-modal-close]:focus,#sfe-root [data-modal-close]:focus-visible,#sfe-root .sfe-site:focus,#sfe-root .sfe-site:focus-visible,#sfe-root .sfe-result-card:focus,#sfe-root .sfe-result-card:focus-visible{outline:none !important;box-shadow:none !important;}
      #sfe-root .sfe-press-clean,#sfe-root .sfe-press-clean:focus,#sfe-root .sfe-press-clean:focus-visible,#sfe-root .sfe-press-clean:active{outline:none !important;-webkit-tap-highlight-color:rgba(0,0,0,0) !important;}
      @media (hover:none),(pointer:coarse){
        #sfe-root .sfe-icon:hover,#sfe-root .sfe-icon:active,#sfe-root .sfe-icon.sfe-press-clean{background:var(--sfe-ds-control,hsl(217 34% 24%)) !important;box-shadow:none !important;}
        #sfe-root .sfe-icon.danger:hover,#sfe-root .sfe-icon.danger:active,#sfe-root .sfe-icon.danger.sfe-press-clean{background:rgba(127,29,29,.22) !important;}
        #sfe-root .sfe-btn:hover,#sfe-root .sfe-btn:active,#sfe-root .sfe-btn.sfe-press-clean{background:var(--sfe-ds-control,hsl(217 34% 24%)) !important;box-shadow:none !important;}
        #sfe-root .sfe-btn.danger:hover,#sfe-root .sfe-btn.danger:active,#sfe-root .sfe-btn.danger.sfe-press-clean{background:rgba(127,29,29,.22) !important;}
        #sfe-root .sfe-copy-btn:hover,#sfe-root .sfe-copy-btn:active,#sfe-root .sfe-copy-btn.sfe-press-clean{background:var(--sfe-ds-control,hsl(217 34% 24%)) !important;box-shadow:none !important;}
        #sfe-root .sfe-menu-item:hover,#sfe-root .sfe-menu-item:active,#sfe-root .sfe-menu-item.sfe-press-clean,#sfe-root .sfe-run-menu-item:hover,#sfe-root .sfe-run-menu-item:active,#sfe-root .sfe-run-menu-item.sfe-press-clean{background:transparent !important;box-shadow:none !important;}
        #sfe-root .sfe-site:not(.is-running):hover,#sfe-root .sfe-site:not(.is-running):active,#sfe-root .sfe-site:not(.is-running).sfe-press-clean{background:var(--sfe-ds-canvas,hsl(222 48% 8%)) !important;border-color:var(--sfe-ds-line-white-08,rgba(226,232,240,0.24)) !important;box-shadow:none !important;}
        #sfe-root .sfe-result-card:hover,#sfe-root .sfe-result-card:active,#sfe-root .sfe-result-card.sfe-press-clean{background:var(--sfe-ds-canvas,hsl(222 48% 8%)) !important;border-color:var(--sfe-ds-line-white-08,rgba(226,232,240,0.24)) !important;box-shadow:none !important;}
        #sfe-root .sfe-drag-handle:hover,#sfe-root .sfe-drag-handle:active,#sfe-root .sfe-drag-handle.sfe-press-clean{background:var(--sfe-ds-control,hsl(217 34% 24%)) !important;box-shadow:none !important;}
        #sfe-root .sfe-switch:hover,#sfe-root .sfe-switch:active,#sfe-root .sfe-switch.sfe-press-clean{box-shadow:none !important;}
        #sfe-root .sfe-icon:active,#sfe-root .sfe-btn:active,#sfe-root .sfe-copy-btn:active,#sfe-root .sfe-run-menu-item:active,#sfe-root .sfe-site:active,#sfe-root .sfe-result-card:active{transform:scale(.985);}
      }

      #sfe-root,
      #sfe-root[data-theme-route="dark-solid"]{
        --sfe-ds-bg:#020617;
        --sfe-ds-canvas:#0b1220;
        --sfe-ds-card:#111827;
        --sfe-ds-panel:#0f172a;
        --sfe-ds-control:#1f2937;
        --sfe-ds-control-hover:#334155;
        --sfe-ds-control-pressed:#273449;
        --sfe-ds-list-hover:#101a2e;
        --sfe-ds-deep:#071120;
        --sfe-ds-text:#e5e7eb;
        --sfe-ds-text-strong:#f8fafc;
        --sfe-ds-text-white:#ffffff;
        --sfe-ds-text-white-short:#fff;
        --sfe-ds-muted:#94a3b8;
        --sfe-ds-muted-strong:#cbd5e1;
        --sfe-ds-slate-100:#f1f5f9;
        --sfe-ds-slate-200:#e2e8f0;
        --sfe-ds-zinc-50:#f9fafb;
        --sfe-ds-slate-800:#1e293b;
        --sfe-ds-accent-blue:#60a5fa;
        --sfe-ds-accent-blue-strong:#2563eb;
        --sfe-ds-accent-blue-soft:#bfdbfe;
        --sfe-ds-success-soft:#34d399;
        --sfe-ds-danger-soft:#f87171;
        --sfe-ds-warn-soft:#fde68a;
        --sfe-ds-warn:#fbbf24;
        --sfe-ds-line-white-08:rgba(255,255,255,.08);
        --sfe-ds-line-white-10:rgba(255,255,255,.10);
        --sfe-ds-line-white-12:rgba(255,255,255,.12);
        --sfe-ds-line-white-14:rgba(255,255,255,.14);
        --sfe-ds-line-slate-12:rgba(148,163,184,.12);
        --sfe-ds-line-slate-14:rgba(148,163,184,.14);
        --sfe-ds-line-slate-16:rgba(148,163,184,.16);
        --sfe-ds-line-slate-18:rgba(148,163,184,.18);
        --sfe-ds-line-slate-22:rgba(148,163,184,.22);
        --sfe-ds-line-slate-24:rgba(148,163,184,.24);
        --sfe-ds-line-slate-26:rgba(148,163,184,.26);
        --sfe-ds-line-slate-28:rgba(148,163,184,.28);
        --sfe-ds-line-slate-30:rgba(148,163,184,.30);
        --sfe-ds-accent-blue-12:rgba(96,165,250,.12);
        --sfe-ds-accent-blue-18:rgba(96,165,250,.18);
        --sfe-ds-accent-blue-22:rgba(96,165,250,.22);
        --sfe-ds-blue-14:rgba(59,130,246,.14);
        --sfe-ds-shadow-45:rgba(0,0,0,.45);
        --sfe-ds-overlay-50:rgba(0,0,0,.5);
        --sfe-surface-root:var(--sfe-ds-bg);
        --sfe-surface-canvas:var(--sfe-ds-canvas);
        --sfe-surface-panel:var(--sfe-ds-panel);
        --sfe-surface-card:var(--sfe-ds-card);
        --sfe-surface-control:var(--sfe-ds-control);
        --sfe-content-primary:var(--sfe-ds-text);
        --sfe-content-strong:var(--sfe-ds-text-strong);
        --sfe-content-muted:var(--sfe-ds-muted);
        --sfe-content-muted-strong:var(--sfe-ds-muted-strong);
        --sfe-line-default:var(--sfe-ds-line-white-08);
        --sfe-line-soft:var(--sfe-ds-line-slate-12);
      }

      #sfe-root{--sfe-header-h:50px;--sfe-header-m:17px;--sfe-icon-size:34px;--sfe-select-pad-r:44px;position:fixed;inset:0;z-index:2147483001;display:none;background:var(--sfe-ds-overlay-50,rgba(0,0,0,.5));font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans SC",sans-serif;color:var(--sfe-ds-text,hsl(214 32% 90%));}
      html.sfe-console-active,body.sfe-console-active{background:var(--sfe-ds-canvas,hsl(222 48% 8%)) !important;background-image:none !important;opacity:1 !important;filter:none !important;-webkit-filter:none !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;mix-blend-mode:normal !important;}
      html.sfe-console-active{color-scheme:dark;}
      html.sfe-console-active body.sfe-console-active{min-height:100dvh;}
      #sfe-root.sfe-open{display:block;}
      #sfe-root.sfe-console-mode{display:block;background:var(--sfe-ds-canvas,hsl(222 48% 8%)) !important;background-image:none !important;opacity:1 !important;filter:none !important;-webkit-filter:none !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;mix-blend-mode:normal !important;isolation:isolate !important;color-scheme:dark;}
      #sfe-root.sfe-console-mode:not(.sfe-open) .sfe-panel{display:none !important;}
      #sfe-root.sfe-console-mode.sfe-open{display:block;background:var(--sfe-ds-canvas,hsl(222 48% 8%)) !important;}
      #sfe-root.sfe-console-mode::before{content:'';position:fixed;inset:0;background:var(--sfe-ds-canvas,hsl(222 48% 8%)) !important;background-image:none !important;z-index:0;pointer-events:none;opacity:1 !important;}
      #sfe-root.sfe-console-mode .sfe-panel{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;max-height:none;border-radius:0;border-color:transparent;background:var(--sfe-ds-canvas,hsl(222 48% 8%)) !important;background-image:none !important;box-shadow:none;z-index:1;opacity:1 !important;}
      #sfe-root.sfe-console-mode .sfe-header{background:var(--sfe-ds-card,hsl(220 42% 14%)) !important;border-bottom-color:var(--sfe-ds-line-slate-18,rgba(226,232,240,0.34));opacity:1 !important;}
      #sfe-root.sfe-console-mode .sfe-body{background:var(--sfe-ds-canvas,hsl(222 48% 8%)) !important;background-image:none !important;opacity:1 !important;}
      #sfe-root.sfe-console-mode .sfe-card,#sfe-root.sfe-console-mode .sfe-site,#sfe-root.sfe-console-mode .sfe-modal-card{background:var(--sfe-ds-card,hsl(220 42% 14%)) !important;background-image:none !important;opacity:1 !important;}
      #sfe-root.sfe-console-mode .sfe-modal{background:var(--sfe-ds-canvas,hsl(222 48% 8%)) !important;background-image:none !important;z-index:2147483002 !important;opacity:1 !important;}
      #sfe-root.sfe-console-mode .sfe-modal-card{position:relative;z-index:2147483003;background:var(--sfe-ds-card,hsl(220 42% 14%)) !important;background-image:none !important;opacity:1 !important;}
      #sfe-root.sfe-console-mode #sfe-toast{z-index:2147483005 !important;}
      #sfe-root.sfe-console-mode .sfe-run-menu{z-index:2147483006 !important;background:var(--sfe-menu-bg-solid,var(--sfe-ds-card,hsl(220 42% 14%))) !important;opacity:1 !important;}
      #sfe-root.sfe-console-mode .sfe-modal-head{background:var(--sfe-ds-canvas,hsl(222 48% 8%)) !important;opacity:1 !important;}
      #sfe-root.sfe-console-mode .sfe-modal-body{background:var(--sfe-ds-modal-body,hsl(220 42% 14%)) !important;opacity:1 !important;}
      #sfe-root.sfe-console-mode .sfe-title,
      #sfe-root.sfe-console-mode .sfe-site-name,
      #sfe-root.sfe-console-mode .sfe-home-name-text,
      #sfe-root.sfe-console-mode .sfe-name-text,
      #sfe-root.sfe-console-mode .sfe-list-title{color:var(--sfe-ds-text-strong,hsl(210 40% 95%)) !important;text-shadow:none !important;}
      #sfe-root.sfe-console-mode .sfe-card-desc,
      #sfe-root.sfe-console-mode .sfe-muted,
      #sfe-root.sfe-console-mode .sfe-detail,
      #sfe-root.sfe-console-mode .sfe-label{color:#aeb9c7 !important;}
      /* v4.4.8.13.6 light-console muted correction: order-50 的 #aeb9c7 是 dark 控制台对比补丁,
         无主题门控导致 light 控制台浅字打白底。此规则为纯增量覆盖,dark 原规则零改动。 */
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-card-desc,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-muted,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-detail,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-label{color:var(--sfe-ds-muted,hsl(215 18% 44%)) !important;}
      .sfe-panel{position:absolute;right:12px;bottom:12px;width:min(420px,calc(100vw - 24px));max-height:min(760px,calc(100vh - 24px));border-color:transparent;border-radius:20px;box-shadow:0 24px 80px var(--sfe-ds-shadow-45,rgba(0,0,0,.45));overflow:hidden;display:flex;flex-direction:column;}
      @media(max-width:520px){
        .sfe-panel{
          position:fixed;
          inset:0;
          width:100vw;
          height:100vh;
          height:100dvh;
          max-height:none;
          border-radius:0;
          border:0;
        }
        .sfe-body{
          padding:10px;
          padding-bottom:calc(10px + env(safe-area-inset-bottom,0px));
          -webkit-overflow-scrolling:touch;
        }
      }
      .sfe-header{position:absolute;top:0;left:0;right:0;z-index:5;height:var(--sfe-header-h);margin:var(--sfe-header-m);background:var(--sfe-ds-card,hsl(220 42% 14%));display:flex;align-items:center;justify-content:space-between;padding:0 8px 0 16px;border-bottom:none;border-radius:999px;box-shadow:0 0 0 5px var(--sfe-header-ring,rgba(148,163,184,.09)),0 3px 10px rgba(2,6,23,.14),0 10px 30px rgba(2,6,23,.10);transition:height .18s ease,margin .18s ease,box-shadow .18s ease;}
      .sfe-panel.is-scrolled .sfe-header{height:42px;margin:13px 17px;box-shadow:0 0 0 5px var(--sfe-header-ring,rgba(148,163,184,.09)),0 4px 14px rgba(2,6,23,.18),0 14px 38px rgba(2,6,23,.13);}
      .sfe-title-home{transition:font-size .18s ease,padding .18s ease;}
      .sfe-panel.is-scrolled .sfe-title-home{font-size:14px;padding:4px 6px;}
      /* v4.5.279: 限定到标题栏。原写法漏了 .sfe-header，滚动时面板里所有图标按钮都缩成 32px，
         站点列表的「…」随之变矮，旁边的开关不缩，就高出一截；内容区其它图标按钮也跟着微跳。 */
      .sfe-panel.is-scrolled .sfe-header .sfe-icon{height:32px;width:32px;min-width:32px;}
      .sfe-icon{transition:height .18s ease,width .18s ease,min-width .18s ease,background-color .14s ease;}
      @media (prefers-reduced-motion:reduce){.sfe-header,.sfe-title-home,.sfe-icon{transition:none;}}
      .sfe-title{font-weight:900;font-size:16px;letter-spacing:.2px;}
      .sfe-title-home{appearance:none;-webkit-appearance:none;border-color:transparent;background:transparent;color:inherit;margin:0;padding:8px 6px;border-radius:12px;font-family:inherit;font-size:16px;font-weight:800;line-height:1.15;letter-spacing:.2px;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;}
      .sfe-title-home:active{background:var(--sfe-ds-line-slate-12,rgba(226,232,240,0.24));transform:translateY(1px);}
      .sfe-title-home:focus-visible{outline:2px solid rgba(96,165,250,.7);outline-offset:2px;}
      .sfe-actions{display:flex;gap:8px;align-items:center;}
      /* v4.5.121: SVG 图标。display:block 使其成为唯一的 flex 子项，由 .sfe-icon 的
         align-items/justify-content 直接几何居中，不经过任何文字行盒。 */
      .sfe-svg-icon{width:18px;height:18px;display:block;flex:0 0 auto;pointer-events:none;}
      /* v4.5.123: 悬浮球原字号 25px，通用 18px 偏小，单列一档 */
      /* v4.5.127: .sfe-sort-chevron 原字号 14px，通用 18px 偏大，单列一档 */
      .sfe-sort-chevron .sfe-svg-icon{width:14px;height:14px;}
      /* v4.5.128: .sfe-module-icon 为 34×34 容器，通用 18px 偏小，单列一档 */
      .sfe-module-icon .sfe-svg-icon{width:20px;height:20px;}
      /* v4.5.131: 模块图标配色。色相避开语义占用（蓝 217 主操作 / 琥珀 38 待办 / 绿 成功）；
         advanced 用红为语义相符（高风险），非装饰。各档明度经逐色相下探，
         图标色对容器底均 ≥ 4.5:1。挂在既有 data-view 上，标记零改动。 */
      #sfe-root .sfe-card-module[data-view="global-discovery"] .sfe-module-icon{background:hsl(193 72% 93%);color:hsl(193 72% 33%);}
      #sfe-root .sfe-card-module[data-view="run-plan"] .sfe-module-icon{background:hsl(258 72% 93%);color:hsl(258 72% 44%);}
      #sfe-root .sfe-card-module[data-view="site-manage"] .sfe-module-icon{background:hsl(217 72% 93%);color:hsl(217 72% 44%);}
      #sfe-root .sfe-card-module[data-view="data"] .sfe-module-icon{background:hsl(280 72% 93%);color:hsl(280 72% 44%);}
      #sfe-root .sfe-card-module[data-view="logs"] .sfe-module-icon{background:hsl(172 72% 93%);color:hsl(172 72% 28%);}
      #sfe-root .sfe-card-module[data-view="appearance"] .sfe-module-icon{background:hsl(322 72% 93%);color:hsl(322 72% 43%);}
      #sfe-root .sfe-card-module[data-view="advanced"] .sfe-module-icon{background:hsl(0 72% 93%);color:hsl(0 72% 44%);}
      /* v4.5.130: chip 内删除按钮，与 chip 字号 12px 一致 */
      .sfe-discovery-chip button .sfe-svg-icon{width:12px;height:12px;}
      .sfe-icon{width:var(--sfe-icon-size);height:var(--sfe-icon-size);border-radius:12px;border-color:transparent;background:var(--sfe-ds-control,hsl(217 34% 24%));color:var(--sfe-ds-zinc-50,#f9fafb);font-size:16px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;}
      .sfe-icon:disabled{opacity:.45;cursor:not-allowed;}
      .sfe-icon:hover{background:var(--sfe-ds-control-pressed,hsl(217 34% 22%));}
      .sfe-body{overflow:auto;overflow-anchor:none;padding:calc(var(--sfe-header-m) * 2 + var(--sfe-header-h)) 12px 12px;flex:1;background:linear-gradient(180deg,var(--sfe-ds-card,hsl(220 42% 14%)),var(--sfe-ds-panel,hsl(222 48% 9%)));}
      .sfe-card{border-color:transparent;border-radius:20px;padding:12px;margin-bottom:10px;box-shadow:0 1px 2px rgba(2,6,23,.06),0 4px 12px rgba(2,6,23,.04);}
      .sfe-card-module{display:block;width:100%;text-align:left;cursor:pointer;border-radius:22px;padding:11px 14px;margin-bottom:10px;background:linear-gradient(180deg,rgba(30,41,59,.82),rgba(15,23,42,.92));border-color:transparent;transition:background .16s ease,border-color .16s ease,transform .12s ease;}
      .sfe-card-module:hover{background:linear-gradient(180deg,rgba(37,50,75,.9),rgba(15,23,42,.96));}
      .sfe-card-module:active{transform:scale(.992);}
      .sfe-module-head{display:flex;align-items:center;gap:12px;min-width:0;}
      .sfe-module-icon{width:34px;height:34px;border-radius:14px;display:flex;align-items:center;justify-content:center;flex:0 0 auto;background:var(--sfe-ds-blue-14,rgba(59,130,246,.14));border-color:transparent;font-size:18px;}
      .sfe-module-body{min-width:0;flex:1;}
      .sfe-module-title{display:flex;align-items:center;justify-content:space-between;gap:10px;font-weight:900;font-size:15px;color:var(--sfe-ds-text-strong,hsl(210 40% 95%));margin-bottom:0;}
      .sfe-card-list{border-radius:22px;border-color:transparent;}
      .sfe-card-summary{border-radius:20px;background:linear-gradient(180deg,rgba(17,24,39,.96),rgba(15,23,42,.94));}
      .sfe-card-risk{border-radius:18px;border-color:transparent;background:rgba(120,53,15,.12);}
      .sfe-card-risk.danger{border-color:transparent;background:rgba(127,29,29,.16);}
      .sfe-card-action{border-radius:20px;border-color:transparent;background:rgba(30,41,59,.52);}
      .sfe-card-result{border-radius:20px;background:var(--sfe-ds-canvas,hsl(222 48% 8%));border-color:transparent;}
      .sfe-card-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:6px;}
      .sfe-card-desc{color:var(--sfe-ds-muted,hsl(214 28% 77%));font-size:12px;line-height:1.55;}
      .sfe-card-tags{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:8px;}
      .sfe-card-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;}
      /* v4.4.0.9 list-card-consistency: shared medium-density list card structure. */
      .sfe-list-card{display:block;width:100%;text-align:left;text-decoration:none;border-radius:22px;padding:14px;margin-bottom:10px;border-color:transparent;box-shadow:0 1px 2px rgba(2,6,23,.06),0 4px 12px rgba(2,6,23,.04);box-sizing:border-box;overflow:hidden;}
      button.sfe-list-card{font:inherit;appearance:none;-webkit-appearance:none;cursor:pointer;}
      .sfe-list-card:active{transform:scale(.995);}
      .sfe-list-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;min-width:0;}
      .sfe-list-main{min-width:0;flex:1 1 auto;overflow:hidden;}
      .sfe-list-card-title{display:flex;align-items:center;gap:7px;min-width:0;font-size:13px;font-weight:800;color:var(--sfe-ds-text-strong,hsl(210 40% 95%));line-height:1.35;}
      .sfe-list-title-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      .sfe-list-aside{display:flex;align-items:center;gap:6px;flex:0 0 auto;min-width:0;max-width:44%;justify-content:flex-end;flex-wrap:wrap;}
      .sfe-list-subtitle{margin-top:5px;color:var(--sfe-ds-muted,hsl(214 28% 77%));font-size:12px;line-height:1.45;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      .sfe-list-desc{margin-top:6px;color:var(--sfe-ds-muted,hsl(214 28% 77%));font-size:12px;line-height:1.5;min-width:0;overflow:hidden;word-break:break-word;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;}
      .sfe-list-tags{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:8px;min-width:0;}
      .sfe-list-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;min-width:0;}
      .sfe-list-actions .sfe-btn{flex:1 1 auto;min-width:86px;}
      /* v4.5.146: 行内拨盘。父级是 flex 行，align-items:center 会把恒高 56px 的拨盘
         拉成内容高；上一条的 flex/min-width 也会落到拨盘条目上，压掉 width:100%。
         故在此上下文里让拨盘独占整行，并解除对条目的 flex 约束。 */
      .sfe-list-actions .sfe-dial{flex:1 1 100%;align-self:stretch;margin-top:0;}
      #sfe-root .sfe-list-actions .sfe-dial-item{flex:0 0 auto;min-width:0;}
      .sfe-list-card.is-disabled{opacity:.72;}
      /* v4.4.1 detail-card-consistency: shared detail-page card hierarchy. */
      .sfe-detail-card{box-sizing:border-box;max-width:100%;overflow:hidden;}
      .sfe-detail-summary{border-radius:22px;background:linear-gradient(180deg,rgba(30,41,59,.94),rgba(15,23,42,.96));border-color:transparent;}
      .sfe-detail-risk{border-radius:20px;}.sfe-detail-risk strong{color:var(--sfe-ds-warn-soft,#fde68a);}
      .sfe-detail-action{border-radius:20px;background:rgba(30,41,59,.56);border-color:transparent;}
      .sfe-detail-result{border-radius:20px;background:rgba(11,18,32,.96);border-color:transparent;}
      .sfe-detail-section{border-radius:20px;background:rgba(15,23,42,.72);border-color:transparent;}
      .sfe-detail-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;min-width:0;margin-bottom:8px;}
      .sfe-detail-title{min-width:0;font-size:15px;font-weight:900;color:var(--sfe-ds-text-strong,hsl(210 40% 95%));line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      .sfe-detail-subtitle{color:var(--sfe-ds-muted,hsl(214 28% 77%));font-size:12px;line-height:1.5;word-break:break-word;}
      .sfe-detail-kv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px;}
      .sfe-detail-kv-item{min-width:0;border-color:transparent;background:rgba(15,23,42,.52);border-radius:14px;padding:8px;}
      .sfe-detail-kv-label{font-size:11px;color:var(--sfe-ds-muted,hsl(214 28% 77%));line-height:1.3;}
      .sfe-detail-kv-value{margin-top:2px;font-size:12px;color:var(--sfe-ds-text,hsl(214 32% 90%));font-weight:800;line-height:1.35;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      /* v4.4.2 risk-and-permission-card-system: unified visual grammar for risk and permission gates. */
      .sfe-risk-card{position:relative;border-radius:20px;overflow:hidden;}
      .sfe-risk-card::before{content:'';position:absolute;inset:0 auto 0 0;width:3px;background:rgba(245,158,11,.72);pointer-events:none;}
      .sfe-risk-card.is-l0::before{background:rgba(34,197,94,.72);}
      .sfe-risk-card.is-l1::before{background:rgba(245,158,11,.72);}
      .sfe-risk-card.is-l2::before{background:rgba(249,115,22,.76);}
      .sfe-risk-card.is-l3::before,.sfe-risk-card.is-l4::before{background:rgba(239,68,68,.82);}
      .sfe-risk-card.is-l3,.sfe-risk-card.is-l4{border-color:transparent;background:rgba(127,29,29,.16);}
      .sfe-risk-chips{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:10px;min-width:0;}
      .sfe-permission-list{display:grid;gap:8px;margin-top:12px;}
      .sfe-permission-row{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;min-width:0;border-color:transparent;background:rgba(15,23,42,.46);border-radius:14px;padding:9px 10px;}
      .sfe-permission-main{min-width:0;flex:1;}
      .sfe-permission-title{font-size:12px;font-weight:800;color:var(--sfe-ds-text-strong,hsl(210 40% 95%));line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      .sfe-permission-desc{margin-top:3px;font-size:11px;line-height:1.45;color:var(--sfe-ds-muted,hsl(214 28% 77%));word-break:break-word;}
      .sfe-permission-state{flex:0 0 auto;border-radius:999px;padding:4px 7px;font-size:11px;font-weight:900;line-height:1;border-color:transparent;color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));background:rgba(15,23,42,.7);white-space:nowrap;}
      .sfe-permission-state.is-on{border-color:transparent;color:var(--sfe-ds-success-soft,#34d399);background:var(--sfe-tone-permission-on-bg,rgba(22,101,52,.24));}
      .sfe-permission-state.is-off{border-color:transparent;color:var(--sfe-ds-danger-soft,#f87171);background:var(--sfe-tone-permission-off-bg,rgba(127,29,29,.22));}
      .sfe-permission-state.is-warn{border-color:transparent;color:var(--sfe-ds-warn-soft,#fde68a);background:var(--sfe-tone-permission-warn-bg,rgba(120,53,15,.18));}
      .sfe-risk-note{margin-top:10px;border-radius:14px;border:1px dashed transparent;background:var(--sfe-ui-notice-bg,rgba(2,6,23,.24));padding:9px 10px;color:var(--sfe-ds-muted,hsl(214 28% 77%));font-size:12px;line-height:1.5;word-break:break-word;}
      /* v4.4.3 action-and-confirmation-ui: shared confirmation cards for destructive or side-effectful actions. */
      .sfe-confirm-card{position:relative;border-radius:20px;overflow:hidden;border-color:transparent;background:rgba(15,23,42,.82);}
      .sfe-confirm-card::before{content:'';position:absolute;inset:0 auto 0 0;width:3px;background:rgba(96,165,250,.78);pointer-events:none;}
      .sfe-confirm-card.is-warning{border-color:transparent;background:var(--sfe-tone-confirm-warning-bg,rgba(120,53,15,.14));}
      .sfe-confirm-card.is-warning::before{background:rgba(245,158,11,.82);}
      .sfe-confirm-card.is-danger{border-color:transparent;background:var(--sfe-tone-confirm-danger-bg,rgba(127,29,29,.18));}
      .sfe-confirm-card.is-danger::before{background:rgba(239,68,68,.88);}
      .sfe-confirm-card.is-info::before{background:rgba(56,189,248,.76);}
      .sfe-confirm-title{font-size:15px;font-weight:900;color:var(--sfe-ds-text-strong,hsl(210 40% 95%));line-height:1.35;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      .sfe-confirm-subtitle{margin-top:6px;color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));font-size:12px;line-height:1.55;word-break:break-word;}
      .sfe-confirm-detail-list{display:grid;gap:7px;margin-top:12px;}
      .sfe-confirm-detail{display:flex;gap:8px;align-items:flex-start;border-color:transparent;background:var(--sfe-ui-notice-bg,rgba(2,6,23,.24));border-radius:13px;padding:8px 9px;color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));font-size:12px;line-height:1.45;word-break:break-word;}
      .sfe-confirm-detail::before{content:'•';font-weight:900;color:var(--sfe-ds-warn,#fbbf24);line-height:1.2;flex:0 0 auto;}
      .sfe-confirm-card.is-danger .sfe-confirm-detail::before{color:#f87171;}
      .sfe-confirm-phrase{margin-top:12px;border:1px dashed transparent;background:rgba(127,29,29,.14);border-radius:14px;padding:10px;}
      .sfe-confirm-phrase strong{color:var(--sfe-ds-danger-soft,#f87171);}
      .sfe-checkline{display:flex;align-items:flex-start;gap:8px;margin:8px 0;color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));font-size:12px;line-height:1.45;font-weight:700;}
      .sfe-checkline input{flex:0 0 auto;margin-top:2px;}
      .sfe-detail-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px;}
      .sfe-detail-actions .sfe-btn{min-width:0;}
      @media(max-width:380px){.sfe-detail-kv,.sfe-detail-actions{grid-template-columns:1fr;}.sfe-detail-title{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;}}
      @media(max-width:520px){
        .sfe-field-grid,.sfe-form-actions{grid-template-columns:1fr;}
        .sfe-form-card{border-radius:18px;padding:11px;}
        .sfe-choice-line{padding:10px;border-radius:13px;}
        .sfe-input,.sfe-select{min-height:44px;font-size:16px;}
        .sfe-textarea{font-size:13px;}
      }
      .sfe-muted{color:var(--sfe-ds-muted,hsl(214 28% 77%));font-size:12px;line-height:1.6;}
      .sfe-issue-list{display:flex;flex-direction:column;gap:6px;margin-top:8px;}
      .sfe-sync-field-list{max-height:32vh;max-height:min(32vh,260px);overflow:auto;-webkit-overflow-scrolling:touch;margin-top:4px;padding-right:2px;overscroll-behavior:contain;}
      /* v4.4.7.34 modal-scroll-container-hardening: long modal content must scroll from the modal body on mobile.
         Sync previews render all rows, but the nested preview list must not become the only scroll target. */
      .sfe-modal-card{min-height:0;}
      .sfe-modal-body{overflow-y:auto !important;overflow-x:hidden;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior-y:contain;}
      .sfe-modal-body .sfe-sync-field-list{display:block;}
      @media(max-width:520px){
        .sfe-modal{overflow:hidden !important;touch-action:none;}
        .sfe-modal-card{max-height:calc(100vh - 16px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));max-height:calc(100dvh - 16px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));overflow:hidden !important;display:flex;flex-direction:column;min-height:0;}
        .sfe-modal-body{flex:1 1 auto;min-height:0;overflow-y:auto !important;overflow-x:hidden !important;touch-action:pan-y;padding-bottom:calc(18px + env(safe-area-inset-bottom,0px));}
        .sfe-modal-body .sfe-sync-field-list{max-height:none !important;overflow:visible !important;touch-action:pan-y;}
      }
      .sfe-issue{border-color:transparent;background:rgba(15,23,42,.65);border-radius:12px;padding:8px;font-size:12px;line-height:1.5;}
      .sfe-issue.error{border-color:transparent;background:rgba(127,29,29,.16);}
      .sfe-issue.warning{border-color:transparent;background:rgba(120,53,15,.14);}
      .sfe-issue-path{font-weight:800;color:var(--sfe-ds-text,hsl(214 32% 90%));margin-bottom:2px;}
      .sfe-issue-msg{color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));}
      .sfe-config-repair-json{width:100%;min-height:220px;margin-top:8px;font:11px/1.5 ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;resize:vertical;white-space:pre;overflow:auto;}
      .sfe-config-repair-item .sfe-choice-line{align-items:center;}
      .sfe-health-filter-row{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px;}
      .sfe-health-filter-card{flex:1 1 120px;min-width:0;border-color:transparent;background:rgba(15,23,42,.58);border-radius:14px;padding:9px;}
      .sfe-health-filter-card strong:not(.sfe-tag){display:block;color:var(--sfe-ds-text,hsl(214 32% 90%));font-size:13px;line-height:1.25;}
      .sfe-health-filter-card span:not(.sfe-tag){display:block;margin-top:4px;color:var(--sfe-ds-muted,hsl(214 28% 77%));font-size:12px;line-height:1.35;}
      .sfe-health-section{border-color:transparent;background:rgba(15,23,42,.58);border-radius:16px;margin-top:10px;overflow:hidden;}
      .sfe-health-section>summary{list-style:none;display:grid;grid-template-columns:minmax(0,1fr) 24px;grid-template-rows:auto auto;align-items:center;column-gap:10px;row-gap:6px;padding:11px 12px;cursor:pointer;font-weight:900;color:var(--sfe-ds-text,hsl(214 32% 90%));-webkit-tap-highlight-color:transparent;}
      .sfe-health-section>summary>span:first-child{grid-column:1;grid-row:1;min-width:0;}
      .sfe-health-section>summary>.sfe-tag{grid-column:1;grid-row:2;justify-self:start;}
      .sfe-health-section>summary>span:first-child:last-of-type{grid-row:1/3;}
      .sfe-health-section>summary::-webkit-details-marker{display:none;}
      .sfe-health-section>summary::after{grid-column:2;grid-row:1/3;align-self:center;justify-self:center;content:"";background:transparent;padding:0;border:none;width:9px;height:9px;box-sizing:border-box;border-right:2px solid var(--sfe-ds-muted,hsl(214 28% 77%));border-bottom:2px solid var(--sfe-ds-muted,hsl(214 28% 77%));transform:translateY(-24%) rotate(45deg);transition:transform .18s ease;}
      .sfe-health-section[open]>summary::after{content:"";transform:translateY(24%) rotate(225deg);}
      @media (prefers-reduced-motion:reduce){.sfe-health-section>summary::after{transition:none;}}
      .sfe-health-section-body{padding:0 10px 10px;}
      .sfe-health-section .sfe-issue-list{margin-top:0;}
      .sfe-health-anchor-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;}
      .sfe-config-repair-item>summary{list-style:none;cursor:pointer;-webkit-tap-highlight-color:transparent;}
      .sfe-config-repair-item>summary::-webkit-details-marker{display:none;}
      .sfe-config-repair-item>summary .sfe-detail-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      .sfe-config-repair-item[open]>summary{border-bottom:1px solid var(--sfe-ds-line-slate-12,rgba(226,232,240,0.24));padding-bottom:8px;margin-bottom:8px;}
      .sfe-repair-site-body{padding-top:2px;}
      .sfe-diff-summary{display:grid;gap:6px;margin-top:8px;}
      @media(max-width:520px){.sfe-health-filter-card{flex-basis:46%;}.sfe-health-section>summary{padding:10px;}.sfe-config-repair-item>summary .sfe-detail-title{white-space:normal;}}
      .sfe-row{display:flex;align-items:center;justify-content:space-between;gap:10px;}
      .sfe-btn{border-color:transparent;background:var(--sfe-ds-control,hsl(217 34% 24%));color:var(--sfe-ds-zinc-50,#f9fafb);border-radius:12px;padding:10px 12px;gap:7px;font-weight:700;cursor:pointer;min-height:40px;min-width:0;max-width:100%;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;}
      .sfe-btn.small{min-height:34px;}
      .sfe-btn-viewport{position:relative;display:block;min-width:0;max-width:100%;overflow:hidden;white-space:nowrap;}
      .sfe-btn-text{display:inline-block;white-space:nowrap;transform:none;}
      .sfe-btn-viewport.is-marquee .sfe-btn-text{padding-right:24px;transform:translateX(0);will-change:transform;animation:sfe-name-marquee var(--sfe-marquee-duration,8s) linear infinite;}
      @media (prefers-reduced-motion:reduce){.sfe-btn-viewport.is-marquee .sfe-btn-text{animation:none;}}
      .sfe-btn.full{width:100%;}
      /* v4.5.138: 内容仅有图标的 small 按钮改为正方，与 .sfe-icon 同规格
         （34×34 · 圆角 12 · 无内边距）。图标+文字者不加此类，保持横向。 */
      #sfe-root .sfe-btn.small.sfe-btn-icon-only{
        width:var(--sfe-icon-size);height:var(--sfe-icon-size);
        min-width:var(--sfe-icon-size);padding:0;border-radius:12px;
      }
      .sfe-btn.small{padding:7px 10px;border-radius:10px;font-size:12px;}
      .sfe-btn.danger{border-color:transparent;color:var(--sfe-ds-danger-soft,#f87171);background:rgba(127,29,29,.22);}
      .sfe-menu-card{width:100%;border-color:transparent;background:var(--sfe-ds-card,hsl(220 42% 14%));color:var(--sfe-ds-text,hsl(214 32% 90%));border-radius:16px;padding:12px;margin-bottom:10px;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;font:inherit;}
      .sfe-menu-card:hover{background:var(--sfe-ds-list-hover,hsl(218 38% 20%));border-color:var(--sfe-ds-line-slate-22,rgba(226,232,240,0.37));}
      .sfe-menu-card strong:not(.sfe-tag){display:block;font-size:14px;margin-bottom:2px;}
      .sfe-icon.danger{border-color:transparent;color:var(--sfe-ds-danger-soft,#f87171);background:rgba(127,29,29,.22);}
      /* v4.5.278: 开关几何全部由变量推出，四周留白恒等。此前圆钮 left:4px、开启 translateX(24px) 照 54px 手算，
         且按钮默认 2px 边框没清（只是透明），圆钮从边框内侧起算 —— 关着离左 6px、开着离右 4px，本就不对称。
         开启位置改按百分比算，轨道多宽都对称。圆钮固定白色，不再跟文字色（浅色主题下文字深，关着的钮会变黑）。 */
      /* v4.5.281: 圆钮照原生开关的比例 —— 留白定 3px、圆钮由轨道高推出（34 → 28px，约八成）；投影减轻 */
      .sfe-switch{--sfe-sw-w:54px;--sfe-sw-h:var(--sfe-icon-size,34px);--sfe-sw-gap:3px;--sfe-sw-knob:calc(var(--sfe-sw-h) - var(--sfe-sw-gap) * 2);position:relative;width:var(--sfe-sw-w);height:var(--sfe-sw-h);min-width:var(--sfe-sw-w);border:0;border-radius:999px;background:var(--sfe-ds-control-hover,hsl(216 32% 30%));cursor:pointer;transition:background .18s ease;display:inline-flex;align-items:center;padding:0;}
      .sfe-switch::after{content:'';position:absolute;left:var(--sfe-sw-gap);top:50%;transform:translateY(-50%);width:var(--sfe-sw-knob);height:var(--sfe-sw-knob);border-radius:50%;background:var(--sfe-ds-text-white-short,hsl(210 40% 95%));box-shadow:0 1px 3px rgba(0,0,0,.22);transition:left .18s ease;}
      #sfe-root .sfe-switch.is-on{background:#16a34a;background-color:#16a34a;}
      .sfe-switch.is-on::after{left:calc(100% - var(--sfe-sw-knob) - var(--sfe-sw-gap));}
      /* v4.5.280: 开关搬进「…」菜单 —— 左文字、右开关，整行是按钮 */
      .sfe-run-menu-item.sfe-menu-switch-row{display:flex;align-items:center;justify-content:space-between;gap:12px;}
      /* v4.5.282: 菜单里的开关缩到一行字的高度：高 20（= 行高 40 − 上下内边距 20，不再撑高这一行）、
         宽 32（比例同大开关 54:34）、留白 2 → 圆钮 16。几何全由变量推出，覆盖变量即等比缩小。 */
      .sfe-menu-switch-row .sfe-switch{--sfe-sw-h:20px;--sfe-sw-w:32px;--sfe-sw-gap:2px;}
      .sfe-site-tools{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;}
      .sfe-tool-icons{display:flex;align-items:center;gap:8px;}
      .sfe-list-title{font-size:15px;font-weight:900;color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));margin:14px 2px 8px;}
      .sfe-site{border-color:transparent;border-radius:20px;box-shadow:0 1px 2px rgba(2,6,23,.06),0 4px 12px rgba(2,6,23,.04);padding:12px;margin-bottom:10px;cursor:pointer;transition:background .15s ease,border-color .15s ease,box-shadow .15s ease;-webkit-tap-highlight-color:transparent;}
      .sfe-result-card,.sfe-result-card:hover,.sfe-result-card:active,.sfe-result-card:focus{background:var(--sfe-ds-canvas,hsl(222 48% 8%));border-color:var(--sfe-ds-line-white-08,rgba(226,232,240,0.24));box-shadow:none;outline:none;}
      .sfe-result-card:active{transform:scale(.998);}
      .sfe-result-card *{-webkit-tap-highlight-color:transparent;}
      .sfe-site-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;}
      .sfe-site-name{font-weight:800;font-size:13px;min-width:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap;}

      .sfe-home-line{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-width:0;}
      .sfe-home-left{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto;}
      .sfe-home-right{display:flex;align-items:center;gap:8px;flex:0 0 auto;max-width:55%;}
      .sfe-name-viewport,.sfe-home-name-viewport{position:relative;display:block;flex:0 1 auto;min-width:0;max-width:100%;overflow:hidden;white-space:nowrap;}

      .sfe-name-text,.sfe-home-name-text{display:inline-block;font-weight:800;font-size:13px;white-space:nowrap;transform:none;}
      .sfe-name-viewport.is-marquee .sfe-name-text,.sfe-home-name-viewport.is-marquee .sfe-home-name-text{padding-right:24px;transform:translateX(0);will-change:transform;animation:sfe-name-marquee var(--sfe-marquee-duration,8s) linear infinite;animation-delay:.4s;}
      @keyframes sfe-name-marquee{0%,18%{transform:translateX(0);}78%,90%{transform:translateX(calc(-1 * var(--sfe-marquee-distance,0px)));}90.01%,100%{transform:translateX(0);}}
      @media (prefers-reduced-motion: reduce){.sfe-name-viewport.is-marquee .sfe-name-text,.sfe-home-name-viewport.is-marquee .sfe-home-name-text{animation:none;transform:translateX(0);}}
      .sfe-home-spacer{display:none;}
      .sfe-status-dot{width:8px;height:8px;border-radius:999px;flex:0 0 auto;background:#6b7280;box-shadow:0 0 0 3px rgba(107,114,128,.12);}
      .sfe-status-dot.is-on{background:#22c55e;box-shadow:0 0 0 3px rgba(34,197,94,.16);}
      .sfe-status-dot.is-off{background:#6b7280;box-shadow:0 0 0 3px rgba(107,114,128,.12);}
      .sfe-manage-card-text{min-width:0;flex:1;}
      .sfe-manage-card-text .sfe-site-name{display:flex;align-items:center;gap:8px;min-width:0;margin-bottom:4px;flex-wrap:nowrap;}
      .sfe-site-name-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}
      .sfe-manage-title-line .sfe-name-viewport{min-width:0;max-width:100%;}
      .sfe-manage-title-line .sfe-tag{flex:0 0 auto;}
      .sfe-manage-site{cursor:default;}
      .sfe-manage-line{display:flex;align-items:center;gap:10px;min-width:0;width:100%;}
      .sfe-manage-info{min-width:0;flex:1 1 auto;}
      .sfe-manage-title-line{display:flex;align-items:center;gap:8px;min-width:0;margin-bottom:4px;font-weight:800;font-size:13px;}
      .sfe-manage-title-line .sfe-tag{flex:0 0 auto;}
      .sfe-manage-actions{flex:0 0 auto;}
      .sfe-manage-filter-card{display:flex;flex-direction:column;gap:10px;}
      .sfe-manage-filter-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
      .sfe-manage-filter-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;}

      .sfe-manage-filter-card > .sfe-field-grid > .sfe-field{margin:0 !important;min-width:0;}
      .sfe-manage-filter-card > .sfe-field-grid .sfe-select-shell{width:100%;min-width:0;}
      .sfe-manage-meta{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;}
      .sfe-site-last-result-block{display:grid;gap:5px;min-width:0;max-width:100%;margin-top:8px;color:var(--sfe-ds-muted,hsl(214 28% 77%));font-size:12px;font-weight:800;line-height:1.4;}
      .sfe-site-last-result-main{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;min-width:0;max-width:100%;}
      .sfe-site-last-result-main span{flex:0 0 auto;max-width:100%;white-space:nowrap;}
      .sfe-site-last-result-main .sfe-site-last-result-prefix{color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));}
      .sfe-site-last-result-time{min-width:0;max-width:100%;white-space:nowrap;color:var(--sfe-ds-muted,hsl(214 28% 77%));}
      .sfe-manage-summary{margin-top:7px;}
      .sfe-manage-subline{margin-top:2px;}
      .sfe-manage-more{flex:0 0 auto;}
      .sfe-manage-actions .sfe-run-menu-wrap{flex:0 0 auto;}
      .sfe-drag-handle{width:34px;height:34px;min-width:34px;border-radius:12px;border-color:transparent;background:var(--sfe-ds-control,hsl(217 34% 24%));color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));font-size:18px;font-weight:900;display:inline-flex;align-items:center;justify-content:center;touch-action:none !important;cursor:grab;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;}
      .sfe-drag-handle:active{cursor:grabbing;background:var(--sfe-ds-control-pressed,hsl(217 34% 22%));}
      /* v4.2.6.18: sorting mode must still allow normal vertical page scrolling; only the small handle and active drag state block touch scrolling. */
      .sfe-manage-site.is-sort-mode{cursor:pointer;touch-action:pan-y !important;user-select:none !important;-webkit-user-select:none !important;-webkit-touch-callout:none !important;padding:10px 12px;border-radius:16px;margin-bottom:8px;}
      .sfe-manage-site.is-sort-mode .sfe-list-head{align-items:center;gap:12px;}
      .sfe-manage-site.is-sort-mode .sfe-list-main{display:flex;align-items:center;min-height:28px;}
      .sfe-manage-site.is-sort-mode .sfe-list-aside{max-width:none;flex:0 0 auto;}
      .sfe-sort-chevron{font-size:14px;line-height:1;font-weight:800;opacity:1;min-width:30px;height:24px;justify-content:center;color:var(--sfe-ds-muted,hsl(214 28% 77%));}
      .sfe-sort-icon{font-size:18px;line-height:1;font-weight:800;display:inline-block;}
      .sfe-sort-index{font-variant-numeric:tabular-nums;min-width:30px;justify-content:center;height:24px;font-size:12px;}
      #sfe-site-manage-list.is-sorting{touch-action:pan-y !important;}
      #sfe-site-manage-list.is-sorting .sfe-site{transition:transform .12s ease,opacity .12s ease,border-color .12s ease;}
      .sfe-manage-card-text .sfe-tag,.sfe-home-line .sfe-tag{flex:0 0 auto;}
      .sfe-home-line .sfe-tag.reward,.sfe-home-line .sfe-tag[class*="status-"]{flex:0 0 auto;}
      .sfe-tag{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:999px;font-size:11px;font-weight:800;background:var(--sfe-ds-control-pressed,hsl(217 34% 22%));color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));white-space:nowrap;}
      .sfe-tag.status-running,.sfe-tag.status-navigating{background:rgba(56,189,248,.14);color:#bae6fd;border-color:transparent;}
      .sfe-tag.status-waiting,.sfe-tag.status-not_run,.sfe-tag.status-disabled{background:var(--sfe-ds-line-slate-12,rgba(226,232,240,0.24));color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));border-color:transparent;}
      .sfe-tag.status-done,.sfe-tag.status-already{background:var(--sfe-ds-blue-14,rgba(59,130,246,.14));color:var(--sfe-ds-accent-blue-soft,#bfdbfe);border-color:transparent;}
      .sfe-tag.status-success{background:rgba(34,197,94,.14);color:#86efac;border-color:transparent;}
      .sfe-tag.status-failed{background:rgba(239,68,68,.14);color:var(--sfe-ds-danger-soft,#f87171);border-color:transparent;}
      .sfe-tag.status-login_required,.sfe-tag.status-manual_verify,.sfe-tag.status-verify_waiting{background:rgba(245,158,11,.14);color:var(--sfe-ds-warn-soft,#fde68a);border-color:transparent;}
      .sfe-tag.reward{background:var(--sfe-tone-reward-bg,#0f3f3d);color:#99f6e4;border-color:transparent;}
      .sfe-detail{font-size:12px;color:var(--sfe-ds-muted,hsl(214 28% 77%));line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;}
      .sfe-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
      .sfe-input,.sfe-select,.sfe-textarea{width:100%;max-width:100%;box-sizing:border-box;border-color:transparent;background:var(--sfe-ds-canvas,hsl(222 48% 8%));color:var(--sfe-ds-text,hsl(214 32% 90%));border-radius:12px;font:14px system-ui;line-height:1.35;transition:border-color .14s ease,box-shadow .14s ease,background-color .14s ease;}
      .sfe-input,.sfe-select{min-height:42px;}
      .sfe-input{padding:10px 12px;}
      .sfe-input::placeholder,.sfe-textarea::placeholder{color:rgba(148,163,184,.72);}
      .sfe-input:focus,.sfe-select:focus,.sfe-textarea:focus{outline:none;border-color:rgba(96,165,250,.58);box-shadow:0 0 0 3px rgba(96,165,250,.13);}
      .sfe-input:disabled,.sfe-select:disabled,.sfe-textarea:disabled{opacity:.62;cursor:not-allowed;background:rgba(15,23,42,.72);}
      .sfe-form-card{border-radius:20px;background:rgba(15,23,42,.72);border-color:transparent;overflow:hidden;}
      .sfe-form-section{border-top:1px solid var(--sfe-ds-line-slate-14,rgba(226,232,240,0.27));margin-top:14px;padding-top:14px;min-width:0;}
      .sfe-form-section:first-child,.sfe-form-section.no-border{border-top:0;margin-top:0;padding-top:0;}
      .sfe-form-section-title{font-size:15px;font-weight:900;color:var(--sfe-ds-text,hsl(214 32% 90%));line-height:1.35;margin-bottom:8px;}
      .sfe-field{min-width:0;margin:10px 0;}
      .sfe-field:first-child{margin-top:0;}
      .sfe-field-label{display:block;font-size:12px;color:var(--sfe-ds-muted,hsl(214 28% 77%));font-weight:800;margin:0 0 6px;line-height:1.35;}
      .sfe-field-help{margin-top:6px;color:var(--sfe-ds-muted,hsl(214 28% 77%));font-size:12px;line-height:1.5;word-break:break-word;}
      .sfe-field-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-items:start;}

      .sfe-history-filter-grid{grid-template-columns:repeat(2,minmax(0,1fr)) !important;align-items:start;}
      .sfe-history-filter-grid > .sfe-field{margin:0 !important;min-width:0;}
      .sfe-history-filter-grid .sfe-field-label{margin:0 0 6px;}
      .sfe-history-filter-grid .sfe-select-shell{width:100%;min-width:0;}
      /* v4.4.4.1: only the run-plan short fields use a compact label/control row. Do not change global field-grid or home cards. */
      .sfe-plan-inline-list{display:grid;gap:10px;min-width:0;}
      .sfe-plan-inline-row{display:grid;grid-template-columns:minmax(92px,9.5em) minmax(0,1fr);align-items:center;column-gap:12px;margin:0;min-width:0;}
      .sfe-plan-inline-row .sfe-field-label{margin:0;white-space:nowrap;min-width:0;}
      .sfe-plan-inline-row > .sfe-input,.sfe-plan-inline-row > .sfe-select-shell{width:100%;min-width:0;}
      @media (max-width:360px){.sfe-plan-inline-row{grid-template-columns:1fr;row-gap:6px;align-items:stretch;}.sfe-plan-inline-row .sfe-field-label{margin:0 0 2px;}}
      .sfe-control-row{display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap;}
      .sfe-choice-group{display:grid;gap:8px;margin-top:10px;}
      .sfe-choice-line.is-disabled{opacity:.42;}
      /* v4.5.95: 运行方案的分组/站点列表折叠。用原生 <details> —— 展开状态由浏览器维护，
         无需引入 state，也就不会与「反选只改 DOM、不触发 render」的既有约束冲突。 */
      .sfe-plan-fold{margin-top:6px;}
      .sfe-plan-fold-summary.sfe-choice-line{display:flex;align-items:center;gap:8px;}
            /* v4.5.98: 选中区 = 圆圈 + 标题，一整块可点；其后 .sfe-plan-fold-rest 撑满剩余宽度，
         属 summary，点它展开。两块热区互不重叠，边界即标题末尾。 */
      .sfe-plan-scope-pick{display:inline-flex;align-items:center;gap:8px;flex:0 0 50%;box-sizing:border-box;padding:7px 9px;margin:-7px 0 -7px -9px;cursor:pointer;}
      .sfe-plan-fold-rest{flex:1;align-self:stretch;cursor:pointer;}
            .sfe-plan-fold-body{margin-left:16px;margin-top:6px;}
      .sfe-plan-fold-summary{list-style:none;cursor:pointer;padding:6px 2px;font-size:12px;font-weight:700;color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));}
      .sfe-plan-fold-summary::-webkit-details-marker{display:none;}
      /* v4.5.97: 原有 ▸ / ▾ 箭头已移除 —— 整行皆可展开，箭头不指示任何独有操作，
         反而挤占圆圈的可点区域。 */
      /* v4.5.87: 运行中标签可点，给出可交互暗示。仅此一处使用。 */
      .sfe-tag.sfe-tag-actionable{cursor:pointer;}
      /* v4.5.105: 标题行内的次要操作不再另设规格，一律走标准 .sfe-btn.small。
         此前经历 v4.5.81（减一档，18px/5px 圆角）与 v4.5.104（并入 tag 药丸）两版，
         均为该位置单独造型；现取消，与全库按钮一致。 */
      .sfe-choice-line{display:flex;align-items:flex-start;gap:8px;min-width:0;border-color:transparent;background:rgba(2,6,23,.22);border-radius:14px;padding:9px 10px;color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));font-size:12px;line-height:1.45;font-weight:700;cursor:pointer;}
      .sfe-choice-line input{flex:0 0 auto;margin-top:1px;}
      .sfe-choice-line-text{min-width:0;word-break:break-word;}
      .sfe-choice-help{display:block;margin-top:3px;color:var(--sfe-ds-muted,hsl(214 28% 77%));font-weight:600;line-height:1.45;}
      .sfe-form-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px;}
      .sfe-form-actions .sfe-btn{min-width:0;}
      /* v4.4.4.5: run-plan actions stay local, one row, equal-width/equal-weight buttons. */
      .sfe-plan-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px;align-items:center;min-width:0;}
      .sfe-plan-actions .sfe-btn{width:100%;min-width:0;white-space:nowrap;}
      @media (max-width:520px){}
      .sfe-select-shell{position:relative;width:100%;max-width:100%;pointer-events:auto;}
      #sfe-root input,#sfe-root textarea,#sfe-root select,#sfe-root option,#sfe-root label,#sfe-root .sfe-input,#sfe-root .sfe-textarea,#sfe-root .sfe-select,#sfe-root .sfe-select-shell{
        pointer-events:auto;
        touch-action:auto;
        -webkit-touch-callout:default;
      }
      #sfe-root input,#sfe-root textarea,#sfe-root .sfe-input,#sfe-root .sfe-textarea{
        user-select:text;
        -webkit-user-select:text;
      }
      #sfe-root select,#sfe-root option,#sfe-root label,#sfe-root .sfe-select,#sfe-root .sfe-select-shell{
        user-select:auto;
        -webkit-user-select:auto;
      }
      .sfe-select{
        position:relative;
        z-index:1;
        appearance:none;
        -webkit-appearance:none;
        -moz-appearance:none;
        padding:10px 44px 10px 12px;
        line-height:1.25;
        pointer-events:auto;
        touch-action:auto;
      }
      /* v4.4.6.28: native-picker suppression. The themed select shell is the
         touch target; the native select remains the value store/display only.
         This prevents mobile browsers from opening their white system picker
         before SiteFlow can show the themed choice sheet. */
      #sfe-root .sfe-select-shell{cursor:pointer;touch-action:manipulation;}
      #sfe-root .sfe-select-shell > select.sfe-select{
        pointer-events:none !important;
        touch-action:none !important;
      }
      .sfe-select::-ms-expand{display:none;}
      /* v4.5.112: 箭头水平居中于 .sfe-select 的右内边距区。
         right 引用 --sfe-select-pad-r 的一半再以 translateX(50%) 推回自身半宽，
         故不复述 44 这个数值，改内边距即自动跟随。
         垂直的 -65% 是旋转 45° 后的光学补偿（几何中心非视觉中心），非居中手段。 */
      .sfe-select-shell::after{
        content:"";
        position:absolute;
        right:calc(var(--sfe-select-pad-r) / 2);
        top:50%;
        z-index:2;
        width:10px;
        height:10px;
        border-right:2px solid var(--sfe-ds-muted-strong,hsl(214 30% 85%));
        border-bottom:2px solid var(--sfe-ds-muted-strong,hsl(214 30% 85%));
        transform:translate(50%,-75%) rotate(45deg);
        pointer-events:none;
        box-sizing:border-box;
      }
      .sfe-select-shell.is-themed-select-active .sfe-select{border-color:transparent;box-shadow:0 0 0 2px rgba(96,165,250,.14);}
      /* v4.2.6.12 checkbox-breathing-space-fix: keep themed form controls but give checkbox/radio a larger slot and a lighter inner footprint for better breathing space. */
      #sfe-root input[type="radio"],
      #sfe-root input[type="checkbox"]{
        appearance:none;
        -webkit-appearance:none;
        -moz-appearance:none;
        width:22px;
        height:22px;
        min-width:22px;
        margin:0 10px 0 0;
        display:inline-grid;
        place-content:center;
        vertical-align:-4px;
        box-sizing:border-box;
        border-color:transparent;
        background:var(--sfe-ds-canvas,hsl(222 48% 8%));
        color:var(--sfe-ds-accent-blue,#60a5fa);
        cursor:pointer;
        touch-action:manipulation;
        transition:border-color .12s ease,background-color .12s ease,box-shadow .12s ease,transform .08s ease;
        box-shadow:inset 0 0 0 1px rgba(2,6,23,.18);
        transform:scale(.84);
        transform-origin:center center;
      }
      #sfe-root input[type="radio"]{border-radius:999px;}
      #sfe-root input[type="checkbox"]{border-radius:6px;}
      #sfe-root input[type="radio"]:checked{
        border-color:transparent;
        background:radial-gradient(circle at center,var(--sfe-ds-accent-blue,#60a5fa) 0 4px,transparent 4.5px),var(--sfe-ds-canvas,hsl(222 48% 8%));
        box-shadow:0 0 0 2px var(--sfe-ds-accent-blue-12,rgba(96,165,250,.12)),inset 0 0 0 1px var(--sfe-ds-accent-blue-12,rgba(96,165,250,.12));
      }
      #sfe-root input[type="checkbox"]:checked{
        border-color:transparent;
        background-color:var(--sfe-ds-accent-blue-strong,#2563eb);
        background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='white' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round' d='M3.4 8.4 6.5 11.2 12.6 4.8'/%3E%3C/svg%3E");
        background-repeat:no-repeat;
        background-position:center;
        background-size:11px 11px;
        box-shadow:0 0 0 2px var(--sfe-ds-accent-blue-12,rgba(96,165,250,.12));
      }
      #sfe-root input[type="radio"]:focus-visible,
      #sfe-root input[type="checkbox"]:focus-visible{
        outline:none;
        box-shadow:0 0 0 3px var(--sfe-ds-accent-blue-18,rgba(96,165,250,.18)),0 0 0 1px rgba(147,197,253,.40);
      }
      #sfe-root input[type="radio"]:disabled,
      #sfe-root input[type="checkbox"]:disabled{
        opacity:.45;
        cursor:not-allowed;
      }
      #sfe-root label:has(input[type="radio"]),
      #sfe-root label:has(input[type="checkbox"]){
        cursor:pointer;
        line-height:1.55;
      }
      .sfe-choice-sheet-layer{position:fixed;inset:0;z-index:2147483647 !important;background:rgba(2,6,23,.55);display:flex;align-items:flex-end;justify-content:center;padding:12px;padding-bottom:calc(12px + env(safe-area-inset-bottom,0px));box-sizing:border-box;isolation:isolate;pointer-events:auto !important;opacity:1 !important;filter:none !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;mix-blend-mode:normal !important;touch-action:manipulation;}
      .sfe-choice-touch-shield{position:fixed;inset:0;z-index:2147483647 !important;background:transparent !important;pointer-events:auto !important;touch-action:none !important;user-select:none !important;-webkit-user-select:none !important;-webkit-touch-callout:none !important;}
      .sfe-choice-sheet-layer.is-popover{display:block;background:transparent !important;padding:0;}
      .sfe-choice-sheet{position:relative;width:min(520px,100%);max-height:min(72vh,620px);display:flex;flex-direction:column;background:var(--sfe-ds-card,hsl(220 42% 14%)) !important;background-color:var(--sfe-ds-card,hsl(220 42% 14%)) !important;background-image:none !important;color:var(--sfe-ds-text,hsl(214 32% 90%));border-color:transparent;border-radius:22px;box-shadow:0 22px 70px rgba(0,0,0,.62),0 0 0 1px rgba(15,23,42,.7);overflow:hidden;opacity:1 !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;filter:none !important;mix-blend-mode:normal !important;isolation:isolate !important;background-clip:padding-box !important;pointer-events:auto !important;touch-action:pan-y;}
      .sfe-choice-sheet::before{content:'';position:absolute;inset:0;z-index:0;border-radius:inherit;background:var(--sfe-ds-card,hsl(220 42% 14%)) !important;background-image:none !important;opacity:1 !important;pointer-events:none;}
      .sfe-choice-sheet > *{position:relative;z-index:1;}
      .sfe-choice-sheet-layer.is-popover .sfe-choice-sheet{position:fixed;left:var(--sfe-choice-left,12px);top:var(--sfe-choice-top,12px);width:var(--sfe-choice-width,260px);max-width:calc(100vw - 24px);max-height:var(--sfe-choice-max-height,360px);border-radius:18px;}
      .sfe-choice-sheet-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 14px 12px;border-bottom:1px solid var(--sfe-ds-line-white-10,rgba(226,232,240,0.27));background:var(--sfe-ds-canvas,hsl(222 48% 8%)) !important;background-image:none !important;}
      .sfe-choice-sheet-layer.is-popover .sfe-choice-sheet-head{display:none;}
      .sfe-choice-sheet-title{font-weight:900;font-size:15px;line-height:1.35;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      .sfe-choice-sheet-close{width:34px;height:34px;min-width:34px;border-radius:12px;border-color:transparent;background:var(--sfe-ds-control,hsl(217 34% 24%));color:var(--sfe-ds-zinc-50,#f9fafb);font-weight:900;font-size:18px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;}
      .sfe-choice-list{overflow:auto;-webkit-overflow-scrolling:touch;padding:8px;background:var(--sfe-ds-card,hsl(220 42% 14%)) !important;background-color:var(--sfe-ds-card,hsl(220 42% 14%)) !important;background-image:none !important;opacity:1 !important;touch-action:pan-y;}
      .sfe-choice-sheet-layer.is-popover .sfe-choice-list{padding:6px;}
      .sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-sheet,.sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-sheet::before,.sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-list{background:var(--sfe-ds-text-white,#fff) !important;background-color:var(--sfe-ds-text-white,#fff) !important;color:var(--sfe-ds-panel,#0f172a);}
      .sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-sheet{border-color:transparent;box-shadow:0 22px 70px rgba(15,23,42,.24),0 0 0 1px rgba(15,23,42,.08);}
      .sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-sheet-head{background:var(--sfe-ds-text-strong,#f8fafc) !important;border-bottom-color:rgba(15,23,42,.10);}
      .sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-sheet-close{background:var(--sfe-ds-slate-200,#e2e8f0);color:var(--sfe-ds-panel,#0f172a);border-color:transparent;}
      .sfe-choice-option{width:100%;border-color:transparent;border-radius:14px;background:transparent;color:var(--sfe-text,var(--sfe-ds-text,hsl(214 32% 90%)));padding:13px 12px;display:flex;align-items:center;justify-content:space-between;gap:12px;text-align:left;font:700 15px/1.35 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;cursor:pointer;pointer-events:auto !important;touch-action:manipulation;}
      .sfe-choice-option:hover,.sfe-choice-option:active{background:var(--sfe-floating-item-hover,var(--sfe-ds-control,hsl(217 34% 24%)));}
      .sfe-choice-option.is-selected{background:rgba(96,165,250,.14);color:var(--sfe-text-strong,var(--sfe-ds-text-white-short,hsl(210 40% 95%)));}
      .sfe-choice-option[disabled]{opacity:.45;cursor:not-allowed;}
      .sfe-choice-option-label{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      .sfe-choice-check{width:20px;height:20px;min-width:20px;border-radius:999px;border:2px solid rgba(148,163,184,.48);display:inline-flex;align-items:center;justify-content:center;color:#93c5fd;font-weight:900;box-sizing:border-box;position:relative;background:transparent;box-shadow:inset 0 0 0 1px rgba(2,6,23,.18);}
      .sfe-choice-option.is-selected .sfe-choice-check{border-color:var(--sfe-ds-accent-blue,#60a5fa);background:transparent;box-shadow:0 0 0 3px var(--sfe-ds-accent-blue-12,rgba(96,165,250,.12));}
      .sfe-choice-option.is-selected .sfe-choice-check::after{content:'';width:7px;height:7px;border-radius:999px;background:var(--sfe-ds-accent-blue,#60a5fa);box-shadow:0 0 0 2px var(--sfe-ds-accent-blue-18,rgba(96,165,250,.18));}
      @media(min-width:720px){.sfe-choice-sheet-layer.is-sheet{align-items:center;padding:24px;}.sfe-choice-sheet-layer.is-sheet .sfe-choice-sheet{max-height:min(70vh,640px);border-radius:20px;}}
      .sfe-textarea{padding:10px;min-height:180px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;}
      .sfe-label{display:block;font-size:12px;color:var(--sfe-ds-muted,hsl(214 28% 77%));font-weight:800;margin:10px 0 6px;line-height:1.35;min-width:0;}
      .sfe-page-title{display:flex;align-items:center;gap:10px;margin-bottom:12px;font-weight:900;font-size:16px;}
      .sfe-page-title > span:not(.sfe-page-title-spacer){min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      .sfe-page-title-spacer{flex:1 1 auto;}
      .sfe-modal{
        position:fixed;
        inset:0;
        z-index:2147483002;
        background:rgba(0,0,0,.55);
        display:flex;
        align-items:center;
        justify-content:center;
        padding:18px;
        box-sizing:border-box;
        overflow:hidden;
      }
      .sfe-modal-card{
        width:min(420px,100%);
        max-height:calc(100vh - 36px);
        max-height:calc(100dvh - 36px);
        overflow:hidden;
        background:var(--sfe-ds-panel,hsl(222 48% 9%));
        border-color:transparent;
        border-radius:18px;
        box-shadow:0 20px 60px var(--sfe-ds-overlay-50,rgba(0,0,0,.5));
        display:flex;
        flex-direction:column;
      }
      .sfe-modal-head{
        flex:0 0 auto;
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:10px;
        padding:12px;
        border-bottom:1px solid var(--sfe-ds-line-white-08,rgba(226,232,240,0.24));
        font-weight:900;
        background:var(--sfe-ds-card,hsl(220 42% 14%));
        position:sticky;
        top:0;
        z-index:1;
      }
      .sfe-modal-head span{
        min-width:0;
        overflow:hidden;
        text-overflow:ellipsis;
        white-space:nowrap;
      }
      .sfe-modal-head-actions{display:flex;align-items:center;gap:8px;flex:0 0 auto;}
      .sfe-run-menu-wrap{position:relative;display:inline-flex;align-items:center;}
      .sfe-run-menu{display:none;position:absolute;right:0;top:calc(var(--sfe-icon-size) + 6px);z-index:2147483004;min-width:156px;padding:6px;background:var(--sfe-menu-bg-solid,var(--sfe-ds-card,hsl(220 42% 14%)));border-color:transparent;border-radius:13px;box-shadow:var(--sfe-menu-shadow,0 22px 64px rgba(2,6,23,.22));opacity:1;}
      .sfe-run-menu-wrap.is-open .sfe-run-menu{display:block;}
      .sfe-run-menu-item{width:100%;border-color:transparent;background:transparent;color:var(--sfe-ds-text,hsl(214 32% 90%));border-radius:9px;padding:9px 10px;text-align:left;font:700 12px/1.25 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;cursor:pointer;white-space:nowrap;}
      .sfe-run-menu-item:hover{background:var(--sfe-menu-item-hover,var(--sfe-ds-control,hsl(217 34% 24%)));color:var(--sfe-text-strong,var(--sfe-ds-text-white-short,hsl(210 40% 95%)));}
      .sfe-section-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;}
      .sfe-copy-zone-body:focus{outline:1px solid rgba(96,165,250,.42);outline-offset:2px;}
      #sfe-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2147483003;background:var(--sfe-ds-panel,hsl(222 48% 9%));border-color:transparent;color:var(--sfe-ds-text,hsl(214 32% 90%));border-radius:999px;padding:8px 12px;font-size:12px;font-weight:800;box-shadow:0 12px 36px var(--sfe-ds-shadow-45,rgba(0,0,0,.45));pointer-events:none;}
      .sfe-modal-body{
        padding:12px;
        overflow:auto;
        -webkit-overflow-scrolling:touch;
        flex:1 1 auto;
        min-height:0;
        overscroll-behavior:contain;
      }
      @media(max-width:520px){
        .sfe-modal{
          /* v4.5.25: safe center —— 内容可容纳时居中(矮弹窗如人工验证不再贴顶),
             超出可视高度时浏览器自动退化为起始对齐,不裁切顶部内容 */
          align-items:safe center;
          justify-content:center;
          padding:8px;
          padding-top:calc(8px + env(safe-area-inset-top,0px));
          padding-bottom:calc(8px + env(safe-area-inset-bottom,0px));
          overflow:auto;
          -webkit-overflow-scrolling:touch;
        }
        .sfe-modal-card{
          width:100%;
          max-width:none;
          height:auto;
          flex:0 0 auto;
          max-height:calc(100vh - 16px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));
          max-height:calc(100dvh - 16px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));
          border-radius:16px;
        }
        .sfe-modal-body{
          padding:10px;
          padding-bottom:calc(14px + env(safe-area-inset-bottom,0px));
        }
        .sfe-modal-body .sfe-card{
          padding:10px;
          margin-bottom:8px;
        }
        .sfe-pre{
          max-height:40vh;
          max-height:40dvh;
          font-size:11px;
        }
      }
      #sfe-root{
        --sfe-bg:var(--sfe-ds-canvas,hsl(222 48% 8%));
        --sfe-overlay:var(--sfe-ds-overlay-50,rgba(0,0,0,.5));
        --sfe-panel:var(--sfe-ds-panel,hsl(222 48% 9%));
        --sfe-panel-2:var(--sfe-ds-card,hsl(220 42% 14%));
        --sfe-card:var(--sfe-ds-card,hsl(220 42% 14%));
        --sfe-card-2:var(--sfe-ds-canvas,hsl(222 48% 8%));
        --sfe-card-hover:var(--sfe-ds-list-hover,hsl(218 38% 20%));
        --sfe-control:var(--sfe-ds-control,hsl(217 34% 24%));
        --sfe-control-hover:var(--sfe-ds-control-pressed,hsl(217 34% 22%));
        --sfe-border:var(--sfe-ds-line-white-10,rgba(226,232,240,0.27));
        --sfe-border-soft:var(--sfe-ds-line-white-08,rgba(226,232,240,0.24));
        --sfe-text:var(--sfe-ds-text,hsl(214 32% 90%));
        --sfe-text-strong:var(--sfe-ds-zinc-50,#f9fafb);
        --sfe-muted:var(--sfe-ds-muted,hsl(214 28% 77%));
        --sfe-pre-bg:var(--sfe-ds-bg,hsl(222 48% 8%));
        --sfe-success:#22c55e;
        --sfe-danger:#ef4444;
        --sfe-warning:#f59e0b;
      }
      #sfe-root[data-theme="light"]{
        --sfe-bg:var(--sfe-ds-text-strong,hsl(224 55% 11%));
        --sfe-overlay:rgba(15,23,42,.20);
        --sfe-panel:var(--sfe-ds-text-white,#ffffff);
        --sfe-panel-2:var(--sfe-ds-text-strong,hsl(224 55% 11%));
        --sfe-card:var(--sfe-ds-text-white,#ffffff);
        --sfe-card-2:var(--sfe-ds-slate-100,#f1f5f9);
        --sfe-card-hover:var(--sfe-ds-slate-200,#e2e8f0);
        --sfe-control:var(--sfe-ds-slate-200,#e2e8f0);
        --sfe-control-hover:var(--sfe-ds-muted-strong,hsl(215 22% 32%));
        --sfe-border:rgba(15,23,42,.14);
        --sfe-border-soft:rgba(15,23,42,.10);
        --sfe-text:var(--sfe-ds-panel,hsl(0 0% 99%));
        --sfe-text-strong:var(--sfe-ds-bg,hsl(210 35% 97%));
        --sfe-muted:#64748b;
        --sfe-pre-bg:var(--sfe-ds-slate-100,#f1f5f9);
      }
      #sfe-root:not(.sfe-console-mode){background:var(--sfe-overlay);color:var(--sfe-text);}
      #sfe-root:not(.sfe-console-mode) .sfe-panel{border-color:transparent;}
      #sfe-root:not(.sfe-console-mode) .sfe-header{border-bottom-color:var(--sfe-border-soft);}
      #sfe-root:not(.sfe-console-mode) .sfe-body{background:linear-gradient(180deg,var(--sfe-panel-2),var(--sfe-panel));}
      #sfe-root:not(.sfe-console-mode) .sfe-card,
      #sfe-root:not(.sfe-console-mode) .sfe-menu-card{background:var(--sfe-card);border-color:transparent;color:var(--sfe-text);}
      #sfe-root:not(.sfe-console-mode) .sfe-site,
      #sfe-root:not(.sfe-console-mode) .sfe-result-card{background:var(--sfe-card-2);border-color:transparent;color:var(--sfe-text);}
      #sfe-root:not(.sfe-console-mode) .sfe-site:hover,
      #sfe-root:not(.sfe-console-mode) .sfe-menu-card:hover{background:var(--sfe-card-hover);border-color:var(--sfe-border);}
      #sfe-root:not(.sfe-console-mode) .sfe-card-module{background:linear-gradient(180deg,var(--sfe-card),var(--sfe-card-2));}
      #sfe-root:not(.sfe-console-mode) .sfe-module-title,#sfe-root:not(.sfe-console-mode) .sfe-list-card-title{color:var(--sfe-text);}
      #sfe-root:not(.sfe-console-mode) #sfe-root:not(.sfe-console-mode) .sfe-card-desc,#sfe-root:not(.sfe-console-mode) .sfe-list-subtitle,#sfe-root:not(.sfe-console-mode) .sfe-list-desc{color:var(--sfe-text-muted);}
      #sfe-root:not(.sfe-console-mode) .sfe-card-list,#sfe-root:not(.sfe-console-mode) .sfe-card-summary,#sfe-root:not(.sfe-console-mode) .sfe-card-result{background:var(--sfe-card-2);border-color:transparent;color:var(--sfe-text);}
      #sfe-root:not(.sfe-console-mode) .sfe-icon,
      #sfe-root:not(.sfe-console-mode) .sfe-btn,
      #sfe-root:not(.sfe-console-mode) .sfe-drag-handle{background:var(--sfe-control);border-color:transparent;color:var(--sfe-text-strong);}
      #sfe-root:not(.sfe-console-mode) .sfe-icon:hover,
      #sfe-root:not(.sfe-console-mode) .sfe-btn:hover{background:var(--sfe-control-hover);}
      #sfe-root:not(.sfe-console-mode) .sfe-muted,
      #sfe-root:not(.sfe-console-mode) .sfe-detail,
      #sfe-root:not(.sfe-console-mode) .sfe-label{color:var(--sfe-muted);}
      #sfe-root:not(.sfe-console-mode) .sfe-input,
      #sfe-root:not(.sfe-console-mode) .sfe-select,
      #sfe-root:not(.sfe-console-mode) .sfe-textarea{background:var(--sfe-card-2);border-color:transparent;color:var(--sfe-text);}
      #sfe-root:not(.sfe-console-mode) .sfe-form-card{background:var(--sfe-card);border-color:transparent;}
      #sfe-root:not(.sfe-console-mode) .sfe-form-section{border-top-color:var(--sfe-border-soft);}
      #sfe-root:not(.sfe-console-mode) .sfe-form-section-title{color:var(--sfe-text-strong);}
      #sfe-root:not(.sfe-console-mode) .sfe-field-label,
      #sfe-root:not(.sfe-console-mode) .sfe-field-help,
      #sfe-root:not(.sfe-console-mode) .sfe-choice-help{color:var(--sfe-muted);}
      #sfe-root:not(.sfe-console-mode) .sfe-choice-line{background:var(--sfe-card-2);border-color:transparent;color:var(--sfe-text);}
      #sfe-root:not(.sfe-console-mode) .sfe-input:focus,
      #sfe-root:not(.sfe-console-mode) .sfe-select:focus,
      #sfe-root:not(.sfe-console-mode) .sfe-textarea:focus{border-color:rgba(37,99,235,.58);box-shadow:0 0 0 3px rgba(37,99,235,.12);}
      #sfe-root:not(.sfe-console-mode) .sfe-select-shell::after{border-color:var(--sfe-muted);}
      #sfe-root:not(.sfe-console-mode) input[type="radio"],
      #sfe-root:not(.sfe-console-mode) input[type="checkbox"]{
        background:var(--sfe-card-2);
        border-color:transparent;
        color:var(--sfe-ds-accent-blue-strong,#2563eb);
        box-shadow:inset 0 0 0 1px rgba(15,23,42,.06);
      }
      #sfe-root:not(.sfe-console-mode) input[type="radio"]:checked{
        border-color:transparent;
        background:radial-gradient(circle at center,var(--sfe-ds-accent-blue-strong,#2563eb) 0 4px,transparent 4.5px),var(--sfe-card-2);
        box-shadow:0 0 0 2px rgba(37,99,235,.12),inset 0 0 0 1px rgba(37,99,235,.10);
      }
      #sfe-root:not(.sfe-console-mode) input[type="checkbox"]:checked{
        border-color:transparent;
        background-color:var(--sfe-ds-accent-blue-strong,#2563eb);
        background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='white' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round' d='M3.4 8.4 6.5 11.2 12.6 4.8'/%3E%3C/svg%3E");
        background-repeat:no-repeat;
        background-position:center;
        background-size:11px 11px;
        box-shadow:0 0 0 2px rgba(37,99,235,.12);
      }
      #sfe-root:not(.sfe-console-mode) .sfe-modal{background:var(--sfe-overlay);}
      #sfe-root:not(.sfe-console-mode) .sfe-modal-card{background:var(--sfe-panel);border-color:transparent;color:var(--sfe-text);}
      #sfe-root:not(.sfe-console-mode) .sfe-modal-head{background:var(--sfe-panel-2);border-bottom-color:var(--sfe-border-soft);}
      #sfe-root:not(.sfe-console-mode) .sfe-pre{background:var(--sfe-pre-bg);color:var(--sfe-text);}
      #sfe-root:not(.sfe-console-mode) .sfe-detail-title,
      #sfe-root:not(.sfe-console-mode) .sfe-permission-title{color:var(--sfe-text-strong);}
      #sfe-root:not(.sfe-console-mode) .sfe-detail-subtitle,
      #sfe-root:not(.sfe-console-mode) .sfe-permission-desc,
      #sfe-root:not(.sfe-console-mode) .sfe-risk-note{color:var(--sfe-muted);}
      #sfe-root:not(.sfe-console-mode) .sfe-permission-row{background:var(--sfe-card-2);border-color:transparent;}
      #sfe-root:not(.sfe-console-mode) .sfe-risk-note{background:var(--sfe-card-2);border-color:transparent;}
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-tag{background:var(--sfe-ds-slate-200,#e2e8f0);color:var(--sfe-ds-control-hover,hsl(214 28% 86%));border-color:transparent;}
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-tag.status-done,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-tag.status-already{background:var(--sfe-ds-blue-14,rgba(59,130,246,.14));color:#1d4ed8;border-color:transparent;}
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-tag.status-success{background:rgba(34,197,94,.16);color:var(--sfe-tone-success-text,#166534);border-color:transparent;}
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-tag.status-failed{background:rgba(239,68,68,.14);color:#991b1b;border-color:transparent;}
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-tag.status-login_required,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-tag.status-manual_verify,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-tag.status-verify_waiting{background:rgba(245,158,11,.18);color:#92400e;border-color:transparent;}
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-btn.danger,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-icon.danger{background:rgba(239,68,68,.10);color:#991b1b;border-color:transparent;}

      /* v4.2.6.1 opaque-floating-surface-fix: operation floating layers must be solid. */
      #sfe-root{
        --sfe-menu-bg-solid:var(--sfe-ds-card,hsl(220 42% 14%));
        --sfe-menu-bg-solid-2:var(--sfe-ds-canvas,hsl(222 48% 8%));
        --sfe-menu-border-solid:rgba(255,255,255,.18);
        --sfe-menu-item-hover:var(--sfe-ds-control,hsl(217 34% 24%));
        --sfe-menu-shadow:0 18px 50px rgba(0,0,0,.46);
      }
      #sfe-root[data-theme="light"]:not(.sfe-console-mode){
        --sfe-menu-bg-solid:var(--sfe-ds-text-white,#ffffff);
        --sfe-menu-bg-solid-2:var(--sfe-ds-text-strong,hsl(224 55% 11%));
        --sfe-menu-border-solid:rgba(15,23,42,.16);
        --sfe-menu-item-hover:var(--sfe-ds-slate-200,#e2e8f0);
        --sfe-menu-shadow:0 18px 50px rgba(15,23,42,.22);
      }
      #sfe-root.sfe-console-mode{
        --sfe-menu-bg-solid:var(--sfe-ds-card,hsl(220 42% 14%));
        --sfe-menu-bg-solid-2:var(--sfe-ds-canvas,hsl(222 48% 8%));
        --sfe-menu-border-solid:var(--sfe-ds-line-slate-22,rgba(226,232,240,0.37));
        --sfe-menu-item-hover:var(--sfe-ds-control,hsl(217 34% 24%));
        --sfe-menu-shadow:0 18px 50px rgba(0,0,0,.46);
      }
      #sfe-root .sfe-run-menu,
      #sfe-root .sfe-action-menu,
      #sfe-root .sfe-popover,
      #sfe-root .sfe-popover-menu,
      #sfe-root .sfe-dropdown-menu,
      #sfe-root .sfe-context-menu,
      #sfe-root .sfe-copy-menu,
      #sfe-root .sfe-menu-popover,
      #sfe-root [data-sfe-floating="menu"]{
        background:var(--sfe-menu-bg-solid) !important;
        background-color:var(--sfe-menu-bg-solid) !important;
        background-image:none !important;
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
        opacity:1 !important;
        isolation:isolate !important;
        border-color:transparent !important;
        color:var(--sfe-text,var(--sfe-ds-text,hsl(214 32% 90%))) !important;
        box-shadow:var(--sfe-menu-shadow) !important;
      }
      #sfe-root .sfe-run-menu::before,
      #sfe-root .sfe-run-menu::after,
      #sfe-root .sfe-action-menu::before,
      #sfe-root .sfe-action-menu::after,
      #sfe-root .sfe-popover::before,
      #sfe-root .sfe-popover::after,
      #sfe-root .sfe-popover-menu::before,
      #sfe-root .sfe-popover-menu::after,
      #sfe-root .sfe-dropdown-menu::before,
      #sfe-root .sfe-dropdown-menu::after,
      #sfe-root .sfe-context-menu::before,
      #sfe-root .sfe-context-menu::after,
      #sfe-root .sfe-copy-menu::before,
      #sfe-root .sfe-copy-menu::after,
      #sfe-root .sfe-menu-popover::before,
      #sfe-root .sfe-menu-popover::after{
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
      }
      #sfe-root .sfe-run-menu-item,
      #sfe-root .sfe-action-menu-item,
      #sfe-root .sfe-popover-menu-item,
      #sfe-root .sfe-dropdown-menu-item,
      #sfe-root .sfe-context-menu-item,
      #sfe-root .sfe-copy-menu-item{
        color:var(--sfe-text,var(--sfe-ds-text,hsl(214 32% 90%))) !important;
        background:transparent !important;
        opacity:1 !important;
      }
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-run-menu-item,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-action-menu-item,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-popover-menu-item,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-dropdown-menu-item,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-context-menu-item,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-copy-menu-item{
        color:var(--sfe-text,var(--sfe-ds-panel,hsl(0 0% 99%))) !important;
      }
      #sfe-root .sfe-run-menu-item:hover,
      #sfe-root .sfe-run-menu-item:active,
      #sfe-root .sfe-run-menu-item.sfe-press-clean,
      #sfe-root .sfe-action-menu-item:hover,
      #sfe-root .sfe-action-menu-item:active,
      #sfe-root .sfe-popover-menu-item:hover,
      #sfe-root .sfe-popover-menu-item:active,
      #sfe-root .sfe-dropdown-menu-item:hover,
      #sfe-root .sfe-dropdown-menu-item:active,
      #sfe-root .sfe-context-menu-item:hover,
      #sfe-root .sfe-context-menu-item:active,
      #sfe-root .sfe-copy-menu-item:hover,
      #sfe-root .sfe-copy-menu-item:active{
        background:var(--sfe-menu-item-hover) !important;
        color:var(--sfe-text-strong,var(--sfe-ds-text-white-short,hsl(210 40% 95%))) !important;
        box-shadow:none !important;
      }
      #sfe-root .sfe-modal-card,
      #sfe-root .sfe-modal-head,
      #sfe-root .sfe-modal-body,
      #sfe-root .sfe-panel,
      #sfe-root .sfe-header,
      #sfe-root .sfe-body{
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
        opacity:1 !important;
      }
      #sfe-root:not(.sfe-console-mode) .sfe-modal-card{background:var(--sfe-panel,var(--sfe-ds-panel,hsl(222 48% 9%))) !important;background-image:none !important;}
      #sfe-root:not(.sfe-console-mode) .sfe-modal-head{background:var(--sfe-panel-2,var(--sfe-ds-card,hsl(220 42% 14%))) !important;background-image:none !important;}
      #sfe-root:not(.sfe-console-mode) .sfe-modal-body{background:var(--sfe-panel,var(--sfe-ds-panel,hsl(222 48% 9%))) !important;background-image:none !important;}
      #sfe-root.sfe-console-mode .sfe-run-menu,
      #sfe-root.sfe-console-mode .sfe-action-menu,
      #sfe-root.sfe-console-mode .sfe-popover,
      #sfe-root.sfe-console-mode .sfe-popover-menu,
      #sfe-root.sfe-console-mode .sfe-dropdown-menu,
      #sfe-root.sfe-console-mode .sfe-context-menu,
      #sfe-root.sfe-console-mode .sfe-copy-menu,
      #sfe-root.sfe-console-mode .sfe-menu-popover{z-index:2147483006 !important;}
      #sfe-toast{background:var(--sfe-ds-card,hsl(220 42% 14%)) !important;background-image:none !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;opacity:1 !important;}
      body:has(#sfe-root[data-theme="light"]:not(.sfe-console-mode)) #sfe-toast{background:var(--sfe-ds-text-white,#ffffff) !important;color:var(--sfe-ds-panel,hsl(0 0% 99%)) !important;border-color:transparent !important;}

      /* v4.2.6.2 floating-surface-global-audit: every operational floating surface is opaque and visually raised. */
      #sfe-root{
        --sfe-floating-bg:var(--sfe-ds-card,hsl(220 42% 14%));
        --sfe-floating-bg-raised:var(--sfe-ds-canvas,hsl(222 48% 8%));
        --sfe-floating-border:rgba(226,232,240,.20);
        --sfe-floating-item-hover:var(--sfe-ds-control,hsl(217 34% 24%));
        --sfe-floating-shadow:0 22px 70px rgba(0,0,0,.58),0 0 0 1px rgba(15,23,42,.55);
      }
      #sfe-root[data-theme="light"]:not(.sfe-console-mode){
        --sfe-floating-bg:var(--sfe-ds-text-white,#ffffff);
        --sfe-floating-bg-raised:var(--sfe-ds-text-strong,hsl(224 55% 11%));
        --sfe-floating-border:rgba(15,23,42,.18);
        --sfe-floating-item-hover:var(--sfe-ds-slate-200,#e2e8f0);
        --sfe-floating-shadow:0 22px 70px rgba(15,23,42,.24),0 0 0 1px rgba(15,23,42,.08);
      }
      #sfe-root.sfe-console-mode{
        --sfe-floating-bg:var(--sfe-ds-card,hsl(220 42% 14%));
        --sfe-floating-bg-raised:var(--sfe-ds-canvas,hsl(222 48% 8%));
        --sfe-floating-border:rgba(226,232,240,.22);
        --sfe-floating-item-hover:var(--sfe-ds-control,hsl(217 34% 24%));
        --sfe-floating-shadow:0 22px 70px rgba(0,0,0,.62),0 0 0 1px rgba(15,23,42,.7);
      }
      #sfe-root .sfe-modal-head,
      #sfe-root .sfe-modal-head-actions,
      #sfe-root .sfe-run-menu-wrap{isolation:isolate;}
      #sfe-root .sfe-run-menu-wrap.is-open{z-index:2147483010 !important;}
      #sfe-root .sfe-run-menu,
      #sfe-root .sfe-action-menu,
      #sfe-root .sfe-popover,
      #sfe-root .sfe-popover-menu,
      #sfe-root .sfe-dropdown-menu,
      #sfe-root .sfe-context-menu,
      #sfe-root .sfe-copy-menu,
      #sfe-root .sfe-menu-popover,
      #sfe-root .sfe-detail-menu,
      #sfe-root .sfe-more-menu,
      #sfe-root .sfe-floating-menu,
      #sfe-root [data-sfe-floating],
      #sfe-root [role="menu"]{
        background:var(--sfe-floating-bg) !important;
        background-color:var(--sfe-floating-bg) !important;
        background-image:none !important;
        background-blend-mode:normal !important;
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
        filter:none !important;
        mix-blend-mode:normal !important;
        opacity:1 !important;
        isolation:isolate !important;
        background-clip:padding-box !important;
        border-color:transparent !important;
        box-shadow:var(--sfe-floating-shadow) !important;
        color:var(--sfe-text,var(--sfe-ds-text,hsl(214 32% 90%))) !important;
      }
      #sfe-root .sfe-run-menu{overflow:hidden !important;transform:translateZ(0);}
      #sfe-root .sfe-run-menu::before{
        content:"" !important;
        position:absolute !important;
        inset:0 !important;
        z-index:0 !important;
        border-radius:inherit !important;
        background:var(--sfe-floating-bg) !important;
        opacity:1 !important;
        pointer-events:none !important;
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
      }
      #sfe-root .sfe-run-menu > *{position:relative !important;z-index:1 !important;}
      #sfe-root .sfe-run-menu-item,
      #sfe-root .sfe-action-menu-item,
      #sfe-root .sfe-popover-menu-item,
      #sfe-root .sfe-dropdown-menu-item,
      #sfe-root .sfe-context-menu-item,
      #sfe-root .sfe-copy-menu-item,
      #sfe-root [role="menuitem"]{
        background:transparent !important;
        background-image:none !important;
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
        opacity:1 !important;
        mix-blend-mode:normal !important;
        color:var(--sfe-text,var(--sfe-ds-text,hsl(214 32% 90%))) !important;
      }
      #sfe-root .sfe-run-menu-item:hover,
      #sfe-root .sfe-run-menu-item:active,
      #sfe-root .sfe-action-menu-item:hover,
      #sfe-root .sfe-action-menu-item:active,
      #sfe-root .sfe-popover-menu-item:hover,
      #sfe-root .sfe-popover-menu-item:active,
      #sfe-root .sfe-dropdown-menu-item:hover,
      #sfe-root .sfe-dropdown-menu-item:active,
      #sfe-root .sfe-context-menu-item:hover,
      #sfe-root .sfe-context-menu-item:active,
      #sfe-root .sfe-copy-menu-item:hover,
      #sfe-root .sfe-copy-menu-item:active,
      #sfe-root [role="menuitem"]:hover,
      #sfe-root [role="menuitem"]:active{
        background:var(--sfe-floating-item-hover) !important;
        color:var(--sfe-text-strong,var(--sfe-ds-text-white-short,hsl(210 40% 95%))) !important;
      }
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-run-menu-item,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-action-menu-item,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-popover-menu-item,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-dropdown-menu-item,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-context-menu-item,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-copy-menu-item,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) [role="menuitem"]{color:var(--sfe-text,var(--sfe-ds-panel,hsl(0 0% 99%))) !important;}

      /* v4.2.6.3 run-menu-portal-opaque-fix: render run-detail menus as fixed opaque portals above modal content. */
      #sfe-root .sfe-run-menu-wrap.is-open > .sfe-run-menu:not(.sfe-run-menu-portal){display:none !important;}
      #sfe-root .sfe-run-menu-portal{
        position:fixed !important;
        display:block !important;
        right:auto !important;
        top:auto;
        z-index:2147483646 !important;
        min-width:180px !important;
        max-width:calc(100vw - 16px) !important;
        padding:8px !important;
        border-radius:15px !important;
        background:var(--sfe-ds-bg,hsl(222 48% 8%)) !important;
        background-color:var(--sfe-ds-bg,hsl(222 48% 8%)) !important;
        background-image:none !important;
        background-blend-mode:normal !important;
        border-color:transparent !important;
        box-shadow:0 24px 80px rgba(0,0,0,.72),0 0 0 1px rgba(2,6,23,.92) !important;
        opacity:1 !important;
        filter:none !important;
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
        mix-blend-mode:normal !important;
        isolation:isolate !important;
        overflow:hidden !important;
        transform:none !important;
        color:var(--sfe-ds-text,hsl(214 32% 90%)) !important;
      }
      #sfe-root .sfe-run-menu-portal::before{
        content:"" !important;
        position:absolute !important;
        inset:0 !important;
        z-index:0 !important;
        background:var(--sfe-ds-bg,hsl(222 48% 8%)) !important;
        opacity:1 !important;
        border-radius:inherit !important;
        pointer-events:none !important;
      }
      #sfe-root .sfe-run-menu-portal > *{position:relative !important;z-index:1 !important;}
      #sfe-root .sfe-run-menu-portal .sfe-run-menu-item{
        background:transparent !important;
        color:var(--sfe-ds-text,hsl(214 32% 90%)) !important;
        opacity:1 !important;
        width:100% !important;
        min-height:40px !important;
        border-radius:10px !important;
        padding:10px 12px !important;
      }
      #sfe-root .sfe-run-menu-portal .sfe-run-menu-item:hover,
      #sfe-root .sfe-run-menu-portal .sfe-run-menu-item:active{background:var(--sfe-ds-control,hsl(217 34% 24%)) !important;color:var(--sfe-ds-text-white,hsl(210 40% 95%)) !important;}
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-run-menu-portal{
        background:var(--sfe-ds-text-white,#ffffff) !important;
        background-color:var(--sfe-ds-text-white,#ffffff) !important;
        border-color:transparent !important;
        box-shadow:0 24px 80px rgba(15,23,42,.28),0 0 0 1px rgba(15,23,42,.10) !important;
        color:var(--sfe-ds-panel,hsl(0 0% 99%)) !important;
      }
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-run-menu-portal::before{background:var(--sfe-ds-text-white,#ffffff) !important;}
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-run-menu-portal .sfe-run-menu-item{color:var(--sfe-ds-panel,hsl(0 0% 99%)) !important;}
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-run-menu-portal .sfe-run-menu-item:hover,
      #sfe-root[data-theme="light"]:not(.sfe-console-mode) .sfe-run-menu-portal .sfe-run-menu-item:active{background:var(--sfe-ds-slate-200,#e2e8f0) !important;color:var(--sfe-ds-bg,hsl(210 35% 97%)) !important;}
      #sfe-root .sfe-modal,
      #sfe-root .sfe-modal-card,
      #sfe-root .sfe-modal-head,
      #sfe-root .sfe-modal-body,
      #sfe-root .sfe-panel,
      #sfe-root .sfe-header,
      #sfe-root .sfe-body,
      #sfe-toast{
        filter:none !important;
        mix-blend-mode:normal !important;
      }

      .sfe-discovery-search-card{display:flex;flex-direction:column;gap:10px;margin-bottom:10px;}
      .sfe-discovery-topline{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;align-items:stretch;}
      .sfe-discovery-combo{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:stretch;border-color:transparent;background:var(--sfe-ds-control,hsl(217 34% 24%));border-radius:999px;overflow:hidden;min-height:44px;transition:border-color .16s ease, box-shadow .16s ease;}
      .sfe-discovery-combo:focus-within{box-shadow:0 0 0 2px rgba(59,130,246,.14);}
      .sfe-discovery-combo .sfe-select-shell{height:100%;min-width:0;display:block;}
      .sfe-discovery-combo .sfe-select{height:100%;width:44px;min-width:44px;border-color:transparent !important;border-radius:0 !important;background:transparent !important;padding:0 !important;font-weight:800;color:transparent !important;text-indent:-999px;overflow:hidden;}
      /* v4.5.140: 补偿量改由几何推导定值 —— 边框箭头的墨迹是「右边框+下边框」的 L 形，
         形心不在盒中心；边长 10 边框 2 时形心偏移 1.778，旋转 45° 后纵向偏 2.514px = 25%。
         故居中 -50% 之外再补 -25%，合计 -75%。
         v4.5.139: 补回 -65% 的光学补偿。箭头墨迹只占方块右下两边，视觉重心非几何中心；
         基础规则用 -65%，此覆写此前写成 -50%，导致组合框内箭头偏下约 2.2 CSS px。 */
      .sfe-discovery-combo .sfe-select-shell::after{right:50%;transform:translate(50%,-75%) rotate(45deg);}
      .sfe-discovery-combo-input{border-color:transparent !important;border-left:1px solid var(--sfe-ds-line-white-08,rgba(226,232,240,0.24)) !important;border-radius:0 !important;background:transparent !important;min-width:0;height:100%;padding:12px 8px 12px 12px !important;font-size:14px;outline:none !important;box-shadow:none !important;}
      .sfe-discovery-combo-input:focus,.sfe-discovery-combo-input:focus-visible{outline:none !important;box-shadow:none !important;border-color:transparent !important;border-left-color:var(--sfe-ds-line-white-08,rgba(226,232,240,0.24)) !important;}
      .sfe-discovery-search-icon{min-width:44px !important;width:44px !important;height:100% !important;border-color:transparent !important;border-left:1px solid var(--sfe-ds-line-white-08,rgba(226,232,240,0.24)) !important;border-radius:0 !important;background:transparent !important;padding:0 !important;font-size:21px !important;line-height:1 !important;box-shadow:none !important;outline:none !important;}
      .sfe-discovery-search-icon:focus,.sfe-discovery-search-icon:focus-visible{outline:none !important;box-shadow:none !important;background:rgba(59,130,246,.10) !important;}
      .sfe-discovery-search-icon:active{background:var(--sfe-ds-blue-14,rgba(59,130,246,.14)) !important;}
      .sfe-discovery-actions{display:grid;grid-template-columns:1fr;gap:8px;}
      .sfe-discovery-chips{display:flex;flex-wrap:wrap;gap:6px;}
      .sfe-discovery-filter-panel{border-color:transparent;border-radius:14px;background:rgba(15,23,42,.45);overflow:hidden;}
      .sfe-discovery-filter-panel summary{list-style:none;cursor:pointer;padding:11px 12px;font-weight:900;color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));display:flex;align-items:center;justify-content:space-between;}
      .sfe-discovery-filter-panel summary::-webkit-details-marker{display:none;}
      .sfe-discovery-filter-panel summary::after{align-self:center;content:"";background:transparent;padding:0;border:none;width:9px;height:9px;box-sizing:border-box;border-right:2px solid var(--sfe-ds-muted,hsl(214 28% 77%));border-bottom:2px solid var(--sfe-ds-muted,hsl(214 28% 77%));transform:translateY(-24%) rotate(45deg);transition:transform .18s ease;}
      .sfe-discovery-filter-panel[open] summary::after{content:"";transform:translateY(24%) rotate(225deg);}
      .sfe-discovery-filter-panel .sfe-discovery-chips{padding:0 12px 12px;}
      .sfe-discovery-active-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px;}
      .sfe-discovery-chip{border-color:transparent;background:rgba(30,64,175,.18);color:var(--sfe-ds-accent-blue-soft,#bfdbfe);border-radius:999px;padding:7px 10px;font-weight:800;font-size:12px;line-height:1;}
      .sfe-discovery-chip button{appearance:none;-webkit-appearance:none;border-color:transparent;background:transparent;color:inherit;font:inherit;margin-left:6px;padding:0;cursor:pointer;}
      .sfe-discovery-section{margin-top:12px;}
      .sfe-discovery-section-title{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 2px 8px;font-weight:900;color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));}
      .sfe-discovery-result{display:block;width:100%;text-align:left;border-color:transparent;background:var(--sfe-ds-canvas,hsl(222 48% 8%));border-radius:18px;padding:12px;margin:8px 0;color:var(--sfe-ds-text,hsl(214 32% 90%));box-sizing:border-box;}
      .sfe-discovery-result.is-static{cursor:default;}
      .sfe-discovery-result-title{display:flex;align-items:center;gap:8px;min-width:0;}
      .sfe-discovery-result-title strong{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      .sfe-discovery-result-body{margin-top:6px;color:var(--sfe-ds-muted,hsl(214 28% 77%));font-size:13px;line-height:1.45;word-break:break-word;}
      .sfe-discovery-empty{padding:14px;border-radius:16px;background:var(--sfe-ds-canvas,hsl(222 48% 8%));border:1px dashed transparent;color:var(--sfe-ds-muted,hsl(214 28% 77%));}
      .sfe-pre{white-space:pre-wrap;word-break:break-word;background:var(--sfe-ds-bg,hsl(222 48% 8%));color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));border-radius:12px;padding:10px;margin:0;font:12px ui-monospace,SFMono-Regular,Menlo,monospace;max-height:320px;overflow:auto;}

      /* v4.4.0.8 global-ui-overflow-containment: keep cards, badges, chips, and floating menus inside the mobile viewport. */
      #sfe-root,
      #sfe-root *{box-sizing:border-box;}
      #sfe-root{max-width:100vw;overflow-x:hidden;}
      #sfe-root .sfe-panel,
      #sfe-root .sfe-body,
      #sfe-root .sfe-modal,
      #sfe-root .sfe-modal-card,
      #sfe-root .sfe-modal-body{max-width:100%;overflow-x:hidden;}
      #sfe-root .sfe-card,
      #sfe-root .sfe-card-module,
      #sfe-root .sfe-card-list,
      #sfe-root .sfe-card-summary,
      #sfe-root .sfe-card-risk,
      #sfe-root .sfe-card-action,
      #sfe-root .sfe-card-result,
      #sfe-root .sfe-menu-card,
      #sfe-root .sfe-site,
      #sfe-root .sfe-result-card,
      #sfe-root .sfe-discovery-result,
      #sfe-root .sfe-issue{max-width:100%;min-width:0;overflow:hidden;}
      #sfe-root .sfe-module-head,
      #sfe-root .sfe-module-title,
      #sfe-root .sfe-card-head,
      #sfe-root .sfe-list-card-title,
      #sfe-root .sfe-row,
      #sfe-root .sfe-section-head,
      #sfe-root .sfe-menu-card,
      #sfe-root .sfe-home-line,
      #sfe-root .sfe-manage-title-line,
      #sfe-root .sfe-discovery-result-title{min-width:0;max-width:100%;}
      #sfe-root .sfe-module-body,
      #sfe-root .sfe-card-main,
      #sfe-root .sfe-card-text,
      #sfe-root .sfe-list-main,
      #sfe-root .sfe-manage-card-text,
      #sfe-root .sfe-site-main,
      #sfe-root .sfe-result-main,
      #sfe-root .sfe-menu-card > div:first-child{min-width:0;max-width:100%;flex:1 1 auto;overflow:hidden;}
      #sfe-root .sfe-module-title > span:first-child,
      #sfe-root .sfe-list-title-text,
      #sfe-root .sfe-menu-card strong,
      #sfe-root .sfe-manage-name,
      #sfe-root .sfe-site-name,
      #sfe-root .sfe-result-title,
      #sfe-root .sfe-discovery-result-title strong{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      #sfe-root .sfe-card-desc,
      #sfe-root .sfe-list-desc,
      #sfe-root .sfe-menu-card .sfe-muted{min-width:0;max-width:100%;overflow:hidden;word-break:break-word;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;}
      #sfe-root .sfe-tag,
      #sfe-root .sfe-card-meta,
      #sfe-root .sfe-card-head > .sfe-tag,
      #sfe-root .sfe-module-title .sfe-tag,
      #sfe-root .sfe-discovery-chip{flex:0 0 auto;max-width:min(52vw,220px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
      #sfe-root .sfe-card-actions,
      #sfe-root .sfe-modal-head-actions,
      #sfe-root .sfe-manage-actions{flex:0 0 auto;max-width:100%;min-width:0;}
      #sfe-root .sfe-pre,
      #sfe-root pre,
      #sfe-root code{max-width:100%;overflow:auto;white-space:pre-wrap;word-break:break-word;}
      #sfe-root .sfe-run-menu-portal,
      #sfe-root .sfe-run-menu,
      #sfe-root .sfe-action-menu,
      #sfe-root .sfe-popover,
      #sfe-root .sfe-popover-menu,
      #sfe-root .sfe-dropdown-menu,
      #sfe-root .sfe-context-menu,
      #sfe-root .sfe-copy-menu,
      #sfe-root .sfe-menu-popover,
      #sfe-root .sfe-detail-menu,
      #sfe-root .sfe-more-menu,
      #sfe-root .sfe-floating-menu,
      #sfe-root [data-sfe-floating],
      #sfe-root [role="menu"]{max-width:calc(100vw - 32px) !important;box-sizing:border-box !important;overflow-x:hidden !important;}
      #sfe-root .sfe-run-menu-portal{left:max(16px,var(--sfe-run-menu-left,16px));right:auto;width:min(var(--sfe-run-menu-width,240px),calc(100vw - 32px)) !important;}
      #sfe-root .sfe-run-menu-item,
      #sfe-root .sfe-action-menu-item,
      #sfe-root .sfe-popover-menu-item,
      #sfe-root .sfe-dropdown-menu-item,
      #sfe-root .sfe-context-menu-item,
      #sfe-root .sfe-copy-menu-item,
      #sfe-root [role="menuitem"]{min-width:0;max-width:100%;white-space:normal !important;overflow-wrap:anywhere;}
      #sfe-root .sfe-choice-sheet-layer.is-popover .sfe-choice-sheet{max-width:calc(100vw - 24px) !important;box-sizing:border-box;overflow-x:hidden;}

      #sfe-root.sfe-open,
      #sfe-root.sfe-console-mode,
      #sfe-root.sfe-console-mode.sfe-open{
        background:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-color:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-image:none;
        color:var(--sfe-ds-text-strong,hsl(210 40% 95%));
        opacity:1;
        filter:none;
        -webkit-filter:none;
        backdrop-filter:none;
        -webkit-backdrop-filter:none;
        mix-blend-mode:normal;
        isolation:isolate;
        color-scheme:dark;
        -webkit-font-smoothing:antialiased;
        text-rendering:geometricPrecision;
      }
      #sfe-root.sfe-open::before,
      #sfe-root.sfe-console-mode::before{
        content:'';
        position:fixed;
        inset:-2px;
        z-index:0;
        pointer-events:none;
        background:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-image:none;
        opacity:1;
        filter:none;
        -webkit-filter:none;
        backdrop-filter:none;
        -webkit-backdrop-filter:none;
        mix-blend-mode:normal;
      }
      #sfe-root.sfe-open .sfe-panel,
      #sfe-root.sfe-console-mode .sfe-panel{
        background-image:none;
        opacity:1;
        filter:none;
        -webkit-filter:none;
        backdrop-filter:none;
        -webkit-backdrop-filter:none;
        mix-blend-mode:normal;
      }
      #sfe-root.sfe-open .sfe-header,
      #sfe-root.sfe-console-mode .sfe-header{
        background-image:none;
        border-bottom-color:rgba(203,213,225,.22);
        color:var(--sfe-ds-text-white,hsl(210 40% 95%));
        opacity:1;
      }
      #sfe-root.sfe-open .sfe-body,
      #sfe-root.sfe-console-mode .sfe-body{
        background:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-color:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-image:none;
        color:var(--sfe-ds-text-strong,hsl(210 40% 95%));
        opacity:1;
      }
      #sfe-root.sfe-open .sfe-card,
      #sfe-root.sfe-open .sfe-site,
      #sfe-root.sfe-open .sfe-list-card,
      #sfe-root.sfe-open .sfe-result-card,
      #sfe-root.sfe-open .sfe-menu-card,
      #sfe-root.sfe-console-mode .sfe-card,
      #sfe-root.sfe-console-mode .sfe-site,
      #sfe-root.sfe-console-mode .sfe-list-card,
      #sfe-root.sfe-console-mode .sfe-result-card,
      #sfe-root.sfe-console-mode .sfe-menu-card{
        background:var(--sfe-ds-canvas,hsl(222 48% 8%));
        background-color:var(--sfe-ds-canvas,hsl(222 48% 8%));
        background-image:none;
        border-color:transparent;
        color:var(--sfe-ds-text-strong,hsl(210 40% 95%));
        opacity:1;
        filter:none;
        -webkit-filter:none;
        backdrop-filter:none;
        -webkit-backdrop-filter:none;
        mix-blend-mode:normal;
        box-shadow:none;
      }
      #sfe-root.sfe-open .sfe-title,
      #sfe-root.sfe-open .sfe-title-home,
      #sfe-root.sfe-open .sfe-list-title,
      #sfe-root.sfe-open .sfe-list-card-title,
      #sfe-root.sfe-open .sfe-site-name,
      #sfe-root.sfe-open .sfe-home-name-text,
      #sfe-root.sfe-open .sfe-name-text,
      #sfe-root.sfe-open .sfe-site-list-title-row,
      #sfe-root.sfe-console-mode .sfe-title,
      #sfe-root.sfe-console-mode .sfe-title-home,
      #sfe-root.sfe-console-mode .sfe-list-title,
      #sfe-root.sfe-console-mode .sfe-list-card-title,
      #sfe-root.sfe-console-mode .sfe-site-name,
      #sfe-root.sfe-console-mode .sfe-home-name-text,
      #sfe-root.sfe-console-mode .sfe-name-text,
      #sfe-root.sfe-console-mode .sfe-site-list-title-row{
        color:var(--sfe-ds-text-white,hsl(210 40% 95%));
        opacity:1;
        filter:none;
        -webkit-filter:none;
        text-shadow:none;
      }
      #sfe-root.sfe-open .sfe-muted,
      #sfe-root.sfe-open .sfe-detail,
      #sfe-root.sfe-open .sfe-label,
      #sfe-root.sfe-open .sfe-card-desc,
      #sfe-root.sfe-open .sfe-list-subtitle,
      #sfe-root.sfe-open .sfe-list-desc,
      #sfe-root.sfe-console-mode .sfe-muted,
      #sfe-root.sfe-console-mode .sfe-detail,
      #sfe-root.sfe-console-mode .sfe-label,
      #sfe-root.sfe-console-mode .sfe-card-desc,
      #sfe-root.sfe-console-mode .sfe-list-subtitle,
      #sfe-root.sfe-console-mode .sfe-list-desc{
        color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));
        opacity:1;
      }
      #sfe-root.sfe-open .sfe-icon,
      #sfe-root.sfe-open .sfe-btn,
      #sfe-root.sfe-console-mode .sfe-icon,
      #sfe-root.sfe-console-mode .sfe-btn{
        background:var(--sfe-ds-card,hsl(220 42% 14%));
        background-color:var(--sfe-ds-card,hsl(220 42% 14%));
        border-color:transparent;
        color:var(--sfe-ds-text-white,hsl(210 40% 95%));
        opacity:1;
        box-shadow:none;
      }
      #sfe-root.sfe-open .sfe-tag,
      #sfe-root.sfe-console-mode .sfe-tag{
        opacity:1;
        filter:none;
        -webkit-filter:none;
        backdrop-filter:none;
        -webkit-backdrop-filter:none;
      }
      html.sfe-console-active,
      html.sfe-console-active body.sfe-console-active{
        background:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-color:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-image:none;
        color:var(--sfe-ds-text-strong,hsl(210 40% 95%));
        opacity:1;
        filter:none;
        -webkit-filter:none;
        backdrop-filter:none;
        -webkit-backdrop-filter:none;
        mix-blend-mode:normal;
      }

      #sfe-root{
        --sfe-bg:var(--sfe-ds-bg,hsl(222 48% 8%));
        --sfe-overlay:var(--sfe-ds-bg,hsl(222 48% 8%));
        --sfe-panel:var(--sfe-ds-bg,hsl(222 48% 8%));
        --sfe-panel-2:var(--sfe-ds-deep,hsl(222 50% 7%));
        --sfe-card:var(--sfe-ds-canvas,hsl(222 48% 8%));
        --sfe-card-2:var(--sfe-ds-panel,hsl(222 48% 9%));
        --sfe-card-hover:#111c30;
        --sfe-control:var(--sfe-ds-card,hsl(220 42% 14%));
        --sfe-control-hover:var(--sfe-ds-control,hsl(217 34% 24%));
        --sfe-border:rgba(203,213,225,.24);
        --sfe-border-soft:rgba(203,213,225,.16);
        --sfe-text:var(--sfe-ds-slate-100,#f1f5f9);
        --sfe-text-strong:var(--sfe-ds-text-white,hsl(210 40% 95%));
        --sfe-muted:var(--sfe-ds-muted-strong,hsl(214 30% 85%));
        --sfe-text-muted:var(--sfe-ds-muted-strong,hsl(214 30% 85%));
        --sfe-pre-bg:var(--sfe-ds-bg,hsl(222 48% 8%));
        --sfe-menu-bg-solid:var(--sfe-ds-canvas,hsl(222 48% 8%));
        --sfe-menu-bg-solid-2:var(--sfe-ds-bg,hsl(222 48% 8%));
        --sfe-menu-border-solid:rgba(203,213,225,.24);
        --sfe-menu-item-hover:var(--sfe-ds-control,hsl(217 34% 24%));
        --sfe-floating-bg:var(--sfe-ds-canvas,hsl(222 48% 8%));
        --sfe-floating-bg-raised:var(--sfe-ds-bg,hsl(222 48% 8%));
        --sfe-floating-border:rgba(203,213,225,.24);
        --sfe-floating-item-hover:var(--sfe-ds-control,hsl(217 34% 24%));
        color:var(--sfe-ds-slate-100,#f1f5f9);
        opacity:1;
        filter:none;
        -webkit-filter:none;
        mix-blend-mode:normal;
        isolation:isolate;
      }
      #sfe-root.sfe-open,
      #sfe-root.sfe-console-mode,
      #sfe-root.sfe-console-mode.sfe-open{
        background:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-color:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-image:none;
        color:var(--sfe-ds-slate-100,#f1f5f9);
      }
      #sfe-root .sfe-panel,
      #sfe-root .sfe-body,
      #sfe-root .sfe-modal,
      #sfe-root .sfe-modal-body{
        background:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-color:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-image:none;
        color:var(--sfe-ds-slate-100,#f1f5f9);
        opacity:1;
        filter:none;
        -webkit-filter:none;
        backdrop-filter:none;
        -webkit-backdrop-filter:none;
        mix-blend-mode:normal;
      }
      #sfe-root .sfe-header,
      #sfe-root .sfe-modal-head{
        background:var(--sfe-ds-deep,hsl(222 50% 7%));
        background-color:var(--sfe-ds-deep,hsl(222 50% 7%));
        background-image:none;
        border-color:transparent;
        color:var(--sfe-ds-text-white,hsl(210 40% 95%));
        opacity:1;
        filter:none;
        -webkit-filter:none;
      }
      #sfe-root .sfe-card,
      #sfe-root .sfe-card-module,
      #sfe-root .sfe-card-list,
      #sfe-root .sfe-card-summary,
      #sfe-root .sfe-card-result,
      #sfe-root .sfe-card-action,
      #sfe-root .sfe-detail-card,
      #sfe-root .sfe-detail-summary,
      #sfe-root .sfe-list-card,
      #sfe-root .sfe-menu-card,
      #sfe-root .sfe-site,
      #sfe-root .sfe-result-card,
      #sfe-root .sfe-issue,
      #sfe-root .sfe-health-filter-card,
      #sfe-root .sfe-health-section,
      #sfe-root .sfe-form-card,
      #sfe-root .sfe-choice-line,
      #sfe-root .sfe-discovery-result,
      #sfe-root .sfe-discovery-filter-panel,
      #sfe-root .sfe-modal-card{
        background:var(--sfe-ds-canvas,hsl(222 48% 8%));
        background-color:var(--sfe-ds-canvas,hsl(222 48% 8%));
        background-image:none;
        border-color:transparent;
        color:var(--sfe-ds-slate-100,#f1f5f9);
        opacity:1;
        filter:none;
        -webkit-filter:none;
        backdrop-filter:none;
        -webkit-backdrop-filter:none;
        mix-blend-mode:normal;
      }
      #sfe-root .sfe-card:hover,
      #sfe-root .sfe-card-module:hover,
      #sfe-root .sfe-list-card:hover,
      #sfe-root .sfe-menu-card:hover,
      #sfe-root .sfe-site:hover,
      #sfe-root .sfe-result-card:hover,
      #sfe-root .sfe-discovery-result:hover{
        background:var(--sfe-ds-card,hsl(220 42% 14%));
        background-color:var(--sfe-ds-card,hsl(220 42% 14%));
        border-color:rgba(203,213,225,.28);
      }
      #sfe-root .sfe-title,
      #sfe-root .sfe-title-home,
      #sfe-root .sfe-module-title,
      #sfe-root .sfe-list-title,
      #sfe-root .sfe-list-card-title,
      #sfe-root .sfe-detail-title,
      #sfe-root .sfe-form-section-title,
      #sfe-root .sfe-site-name,
      #sfe-root .sfe-site-name-text,
      #sfe-root .sfe-home-name-text,
      #sfe-root .sfe-name-text,
      #sfe-root .sfe-site-list-title-row,
      #sfe-root .sfe-row strong,
      #sfe-root .sfe-card strong,
      #sfe-root .sfe-list-card strong,
      #sfe-root .sfe-menu-card strong,
      #sfe-root .sfe-detail-card strong{
        color:var(--sfe-ds-text-white,hsl(210 40% 95%));
        opacity:1;
        filter:none;
        -webkit-filter:none;
        text-shadow:none;
      }
      #sfe-root .sfe-muted,
      #sfe-root .sfe-detail,
      #sfe-root .sfe-label,
      #sfe-root .sfe-card-desc,
      #sfe-root .sfe-list-subtitle,
      #sfe-root .sfe-list-desc,
      #sfe-root .sfe-field-help,
      #sfe-root .sfe-field-label,
      #sfe-root .sfe-choice-help,
      #sfe-root .sfe-risk-note,
      #sfe-root .sfe-site-last-result-block,
      #sfe-root .sfe-site-last-result-time,
      #sfe-root .sfe-discovery-result-body,
      #sfe-root .sfe-discovery-empty{
        color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));
        opacity:1;
      }
      #sfe-root .sfe-tag{
        background:var(--sfe-ds-slate-800,#1e293b);
        background-color:var(--sfe-ds-slate-800,#1e293b);
        border-color:transparent;
        color:var(--sfe-ds-slate-200,#e2e8f0);
        opacity:1;
        filter:none;
        -webkit-filter:none;
        backdrop-filter:none;
        -webkit-backdrop-filter:none;
      }
      #sfe-root .sfe-tag.reward{
        background:var(--sfe-tone-reward-bg,#0f3f3d);
        border-color:transparent;
        color:#99f6e4;
      }
      #sfe-root .sfe-tag.status-success{
        background:#064e3b;
        border-color:transparent;
        color:var(--sfe-ds-success-soft,#34d399);
      }
      #sfe-root .sfe-tag.status-done,
      #sfe-root .sfe-tag.status-already{
        background:#172554;
        border-color:transparent;
        color:var(--sfe-ds-accent-blue-soft,#bfdbfe);
      }
      #sfe-root .sfe-tag.status-failed,
      #sfe-root .sfe-tag.status-error{
        background:#7f1d1d;
        border-color:transparent;
        color:var(--sfe-ds-danger-soft,#f87171);
      }
      #sfe-root .sfe-tag.status-running,
      #sfe-root .sfe-tag.status-navigating,
      #sfe-root .sfe-tag.status-manual_verify,
      #sfe-root .sfe-tag.status-verify_waiting{
        background:#713f12;
        border-color:transparent;
        color:var(--sfe-ds-warn-soft,#fde68a);
      }
      #sfe-root .sfe-status-dot.is-on{
        background:#22c55e;
        box-shadow:0 0 0 4px rgba(34,197,94,.18),0 0 14px rgba(34,197,94,.22);
      }
      #sfe-root .sfe-status-dot.is-off{
        background:var(--sfe-ds-muted,hsl(214 28% 77%));
        box-shadow:0 0 0 4px var(--sfe-ds-line-slate-14,rgba(226,232,240,0.27));
      }
      #sfe-root .sfe-icon,
      #sfe-root .sfe-btn,
      #sfe-root .sfe-copy-btn,
      #sfe-root .sfe-drag-handle,
      #sfe-root .sfe-switch:not(.is-on),
      #sfe-root .sfe-input,
      #sfe-root .sfe-select,
      #sfe-root .sfe-textarea,
      #sfe-root .sfe-select-shell{
        background:var(--sfe-ds-card,hsl(220 42% 14%));
        background-color:var(--sfe-ds-card,hsl(220 42% 14%));
        border-color:transparent;
        color:var(--sfe-ds-text-strong,hsl(210 40% 95%));
        opacity:1;
        filter:none;
        -webkit-filter:none;
      }
      #sfe-root .sfe-input::placeholder,
      #sfe-root .sfe-textarea::placeholder{color:var(--sfe-ds-muted,hsl(214 28% 77%));opacity:1;}
      #sfe-root .sfe-pre,
      #sfe-root pre,
      #sfe-root code{
        background:var(--sfe-ds-bg,hsl(222 48% 8%));
        color:var(--sfe-ds-slate-200,#e2e8f0);
        border-color:transparent;
      }
      #sfe-root .sfe-icon:disabled,
      #sfe-root .sfe-btn:disabled,
      #sfe-root input:disabled,
      #sfe-root textarea:disabled,
      #sfe-root select:disabled{
        opacity:.55;
      }
      #sfe-root .sfe-list-card.is-disabled,
      #sfe-root .sfe-site.is-disabled{
        opacity:.72;
      }

      #sfe-root .sfe-site-list-title-row{display:flex;align-items:center;justify-content:space-between;gap:10px;white-space:nowrap;}
      #sfe-root .sfe-site-list-title-row span{min-width:0;overflow:hidden;text-overflow:ellipsis;}
      #sfe-root .sfe-list-scope-toggle{flex:0 0 auto;min-width:auto;white-space:nowrap;}

      #sfe-root{
        --sfe-text:var(--sfe-ds-text-strong,hsl(210 40% 95%));
        --sfe-text-strong:var(--sfe-ds-text-white,hsl(210 40% 95%));
        --sfe-muted:var(--sfe-ds-text,hsl(214 32% 90%));
        --sfe-text-muted:var(--sfe-ds-text,hsl(214 32% 90%));
        --sfe-border:rgba(226,232,240,.30);
        --sfe-border-soft:rgba(226,232,240,.22);
        -webkit-font-smoothing:antialiased;
        text-rendering:geometricPrecision;
      }
      #sfe-root .sfe-body,
      #sfe-root .sfe-modal-body,
      #sfe-root .sfe-card,
      #sfe-root .sfe-site,
      #sfe-root .sfe-list-card,
      #sfe-root .sfe-menu-card,
      #sfe-root .sfe-detail-card,
      #sfe-root .sfe-form-card,
      #sfe-root .sfe-result-card{
        color:var(--sfe-ds-text-strong,hsl(210 40% 95%));
        text-shadow:none;
      }
      #sfe-root .sfe-muted,
      #sfe-root .sfe-detail,
      #sfe-root .sfe-label,
      #sfe-root .sfe-card-desc,
      #sfe-root .sfe-list-subtitle,
      #sfe-root .sfe-list-desc,
      #sfe-root .sfe-detail-subtitle,
      #sfe-root .sfe-field-help,
      #sfe-root .sfe-field-label,
      #sfe-root .sfe-choice-help,
      #sfe-root .sfe-risk-note,
      #sfe-root .sfe-site-last-result-block,
      #sfe-root .sfe-site-last-result-time,
      #sfe-root .sfe-discovery-result-body,
      #sfe-root .sfe-discovery-empty,
      #sfe-root .sfe-help,
      #sfe-root small{
        color:var(--sfe-ds-text,hsl(214 32% 90%));
        opacity:1;
        filter:none;
        -webkit-filter:none;
        font-weight:600;
      }
      #sfe-root .sfe-title,
      #sfe-root .sfe-title-home,
      #sfe-root .sfe-list-title,
      #sfe-root .sfe-module-title,
      #sfe-root .sfe-list-card-title,
      #sfe-root .sfe-detail-title,
      #sfe-root .sfe-modal-title,
      #sfe-root .sfe-form-section-title,
      #sfe-root .sfe-row > strong,
      #sfe-root .sfe-card strong,
      #sfe-root .sfe-site strong,
      #sfe-root .sfe-list-card strong{
        color:var(--sfe-ds-text-white,hsl(210 40% 95%));
        opacity:1;
        font-weight:950;
      }
      #sfe-root .sfe-home-summary-card{
        background:var(--sfe-ds-canvas,hsl(222 48% 8%));
        background-color:var(--sfe-ds-canvas,hsl(222 48% 8%));
        background-image:none;
        border-color:transparent;
        box-shadow:inset 0 0 0 1px rgba(255,255,255,.03);
      }
      #sfe-root .sfe-home-summary-head{
        align-items:center;
      }
      #sfe-root .sfe-home-summary-head > strong{
        color:var(--sfe-ds-text-white,hsl(210 40% 95%));
        font-size:16px;
        letter-spacing:.1px;
        /* v4.5.173: 不换行不收缩。169 加第二个标签后，容器与标签都是 flex:0 0 auto，
           压力全落到未设 flex 的 <strong> 上，标题被挤成两行。 */
        flex:0 0 auto;
        white-space:nowrap;
      }
      #sfe-root .sfe-home-summary-metrics{
        margin-top:8px;
        display:flex;
        flex-wrap:wrap;
        align-items:center;
        gap:6px 10px;
        color:var(--sfe-ds-slate-100,#f1f5f9);
        font-size:14px;
        line-height:1.45;
        font-weight:700;
      }
      #sfe-root .sfe-home-summary-metrics span:not(.sfe-tag){
        display:inline-flex;
        align-items:baseline;
        gap:4px;
        white-space:nowrap;
        color:var(--sfe-ds-slate-100,#f1f5f9);
        opacity:1;
      }
      #sfe-root .sfe-home-summary-metrics span + span::before{
        content:'·';
        color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));
        margin-right:4px;
        font-weight:800;
      }
      #sfe-root .sfe-home-summary-metrics em{
        font-style:normal;
        color:var(--sfe-ds-text,hsl(214 32% 90%));
        font-weight:800;
      }
      #sfe-root .sfe-home-summary-metrics strong{
        color:var(--sfe-ds-text-white,hsl(210 40% 95%));
        font-weight:950;
      }
      #sfe-root .sfe-row > .sfe-muted,
      #sfe-root .sfe-row > span:not(.sfe-tag):not(.sfe-status-dot),
      #sfe-root .sfe-card > .sfe-muted,
      #sfe-root .sfe-card > div:not([class]){
        color:var(--sfe-ds-text,hsl(214 32% 90%));
        opacity:1;
      }
      #sfe-root .sfe-tag{
        font-weight:850;
        text-shadow:none;
      }
      #sfe-root .sfe-btn,
      #sfe-root .sfe-icon,
      #sfe-root .sfe-input,
      #sfe-root .sfe-select,
      #sfe-root .sfe-textarea{
        color:var(--sfe-ds-text-white,hsl(210 40% 95%));
      }
      #sfe-root .sfe-icon:disabled,
      #sfe-root .sfe-btn:disabled,
      #sfe-root input:disabled,
      #sfe-root textarea:disabled,
      #sfe-root select:disabled,
      #sfe-root .sfe-list-card.is-disabled,
      #sfe-root .sfe-site.is-disabled{
        opacity:.55;
        filter:saturate(.65);
      }

      #sfe-root:not([data-theme="light"]),
      #sfe-root:not([data-theme="light"]).sfe-open,
      #sfe-root:not([data-theme="light"]).sfe-console-mode{
        --sfe-bg:var(--sfe-ds-bg,hsl(222 48% 8%));
        --sfe-overlay:var(--sfe-ds-bg,hsl(222 48% 8%));
        --sfe-panel:var(--sfe-ds-bg,hsl(222 48% 8%));
        --sfe-panel-2:#07111f;
        --sfe-card:var(--sfe-ds-canvas,hsl(222 48% 8%));
        --sfe-card-2:var(--sfe-ds-panel,hsl(222 48% 9%));
        --sfe-card-hover:#172033;
        --sfe-control:var(--sfe-ds-slate-800,#1e293b);
        --sfe-control-hover:var(--sfe-ds-control-hover,hsl(216 32% 30%));
        --sfe-border:rgba(226,232,240,.34);
        --sfe-border-soft:rgba(226,232,240,.24);
        --sfe-text:var(--sfe-ds-text-strong,hsl(210 40% 95%));
        --sfe-text-strong:var(--sfe-ds-text-white,hsl(210 40% 95%));
        --sfe-muted:#dbe4f0;
        --sfe-text-muted:#dbe4f0;
        --sfe-pre-bg:var(--sfe-ds-bg,hsl(222 48% 8%));
        background:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-color:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-image:none;
        color:var(--sfe-ds-text-strong,hsl(210 40% 95%));
        opacity:1;
        filter:none;
        -webkit-filter:none;
        backdrop-filter:none;
        -webkit-backdrop-filter:none;
        mix-blend-mode:normal;
        isolation:isolate;
      }
      #sfe-root:not([data-theme="light"]).sfe-open::before,
      #sfe-root:not([data-theme="light"]).sfe-console-mode::before{
        background:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-color:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-image:none;
        opacity:1;
        filter:none;
        -webkit-filter:none;
        backdrop-filter:none;
        -webkit-backdrop-filter:none;
        mix-blend-mode:normal;
      }
      #sfe-root:not([data-theme="light"]) *,
      #sfe-root:not([data-theme="light"]) *::before,
      #sfe-root:not([data-theme="light"]) *::after{
        text-shadow:none;
        box-sizing:border-box;
      }
      #sfe-root:not([data-theme="light"]).sfe-open :where(.sfe-panel,.sfe-body,.sfe-modal,.sfe-modal-card,.sfe-modal-body){
        background-color:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-image:none;
        color:var(--sfe-ds-text-strong,hsl(210 40% 95%));
      }
      #sfe-root:not([data-theme="light"]).sfe-open :where(.sfe-header,.sfe-modal-head){
        background-color:var(--sfe-tone-header-open-bg,#07111f);
        background-image:none;
        border-color:transparent;
      }
      #sfe-root:not([data-theme="light"]).sfe-open :where(div,span,p,li,summary,label,small,strong,em,b,i,h1,h2,h3,h4,h5,h6,td,th,button,input,select,textarea,pre,code,a){
        opacity:1;
        filter:none;
        -webkit-filter:none;
        mix-blend-mode:normal;
      }
      #sfe-root:not([data-theme="light"]).sfe-open :where(.sfe-title,.sfe-title-home,.sfe-list-title,.sfe-module-title,.sfe-list-card-title,.sfe-detail-title,.sfe-modal-title,.sfe-form-section-title,.sfe-site-name,.sfe-home-name-text,.sfe-name-text,.sfe-run-title,.sfe-choice-title,strong,b){
        color:var(--sfe-ds-text-white,hsl(210 40% 95%));
        font-weight:900;
      }
      #sfe-root:not([data-theme="light"]).sfe-open :where(.sfe-btn,.sfe-icon,.sfe-copy-btn,.sfe-drag-handle,.sfe-switch:not(.is-on),.sfe-input,.sfe-select,.sfe-textarea,.sfe-select-shell){
        background:var(--sfe-ds-slate-800,#1e293b);
        background-color:var(--sfe-ds-slate-800,#1e293b);
        background-image:none;
        border-color:transparent;
        color:var(--sfe-ds-text-white,hsl(210 40% 95%));
        opacity:1;
      }
      #sfe-root:not([data-theme="light"]).sfe-open :where(.sfe-btn:hover,.sfe-icon:hover,.sfe-copy-btn:hover,.sfe-drag-handle:hover){
        background:var(--sfe-ds-control-hover,hsl(216 32% 30%));
        background-color:var(--sfe-ds-control-hover,hsl(216 32% 30%));
        color:var(--sfe-ds-text-white,hsl(210 40% 95%));
      }
      #sfe-root:not([data-theme="light"]).sfe-open :where(.sfe-input::placeholder,.sfe-textarea::placeholder){
        color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));
        opacity:1;
      }
      #sfe-root:not([data-theme="light"]).sfe-open :where(.sfe-pre,pre,code){
        background:var(--sfe-ds-bg,hsl(222 48% 8%));
        background-color:var(--sfe-ds-bg,hsl(222 48% 8%));
        border-color:transparent;
        color:var(--sfe-ds-text,hsl(214 32% 90%));
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-tag{
        background:var(--sfe-ds-slate-800,#1e293b);
        background-color:var(--sfe-ds-slate-800,#1e293b);
        background-image:none;
        border-color:transparent;
        color:var(--sfe-ds-slate-100,#f1f5f9);
        font-weight:850;
        opacity:1;
        filter:none;
        -webkit-filter:none;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-tag.reward{
        background:var(--sfe-tone-reward-bg,#0f3f3d);
        border-color:transparent;
        color:#ccfbf1;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-tag.status-success{
        background:#064e3b;
        border-color:transparent;
        color:#dcfce7;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-tag.status-done,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-tag.status-already{
        background:#172554;
        border-color:transparent;
        color:#dbeafe;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-tag.status-failed,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-tag.status-error{
        background:#7f1d1d;
        border-color:transparent;
        color:#fee2e2;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-tag.status-running,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-tag.status-navigating,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-tag.status-manual_verify,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-tag.status-verify_waiting,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-tag.status-login_required{
        background:#713f12;
        border-color:transparent;
        color:#fef3c7;
      }
      #sfe-root:not([data-theme="light"]).sfe-open :where(.sfe-icon:disabled,.sfe-btn:disabled,input:disabled,textarea:disabled,select:disabled,.sfe-choice-option[disabled]){
        opacity:.58;
        filter:saturate(.65);
        -webkit-filter:saturate(.65);
        cursor:not-allowed;
      }
      #sfe-root:not([data-theme="light"]).sfe-open :where(.sfe-list-card.is-disabled,.sfe-site.is-disabled){
        opacity:.72;
        filter:saturate(.7);
        -webkit-filter:saturate(.7);
      }

      #sfe-root:not([data-theme="light"]).sfe-open,
      #sfe-root:not([data-theme="light"]).sfe-console-mode{
        --sfe-bg:var(--sfe-ds-bg);
        --sfe-overlay:var(--sfe-ds-bg);
        --sfe-panel:var(--sfe-ds-panel);
        --sfe-panel-2:var(--sfe-ds-panel);
        --sfe-card:var(--sfe-ds-card);
        --sfe-card-2:var(--sfe-ds-card);
        --sfe-card-hover:var(--sfe-ds-list-hover);
        --sfe-control:var(--sfe-ds-control);
        --sfe-control-hover:var(--sfe-ds-control-hover);
        --sfe-border:var(--sfe-ds-line-slate-18);
        --sfe-border-soft:var(--sfe-ds-line-slate-12);
        --sfe-text:var(--sfe-ds-text);
        --sfe-text-strong:var(--sfe-ds-text-strong);
        --sfe-muted:var(--sfe-ds-muted);
        --sfe-text-muted:var(--sfe-ds-muted);
        --sfe-pre-bg:var(--sfe-ds-deep);
      }
      #sfe-root .sfe-tone-controls{display:flex;align-items:center;gap:6px;}
      #sfe-root .sfe-tone-input{width:76px;text-align:center;min-height:34px;padding:6px 8px;}
      #sfe-root .sfe-tone-percent{color:var(--sfe-muted);font-weight:800;}
      @media (max-width:420px){#sfe-root .sfe-tone-controls{justify-content:flex-start;}}

      #sfe-root:not([data-theme="light"]).sfe-open .sfe-select-shell,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-select-shell{
        position:relative !important;
        display:block !important;
        width:100% !important;
        min-width:0 !important;
        box-sizing:border-box !important;
        background:var(--sfe-ds-control) !important;
        background-color:var(--sfe-ds-control) !important;
        background-image:none !important;
        border-color:transparent !important;
        border-radius:12px !important;
        box-shadow:none !important;
        overflow:hidden !important;
        opacity:1 !important;
        filter:none !important;
        -webkit-filter:none !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-select-shell > select.sfe-select,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-select-shell > select.sfe-select{
        position:relative !important;
        z-index:1 !important;
        display:block !important;
        width:100% !important;
        min-width:0 !important;
        min-height:42px !important;
        box-sizing:border-box !important;
        margin:0 !important;
        padding:10px 44px 10px 12px !important;
        background:transparent !important;
        background-color:transparent !important;
        background-image:none !important;
        border:0 !important;
        border-radius:0 !important;
        box-shadow:none !important;
        outline:none !important;
        color:var(--sfe-ds-text-strong) !important;
        opacity:1 !important;
        filter:none !important;
        -webkit-filter:none !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-select-shell.is-themed-select-active,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-select-shell.is-themed-select-active{
        border-color:transparent !important;
        box-shadow:0 0 0 3px rgba(96,165,250,.14) !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-select-shell.is-themed-select-active > select.sfe-select,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-select-shell.is-themed-select-active > select.sfe-select{
        border:0 !important;
        box-shadow:none !important;
        background:transparent !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-select-shell::after,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-select-shell::after{
        z-index:3 !important;
        border-color:var(--sfe-ds-text-strong) !important;
        opacity:.86 !important;
        pointer-events:none !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-select-shell:has(select:disabled),
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-select-shell:has(select:disabled){
        opacity:.58 !important;
        filter:saturate(.65) !important;
        -webkit-filter:saturate(.65) !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo .sfe-select-shell,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo .sfe-select-shell{
        height:100% !important;
        border-radius:12px 0 0 12px !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo .sfe-select,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo .sfe-select{
        width:44px !important;
        min-width:44px !important;
        padding:0 !important;
        color:transparent !important;
      }

      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo .sfe-select-shell,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo .sfe-select-shell{
        height:100% !important;
        min-height:0 !important;
        width:44px !important;
        min-width:44px !important;
        max-width:44px !important;
        display:block !important;
        background:transparent !important;
        background-color:transparent !important;
        background-image:none !important;
        border:0 !important;
        border-color:transparent !important;
        border-radius:0 !important;
        box-shadow:none !important;
        outline:none !important;
        overflow:visible !important;
        opacity:1 !important;
        filter:none !important;
        -webkit-filter:none !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo .sfe-select-shell.is-themed-select-active,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo .sfe-select-shell.is-themed-select-active{
        background:transparent !important;
        border:0 !important;
        border-color:transparent !important;
        box-shadow:none !important;
        outline:none !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo .sfe-select-shell > select.sfe-select,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo .sfe-select-shell > select.sfe-select{
        height:100% !important;
        min-height:0 !important;
        width:44px !important;
        min-width:44px !important;
        max-width:44px !important;
        margin:0 !important;
        padding:0 !important;
        background:transparent !important;
        background-color:transparent !important;
        background-image:none !important;
        border:0 !important;
        border-color:transparent !important;
        border-radius:0 !important;
        box-shadow:none !important;
        outline:none !important;
        color:transparent !important;
        text-indent:-999px !important;
        overflow:hidden !important;
        appearance:none !important;
        -webkit-appearance:none !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo .sfe-select-shell.is-themed-select-active > select.sfe-select,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo .sfe-select-shell.is-themed-select-active > select.sfe-select{
        background:transparent !important;
        border:0 !important;
        box-shadow:none !important;
        outline:none !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo .sfe-select-shell::after,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo .sfe-select-shell::after{
        right:50% !important;
        transform:translate(50%,-75%) rotate(45deg) !important;
        border-color:var(--sfe-ds-text-strong) !important;
        opacity:.88 !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo-input,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo-input{
        border-left:1px solid var(--sfe-ds-line-slate-12) !important;
        border-right:0 !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-search-icon,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-search-icon{
        border-left:1px solid var(--sfe-ds-line-slate-12) !important;
      }

      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo{
        background:var(--sfe-ds-control) !important;
        background-color:var(--sfe-ds-control) !important;
        background-image:none !important;
        border-color:transparent !important;
        box-shadow:var(--sfe-ui-search-rest-ring,0 0 0 2px rgba(59,130,246,.14)),0 12px 36px rgba(2,6,23,.18) !important;
        overflow:hidden !important;
        isolation:isolate !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo .sfe-select-shell,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo .sfe-select-shell,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo .sfe-select,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo .sfe-select,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo-input,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo-input,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-search-icon,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-search-icon{
        background:transparent !important;
        background-color:transparent !important;
        background-image:none !important;
        box-shadow:none !important;
        outline:none !important;
        filter:none !important;
        -webkit-filter:none !important;
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
        mix-blend-mode:normal !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo-input,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo-input{
        border-top:0 !important;
        border-right:0 !important;
        border-bottom:0 !important;
        border-left:1px solid var(--sfe-ds-line-slate-12) !important;
        color:var(--sfe-ds-text) !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo-input::placeholder,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo-input::placeholder{
        color:var(--sfe-ds-muted) !important;
        opacity:.86 !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-search-icon,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-search-icon{
        border-top:0 !important;
        border-right:0 !important;
        border-bottom:0 !important;
        border-left:1px solid var(--sfe-ds-line-slate-12) !important;
        color:var(--sfe-ds-text-strong) !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-search-icon:hover,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-search-icon:hover,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-search-icon:focus,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-search-icon:focus,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-search-icon:focus-visible,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-search-icon:focus-visible,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-search-icon:active,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-search-icon:active,
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-search-icon.sfe-press-clean,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-search-icon.sfe-press-clean{
        background:transparent !important;
        background-color:transparent !important;
        box-shadow:none !important;
        outline:none !important;
      }
      #sfe-root:not([data-theme="light"]).sfe-open .sfe-discovery-combo:focus-within,
      #sfe-root:not([data-theme="light"]).sfe-console-mode .sfe-discovery-combo:focus-within{
        border-color:var(--sfe-ds-line-slate-18) !important;
        box-shadow:0 0 0 2px rgba(96,165,250,.13),0 12px 36px rgba(2,6,23,.18) !important;
      }

      #sfe-root[data-theme-route="light-solid"]{
        color-scheme:light !important;
        --sfe-overlay:rgba(15,23,42,.16);
        --sfe-bg:var(--sfe-ds-bg,hsl(210 35% 97%));
        --sfe-panel:var(--sfe-ds-panel,hsl(0 0% 99%));
        --sfe-panel-2:var(--sfe-ds-canvas,hsl(210 35% 95%));
        --sfe-card:var(--sfe-ds-card,hsl(0 0% 98%));
        --sfe-card-2:var(--sfe-ds-canvas,hsl(210 35% 95%));
        --sfe-card-hover:var(--sfe-ds-list-hover,hsl(214 32% 91%));
        --sfe-control:var(--sfe-ds-control,hsl(214 30% 90%));
        --sfe-control-hover:var(--sfe-ds-control-hover,hsl(214 28% 86%));
        --sfe-border:var(--sfe-ds-line-slate-18,rgba(15,23,42,0.34));
        --sfe-border-soft:var(--sfe-ds-line-slate-12,rgba(15,23,42,0.24));
        --sfe-text:var(--sfe-ds-text,hsl(222 47% 15%));
        --sfe-text-strong:var(--sfe-ds-text-strong,hsl(224 55% 11%));
        --sfe-muted:var(--sfe-ds-muted,hsl(215 18% 44%));
        --sfe-text-muted:var(--sfe-ds-muted,hsl(215 18% 44%));
        --sfe-pre-bg:var(--sfe-ds-deep,hsl(214 32% 94%));
      }
      #sfe-root[data-theme-route="light-solid"],
      #sfe-root[data-theme-route="light-solid"].sfe-open,
      #sfe-root[data-theme-route="light-solid"].sfe-console-mode{
        background:var(--sfe-ds-bg,hsl(210 35% 97%)) !important;
        background-image:none !important;
        color:var(--sfe-ds-text,hsl(222 47% 15%)) !important;
        opacity:1 !important;
        filter:none !important;
        -webkit-filter:none !important;
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
        mix-blend-mode:normal !important;
      }
      #sfe-root[data-theme-route="light-solid"].sfe-open::before,
      #sfe-root[data-theme-route="light-solid"].sfe-console-mode::before{
        background:var(--sfe-ds-bg,hsl(210 35% 97%)) !important;
        background-image:linear-gradient(180deg,var(--sfe-ds-bg,hsl(210 35% 97%)),var(--sfe-ds-canvas,hsl(210 35% 95%))) !important;
        opacity:1 !important;
      }
      #sfe-root[data-theme-route="light-solid"] :where(.sfe-panel,.sfe-body,.sfe-modal,.sfe-modal-card,.sfe-modal-body){
        background:var(--sfe-ds-bg,hsl(210 35% 97%)) !important;
        background-image:none !important;
        color:var(--sfe-ds-text,hsl(222 47% 15%)) !important;
        border-color:transparent !important;
      }
      #sfe-root[data-theme-route="light-solid"] :where(.sfe-header,.sfe-modal-head){
        background:var(--sfe-ds-panel,hsl(0 0% 99%)) !important;
        background-image:none !important;
        color:var(--sfe-ds-text-strong,hsl(224 55% 11%)) !important;
        border-color:transparent !important;
      }
      #sfe-root[data-theme-route="light-solid"] :where(.sfe-card,.sfe-card-list,.sfe-card-summary,.sfe-card-result,.sfe-card-module,.sfe-card-action,.sfe-card-risk,.sfe-menu-card,.sfe-list-card,.sfe-site,.sfe-result-card,.sfe-detail-card,.sfe-detail-summary,.sfe-detail-section,.sfe-detail-result,.sfe-detail-action,.sfe-form-card,.sfe-form-section,.sfe-choice-line,.sfe-health-filter-card,.sfe-issue,.sfe-discovery-filter-panel,.sfe-discovery-result){
        background-color:var(--sfe-ds-card,hsl(0 0% 98%)) !important;
        background-image:none !important;
        color:var(--sfe-ds-text,hsl(222 47% 15%)) !important;
        border-color:transparent !important;
        box-shadow:0 1px 2px rgba(2,6,23,.06),0 4px 12px rgba(2,6,23,.05) !important;
      }
      #sfe-root[data-theme-route="light-solid"] :where(div,span,p,li,summary,label,small,strong,em,b,i,h1,h2,h3,h4,h5,h6,td,th,button,input,select,textarea,pre,code,a){
        color:inherit;
        text-shadow:none !important;
      }
      #sfe-root[data-theme-route="light-solid"] :where(.sfe-title,.sfe-title-home,.sfe-list-title,.sfe-module-title,.sfe-list-card-title,.sfe-detail-title,.sfe-modal-title,.sfe-form-section-title,.sfe-site-name,.sfe-home-name-text,.sfe-name-text,.sfe-run-title,.sfe-choice-title,strong,b){
        color:var(--sfe-ds-text-strong,hsl(224 55% 11%)) !important;
      }
      #sfe-root[data-theme-route="light-solid"] :where(.sfe-muted,.sfe-detail,.sfe-label,.sfe-card-desc,.sfe-list-subtitle,.sfe-list-desc,.sfe-detail-subtitle,.sfe-detail-kv-label,.sfe-field-help,.sfe-field-label,.sfe-choice-help,.sfe-risk-note,.sfe-permission-desc,.sfe-site-last-result-block,.sfe-site-last-result-time,.sfe-discovery-result-body,.sfe-discovery-empty,.sfe-health-filter-card span,.sfe-help,small){
        color:var(--sfe-ds-muted,hsl(215 18% 44%)) !important;
        opacity:1 !important;
      }
      #sfe-root[data-theme-route="light-solid"] :where(.sfe-btn,.sfe-icon,.sfe-copy-btn,.sfe-drag-handle,.sfe-switch:not(.is-on),.sfe-input,.sfe-select,.sfe-textarea,.sfe-select-shell){
        background:var(--sfe-ds-control,hsl(214 30% 90%)) !important;
        background-color:var(--sfe-ds-control,hsl(214 30% 90%)) !important;
        background-image:none !important;
        border-color:transparent !important;
        color:var(--sfe-ds-text-strong,hsl(224 55% 11%)) !important;
        box-shadow:none !important;
        opacity:1 !important;
        filter:none !important;
        -webkit-filter:none !important;
      }
      #sfe-root[data-theme-route="light-solid"] :where(.sfe-btn:hover,.sfe-icon:hover,.sfe-copy-btn:hover,.sfe-drag-handle:hover){
        background:var(--sfe-ds-control-hover,hsl(214 28% 86%)) !important;
        color:var(--sfe-ds-text-strong,hsl(224 55% 11%)) !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-select-shell{
        position:relative !important;
        display:block !important;
        width:100% !important;
        min-width:0 !important;
        border-radius:12px !important;
        overflow:hidden !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-select-shell > select.sfe-select{
        background:transparent !important;
        background-color:transparent !important;
        border:0 !important;
        border-radius:0 !important;
        box-shadow:none !important;
        color:var(--sfe-ds-text-strong,hsl(224 55% 11%)) !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-select-shell::after{
        border-color:var(--sfe-ds-text,hsl(222 47% 15%)) !important;
        opacity:.72 !important;
      }

      #sfe-root[data-theme-route="light-solid"] :where(pre:not(.sfe-pre):not(.sfe-code),code:not(.sfe-code),.sfe-log-entry,.sfe-raw-block,.sfe-json-editor){
        background:var(--sfe-ds-deep,hsl(214 32% 94%)) !important;
        background-image:none !important;
        border-color:transparent !important;
        color:var(--sfe-ds-text,hsl(222 47% 15%)) !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-discovery-combo .sfe-select-shell,
      #sfe-root[data-theme-route="light-solid"] .sfe-discovery-combo .sfe-select{
        height:100% !important;
        min-height:0 !important;
        width:44px !important;
        min-width:44px !important;
        max-width:44px !important;
        padding:0 !important;
        color:transparent !important;
        text-indent:-999px !important;
        border:0 !important;
        border-radius:0 !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-tag{
        background:var(--sfe-tone-tag-bg,hsl(214 32% 92%)) !important;
        background-color:var(--sfe-tone-tag-bg,hsl(214 32% 92%)) !important;
        border-color:transparent !important;
        color:var(--sfe-tone-tag-text,hsl(222 45% 25%)) !important;
        font-weight:850 !important;
        opacity:1 !important;
        filter:none !important;
        -webkit-filter:none !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-tag.reward{background:var(--sfe-tone-reward-bg,rgba(20,184,166,.16)) !important;border-color:transparent !important;color:#0f766e !important;}
      #sfe-root[data-theme-route="light-solid"] .sfe-tag.status-success{background:var(--sfe-tone-success-bg,rgba(34,197,94,0.14)) !important;border-color:transparent !important;color:var(--sfe-tone-success-text,#166534) !important;}
      #sfe-root[data-theme-route="light-solid"] .sfe-tag.status-done,
      #sfe-root[data-theme-route="light-solid"] .sfe-tag.status-already{background:var(--sfe-tone-done-bg,rgba(59,130,246,.14)) !important;border-color:transparent !important;color:var(--sfe-tone-done-text,#1d4ed8) !important;}
      #sfe-root[data-theme-route="light-solid"] .sfe-tag.status-failed,
      #sfe-root[data-theme-route="light-solid"] .sfe-tag.status-error{background:var(--sfe-tone-failed-bg,rgba(239,68,68,.14)) !important;border-color:transparent !important;color:var(--sfe-tone-failed-text,#991b1b) !important;}
      #sfe-root[data-theme-route="light-solid"] .sfe-tag.status-running,
      #sfe-root[data-theme-route="light-solid"] .sfe-tag.status-navigating,
      #sfe-root[data-theme-route="light-solid"] .sfe-tag.status-manual_verify,
      #sfe-root[data-theme-route="light-solid"] .sfe-tag.status-verify_waiting,
      #sfe-root[data-theme-route="light-solid"] .sfe-tag.status-login_required{background:var(--sfe-tone-wait-bg,rgba(245,158,11,.18)) !important;border-color:transparent !important;color:var(--sfe-tone-wait-text,#92400e) !important;}
      #sfe-root[data-theme-route="light-solid"] :where(.sfe-icon:disabled,.sfe-btn:disabled,input:disabled,textarea:disabled,select:disabled,.sfe-choice-option[disabled]){
        opacity:.55 !important;
        filter:saturate(.7) !important;
        -webkit-filter:saturate(.7) !important;
        cursor:not-allowed !important;
      }

      #sfe-root[data-theme-route="light-solid"]{
        --sfe-floating-bg:var(--sfe-ds-card,hsl(0 0% 98%)) !important;
        --sfe-floating-bg-raised:var(--sfe-ds-panel,hsl(0 0% 99%)) !important;
        --sfe-floating-border:var(--sfe-ds-line-slate-18,rgba(15,23,42,0.34)) !important;
        --sfe-floating-item-hover:var(--sfe-ds-control-hover,hsl(214 28% 86%)) !important;
        --sfe-floating-shadow:0 22px 60px rgba(15,23,42,.18),0 0 0 1px rgba(15,23,42,.08) !important;
        --sfe-menu-bg-solid:var(--sfe-ds-card,hsl(0 0% 98%)) !important;
        --sfe-menu-bg-solid-2:var(--sfe-ds-panel,hsl(0 0% 99%)) !important;
        --sfe-menu-border-solid:var(--sfe-ds-line-slate-18,rgba(15,23,42,0.34)) !important;
        --sfe-menu-item-hover:var(--sfe-ds-control-hover,hsl(214 28% 86%)) !important;
      }
      #sfe-root[data-theme-route="light-solid"] :where(.sfe-site:not(.is-running):active,.sfe-site:not(.is-running).sfe-press-clean,.sfe-site:not(.is-running).sfe-press-active,.sfe-result-card:active,.sfe-result-card.sfe-press-clean,.sfe-result-card.sfe-press-active){
        background-color:var(--sfe-ds-card,hsl(0 0% 98%)) !important;
        border-color:transparent !important;
        color:var(--sfe-ds-text,hsl(222 47% 15%)) !important;
        box-shadow:0 10px 28px rgba(15,23,42,.10) !important;
        filter:none !important;
        -webkit-filter:none !important;
        opacity:1 !important;
      }

      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list:not(.is-running),
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.sfe-manage-site,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.sfe-manage-site:not(.is-running),
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.sfe-home-site,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.sfe-home-site:not(.is-running){
        background-color:var(--sfe-ds-card,hsl(0 0% 98%)) !important;
        background-image:none !important;
        border-color:var(--sfe-ds-line-slate-18,rgba(15,23,42,0.34)) !important;
        color:var(--sfe-ds-text,hsl(222 47% 15%)) !important;
        opacity:1 !important;
        filter:none !important;
        -webkit-filter:none !important;
        box-shadow:0 8px 24px rgba(15,23,42,.08) !important;
      }
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list:hover,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list:active,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list:focus,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list:focus-visible,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.sfe-press-clean,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.sfe-press-active,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list:not(.is-running):hover,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list:not(.is-running):active,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list:not(.is-running):focus,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list:not(.is-running):focus-visible,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list:not(.is-running).sfe-press-clean,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list:not(.is-running).sfe-press-active,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.sfe-manage-site:hover,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.sfe-manage-site:active,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.sfe-manage-site:focus,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.sfe-manage-site:focus-visible,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.sfe-manage-site.sfe-press-clean,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.sfe-manage-site.sfe-press-active{
        background-color:var(--sfe-ds-card,hsl(0 0% 98%)) !important;
        background-image:none !important;
        border-color:transparent !important;
        color:var(--sfe-ds-text,hsl(222 47% 15%)) !important;
        box-shadow:0 10px 28px rgba(15,23,42,.10) !important;
        opacity:1 !important;
        filter:none !important;
        -webkit-filter:none !important;
      }
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.is-running,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.is-running:hover,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.is-running:active,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list.is-running:focus{
        background-color:rgba(59,130,246,.12) !important;
        border-color:rgba(37,99,235,.30) !important;
        box-shadow:0 0 0 1px rgba(37,99,235,.12),0 8px 24px rgba(37,99,235,.08) !important;
      }
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list .sfe-list-title,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list .sfe-list-title-text,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list .sfe-site-name,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list .sfe-site-name-text,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list strong,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list b{
        color:var(--sfe-ds-text-strong,hsl(224 55% 11%)) !important;
      }
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list .sfe-list-subtitle,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list .sfe-list-desc,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list .sfe-muted,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list .sfe-detail,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list .sfe-label,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list .sfe-site-last-result-block,
      #sfe-root.sfe-console-mode[data-theme-route="light-solid"] .sfe-site.sfe-list-card.sfe-card-list .sfe-site-last-result-time{
        color:var(--sfe-ds-muted,hsl(215 18% 44%)) !important;
      }

      #sfe-root[data-theme-route="light-solid"]{
        --sfe-floating-bg:var(--sfe-ds-card,hsl(0 0% 98%)) !important;
        --sfe-floating-bg-raised:var(--sfe-ds-panel,hsl(0 0% 99%)) !important;
        --sfe-floating-border:var(--sfe-ds-line-slate-18,rgba(15,23,42,0.34)) !important;
        --sfe-floating-text:var(--sfe-ds-text,hsl(222 47% 15%)) !important;
        --sfe-floating-text-strong:var(--sfe-ds-text-strong,hsl(224 55% 11%)) !important;
        --sfe-floating-text-muted:var(--sfe-ds-muted,hsl(215 18% 44%)) !important;
        --sfe-floating-item-hover:var(--sfe-ds-control-hover,hsl(214 28% 86%)) !important;
        --sfe-floating-item-active:rgba(59,130,246,.14) !important;
        --sfe-floating-danger-text:#991b1b !important;
        --sfe-floating-disabled-text:#94a3b8 !important;
        --sfe-floating-shadow:0 22px 60px rgba(15,23,42,.18),0 0 0 1px rgba(15,23,42,.08) !important;
        --sfe-menu-bg-solid:var(--sfe-floating-bg) !important;
        --sfe-menu-bg-solid-2:var(--sfe-floating-bg-raised) !important;
        --sfe-menu-border-solid:var(--sfe-floating-border) !important;
        --sfe-menu-item-hover:var(--sfe-floating-item-hover) !important;
        --sfe-menu-shadow:var(--sfe-floating-shadow) !important;
      }

      /* v4.4.8.10.27 pruned duplicate light-solid route-scoped floating disabled/danger state compatibility; canonical --sfe-ui-floating-disabled-* and --sfe-ui-floating-danger-text own these states. */
      .sfe-choice-sheet-layer[data-sfe-theme-route="light-solid"],
      .sfe-choice-sheet-layer[data-sfe-theme="light"]{
        --sfe-floating-bg:var(--sfe-ds-card,#ffffff) !important;
        --sfe-floating-bg-raised:var(--sfe-ds-panel,#ffffff) !important;
        --sfe-floating-border:var(--sfe-ds-line-slate-18,rgba(15,23,42,.18)) !important;
        --sfe-floating-text:var(--sfe-ds-text,#0f172a) !important;
        --sfe-floating-text-strong:var(--sfe-ds-text-strong,#020617) !important;
        --sfe-floating-text-muted:var(--sfe-ds-muted,#64748b) !important;
        --sfe-floating-item-hover:var(--sfe-ds-control-hover,#e2e8f0) !important;
        --sfe-floating-item-active:rgba(59,130,246,.14) !important;
        --sfe-floating-danger-text:#991b1b !important;
        --sfe-floating-disabled-text:#94a3b8 !important;
        --sfe-floating-shadow:0 22px 60px rgba(15,23,42,.18),0 0 0 1px rgba(15,23,42,.08) !important;
        color:var(--sfe-floating-text) !important;
      }

      .sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-sheet,
      .sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-sheet::before,
      .sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-list{
        background:var(--sfe-floating-bg) !important;
        background-color:var(--sfe-floating-bg) !important;
        color:var(--sfe-floating-text) !important;
        border-color:var(--sfe-floating-border) !important;
        box-shadow:var(--sfe-floating-shadow) !important;
      }
      .sfe-choice-sheet-layer[data-sfe-theme-route="light-solid"] .sfe-choice-title,
      .sfe-choice-sheet-layer[data-sfe-theme-route="light-solid"] .sfe-choice-option,
      .sfe-choice-sheet-layer[data-sfe-theme-route="light-solid"] .sfe-choice-option span,
      .sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-title,
      .sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-option,
      .sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-option span{
        color:var(--sfe-floating-text) !important;
        -webkit-text-fill-color:var(--sfe-floating-text) !important;
      }

      #sfe-root[data-theme-route="light-solid"]{
        --sfe-readonly-bg:rgba(226,232,240,.72) !important;
        --sfe-readonly-bg-strong:rgba(203,213,225,.72) !important;
        --sfe-readonly-border:rgba(15,23,42,.18) !important;
        --sfe-readonly-text:var(--sfe-ds-text,hsl(222 47% 15%)) !important;
        --sfe-readonly-text-strong:var(--sfe-ds-text-strong,hsl(224 55% 11%)) !important;
        --sfe-readonly-muted:var(--sfe-ds-muted,hsl(215 18% 44%)) !important;
      }
      /* v4.4.8.10.21 pruned duplicate light-solid route ownership for
         .sfe-detail-kv-item / .sfe-health-section / .sfe-health-section-body.
         Canonical --sfe-ui-info-* tokens own those info surfaces.
         Confirm and sync/editor-like readonly surfaces remain route-compatible. */
      /* v4.4.8.10.33 sync preview/list visual ownership moved to canonical --sfe-ui-readonly-* tokens. */
      #sfe-root[data-theme-route="light-solid"] .sfe-confirm-detail,
      #sfe-root[data-theme-route="light-solid"] .sfe-confirm-phrase{
        background:var(--sfe-readonly-bg) !important;
        background-color:var(--sfe-readonly-bg) !important;
        background-image:none !important;
        border-color:transparent !important;
        color:var(--sfe-readonly-text) !important;
        opacity:1 !important;
        filter:none !important;
        -webkit-filter:none !important;
        mix-blend-mode:normal !important;
      }

      #sfe-root[data-theme-route="light-solid"] .sfe-confirm-detail{
        color:var(--sfe-readonly-muted) !important;
        -webkit-text-fill-color:var(--sfe-readonly-muted) !important;
        opacity:1 !important;
      }

      #sfe-root[data-theme-route="light-solid"] .sfe-permission-title,
      #sfe-root[data-theme-route="light-solid"] .sfe-confirm-phrase strong{
        color:var(--sfe-readonly-text-strong) !important;
        -webkit-text-fill-color:var(--sfe-readonly-text-strong) !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-input[readonly],
      #sfe-root[data-theme-route="light-solid"] .sfe-textarea[readonly],
      #sfe-root[data-theme-route="light-solid"] input[readonly],
      #sfe-root[data-theme-route="light-solid"] textarea[readonly],
      #sfe-root[data-theme-route="light-solid"] .sfe-input:disabled,
      #sfe-root[data-theme-route="light-solid"] .sfe-select:disabled,
      #sfe-root[data-theme-route="light-solid"] .sfe-textarea:disabled,
      #sfe-root[data-theme-route="light-solid"] input:disabled,
      #sfe-root[data-theme-route="light-solid"] select:disabled,
      #sfe-root[data-theme-route="light-solid"] textarea:disabled{
        background:var(--sfe-readonly-bg) !important;
        background-color:var(--sfe-readonly-bg) !important;
        background-image:none !important;
        border-color:transparent !important;
        color:var(--sfe-readonly-text) !important;
        -webkit-text-fill-color:var(--sfe-readonly-text) !important;
        opacity:1 !important;
        filter:none !important;
        -webkit-filter:none !important;
        cursor:not-allowed !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-select-shell:has(select:disabled){
        background:var(--sfe-readonly-bg) !important;
        background-color:var(--sfe-readonly-bg) !important;
        border-color:transparent !important;
        opacity:1 !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-permission-state{
        background:var(--sfe-readonly-bg-strong) !important;
        background-color:var(--sfe-readonly-bg-strong) !important;
        border-color:transparent !important;
        color:var(--sfe-readonly-text) !important;
        -webkit-text-fill-color:var(--sfe-readonly-text) !important;
        opacity:1 !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-permission-state.is-on{
        background:var(--sfe-tone-permission-on-bg,rgba(34,197,94,.14)) !important;
        border-color:transparent !important;
        color:var(--sfe-tone-success-text,#166534) !important;
        -webkit-text-fill-color:var(--sfe-tone-success-text,#166534) !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-permission-state.is-off{
        background:var(--sfe-tone-permission-off-bg,rgba(239,68,68,.13)) !important;
        border-color:transparent !important;
        color:#991b1b !important;
        -webkit-text-fill-color:#991b1b !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-permission-state.is-warn{
        background:var(--sfe-tone-permission-warn-bg,rgba(245,158,11,.17)) !important;
        border-color:transparent !important;
        color:#92400e !important;
        -webkit-text-fill-color:#92400e !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-confirm-card{
        background:var(--sfe-ds-card,hsl(0 0% 98%)) !important;
        background-color:var(--sfe-ds-card,hsl(0 0% 98%)) !important;
        border-color:transparent !important;
        color:var(--sfe-ds-text,hsl(222 47% 15%)) !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-confirm-card.is-warning{
        background:var(--sfe-tone-confirm-warning-bg,rgba(245,158,11,.08)) !important;
        border-color:transparent !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-confirm-card.is-danger{
        background:var(--sfe-tone-confirm-danger-bg,rgba(239,68,68,.08)) !important;
        border-color:transparent !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-confirm-card.is-danger .sfe-confirm-phrase strong,
      #sfe-root[data-theme-route="light-solid"] .sfe-confirm-card.is-danger .sfe-confirm-detail::before{
        color:#b91c1c !important;
        -webkit-text-fill-color:#b91c1c !important;
      }
      /* v4.4.8.10.33 pruned duplicate light-solid route ownership for display-only .sfe-pre / pre.sfe-code / .sfe-code.
         Canonical --sfe-ui-code-* tokens own these display-only code surfaces. */

      #sfe-root[data-theme-route="light-solid"]{
        --sfe-nested-bg:rgba(248,250,252,.96) !important;
        --sfe-nested-bg-soft:rgba(241,245,249,.86) !important;
        --sfe-nested-border:rgba(15,23,42,.14) !important;
        --sfe-nested-text:var(--sfe-ds-text,hsl(222 47% 15%)) !important;
        --sfe-nested-text-strong:var(--sfe-ds-text-strong,hsl(224 55% 11%)) !important;
        --sfe-nested-muted:var(--sfe-ds-muted,hsl(215 18% 44%)) !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-discovery-empty,
      #sfe-root[data-theme-route="light-solid"] .sfe-discovery-section,
      #sfe-root[data-theme-route="light-solid"] .sfe-card-meta,
      #sfe-root[data-theme-route="light-solid"] .sfe-manage-summary{
        background:var(--sfe-nested-bg-soft) !important;
        background-color:var(--sfe-nested-bg-soft) !important;
        background-image:none !important;
        border-color:transparent !important;
        color:var(--sfe-nested-text) !important;
        -webkit-text-fill-color:var(--sfe-nested-text) !important;
        opacity:1 !important;
        filter:none !important;
        -webkit-filter:none !important;
        mix-blend-mode:normal !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-discovery-empty{
        border-style:dashed !important;
        color:var(--sfe-nested-muted) !important;
        -webkit-text-fill-color:var(--sfe-nested-muted) !important;
      }
      /* v4.4.8.10.21 pruned duplicate light-solid route text compatibility for
         metadata/helper/description classes covered by --sfe-ui-info-* tokens.
         Issue text remains route-compatible. */
      #sfe-root[data-theme-route="light-solid"] :where(.sfe-issue-msg,.sfe-issue-path){
        color:var(--sfe-nested-muted) !important;
        -webkit-text-fill-color:var(--sfe-nested-muted) !important;
        opacity:1 !important;
      }

      #sfe-root[data-theme-route="light-solid"] :where(.sfe-discovery-section-title){
        color:var(--sfe-nested-text-strong) !important;
        -webkit-text-fill-color:var(--sfe-nested-text-strong) !important;
      }

      .sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-sheet-head{
        background:var(--sfe-floating-bg-raised,var(--sfe-ds-panel,#ffffff)) !important;
        background-color:var(--sfe-floating-bg-raised,var(--sfe-ds-panel,#ffffff)) !important;
        background-image:none !important;
        color:var(--sfe-floating-text-strong,var(--sfe-ds-text-strong,#020617)) !important;
        -webkit-text-fill-color:var(--sfe-floating-text-strong,var(--sfe-ds-text-strong,#020617)) !important;
        border-bottom-color:var(--sfe-floating-border,var(--sfe-ds-line-slate-18,rgba(15,23,42,.18))) !important;
      }

      .sfe-choice-sheet-layer[data-sfe-theme="light"] .sfe-choice-sheet-close{
        background:var(--sfe-floating-item-hover,var(--sfe-ds-control-hover,#e2e8f0)) !important;
        background-color:var(--sfe-floating-item-hover,var(--sfe-ds-control-hover,#e2e8f0)) !important;
        color:var(--sfe-floating-text-strong,var(--sfe-ds-text-strong,#020617)) !important;
        -webkit-text-fill-color:var(--sfe-floating-text-strong,var(--sfe-ds-text-strong,#020617)) !important;
        border-color:transparent !important;
      }
      #sfe-root[data-theme-route="light-solid"] .sfe-toast,
      body:has(#sfe-root[data-theme-route="light-solid"]) #sfe-toast{
        background:var(--sfe-floating-bg,var(--sfe-ds-card,hsl(0 0% 98%))) !important;
        background-color:var(--sfe-floating-bg,var(--sfe-ds-card,hsl(0 0% 98%))) !important;
        color:var(--sfe-floating-text,var(--sfe-ds-text,hsl(222 47% 15%))) !important;
        -webkit-text-fill-color:var(--sfe-floating-text,var(--sfe-ds-text,hsl(222 47% 15%))) !important;
        border-color:transparent !important;
        box-shadow:var(--sfe-floating-shadow,0 22px 64px rgba(15,23,42,.16)) !important;
      }

      #sfe-root[data-theme]{
        --sfe-ui-radius-card:24px;
        --sfe-ui-radius-control:16px;
        --sfe-ui-radius-choice:16px;
        --sfe-ui-blur-card:0px;
        --sfe-ui-blur-control:0px;
        --sfe-ui-surface-bg:var(--sfe-ds-card,hsl(220 42% 14%));
        --sfe-ui-surface-hover:var(--sfe-ds-card-hover,#111827);
        --sfe-ui-surface-border:var(--sfe-ds-line-slate-22,rgba(226,232,240,0.37));
        --sfe-ui-notice-bg:rgba(2,6,23,.24);
        --sfe-ui-notice-border:transparent;
        --sfe-ui-subsurface-bg:rgba(15,23,42,.46);
        --sfe-ui-subsurface-border:transparent;
        --sfe-ui-info-bg:var(--sfe-ui-subsurface-bg);
        --sfe-ui-info-bg-strong:var(--sfe-ui-notice-bg);
        --sfe-ui-info-border:var(--sfe-ui-subsurface-border);
        --sfe-ui-info-text:var(--sfe-content-primary,var(--sfe-ds-text,hsl(214 32% 90%)));
        --sfe-ui-info-text-strong:var(--sfe-content-strong,var(--sfe-ds-text-strong,hsl(210 40% 95%)));
        --sfe-ui-info-muted:var(--sfe-content-muted,var(--sfe-ds-muted,hsl(214 28% 77%)));
        --sfe-ui-info-code-bg:rgba(2,6,23,.30);
        --sfe-ui-readonly-bg:var(--sfe-ui-info-bg);
        --sfe-ui-readonly-bg-strong:var(--sfe-ui-info-bg-strong);
        --sfe-ui-readonly-border:var(--sfe-ui-info-border);
        --sfe-ui-readonly-text:var(--sfe-ui-info-text);
        --sfe-ui-readonly-muted:var(--sfe-ui-info-muted);
        --sfe-ui-code-bg:var(--sfe-ui-info-code-bg);
        --sfe-ui-code-border:var(--sfe-ui-info-border);
        --sfe-ui-code-text:var(--sfe-ui-info-text);
        --sfe-ui-code-muted:var(--sfe-ui-info-muted);
        --sfe-ui-control-bg:var(--sfe-ds-control,hsl(217 34% 24%));
        --sfe-ui-control-border:transparent;
        --sfe-ui-search-bg:var(--sfe-ui-control-bg);
        --sfe-ui-search-border:var(--sfe-ui-control-border);
        --sfe-ui-search-divider:var(--sfe-ui-divider-border,rgba(226,232,240,0.24));
        --sfe-ui-search-text:var(--sfe-content-primary,var(--sfe-ds-text,hsl(214 32% 90%)));
        --sfe-ui-search-placeholder:var(--sfe-content-muted,var(--sfe-ds-muted,hsl(214 28% 77%)));
        --sfe-ui-search-icon:var(--sfe-content-strong,var(--sfe-ds-text-strong,hsl(210 40% 95%)));
        --sfe-ui-search-segment-hover:rgba(59,130,246,.10);
        --sfe-ui-search-rest-ring:0 0 0 2px rgba(59,130,246,.14);
        --sfe-ui-search-focus-ring:0 0 0 2px rgba(59,130,246,.14), var(--sfe-ui-shadow-card);
        --sfe-ui-search-filter-bg:var(--sfe-ui-surface-bg);
        --sfe-ui-search-filter-border:var(--sfe-ui-surface-border);
        --sfe-ui-search-filter-shadow:var(--sfe-ui-shadow-card);
        --sfe-ui-choice-bg:transparent;
        --sfe-ui-choice-hover:rgba(148,163,184,.12);
        --sfe-ui-choice-selected:rgba(59,130,246,.18);
        --sfe-ui-choice-border:rgba(148,163,184,.18);
        --sfe-ui-divider-border:var(--sfe-ds-line-slate-12,rgba(226,232,240,0.24));
        --sfe-ui-shadow-card:0 14px 42px rgba(2,6,23,.18);
        --sfe-ui-floating-bg:rgba(15,23,42,.96);
        --sfe-ui-floating-surface:rgba(15,23,42,.96);
        --sfe-ui-floating-border:rgba(148,163,184,.22);
        --sfe-ui-floating-shadow:0 22px 64px rgba(2,6,23,.22);
      }
      #sfe-root[data-theme="light"]{
        --sfe-ui-surface-bg:rgba(255,255,255,.96);
        --sfe-ui-surface-hover:rgba(248,250,252,.98);
        --sfe-ui-surface-border:rgba(15,23,42,.13);
        --sfe-ui-notice-bg:hsl(214 30% 96%);
        --sfe-ui-notice-border:transparent;
        --sfe-ui-subsurface-bg:hsl(214 32% 94%);
        --sfe-ui-subsurface-border:transparent;
        --sfe-ui-info-bg:rgba(248,250,252,.72);
        --sfe-ui-info-bg-strong:rgba(226,232,240,.72);
        --sfe-ui-info-border:rgba(15,23,42,.12);
        --sfe-ui-info-code-bg:hsl(214 32% 92%);
        --sfe-ui-readonly-bg:var(--sfe-ui-info-bg);
        --sfe-ui-readonly-bg-strong:var(--sfe-ui-info-bg-strong);
        --sfe-ui-readonly-border:var(--sfe-ui-info-border);
        --sfe-ui-readonly-text:var(--sfe-ui-info-text);
        --sfe-ui-readonly-muted:var(--sfe-ui-info-muted);
        --sfe-ui-code-bg:var(--sfe-ui-info-code-bg);
        --sfe-ui-code-border:var(--sfe-ui-info-border);
        --sfe-ui-code-text:var(--sfe-ui-info-text);
        --sfe-ui-code-muted:var(--sfe-ui-info-muted);
        --sfe-ui-control-bg:hsl(214 32% 94%);
        --sfe-ui-control-border:transparent;
        --sfe-ui-search-bg:var(--sfe-ui-control-bg);
        --sfe-ui-search-border:var(--sfe-ui-control-border);
        --sfe-ui-search-divider:rgba(15,23,42,.10);
        --sfe-ui-search-text:var(--sfe-content-primary,var(--sfe-ds-text,hsl(222 47% 15%)));
        --sfe-ui-search-placeholder:var(--sfe-content-muted,var(--sfe-ds-muted,hsl(215 18% 44%)));
        --sfe-ui-search-icon:var(--sfe-content-strong,var(--sfe-ds-text-strong,hsl(224 55% 11%)));
        --sfe-ui-search-segment-hover:rgba(191,219,254,.34);
        --sfe-ui-search-rest-ring:0 0 0 2px rgba(37,99,235,.14);
        --sfe-ui-search-focus-ring:0 0 0 2px rgba(37,99,235,.14), var(--sfe-ui-shadow-card);
        --sfe-ui-search-filter-bg:var(--sfe-ui-surface-bg);
        --sfe-ui-search-filter-border:var(--sfe-ui-surface-border);
        --sfe-ui-search-filter-shadow:var(--sfe-ui-shadow-card);
        --sfe-ui-choice-hover:rgba(226,232,240,.62);
        --sfe-ui-choice-selected:rgba(191,219,254,.50);
        --sfe-ui-choice-border:rgba(15,23,42,.10);
        --sfe-ui-divider-border:rgba(15,23,42,.10);
        --sfe-ui-shadow-card:0 16px 46px rgba(15,23,42,.10);
        --sfe-ui-floating-bg:rgba(255,255,255,.92);
        --sfe-ui-floating-surface:rgba(248,250,252,.96);
        --sfe-ui-floating-border:rgba(15,23,42,.14);
        --sfe-ui-floating-shadow:0 22px 64px rgba(15,23,42,.16);
      }

      /* Surface Contract: only large/card-like surfaces paint the main surface. */
      #sfe-root[data-theme] :is(.sfe-card,.sfe-card-list,.sfe-card-summary,.sfe-card-result,.sfe-card-module,.sfe-card-action,.sfe-card-risk,.sfe-menu-card,.sfe-list-card,.sfe-site,.sfe-result-card,.sfe-detail-card,.sfe-form-card,.sfe-modal-card,.sfe-health-filter-card,.sfe-discovery-filter-panel,.sfe-discovery-result,.sfe-issue){
        border-radius:var(--sfe-ui-radius-card) !important;
        background-clip:padding-box !important;
        backdrop-filter:blur(var(--sfe-ui-blur-card)) saturate(1.12) !important;
        -webkit-backdrop-filter:blur(var(--sfe-ui-blur-card)) saturate(1.12) !important;
      }

      /* Clip Contract: rounded surfaces clip their own header/body/inner fills.
         Floating menus and sheets use portal/floating contracts instead of escaping from these surfaces. */
      #sfe-root[data-theme] :is(.sfe-panel,.sfe-modal-card,.sfe-card,.sfe-card-list,.sfe-card-summary,.sfe-card-result,.sfe-card-module,.sfe-card-action,.sfe-card-risk,.sfe-menu-card,.sfe-list-card,.sfe-site,.sfe-result-card,.sfe-detail-card,.sfe-form-card,.sfe-health-filter-card,.sfe-health-section,.sfe-discovery-filter-panel,.sfe-discovery-result,.sfe-issue,.sfe-risk-card,.sfe-confirm-card){
        overflow:hidden !important;
        isolation:isolate !important;
      }
      #sfe-root[data-theme] :is(.sfe-card:hover,.sfe-site:hover,.sfe-list-card:hover,.sfe-menu-card:hover,.sfe-card-list:hover,.sfe-card-module:hover){
        background:var(--sfe-ui-surface-hover) !important;
        border-color:var(--sfe-ui-surface-border) !important;
      }

      /* Layout Contract: layout containers never paint surfaces. Surface classes win even when paired with detail/layout aliases. */
      #sfe-root[data-theme] :is(.sfe-form-section,.sfe-detail-section,.sfe-detail-summary,.sfe-detail-result,.sfe-detail-action,.sfe-field,.sfe-field-grid,.sfe-choice-group,.sfe-plan-inline-list,.sfe-plan-inline-row,.sfe-settings-section-body):not(:is(.sfe-card,.sfe-card-list,.sfe-card-summary,.sfe-card-result,.sfe-card-module,.sfe-card-action,.sfe-card-risk,.sfe-menu-card,.sfe-list-card,.sfe-site,.sfe-result-card,.sfe-detail-card,.sfe-form-card,.sfe-modal-card,.sfe-health-filter-card,.sfe-discovery-filter-panel,.sfe-discovery-result,.sfe-issue)){
        background:transparent !important;
        background-image:none !important;
        border-color:transparent !important;
        box-shadow:none !important;
        outline:none !important;
        overflow:visible !important;
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
      }

      /* Notice / Sub-surface Contract: risk notes and permission rows are content surfaces, not layout containers. */
      #sfe-root[data-theme] .sfe-risk-note{
        background:var(--sfe-ui-notice-bg) !important;
        border-color:transparent !important;
        border-radius:14px !important;
        box-shadow:none !important;
        background-clip:padding-box !important;
        overflow:visible !important;
        backdrop-filter:blur(var(--sfe-ui-blur-control)) saturate(1.04) !important;
        -webkit-backdrop-filter:blur(var(--sfe-ui-blur-control)) saturate(1.04) !important;
      }
      #sfe-root[data-theme] .sfe-permission-row{
        background:var(--sfe-ui-subsurface-bg) !important;
        border-color:transparent !important;
        border-radius:14px !important;
        box-shadow:none !important;
        background-clip:padding-box !important;
        overflow:visible !important;
        backdrop-filter:blur(var(--sfe-ui-blur-control)) saturate(1.04) !important;
        -webkit-backdrop-filter:blur(var(--sfe-ui-blur-control)) saturate(1.04) !important;
      }

      #sfe-root[data-theme] :is(.sfe-detail-kv-item,.sfe-health-section,.sfe-health-section-body,.sfe-sync-field-list,.sfe-diff-summary,.sfe-site-last-result-block){
        background:var(--sfe-ui-info-bg) !important;
        background-color:var(--sfe-ui-info-bg) !important;
        border-color:transparent !important;
        color:var(--sfe-ui-info-text) !important;
        background-clip:padding-box !important;
        box-shadow:none !important;
        backdrop-filter:blur(var(--sfe-ui-blur-control)) saturate(1.04) !important;
        -webkit-backdrop-filter:blur(var(--sfe-ui-blur-control)) saturate(1.04) !important;
      }
      #sfe-root[data-theme] :is(.sfe-pre,pre.sfe-code){
        background:var(--sfe-ui-info-code-bg) !important;
        background-color:var(--sfe-ui-info-code-bg) !important;
        border-color:transparent !important;
        color:var(--sfe-ui-info-text) !important;
        background-clip:padding-box !important;
      }
      #sfe-root[data-theme] :is(.sfe-card-desc,.sfe-list-desc,.sfe-detail-subtitle,.sfe-choice-help,.sfe-help,.sfe-site-last-result-time,.sfe-detail-kv-label,.sfe-permission-desc,.sfe-health-section>summary::after){
        color:var(--sfe-ui-info-muted) !important;
        -webkit-text-fill-color:var(--sfe-ui-info-muted) !important;
      }
      #sfe-root[data-theme] :is(.sfe-detail-kv-value,.sfe-health-section>summary,.sfe-diff-summary strong,.sfe-site-last-result-prefix){
        color:var(--sfe-ui-info-text-strong) !important;
        -webkit-text-fill-color:var(--sfe-ui-info-text-strong) !important;
      }
      #sfe-root[data-theme] :is(.sfe-card-meta,.sfe-manage-meta,.sfe-list-subtitle){
        color:var(--sfe-ui-info-muted) !important;
      }

      #sfe-root[data-theme] :is(.sfe-pre,pre.sfe-code,.sfe-code):not(:is(.sfe-log-entry,.sfe-raw-block,.sfe-json-editor,.sfe-textarea,textarea,input)){
        background:var(--sfe-ui-code-bg) !important;
        background-color:var(--sfe-ui-code-bg) !important;
        border-color:transparent !important;
        color:var(--sfe-ui-code-text) !important;
        -webkit-text-fill-color:var(--sfe-ui-code-text) !important;
        background-clip:padding-box !important;
      }
      #sfe-root[data-theme] :is(.sfe-sync-field-list){
        background:var(--sfe-ui-readonly-bg) !important;
        background-color:var(--sfe-ui-readonly-bg) !important;
        border-color:transparent !important;
        color:var(--sfe-ui-readonly-text) !important;
        -webkit-text-fill-color:var(--sfe-ui-readonly-text) !important;
        background-clip:padding-box !important;
      }
      #sfe-root[data-theme] :is(.sfe-sync-field-list .sfe-muted){
        color:var(--sfe-ui-readonly-muted) !important;
        -webkit-text-fill-color:var(--sfe-ui-readonly-muted) !important;
      }

      /* v4.4.8.10.21 low-risk-info-surface-narrow-prune:
         The legacy light-solid route stack no longer owns selected non-console
         info surfaces/text already covered above by --sfe-ui-info-* tokens.
         Console/high-specificity text, form/select/textarea, search/discovery,
         modal/detail structure, glass large surfaces, semantic tags, and root/panel
         surfaces remain frozen for later dedicated audits. */

      /* Control Contract: real controls own control surfaces. */
      #sfe-root[data-theme] :is(.sfe-input,.sfe-select-shell,.sfe-textarea){
        background:var(--sfe-ui-control-bg) !important;
        background-color:var(--sfe-ui-control-bg) !important;
        border-color:transparent !important;
        border-radius:var(--sfe-ui-radius-control) !important;
        box-shadow:inset 0 1px 0 rgba(255,255,255,.08) !important;
        background-clip:padding-box !important;
        overflow:hidden !important;
        backdrop-filter:blur(var(--sfe-ui-blur-control)) saturate(1.08) !important;
        -webkit-backdrop-filter:blur(var(--sfe-ui-blur-control)) saturate(1.08) !important;
      }
      #sfe-root[data-theme] .sfe-select-shell > select.sfe-select{
        background:transparent !important;
        background-color:transparent !important;
        border:0 !important;
        border-radius:0 !important;
        box-shadow:none !important;
      }

      /* Choice Contract: groups are transparent; choice rows own only option state. */
      #sfe-root[data-theme] .sfe-choice-line{
        background:var(--sfe-ui-choice-bg) !important;
        border-color:transparent !important;
        border-radius:var(--sfe-ui-radius-choice) !important;
        box-shadow:none !important;
        background-clip:padding-box !important;
        overflow:visible !important;
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
      }
      #sfe-root[data-theme] .sfe-choice-line:hover,
      #sfe-root[data-theme] .sfe-choice-line:focus-within{
        background:var(--sfe-ui-choice-hover) !important;
        border-color:var(--sfe-ui-control-border) !important;
      }
      #sfe-root[data-theme] .sfe-choice-line:has(input:checked){
        background:var(--sfe-ui-choice-selected) !important;
        border-color:transparent !important;
      }

      #sfe-root[data-theme] .sfe-discovery-combo{
        display:grid !important;
        grid-template-columns:44px minmax(0,1fr) 44px !important;
        align-items:stretch !important;
        background:var(--sfe-ui-search-bg) !important;
        background-color:var(--sfe-ui-search-bg) !important;
        border-color:transparent !important;
        border-radius:999px !important;
        overflow:hidden !important;
        box-shadow:var(--sfe-ui-search-rest-ring,0 0 0 2px rgba(59,130,246,.14)),var(--sfe-ui-search-filter-shadow,var(--sfe-ui-shadow-card)) !important;
        backdrop-filter:blur(var(--sfe-ui-blur-control)) saturate(1.08) !important;
        -webkit-backdrop-filter:blur(var(--sfe-ui-blur-control)) saturate(1.08) !important;
      }
      #sfe-root[data-theme] .sfe-discovery-combo:focus-within{
        border-color:var(--sfe-ui-search-border) !important;
        box-shadow:var(--sfe-ui-search-focus-ring) !important;
      }
      #sfe-root[data-theme] .sfe-discovery-combo :is(.sfe-select-shell,.sfe-select,.sfe-discovery-combo-input,.sfe-discovery-search-icon){
        background:transparent !important;
        background-color:transparent !important;
        border-top:0 !important;
        border-bottom:0 !important;
        border-radius:0 !important;
        box-shadow:none !important;
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
      }
      #sfe-root[data-theme] .sfe-discovery-combo .sfe-select-shell{
        border:0 !important;
        overflow:visible !important;
      }
      #sfe-root[data-theme] .sfe-discovery-combo .sfe-select-shell::after{
        border-color:var(--sfe-ui-search-icon) !important;
      }
      #sfe-root[data-theme] .sfe-discovery-combo-input{
        border-left:1px solid var(--sfe-ui-search-divider) !important;
        color:var(--sfe-ui-search-text) !important;
        -webkit-text-fill-color:var(--sfe-ui-search-text) !important;
      }
      #sfe-root[data-theme] .sfe-discovery-combo-input::placeholder{
        color:var(--sfe-ui-search-placeholder) !important;
        -webkit-text-fill-color:var(--sfe-ui-search-placeholder) !important;
        opacity:1 !important;
      }
      #sfe-root[data-theme] .sfe-discovery-search-icon{
        border-left:1px solid var(--sfe-ui-search-divider) !important;
        color:var(--sfe-ui-search-icon) !important;
        -webkit-text-fill-color:var(--sfe-ui-search-icon) !important;
      }
      #sfe-root[data-theme] .sfe-discovery-search-icon:hover,
      #sfe-root[data-theme] .sfe-discovery-search-icon:focus,
      #sfe-root[data-theme] .sfe-discovery-search-icon:focus-visible,
      #sfe-root[data-theme] .sfe-discovery-search-icon:active,
      #sfe-root[data-theme] .sfe-discovery-search-icon.sfe-press-clean{
        background:var(--sfe-ui-search-segment-hover) !important;
        box-shadow:none !important;
      }
      #sfe-root[data-theme] .sfe-discovery-filter-panel{
        background:var(--sfe-ui-search-filter-bg) !important;
        background-color:var(--sfe-ui-search-filter-bg) !important;
        border-color:transparent !important;
        box-shadow:var(--sfe-ui-search-filter-shadow) !important;
        overflow:hidden !important;
        background-clip:padding-box !important;
      }

      /* v4.4.8.11.9 Search / Discovery Light-solid Route Narrow Prune:
         Light-solid direct segmented-control visual duplicates are removed from legacy
         route ownership. Canonical --sfe-ui-search-* tokens now own combo surface,
         internal transparent segments, input/button dividers, text/icon color, and arrow color.
         Filter panel, result/empty states, glass routes, and embedded select geometry remain protected. */

      /* Floating Contract: layers are backdrops/positioning; menu and sheet bodies are surfaces. */
      .sfe-choice-sheet-layer[data-sfe-theme]{
        background:rgba(2,6,23,.18) !important;
        border-color:transparent !important;
        box-shadow:none !important;
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
      }
      .sfe-choice-sheet-layer.is-popover[data-sfe-theme]{
        background:transparent !important;
        backdrop-filter:none !important;
        -webkit-backdrop-filter:none !important;
      }
      #sfe-root[data-theme] :is(.sfe-run-menu,.sfe-action-menu,.sfe-context-menu,.sfe-popover,.sfe-popover-menu,.sfe-dropdown-menu,.sfe-copy-menu,.sfe-menu-popover,.sfe-detail-menu,.sfe-more-menu,.sfe-floating-menu,[data-sfe-floating="menu"],[data-sfe-floating="popover"],[role="menu"]),
      .sfe-run-menu-portal[data-sfe-theme],
      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-sheet{
        background:var(--sfe-ui-floating-surface) !important;
        border-color:transparent !important;
        box-shadow:var(--sfe-ui-floating-shadow) !important;
        backdrop-filter:blur(14px) saturate(1.10) !important;
        -webkit-backdrop-filter:blur(14px) saturate(1.10) !important;
      }

      #sfe-root[data-theme]{
        
        
        
        
        
        
        
        
        
        
        --sfe-ui-floating-item-hover:var(--sfe-ui-choice-hover);
        --sfe-ui-floating-item-active:var(--sfe-ui-choice-selected);
        --sfe-ui-floating-item-border:var(--sfe-ui-choice-border);
        --sfe-ui-floating-text:var(--sfe-content-primary,var(--sfe-ds-text));
        --sfe-ui-floating-text-strong:var(--sfe-content-strong,var(--sfe-ds-text-strong));
        --sfe-ui-floating-text-muted:var(--sfe-content-muted,var(--sfe-ds-muted));
        --sfe-ui-floating-danger-text:var(--sfe-floating-danger-text,var(--sfe-tone-failed-text,#f87171));
        --sfe-ui-floating-disabled-text:var(--sfe-floating-disabled-text,var(--sfe-content-muted,var(--sfe-ds-muted)));
        --sfe-ui-floating-disabled-opacity:.72;
        
        
        
        
        
        
        --sfe-border:var(--sfe-ui-surface-border);
        --sfe-border-soft:var(--sfe-ui-divider-border);
        --sfe-floating-bg:var(--sfe-ui-floating-bg);
        --sfe-floating-bg-raised:var(--sfe-ui-floating-surface);
        --sfe-floating-border:var(--sfe-ui-floating-border);
        --sfe-floating-shadow:var(--sfe-ui-floating-shadow);
        --sfe-floating-item-hover:var(--sfe-ui-floating-item-hover);
        --sfe-floating-item-active:var(--sfe-ui-floating-item-active);
        --sfe-floating-text:var(--sfe-ui-floating-text);
        --sfe-floating-text-strong:var(--sfe-ui-floating-text-strong);
        --sfe-floating-text-muted:var(--sfe-ui-floating-text-muted);
      }
      #sfe-root[data-theme]{
        --sfe-ui-blur-card:0px;
        --sfe-ui-blur-control:0px;
      }
      #sfe-root[data-theme] :is(.sfe-run-menu-item,.sfe-action-menu-item,.sfe-popover-menu-item,.sfe-dropdown-menu-item,.sfe-context-menu-item,.sfe-copy-menu-item,[role="menuitem"],[data-sfe-floating="menu"] button,[data-sfe-floating="menu"] [data-action],[data-sfe-floating] [role="menuitem"]),
      .sfe-run-menu-portal[data-sfe-theme] :is(.sfe-run-menu-item,.sfe-action-menu-item,.sfe-popover-menu-item,.sfe-dropdown-menu-item,.sfe-context-menu-item,.sfe-copy-menu-item,[role="menuitem"],button),
      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-option{
        color:var(--sfe-ui-floating-text) !important;
        background:transparent !important;
        border-color:transparent !important;
      }
      #sfe-root[data-theme] :is(.sfe-run-menu-item:hover,.sfe-run-menu-item:active,.sfe-run-menu-item.sfe-press-clean,.sfe-action-menu-item:hover,.sfe-action-menu-item:active,.sfe-popover-menu-item:hover,.sfe-popover-menu-item:active,.sfe-dropdown-menu-item:hover,.sfe-dropdown-menu-item:active,.sfe-context-menu-item:hover,.sfe-context-menu-item:active,.sfe-copy-menu-item:hover,.sfe-copy-menu-item:active,[role="menuitem"]:hover,[role="menuitem"]:active,[data-sfe-floating="menu"] button:hover,[data-sfe-floating="menu"] button:active,[data-sfe-floating="menu"] [data-action]:hover,[data-sfe-floating="menu"] [data-action]:active,[data-sfe-floating] [role="menuitem"]:hover,[data-sfe-floating] [role="menuitem"]:active),
      .sfe-run-menu-portal[data-sfe-theme] :is(.sfe-run-menu-item:hover,.sfe-run-menu-item:active,.sfe-run-menu-item.sfe-press-clean,.sfe-action-menu-item:hover,.sfe-action-menu-item:active,.sfe-popover-menu-item:hover,.sfe-popover-menu-item:active,.sfe-dropdown-menu-item:hover,.sfe-dropdown-menu-item:active,.sfe-context-menu-item:hover,.sfe-context-menu-item:active,.sfe-copy-menu-item:hover,.sfe-copy-menu-item:active,[role="menuitem"]:hover,[role="menuitem"]:active,button:hover,button:active),
      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-option:hover,
      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-option:active{
        color:var(--sfe-ui-floating-text-strong) !important;
        background:var(--sfe-ui-floating-item-hover) !important;
        border-color:transparent !important;
      }
      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-option.is-selected,
      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-option[aria-selected="true"]{
        color:var(--sfe-ui-floating-text-strong) !important;
        background:var(--sfe-ui-floating-item-active) !important;
        border-color:transparent !important;
      }
      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-sheet,
      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-sheet::before,
      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-list{
        background:var(--sfe-ui-floating-surface) !important;
        background-color:var(--sfe-ui-floating-surface) !important;
        color:var(--sfe-ui-floating-text) !important;
      }
      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-sheet-head{
        background:var(--sfe-ui-floating-bg) !important;
        border-bottom-color:var(--sfe-ui-floating-border) !important;
        color:var(--sfe-ui-floating-text-strong) !important;
        -webkit-text-fill-color:var(--sfe-ui-floating-text-strong) !important;
      }

      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-sheet-close{
        background:var(--sfe-ui-floating-item-hover) !important;
        background-color:var(--sfe-ui-floating-item-hover) !important;
        color:var(--sfe-ui-floating-text-strong) !important;
        -webkit-text-fill-color:var(--sfe-ui-floating-text-strong) !important;
        border-color:transparent !important;
        box-shadow:none !important;
      }
      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-sheet-close:hover,
      .sfe-choice-sheet-layer[data-sfe-theme] .sfe-choice-sheet-close:active{
        background:var(--sfe-ui-floating-item-active) !important;
        background-color:var(--sfe-ui-floating-item-active) !important;
      }

      #sfe-root .sfe-run-menu-portal[data-sfe-theme]{
        background:var(--sfe-ui-floating-surface) !important;
        background-color:var(--sfe-ui-floating-surface) !important;
        background-image:none !important;
        border-color:transparent !important;
        box-shadow:var(--sfe-ui-floating-shadow) !important;
        color:var(--sfe-ui-floating-text) !important;
        -webkit-text-fill-color:var(--sfe-ui-floating-text) !important;
        backdrop-filter:blur(var(--sfe-ui-blur-control,0px)) saturate(1.10) !important;
        -webkit-backdrop-filter:blur(var(--sfe-ui-blur-control,0px)) saturate(1.10) !important;
      }
      #sfe-root .sfe-run-menu-portal[data-sfe-theme]::before{
        background:var(--sfe-ui-floating-surface) !important;
        background-color:var(--sfe-ui-floating-surface) !important;
        background-image:none !important;
        opacity:1 !important;
      }
      #sfe-root[data-theme] :is(.sfe-run-menu,.sfe-action-menu,.sfe-context-menu,.sfe-popover,.sfe-popover-menu,.sfe-dropdown-menu,.sfe-copy-menu,.sfe-menu-popover,.sfe-detail-menu,.sfe-more-menu,.sfe-floating-menu,[data-sfe-floating="menu"],[data-sfe-floating="popover"],[role="menu"]),
      #sfe-root .sfe-run-menu-portal[data-sfe-theme]{
        --sfe-menu-bg-solid:var(--sfe-ui-floating-surface);
        --sfe-menu-bg-solid-2:var(--sfe-ui-floating-bg);
        --sfe-menu-border-solid:var(--sfe-ui-floating-border);
        --sfe-menu-item-hover:var(--sfe-ui-floating-item-hover);
        --sfe-menu-shadow:var(--sfe-ui-floating-shadow);
      }
      #sfe-root[data-theme] :is(.sfe-run-menu-item[disabled],.sfe-action-menu-item[disabled],.sfe-popover-menu-item[disabled],.sfe-dropdown-menu-item[disabled],.sfe-context-menu-item[disabled],.sfe-copy-menu-item[disabled],.sfe-run-menu-item.is-disabled,.sfe-action-menu-item.is-disabled,.sfe-context-menu-item.is-disabled,[role="menuitem"][disabled],[role="menuitem"].is-disabled,[role="menuitem"][aria-disabled="true"],[data-sfe-floating="menu"] button[disabled],[data-sfe-floating="menu"] [data-action][disabled]),
      #sfe-root .sfe-run-menu-portal[data-sfe-theme] :is(.sfe-run-menu-item[disabled],.sfe-run-menu-item.is-disabled,[role="menuitem"][disabled],[role="menuitem"].is-disabled,[role="menuitem"][aria-disabled="true"],button[disabled],button.is-disabled){
        color:var(--sfe-ui-floating-disabled-text) !important;
        -webkit-text-fill-color:var(--sfe-ui-floating-disabled-text) !important;
        opacity:var(--sfe-ui-floating-disabled-opacity,.72) !important;
        cursor:not-allowed !important;
      }
      /* v4.5.39: 此前这两组还列了 [data-action="delete-*"]。按**行为名**选颜色会越界 ——
         站点详情页的普通 .sfe-btn.danger 也带 data-action="delete-site"，于是被强制成浮层用的
         --sfe-ui-floating-danger-text(→ --sfe-tone-failed-text #991b1b，本为淡红底状态标签所设)，
         在实底红按钮上对比度仅 1.73。改为只认外观类；菜单项已补 .danger 类承担该外观。
         另: delete-selected-sites / delete-history / delete-config 全文无对应元素，一并清除。 */
      #sfe-root[data-theme] :is(.sfe-run-menu-item.danger,.sfe-action-menu-item.danger,.sfe-context-menu-item.danger,.sfe-copy-menu-item.danger,[role="menuitem"].danger),
      #sfe-root .sfe-run-menu-portal[data-sfe-theme] :is(.sfe-run-menu-item.danger,[role="menuitem"].danger,button.danger){
        color:var(--sfe-ui-floating-danger-text) !important;
        -webkit-text-fill-color:var(--sfe-ui-floating-danger-text) !important;
      }

    
      /* v4.4.8.13.3 portal-floating-self-sufficiency:
         body-level choice sheet no longer depends on JS-copied --sfe-ui-floating-* values.
         Concrete values below are resolver-computed from the canonical #sfe-root definitions
         (dark-solid / light-solid), byte-equal to what a successful portal copy would provide.
         JS copyPortalTokens still runs and, when successful, its inline values take precedence. */
      .sfe-choice-sheet-layer[data-sfe-theme]{
        --sfe-ui-floating-bg:rgba(15,23,42,.96);
        --sfe-ui-floating-surface:rgba(15,23,42,.96);
        --sfe-ui-floating-border:rgba(148,163,184,.22);
        --sfe-ui-floating-shadow:0 22px 64px rgba(2,6,23,.22);
        --sfe-ui-floating-item-hover:rgba(148,163,184,.12);
        --sfe-ui-floating-item-active:rgba(59,130,246,.18);
        --sfe-ui-floating-item-border:rgba(148,163,184,.18);
        --sfe-ui-floating-text:hsl(214 32% 90%);
        --sfe-ui-floating-text-strong:hsl(210 40% 95%);
        --sfe-ui-floating-text-muted:hsl(214 28% 77%);
        --sfe-ui-floating-danger-text:#f87171;
        --sfe-ui-floating-disabled-text:hsl(214 28% 77%);
        --sfe-ui-floating-disabled-opacity:.72;
      }
      .sfe-choice-sheet-layer[data-sfe-theme="light"]{
        --sfe-ui-floating-bg:rgba(255,255,255,.92);
        --sfe-ui-floating-surface:rgba(248,250,252,.96);
        --sfe-ui-floating-border:rgba(15,23,42,.14);
        --sfe-ui-floating-shadow:0 22px 64px rgba(15,23,42,.16);
        --sfe-ui-floating-item-hover:rgba(226,232,240,.62);
        --sfe-ui-floating-item-active:rgba(191,219,254,.50);
        --sfe-ui-floating-item-border:rgba(15,23,42,.10);
        --sfe-ui-floating-text:hsl(222 47% 15%);
        --sfe-ui-floating-text-strong:hsl(224 55% 11%);
        --sfe-ui-floating-text-muted:hsl(215 18% 44%);
        --sfe-ui-floating-danger-text:#991b1b;
        --sfe-ui-floating-disabled-text:#94a3b8;
        --sfe-ui-floating-disabled-opacity:.72;
      }

      /* v4.4.8.13.40 结构描边收口:基态卡片一律无边框,层次由亮度差与投影承担。
         hover / 按下 / 运行中 / 风险 / 操作强调等语义与状态描边不受影响。 */
      #sfe-root :where(.sfe-card,.sfe-site,.sfe-list-card,.sfe-card-list,.sfe-card-module,.sfe-card-summary,.sfe-card-result,.sfe-result-card,.sfe-menu-card):not(:hover):not(:active):not(.sfe-press-clean):not(.is-running):not(.sfe-card-risk):not(.sfe-card-action){border-color:transparent !important;}

      /* v4.4.8.13.45 顶栏/弹窗头图标按钮:与所在头部底色拉开一档,保证可点区域可辨。
         头部底色 深色 hsl(222 50% 7%) / 浅色 hsl(0 0% 99%),按钮取相对偏移而非全局控件档。 */
      #sfe-root :where(.sfe-header,.sfe-modal-head) :where(.sfe-icon){background:hsl(220 40% 17%) !important;background-color:hsl(220 40% 17%) !important;}
      /* v4.5.116: 顶栏标题与图标取蓝，仅限 .sfe-header（模态标题栏不含）。
         浅色 hsl(217 91% 45%)：对头部底 5.75、对图标底 4.70，均达 4.5:1。
         暗色 token 取原 --sfe-ds-text-white 值，渲染不变。
         v4.5.117: 类名直写而非置于 :where()，因后者特异度计 0；
         需 (1,2,0) 方能压过 #sfe-root.sfe-console-mode .sfe-title。
         v4.5.118: 曾将着色扩至全库 24 处图标。
         v4.5.119: 观感过重，撤回。蓝仅用于顶栏标题一处点缀；
         所有 .sfe-icon 恢复原色（含 4.5.117 已着色的顶栏三个图标）。 */
      #sfe-root .sfe-header .sfe-title-home{
        color:var(--sfe-accent) !important;
      }
      #sfe-root :where(.sfe-header,.sfe-modal-head) :where(.sfe-icon):active{background:hsl(220 40% 22%) !important;background-color:hsl(220 40% 22%) !important;}
      #sfe-root[data-theme-route="light-solid"] :where(.sfe-header,.sfe-modal-head) :where(.sfe-icon),
      #sfe-root[data-theme="light"] :where(.sfe-header,.sfe-modal-head) :where(.sfe-icon){background:hsl(214 30% 90%) !important;background-color:hsl(214 30% 90%) !important;}
      #sfe-root[data-theme-route="light-solid"] :where(.sfe-header,.sfe-modal-head) :where(.sfe-icon):active,
      #sfe-root[data-theme="light"] :where(.sfe-header,.sfe-modal-head) :where(.sfe-icon):active{background:hsl(214 28% 85%) !important;background-color:hsl(214 28% 85%) !important;}

      /* v4.4.8.13.54 数据管理二级折叠区:容器按一级卡片处理(同底色/圆角/投影),
         展开收起改用几何箭头图标并以旋转表达状态,替代原文字胶囊。 */

      /* v4.4.8.13.57 折叠区内层卡片:降至凹陷档,与外层一级卡片拉开层次。
         特异性 (1,3) 高于 light-solid 的 (1,2) !important 卡片规则。 */
        background:var(--sfe-ui-subsurface-bg) !important;
        background-color:var(--sfe-ui-subsurface-bg) !important;
        background-image:none !important;
        box-shadow:none !important;
        border-radius:16px !important;
      }

      /* v4.5.11 全局换行兜底:超长无空格串(站点 ID、域名、URL、JSON 片段)在中日韩断行规则下
         不会自动换行,导致横向溢出。此前 word-break 是逐类零散添加的,覆盖不全。
         注:用 break-word 而非 anywhere —— anywhere 参与 flex 最小内容尺寸计算,会挤窄标题列。
         统一在面板根上兜底,并对不应换行的元素(胶囊标签、按钮、输入控件)豁免。 */
      #sfe-root{
        overflow-wrap:break-word;
        word-break:break-word;
      }
      #sfe-root :where(.sfe-tag,.sfe-btn,.sfe-icon){white-space:nowrap;}

      /* v4.5.22 人工验证弹窗:三卡并列改为单卡竖向流程,步骤编号引导,主次操作分级 */
      .sfe-verify-step{display:grid;grid-template-columns:24px minmax(0,1fr);gap:10px;align-items:start;margin-top:12px;}
      .sfe-verify-step-index{width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;
        font-size:12px;font-weight:800;background:var(--sfe-ui-subsurface-bg);color:var(--sfe-ds-muted-strong,hsl(214 30% 85%));}
      .sfe-verify-step-body{min-width:0;}
      .sfe-verify-detail{margin-top:14px;padding-top:12px;border-top:1px solid var(--sfe-ui-divider-border);}
      .sfe-verify-detail .sfe-verify-step{margin-top:10px;}
      /* v4.5.25: ⓘ 为辅助信息入口,常态中性不与动作按钮争注意力;展开时才着蓝 */
      #sfe-root .sfe-icon[data-verify-info]{border-radius:50%;}
      #sfe-root .sfe-icon.is-on{background:var(--sfe-tone-action-primary-bg,hsl(217 91% 52%)) !important;color:var(--sfe-tone-action-primary-text,hsl(0 0% 100%)) !important;}
      .sfe-verify-url{margin-top:6px;font-size:12px;line-height:1.5;color:var(--sfe-ds-muted,hsl(214 28% 77%));word-break:break-all;}
      /* v4.5.27 动作色三档统一由 --sfe-tone-action-*(FROZEN 双主题)供给,规则只引用 token。
         层级由色义承担:蓝=确认、琥珀=待办、红=危险;三档同为实底,深浅一致不显轻重失衡。
         按下态改用 filter:brightness,免去为每档再定义一个深色 token。
         v4.5.120: 蓝档由 55% 降至 52%,白字对比 4.29→4.79 达标,
         并与琥珀 4.83、红 4.80 对齐,维持本注释所述的三档等重。 */
      #sfe-root .sfe-btn.primary{background:var(--sfe-tone-action-primary-bg,hsl(217 91% 52%)) !important;color:var(--sfe-tone-action-primary-text,hsl(0 0% 100%)) !important;font-weight:900;}
      #sfe-root .sfe-btn.pending{background:var(--sfe-tone-action-pending-bg,hsl(38 92% 50%)) !important;color:var(--sfe-tone-action-pending-text,hsl(26 84% 22%)) !important;font-weight:900;}
      #sfe-root .sfe-btn.danger{background:var(--sfe-tone-action-danger-bg,hsl(0 63% 26%)) !important;color:var(--sfe-tone-action-danger-text,hsl(0 91% 76%)) !important;font-weight:900;}
      #sfe-root .sfe-btn.primary:hover,#sfe-root .sfe-btn.primary:active,#sfe-root .sfe-btn.primary.sfe-press-clean,
      #sfe-root .sfe-btn.pending:hover,#sfe-root .sfe-btn.pending:active,#sfe-root .sfe-btn.pending.sfe-press-clean,
      #sfe-root .sfe-btn.danger:hover,#sfe-root .sfe-btn.danger:active,#sfe-root .sfe-btn.danger.sfe-press-clean{filter:brightness(.92);}

      /* v4.5.142 数据管理页单窗拨盘。
         条目就是原 .sfe-btn（含 data-action），故底色、双主题与 .danger 档
         全部沿用既有规则，本段不引入任何新色值，只管版面与状态。
         选中态复用 --sfe-tone-action-primary-*，与 .sfe-btn.primary 同一对，
         色义相符（选中待执行＝主操作），不另立第四档动作色。 */
      .sfe-dial{margin-top:10px;}
      .sfe-dial + .sfe-dial{margin-top:8px;}
      /* 定位基准只含视口且高度恒定：面板展开后 top:50% 仍落在视口中线，
         不得改用手算偏移（4.5.110 标准第 1 条）。 */
      /* v4.5.204: 免保护紧凑拨盘 —— 头部那一格。
         形态必须与 .sfe-icon 逐像素一致：条目自带 sfe-icon 类以沿用底色/圆角/字号，
         这里只负责压掉 #sfe-root .sfe-dial-item 那条 (1,1,0) 的 56px / 整行 / 无圆角。
         本组选择器 (1,3,0) 与 (1,2,0)，均高于被压那条，胜负不靠源码顺序。
         滚动常开：免保护，不依赖 is-unlocked。 */
      #sfe-root .sfe-dial.is-compact{margin-top:0;}
      #sfe-root .sfe-dial.is-compact .sfe-dial-row{height:var(--sfe-icon-size);width:var(--sfe-icon-size);}
      #sfe-root .sfe-dial.is-compact .sfe-dial-win{width:var(--sfe-icon-size);border-radius:12px;}
      #sfe-root .sfe-dial.is-compact .sfe-dial-scroll{overflow-y:auto;}
      #sfe-root .sfe-dial.is-compact .sfe-dial-item{width:var(--sfe-icon-size);min-width:var(--sfe-icon-size);height:var(--sfe-icon-size);min-height:var(--sfe-icon-size);padding:0;border-radius:12px;}
      /* 承载临时 select 的壳：只用来给弹层定位，不得占位、不得可见、不得吃事件 */
      #sfe-root .sfe-header-choice-host{position:absolute;inset:0;opacity:0;pointer-events:none;}
      #sfe-root .sfe-header-choice-host .sfe-select{width:100%;height:100%;}
      .sfe-dial-row{position:relative;height:56px;}
      .sfe-dial-win{position:relative;height:100%;border-radius:12px;overflow:hidden;}
      /* v4.5.153: 默认锁住 —— 容器不可滚，纵向拖动自然落到最近的可滚祖先（页面）。
         不用 touch-action：它只能收窄手势不能改指向，写 pan-x 会把页面滚动一起禁掉。
         选中态兼作解锁，语义仍是「再点就执行」；拨动取消选中即回到锁住。 */
      .sfe-dial-scroll{height:100%;overflow-y:hidden;scroll-snap-type:y mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;}
      /* v4.5.155: 三态。is-armed 恒蕴含 is-unlocked，故 overflow 只挂解锁态。
         解锁只加内描边不填实底 —— 填实底会让「解锁」和「选中」长得一样，
         拨到哪项哪项就像已选中（153 之后的实际观感）。
         描边取 currentColor：普通档近黑、危险档深红，自动跟档位走，不新立色值。 */
      .sfe-dial.is-unlocked .sfe-dial-scroll{overflow-y:auto;overscroll-behavior-y:contain;}
      /* v4.5.156: 加 !important 正面压过去。库里为清掉焦点框与点按高光，
         把 button 的 box-shadow 与 outline 都用 !important 清了：
           #sfe-root .sfe-btn:hover/:active/.sfe-press-clean{box-shadow:none !important}
           #sfe-root button/:active/...{outline:none !important}
         两条路都被堵，故只能同带 !important 且特异度更高。
         本条 (1,4,0) 高于上述各条的 (1,2,0) / (1,1,1)，apply 内逐条算过。 */
      /* v4.5.157: 解锁态改为微凸 —— 描边围一圈太吵。
         阴影取 .sfe-card 那套「近距硬边 + 远距柔边」并各加重一档，
         不引入新的阴影形态。挂在 .sfe-dial-row 上而非条目上：
         条目在 .sfe-dial-win{overflow:hidden} 内，外阴影会被裁掉。
         圆角与 .sfe-dial-win 同取 12px，来源同一处。
         仍需 !important + (1,4,0)：库里 .sfe-btn:active/.sfe-press-clean
         的 box-shadow:none !important 会在按下时抹掉阴影。 */
      #sfe-root .sfe-dial.is-unlocked .sfe-dial-row{border-radius:12px;box-shadow:0 1px 3px rgba(2,6,23,.12),0 4px 12px rgba(2,6,23,.10) !important;}
      .sfe-dial-scroll::-webkit-scrollbar{display:none;}
      /* 条目另挂 .sfe-dial-item 作末端选择器：若直接写 .sfe-btn，
         对比度门按「根上下文 + 末端复合选择器」匹配，会把全库危险按钮的背景
         都归到本规则名下，污染门的模型。圆角归 0 交给视口统一裁切。 */
      #sfe-root .sfe-dial-item{display:flex;width:100%;height:56px;min-height:56px;border-radius:0;padding:0 52px;font-size:15px;scroll-snap-align:center;}
      .sfe-dial-index{position:absolute;left:14px;top:50%;transform:translateY(-50%);pointer-events:none;font-size:11px;font-weight:800;font-variant-numeric:tabular-nums;color:var(--sfe-ds-muted,hsl(214 28% 77%));}
      .sfe-dial-more{position:absolute;right:8px;top:0;bottom:0;margin:auto 0;z-index:2;}
      /* v4.5.147: 命中区撑满整行。按钮浮在 56px 高的视口上，四周都是视口的命中区，
         点偏就把当前项置为选中 —— 当前项可能是「删除」。
         高度绑行高而非按钮尺寸：.sfe-icon 基础 32px，另有 --sfe-icon-size:34px 供给，
         实际取值随上下文而定，按按钮推算必错。左右取 .sfe-dial-more 的 right 同量对称。
         伪元素只扩命中区不改外观，继承 z-index:2 故优先于视口。 */
      .sfe-dial-more::after{content:"";position:absolute;left:-8px;right:-8px;top:50%;bottom:auto;margin-top:-28px;height:56px;}
      /* v4.5.160: 按压缩放改挂整行。条目是整行铺满的按钮，
         库里的 .sfe-btn:active{transform:scale(.96)} 一缩，两边就从底色里收进去、
         露出卡片的白 —— 即「两边闪白竖条」，蓝底时对比最大最明显。
         改由 .sfe-dial-row 整行缩：视口、底色、序号、展开按钮一起缩，不露底。
         比例 .985 取自库里较克制的那条按压规则，不新立数值。
         第一条 (1,3,0) + !important，高于肇事者的 (1,2,0)，见 apply 内逐条比对。 */
      #sfe-root .sfe-dial .sfe-dial-item:active{transform:none !important;}
      /* v4.5.193: 按压缩放全局统一 —— 按拨盘任何位置都只有整行缩一层。
         按钮的类含 .sfe-icon，会命中 #sfe-root .sfe-icon:active{transform:scale(.985)}，
         而它的垂直居中原本靠 transform:translateY(-50%)；transform 不叠加，
         scale 直接把居中覆盖掉，按钮下掉 16 px、超出行下沿 20 px。
         本条 (1,3,0) 压过 (1,2,0)。居中已一并改为 margin:auto，不再依赖 transform。 */
      #sfe-root .sfe-dial .sfe-dial-more:active{transform:none !important;}
      #sfe-root .sfe-dial .sfe-dial-row:active{transform:scale(.985);}
      /* v4.5.143: 色相表身份，明度表状态 —— 回到已验样张的四格。
         142 让条目沿用 .sfe-btn.danger 的实底红作静息态，又把选中态统一改成蓝，
         结果浅色下状态台阶只有 1.01:1，且选中后五盘同色、身份尽失。
         静息取 --sfe-tone-failed-*（淡红/深红，与样张最接近），选中取 --sfe-tone-action-danger-*。
         暗色的状态台阶另有问题（该 token 暗色本身即柔和态），留待暗色统一处理。 */
      #sfe-root .sfe-dial .sfe-dial-item.danger{background:var(--sfe-tone-failed-bg,hsl(0 78% 23%)) !important;color:var(--sfe-tone-failed-text,#f87171) !important;}
      /* v4.5.198: 解除保护后当前项上色。197 砍选中态时把 143 的两格实底一并删了，
         于是解锁前后底色一样、只多个阴影，状态不够明确。值逐字沿用 143，不新立色值。
         选择器带上 .sfe-dial-row 祖先：普通档 (1,4,0)、危险档 (1,5,0)。
         不带的话普通档是 (1,3,0)，与 .sfe-btn.danger:hover 打平，
         按住危险档时谁赢取决于源码顺序 —— 断言当场抓到。 */
      #sfe-root .sfe-dial.is-unlocked .sfe-dial-row .sfe-dial-item{background:var(--sfe-tone-action-primary-bg,hsl(217 91% 52%)) !important;color:var(--sfe-tone-action-primary-text,hsl(0 0% 100%)) !important;}
      #sfe-root .sfe-dial.is-unlocked .sfe-dial-row .sfe-dial-item.danger{background:var(--sfe-tone-action-danger-bg,hsl(0 63% 26%)) !important;color:var(--sfe-tone-action-danger-text,hsl(0 91% 76%)) !important;}
      #sfe-root .sfe-dial.is-unlocked .sfe-dial-index{color:var(--sfe-tone-action-primary-text,hsl(0 0% 100%));opacity:.75;}
      /* 序号取该档自身的文字色。:not(.is-armed) 令静息档为 (1,4,0)，
         选中档 (1,3,0) 在其不匹配时接手；两条互斥，不靠源码顺序定胜负。 */
      #sfe-root .sfe-dial.is-danger .sfe-dial-index{color:var(--sfe-tone-failed-text,#f87171);opacity:.8;}
      .sfe-dial-panel{display:none;margin-top:8px;border-radius:12px;overflow:hidden;background:var(--sfe-ds-canvas,hsl(222 48% 8%));}
      .sfe-dial.is-open .sfe-dial-panel{display:block;}
      .sfe-dial-opt{display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:pointer;font-size:14px;font-weight:700;}
      .sfe-dial-opt-n{font-size:11px;font-variant-numeric:tabular-nums;min-width:16px;color:var(--sfe-ds-muted,hsl(214 28% 77%));}
      /* v4.5.164: 禁用项透明度沿用库里 .sfe-choice-option[disabled] 的同一档，不新立数值 */
      /* v4.5.166: 加 !important 并提到 (1,3,0)。164 加这条时是 (1,2,0) 无 !important，
         被同族带 !important 的禁用规则压过，禁用项根本不置灰。
         156 定过「新增视觉规则须逐条算特异度」，164 没执行，本单补。 */
      #sfe-root .sfe-dial .sfe-dial-item[aria-disabled="true"]{opacity:.45 !important;}
      .sfe-dial-opt.is-disabled{opacity:.45;}
      /* v4.5.169: 右上角两个标签并排。gap 取 .sfe-row 同值，不新立数值 */
      .sfe-home-summary-tags{display:inline-flex;align-items:center;gap:10px;min-width:0;flex:0 0 auto;}
      .sfe-dial-opt.is-current,.sfe-dial-opt.is-current .sfe-dial-opt-n{color:var(--sfe-accent,hsl(210 40% 95%));font-weight:900;}
`;
    document.head.appendChild(style);
  }

  function installInteractionGuard(root) {
    if (!root || root.dataset.interactionGuard === '1') return;
    root.dataset.interactionGuard = '1';
    const pressSelector = 'button,[role="button"],a,[data-action],[data-modal-close],.sfe-site,.sfe-result-card,.sfe-drag-handle,.sfe-switch,.sfe-menu-item,.sfe-menu-card,.sfe-run-menu-item,.sfe-copy-btn';
    const formControlSelector = 'input,textarea,select,option,label,.sfe-input,.sfe-select,.sfe-textarea,.sfe-select-shell,.sfe-field,.sfe-field-label,.sfe-choice-line,.sfe-choice-group,[contenteditable="true"]';
    const scrollSurfaceSelector = '.sfe-modal-body,.sfe-sync-field-list,.sfe-choice-sheet-body,.sfe-pre';

    function isFormControl(target) {
      if (!target || !target.closest) return false;
      const el = target.closest(formControlSelector);
      if (!el) return false;
      if (el.matches && el.matches('label')) {
        const forId = el.getAttribute('for');
        return !!forId || !!el.querySelector('input,textarea,select');
      }
      return true;
    }

    function findTarget(target) {
      if (!target || isFormControl(target)) return null;
      if (target.closest && target.closest(scrollSurfaceSelector)) {
        const actionEl = target.closest('button,[role="button"],a,[data-action],[data-modal-close]');
        if (!actionEl || actionEl.closest(scrollSurfaceSelector)) return null;
      }
      if (target.closest) {
        const inRoot = target.closest('#sfe-root');
        if (inRoot) {
          const el = target.closest(pressSelector);
          return el && !isFormControl(el) ? el : null;
        }
      }
      return null;
    }

    function clearTarget(el) {
      if (!el || isFormControl(el)) return;
      el.classList && el.classList.remove('sfe-press-clean');
      if (typeof el.blur === 'function') {
        try { el.blur(); } catch (err) {}
      }
    }

    function pressStart(event) {
      const el = findTarget(event.target);
      if (!el) return;
      el.classList && el.classList.add('sfe-press-clean');
      root.classList.add('sfe-touch-active');
    }

    function pressEnd(event) {
      const el = findTarget(event.target);
      root.classList.remove('sfe-touch-active');
      if (!el) return;
      clearTarget(el);
      setTimeout(() => clearTarget(el), 0);
      setTimeout(() => clearTarget(el), 80);
    }

    root.addEventListener('pointerdown', pressStart, true);
    root.addEventListener('pointerup', pressEnd, true);
    root.addEventListener('pointercancel', pressEnd, true);
    root.addEventListener('touchstart', pressStart, true);
    root.addEventListener('touchend', pressEnd, true);
    root.addEventListener('touchcancel', pressEnd, true);
    root.addEventListener('click', pressEnd, true);
    root.addEventListener('focusin', event => {
      if (isFormControl(event.target)) return;
      const el = findTarget(event.target);
      if (el) setTimeout(() => clearTarget(el), 0);
    }, true);
  }

  let resetHeaderScrollState = null;
  let lastRenderedViewKey = null;
  let forceScrollTopOnce = false;

  // v4.5.188/190: 页面级监听独立安装。createUi() 开头有「UI 已存在就 return」的守卫，
  // 挂在它里面的监听在跨页重载时一条都装不上 —— wakeLock 因此不重申。
  // 这两条与 UI 无关，服务的是运行流程。
  let sfeLifecycleInstalled = false;

  function installPageLifecycleListeners() {
    if (sfeLifecycleInstalled) return;
    sfeLifecycleInstalled = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) closeTransientOverlays({ clearPress: true });
      else if (state.running) acquireWakeLock();
    }, true);
    window.addEventListener('pagehide', () => closeTransientOverlays({ clearPress: true }), true);
  }

  function createUi() {
    // v4.5.299: 悬浮启动按钮已删除（同 Consora）：Iris 里从它的应用进，别处从脚本菜单进控制台。
    if (document.getElementById('sfe-root')) return;

    const root = document.createElement('div');
    root.id = 'sfe-root';
    root.innerHTML = `
      <div class="sfe-panel">
        <div class="sfe-header">
          <button type="button" class="sfe-title sfe-title-home" data-action="home" title="${escapeHtml(t('headerHomeShortcut'))}" aria-label="${escapeHtml(t('headerHomeShortcut'))}">${escapeHtml(t('appName'))}</button>
          <div class="sfe-actions">
            <button class="sfe-icon" id="sfe-run" title="${escapeHtml(t('runDefaultPlan'))}" aria-label="${escapeHtml(t('runDefaultPlan'))}">${sfeIcon('run')}</button>
            ${renderDial([
              { dialAction: 'header-settings', cls: 'sfe-icon', label: sfeIcon('settings'), extra: ` id="sfe-settings" title="${escapeHtml(t('settings'))}" aria-label="${escapeHtml(t('settings'))}"` },
              { dialAction: 'header-appearance', cls: 'sfe-icon', label: sfeIcon('palette'), extra: ` title="${escapeHtml(t('theme'))}" aria-label="${escapeHtml(t('theme'))}"` },
              { dialAction: 'header-language', cls: 'sfe-icon', label: sfeIcon('globe'), extra: ` title="${escapeHtml(t('language'))}" aria-label="${escapeHtml(t('language'))}"` }
            ], { compact: true })}
            <button class="sfe-icon" id="sfe-close" title="${escapeHtml(t('close'))}" aria-label="${escapeHtml(t('close'))}">${sfeIcon('close')}</button>
          </div>
        </div>
        <div class="sfe-body" id="sfe-body"></div>
      </div>
    `;
    // v4.4.8.9.19/20 console-visual-solid-fix: keep the console outside target-site body
    // styles such as body opacity/filter/transform so the panel does not look foggy.
    (document.documentElement || document.body).appendChild(root);
    observeDialMounts(root);   // v4.5.203: root 常驻，接一次即可，无需断开
    updateConsoleModeClass();
    updateAppearanceClass();
    installInteractionGuard(root);
    root.addEventListener('pointerdown', handleThemedSelectPointerDown, true);
    root.addEventListener('pointerup', handleThemedSelectPointerUp, true);
    root.addEventListener('click', handleThemedSelectClick, true);
    root.addEventListener('keydown', handleThemedSelectKeydown, true);
    // v4.5.142: 拨盘判定须早于 handleClick（root 冒泡），故一律挂捕获；
    // 注册在 themed-select 与 interaction-guard 之后，掐断不会波及它们。
    root.addEventListener('pointerdown', handleDialPointerDown, true);
    root.addEventListener('pointermove', handleDialPointerMove, true);
    root.addEventListener('pointerup', handleDialPointerUp, true);
    root.addEventListener('pointercancel', handleDialPointerCancel, true);
    root.addEventListener('click', handleDialClickCapture, true);
    // scroll 不冒泡，但捕获阶段仍会经过祖先，故可在 root 上统一收
    root.addEventListener('scroll', handleDialScroll, true);
    document.addEventListener('keydown', handleChoiceSheetDocumentKeydown, true);
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click', 'focusin'].forEach(type => {
      document.addEventListener(type, handleChoiceSheetClickThroughGuard, true);
    });
    // v4.5.280: 「…」菜单轻触关闭后，吞掉同一次触碰的后续事件，不点穿到下面
    ['pointerup', 'touchend', 'mousedown', 'mouseup', 'click'].forEach(type => {
      document.addEventListener(type, handleRunMenuDismissSwallow, true);
    });
    document.addEventListener('pointerdown', event => {
      const target = event && event.target;
      if (target && target.closest && target.closest('.sfe-choice-sheet-layer')) return;
      if (dismissRunMenuOnInsideTap(event)) return;   // v4.5.280: 面板内点别处 = 只关菜单
      const rootEl = document.getElementById('sfe-root');
      if (target && rootEl && rootEl.contains(target)) return;
      if (document.querySelector('.sfe-choice-sheet-layer,#sfe-root .sfe-run-menu-portal,#sfe-root .sfe-run-menu-wrap.is-open')) {
        closeTransientOverlays({ clearPress: true });
      }
    }, true);
    // v4.5.178: 页面一隐藏锁就自动释放，回到可见时若仍在运行须重申；
    // 跨页跳转后新页面加载即触发一次可见，故这一条也覆盖了跨页场景。
    root.addEventListener('click', handleClick);
    root.addEventListener('input', handleInput);
    root.addEventListener('change', handleChange);
    root.addEventListener('contextmenu', event => {
      if (event.target && event.target.closest && event.target.closest('.sfe-drag-handle')) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
    // v4.5.291: Iris 里它自己的页面上，✕ 关掉这一页、回 Iris 首页（和返回手势一样）。
    document.getElementById('sfe-close').addEventListener('click', () => {
      if (irisHome()) { try { window.close(); } catch (err) {} return; }
      togglePanel(false);
    });
    document.getElementById('sfe-run').addEventListener('click', () => Runner.runDefaultPlan());
    const bodyEl = document.getElementById('sfe-body');
    const panelEl = root.querySelector('.sfe-panel');
    if (bodyEl && panelEl) {
      let scrolledState = false;
      let scrollRaf = 0;
      const syncHeaderScrollState = () => {
        scrollRaf = 0;
        const top = bodyEl.scrollTop;
        // 迟滞区间:进入需 >12,退出需 <4,避免临界反复切换
        const next = scrolledState ? top > 4 : top > 12;
        if (next === scrolledState) return;
        scrolledState = next;
        panelEl.classList.toggle('is-scrolled', next);
      };
      bodyEl.addEventListener('scroll', () => {
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(syncHeaderScrollState);
      }, { passive: true });
      resetHeaderScrollState = () => {
        if (scrollRaf) { cancelAnimationFrame(scrollRaf); scrollRaf = 0; }
        scrolledState = false;
        panelEl.classList.remove('is-scrolled');
      };
    }
    window.addEventListener('resize', () => scheduleNameMarquee('window-resize'));
    if (window.visualViewport && window.visualViewport.addEventListener) {
      window.visualViewport.addEventListener('resize', () => scheduleNameMarquee('visual-viewport-resize'), { passive: true });
      window.visualViewport.addEventListener('scroll', () => scheduleNameMarquee('visual-viewport-scroll'), { passive: true });
    }
  }

  function togglePanel(open) {
    const root = document.getElementById('sfe-root');
    if (!root) return;
    if (!open && irisHome()) return; // v4.5.287: Iris 里它自己的页面上一直开着
    updateConsoleModeClass();
    root.classList.toggle('sfe-open', !!open);
    if (!open) closeTransientOverlays({ clearPress: true });
    if (open) render();
  }

  function getViewSnapshot() {
    return {
      view: state.currentView || 'home',
      siteManageSortMode: state.currentView === 'site-manage' ? !!state.siteManageSortMode : false
    };
  }

  function viewSnapshotKey(snapshot) {
    const s = snapshot || {};
    return `${s.view || 'home'}|siteManageSortMode:${s.siteManageSortMode ? '1' : '0'}`;
  }

  function normalizeViewSnapshot(snapshot) {
    const view = snapshot && snapshot.view ? snapshot.view : 'home';
    return {
      view,
      siteManageSortMode: view === 'site-manage' ? !!(snapshot && snapshot.siteManageSortMode) : false
    };
  }

  function pushViewSnapshot(snapshot) {
    state.viewStack = Array.isArray(state.viewStack) ? state.viewStack : [];
    const entry = normalizeViewSnapshot(snapshot || getViewSnapshot());
    const last = state.viewStack[state.viewStack.length - 1];
    if (last && viewSnapshotKey(last) === viewSnapshotKey(entry)) return;
    state.viewStack.push(entry);
    if (state.viewStack.length > 32) state.viewStack = state.viewStack.slice(-32);
  }

  function popSameViewSnapshot(snapshot) {
    state.viewStack = Array.isArray(state.viewStack) ? state.viewStack : [];
    const current = normalizeViewSnapshot(snapshot || getViewSnapshot());
    const last = state.viewStack[state.viewStack.length - 1];
    if (last && viewSnapshotKey(last) === viewSnapshotKey(current)) state.viewStack.pop();
  }

  function restoreViewSnapshot(snapshot) {
    const entry = normalizeViewSnapshot(snapshot);
    state.currentView = entry.view;
    state.siteManageSortMode = entry.view === 'site-manage' ? !!entry.siteManageSortMode : false;
    render();
  }

  function go(view, options = {}) {
    if (!view) return;
    closeTransientOverlays({ clearPress: true });
    const shouldPush = options.push !== false;
    const targetSnapshot = normalizeViewSnapshot({ view, siteManageSortMode: !!options.siteManageSortMode });
    const currentSnapshot = getViewSnapshot();
    if (shouldPush && viewSnapshotKey(currentSnapshot) !== viewSnapshotKey(targetSnapshot)) {
      pushViewSnapshot(currentSnapshot);
    }
    state.currentView = view;
    state.siteManageSortMode = view === 'site-manage' ? !!options.siteManageSortMode : false;
    render();
  }

  function goHome() {
    state.viewStack = [];
    state.siteManageSortMode = false;
    forceScrollTopOnce = true;
    go('home', { push: false });
  }

  function handleBack() {
    state.viewStack = Array.isArray(state.viewStack) ? state.viewStack : [];
    const current = getViewSnapshot();
    let prev = state.viewStack.pop();
    while (prev && viewSnapshotKey(prev) === viewSnapshotKey(current) && state.viewStack.length) {
      prev = state.viewStack.pop();
    }
    if (prev && viewSnapshotKey(prev) !== viewSnapshotKey(current)) {
      restoreViewSnapshot(prev);
      return;
    }

    // Fallback for legacy/internal states that were entered before the back stack was initialized.
    if (state.currentView === 'site-manage' && state.siteManageSortMode) {
      state.siteManageSortMode = false;
      render();
      return;
    }
    if (state.currentView === 'manage') {
      goHome();
      return;
    }
    if (state.currentView !== 'home') {
      go('manage', { push: false });
      return;
    }
    render();
  }

  /* ===== v4.5.142 数据管理页单窗拨盘 =====
     只换交互方式，不动交互逻辑：条目仍是原 <button data-action>，
     执行由 handleClick 的既有分派承担，本模块不调用任何动作函数。
     推论：事件一旦到达 handleClick 就会执行，故「不该执行」必须在捕获阶段掐断；
     该执行时本模块什么都不做，放行让它自己冒上去。 */
  const DIAL_SLOP = 8;      // px  手指位移超过即判为拨动
  const DIAL_MOTION = 140;  // ms  按下前这段时间内仍有滚动 = 列表在动，本次点击判为刹车
  const DIAL_TOL = 3;       // px  当前项偏离视口中心超过此值即视为未落位，拒绝分派
  let dialUnlocked = null;   // v4.5.197: 唯一的拨盘状态 —— 解除保护
  let dialGesture = null;
  let dialVerdict = null;
  let dialLastScroll = 0;
  // v4.5.145: 只跟踪「非初始态」的拨盘。全库拨盘数已过二十，
  // 每帧遍历全部做 getBoundingClientRect 的开销随数量线性增长。
  const dialDirty = new Set();

  function dialNow() {
    return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  }

  function dialParts(el) {
    const dial = (el && el.closest) ? el.closest('.sfe-dial') : null;
    if (!dial) return null;
    const scroll = dial.querySelector('.sfe-dial-scroll');
    if (!scroll) return null;
    return { dial, scroll, items: Array.prototype.slice.call(scroll.children) };
  }

  // v4.5.205: 「首项在哪」的单一出口。
  // 普通拨盘首项就是 top=0；循环拨盘首尾各有一个克隆，真身首项在下标 1。
  // dialReset 的「退回默认」、滚动脏标记、挂载归位都取这里，别各写各的（教训 2）。
  function dialHomeTop(parts) {
    if (!parts || !parts.dial.classList.contains('is-compact')) return 0;
    const first = parts.items[1] || parts.items[0];
    return first ? first.offsetTop : 0;
  }

  // v4.5.205: 停在克隆位就跳回真身。只对 is-compact 生效。
  // 跳转必须走 dialScrollTo —— 它会 dialMarkAutoScroll，否则门12 把这次滚动
  // 判成「使用者手滑屏幕」，整盘会被 dialResetAll 重置（196 的教训）。
  function dialWrapCompact(parts) {
    if (!parts || !parts.dial.classList.contains('is-compact')) return;
    const list = parts.items;
    if (list.length < 3) return;                    // 无克隆（单项）时不绕
    const at = dialNear(parts).index;
    if (at === 0) dialScrollTo(parts.scroll, list[list.length - 2].offsetTop);
    else if (at === list.length - 1) dialScrollTo(parts.scroll, list[1].offsetTop);
  }

  function dialNear(parts) {
    const mid = parts.scroll.scrollTop + parts.scroll.clientHeight / 2;
    let best = 0, bestOffset = Infinity;
    parts.items.forEach((el, i) => {
      const offset = el.offsetTop + el.offsetHeight / 2 - mid;
      if (Math.abs(offset) < Math.abs(bestOffset)) { bestOffset = offset; best = i; }
    });
    return { index: best, offset: bestOffset, el: parts.items[best] };
  }

  // v4.5.202: 序号取当前项文字色 —— 单一出口。
  // 201 只在 dialSync 里抄，而 dialUnlock 只加类不 sync，解除保护后序号留在旧色。
  // 与 195 同型的错：同类行为散在多处、逐处登记，漏一处就出 bug（教训 2）。
  // 凡是会改变「当前项文字色」的路径，一律调这里，不要各写各的：
  //   dialSync   换项        dialUnlock 加 is-unlocked   dialLock 去 is-unlocked
  // 算不出当前项就清空 inline，交还给 CSS。
  function dialTintIndex(dial) {
    if (!dial || !dial.querySelector) return;
    const idx = dial.querySelector('.sfe-dial-index');
    if (!idx) return;
    let color = '';
    try {
      const parts = dialParts(dial);
      const el = parts && dialNear(parts).el;
      if (el) color = getComputedStyle(el).color;
    } catch (err) { color = ''; }
    idx.style.color = color;
  }

  // v4.5.203: 拨盘挂载观察 —— 「新盘进 DOM」的唯一出口。
  // 全库 24 处会产出拨盘，其中至少 10 处不经 render()/showModal()，
  // 逐处挂钩子必漏一个（195 的教训）。这里只认一个事实：.sfe-dial 进了 #sfe-root。
  // #sfe-root 在 createUi() 建一次即常驻，弹窗与 portal 也挂在它下面，故一个观察器全覆盖。
  //
  // 两处防自触发，别改：
  //   · 只观察 childList，不观察 attributes —— dialTintIndex 写的是 style，不会自触发。
  //   · 只向下找（matches / querySelectorAll），绝不向上 closest ——
  //     dialSync 会写 index.textContent，那是 childList 变更，向上找会把自己再触发一遍。
  let dialObserver = null;
  let dialMountRaf = 0;
  const dialMountQueue = new Set();

  // v4.5.206: 循环拨盘的归位时机 —— 第一次量得出尺寸时。
  // 205 在挂载时归位，但那会儿 #sfe-root 还是 display:none，
  // offsetTop 与 clientHeight 全是 0，dialHomeTop 返回 0，而 0 是头部克隆的位置，
  // 于是默认停在末项（语言）而不是首项（管理中心）。
  //
  // 加 sfe-open 的地方有六处（togglePanel / ensureHomeRendered / showSiteRunDetail ×2 /
  // showRunSummary / showModal），逐处挂钩子必漏一个 —— 沿用 203 的做法：
  // 不枚举路径，观察条件本身。滚动框由 0 高变成有高度的那一刻，就是可测量的那一刻。
  //
  // 只在「由 0 变非 0」时归位：转屏、键盘弹出也会触发 resize，
  // 那时若一并归位，会把使用者刚拨到的位置拽回首项。
  // 不 unobserve：关掉面板再打开时 scrollTop 是否保留由浏览器决定，
  // 再次由 0 变非 0 时该再归一次。
  let dialSizeObserver = null;
  const dialLastH = new WeakMap();

  function dialTryHome(dial) {
    const parts = dialParts(dial);
    if (!parts) return false;
    if (!parts.scroll.clientHeight) return false;       // 还量不出来
    dialScrollTo(parts.scroll, dialHomeTop(parts));
    dialSync(parts);
    return true;
  }

  function dialHomeWhenSized(dial) {
    if (!dial || !dial.classList.contains('is-compact')) return;
    if (dialTryHome(dial)) return;                      // 已可测量，当场归位
    if (typeof ResizeObserver === 'undefined') return;
    if (!dialSizeObserver) {
      dialSizeObserver = new ResizeObserver(entries => {
        entries.forEach(entry => {
          const box = entry.target;
          const h = box.clientHeight || 0;
          const was = dialLastH.get(box) || 0;
          dialLastH.set(box, h);
          if (!was && h) dialTryHome(box.closest('.sfe-dial'));   // 由 0 变非 0
        });
      });
    }
    const parts = dialParts(dial);
    if (!parts) return;
    dialLastH.set(parts.scroll, parts.scroll.clientHeight || 0);
    dialSizeObserver.observe(parts.scroll);
  }

  function dialFlushMounted() {
    dialMountRaf = 0;
    // Set 不是类数组，Array.prototype.slice.call 对它返回空数组 ——
    // 库里 slice.call(scroll.children) 成立是因为 HTMLCollection 有 length 和下标。
    const list = [];
    dialMountQueue.forEach(dial => list.push(dial));
    dialMountQueue.clear();
    list.forEach(dial => {
      if (!dial.isConnected) return;          // 同一帧内又被换掉的节点，跳过
      const parts = dialParts(dial);
      if (!parts) return;
      dialSync(parts);                        // 置 is-danger + 写序号 + 抄色，一次到位
      // v4.5.206: 归位交给 dialHomeWhenSized —— 挂载时面板可能还是 display:none，
      // 那会儿 offsetTop 与 clientHeight 都是 0，当场归位是空操作（205 的 bug）。
      dialHomeWhenSized(dial);
    });
  }

  function dialQueueMounted(node) {
    if (!node || node.nodeType !== 1) return;  // 文本节点直接挡掉：textContent 不会自触发
    if (node.matches && node.matches('.sfe-dial')) dialMountQueue.add(node);
    if (node.querySelectorAll) {
      node.querySelectorAll('.sfe-dial').forEach(dial => dialMountQueue.add(dial));
    }
  }

  function observeDialMounts(root) {
    if (dialObserver || !root || typeof MutationObserver === 'undefined') return;
    dialObserver = new MutationObserver(records => {
      const before = dialMountQueue.size;
      records.forEach(rec => {
        if (!rec.addedNodes) return;
        Array.prototype.forEach.call(rec.addedNodes, dialQueueMounted);
      });
      if (dialMountQueue.size !== before && !dialMountRaf) {
        dialMountRaf = requestAnimationFrame(dialFlushMounted);
      }
    });
    dialObserver.observe(root, { childList: true, subtree: true });
    // v4.5.207: MutationObserver 只报附加之后的变动。头部那一格是 createUi 里
    // root.innerHTML 一次性建出来的，早于本观察器附加，永远不会被报上来 ——
    // 206 之前它从未同步过，归位自然也没跑（默认停在末项克隆，即语言）。
    // 附加后立刻把现有的全部入队，走同一条出口，契约才完整：
    // 「root 下的每一个拨盘，无论附加前已有还是之后新增，都同步并归位一次」。
    dialQueueMounted(root);
    if (dialMountQueue.size && !dialMountRaf) {
      dialMountRaf = requestAnimationFrame(dialFlushMounted);
    }
  }

  function dialSync(parts) {
    const near = dialNear(parts);
    // v4.5.144: 档位跟当前项走 —— 同一盘内条目档位可不同，序号色须随之
    parts.dial.classList.toggle('is-danger', !!(near.el && near.el.classList.contains('danger')));
    const index = parts.dial.querySelector('.sfe-dial-index');
    if (index) index.textContent = (near.index + 1) + '/' + parts.items.length;
    dialTintIndex(parts.dial);   // v4.5.202: 换项 —— 当前项变了
    parts.dial.querySelectorAll('.sfe-dial-opt').forEach((row, i) => {
      row.classList.toggle('is-current', i === near.index);
    });
    return near;
  }

  // v4.5.155: 由选中降回解锁 —— 只摘 is-armed，仍可拨。
  // 整体锁回：解锁与选中一并撤销，容器重新不可滚。
  function dialLock() {
    if (!dialUnlocked) return;
    dialUnlocked.classList.remove('is-unlocked');
    dialTintIndex(dialUnlocked);   // v4.5.202: 当前项的色变回保护态了
    dialUnlocked = null;
  }

  function dialUnlock(parts) {
    if (dialUnlocked !== parts.dial) dialLock();
    dialUnlocked = parts.dial;
    parts.dial.classList.add('is-unlocked');
    dialTintIndex(parts.dial);   // v4.5.202: 当前项的色随类变了，必须重抄（201 漏此处）
    dialDirty.add(parts.dial);
  }

  // is-armed 恒蕴含 is-unlocked，故此处一律两个类一起加。
  // v4.5.154: 不再需要静默标记 —— 「拨动取消选中」已删，程序化滚动不会误伤选中态。
  function dialScrollTo(scroll, top) {
    if (scroll.scrollTop === top) return;
    dialMarkAutoScroll();   // v4.5.196: 脚本发起
    scroll.scrollTop = top;
  }

  // 滚出可见区域 → 该盘退回首选项。对所有拨盘一视同仁，不只复原被选中的那个。
  // 可见区取 #sfe-body 的实际矩形，不复述头部高度（4.5.110 标准第 2 条）。
  // v4.5.158: 拨盘的「默认状态」只此一处定义 —— 锁住 + 退回首选项 + 收起面板。
  // 盘外的任何操作都调它，滚出扫描也复用它，避免两处各写一份、日后改一处漏一处。
  function dialReset(dial) {
    const parts = dialParts(dial);
    if (!parts) return;
    if (dial === dialUnlocked) dialLock();
    dial.classList.remove('is-open');
    dialScrollTo(parts.scroll, dialHomeTop(parts));   // v4.5.205: 循环盘的首项不在 top=0
    dialSync(parts);
    dialDirty.delete(dial);
  }

  // 盘外操作：把当前非默认态的拨盘全部重置。
  function dialResetAll(except) {
    dialDirty.forEach(dial => {
      if (dial === except) return;
      if (!dial.isConnected) { dialDirty.delete(dial); return; }
      dialReset(dial);
    });
    if (dialUnlocked && dialUnlocked !== except) dialReset(dialUnlocked);
    // v4.5.194: 只展开了面板、既没解锁也没拨动的拨盘不在上面两处集合里，
    // 遍历不到就收不起来。展开态本就以 class 记在 DOM 上，直接查，
    // 不再维护第二份内存副本（181–186 的教训：多一处状态就多一处要同步）。
    const root = document.getElementById('sfe-root');
    if (!root) return;
    root.querySelectorAll('.sfe-dial.is-open').forEach(dial => {
      if (dial !== except) dialReset(dial);
    });
  }

  // 最近的可滚动祖先；找不到则回落到视口
  function dialScroller(el) {
    let node = el.parentElement;
    while (node && node !== document.body) {
      const st = getComputedStyle(node);
      if (/(auto|scroll|overlay)/.test(st.overflowY) && node.scrollHeight > node.clientHeight) return node;
      node = node.parentElement;
    }
    return document.documentElement;
  }

  // v4.5.149: 展开后把整张卡露出，并停在本卡与下一张卡的间隙中线。
  // 148 用的 scrollIntoView({block:'nearest'}) 定义即「刚好够」，
  // 面板底边贴着下沿就停，卡片底部圆角与卡间留白仍在屏外，做不到这件事。
  // 下列四个量全部实测，不复述任何高度或留白（4.5.110 标准第 2 条）。
  // v4.5.150: 按结构上溯找容器，不枚举类名。
  // 149 写死 .sfe-card，漏掉了 renderListCard 生成的 .sfe-list-card（全库 65 处），
  // 历史页每一行的拨盘展开后都不滚。改为「第一个视觉上成块的祖先」，
  // 将来新增任何卡片类都自动命中，不必回来补枚举。
  function dialCardOf(dial, scroller) {
    let node = dial.parentElement;
    while (node && node !== scroller && node !== document.body) {
      const st = getComputedStyle(node);
      const rounded = parseFloat(st.borderTopLeftRadius) > 0;
      const raised = st.boxShadow && st.boxShadow !== 'none';
      // 内容块而非内联包装：宽度接近滚动容器的可用宽度
      const wide = node.clientWidth >= scroller.clientWidth * 0.6;
      if ((rounded || raised) && wide) return node;
      node = node.parentElement;
    }
    return dial;
  }

  // v4.5.196: 脚本自己发起的滚动一律不触发重置 —— 没有人为干预就什么都不该重置。
  // 195 是逐处登记例外，只顾上了展开那一次；选面板某项同样会引发页面滚动，
  // 没登记就被当成手滑屏幕、触发重置，刚选中的项立刻被冲掉。
  // 改为一个开关管住全部脚本滚动出口（dialScrollTo / dialRevealCard），
  // 以后新增滚动只要走这两个出口就自动免疫。
  let dialAutoScrolling = false;
  let dialAutoScrollTimer = 0;
  const DIAL_AUTOSCROLL_SETTLE = 700;   // 平滑滚动的落定上限

  function dialMarkAutoScroll() {
    dialAutoScrolling = true;
    clearTimeout(dialAutoScrollTimer);
    dialAutoScrollTimer = setTimeout(() => { dialAutoScrolling = false; }, DIAL_AUTOSCROLL_SETTLE);
  }

  function dialRevealCard(dial) {
    const row = dial.querySelector('.sfe-dial-row');
    const scroller = dialScroller(dial);
    if (!row || !scroller) return;
    const card = dialCardOf(dial, scroller);
    if (!card) return;
    const isDoc = scroller === document.documentElement;
    const viewTop = isDoc ? 0 : scroller.getBoundingClientRect().top;
    const viewBottom = isDoc ? window.innerHeight : scroller.getBoundingClientRect().bottom;
    const cardRect = card.getBoundingClientRect();
    const next = card.nextElementSibling;
    const gap = next
      ? next.getBoundingClientRect().top - cardRect.bottom
      : (parseFloat(getComputedStyle(card).marginBottom) || 0);
    const want = cardRect.bottom + gap / 2 - viewBottom;
    if (want <= 0) return;                       // 已经露够，不跳
    // 夹住：卡片高过可视区时宁可截顶，也要保住拨盘与面板可见
    const room = row.getBoundingClientRect().top - viewTop;
    const delta = Math.min(want, room);
    if (delta <= 0) return;
    const target = isDoc ? window : scroller;
    if (typeof target.scrollBy !== 'function') return;
    dialMarkAutoScroll();   // v4.5.196: 脚本发起
    try { target.scrollBy({ top: delta, behavior: 'smooth' }); } catch (err) { target.scrollBy(0, delta); }
  }

  function handleDialScroll(event) {
    const target = event.target;
    if (!target || !target.classList) return;
    if (target.classList.contains('sfe-dial-scroll')) {
      dialLastScroll = dialNow();
      const parts = dialParts(target);
      if (!parts) return;
      if (parts.scroll.scrollTop !== dialHomeTop(parts)) dialDirty.add(parts.dial);
      clearTimeout(target.sfeDialSyncTimer);
      // v4.5.205: 先绕回真身再同步 —— 顺序反了会先按克隆位算一次当前项。
      target.sfeDialSyncTimer = setTimeout(() => { dialWrapCompact(parts); dialSync(parts); }, 60);
      return;
    }
    // v4.5.158: 滑的是页面不是拨盘 —— 属盘外操作，一律重置为默认状态。
    // 拨盘自身滚动走上面的分支并 return，不会走到这里。
    // v4.5.196: 只有使用者手滑屏幕才重置。脚本自己滚的一概不算。
    if (dialAutoScrolling) return;
    dialResetAll(null);
  }

  function handleDialPointerDown(event) {
    dialVerdict = null;
    dialGesture = null;
    const target = event.target;
    if (!target || !target.closest) return;
    if (target.closest('.sfe-dial-more, .sfe-dial-panel')) return;
    const parts = dialParts(target);
    if (!parts) return;
    dialGesture = {
      dial: parts.dial, x: event.clientX, y: event.clientY,
      top: parts.scroll.scrollTop, moving: (dialNow() - dialLastScroll) < DIAL_MOTION, slop: false
    };
  }

  function handleDialPointerMove(event) {
    if (!dialGesture) return;
    if (Math.abs(event.clientY - dialGesture.y) > DIAL_SLOP
      || Math.abs(event.clientX - dialGesture.x) > DIAL_SLOP) dialGesture.slop = true;
  }

  function handleDialPointerCancel() {
    if (!dialGesture) return;
    dialGesture = null;
    dialVerdict = { pass: false, reason: 'cancel' };   // 浏览器已接管为滚动
  }

  function handleDialPointerUp(event) {
    const gesture = dialGesture;
    dialGesture = null;
    if (!gesture) return;
    const parts = dialParts(gesture.dial);
    if (!parts) return;
    const moved = Math.max(Math.abs(event.clientX - gesture.x), Math.abs(event.clientY - gesture.y));
    const near = dialNear(parts);
    if (gesture.slop || moved > DIAL_SLOP) dialVerdict = { pass: false, reason: 'swipe' };
    else if (parts.scroll.scrollTop !== gesture.top) dialVerdict = { pass: false, reason: 'scrolled' };
    else if (gesture.moving) dialVerdict = { pass: false, reason: 'brake' };
    else if (Math.abs(near.offset) > DIAL_TOL) dialVerdict = { pass: false, reason: 'unsettled', snap: true };
    else dialVerdict = { pass: true, reason: 'tap' };
  }

  function handleDialClickCapture(event) {
    const target = event.target;
    if (!target || !target.closest) return;
    const dial = target.closest('.sfe-dial');
    // v4.5.158: 点在任何拨盘之外 —— 属盘外操作，一律重置为默认状态。
    // 本监听挂在 root 捕获期，面板内任意空白处的点击都会经过这里。
    if (!dial) { dialResetAll(null); return; }
    dialResetAll(dial);   // 操作本盘时，把其余盘一并重置
    const parts = dialParts(dial);
    if (!parts) return;

    if (target.closest('.sfe-dial-more')) {
      event.stopPropagation();
      event.preventDefault();
      dialLock();
      const opened = !dial.classList.contains('is-open');
      dial.classList.toggle('is-open');
      dialSync(parts);
      // v4.5.149: 停在本卡与下一张卡的间隙中线，见 dialRevealCard。
      if (opened) dialRevealCard(dial);
      return;
    }
    const option = target.closest('.sfe-dial-opt');
    if (option) {
      event.stopPropagation();
      event.preventDefault();
      const i = Number(option.getAttribute('data-sfe-dial-opt')) || 0;
      dial.classList.remove('is-open');
      if (parts.items[i]) dialScrollTo(parts.scroll, parts.items[i].offsetTop);
      dialSync(parts);
      // v4.5.197: 选行 = 拨到那一项，仍需再点一下执行 —— 与拨动一致。
      // 禁用项同样只滚过去。
      if (parts.items[i] && parts.items[i].getAttribute('aria-disabled') === 'true') return;
      dialUnlock(parts);       // 保持解除保护，等使用者点执行
      return;
    }

    const verdict = dialVerdict;
    dialVerdict = null;
    const near = dialSync(parts);
    // v4.5.163: 放宽到全部分派属性 —— 取消项用 data-modal-close，
    // 只认 data-action 会让守卫对它失效（拨到取消却停在半格时仍可能放行）。
    const hit = target.closest('[data-action],[data-verify-action],[data-modal-close]');
    const block = snap => {
      event.stopPropagation();
      event.preventDefault();
      dialLock();
      if (snap && near.el) dialScrollTo(parts.scroll, near.el.offsetTop);
    };
    if (hit && hit !== near.el) { block(false); return; }        // 命中项与当前项不一致
    if (verdict && !verdict.pass) { block(!!verdict.snap); return; }
    // v4.5.204: 免保护变体 —— 拨到哪点哪，不走两段式。
    // 上面的手势守卫（命中项≠当前项、verdict 刹车判定）已经跑过并仍然生效，
    // 所以拨动不会被当成点击；这里只跳过「第一下解锁」这一段。
    if (dial.classList.contains('is-compact')) return;             // 直接放行给既有分派
    if (!dial.classList.contains('is-unlocked')) {               // 第一下：解锁，可拨
      event.stopPropagation();
      event.preventDefault();
      dialUnlock(parts);
      return;
    }
    // v4.5.166: 禁用项拒绝进入选中态，但**保持解锁**，还能继续拨到别的项。
    // 164 把这条放在解锁分支之前、且走 block()（会 dialLock），
    // 结果停在禁用项时既解不了锁、解锁后一拨到禁用项又整盘锁回。
    if (near.el && near.el.getAttribute('aria-disabled') === 'true') {
      event.stopPropagation();
      event.preventDefault();
      return;
    }
    dialLock();                                                  // 第二下：放行给既有分派
  }

  function render() {
    dialUnlocked = null;              // v4.5.142: 重渲染后旧拨盘节点已脱离文档
    dialDirty.clear();                // v4.5.145: 旧节点全部作废
    closeTransientOverlays({ clearPress: true });
    updateConsoleModeClass();
    const runBtn = document.getElementById('sfe-run');
    if (runBtn) {
      // v4.5.122: 原为 textContent 直写字形，会把 121 注入的 SVG 抹掉；
      // 改 innerHTML 并走图标表，保持与标记侧同一真源。
      runBtn.innerHTML = sfeIcon(state.running ? 'stop' : 'run');
      runBtn.title = state.running ? t('stop') : t('runDefaultPlan');
      runBtn.setAttribute('aria-label', runBtn.title);
    }
    const settingsBtn = document.getElementById('sfe-settings');
    if (settingsBtn) {
      settingsBtn.title = t('settings');
      settingsBtn.setAttribute('aria-label', settingsBtn.title);
    }
    const closeBtn = document.getElementById('sfe-close');
    if (closeBtn) {
      closeBtn.title = t('close');
      closeBtn.setAttribute('aria-label', closeBtn.title);
    }
    const body = document.getElementById('sfe-body');
    if (!body) return;
    // v4.4.8.13.51: 换页回顶。同视图重渲染(如运行中刷新)保持滚动位置,避免把用户弹回顶部。
    const renderedViewKey = viewSnapshotKey(getViewSnapshot());
    const viewChanged = renderedViewKey !== lastRenderedViewKey;
    lastRenderedViewKey = renderedViewKey;
    const shouldScrollTop = viewChanged || forceScrollTopOnce;
    forceScrollTopOnce = false;
    if (state.currentView === 'manage') body.innerHTML = renderManage();
    else if (state.currentView === 'run-plan') body.innerHTML = renderRunPlan();
    else if (state.currentView === 'site-manage') body.innerHTML = renderSiteManage();
    else if (state.currentView === 'global-discovery') body.innerHTML = renderGlobalDiscovery();
    else if (state.currentView === 'logs') body.innerHTML = renderLogs();
    else if (state.currentView === 'logs-current') body.innerHTML = renderCurrentLogsPage();
    else if (state.currentView === 'logs-problems') body.innerHTML = renderProblemLogsPage();
    else if (state.currentView === 'logs-history') body.innerHTML = renderHistoryLogsPage();
    else if (state.currentView === 'logs-settings') body.innerHTML = renderLogSettingsPage();
    else if (state.currentView === 'data') body.innerHTML = renderData();
    else if (state.currentView === 'appearance') body.innerHTML = renderAppearanceSettings();
    else if (state.currentView === 'advanced') body.innerHTML = renderAdvancedCapabilities();
    else body.innerHTML = renderHome();
    // v4.4.8.13.52: 回顶必须在 innerHTML 写入之后 —— 写入前置零会被浏览器的滚动锚定还原。
    if (shouldScrollTop) {
      body.scrollTop = 0;
      if (typeof resetHeaderScrollState === 'function') resetHeaderScrollState();
    }
    scheduleNameMarquee('render');
  }

  let nameMarqueeRaf1 = 0;
  let nameMarqueeRaf2 = 0;
  let nameMarqueeTimers = [];

  function clearScheduledNameMarquee() {
    if (nameMarqueeRaf1) cancelAnimationFrame(nameMarqueeRaf1);
    if (nameMarqueeRaf2) cancelAnimationFrame(nameMarqueeRaf2);
    nameMarqueeRaf1 = 0;
    nameMarqueeRaf2 = 0;
    nameMarqueeTimers.forEach(timer => clearTimeout(timer));
    nameMarqueeTimers = [];
  }

  function scheduleNameMarquee(reason = 'update') {
    const root = document.getElementById('sfe-root');
    if (!root || !root.classList.contains('sfe-open')) return;
    clearScheduledNameMarquee();
    // Wait for two frames so mobile browser chrome / translation bars / address bars can settle before measuring.
    nameMarqueeRaf1 = requestAnimationFrame(() => {
      nameMarqueeRaf1 = 0;
      nameMarqueeRaf2 = requestAnimationFrame(() => {
        nameMarqueeRaf2 = 0;
        setupNameMarquee(reason + ':raf2');
        setupButtonMarquee();
      });
    });
    // Follow-up probes catch late font paint and Android visualViewport relayout without forcing names into a transform layer.
    [120, 420, 900].forEach(delay => {
      const timer = setTimeout(() => {
        nameMarqueeTimers = nameMarqueeTimers.filter(item => item !== timer);
        setupNameMarquee(reason + ':retry-' + delay);
        setupButtonMarquee();
      }, delay);
      nameMarqueeTimers.push(timer);
    });
  }

  // v4.5.15: 按钮文本跑马灯。按钮内容为纯文本时,渲染后包一层视口/文本结构;
  // 溢出才启用动画,复用 sfe-name-marquee 关键帧与同一测量口径。
  function setupButtonMarquee() {
    const root = document.getElementById('sfe-root');
    if (!root || !root.classList.contains('sfe-open')) return;
    root.querySelectorAll('.sfe-btn').forEach(btn => {
      if (btn.querySelector('.sfe-btn-viewport')) return;
      const nodes = Array.from(btn.childNodes);
      if (!nodes.length || nodes.some(n => n.nodeType !== 3)) return;
      const text = btn.textContent;
      if (!String(text || '').trim()) return;
      btn.textContent = '';
      const viewport = document.createElement('span');
      viewport.className = 'sfe-btn-viewport';
      const inner = document.createElement('span');
      inner.className = 'sfe-btn-text';
      inner.textContent = text;
      viewport.appendChild(inner);
      btn.appendChild(viewport);
    });
    root.querySelectorAll('.sfe-btn-viewport').forEach(viewport => {
      const inner = viewport.querySelector('.sfe-btn-text');
      if (!inner) return;
      viewport.classList.remove('is-marquee');
      viewport.style.removeProperty('--sfe-marquee-distance');
      viewport.style.removeProperty('--sfe-marquee-duration');
      const vw = Math.floor(viewport.clientWidth || 0);
      const tw = Math.ceil(inner.scrollWidth || 0);
      if (vw < 8 || tw < 8) return;
      const distance = Math.ceil(tw - vw);
      if (distance > 2) {
        viewport.style.setProperty('--sfe-marquee-distance', `${distance}px`);
        viewport.style.setProperty('--sfe-marquee-duration', `${Math.max(7, Math.min(16, Math.round(distance / 24 + 7)))}s`);
        viewport.classList.add('is-marquee');
      }
    });
  }

  function setupNameMarquee(reason = 'direct') {
    const root = document.getElementById('sfe-root');
    if (!root || !root.classList.contains('sfe-open')) return;
    root.querySelectorAll('.sfe-home-name-viewport, .sfe-name-viewport').forEach(viewport => {
      const text = viewport.querySelector('.sfe-home-name-text, .sfe-name-text');
      if (!text) return;
      viewport.classList.remove('is-marquee');
      viewport.style.removeProperty('--sfe-marquee-distance');
      viewport.style.removeProperty('--sfe-marquee-duration');

      const viewportRect = viewport.getBoundingClientRect ? viewport.getBoundingClientRect() : null;
      const textRect = text.getBoundingClientRect ? text.getBoundingClientRect() : null;
      const viewportWidth = Math.floor((viewportRect && viewportRect.width) || viewport.clientWidth || 0);
      const textWidth = Math.ceil(Math.max(text.scrollWidth || 0, (textRect && textRect.width) || 0));

      // First-paint guard: a 0-width or unstable measurement should never hide the site name
      // or promote it into a transform layer. Later scheduled probes will re-measure safely.
      if (viewportWidth < 8 || textWidth < 8) return;

      const distance = Math.ceil(textWidth - viewportWidth);
      if (distance > 2) {
        viewport.style.setProperty('--sfe-marquee-distance', `${distance}px`);
        const duration = Math.max(7, Math.min(16, Math.round(distance / 24 + 7)));
        viewport.style.setProperty('--sfe-marquee-duration', `${duration}s`);
        viewport.classList.add('is-marquee');
      }
    });
  }

  function renderHomeIfVisible() {
    if (state.currentView === 'home') render();
  }

  function ensureHomeRendered() {
    const root = document.getElementById('sfe-root');
    if (!root) return;
    root.classList.add('sfe-open');
    state.currentView = 'home';
    render();
  }

  function renderHome() {
    const visibleSites = getHomeVisibleSites();
    const counts = siteCounts(visibleSites);
    const lastRunDate = latestRunDateText();   // v4.5.169: 空串则不渲染该标签
    const allCount = state.sites.length;
    const followingPlan = isHomeFollowingRunPlan();
    const siteList = allCount ? (
      visibleSites.length ? visibleSites.map(renderSiteCard).join('') : `
        <div class="sfe-card"><div class="sfe-muted">${t('homeNoPlanMatch')}</div></div>
      `
    ) : `
      <div class="sfe-card"><div class="sfe-muted">${escapeHtml(t('noSitesImportHint'))}</div></div>
    `;
    const progress = state.runProgress;
    const planCard = state.running && progress ? `
      <div class="sfe-card sfe-run-progress-card sfe-home-summary-card">
        <div class="sfe-row sfe-home-summary-head"><strong>${t('homeStatusOverview')}</strong><span class="sfe-tag status-running">${escapeHtml(t('running'))}</span></div>
        <div class="sfe-home-summary-metrics"><span><em>${escapeHtml(t('current'))}</em><strong>${escapeHtml(progress.currentSiteName || t('preparing'))}</strong></span><span><em>${escapeHtml(t('dtProgress'))}</em><strong>${escapeHtml(progress.currentIndex || 0)} / ${escapeHtml(progress.total || 0)}</strong></span><span><em>${escapeHtml(t('waiting'))}</em><strong>${escapeHtml(progress.waitingCount || 0)}</strong></span></div>
      </div>
    ` : `
      <div class="sfe-card sfe-home-summary-card">
        <div class="sfe-row sfe-home-summary-head"><strong>${t('homeStatusOverview')}</strong><span class="sfe-home-summary-tags">${lastRunDate ? `<span class="sfe-tag">${escapeHtml(lastRunDate)}</span>` : ''}<span class="sfe-tag">${escapeHtml(planScopeLabel(16))}</span></span></div>
        <div class="sfe-home-summary-metrics"><span><em>${escapeHtml(t('sites'))}</em><strong>${counts.total}</strong></span><span><em>${escapeHtml(t('enabled'))}</em><strong>${counts.enabled}</strong></span><span><em>${escapeHtml(t('completed'))}</em><strong>${counts.done}</strong></span><span><em>${escapeHtml(t('needsVerify'))}</em><strong>${counts.verify}</strong></span></div>
      </div>
    `;
    return `
      ${planCard}
      <div class="sfe-list-title sfe-site-list-title-row">
        <span>${escapeHtml(t('siteList'))}</span>
        <button class="sfe-btn small sfe-btn-icon-only sfe-list-scope-toggle" data-action="toggle-home-view-scope" title="${escapeHtml(followingPlan ? t('current') : t('all'))}" aria-label="${escapeHtml(followingPlan ? t('current') : t('all'))}">${followingPlan ? sfeIcon('scope-current') : sfeIcon('scope-all')}</button>
      </div>
      ${siteList}
    `;
  }

  function renderSiteCard(site) {
    const enabled = site.enabled !== false;
    const r = getCurrentRunResult(site);
    const displayStatus = getRunDisplayStatus(site);
    const reward = (displayStatus === 'running' || displayStatus === 'not_run') ? '' : formatReward(r.reward);
    const status = displayStatus || 'unknown';
    const runningClass = status === 'running' ? ' is-running' : '';
    return `
      <div class="sfe-site${runningClass}" data-action="site-run-detail" data-id="${escapeHtml(site.id)}" data-site-id="${escapeHtml(site.id)}" title="${escapeHtml(t('viewSiteRunDetail'))}">
        <div class="sfe-site-head" style="align-items:center;margin-bottom:0;">
          <div class="sfe-home-line">
            <div class="sfe-home-left">
              <span class="sfe-status-dot ${enabled ? 'is-on' : 'is-off'}"></span>
              <span class="sfe-home-name-viewport" title="${escapeHtml(site.name)}"><span class="sfe-home-name-text">${escapeHtml(site.name)}</span></span>
              <span class="sfe-tag">${escapeHtml(site.groupName || site.group)}</span>
            </div>
            <div class="sfe-home-right">
              ${reward ? `<span class="sfe-tag reward">${escapeHtml(reward)}</span>` : ''}
              <span class="sfe-tag status-${escapeHtml(status)}${state.running && status === 'running' ? ' sfe-tag-actionable' : ''}"${state.running && status === 'running' ? ` data-action="skip-running-site" data-id="${escapeHtml(site.id)}" title="${escapeHtml(t('dtSkipThisSite'))}" role="button"` : ''}>${escapeHtml(statusLabel(status))}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderModuleCard(icon, title, view, tag) {
    return `
      <div class="sfe-card sfe-card-module" data-action="view" data-view="${escapeHtml(view)}" role="button" tabindex="0">
        <div class="sfe-module-head">
          <div class="sfe-module-icon">${icon}</div>
          <div class="sfe-module-body">
            <div class="sfe-module-title"><span>${escapeHtml(title)}</span>${tag ? `<span class="sfe-tag">${escapeHtml(tag)}</span>` : ''}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderListTags(tags) {
    return (tags || []).filter(Boolean).map(tag => `<span class="sfe-tag">${escapeHtml(tag)}</span>`).join('');
  }

  function renderListCard(options) {
    const opt = options || {};
    const attrs = opt.attrs || '';
    const tagName = opt.tagName || (attrs ? 'button' : 'div');
    const classes = ['sfe-list-card', opt.className || ''].filter(Boolean).join(' ');
    const titleTags = renderListTags(opt.titleTags || []);
    const aside = opt.aside || '';
    const subtitle = opt.subtitle ? `<div class="sfe-list-subtitle">${escapeHtml(opt.subtitle)}</div>` : '';
    const desc = opt.desc ? `<div class="sfe-list-desc">${escapeHtml(opt.desc)}</div>` : '';
    const tags = opt.tags && opt.tags.length ? `<div class="sfe-list-tags">${renderListTags(opt.tags)}</div>` : '';
    const actions = opt.actions ? `<div class="sfe-list-actions">${opt.actions}</div>` : '';
    return `<${tagName} class="${classes}" ${attrs}>
      <div class="sfe-list-head">
        <div class="sfe-list-main">
          <div class="sfe-list-card-title"><span class="sfe-list-title-text" title="${escapeHtml(opt.title || '')}">${escapeHtml(opt.title || '')}</span>${titleTags}</div>
          ${subtitle}
        </div>
        ${aside ? `<div class="sfe-list-aside">${aside}</div>` : ''}
      </div>
      ${desc}
      ${tags}
      ${actions}
    </${tagName}>`;
  }

  function renderFormField(options = {}) {
    const idAttr = options.id ? ` for="${escapeHtml(options.id)}"` : '';
    const label = options.label ? `<label class="sfe-field-label"${idAttr}>${escapeHtml(options.label)}</label>` : '';
    const help = options.help ? `<div class="sfe-field-help">${escapeHtml(options.help)}</div>` : '';
    const classes = ['sfe-field', options.className || ''].filter(Boolean).join(' ');
    return `<div class="${classes}">${label}${options.control || ''}${help}</div>`;
  }

  function renderSelectOptions(options, value) {
    return (options || []).map(opt => {
      const val = String(opt.value);
      const selected = String(value) === val ? ' selected' : '';
      const disabled = opt.disabled ? ' disabled' : '';
      return `<option value="${escapeHtml(val)}"${selected}${disabled}>${escapeHtml(opt.label)}</option>`;
    }).join('');
  }

  function renderSelectField(id, label, options, value, help = '') {
    const control = `<div class="sfe-select-shell"><select id="${escapeHtml(id)}" class="sfe-select">${renderSelectOptions(options, value)}</select></div>`;
    return renderFormField({ id, label, control, help });
  }

  function renderInputField(options = {}) {
    const id = options.id || '';
    const type = options.type || 'text';
    const attrs = [
      `id="${escapeHtml(id)}"`,
      `class="sfe-input${options.inputClass ? ' ' + escapeHtml(options.inputClass) : ''}"`,
      `type="${escapeHtml(type)}"`
    ];
    if (options.value !== undefined) attrs.push(`value="${escapeHtml(options.value)}"`);
    if (options.placeholder) attrs.push(`placeholder="${escapeHtml(options.placeholder)}"`);
    if (options.min !== undefined) attrs.push(`min="${escapeHtml(options.min)}"`);
    if (options.max !== undefined) attrs.push(`max="${escapeHtml(options.max)}"`);
    if (options.disabled) attrs.push('disabled');
    if (options.extraAttrs) attrs.push(options.extraAttrs);
    return renderFormField({ id, label: options.label, help: options.help, className: options.className, control: `<input ${attrs.join(' ')}>` });
  }

  // v4.5.96: 运行方案的「分组 / 站点」行 —— 圆圈管选中，文字与行内空白管折叠。
  // 结构上把单选行放进 <summary>: summary 是原生折叠开关，点它任意位置都会展开/收起;
  // 圆圈用 <label> 单独包住，并在其上 stopPropagation，使点圆圈只选中、不折叠。
  // 展开状态仍由 <details> 自身维护，不进 state —— 与「反选只改 DOM、不 render」的约束一致。
  // v4.5.99: 以**行的中线**为界 —— 左半选中、右半展开，各占 50%。
  // 4.5.98 曾以标题末尾为界，选中区仅约 70px，标题右侧空白全归展开;
  // 现将那段空白划入选中区，两边各半。标题仍落在左半，点它照旧是选中。
  // 取消了 4.5.95 引入的后缀「（PTerClub …）」: 展开即可看到勾选内容，
  // 收起时用户正在本页操作，标题无需复述；且后缀长短会让展开区宽度飘忽。
  // 该统一显示仍保留在概览与管理中心角标 —— 那两处看不到列表，需要它。
  function renderPlanScopeSection(options = {}) {
    const checked = options.checked ? ' checked' : '';
    return `
      <details class="sfe-plan-fold">
        <summary class="sfe-plan-fold-summary sfe-choice-line">
          <label class="sfe-plan-scope-pick" data-plan-scope-radio="1">
            <input type="radio" name="sfe-plan-type" value="${escapeHtml(options.value)}"${checked}>
            <span class="sfe-choice-line-text">${escapeHtml(options.label || '')}</span>
          </label>
          <span class="sfe-plan-fold-rest" aria-hidden="true"></span>
        </summary>
        <div class="sfe-plan-fold-body">${options.body || ''}</div>
      </details>
    `;
  }

  function renderChoiceLine(options = {}) {
    const type = options.type || 'checkbox';
    const checked = options.checked ? ' checked' : '';
    const klass = options.className ? ` class="${escapeHtml(options.className)}"` : '';
    const value = options.value !== undefined ? ` value="${escapeHtml(options.value)}"` : '';
    const name = options.name ? ` name="${escapeHtml(options.name)}"` : '';
    const id = options.id ? ` id="${escapeHtml(options.id)}"` : '';
    const help = options.help ? `<span class="sfe-choice-help">${escapeHtml(options.help)}</span>` : '';
    // v4.5.80: 支持禁用态。用于运行方案 —— 非当前作用域的列表置灰但**保留勾选值**，
    // 切回该作用域时选择仍在（disabled 的 input 依然匹配 :checked，保存逻辑不受影响）。
    const disabled = options.disabled ? ' disabled' : '';
    const lineClass = options.disabled ? 'sfe-choice-line is-disabled' : 'sfe-choice-line';
    return `<label class="${lineClass}"><input type="${escapeHtml(type)}"${id}${name}${value}${klass}${checked}${disabled}><span class="sfe-choice-line-text">${escapeHtml(options.label || '')}${help}</span></label>`;
  }

  const ZERO_STEP_TYPES = [
    { value: 'openPage', label: t('zeroStepOpen') },
    { value: 'readCurrentPage', label: t('zeroStepReadCurrent') },
    { value: 'extractVariable', label: t('zeroStepExtract') },
    { value: 'matchStatus', label: t('zeroStepMatch') },
    { value: 'httpRequest', label: t('zeroStepRequest') },
    { value: 'pageClick', label: t('zeroStepPageClick') },
    { value: 'verifyAfterAction', label: t('zeroStepVerifyAfter') },
    { value: 'extractReward', label: t('zeroStepReward') }
  ];

  const ZERO_GROUP_OPTIONS = [
    { value: 'community', label: t('groupCommunity') },
    { value: 'pt', label: t('groupPt') },
    { value: 'tool', label: t('groupTool') },
    { value: 'custom', label: t('groupCustom') }
  ];




  const ZERO_TYPE_OPTIONS = [
    { value: 'custom', label: t('groupCustom') },
    { value: 'discuz-dsu-paulsign', label: t('tplDiscuzPaulsign') },
    { value: 'discuz-ljdaka', label: t('tplDiscuzLjdaka') },
    { value: 'discuz-zqlj-sign', label: t('tplDiscuzZqlj') },
    { value: 'nexusphp-attendance', label: t('tplNexusAttendance') },
    { value: 'nexusphp-attendance-human', label: t('tplNexusCaptcha') },
    { value: 'generic-token-submit', label: t('tplGenericTokenPost') },
    { value: 'generic-get-action', label: t('tplGenericSideEffectGet') },
    { value: 'generic-page-click', label: t('tplGenericPageClick') },
    { value: 'wordpress-page-click', label: t('tplWordpressClick') },
    { value: 'phpwind-punch', label: t('tplPhpwindClick') }
  ];

  const ZERO_RULE_TEMPLATES = [
  {
    "id": "blank",
    "name": "空白配置",
    "tag": "空白",
    "group": "custom",
    "type": "custom",
    "description": "不预填步骤，适合完全手动配置。",
    "warnings": [
      "空白模板不会访问站点，也不会生成任何执行步骤。"
    ],
    "steps": []
  },
  {
    "id": "nexusphp-attendance-get",
    "name": "NexusPHP attendance GET",
    "tag": "NexusPHP / GET",
    "group": "pt",
    "type": "nexusphp-attendance",
    "description": "首页预检；运行前已完成为 done；未完成才执行 /attendance.php；执行后回首页验证成功为 success；收益从首页提取。",
    "warnings": [
      "/attendance.php 是执行入口，不作为最终验证源。",
      "[签到得魔力] 是未完成入口，不是成功标识。"
    ],
    "steps": [
      {
        "type": "openPage",
        "name": "打开首页状态页",
        "input": {
          "url": "/"
        }
      },
      {
        "type": "matchStatus",
        "name": "首页前置判断",
        "input": {
          "sourceStepId": "",
          "donePatterns": "签到已得\n簽到已得\n今日已签到\n今日已簽到\n本次签到获得\n本次簽到獲得",
          "pendingPatterns": "[签到得魔力]\n[簽到得魔力]\n签到得魔力\n簽到得魔力\nattendance.php",
          "failurePatterns": "请先登录\n請先登入\n权限不足\n權限不足\n验证码错误\n驗證碼錯誤"
        }
      },
      {
        "type": "httpRequest",
        "name": "未完成时执行 attendance GET",
        "input": {
          "method": "GET",
          "url": "/attendance.php",
          "body": "",
          "headers": ""
        }
      },
      {
        "type": "verifyAfterAction",
        "name": "执行后回首页验证",
        "input": {
          "verifyUrl": "/",
          "donePatterns": "签到已得\n簽到已得\n今日已签到\n今日已簽到\n本次签到获得\n本次簽到獲得",
          "pendingPatterns": "[签到得魔力]\n[簽到得魔力]\n签到得魔力\n簽到得魔力\nattendance.php",
          "failurePatterns": "请先登录\n請先登入\n验证码错误\n驗證碼錯誤"
        }
      },
      {
        "type": "extractReward",
        "name": "从首页提取魔力奖励",
        "input": {
          "sourceStepId": "",
          "pattern": "\\[\\s*签到已得\\s*([0-9,.]+)\n\\[\\s*簽到已得\\s*([0-9,.]+)\n签到已得\\s*([0-9,.]+)\n簽到已得\\s*([0-9,.]+)\n本次签到获得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n本次簽到獲得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n获得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n獲得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?"
        },
        "optional": true
      }
    ]
  },
  {
    "id": "nexusphp-attendance",
    "name": "NexusPHP attendance GET（兼容）",
    "tag": "NexusPHP / GET",
    "group": "pt",
    "type": "nexusphp-attendance",
    "description": "兼容旧模板 ID；语义同 nexusphp-attendance-get。",
    "warnings": [
      "建议新草稿使用 nexusphp-attendance-get。"
    ],
    "steps": [
      {
        "type": "openPage",
        "name": "打开首页状态页",
        "input": {
          "url": "/"
        }
      },
      {
        "type": "matchStatus",
        "name": "首页前置判断",
        "input": {
          "sourceStepId": "",
          "donePatterns": "签到已得\n簽到已得\n今日已签到\n今日已簽到\n本次签到获得\n本次簽到獲得",
          "pendingPatterns": "[签到得魔力]\n[簽到得魔力]\n签到得魔力\n簽到得魔力\nattendance.php",
          "failurePatterns": "请先登录\n請先登入\n权限不足\n權限不足\n验证码错误\n驗證碼錯誤"
        }
      },
      {
        "type": "httpRequest",
        "name": "未完成时执行 attendance GET",
        "input": {
          "method": "GET",
          "url": "/attendance.php",
          "body": "",
          "headers": ""
        }
      },
      {
        "type": "verifyAfterAction",
        "name": "执行后回首页验证",
        "input": {
          "verifyUrl": "/",
          "donePatterns": "签到已得\n簽到已得\n今日已签到\n今日已簽到\n本次签到获得\n本次簽到獲得",
          "pendingPatterns": "[签到得魔力]\n[簽到得魔力]\n签到得魔力\n簽到得魔力\nattendance.php",
          "failurePatterns": "请先登录\n請先登入\n验证码错误\n驗證碼錯誤"
        }
      },
      {
        "type": "extractReward",
        "name": "从首页提取魔力奖励",
        "input": {
          "sourceStepId": "",
          "pattern": "\\[\\s*签到已得\\s*([0-9,.]+)\n\\[\\s*簽到已得\\s*([0-9,.]+)\n签到已得\\s*([0-9,.]+)\n簽到已得\\s*([0-9,.]+)\n本次签到获得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n本次簽到獲得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n获得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n獲得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?"
        },
        "optional": true
      }
    ]
  },
  {
    "id": "nexusphp-attendance-human",
    "name": "NexusPHP attendance 人工验证",
    "tag": "NexusPHP / 人工验证",
    "group": "pt",
    "type": "nexusphp-attendance-human",
    "description": "首页预检；未完成才打开 /attendance.php；验证码/人机验证走人工处理；最后回首页验证并提取收益。",
    "warnings": [
      "验证码/人机验证只标记人工处理，不自动识别或后台提交。",
      "/attendance.php 只作为执行入口或人工验证入口。"
    ],
    "steps": [
      {
        "type": "openPage",
        "name": "打开首页状态页",
        "input": {
          "url": "/"
        }
      },
      {
        "type": "matchStatus",
        "name": "首页前置判断",
        "input": {
          "sourceStepId": "",
          "donePatterns": "签到已得\n簽到已得\n今日已签到\n今日已簽到\n本次签到获得\n本次簽到獲得",
          "pendingPatterns": "[签到得魔力]\n[簽到得魔力]\n签到得魔力\n簽到得魔力\nattendance.php",
          "failurePatterns": "请先登录\n請先登入\n权限不足\n權限不足"
        }
      },
      {
        "type": "openPage",
        "name": "未完成时打开 attendance 人工验证入口",
        "input": {
          "url": "/attendance.php"
        }
      },
      {
        "type": "matchStatus",
        "name": "检测验证码或执行入口返回",
        "input": {
          "sourceStepId": "",
          "donePatterns": "签到成功\n簽到成功\n本次签到获得\n本次簽到獲得\n签到已得\n簽到已得",
          "manualVerifyPatterns": "验证码\n驗證碼\ncaptcha\nverify\nverification\n安全验证\n安全驗證\n人机验证\n人機驗證\n滑动验证码\n滑動驗證碼\n拖动滑块\n拖動滑塊\ndragHandler",
          "pendingPatterns": "[签到得魔力]\n[簽到得魔力]\n签到得魔力\n簽到得魔力\nattendance.php",
          "failurePatterns": "请先登录\n請先登入\n权限不足\n權限不足\n失败\n失敗\n错误\n錯誤"
        }
      },
      {
        "type": "verifyAfterAction",
        "name": "人工处理或执行后回首页验证",
        "input": {
          "verifyUrl": "/",
          "donePatterns": "签到已得\n簽到已得\n今日已签到\n今日已簽到\n本次签到获得\n本次簽到獲得",
          "pendingPatterns": "[签到得魔力]\n[簽到得魔力]\n签到得魔力\n簽到得魔力\nattendance.php",
          "failurePatterns": "请先登录\n請先登入\n验证码错误\n驗證碼錯誤"
        }
      },
      {
        "type": "extractReward",
        "name": "从首页提取魔力奖励",
        "input": {
          "sourceStepId": "",
          "pattern": "\\[\\s*签到已得\\s*([0-9,.]+)\n\\[\\s*簽到已得\\s*([0-9,.]+)\n签到已得\\s*([0-9,.]+)\n簽到已得\\s*([0-9,.]+)\n本次签到获得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n本次簽到獲得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n获得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n獲得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?"
        },
        "optional": true
      }
    ]
  },
  {
    "id": "nexusphp-attendance-human-verification",
    "name": "NexusPHP attendance 人工验证（兼容）",
    "tag": "NexusPHP / 人工验证",
    "group": "pt",
    "type": "nexusphp-attendance-human",
    "description": "兼容旧模板 ID；语义同 nexusphp-attendance-human。",
    "warnings": [
      "建议新草稿使用 nexusphp-attendance-human。"
    ],
    "steps": [
      {
        "type": "openPage",
        "name": "打开首页状态页",
        "input": {
          "url": "/"
        }
      },
      {
        "type": "matchStatus",
        "name": "首页前置判断",
        "input": {
          "sourceStepId": "",
          "donePatterns": "签到已得\n簽到已得\n今日已签到\n今日已簽到\n本次签到获得\n本次簽到獲得",
          "pendingPatterns": "[签到得魔力]\n[簽到得魔力]\n签到得魔力\n簽到得魔力\nattendance.php",
          "failurePatterns": "请先登录\n請先登入\n权限不足\n權限不足"
        }
      },
      {
        "type": "openPage",
        "name": "未完成时打开 attendance 人工验证入口",
        "input": {
          "url": "/attendance.php"
        }
      },
      {
        "type": "matchStatus",
        "name": "检测验证码或执行入口返回",
        "input": {
          "sourceStepId": "",
          "donePatterns": "签到成功\n簽到成功\n本次签到获得\n本次簽到獲得\n签到已得\n簽到已得",
          "manualVerifyPatterns": "验证码\n驗證碼\ncaptcha\nverify\nverification\n安全验证\n安全驗證\n人机验证\n人機驗證\n滑动验证码\n滑動驗證碼\n拖动滑块\n拖動滑塊\ndragHandler",
          "pendingPatterns": "[签到得魔力]\n[簽到得魔力]\n签到得魔力\n簽到得魔力\nattendance.php",
          "failurePatterns": "请先登录\n請先登入\n权限不足\n權限不足\n失败\n失敗\n错误\n錯誤"
        }
      },
      {
        "type": "verifyAfterAction",
        "name": "人工处理或执行后回首页验证",
        "input": {
          "verifyUrl": "/",
          "donePatterns": "签到已得\n簽到已得\n今日已签到\n今日已簽到\n本次签到获得\n本次簽到獲得",
          "pendingPatterns": "[签到得魔力]\n[簽到得魔力]\n签到得魔力\n簽到得魔力\nattendance.php",
          "failurePatterns": "请先登录\n請先登入\n验证码错误\n驗證碼錯誤"
        }
      },
      {
        "type": "extractReward",
        "name": "从首页提取魔力奖励",
        "input": {
          "sourceStepId": "",
          "pattern": "\\[\\s*签到已得\\s*([0-9,.]+)\n\\[\\s*簽到已得\\s*([0-9,.]+)\n签到已得\\s*([0-9,.]+)\n簽到已得\\s*([0-9,.]+)\n本次签到获得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n本次簽到獲得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n获得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n獲得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?"
        },
        "optional": true
      }
    ]
  },
  {
    "id": "nexusphp-attendance-waf-wait",
    "name": "NexusPHP attendance WAF 等待",
    "tag": "NexusPHP / WAF",
    "group": "pt",
    "type": "nexusphp-attendance",
    "description": "适合猪猪等 /attendance.php 可能触发 WAF 的站点：真实页面打开、等待、必要时人工验证、回首页验证。",
    "warnings": [
      "遇到 SafeLine/WAF 时不要后台请求硬打；真实页面打开后等待再回首页验证。"
    ],
    "steps": [
      {
        "type": "openPage",
        "name": "打开首页状态页",
        "input": {
          "url": "/"
        }
      },
      {
        "type": "matchStatus",
        "name": "首页前置判断",
        "input": {
          "sourceStepId": "",
          "donePatterns": "签到已得\n簽到已得\n今日已签到\n今日已簽到",
          "pendingPatterns": "[签到得魔力]\n[簽到得魔力]\nattendance.php",
          "failurePatterns": "请先登录\n請先登入\n权限不足\n權限不足"
        }
      },
      {
        "type": "openPage",
        "name": "真实页面打开 attendance",
        "input": {
          "url": "/attendance.php"
        }
      },
      {
        "type": "matchStatus",
        "name": "检测 WAF / 验证 / 执行返回",
        "input": {
          "sourceStepId": "",
          "donePatterns": "签到成功\n本次签到获得\n签到已得",
          "manualVerifyPatterns": "SafeLine\nWAF\n验证码\n人机验证\n滑动验证码\n请拖动\ncaptcha\nverification",
          "pendingPatterns": "等待\n正在验证",
          "failurePatterns": "请先登录\n失败\n错误"
        }
      },
      {
        "type": "verifyAfterAction",
        "name": "等待后回首页验证",
        "input": {
          "verifyUrl": "/",
          "donePatterns": "签到已得\n簽到已得\n今日已签到\n今日已簽到",
          "pendingPatterns": "[签到得魔力]\n[簽到得魔力]\nattendance.php",
          "failurePatterns": "请先登录\n验证码错误"
        }
      },
      {
        "type": "extractReward",
        "name": "从首页提取魔力奖励",
        "input": {
          "sourceStepId": "",
          "pattern": "\\[\\s*签到已得\\s*([0-9,.]+)\n\\[\\s*簽到已得\\s*([0-9,.]+)\n签到已得\\s*([0-9,.]+)\n簽到已得\\s*([0-9,.]+)\n本次签到获得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n本次簽到獲得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n获得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?\n獲得\\s*([0-9,.]+)\\s*(?:个|個)?\\s*魔力(?:值)?"
        },
        "optional": true
      }
    ]
  },
  {
    "id": "discuz-dsu-paulsign",
    "name": "Discuz dsu_paulsign",
    "tag": "Discuz / POST",
    "group": "community",
    "type": "discuz-dsu-paulsign",
    "description": "状态页预检；未完成才提取 formhash 并 POST qiandao；执行后回签到页验证；收益从入口/验证稳定页提取。",
    "warnings": [
      "不要单独用“已签到”作为完成判断；页面可能有“累计已签到”。",
      "GET qiandao 通常不是执行路径，真实提交为 POST。"
    ],
    "steps": [
      {
        "type": "openPage",
        "name": "打开 dsu_paulsign 状态页",
        "input": {
          "url": "/plugin.php?id=dsu_paulsign:sign&mobile=2"
        }
      },
      {
        "type": "matchStatus",
        "name": "判断今日签到状态",
        "input": {
          "sourceStepId": "",
          "donePatterns": "今天已签到\n今日已签到\n您今天已经签到过了\n您今日已经签到",
          "pendingPatterns": "今天未签到\n【 今天未签到 】\n点我签到\noperation=qiandao",
          "failurePatterns": "请先登录\n验证码错误\n插件不存在或已关闭\n未定义操作"
        }
      },
      {
        "type": "extractVariable",
        "name": "提取 formhash",
        "input": {
          "variableName": "formhash",
          "sourceStepId": "",
          "pattern": "name=[\"\\']formhash[\"\\'][^>]*value=[\"\\']([^\"\\']+)[\"\\']"
        }
      },
      {
        "type": "httpRequest",
        "name": "提交 dsu_paulsign POST",
        "input": {
          "method": "POST",
          "url": "/plugin.php?id=dsu_paulsign:sign&operation=qiandao&infloat=0&inajax=0&mobile=yes",
          "body": "formhash={{formhash}}&qdxq=kx&qdmode=2&todaysay=&fastreply=0",
          "headers": ""
        }
      },
      {
        "type": "verifyAfterAction",
        "name": "执行后回状态页验证",
        "input": {
          "verifyUrl": "/plugin.php?id=dsu_paulsign:sign&mobile=2",
          "donePatterns": "今天已签到\n今日已签到\n您今天已经签到过了\n签到成功",
          "pendingPatterns": "今天未签到\n【 今天未签到 】\n点我签到\noperation=qiandao",
          "failurePatterns": "验证码错误\n请先登录\n未定义操作"
        }
      },
      {
        "type": "extractReward",
        "name": "从稳定页提取奖励",
        "input": {
          "sourceStepId": "",
          "pattern": "上次获得的奖励为[:：]?\\s*([^<\\n，。]+)|(?:获得随机奖励|获得|奖励)\\s*([^<\\n，。]+)"
        },
        "optional": true
      }
    ]
  },
  {
    "id": "discuz-ljdaka",
    "name": "Discuz ljdaka",
    "tag": "Discuz / GET",
    "group": "community",
    "type": "discuz-ljdaka",
    "description": "手机页入口预检；入口隐藏为 done；入口存在才提取 formhash 并执行 GET；执行后回手机页验证入口隐藏为 success。",
    "warnings": [
      "ljdaka GET 会实际触发打卡，测试前必须确认。",
      "入口隐藏判断必须基于 HTTP 正常响应，避免空白/异常页误判。"
    ],
    "steps": [
      {
        "type": "openPage",
        "name": "打开手机版状态页",
        "input": {
          "url": "/forum.php?mod=guide&view=hot&mobile=2"
        }
      },
      {
        "type": "matchStatus",
        "name": "判断手机页入口状态",
        "input": {
          "sourceStepId": "",
          "donePatterns": "absent:打卡签到\nabsent:每日签到",
          "pendingPatterns": "打卡签到\n每日签到",
          "failurePatterns": "请先登录\n插件不存在或已关闭"
        }
      },
      {
        "type": "extractVariable",
        "name": "提取 formhash",
        "input": {
          "variableName": "formhash",
          "sourceStepId": "",
          "pattern": "formhash=([A-Za-z0-9]+)|name=[\"\\']formhash[\"\\'][^>]*value=[\"\\']([^\"\\']+)[\"\\']"
        }
      },
      {
        "type": "httpRequest",
        "name": "执行 ljdaka GET",
        "input": {
          "method": "GET",
          "url": "/plugin.php?id=ljdaka:daka&action=msg&formhash={{formhash}}",
          "body": "",
          "headers": ""
        }
      },
      {
        "type": "verifyAfterAction",
        "name": "执行后回手机版验证",
        "input": {
          "verifyUrl": "/forum.php?mod=guide&view=hot&mobile=2",
          "donePatterns": "absent:打卡签到\nabsent:每日签到",
          "pendingPatterns": "打卡签到\n每日签到",
          "failurePatterns": "请先登录\n插件不存在或已关闭"
        }
      }
    ]
  },
  {
    "id": "discuz-zqlj-sign",
    "name": "Discuz zqlj_sign",
    "tag": "Discuz / signKey",
    "group": "community",
    "type": "discuz-zqlj-sign",
    "description": "入口页预检；未完成时提取 signKey 并执行 GET；执行后回入口页验证；最近奖励可为 0。",
    "warnings": [
      "sign={{signKey}} 是执行型 GET，测试前必须确认。",
      "QSXY 最近奖励 0 也应保留显示。"
    ],
    "steps": [
      {
        "type": "openPage",
        "name": "打开 zqlj_sign 入口",
        "input": {
          "url": "/plugin.php?id=zqlj_sign"
        }
      },
      {
        "type": "matchStatus",
        "name": "判断今日打卡状态",
        "input": {
          "sourceStepId": "",
          "donePatterns": "今日已打卡\n今天已打卡",
          "pendingPatterns": "立即打卡\n我要打卡\nsign=",
          "failurePatterns": "请先登录\n插件不存在或已关闭"
        }
      },
      {
        "type": "extractVariable",
        "name": "提取 signKey",
        "input": {
          "variableName": "signKey",
          "sourceStepId": "",
          "pattern": "[?&]sign=([A-Za-z0-9_-]+)"
        }
      },
      {
        "type": "httpRequest",
        "name": "执行 zqlj_sign GET",
        "input": {
          "method": "GET",
          "url": "/plugin.php?id=zqlj_sign&sign={{signKey}}",
          "body": "",
          "headers": ""
        }
      },
      {
        "type": "verifyAfterAction",
        "name": "执行后回入口验证",
        "input": {
          "verifyUrl": "/plugin.php?id=zqlj_sign",
          "donePatterns": "今日已打卡\n今天已打卡",
          "pendingPatterns": "立即打卡\n我要打卡\nsign=",
          "failurePatterns": "请先登录\n插件不存在或已关闭"
        }
      },
      {
        "type": "extractReward",
        "name": "提取最近奖励",
        "input": {
          "sourceStepId": "",
          "pattern": "最近奖励[：:]\\s*([0-9,.]+)"
        },
        "optional": true
      }
    ]
  },
  {
    "id": "phpwind-punch-privileged-post",
    "name": "phpwind punch 高权限 POST",
    "tag": "phpwind / privileged POST",
    "group": "community",
    "type": "phpwind-punch",
    "description": "/u.php 稳定页预检；card_old/连续N天为 done；未完成提取 verifyhash 后 privileged POST；执行后回 /u.php 验证为 success。",
    "warnings": [
      "class=\"card fr\" 是未打卡按钮，不是完成。",
      "privileged POST 为 L2 风险，执行前必须确认。",
      "当前威望是稳定页变量，不等于本次收益。"
    ],
    "steps": [
      {
        "type": "openPage",
        "name": "打开 /u.php 状态页",
        "input": {
          "url": "/u.php"
        }
      },
      {
        "type": "matchStatus",
        "name": "判断 phpwind 打卡状态",
        "input": {
          "sourceStepId": "",
          "donePatterns": "html:card_old\ntext:连续\\s*\\d+\\s*天打卡\ncss:.card_old",
          "pendingPatterns": "html:id=\"punch\"\ntext:每日打卡\ncss:#punch",
          "failurePatterns": "请先登录\n没有权限\n登录后可见\nCloudflare\nConnection timed out"
        }
      },
      {
        "type": "extractVariable",
        "name": "提取 verifyhash",
        "input": {
          "variableName": "verifyhash",
          "sourceStepId": "",
          "pattern": "var\\s+verifyhash\\s*=\\s*['\"]([^'\"]+)|verifyhash\\s*=\\s*['\"]([^'\"]+)"
        }
      },
      {
        "type": "httpRequest",
        "name": "执行 privileged POST",
        "input": {
          "method": "POST",
          "url": "/jobcenter.php?action=punch&verify={{verifyhash}}",
          "body": "step=2",
          "headers": "Content-Type: application/x-www-form-urlencoded; charset=UTF-8\nX-Requested-With: XMLHttpRequest"
        }
      },
      {
        "type": "verifyAfterAction",
        "name": "执行后回 /u.php 验证",
        "input": {
          "verifyUrl": "/u.php",
          "donePatterns": "html:card_old\ntext:连续\\s*\\d+\\s*天打卡\ncss:.card_old",
          "pendingPatterns": "html:id=\"punch\"\ntext:每日打卡\ncss:#punch",
          "failurePatterns": "请先登录\n没有权限\n失败\n错误"
        }
      }
    ]
  },
  {
    "id": "phpwind-punch-page-click",
    "name": "phpwind punch 页面点击",
    "tag": "phpwind / pageClick",
    "group": "community",
    "type": "phpwind-punch",
    "description": "兼容页面点击路线；适合没有确认后台 POST 的 phpwind 站点。",
    "warnings": [
      "pageClick 会真实点击页面按钮，测试前必须确认。"
    ],
    "steps": [
      {
        "type": "readCurrentPage",
        "name": "读取用户中心页面",
        "input": {
          "source": "currentDocument"
        }
      },
      {
        "type": "matchStatus",
        "name": "判断 phpwind 打卡状态",
        "input": {
          "sourceStepId": "",
          "donePatterns": "html:card_old\ntext:连续\\s*\\d+\\s*天打卡\ncss:.card_old",
          "pendingPatterns": "html:id=\"punch\"\ntext:每日打卡\ncss:#punch",
          "failurePatterns": "请先登录\n没有权限\n登录后可见\nCloudflare\nConnection timed out"
        }
      },
      {
        "type": "pageClick",
        "name": "点击每日打卡按钮",
        "input": {
          "selector": "#punch, .card.fr#punch",
          "delayMs": "1200"
        }
      },
      {
        "type": "readCurrentPage",
        "name": "读取点击后页面",
        "input": {
          "source": "currentDocument"
        }
      },
      {
        "type": "matchStatus",
        "name": "验证打卡完成状态",
        "input": {
          "sourceStepId": "",
          "donePatterns": "html:card_old\ntext:连续\\s*\\d+\\s*天打卡\ncss:.card_old",
          "absentPatterns": "css:#punch:not(.card_old)\nhtml:<span>每日打卡</span>",
          "pendingPatterns": "html:id=\"punch\"\ntext:每日打卡\ncss:#punch",
          "failurePatterns": "请先登录\n没有权限\n失败\n错误"
        }
      }
    ]
  },
  {
    "id": "wordpress-inn-ao-page-click",
    "name": "WordPress inn-ao 页面点击",
    "tag": "WordPress / pageClick",
    "group": "custom",
    "type": "wordpress-page-click",
    "description": "读取当前页面；登录按钮为失败信号；签到入口存在为 pending；点击后用户菜单存在且签到入口消失为 success。",
    "warnings": [
      "点击 #inn-nav__point-sign-daily 是执行型 pageClick，测试前必须确认。"
    ],
    "steps": [
      {
        "type": "readCurrentPage",
        "name": "读取登录后页面",
        "input": {
          "source": "currentDocument"
        }
      },
      {
        "type": "matchStatus",
        "name": "判断签到按钮状态",
        "input": {
          "sourceStepId": "",
          "donePatterns": "css:#inn-user-menu__container img[alt]\ncss:#inn-user-menu__container button\nhtml:inn-user-menu__container",
          "absentPatterns": "css:#inn-nav__point-sign-daily\nhtml:id=\"inn-nav__point-sign-daily\"\nhtml:title=\"签到\"",
          "pendingPatterns": "css:#inn-nav__point-sign-daily\nhtml:id=\"inn-nav__point-sign-daily\"\nhtml:title=\"签到\"\n签到",
          "failurePatterns": "css:.inn-sign__login-btn\n>登录<\n请先登录\n未登录\n需要登录\n验证码\nAccess Denied\nCloudflare"
        }
      },
      {
        "type": "pageClick",
        "name": "点击 inn-ao 签到按钮",
        "input": {
          "selector": "#inn-nav__point-sign-daily .inn-nav__point-sign-daily__btn, #inn-nav__point-sign-daily a[title=\"签到\"]",
          "delayMs": "1500"
        }
      },
      {
        "type": "readCurrentPage",
        "name": "读取点击后页面",
        "input": {
          "source": "currentDocument"
        }
      },
      {
        "type": "matchStatus",
        "name": "验证签到结果",
        "input": {
          "sourceStepId": "",
          "donePatterns": "css:#inn-user-menu__container img[alt]\ncss:#inn-user-menu__container button\nhtml:inn-user-menu__container\n签到成功\n获得\n积分\n经验",
          "absentPatterns": "css:#inn-nav__point-sign-daily\nhtml:id=\"inn-nav__point-sign-daily\"\nhtml:title=\"签到\"",
          "pendingPatterns": "css:#inn-nav__point-sign-daily\nhtml:id=\"inn-nav__point-sign-daily\"\nhtml:title=\"签到\"\n签到",
          "failurePatterns": "css:.inn-sign__login-btn\n>登录<\n请先登录\n登录后\n验证码\n失败\n错误"
        }
      },
      {
        "type": "extractReward",
        "name": "提取签到奖励",
        "input": {
          "sourceStepId": "",
          "pattern": "(?:获得|奖励|积分|经验)\\s*([^<\\n，。]+)"
        },
        "optional": true
      }
    ]
  },
  {
    "id": "generic-get-action",
    "name": "通用执行型 GET",
    "tag": "通用 / GET",
    "group": "custom",
    "type": "generic-get-action",
    "description": "先读稳定状态页，未完成时执行 GET，执行后回稳定页验证。",
    "warnings": [
      "执行型 GET 可能真实改变账号状态，测试前必须确认。"
    ],
    "steps": [
      {
        "type": "openPage",
        "name": "打开状态页",
        "input": {
          "url": "/"
        }
      },
      {
        "type": "matchStatus",
        "name": "判断当前状态",
        "input": {
          "sourceStepId": "",
          "donePatterns": "已完成\n今日已完成\n签到已得",
          "pendingPatterns": "未完成\n未签到\n立即签到",
          "failurePatterns": "请先登录\n验证码错误\n权限不足"
        }
      },
      {
        "type": "httpRequest",
        "name": "执行 GET 动作",
        "input": {
          "method": "GET",
          "url": "/TODO-action-path",
          "body": "",
          "headers": ""
        }
      },
      {
        "type": "verifyAfterAction",
        "name": "执行后验证",
        "input": {
          "verifyUrl": "/",
          "donePatterns": "已完成\n签到成功\n今日已完成",
          "pendingPatterns": "未完成\n未签到\n立即签到",
          "failurePatterns": "验证码错误\n请先登录"
        }
      },
      {
        "type": "extractReward",
        "name": "从稳定页提取奖励",
        "input": {
          "sourceStepId": "",
          "pattern": "(?:获得|奖励|签到已得)\\s*([^<\\n，。]+)"
        },
        "optional": true
      }
    ]
  },
  {
    "id": "generic-page-click",
    "name": "通用页面点击",
    "tag": "通用 / pageClick",
    "group": "custom",
    "type": "generic-page-click",
    "description": "读取当前页面状态，未完成时点击页面按钮，点击后重新读取页面验证。",
    "warnings": [
      "pageClick 会真实点击页面按钮，测试前必须确认。"
    ],
    "steps": [
      {
        "type": "readCurrentPage",
        "name": "读取当前页面",
        "input": {
          "source": "currentDocument"
        }
      },
      {
        "type": "matchStatus",
        "name": "判断是否存在入口",
        "input": {
          "sourceStepId": "",
          "donePatterns": "今日已签到\n已签到\n签到成功",
          "pendingPatterns": "title=\"签到\"\n签到\nsign-daily\ndaily-sign\npoint-sign",
          "failurePatterns": "请先登录\n登录\n验证码\nAccess Denied\nCloudflare"
        }
      },
      {
        "type": "pageClick",
        "name": "点击按钮",
        "input": {
          "selector": "a[title=\"签到\"], button[title=\"签到\"], .sign-daily, .daily-sign, .point-sign",
          "delayMs": "1200"
        }
      },
      {
        "type": "readCurrentPage",
        "name": "读取点击后页面",
        "input": {
          "source": "currentDocument"
        }
      },
      {
        "type": "matchStatus",
        "name": "验证点击后结果",
        "input": {
          "sourceStepId": "",
          "donePatterns": "签到成功\n今日已签到\n已签到\n获得\n积分\n经验\n连续签到",
          "pendingPatterns": "title=\"签到\"\n签到\nsign-daily\ndaily-sign\npoint-sign",
          "failurePatterns": "请先登录\n登录后\n验证码\n失败\n错误"
        }
      },
      {
        "type": "extractReward",
        "name": "从稳定页提取奖励",
        "input": {
          "sourceStepId": "",
          "pattern": "(?:获得|奖励|积分|经验)\\s*([^<\\n，。]+)"
        },
        "optional": true
      }
    ]
  },
  {
    "id": "generic-token-submit",
    "name": "通用 token/formhash POST",
    "tag": "通用 / POST",
    "group": "custom",
    "type": "generic-token-submit",
    "description": "状态页提取 token/formhash，未完成时 POST，执行后回稳定页验证。",
    "warnings": [
      "POST 是高风险执行型步骤，必须确认。",
      "不要只看 POST 返回就判成功。"
    ],
    "steps": [
      {
        "type": "openPage",
        "name": "打开状态页",
        "input": {
          "url": "/"
        }
      },
      {
        "type": "extractVariable",
        "name": "提取 token/formhash",
        "input": {
          "variableName": "token",
          "sourceStepId": "",
          "pattern": "name=[\"\\'](?:formhash|token|csrf)[\"\\'][^>]*value=[\"\\']([^\"\\']+)[\"\\']"
        }
      },
      {
        "type": "matchStatus",
        "name": "判断当前状态",
        "input": {
          "sourceStepId": "",
          "donePatterns": "已完成\n已签到\n今日已完成",
          "pendingPatterns": "未完成\n未签到\n立即签到",
          "failurePatterns": "请先登录\n验证码错误\n权限不足"
        }
      },
      {
        "type": "httpRequest",
        "name": "执行 POST 提交",
        "input": {
          "method": "POST",
          "url": "/TODO-submit-path",
          "body": "token={{token}}",
          "headers": ""
        }
      },
      {
        "type": "verifyAfterAction",
        "name": "执行后验证",
        "input": {
          "verifyUrl": "/",
          "donePatterns": "已完成\n签到成功\n今日已完成",
          "pendingPatterns": "未完成\n未签到\n立即签到",
          "failurePatterns": "验证码错误\n请先登录"
        }
      }
    ]
  }
];

  function zeroSlugifyOptionId(value, fallback) {
    const raw = String(value || '').trim();
    const base = raw || String(fallback || '').trim() || 'custom';
    const ascii = base.normalize ? base.normalize('NFKD').replace(/[\u0300-\u036f]/g, '') : base;
    const slug = ascii.toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
    let hash = 0;
    for (let i = 0; i < base.length; i += 1) hash = ((hash << 5) - hash + base.charCodeAt(i)) | 0;
    return slug || `custom-${Math.abs(hash).toString(36).slice(0, 8)}`;
  }

  function zeroBuiltinValueSet(options) {
    return new Set((options || []).map(item => String(item.value || '')).filter(Boolean));
  }

  function normalizeZeroOptionEntry(entry, kind) {
    const item = entry && typeof entry === 'object' && !Array.isArray(entry) ? entry : {};
    const name = String(item.name || item.label || '').trim();
    let id = String(item.id || item.value || item.key || '').trim();
    if (!id) id = zeroSlugifyOptionId(name, kind || 'custom');
    if (!id || id === 'custom') return null;
    return {
      id,
      value: id,
      name: name || id,
      label: name || id,
      kind: kind || String(item.kind || ''),
      source: String(item.source || 'user'),
      type: String(item.type || ''),
      group: String(item.group || ''),
      tag: String(item.tag || '用户'),
      description: String(item.description || ''),
      warnings: Array.isArray(item.warnings) ? item.warnings.map(String) : [],
      steps: Array.isArray(item.steps) ? item.steps.map(normalizeZeroStep) : [],
      createdAt: Number(item.createdAt || Date.now()) || Date.now(),
      updatedAt: Number(item.updatedAt || item.createdAt || Date.now()) || Date.now()
    };
  }

  function normalizeZeroOptionLibrary(lib) {
    const raw = lib && typeof lib === 'object' && !Array.isArray(lib) ? lib : {};
    const builtinGroups = zeroBuiltinValueSet(ZERO_GROUP_OPTIONS);
    const builtinTypes = zeroBuiltinValueSet(ZERO_TYPE_OPTIONS);
    const builtinTemplates = new Set(ZERO_RULE_TEMPLATES.map(t => String(t.id || '')));
    const uniq = (list, kind, denied) => {
      const map = new Map();
      (Array.isArray(list) ? list : []).forEach(entry => {
        const item = normalizeZeroOptionEntry(entry, kind);
        if (!item || (denied && denied.has(item.id))) return;
        map.set(item.id, item);
      });
      return Array.from(map.values()).sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'zh-CN'));
    };
    return {
      groups: uniq(raw.groups, 'group', builtinGroups),
      types: uniq(raw.types, 'type', builtinTypes),
      templates: uniq(raw.templates, 'template', builtinTemplates)
    };
  }

  function readStoredZeroOptionLibrary() {
    return normalizeZeroOptionLibrary(Store.get('zeroOptionLibrary', {}) || {});
  }

  function zeroUserGroups() {
    return normalizeZeroOptionLibrary(state.zeroOptionLibrary || {}).groups;
  }

  function zeroUserTypes() {
    return normalizeZeroOptionLibrary(state.zeroOptionLibrary || {}).types;
  }

  function zeroUserTemplates() {
    return normalizeZeroOptionLibrary(state.zeroOptionLibrary || {}).templates;
  }

  function zeroGroupOptions() {
    const custom = ZERO_GROUP_OPTIONS.find(item => item.value === 'custom') || { value: 'custom', label: t('groupCustom') };
    const builtins = ZERO_GROUP_OPTIONS.filter(item => item.value !== 'custom');
    const map = new Map();
    builtins.forEach(item => map.set(item.value, Object.assign({}, item, { source: 'builtin' })));
    zeroUserGroups().forEach(item => map.set(item.id, { value: item.id, label: item.name, source: 'user' }));
    const arr = Array.from(map.values());
    arr.push(custom);
    return arr;
  }

  function zeroIsKnownGroup(value) {
    const v = String(value || '');
    return zeroGroupOptions().some(item => item.value === v && v !== 'custom');
  }

  function zeroTypeOptions() {
    const custom = ZERO_TYPE_OPTIONS.find(item => item.value === 'custom') || { value: 'custom', label: t('groupCustom') };
    const builtins = ZERO_TYPE_OPTIONS.filter(item => item.value !== 'custom');
    const map = new Map();
    builtins.forEach(item => map.set(item.value, Object.assign({}, item, { source: 'builtin' })));
    zeroUserTypes().forEach(item => map.set(item.id, { value: item.id, label: item.name, source: 'user' }));
    const arr = Array.from(map.values());
    arr.push(custom);
    return arr;
  }

  function zeroIsKnownType(value) {
    const v = String(value || '');
    return zeroTypeOptions().some(item => item.value === v && v !== 'custom');
  }

  function zeroAllRuleTemplates() {
    const map = new Map();
    ZERO_RULE_TEMPLATES.forEach(tpl => map.set(tpl.id, Object.assign({}, tpl, { source: 'builtin' })));
    zeroUserTemplates().forEach(item => {
      map.set(item.id, {
        id: item.id,
        name: item.name,
        tag: item.tag || t('tplTagUser'),
        group: item.group || 'custom',
        type: item.type || 'custom',
        description: item.description || '用户保存的配置向导草稿模板。',
        warnings: item.warnings || ['用户模板只填充草稿步骤，不会自动访问站点或执行。'],
        steps: item.steps || [],
        source: 'user'
      });
    });
    return Array.from(map.values());
  }


  function zeroTemplateById(id) {
    return zeroAllRuleTemplates().find(tpl => tpl.id === id) || null;
  }

  function zeroGroupLabel(value, customName) {
    const v = String(value || '');
    const found = zeroGroupOptions().find(item => item.value === v);
    if (found) return found.label;
    if (customName) return customName;
    return v || t('groupCustom');
  }

  function zeroTypeLabel(value) {
    const found = zeroTypeOptions().find(item => item.value === value);
    return found ? found.label : (value || t('groupCustom'));
  }

  function zeroDeriveDomain(baseUrl) {
    const raw = String(baseUrl || '').trim();
    if (!raw) return '';
    try { return new URL(raw).hostname; }
    catch (err) {
      try { return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).hostname; }
      catch (err2) { return ''; }
    }
  }

  function zeroDefaultTemplateForType(type) {
    const t = String(type || 'custom');
    const tpl = zeroAllRuleTemplates().find(item => item.type === t);
    return tpl ? tpl.id : 'blank';
  }

  function zeroStepTypeLabel(type) {
    const found = ZERO_STEP_TYPES.find(item => item.value === type);
    return found ? found.label : (type || t('unknownStep'));
  }

  function zeroDefaultDraft() {
    const ts = Date.now();
    return {
      id: generateId('draft'),
      name: t('newSiteDraft'),
      baseUrl: location.origin || '',
      domain: location.hostname || '',
      domainMode: 'auto',
      group: 'community',
      groupName: t('groupCommunity'),
      customGroupName: '',
      customGroupId: '',
      type: 'custom',
      typeLabel: t('groupCustom'),
      customTypeName: '',
      customTypeId: '',
      templateId: 'blank',
      templateName: '',
      createdAt: ts,
      updatedAt: ts,
      steps: [],
      diagnostics: { riskLevel: 'low', sideEffect: false, warnings: [] }
    };
  }

  function normalizeZeroStep(step) {
    const input = step && typeof step.input === 'object' && !Array.isArray(step.input) ? step.input : {};
    const type = (step && step.type) || 'openPage';
    const risk = analyzeZeroStepRisk({ type, input, readOnly: step && step.readOnly, sideEffect: step && step.sideEffect });
    return {
      id: String(step && step.id || generateId('step')),
      name: String(step && step.name || zeroStepTypeLabel(type)),
      type,
      readOnly: risk.readOnly,
      sideEffect: risk.sideEffect,
      sideEffectType: risk.sideEffectType,
      sideEffectLabel: risk.sideEffectLabel,
      riskLevel: risk.riskLevel,
      riskReasons: Array.isArray(risk.riskReasons) ? risk.riskReasons : [],
      requiresCapabilities: Array.isArray(risk.requiresCapabilities) ? risk.requiresCapabilities : [],
      input: Object.assign({}, input),
      lastTest: step && step.lastTest || null,
      createdAt: Number(step && step.createdAt) || Date.now(),
      updatedAt: Number(step && step.updatedAt) || Date.now()
    };
  }

  function normalizeConfigDraft(draft) {
    const d = Object.assign(zeroDefaultDraft(), draft || {});
    d.id = String(d.id || generateId('draft'));
    d.name = String(d.name || t('newSiteDraft'));
    d.baseUrl = String(d.baseUrl || '');
    d.domainMode = ['auto', 'manual'].includes(String(d.domainMode || 'auto')) ? String(d.domainMode || 'auto') : 'auto';
    d.domain = d.domainMode === 'auto' ? zeroDeriveDomain(d.baseUrl) : String(d.domain || zeroDeriveDomain(d.baseUrl));
    d.group = String(d.group || 'community');
    d.customGroupName = String(d.customGroupName || '');
    d.customGroupId = String(d.customGroupId || '');
    if (!zeroIsKnownGroup(d.group)) {
      if (!d.customGroupId) d.customGroupId = String(d.group || 'custom');
      if (!d.customGroupName) d.customGroupName = String(d.groupName || t('groupCustom'));
    }
    d.groupName = zeroGroupLabel(d.group, d.customGroupName);
    d.type = String(d.type || 'custom');
    d.typeLabel = String(d.typeLabel || zeroTypeLabel(d.type));
    d.customTypeName = String(d.customTypeName || '');
    d.customTypeId = String(d.customTypeId || '');
    if (!zeroIsKnownType(d.type)) {
      if (!d.customTypeId) d.customTypeId = String(d.type || 'custom');
      if (!d.customTypeName) d.customTypeName = String(d.typeLabel || t('groupCustom'));
      d.typeLabel = d.customTypeName;
    } else {
      d.typeLabel = zeroTypeLabel(d.type);
    }
    d.templateId = String(d.templateId || zeroDefaultTemplateForType(d.type));
    d.templateName = String(d.templateName || (zeroTemplateById(d.templateId) && zeroTemplateById(d.templateId).name) || '');
    d.steps = Array.isArray(d.steps) ? d.steps.map(normalizeZeroStep) : [];
    d.fingerprintSource = ['current-dom', 'base-url'].includes(String(d.fingerprintSource || 'current-dom')) ? String(d.fingerprintSource || 'current-dom') : 'current-dom';
    d.fingerprint = d.fingerprint && typeof d.fingerprint === 'object' && !Array.isArray(d.fingerprint) ? d.fingerprint : null;
    d.diagnostics = zeroDraftDiagnostics(d);
    return d;
  }

  function normalizeConfigDrafts(list) {
    return (Array.isArray(list) ? list : []).map(normalizeConfigDraft).filter(d => d.id);
  }

  function scoreConfigDraftList(list) {
    const normalized = normalizeConfigDrafts(list || []);
    let updatedAt = 0;
    normalized.forEach(d => { updatedAt = Math.max(updatedAt, Number(d.updatedAt || d.createdAt || 0) || 0); });
    return { list: normalized, count: normalized.length, updatedAt, jsonLength: Store.jsonLength(normalized) };
  }

  function readStoredConfigDrafts() {
    const sources = Store.readSources('configDrafts', []);
    const candidates = [];
    if (sources.gm.exists && sources.gm.valid && Array.isArray(sources.gm.value)) {
      const score = scoreConfigDraftList(sources.gm.value);
      candidates.push(Object.assign({ source: 'gm', storedAt: Number(sources.gm.storedAt || 0) || 0 }, score));
    }
    if (sources.local.exists && sources.local.valid && Array.isArray(sources.local.value)) {
      const score = scoreConfigDraftList(sources.local.value);
      candidates.push(Object.assign({ source: 'localStorage', storedAt: Number(sources.local.storedAt || 0) || 0 }, score));
    }
    if (!candidates.length) return [];
    candidates.sort((a, b) => (b.storedAt - a.storedAt) || (b.updatedAt - a.updatedAt) || (b.count - a.count) || (b.jsonLength - a.jsonLength));
    return candidates[0].list;
  }

  function saveConfigDrafts() {
    state.configDrafts = normalizeConfigDrafts(state.configDrafts || []);
    Store.set('configDrafts', state.configDrafts);
    Store.set('activeConfigDraftId', state.activeConfigDraftId || '');
    return verifyConfigDraftSaved(state.activeConfigDraftId || (state.configDrafts[0] && state.configDrafts[0].id));
  }

  function verifyConfigDraftSaved(draftId) {
    const list = readStoredConfigDrafts();
    if (!draftId) return Array.isArray(list);
    return list.some(d => String(d.id) === String(draftId));
  }

  function getActiveConfigDraft() {
    state.configDrafts = normalizeConfigDrafts(state.configDrafts || []);
    let draft = state.configDrafts.find(d => d.id === state.activeConfigDraftId);
    if (!draft && state.configDrafts.length) {
      draft = state.configDrafts[0];
      state.activeConfigDraftId = draft.id;
    }
    return draft || null;
  }

  function zeroSuspiciousGetUrl(url) {
    const text = String(url || '').toLowerCase();
    return /attendance\.php/.test(text) || /operation=qiandao/.test(text) || /action=(msg|sign|qiandao|daka)/.test(text) || /[?&]sign=/.test(text) || /(?:^|[/?&=:_-])(qiandao|daka|punch)(?:$|[/?&=:_-])/.test(text);
  }

  function zeroStepRiskReasons(type, method, url, body, headersText) {
    const reasons = [];
    const lowerUrl = String(url || '').toLowerCase();
    const lowerBody = String(body || '').toLowerCase();
    const lowerHeaders = String(headersText || '').toLowerCase();
    if (method !== 'GET') reasons.push(t('reasonMethodSubmits', { method: method }));
    if (zeroSuspiciousGetUrl(url)) reasons.push(t('reasonUrlLooksAction'));
    if (/formhash|token|csrf|signkey/.test(lowerUrl + ' ' + lowerBody)) reasons.push(t('reasonHasSubmitCreds'));
    if (/plugin\.php|attendance\.php|qiandao|daka|punch|sign/.test(lowerUrl)) reasons.push(t('reasonPathKeyword'));
    if (/cookie|authorization|x-csrf|x-requested-with/.test(lowerHeaders)) reasons.push(t('reasonAuthHeaders'));
    if (type === 'pageClick') reasons.push(t('reasonRealClick'));
    if (type === 'trustedScript' || type === 'pageScript') reasons.push(t('reasonScriptContext'));
    return Array.from(new Set(reasons));
  }

  function zeroRiskCapabilities(type, method, sideEffect) {
    const caps = [];
    if (type === 'httpRequest' || type === 'openPage') caps.push('gmRequest');
    if (method !== 'GET') caps.push('submit');
    if (type === 'pageClick') caps.push('pageClick');
    if (type === 'trustedScript' || type === 'pageScript') caps.push(type);
    if (sideEffect) caps.push('sideEffectConfirm');
    return Array.from(new Set(caps));
  }

  function analyzeZeroStepRisk(step) {
    const type = String(step && step.type || 'openPage');
    const input = step && step.input || {};
    const method = String(input.method || 'GET').toUpperCase();
    const url = String(input.url || input.verifyUrl || '');
    const body = String(input.body || '');
    const headersText = String(input.headers || '');
    let sideEffect = false;
    let sideEffectType = 'none';
    let sideEffectLabel = t('riskReadOnly2');
    let riskLevel = 'low';
    let readOnly = true;
    if (type === 'httpRequest') {
      if (method !== 'GET') {
        sideEffect = true;
        sideEffectType = method === 'POST' ? 'post' : method.toLowerCase();
        sideEffectLabel = t('riskSideEffectMethod', { method: method });
        riskLevel = ['DELETE', 'PUT', 'PATCH'].includes(method) ? 'high' : 'high';
        readOnly = false;
      } else if (zeroSuspiciousGetUrl(url)) {
        sideEffect = true;
        sideEffectType = 'get';
        sideEffectLabel = t('riskLikelyGet');
        riskLevel = 'medium';
        readOnly = false;
      } else {
        sideEffectLabel = t('riskReadOnlyGet');
      }
    } else if (type === 'openPage' && zeroSuspiciousGetUrl(url)) {
      sideEffect = true;
      sideEffectType = 'get';
      sideEffectLabel = t('riskLikelyGet');
      riskLevel = 'medium';
      readOnly = false;
    } else if (type === 'pageClick') {
      sideEffect = true; sideEffectType = 'pageClick'; sideEffectLabel = t('riskSideEffectClick'); riskLevel = 'high'; readOnly = false;
    } else if (type === 'verifyAfterAction') {
      sideEffect = false; sideEffectType = 'none'; sideEffectLabel = t('riskVerifyAfter'); riskLevel = 'low'; readOnly = true;
    } else if (type === 'readCurrentPage' || type === 'extractVariable' || type === 'matchStatus' || type === 'extractReward') {
      sideEffectLabel = t('riskReadOnlyTest');
    }
    const reasons = zeroStepRiskReasons(type, method, url, body, headersText);
    const requiresCapabilities = zeroRiskCapabilities(type, method, sideEffect);
    return { sideEffect, sideEffectType, sideEffectLabel, riskLevel, readOnly, riskReasons: reasons, requiresCapabilities };
  }

  function zeroDraftDiagnostics(draft) {
    const steps = Array.isArray(draft && draft.steps) ? draft.steps.map(normalizeZeroStep) : [];
    const sideEffects = steps.filter(s => s.sideEffect);
    const warnings = [];
    if (!draft || !String(draft.name || '').trim()) warnings.push(t('draftNoName'));
    if (!draft || !String(draft.baseUrl || '').trim()) warnings.push(t('draftNoBaseUrl'));
    if (!steps.length) warnings.push(t('draftNoSteps'));
    if (!steps.some(s => s.type === 'matchStatus')) warnings.push(t('draftNoMatchStep'));
    if (sideEffects.length && !steps.some(s => s.type === 'verifyAfterAction')) warnings.push(t('draftNoVerifyAfter'));
    const riskLevel = sideEffects.some(s => s.riskLevel === 'high') ? 'high' : sideEffects.length ? 'medium' : 'low';
    return { riskLevel, sideEffect: !!sideEffects.length, warnings, sideEffectCount: sideEffects.length };
  }

  function zeroSplitPatternLine(line) {
    const raw = String(line == null ? '' : line).trim();
    if (!raw) return [];
    const parts = [];
    let start = 0;
    let square = 0;
    let curly = 0;
    let paren = 0;
    let escaped = false;
    for (let i = 0; i < raw.length; i += 1) {
      const ch = raw[i];
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === '[') square += 1;
      else if (ch === ']' && square > 0) square -= 1;
      else if (ch === '{') curly += 1;
      else if (ch === '}' && curly > 0) curly -= 1;
      else if (ch === '(') paren += 1;
      else if (ch === ')' && paren > 0) paren -= 1;
      else if ((ch === ',' || ch === '，') && square === 0 && curly === 0 && paren === 0) {
        const item = raw.slice(start, i).trim();
        if (item) parts.push(item);
        start = i + 1;
      }
    }
    const tail = raw.slice(start).trim();
    if (tail) parts.push(tail);
    return parts;
  }

  function zeroPatterns(value) {
    const out = [];
    const pushText = item => {
      const raw = String(item == null ? '' : item);
      raw.split(/\n|\|/).forEach(line => zeroSplitPatternLine(line).forEach(part => out.push(part)));
    };
    if (Array.isArray(value)) {
      value.forEach(item => {
        if (Array.isArray(item)) item.forEach(pushText);
        else pushText(item);
      });
    } else {
      pushText(value);
    }
    return out;
  }

  function zeroPatternLooksRegex(pattern) {
    const raw = String(pattern || '').trim();
    if (!raw) return false;
    const lower = raw.toLowerCase();
    if (lower.startsWith('regex:')) return true;
    if (raw.startsWith('/') && raw.lastIndexOf('/') > 0) return true;
    return /\\[dDsSwW]|\\s|\\d|\[[^\]]*(?:0-9|\\d|\d)[^\]]*\]|\{\d+(?:,\d*)?\}/.test(raw);
  }

  function zeroPatternLooksHtml(pattern) {
    const p = String(pattern || '');
    return /(?:id|class|title|href|src|data-[\w-]+)\s*=/.test(p) || /<[^>]+>/.test(p) || /[#.]?[A-Za-z0-9_-]+__/.test(p) || p.includes('</') || p.includes('/>');
  }

  function isZeroBasicSelectId(id) {
    return ['sfe-zero-domain-mode', 'sfe-zero-group', 'sfe-zero-type', 'sfe-zero-template'].includes(String(id || ''));
  }

  function zeroSyncBasicSelectDirect(select, options = {}) {
    if (!select || !isZeroBasicSelectId(select.id)) return false;
    const draft = getActiveConfigDraft();
    if (!draft) return false;
    const value = String(select.value || '').trim();

    // Always preserve ordinary text fields that may have been edited before the
    // select was changed. This direct path is intentionally scoped to the zero
    // config basic form and does not touch formal site run state.
    const read = id => String(document.getElementById(id)?.value || '').trim();
    const nameValue = read('sfe-zero-name');
    const baseValue = read('sfe-zero-base-url');
    if (nameValue) draft.name = nameValue;
    if (baseValue) draft.baseUrl = baseValue;

    if (draft.domainMode === 'auto') draft.domain = zeroDeriveDomain(draft.baseUrl);
    else draft.domain = read('sfe-zero-domain') || draft.domain || zeroDeriveDomain(draft.baseUrl);
    draft.updatedAt = Date.now();
    draft.diagnostics = zeroDraftDiagnostics(draft);
    const ok = saveConfigDrafts();
    if (options.render) render();
    if (options.toast) showToast(ok ? t('draftSaved', { name: draft.name }) : t('draftSaveReadFailed'));
    return true;
  }

  function managementFeatureRegistry() {
    const siteCount = state.sites.length;
    const enabledCount = (state.sites || []).filter(s => s.enabled !== false).length;
    const logCount = (state.logs || []).length;
    const historyCount = (Array.isArray(state.history) ? state.history : []).length;
    const plan = (state.settings && state.settings.runPlan) || {};
    // v4.5.93: 原判 'group' / 'site'（单数），实际取值是 'groups' / 'sites'（复数，
    // 见 renderRunPlan 的 radio value）—— 两分支从不命中，角标直接显示原始值。
    // 另 '全部站点' 为硬编码中文，与 4.5.78 统一后的「全部」不一致且切英文不变。
    // 不直接调 planLabel()：它在 groups/sites 下会拼出全部名称（如「OurBits + HDSky + …」），
    // 角标容纳不下，故保留计数形式，仅令类型判断与 i18n 与之同源。
    const planTag = planScopeLabel(14);
    return [
      { id: 'global-discovery', icon: sfeIcon('discovery'), title: t('globalDiscovery'), group: 'settings', order: 10, tag: t('nSearchable', { n: siteCount + logCount + historyCount }), enabled: true },
      { id: 'run-plan', icon: sfeIcon('plan'), title: t('runPlans'), group: 'settings', order: 20, tag: planTag, enabled: true },
      { id: 'site-manage', icon: sfeIcon('globe'), title: t('siteManagement'), group: 'settings', order: 30, tag: `${enabledCount}/${siteCount} 启用`, enabled: true },
      { id: 'data', icon: sfeIcon('tools'), title: t('dataManagement'), group: 'settings', order: 70, tag: t('schemaTag'), enabled: true },
      { id: 'logs', icon: sfeIcon('logs'), title: t('logsAndHistory'), group: 'settings', order: 80, tag: t('nLogs', { n: logCount }), enabled: true },
      { id: 'appearance', icon: sfeIcon('palette'), title: t('appearanceLanguage'), group: 'settings', order: 90, tag: appearanceThemeLabel(getAppearanceSettings().theme), enabled: true },
      { id: 'advanced', icon: sfeIcon('warning'), title: t('advancedCapabilities'), group: 'settings', order: 100, tag: t('highRisk'), enabled: true }
    ];
  }

  function renderManage() {
    const modules = managementFeatureRegistry()
      .filter(item => item && item.enabled !== false)
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map(item => renderModuleCard(item.icon, item.title, item.id, item.tag))
      .join('');
    return `
      <div class="sfe-page-title"><button class="sfe-icon" data-action="home" aria-label="${escapeHtml(t('back'))}">${sfeIcon('back')}</button><span>${escapeHtml(t('managementCenter'))}</span></div>
      ${modules}
      <div class="sfe-card sfe-card-summary"><div class="sfe-muted">${escapeHtml(APP.name)} v${escapeHtml(APP.version)}</div></div>
    `;
  }

  function renderAdvancedCapabilities() {
    const cfg = getAdvancedSettings();
    return `
      <div class="sfe-page-title"><button class="sfe-icon" data-action="back" aria-label="${escapeHtml(t('back'))}">${sfeIcon('back')}</button><span>${escapeHtml(t('advancedCapabilities'))}</span></div>
      <div class="sfe-card sfe-card-risk sfe-detail-card sfe-detail-risk sfe-risk-card is-l4">
        <div class="sfe-detail-head"><div class="sfe-detail-title">${t('advScriptStepPerm')}</div><span class="sfe-tag side-effect">${t('advHighRisk')}</span></div>
        <div class="sfe-permission-list">${renderPermissionRows(['pageScript', 'trustedScript'])}</div>
        <div class="sfe-choice-group">
          ${renderChoiceLine({ id: 'sfe-adv-page-script', checked: cfg.allowPageScript, label: t('allowPageScriptLabel'), help: t('allowPageScriptDesc') })}
          ${renderChoiceLine({ id: 'sfe-adv-trusted-script', checked: cfg.allowTrustedScript, label: t('allowTrustedScriptLabel'), help: t('allowTrustedScriptDesc') })}
          ${renderChoiceLine({ id: 'sfe-adv-import-warning', checked: cfg.warnOnImportScriptConfig !== false, label: t('warnScriptImportLabel'), help: t('warnScriptImportDesc') })}
        </div>
      </div>
      <div class="sfe-card sfe-card-action sfe-detail-card sfe-detail-action">
        <div class="sfe-detail-head"><div class="sfe-detail-title">${t('advPermActions')}</div><span class="sfe-tag">${t('advLocalOnly')}</span></div>
        ${renderDial([
          { dialAction: 'save-advanced-settings', label: escapeHtml(t('saveSettings')) },
          { dialAction: 'reset-advanced-settings', cls: 'danger', label: escapeHtml(t('resetDefaults')) }
        ])}
        <div class="sfe-muted" style="margin-top:10px;">${t('advSaveResetNote')}</div>
      </div>
    `;
  }

  function renderAppearanceSettings() {
    const cfg = getAppearanceSettings();
    const themeBody = renderSelectField('sfe-appearance-theme', t('theme'), [
      { value: 'system', label: t('followSystem') },
      { value: 'dark', label: t('darkTheme') },
      { value: 'light', label: t('lightTheme') }
    ], cfg.theme === 'auto' ? 'system' : cfg.theme);
    const languageBody = renderSelectField('sfe-appearance-language', t('language'), [
      { value: 'zh-CN', label: t('simplifiedChinese') },
      { value: 'en-US', label: t('english') },
      { value: 'auto', label: t('followBrowser') }
    ], cfg.language);
    return `
      <div class="sfe-page-title"><button class="sfe-icon" data-action="back" aria-label="${escapeHtml(t('back'))}">${sfeIcon('back')}</button><span>${escapeHtml(t('appearanceLanguage'))}</span></div>
      <div class="sfe-card sfe-card-action">
        ${themeBody}
        ${languageBody}
        ${renderDial([
          { dialAction: 'save-appearance-settings', label: escapeHtml(t('saveSettings')) },
          { dialAction: 'reset-appearance-settings', cls: 'danger', label: escapeHtml(t('resetDefaults')) }
        ])}
      </div>
    `;
  }

  function renderRunPlan() {
    const plan = state.settings.runPlan;
    const groups = getGroups();
    return `
      <div class="sfe-page-title"><button class="sfe-icon" data-action="back" aria-label="${escapeHtml(t('back'))}">${sfeIcon('back')}</button><span>${escapeHtml(t('runPlans'))}</span></div>
      <div class="sfe-card sfe-form-card">
        <div class="sfe-form-section no-border">
          <div class="sfe-row" style="align-items:center;gap:8px;margin-bottom:8px;">
            <div class="sfe-form-section-title" style="flex:1;min-width:0;margin-bottom:0;">${escapeHtml(t('defaultRunScope'))}</div>
            <button class="sfe-btn small" data-action="invert-plan-selection">${escapeHtml(t('invertSelection'))}</button>
          </div>
          <div class="sfe-choice-group">
            ${renderChoiceLine({ type: 'radio', name: 'sfe-plan-type', value: 'all', checked: plan.type === 'all', label: t('allEnabledSites') })}
            ${renderPlanScopeSection({
              value: 'groups',
              checked: plan.type === 'groups',
              label: t('selectedGroups'),
              body: `<div class="sfe-choice-group">${groups.map(g => renderChoiceLine({ className: 'sfe-plan-group', value: g.id, checked: (plan.groupIds || []).includes(g.id), label: g.name, disabled: plan.type !== 'groups' })).join('') || `<div class="sfe-muted">${escapeHtml(t('noGroups'))}</div>`}</div>`
            })}
            ${renderPlanScopeSection({
              value: 'sites',
              checked: plan.type === 'sites',
              label: t('selectedSites'),
              body: `<div class="sfe-choice-group">${orderedSites().map(site => renderChoiceLine({ className: 'sfe-plan-site', value: site.id, checked: (plan.siteIds || []).includes(site.id), label: site.name, disabled: plan.type !== 'sites' })).join('') || `<div class="sfe-muted">${escapeHtml(t('noSites'))}</div>`}</div>`
            })}
          </div>
        </div>
        <div class="sfe-form-section">
          <div class="sfe-plan-inline-list">
            ${renderInputField({ id: 'sfe-plan-interval', type: 'number', min: 0, max: 60000, value: plan.intervalMs, label: t('runIntervalMs'), className: 'sfe-plan-inline-row' })}
            ${renderFormField({
              id: 'sfe-plan-manual-verify-action',
              label: t('manualVerifyBehavior'),
              className: 'sfe-plan-inline-row',
              control: `<div class="sfe-select-shell"><select id="sfe-plan-manual-verify-action" class="sfe-select">${renderSelectOptions([
                { value: 'mark-and-continue', label: t('markVerifyContinue') },
                { value: 'pause-and-wait', label: t('pauseAndWait') }
              ], plan.manualVerifyAction)}</select></div>`
            })}
          </div>
          ${renderDial([
            { dialAction: 'save-plan', label: escapeHtml(t('saveRunPlan')) },
            { dialAction: 'reset-plan-settings', cls: 'danger', label: escapeHtml(t('resetDefaults')) }
          ])}
        </div>
      </div>
    `;
  }

  function getSiteManageFilters() {
    state.siteManageFilters = Object.assign({ query: '', group: 'all', enabled: 'all', capability: 'all' }, state.siteManageFilters || {});
    return state.siteManageFilters;
  }

  function siteManageGroupOptions() {
    const groups = [];
    const seen = new Set();
    orderedSites().forEach(site => {
      const id = String(site.group || site.groupName || 'other');
      const name = String(site.groupName || site.group || '其他');
      const key = id + '|' + name;
      if (!seen.has(key)) {
        seen.add(key);
        groups.push({ id, name });
      }
    });
    return groups;
  }

  function siteCapabilityBucket(site) {
    const caps = inferSiteCapabilities(site);
    if (caps.includes('trustedScript') || caps.includes('pageScript')) return 'script';
    if (caps.includes('privilegedGet') || caps.includes('privilegedPost')) return 'privileged';
    if (isSideEffectSite(site)) return 'sideEffect';
    return 'normal';
  }

  function siteManageCapabilityLabel(bucket) {
    if (bucket === 'script') return t('capScript');
    if (bucket === 'privileged') return t('capPrivileged');
    if (bucket === 'sideEffect') return t('capSideEffect');
    return t('capPlain');
  }

  function siteManageSearchText(site) {
    const actions = collectSiteStepActions(site).join(' ');
    const caps = inferSiteCapabilities(site).join(' ');
    const sideEffect = sideEffectLabel(site);
    return [
      site && site.id,
      site && site.name,
      site && site.domain,
      site && site.group,
      site && site.groupName,
      actions,
      caps,
      sideEffect,
      siteRiskLevel(site),
      siteVersionLine(site)
    ].filter(Boolean).join(' ').toLowerCase();
  }

  function filterManagedSites(sites) {
    const f = getSiteManageFilters();
    const query = String(f.query || '').trim().toLowerCase();
    return (sites || []).filter(site => {
      if (!site) return false;
      if (query && !siteManageSearchText(site).includes(query)) return false;
      if (f.group && f.group !== 'all') {
        const groupValues = [String(site.group || ''), String(site.groupName || '')];
        if (!groupValues.includes(String(f.group))) return false;
      }
      if (f.enabled === 'enabled' && site.enabled === false) return false;
      if (f.enabled === 'disabled' && site.enabled !== false) return false;
      if (f.capability && f.capability !== 'all' && siteCapabilityBucket(site) !== f.capability) return false;
      return true;
    });
  }

  function renderSiteManageLastResultRow(site) {
    const result = getAnchoredRunResult(site) || getSiteResult(site);
    const recent = formatRecentRunLine(result);
    if (!recent || recent === t('notRunYet')) return '';
    const parts = String(recent).split(/\s*·\s*/).filter(Boolean);
    if (!parts.length) return '';
    const tail = String(parts[parts.length - 1] || '');
    const hasTimeTail = /(?:\d{1,2}[-/]\d{1,2}|\d{1,2}:\d{2})/.test(tail);
    const mainParts = hasTimeTail ? parts.slice(0, -1) : parts;
    const timePart = hasTimeTail ? tail : '';
    const mainItems = [t('labelRecent')].concat(mainParts).map((part, index) => `<span${index === 0 ? ' class="sfe-site-last-result-prefix"' : ''}>${escapeHtml(part)}</span>`).join('');
    const timeLine = timePart ? `<div class="sfe-site-last-result-time">${escapeHtml(timePart)}</div>` : '';
    return `<div class="sfe-site-last-result-block" title="${escapeHtml(t('labelRecent') + ' ' + recent)}"><div class="sfe-site-last-result-main">${mainItems}</div>${timeLine}</div>`;
  }

  function renderSiteManageBadges(site) {
    const badges = [];
    const risk = siteRiskLevel(site);
    if (risk && risk !== 'L0') badges.push(`<span class="sfe-tag side-effect">${escapeHtml(risk)}</span>`);
    const bucket = siteCapabilityBucket(site);
    if (bucket !== 'normal') badges.push(`<span class="sfe-tag">${escapeHtml(siteManageCapabilityLabel(bucket))}</span>`);
    const side = sideEffectLabel(site);
    if (side) badges.push(`<span class="sfe-tag side-effect">${escapeHtml(side)}</span>`);
    const riskBadges = badges.length ? `<div class="sfe-manage-meta">${badges.join('')}</div>` : '';
    return riskBadges + renderSiteManageLastResultRow(site);
  }

  function renderSiteManageMenu(site) {
    const id = escapeHtml(site.id);
    const on = site.enabled !== false;   // v4.5.280: 开关搬进菜单
    return `
      <div class="sfe-run-menu-wrap sfe-manage-more">
        <button class="sfe-icon" data-action="toggle-run-menu" data-id="${id}" aria-haspopup="true" aria-expanded="false" title="${t('moreActions')}" aria-label="${t('moreActions')}">${sfeIcon('more')}</button>
        <div class="sfe-run-menu" role="menu" data-sfe-floating="menu">
          <button class="sfe-run-menu-item sfe-menu-switch-row" data-action="toggle-site" data-id="${id}" role="menuitemcheckbox" aria-checked="${on ? 'true' : 'false'}"><span>${escapeHtml(t('enabledStateLabel'))}</span><span class="sfe-switch ${on ? 'is-on' : ''}" aria-hidden="true"></span></button>
          <button class="sfe-run-menu-item" data-action="site-config-detail" data-id="${id}" role="menuitem">${t('smViewDetail')}</button>
          <button class="sfe-run-menu-item" data-action="export-site-config" data-id="${id}" role="menuitem">${t('smExportConfig')}</button>
          <button class="sfe-run-menu-item" data-action="copy-site-config" data-id="${id}" role="menuitem">${t('smCopyJson')}</button>
          <button class="sfe-run-menu-item danger" data-action="delete-site" data-id="${id}" role="menuitem">${t('deleteSite')}</button>
        </div>
      </div>
    `;
  }

  function renderSiteManageFilters() {
    const f = getSiteManageFilters();
    // v4.5.47: 与全局发现同形态 —— [⌄][搜索输入][⌕ 搜索] 合成一个组合框。
    // v4.5.49 起 ⌄ 展开的是**内联筛选面板**（三节 radio，节内互斥、跨节并存），
    // 非 4.5.47 初版的弹窗菜单；选中即生效，故无「应用」按钮，重置在面板底部。
    const bits = siteManageActiveFilterBits();
    return `
      <div class="sfe-discovery-search-card">
        <div class="sfe-discovery-topline">
          <div class="sfe-discovery-combo">
            <div class="sfe-select-shell" data-action="toggle-site-manage-filters"><button class="sfe-select" type="button" data-action="toggle-site-manage-filters" aria-label="${t('smFilters')}" title="${t('smFilters')}" aria-expanded="${state.siteManageFilterOpen ? 'true' : 'false'}" style="background:transparent;border:0;box-shadow:none;-webkit-appearance:none;appearance:none;"></button></div>
            <input class="sfe-input sfe-discovery-combo-input" id="sfe-site-manage-query" value="${escapeHtml(f.query || '')}" placeholder="${t('siteSearchPlaceholder')}">
            <button class="sfe-btn sfe-discovery-search-icon" data-action="apply-site-manage-filters" aria-label="${t('search')}" title="${t('search')}">${sfeIcon('search')}</button>
          </div>
        </div>
        ${bits.length ? `<div class="sfe-row" style="align-items:center;gap:8px;margin-top:8px;">
          <span class="sfe-muted" style="flex:1;min-width:0;">${t('smFilters')}${t('chipColon')}${escapeHtml(bits.join(' · '))}</span>
          <button class="sfe-btn small" data-action="reset-site-manage-filters">${t('smClear')}</button>
        </div>` : ''}
        ${state.siteManageFilterOpen ? renderSiteManageFilterPanel() : ''}
      </div>
    `;
  }

  // v4.5.47: 生效中的筛选摘要 —— 条件藏进菜单后，必须在卡片上让人看见它还开着。
  function siteManageActiveFilterBits() {
    const f = state.siteManageFilters || {};
    const bits = [];
    if (f.group && f.group !== 'all') {
      const g = siteManageGroupOptions().find(x => String(x.id) === String(f.group));
      bits.push(g ? g.name : String(f.group));
    }
    if (f.enabled && f.enabled !== 'all') bits.push(f.enabled === 'enabled' ? t('enabledOn') : t('enabledOff'));
    if (f.capability && f.capability !== 'all') {
      const names = { normal: t('capNormal'), sideEffect: t('capSideEffect'), privileged: t('capPrivileged'), script: t('capScriptStep') };
      bits.push(names[f.capability] || String(f.capability));
    }
    return bits;
  }

  // v4.5.49: 内联展开的筛选面板（形态参照历史记录的页内筛选卡）。
  // 每个维度一节，节内用同名 radio —— 天然互斥；跨节各自独立，故三维可并存、不冲突。
  // 选中即生效（handleChange 直接写 state），无需应用按钮。
  function renderSiteManageFilterPanel() {
    const f = state.siteManageFilters || {};
    const sections = siteManageFilterDims().map(dim => `
      <div style="margin-top:12px;">
        <div class="sfe-field-label">${escapeHtml(dim.label)}</div>
        <div class="sfe-choice-group">
          ${dim.options.map(o => renderChoiceLine({
            type: 'radio',
            name: `sfe-smf-${dim.key}`,
            className: 'sfe-smf-option',
            value: `${dim.key}:${o.value}`,
            checked: String(f[dim.key] || 'all') === o.value,
            label: o.label
          })).join('')}
        </div>
      </div>
    `).join('');
    return `
      <div class="sfe-card sfe-form-card" style="margin-top:10px;">
        ${sections}
        ${renderDial([
          { dialAction: 'reset-site-manage-filters', cls: 'small', label: t('reset') },
          { dialAction: 'toggle-site-manage-filters', cls: 'small', label: t('collapse') }
        ])}
      </div>
    `;
  }

  function toggleSiteManageFilterPanel() {
    state.siteManageFilterOpen = !state.siteManageFilterOpen;
    render();
  }

  function siteManageFilterDims() {
    const groups = siteManageGroupOptions().map(g => ({ value: String(g.id), label: g.name }));
    return [
      { key: 'group', label: t('group'), options: [{ value: 'all', label: t('all') }].concat(groups) },
      { key: 'enabled', label: t('enabledStateLabel'), options: [
        { value: 'all', label: t('all') },
        { value: 'enabled', label: t('enabledOn') },
        { value: 'disabled', label: t('enabledOff') }
      ] },
      { key: 'capability', label: t('capabilityType'), options: [
        { value: 'all', label: t('all') },
        { value: 'normal', label: t('capNormal') },
        { value: 'sideEffect', label: t('capSideEffect') },
        { value: 'privileged', label: t('capPrivileged') },
        { value: 'script', label: t('capScriptStep') }
      ] }
    ];
  }

  // v4.5.48: 原生 <select> 无法做二级展开（移动端选择器由浏览器渲染），
  // 改用 optgroup 分节 —— 外观与全局发现的范围选择器一致，且三个维度仍可组合:
  // 每次只选一个值，写入对应维度，其余维度保留在 state 中。
  function applySiteManageFilterSelect(control) {
    const raw = String(control && control.value || '');
    const idx = raw.indexOf(':');
    if (idx < 0) return;
    const key = raw.slice(0, idx);
    const value = raw.slice(idx + 1);
    if (!['group', 'enabled', 'capability'].includes(key)) return;
    const next = Object.assign({ query: '', group: 'all', enabled: 'all', capability: 'all' }, state.siteManageFilters || {});
    next[key] = value || 'all';
    next.query = document.getElementById('sfe-site-manage-query')?.value || next.query || '';
    state.siteManageFilters = next;
    render();
  }

  function applySiteManageFiltersFromUi() {
    // v4.5.47: 三个维度已由菜单直接写入 state，此处只取搜索词，
    // 不再从 DOM 读取 select（它们已不存在），也就不会误清筛选。
    const cur = state.siteManageFilters || {};
    state.siteManageFilters = {
      query: document.getElementById('sfe-site-manage-query')?.value || '',
      group: cur.group || 'all',
      enabled: cur.enabled || 'all',
      capability: cur.capability || 'all'
    };
    render();
  }

  // v4.5.46: 格式化从筛选卡剥离 —— 它是批量改写动作，此前与筛选共用「应用」按钮，
  // 点一次筛选会顺带弹出格式化预览，属职责错位。改为独立弹窗，复选后再走既有影响预览。
  // v4.5.51: 勾选态改用 ●/○ 按钮 —— 与筛选面板、排序菜单的标记体系统一，
  // 且不再依赖原生 checkbox 的可点性。此前无待处理项时把 checkbox 设为 disabled，
  // 导致「已全部规范」时整行点不动，看上去像坏了；现在始终可点，
  // 无待处理项时由预览步骤给出「全部站点 ID 已符合规范」提示。
  function siteFormatItems() {
    const idPlan = planSiteIdNormalization();
    return [{
      key: 'siteId',
      label: t('siteIdNormalize'),
      note: idPlan.length ? t('nPending', { n: idPlan.length }) : t('allNormalized'),
      pending: idPlan.length
    }];
  }

  function showSiteFormatModal() {
    // v4.5.53: 加回「不执行」后即为单选 —— 原生 radio 直接可用，
    // 圆圈与筛选面板、运行方案完全一致，且不再需要「能点掉」的能力，
    // 故去掉 4.5.51/4.5.52 的 ●/○ 字符标记与配套状态。
    // 顶部说明卡一并删除: 选项本身已自解释，说明只是占位。
    const items = siteFormatItems();
    const first = items.find(item => item.pending) || null;
    const rows = [renderChoiceLine({
      type: 'radio', name: 'sfe-format-item', className: 'sfe-format-option',
      value: '', checked: !first, label: t('doNothing')
    })].concat(items.map(item => renderChoiceLine({
      type: 'radio', name: 'sfe-format-item', className: 'sfe-format-option',
      value: item.key, checked: !!first && first.key === item.key,
      label: item.label, help: item.note
    }))).join('');
    showModal(t('format'), `
      <div class="sfe-card"><div class="sfe-choice-group">${rows}</div></div>
      <div class="sfe-card" style="margin-top:8px;">
        ${renderDial([{ dialAction: 'preview-site-format', label: t('preview') }])}
      </div>
    `);
  }

  function previewSiteFormatFromUi() {
    // 直接读选中的 radio，无需额外状态。
    const picked = document.querySelector('.sfe-format-option:checked');
    const key = picked ? String(picked.value || '') : '';
    if (!key) { showToast(t('choseDoNothing')); return; }
    closeModal({ silent: true });
    if (key === 'siteId') showSiteIdNormalizePreview();
  }

  function resetSiteManageFilters() {
    state.siteManageFilters = { query: '', group: 'all', enabled: 'all', capability: 'all' };
    render();
  }

  function renderSiteManage() {
    const sortMode = !!state.siteManageSortMode;
    const allSites = orderedSites();
    // v4.5.42: 排序模式此前绕过筛选。原因是卡片序号取 visibleSites 的下标，
    // 一旦筛选就变成子集内序号（搜某站会显示「第 1 位」而它实为第 4 位），
    // 拿这个数去「移至」就会搬错位置。故开放筛选必须与序号改全局位置同时进行。
    const visibleSites = filterManagedSites(allSites);
    const orderIndex = new Map(allSites.map((s, i) => [String(s && s.id || ''), i]));
    const rows = visibleSites.map(s => {
      const sortIndex = orderIndex.has(String(s.id)) ? orderIndex.get(String(s.id)) : 0;
      const enabled = s.enabled !== false;
      return `
      <div class="sfe-site sfe-list-card sfe-card-list sfe-manage-site ${sortMode ? 'is-sort-mode' : ''}${enabled ? '' : ' is-disabled'}" data-site-id="${escapeHtml(s.id)}" ${sortMode ? `data-action="site-sort-menu" data-id="${escapeHtml(s.id)}" title="${t('smAdjustOrder')}"` : `data-action="site-config-detail" data-id="${escapeHtml(s.id)}" title="${escapeHtml(t('viewSiteConfigDetail'))}"`}>
        <div class="sfe-list-head">
          ${sortMode ? `<span class="sfe-tag sfe-sort-index" aria-hidden="true">${sortIndex + 1}</span>` : ''}
          <div class="sfe-list-main">
            <div class="sfe-list-title">
              <span class="sfe-list-title-text" title="${escapeHtml(s.name)}">${escapeHtml(s.name)}</span>
              <span class="sfe-tag">${escapeHtml(s.groupName || s.group)}</span>
            </div>
            ${sortMode ? '' : `<div class="sfe-list-subtitle">${escapeHtml(s.domain)}</div>`}
            ${sortMode ? '' : renderSiteManageBadges(s)}
          </div>
          <div class="sfe-list-aside sfe-manage-actions">
            ${sortMode ? `<span class="sfe-tag sfe-sort-chevron" aria-hidden="true">${sfeIcon('swap')}</span>` : `
              ${renderSiteManageMenu(s)}
            `}
          </div>
        </div>
      </div>
    `;
    }).join('');
    const resultText = visibleSites.length === allSites.length ? t('smSiteCount', { n: allSites.length }) : t('smShownOf', { m: visibleSites.length, n: allSites.length });
    return `
      <div class="sfe-page-title">
        <button class="sfe-icon" data-action="back" aria-label="${escapeHtml(t('back'))}">${sfeIcon('back')}</button>
        <span>${escapeHtml(t('siteManagement'))}</span>
      </div>
      ${renderSiteManageFilters()}
      <div class="sfe-list-title" style="display:flex;align-items:center;gap:8px;">
        <span class="sfe-list-title-text">${escapeHtml(resultText)}</span>
        <span class="sfe-page-title-spacer"></span>
        ${sortMode
          ? `<button class="sfe-btn small sfe-btn-icon-only" data-action="site-sort-by-group" title="${t('sortByGroup')}" aria-label="${t('sortByGroup')}">${sfeIcon('group')}</button>`
          : `<button class="sfe-btn small sfe-btn-icon-only" data-action="site-format" title="${t('format')}" aria-label="${t('format')}">${sfeIcon('format')}</button>
             <button class="sfe-btn small sfe-btn-icon-only" data-action="toggle-site-sort-mode" title="${escapeHtml(t('sort'))}" aria-label="${escapeHtml(t('sort'))}"><span class="sfe-sort-icon">${sfeIcon('swap')}</span></button>`}
      </div>
      <div id="sfe-site-manage-list" class="${sortMode ? 'is-sorting' : ''}">
        ${rows || `<div class="sfe-card"><div class="sfe-muted">${escapeHtml(allSites.length ? t('smNoFilterMatch') : t('noManagedSitesHint'))}</div></div>`}
      </div>
    `;
  }

  function getGlobalDiscoveryFilters() {
    state.globalDiscoveryFilters = Object.assign({ query: '', scope: 'all' }, state.globalDiscoveryFilters || {});
    return state.globalDiscoveryFilters;
  }

  function safeSearchString(value) {
    if (value == null) return '';
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return String(value);
    try {
      return JSON.stringify(value, (key, val) => {
        if (key === 'raw' || key === 'lastResult' || key === 'html' || key === 'body') return undefined;
        if (typeof val === 'string' && val.length > 500) return val.slice(0, 500);
        return val;
      });
    } catch (err) { return ''; }
  }

  function discoveryTokenCatalog() {
    const status = {
      failed: ['失败', 'error', 'failed'],
      manual_verify: ['需验证', '需要验证', '人工验证', 'manual_verify'],
      login_required: ['需登录', '登录失效', 'login_required'],
      done: ['已完成', '完成', '成功', 'done', 'success'],
      already: ['已存在', '已完成/已存在', '今日已签到', '今日已打卡', 'already'],
      not_run: ['未运行', 'not_run'],
      unknown: ['未知', 'unknown']
    };
    const capability = {
      privileged: [t('capPrivileged'), 'privileged', 'privilegedGet', 'privilegedPost'],
      script: ['脚本', 'pageScript', 'trustedScript'],
      ordinary: [t('plainRequest'), '普通', 'normalGet', 'normalPost']
    };
    const risk = {
      L0: ['L0', '只读'],
      L1: ['L1'],
      L2: ['L2'],
      L3: ['L3'],
      L4: ['L4'],
      sideEffect: [t('capSideEffect'), '副作用'],
      sideEffectGet: ['执行型GET', '执行型 GET'],
      sideEffectPost: ['执行型POST', '执行型 POST']
    };
    const group = {
      pt: [t('groupPt'), 'PT', 'pt'],
      community: [t('groupCommunity'), 'community']
    };
    const scope = {
      site: ['站点'],
      config: ['配置', '配置摘要'],
      log: ['日志'],
      history: ['历史']
    };
    return { status, capability, risk, group, scope };
  }

  function normalizeDiscoveryTerm(value) {
    return String(value || '').trim().toLowerCase().replace(/[：:]/g, '').replace(/\s+/g, '');
  }

  function matchDiscoveryToken(rawToken) {
    const token = normalizeDiscoveryTerm(rawToken);
    if (!token) return null;
    const catalog = discoveryTokenCatalog();
    for (const [kind, group] of Object.entries(catalog)) {
      for (const [value, aliases] of Object.entries(group)) {
        if ((aliases || []).some(alias => normalizeDiscoveryTerm(alias) === token)) {
          return { kind, value, label: rawToken };
        }
      }
    }
    if (/^l[0-4]$/i.test(String(rawToken || '').trim())) return { kind: 'risk', value: String(rawToken).trim().toUpperCase(), label: rawToken };
    return null;
  }

  function parseGlobalDiscoveryQuery(query) {
    const raw = String(query || '').trim();
    const parts = raw ? raw.split(/[\s,，;；]+/).filter(Boolean) : [];
    const filters = { status: [], capability: [], risk: [], group: [], scope: [] };
    const keywords = [];
    const chips = [];
    parts.forEach(part => {
      const parsed = matchDiscoveryToken(part);
      if (parsed) {
        if (!filters[parsed.kind].includes(parsed.value)) filters[parsed.kind].push(parsed.value);
        chips.push(Object.assign({ token: part, source: 'query' }, parsed));
      } else {
        keywords.push(part);
      }
    });
    return { raw, keywords, keywordText: keywords.join(' '), filters, chips };
  }

  function discoveryMatches(itemText, queryText) {
    const q = String(queryText || '').trim().toLowerCase();
    if (!q) return true;
    return q.split(/\s+/).filter(Boolean).every(part => String(itemText || '').toLowerCase().includes(part));
  }

  function discoveryItemFacetText(item) {
    const facets = item && item.facets ? item.facets : {};
    return [
      facets.status,
      facets.group,
      facets.groupName,
      facets.enabled,
      facets.capabilities,
      facets.riskLevel,
      facets.sideEffectType,
      facets.sideEffect,
      facets.type,
      item && item.tags && item.tags.join(' ')
    ].flat().filter(Boolean).join(' ').toLowerCase();
  }

  function discoveryItemMatchesFilters(item, parsed) {
    const filters = parsed && parsed.filters ? parsed.filters : {};
    const facets = item && item.facets ? item.facets : {};
    const facetText = discoveryItemFacetText(item);
    if (filters.status && filters.status.length) {
      const status = String(facets.status || '').toLowerCase();
      const text = facetText;
      const ok = filters.status.some(st => {
        if (st === 'failed') return status === 'failed' || text.includes('failed') || text.includes('失败') || text.includes('error');
        if (st === 'manual_verify') return status === 'manual_verify' || text.includes('manual_verify') || text.includes('需验证') || text.includes('人工验证');
        if (st === 'login_required') return status === 'login_required' || text.includes('login_required') || text.includes('需登录') || text.includes('登录失效');
        if (st === 'done') return ['done','success'].includes(status) || text.includes('已完成') || text.includes('成功');
        if (st === 'already') return status === 'already' || text.includes('已存在') || text.includes('今日已签到') || text.includes('今日已打卡');
        if (st === 'not_run') return status === 'not_run' || text.includes('未运行');
        if (st === 'unknown') return status === 'unknown' || text.includes('未知');
        return text.includes(String(st).toLowerCase());
      });
      if (!ok) return false;
    }
    if (filters.capability && filters.capability.length) {
      const text = facetText;
      const ok = filters.capability.some(cap => {
        if (cap === 'privileged') return text.includes('privileged') || text.includes(t('capPrivileged'));
        if (cap === 'script') return text.includes('pagescript') || text.includes('trustedscript') || text.includes('脚本');
        if (cap === 'ordinary') return text.includes('normalget') || text.includes('normalpost') || text.includes('普通');
        return text.includes(String(cap).toLowerCase());
      });
      if (!ok) return false;
    }
    if (filters.risk && filters.risk.length) {
      const text = facetText;
      const ok = filters.risk.some(risk => {
        if (/^L[0-4]$/.test(risk)) return String(facets.riskLevel || '').toUpperCase() === risk || text.includes(risk.toLowerCase());
        if (risk === 'sideEffect') return !!facets.sideEffect || text.includes(t('capSideEffect')) || text.includes('副作用');
        if (risk === 'sideEffectGet') return String(facets.sideEffectType || '').toUpperCase() === 'GET' || text.includes('执行型 get') || text.includes('执行型get');
        if (risk === 'sideEffectPost') return String(facets.sideEffectType || '').toUpperCase() === 'POST' || text.includes('执行型 post') || text.includes('执行型post');
        return text.includes(String(risk).toLowerCase());
      });
      if (!ok) return false;
    }
    if (filters.group && filters.group.length) {
      const group = String(facets.group || '').toLowerCase();
      const groupName = String(facets.groupName || '').toLowerCase();
      const ok = filters.group.some(g => group === g || groupName.includes(g) || (g === 'pt' && groupName.includes('pt')) || (g === 'community' && groupName.includes(t('groupCommunity'))));
      if (!ok) return false;
    }
    return true;
  }

  function collectSiteConfigPaths(site) {
    const steps = site && site.flow && Array.isArray(site.flow.steps) ? site.flow.steps : [];
    const paths = [];
    steps.forEach(step => {
      if (!step || typeof step !== 'object') return;
      ['path', 'url', 'action', 'method', 'id'].forEach(k => {
        if (step[k]) paths.push(String(step[k]));
      });
      if (Array.isArray(step.rules)) {
        step.rules.forEach(rule => {
          if (!rule || typeof rule !== 'object') return;
          if (Array.isArray(rule.text)) paths.push(rule.text.join(' '));
          if (Array.isArray(rule.path)) paths.push(rule.path.join(' '));
          if (Array.isArray(rule.regex)) paths.push(rule.regex.join(' '));
        });
      }
      if (Array.isArray(step.patterns)) paths.push(step.patterns.join(' '));
    });
    return paths;
  }

  function buildDiscoveryIndex() {
    const items = [];
    (state.sites || []).forEach(site => {
      if (!site) return;
      const r = getAnchoredRunResult(site) || getSiteResult(site) || {};
      const reward = formatReward(r.reward);
      const recent = formatRecentRunLine(r);
      const caps = inferSiteCapabilities(site);
      const actions = collectSiteStepActions(site);
      const configParts = collectSiteConfigPaths(site);
      const groupText = site.groupName || site.group || '';
      const displayStatus = getRunDisplayStatus(site) || (r && r.status) || 'not_run';
      const riskLevel = siteRiskLevel(site);
      const sideLabel = sideEffectLabel(site);
      const sideType = site.sideEffectType || (site.flow && site.flow.sideEffectType) || '';
      const baseFacets = {
        group: site.group || '',
        groupName: groupText,
        enabled: site.enabled === false ? 'disabled 已禁用' : 'enabled 已启用',
        status: displayStatus,
        capabilities: caps,
        riskLevel,
        sideEffect: !!(site.sideEffect || (site.flow && site.flow.sideEffect) || sideLabel),
        sideEffectType: sideType
      };
      items.push({
        type: 'site',
        siteId: site.id,
        title: site.name || site.id || site.domain,
        subtitle: `${site.domain || ''}${groupText ? ' · ' + groupText : ''}`,
        body: [`${t('labelStatus')}${t('chipColon')}${statusLabel(displayStatus)}`, reward ? `${t('labelReward')}${t('chipColon')}${reward}` : '', recent && recent !== t('notRunYet') ? `${t('labelRecent')}${t('chipColon')}${recent}` : '', site.enabled === false ? t('enabledOff') : t('enabledOn')].filter(Boolean).join(' · '),
        tags: [groupText, site.enabled === false ? t('enabledOff') : t('enabledOn')],
        action: 'site-config-detail',
        facets: Object.assign({ type: 'site' }, baseFacets),
        search: [site.id, site.name, site.domain, site.group, site.groupName, r.status, displayStatus, reward, recent, caps.join(' '), actions.join(' ')].join(' ')
      });
      items.push({
        type: 'config',
        siteId: site.id,
        title: site.name || site.id || site.domain,
        subtitle: `${site.domain || ''} · ${actions.length} actions · ${riskLevel}`,
        body: [`${t('labelActions')}${t('chipColon')}${actions.join(' · ') || '-'}`, caps.length ? `${t('labelCaps')}${t('chipColon')}${caps.join(' · ')}` : '', sideLabel ? `${t('labelSideEffect')}${t('chipColon')}${sideLabel}` : '', `${t('labelSteps')}${t('chipColon')}${(site.flow && site.flow.steps && site.flow.steps.length) || 0}`].filter(Boolean).join('；'),
        tags: [riskLevel, siteCapabilityBucket(site)],
        action: 'site-config-detail',
        facets: Object.assign({ type: 'config' }, baseFacets),
        search: [site.id, site.name, site.domain, site.group, site.groupName, riskLevel, sideLabel, sideType, caps.join(' '), actions.join(' '), configParts.join(' ')].join(' ')
      });
    });
    normalizeLogList(state.logs).forEach((log, index) => {
      const title = log.siteName || log.siteId || 'System';
      const phase = log.phase || log.status || log.level || '';
      const text = log.message || log.text || '';
      items.push({
        type: 'log',
        index,
        siteId: log.siteId || '',
        title,
        subtitle: `${formatRunDateTimeFull(log.time || log.createdAt || log.ts) || t('timeUnknown')} · ${phase}`,
        body: text,
        tags: [log.level || '', log.status || ''].filter(Boolean),
        action: log.siteId ? 'site-run-detail' : '',
        facets: { type: 'log', status: log.status || log.level || phase || '', group: '', capabilities: [], riskLevel: '', sideEffect: false },
        search: [title, log.siteId, phase, log.level, log.status, text, safeSearchString(log.data)].join(' ')
      });
    });
    (state.history || []).forEach((entry, index) => {
      const counts = entry && entry.counts ? Object.entries(entry.counts).map(([k,v]) => `${statusLabel(k)}${t('chipColon')}${v}`).join(' · ') : '';
      const title = entry && entry.planName ? entry.planName : t('runHistoryTitle');
      const resultText = Array.isArray(entry && entry.results) ? entry.results.map(r => [r.siteName, r.siteId, r.status, r.message, formatReward(r.reward)].join(' ')).join(' ') : '';
      items.push({
        type: 'history',
        index,
        title,
        subtitle: `${entry && entry.time ? formatRunDateTimeFull(entry.time) : t('timeUnknown')}${entry && entry.durationMs ? ' · ' + formatDurationHuman(entry.durationMs) : ''}`,
        body: counts || resultText.slice(0, 180),
        tags: [entry && entry.planName ? String(entry.planName) : ''],   // v4.5.57 改为方案名，原硬编码「历史」与类型标签重复
        action: 'show-history-result',
        facets: { type: 'history', status: safeSearchString(entry && entry.counts), group: '', capabilities: [], riskLevel: '', sideEffect: false },
        search: [title, counts, resultText, safeSearchString(entry && entry.results)].join(' ')
      });
    });
    return items;
  }

  function discoveryTypeLabel(type) {
    if (type === 'site') return t('typeSite');
    if (type === 'config') return t('typeConfig');
    if (type === 'log') return t('typeLog');
    if (type === 'history') return t('typeHistory');
    return type || t('typeResult');
  }

  function discoveryTypeOrder(type) {
    return { site: 1, config: 2, log: 3, history: 4 }[type] || 9;
  }

  function getEffectiveGlobalDiscoveryScope(filters, parsed) {
    const queryScopes = parsed && parsed.filters && parsed.filters.scope ? parsed.filters.scope : [];
    if (queryScopes.length === 1) return queryScopes[0];
    if (queryScopes.length > 1) return 'all';
    return (filters && filters.scope) || 'all';
  }

  function filterDiscoveryItems() {
    const f = getGlobalDiscoveryFilters();
    const parsed = parseGlobalDiscoveryQuery(f.query || '');
    const scope = getEffectiveGlobalDiscoveryScope(f, parsed);
    return buildDiscoveryIndex().filter(item => {
      if (scope !== 'all' && item.type !== scope) return false;
      if (!discoveryMatches(item.search, parsed.keywordText)) return false;
      if (!discoveryItemMatchesFilters(item, parsed)) return false;
      return true;
    }).sort((a,b) => discoveryTypeOrder(a.type) - discoveryTypeOrder(b.type));
  }

  function globalDiscoveryChipLabel(chip) {
    if (!chip) return '';
    const prefix = chip.kind === 'status' ? t('chipStatus') : chip.kind === 'capability' ? t('chipCapability') : chip.kind === 'risk' ? t('chipRisk') : chip.kind === 'group' ? t('group') : chip.kind === 'scope' ? t('chipScope') : chip.kind === 'keyword' ? t('chipKeyword') : t('chipFilter');
    const valueMap = {
      failed: t('status_failed'), manual_verify: t('status_manual_verify'), login_required: t('status_login_required'), done: t('status_done'), already: t('chipDoneOrExists'), not_run: t('status_not_run'), unknown: t('status_unknown'),
      privileged: t('capPrivileged'), script: t('chipScript'), ordinary: t('plainRequest'), sideEffect: t('capSideEffect'), sideEffectGet: t('riskSideEffectGet'), sideEffectPost: t('riskSideEffectPost'),
      pt: t('groupPt'), community: t('groupCommunity'), site: t('chipSite'), config: t('chipConfig'), log: t('chipLog'), history: t('chipHistory')
    };
    // v4.5.211: 冒号也走 t() —— 原来写死全角「：」，英文界面会出现 "Status：Failed"
    return `${prefix}${t('chipColon')}${valueMap[chip.value] || chip.value || chip.token || ''}`;
  }

  function removeFirstDiscoveryToken(query, token) {
    const raw = String(query || '');
    const target = String(token || '').trim();
    if (!target) return raw;
    const parts = raw.split(/([\s,，;；]+)/);
    let removed = false;
    const next = parts.filter(part => {
      if (!removed && normalizeDiscoveryTerm(part) === normalizeDiscoveryTerm(target)) { removed = true; return false; }
      return true;
    }).join('').replace(/^[\s,，;；]+|[\s,，;；]+$/g, '').replace(/[\s,，;；]{2,}/g, ' ');
    return next;
  }

  function renderGlobalDiscoveryActiveChips(filters, parsed) {
    const chips = [];
    const queryChips = parsed && parsed.chips ? parsed.chips : [];
    queryChips.forEach(chip => chips.push(chip));
    const keywordChips = parsed && parsed.keywords ? parsed.keywords : [];
    keywordChips.forEach(keyword => chips.push({ kind: 'keyword', value: keyword, token: keyword, source: 'query-keyword' }));
    const scope = filters.scope || 'all';
    if (scope !== 'all' && !(parsed.filters.scope || []).length) chips.push({ kind: 'scope', value: scope, token: scope, source: 'scope-select' });
    if (!chips.length) return '';
    return `<div class="sfe-discovery-active-chips">${chips.map((chip, idx) => `<span class="sfe-discovery-chip">${escapeHtml(globalDiscoveryChipLabel(chip))}<button type="button" data-action="remove-global-discovery-chip" data-chip-index="${idx}" data-chip-source="${escapeHtml(chip.source || '')}" data-chip-token="${escapeHtml(chip.token || '')}" aria-label="${t('gdRemoveFilter')}">${sfeIcon('close')}</button></span>`).join('')}</div>`;
  }

  function renderDiscoveryResult(item) {
    // v4.5.57: 类型标签由 typeTag 单独渲染，item.tags 里若再出现同名值就会重复显示
    // （历史条目曾硬编码 tags:['历史']，与 typeTag 的「历史」撞成两个一样的标签）。
    // 此处统一去重，兼作后续同类错误的兜底。
    const typeLabel = discoveryTypeLabel(item.type);
    const tags = (item.tags || [])
      .filter(Boolean)
      .filter(tag => String(tag) !== String(typeLabel))
      .slice(0, 4)
      .map(tag => `<span class="sfe-tag">${escapeHtml(tag)}</span>`).join('');
    const typeTag = `<span class="sfe-tag">${escapeHtml(typeLabel)}</span>`;
    const attrs = item.action === 'site-config-detail'
      ? `data-action="site-config-detail" data-id="${escapeHtml(item.siteId)}"`
      : item.action === 'site-run-detail'
        ? `data-action="site-run-detail" data-id="${escapeHtml(item.siteId)}" data-preserve-current-view="1"`
        : item.action === 'show-history-result'
          ? `data-action="show-history-result" data-index="${escapeHtml(item.index)}"`
          : '';
    const tagName = attrs ? 'button' : 'div';
    return `<${tagName} class="sfe-discovery-result sfe-list-card sfe-card-list${attrs ? '' : ' is-static'}" ${attrs}>
      <div class="sfe-list-head">
        <div class="sfe-list-main">
          <div class="sfe-list-card-title"><span class="sfe-list-title-text" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</span>${typeTag}${tags}</div>
          <div class="sfe-list-subtitle">${escapeHtml(item.subtitle || '')}</div>
        </div>
      </div>
      ${item.body ? `<div class="sfe-list-desc">${escapeHtml(item.body)}</div>` : ''}
    </${tagName}>`;
  }

  function renderGlobalDiscovery() {
    const f = getGlobalDiscoveryFilters();
    const parsed = parseGlobalDiscoveryQuery(f.query || '');
    const items = filterDiscoveryItems();
    const activeChipsHtml = renderGlobalDiscoveryActiveChips(f, parsed);
    const groups = ['site', 'config', 'log', 'history'];
    const groupedHtml = groups.map(type => {
      const list = items.filter(item => item.type === type);
      if (!list.length) return '';
      return `<div class="sfe-discovery-section">
        <div class="sfe-discovery-section-title"><span>${escapeHtml(discoveryTypeLabel(type))}</span><span class="sfe-tag">${list.length}</span></div>
        ${list.slice(0, 30).map(renderDiscoveryResult).join('')}
        ${list.length > 30 ? `<div class="sfe-muted">${t('gdTop30Only')}</div>` : ''}
      </div>`;
    }).join('');
    return `
      <div class="sfe-page-title"><button class="sfe-icon" data-action="back" aria-label="${escapeHtml(t('back'))}">${sfeIcon('back')}</button><span>${escapeHtml(t('globalDiscovery'))}</span></div>
      <div class="sfe-discovery-search-card">
        <div class="sfe-discovery-topline">
          <div class="sfe-discovery-combo">
            <div class="sfe-select-shell"><select class="sfe-select" id="sfe-global-discovery-scope" aria-label="${t('searchScope')}" title="${t('searchScope')}">
              <option value="all" ${f.scope === 'all' ? 'selected' : ''}>${t('gdScopeAll')}</option>
              <option value="site" ${f.scope === 'site' ? 'selected' : ''}>${t('gdScopeSite')}</option>
              <option value="config" ${f.scope === 'config' ? 'selected' : ''}>${t('scdConfigSummary')}</option>
              <option value="log" ${f.scope === 'log' ? 'selected' : ''}>${t('gdScopeLog')}</option>
              <option value="history" ${f.scope === 'history' ? 'selected' : ''}>${t('gdScopeHistory')}</option>
            </select></div>
            <input class="sfe-input sfe-discovery-combo-input" id="sfe-global-discovery-query" value="${escapeHtml(f.query || '')}" placeholder="${t('discoverySearchPlaceholder')}">
            <button class="sfe-btn sfe-discovery-search-icon" data-action="apply-global-discovery-search" aria-label="${t('search')}" title="${t('search')}">${sfeIcon('search')}</button>
          </div>
        </div>
        ${activeChipsHtml}
      </div>
      <div class="sfe-list-title">${t('gdResults', { n: items.length })}</div>
      ${items.length ? groupedHtml : `<div class="sfe-discovery-empty">${t('gdNoResults')}</div>`}
    `;
  }

  function applyGlobalDiscoveryFiltersFromUi() {
    state.globalDiscoveryFilters = {
      query: document.getElementById('sfe-global-discovery-query')?.value || '',
      scope: document.getElementById('sfe-global-discovery-scope')?.value || 'all'
    };
    render();
  }

  function removeGlobalDiscoveryChip(target) {
    const f = getGlobalDiscoveryFilters();
    const source = target && target.dataset ? target.dataset.chipSource : '';
    const token = target && target.dataset ? target.dataset.chipToken : '';
    if (source === 'scope-select') {
      state.globalDiscoveryFilters = { query: f.query || '', scope: 'all' };
    } else {
      state.globalDiscoveryFilters = { query: removeFirstDiscoveryToken(f.query || '', token), scope: f.scope || 'all' };
    }
    render();
  }

  function renderLogs() {
    const allLogs = normalizeLogList(state.logs);
    const visibleLogs = getLogsForCurrentMode(state.logs);
    const problemCount = Logger.getProblemLogs().length;
    const historyCount = Array.isArray(state.history) ? state.history.length : 0;
    const mode = getLoggerMode();
    return `
      <div class="sfe-page-title"><button class="sfe-icon" data-action="back" aria-label="${escapeHtml(t('back'))}">${sfeIcon('back')}</button><span>${escapeHtml(t('logsAndHistory'))}</span></div>
      <div class="sfe-card">
        ${renderDial([{ dialAction: 'view', label: escapeHtml(t('currentLogs')), extra: ' data-view="logs-current"' }])}
        <div class="sfe-muted" style="margin-top:8px;">${visibleLogs.length}/${allLogs.length} ${escapeHtml(t('entries'))} · ${escapeHtml(loggerModeLabel(mode))}</div>
      </div>
      <div class="sfe-card">
        ${renderDial([{ dialAction: 'view', label: escapeHtml(t('problemLogs')), extra: ' data-view="logs-problems"' }])}
        <div class="sfe-muted" style="margin-top:8px;">${problemCount} ${escapeHtml(t('entries'))}</div>
      </div>
      <div class="sfe-card">
        ${renderDial([{ dialAction: 'view', label: escapeHtml(t('historyRecords')), extra: ' data-view="logs-history"' }])}
        <div class="sfe-muted" style="margin-top:8px;">${historyCount} ${escapeHtml(t('entries'))}</div>
      </div>
      <div class="sfe-card">
        ${renderDial([{ dialAction: 'view', label: escapeHtml(t('logSettings')), extra: ' data-view="logs-settings"' }])}
      </div>
    `;
  }

  function renderCurrentLogsPage() {
    const logs = getLogsForCurrentMode(state.logs);
    const allCount = normalizeLogList(state.logs).length;
    const textRaw = formatLogText(logs);
    const text = buildVisibleRawDisplayText(textRaw);
    return `
      <div class="sfe-page-title"><button class="sfe-icon" data-action="back" aria-label="${escapeHtml(t('back'))}">${sfeIcon('back')}</button><span>${escapeHtml(t('currentLogs'))}</span></div>
      <div class="sfe-card">
        <div class="sfe-row"><strong>${logs.length} ${escapeHtml(t('entries'))}</strong><span class="sfe-tag">${escapeHtml(loggerModeLabel(getLoggerMode()))}</span></div>
        ${renderDial([
          { dialAction: 'copy-all-logs', cls: 'small', label: escapeHtml(t('copyAll')) },
          { dialAction: 'copy-problem-logs', cls: 'small', label: escapeHtml(t('copyProblems')) },
          { dialAction: 'export-logs-txt', cls: 'small', label: escapeHtml(t('exportTxt')) },
          { dialAction: 'export-logs-json', cls: 'small', label: escapeHtml(t('exportJson')) },
          { dialAction: 'clear-current-logs', cls: 'small danger', label: escapeHtml(t('clearLogs')) }
        ])}
      </div>
      <pre class="sfe-pre" style="max-height:none;">${escapeHtml(text)}</pre>
    `;
  }

  function renderProblemLogsPage() {
    const problemLogs = Logger.getProblemLogs();
    const textRaw = formatLogText(state.logs, { problemOnly: true });
    const text = buildVisibleRawDisplayText(textRaw);
    return `
      <div class="sfe-page-title"><button class="sfe-icon" data-action="back" aria-label="${escapeHtml(t('back'))}">${sfeIcon('back')}</button><span>${escapeHtml(t('problemLogs'))}</span></div>
      <div class="sfe-card">
        <div class="sfe-row"><strong>${escapeHtml(problemLogs.length ? t('foundProblems') : t('noProblem'))}</strong><span class="sfe-tag status-${problemLogs.length ? 'failed' : 'done'}">${problemLogs.length} ${escapeHtml(t('entries'))}</span></div>
        ${renderDial([
          { dialAction: 'copy-problem-logs', cls: 'small', label: escapeHtml(t('copyProblems')) },
          { dialAction: 'export-problem-logs-txt', cls: 'small', label: escapeHtml(t('exportTxt')) },
          { dialAction: 'export-problem-logs-json', cls: 'small', label: escapeHtml(t('exportJson')) },
          { dialAction: 'view', cls: 'small', label: escapeHtml(t('viewAllLogs')), extra: ' data-view="logs-current"' }
        ])}
      </div>
      <pre class="sfe-pre" style="max-height:none;">${escapeHtml(text)}</pre>
    `;
  }

  function renderHistoryLogsPage() {
    const filter = historyFilterSettings();
    const rows = getFilteredHistoryWithIndex();
    const groups = getGroups();
    const statuses = Object.keys(STATUS).filter(k => ['done','success','already','failed','login_required','manual_verify','verify_waiting','navigating','skipped','stopped','unknown'].includes(k));
    const groupOptions = [`<option value="all"${filter.group === 'all' ? ' selected' : ''}>${escapeHtml(t('all'))}</option>`].concat(groups.map(g => `<option value="${escapeHtml(g.id)}"${filter.group === g.id ? ' selected' : ''}>${escapeHtml(g.name)}</option>`)).join('');
    const siteOptions = [`<option value="all"${filter.siteId === 'all' ? ' selected' : ''}>${escapeHtml(t('all'))}</option>`].concat(orderedSites().map(site => `<option value="${escapeHtml(site.id)}"${filter.siteId === site.id ? ' selected' : ''}>${escapeHtml(site.name)}</option>`)).join('');
    const statusOptions = [`<option value="all"${filter.status === 'all' ? ' selected' : ''}>${escapeHtml(t('all'))}</option>`].concat(statuses.map(status => `<option value="${escapeHtml(status)}"${filter.status === status ? ' selected' : ''}>${escapeHtml(statusLabel(status))}</option>`)).join('');
    const limitOptions = ['20','100','300','all'].map(v => `<option value="${v}"${filter.limit === v ? ' selected' : ''}>${v === 'all' ? escapeHtml(t('all')) : escapeHtml(t('recentN', { n: v }))}</option>`).join('');
    const historyHtml = rows.map(({ run, index }) => {
      const resultCount = Array.isArray(run.results) ? run.results.length : 0;
      return `
        ${renderListCard({
          className: 'sfe-card-list',
          title: run.time ? new Date(run.time).toLocaleString() : t('timeUnknown'),
          aside: `<span class="sfe-tag">${resultCount} ${escapeHtml(t('sites'))}</span>`,
          subtitle: `${t('duration')}${t('chipColon')}${formatDurationHuman(run.durationMs || 0)}`,
          desc: runSummaryCountsText(run),
          actions: renderDial([{ dialAction: 'show-history-result', cls: 'small', label: escapeHtml(t('viewResult')), extra: ` data-index="${index}"` }, { dialAction: 'copy-history-summary', cls: 'small', label: escapeHtml(t('copySummary')), extra: ` data-index="${index}"` }, { dialAction: 'export-history-json', cls: 'small', label: escapeHtml(t('exportJson')), extra: ` data-index="${index}"` }, { dialAction: 'delete-history-item', cls: 'small danger', label: escapeHtml(t('delete')), extra: ` data-index="${index}"` }])
        })}
      `;
    }).join('');
    return `
      <div class="sfe-page-title"><button class="sfe-icon" data-action="back" aria-label="${escapeHtml(t('back'))}">${sfeIcon('back')}</button><span>${escapeHtml(t('historyRecords'))}</span></div>
      <div class="sfe-card sfe-form-card">
        <div class="sfe-row"><strong>${escapeHtml(t('filter'))}</strong><span class="sfe-tag">${rows.length}/${state.history.length || 0}</span></div>
        <div class="sfe-field-grid sfe-history-filter-grid" style="margin-top:10px;">
          ${renderFormField({ label: t('group'), control: `<div class="sfe-select-shell"><select class="sfe-select" id="sfe-history-filter-group">${groupOptions}</select></div>` })}
          ${renderFormField({ label: t('site'), control: `<div class="sfe-select-shell"><select class="sfe-select" id="sfe-history-filter-site">${siteOptions}</select></div>` })}
          ${renderFormField({ label: t('status'), control: `<div class="sfe-select-shell"><select class="sfe-select" id="sfe-history-filter-status">${statusOptions}</select></div>` })}
          ${renderFormField({ label: t('count'), control: `<div class="sfe-select-shell"><select class="sfe-select" id="sfe-history-filter-limit">${limitOptions}</select></div>` })}
        </div>
        ${renderDial([
          { dialAction: 'apply-history-filter', cls: 'small', label: escapeHtml(t('applyFilter')) },
          { dialAction: 'reset-history-filter', cls: 'small', label: escapeHtml(t('resetFilter')) },
          { dialAction: 'export-filtered-history-json', cls: 'small', label: escapeHtml(t('exportFilteredJson')) },
          { dialAction: 'clear-history', cls: 'small danger', label: escapeHtml(t('clearHistory')) }
        ])}
      </div>
      ${historyHtml || `<div class="sfe-card"><div class="sfe-muted">${escapeHtml(t('noHistoryMatched'))}</div></div>`}
    `;
  }

  function renderLogSettingsPage() {
    const mode = getLoggerMode();
    return `
      <div class="sfe-page-title"><button class="sfe-icon" data-action="back" aria-label="${escapeHtml(t('back'))}">${sfeIcon('back')}</button><span>${escapeHtml(t('logSettings'))}</span></div>
      <div class="sfe-card sfe-form-card">
        <div class="sfe-row"><strong>${escapeHtml(t('loggerMode'))}</strong><span class="sfe-tag">${escapeHtml(loggerModeLabel(mode))}</span></div>
        <div class="sfe-choice-group">
          ${renderChoiceLine({ type: 'radio', name: 'sfe-log-mode', value: 'normal', checked: mode === 'normal', label: t('logModeNormal'), help: t('logModeNormalHint') })}
          ${renderChoiceLine({ type: 'radio', name: 'sfe-log-mode', value: 'detail', checked: mode === 'detail', label: t('logModeDetail'), help: t('logModeDetailHint') })}
          ${renderChoiceLine({ type: 'radio', name: 'sfe-log-mode', value: 'debug', checked: mode === 'debug', label: t('logModeDebug'), help: t('logModeDebugHint') })}
        </div>
        ${renderDial([
          { dialAction: 'save-log-settings', label: escapeHtml(t('saveSettings')) },
          { dialAction: 'view', label: escapeHtml(t('currentLogs')), extra: ' data-view="logs-current"' }
        ])}
      </div>
    `;
  }

  function mergeSiteConfigPreserveRuntime(existing, incoming) {
    const clean = normalizeSite(sanitizeSiteForConfigExport(incoming));
    if (!existing) return clean;
    RUNTIME_SITE_FIELDS.forEach(key => {
      if (Object.prototype.hasOwnProperty.call(existing, key)) clean[key] = structuredCloneSafe(existing[key]);
    });
    if (existing.order != null && clean.order == null) clean.order = existing.order;
    return clean;
  }

  // v4.5.142: 单窗拨盘。条目原样保留 <button class="sfe-btn" data-action>，
  // 执行仍由 handleClick 既有分派承担，此处只负责版面。
  function renderDial(items, opts) {
    // v4.5.144: 逐项 class 与逐项属性。同一组内档位可以不同（如导入策略：合并普通档、
    // 覆盖与完整恢复 danger 档），故档位挂在条目上，由 dialSync 按当前项同步到拨盘。
    // extra 原样透传按钮上的 data-view / data-strategy / data-id 等属性，丢了功能就坏。
    // v4.5.163: 分派属性名逐项可指定 —— 确认模态尾部两项不同
    // （确认 data-action，取消 data-modal-close）。默认仍是 data-action。
    // v4.5.164: 禁用项发 aria-disabled 而非原生 disabled ——
    // 浏览器对 disabled 按钮根本不派发 click，拨盘停在禁用项时连解锁都做不到，整盘卡死。
    // 拦截交给闸门；能拨到、算序号、不能选中。
    const btns = items.map(it => `<button class="sfe-btn${it.cls ? ' ' + it.cls : ''} sfe-dial-item" ${it.attr || 'data-action'}="${it.dialAction}"${it.disabled ? ' aria-disabled="true"' : ''}${it.extra || ''}>${it.label}</button>`).join('');
    const rows = items.map((it, i) => `<div class="sfe-dial-opt${it.disabled ? ' is-disabled' : ''}" data-sfe-dial-opt="${i}"><span class="sfe-dial-opt-n">${i + 1}</span><span>${it.label}</span></div>`).join('');
    // v4.5.204: compact 变体 —— 头部那一格用。
    // 序号、展开按钮、展开面板三样都会改变按钮形态，故一律不出；
    // 免保护（is-compact）由闸门与 CSS 各自认这个类，见 handleDialClickCapture 与样式表。
    if (opts && opts.compact) {
      // v4.5.205: 循环切换 —— 首尾各克隆一份，停在克隆位时无动画跳回真身（dialWrapCompact）。
      //   [末项'] [首项] … [末项] [首项']
      // 克隆带同一个 data-action：即便在跳回之前点中克隆，分派结果也一样，
      // 不靠时序保证正确性。
      // 克隆**不得**复制 extra —— 设置项的 extra 里有 id="sfe-settings"，复制会造成重复 id。
      const clone = it => `<button class="sfe-btn${it.cls ? ' ' + it.cls : ''} sfe-dial-item" ${it.attr || 'data-action'}="${it.dialAction}" aria-hidden="true" tabindex="-1">${it.label}</button>`;
      const ring = items.length > 1
        ? clone(items[items.length - 1]) + btns + clone(items[0])
        : btns;
      return `<div class="sfe-dial is-compact">
          <div class="sfe-dial-row">
            <div class="sfe-dial-win"><div class="sfe-dial-scroll">${ring}</div></div>
          </div>
        </div>`;
    }
    return `<div class="sfe-dial">
          <div class="sfe-dial-row">
            <div class="sfe-dial-win"><div class="sfe-dial-scroll">${btns}</div></div>
            <span class="sfe-dial-index">1/${items.length}</span>
            <button class="sfe-icon sfe-dial-more" data-sfe-dial="more" aria-label="${t('allOptions')}">${sfeIcon('stack')}</button>
          </div>
          <div class="sfe-dial-panel">${rows}</div>
        </div>`;
  }

  function renderData() {
    const overview = getDataOverview();
    return `
      <div class="sfe-page-title"><button class="sfe-icon" data-action="back" aria-label="${escapeHtml(t('back'))}">${sfeIcon('back')}</button><span>${escapeHtml(t('dataManagement'))}</span></div>
      <div class="sfe-card">
        <div class="sfe-row"><strong>${escapeHtml(t('dataCurrent'))}</strong><span class="sfe-tag">${escapeHtml(t('schemaTag'))}</span></div>
        <div class="sfe-grid" style="margin-top:10px;">
          <div class="sfe-muted">${escapeHtml(t('sites'))}${t('chipColon')}<strong>${overview.siteCount}</strong></div>
          <div class="sfe-muted">${escapeHtml(t('groups'))}${t('chipColon')}<strong>${overview.groupCount}</strong></div>
          <div class="sfe-muted">${escapeHtml(t('runPlans'))}${t('chipColon')}<strong>${overview.planCount}</strong></div>
          <div class="sfe-muted">${escapeHtml(t('templates'))}${t('chipColon')}<strong>${overview.templateCount}</strong></div>
          <div class="sfe-muted">${escapeHtml(t('history'))}${t('chipColon')}<strong>${overview.historyCount}</strong></div>
          <div class="sfe-muted">${escapeHtml(t('logs'))}${t('chipColon')}<strong>${overview.logCount}</strong></div>
          <div class="sfe-muted">${escapeHtml(t('appearanceShort'))}${t('chipColon')}<strong>${escapeHtml(overview.themeText)}</strong></div>
          <div class="sfe-muted">${escapeHtml(t('languageShort'))}${t('chipColon')}<strong>${escapeHtml(overview.languageText)}</strong></div>
        </div>
        <div class="sfe-muted" style="margin-top:8px;">${escapeHtml(t('estimatedSize'))}${t('chipColon')}${escapeHtml(overview.sizeText)}</div>
      </div>

      <div class="sfe-card">
        <div class="sfe-row"><strong>${escapeHtml(t('configManagement'))}</strong><span class="sfe-tag">${escapeHtml(t('migrationShare'))}</span></div>
        ${renderDial([
          { dialAction: 'import-config', label: escapeHtml(t('importConfig')) },
          { dialAction: 'export-clean-current-config', label: t('exportCleanConfig') },
          { dialAction: 'export-config', label: escapeHtml(t('exportConfig')) },
          { dialAction: 'validate-current-config', label: escapeHtml(t('validateCurrentConfig')) },
          { dialAction: 'config-health-audit', label: t('configHealthCheck') },
          { dialAction: 'export-run-data', label: escapeHtml(t('exportRunData')) }
        ])}
      </div>

      <div class="sfe-card">
        <div class="sfe-row"><strong>${escapeHtml(t('backupRestore'))}</strong><span class="sfe-tag">${escapeHtml(t('fullBackup'))}</span></div>
        ${renderDial([
          { dialAction: 'export-backup', label: escapeHtml(t('exportBackup')) },
          { dialAction: 'import-backup', label: escapeHtml(t('importBackup')) }
        ])}
      </div>

      <div class="sfe-card">
        <div class="sfe-row"><strong>${escapeHtml(t('storageDiagnostics'))}</strong><span class="sfe-tag">GM / localStorage</span></div>
        ${renderDial([
          { dialAction: 'storage-diagnostics', label: escapeHtml(t('storageDiagnostics')) }
        ])}
      </div>

      <div class="sfe-card">
        <div class="sfe-row"><strong>${escapeHtml(t('dataCleanup'))}</strong><span class="sfe-tag status-failed">${escapeHtml(t('dangerOps'))}</span></div>
        ${renderDial([
          { dialAction: 'clear-current-logs', cls: 'small danger', label: escapeHtml(t('clearCurrentLogs')) },
          { dialAction: 'clear-history', cls: 'small danger', label: escapeHtml(t('clearRunHistory')) },
          { dialAction: 'clear-site-run-state', cls: 'small danger', label: escapeHtml(t('clearSiteRunState')) },
          { dialAction: 'clear-ui-prefs', cls: 'small danger', label: escapeHtml(t('resetUiPrefs')) },
          { dialAction: 'clear-all-data', cls: 'small danger', label: escapeHtml(t('clearAllData')) }
        ])}
      </div>
      

    `;
  }

  function formatStorageTime(ms) {
    const n = Number(ms || 0);
    if (!n) return t('storageUnknown');
    try { return new Date(n).toLocaleString(); } catch (err) { return String(n); }
  }

  function storageStatusLabel(diag) {
    if (!diag) return t('storageUnknown');
    if (!diag.gmValid && !diag.localValid) return t('storageBothEmpty');
    if (diag.contentSame) return t('storageSame');
    return diag.repaired ? t('storageDiffSynced') : t('storageDiff');
  }

  function renderStorageDiagnosticsBody() {
    const diag = Store.inspectSitesStorage(state.sites || []);
    state.storageDiagnostics = structuredCloneSafe(Store.diagnostics || {});
    const contentSameClass = diag.contentSame ? 'status-done' : 'status-failed';
    return `
      <div class="sfe-card">
        <div class="sfe-row"><strong>${t('sdInUse')}</strong><span class="sfe-tag">${escapeHtml(diag.source || 'unknown')}</span></div>
        <div class="sfe-muted" style="margin-top:8px;">${t('sdReason')}${t('chipColon')}${escapeHtml(diag.reason || '')}</div>
        <div class="sfe-muted" style="margin-top:6px;">${t('sdStatus')}${t('chipColon')}<span class="sfe-tag ${contentSameClass}">${escapeHtml(storageStatusLabel(diag))}</span></div>
      </div>
      <div class="sfe-card">
        <div class="sfe-row"><strong>GM ${t('sdStorage')}</strong><span class="sfe-tag">${diag.gmValid ? t('sdValid') : t('sdInvalid')}</span></div>
        <div class="sfe-grid" style="margin-top:10px;">
          <div class="sfe-muted">${t('sdSiteCount')}${t('chipColon')}<strong>${Number(diag.gmCount || 0)}</strong></div>
          <div class="sfe-muted">${t('sdConfigHash')}${t('chipColon')}<strong>${escapeHtml(diag.gmHash || '-')}</strong></div>
          <div class="sfe-muted">${t('sdLastWrite')}${t('chipColon')}<strong>${escapeHtml(formatStorageTime(diag.gmStoredAt))}</strong></div>
        </div>
      </div>
      <div class="sfe-card">
        <div class="sfe-row"><strong>localStorage</strong><span class="sfe-tag">${diag.localValid ? t('sdValid') : t('sdInvalid')}</span></div>
        <div class="sfe-grid" style="margin-top:10px;">
          <div class="sfe-muted">${t('sdSiteCount')}${t('chipColon')}<strong>${Number(diag.localCount || 0)}</strong></div>
          <div class="sfe-muted">${t('sdConfigHash')}${t('chipColon')}<strong>${escapeHtml(diag.localHash || '-')}</strong></div>
          <div class="sfe-muted">${t('sdLastWrite')}${t('chipColon')}<strong>${escapeHtml(formatStorageTime(diag.localStoredAt))}</strong></div>
        </div>
      </div>
      <div class="sfe-card">
        <div class="sfe-row"><strong>${t('sdRepairActions')}</strong><span class="sfe-tag status-waiting">${t('sdUseWithCare')}</span></div>
        ${renderDial([
          { dialAction: 'storage-recheck', label: escapeHtml(t('storageRecheck')) },
          { dialAction: 'storage-rewrite-current', label: escapeHtml(t('storageRewriteCurrent')) },
          { dialAction: 'storage-gm-to-local', label: escapeHtml(t('storageGmToLocal')) },
          { dialAction: 'storage-local-to-gm', label: escapeHtml(t('storageLocalToGm')) }
        ])}
        <div class="sfe-muted" style="margin-top:10px;">${t('sdRepairNote')}</div>
      </div>
    `;
  }

  function showStorageDiagnostics() {
    showModal(t('storageDiagnostics'), renderStorageDiagnosticsBody(), { modalMeta: { preserveCurrentView: true, originView: state.currentView } });
  }

  function logStorageDiagnostic(prefix) {
    const diag = state.storageDiagnostics && state.storageDiagnostics.sites;
    if (!diag) return;
    addLog(t('logStorageRecon', { prefix: prefix, source: diag.source, gmCount: diag.gmCount || 0, gmHash: diag.gmHash || '-', localCount: diag.localCount || 0, localHash: diag.localHash || '-', same: diag.contentSame ? t('storageSame') : t('storageDiffer') }), diag, { level: diag.contentSame ? 'info' : 'warning', status: diag.contentSame ? 'done' : 'matched', phase: 'storage' });
  }

  function recheckStorageDiagnostics() {
    state.sites = (Store.getReconciledSites(state.sites || []) || []).map(normalizeSite).filter(s => s.domain);
    state.storageDiagnostics = structuredCloneSafe(Store.diagnostics || {});
    logStorageDiagnostic(t('sdManualRecon'));
    showModal(t('storageDiagnostics'), renderStorageDiagnosticsBody(), { modalMeta: { preserveCurrentView: true, originView: state.currentView } });
    render();
  }

  function rewriteCurrentStorage() {
    saveSites();
    Store.inspectSitesStorage(state.sites || []);
    state.storageDiagnostics = structuredCloneSafe(Store.diagnostics || {});
    logStorageDiagnostic(t('sdRewritten'));
    showModal(t('storageDiagnostics'), renderStorageDiagnosticsBody(), { modalMeta: { preserveCurrentView: true, originView: state.currentView } });
    render();
  }

  function restoreStorageFrom(sourceName) {
    const label = sourceName === 'localStorage' ? 'localStorage' : 'GM';
    const list = Store.syncSitesFromSource(sourceName, state.sites || []);
    if (!Array.isArray(list)) { showToast(t('noValidSitesIn', { label: label })); return; }
    state.sites = list.map(normalizeSite).filter(s => s.domain);
    state.storageDiagnostics = structuredCloneSafe(Store.diagnostics || {});
    logStorageDiagnostic(t('sdRestoredFrom', { label: label }));
    showModal(t('storageDiagnostics'), renderStorageDiagnosticsBody(), { modalMeta: { preserveCurrentView: true, originView: state.currentView } });
    render();
  }

  function toggleSiteSortMode() {
    if (state.currentView !== 'site-manage') {
      go('site-manage');
      return;
    }
    if (!state.siteManageSortMode) {
      pushViewSnapshot({ view: 'site-manage', siteManageSortMode: false });
      state.siteManageSortMode = true;
    } else {
      state.siteManageSortMode = false;
      popSameViewSnapshot({ view: 'site-manage', siteManageSortMode: false });
    }
    render();
  }

  // v4.4.8.13.25: 排序改为显式菜单操作,不再依赖触摸拖拽。
  function siteSortOrderedIds() {
    return orderedSites().map(site => site.id);
  }

  function siteSortSiteById(id) {
    return (state.sites || []).find(site => site.id === id) || null;
  }

  function siteSortMoveTo(id, targetIndex) {
    const ids = siteSortOrderedIds();
    const from = ids.indexOf(id);
    if (from < 0) return false;
    let to = targetIndex;
    if (to < 0) to = 0;
    if (to > ids.length - 1) to = ids.length - 1;
    if (to === from) return false;
    ids.splice(to, 0, ids.splice(from, 1)[0]);
    applySiteOrderFromIds(ids);
    return true;
  }

  // v4.5.44: 锚点式移动 —— 先摘出待移站点，再按锚点在剩余序列中的位置插入。
  // 这样「之前/之后」的语义与最终落点严格一致，不受待移站点原本在锚点前还是后影响。
  function siteSortMoveRelative(id, anchorId, place) {
    const ids = siteSortOrderedIds();
    if (!id || !anchorId || id === anchorId) return false;
    const from = ids.indexOf(id);
    if (from < 0 || ids.indexOf(anchorId) < 0) return false;
    const rest = ids.slice();
    rest.splice(from, 1);
    const anchorPos = rest.indexOf(anchorId);
    if (anchorPos < 0) return false;
    const to = place === 'before' ? anchorPos : anchorPos + 1;
    rest.splice(to, 0, id);
    if (rest.join('\u0001') === ids.join('\u0001')) return false;
    applySiteOrderFromIds(rest);
    return true;
  }

  function applySiteSortAnchor(id, anchorId, place) {
    const site = siteSortSiteById(id);
    const anchor = siteSortSiteById(anchorId);
    const moved = siteSortMoveRelative(id, anchorId, place);
    closeModal({ silent: true });
    if (moved) {
      const ids = siteSortOrderedIds();
      showToast(t('smMovedTo', { anchor: anchor && (anchor.name || anchor.domain) || '', place: place === 'before' ? t('smBefore') : t('smAfter'), pos: ids.indexOf(id) + 1 }));
    } else if (site && anchor) {
      showToast(t('positionUnchanged'));
    }
    render();
  }

  function showSiteSortAnchorModal(id) {
    const site = siteSortSiteById(id);
    if (!site) return;
    const ids = siteSortOrderedIds();
    if (ids.indexOf(id) < 0 || ids.length <= 1) return;
    const rows = ids.map((otherId, index) => {
      if (otherId === id) return '';
      const other = siteSortSiteById(otherId);
      if (!other) return '';
      const label = escapeHtml(other.name || other.domain || otherId);
      return `
        <div class="sfe-row" style="align-items:center;gap:8px;margin-top:8px;">
          <span class="sfe-tag sfe-sort-index">${index + 1}</span>
          <span style="flex:1;min-width:0;">${label}</span>
          <button class="sfe-btn small" data-action="site-sort-before" data-id="${escapeHtml(id)}" data-anchor="${escapeHtml(otherId)}">${sfeIcon('up')}${t('smBefore')}</button>
          <button class="sfe-btn small" data-action="site-sort-after" data-id="${escapeHtml(id)}" data-anchor="${escapeHtml(otherId)}">${sfeIcon('down')}${t('smAfter')}</button>
        </div>
      `;
    }).join('');
    const body = `
      <div class="sfe-card">
        <div class="sfe-muted">${t('smAnchorHint', { name: escapeHtml(site.name || site.domain || '') })}</div>
      </div>
      <div class="sfe-card">${rows}</div>
    `;
    showModal(t('moveBesideTitle', { name: site.name || site.domain || '' }), body);
  }

  // v4.5.44: 按分组重排 —— 同组聚拢，组内保持既有相对顺序。
  // 组序取「首次出现顺序」，与 getGroups() 同源，结果可预期且幂等。
  function siteSortGroupPlan() {
    const ordered = siteSortOrderedIds().map(siteSortSiteById).filter(Boolean);
    const buckets = new Map();
    ordered.forEach(site => {
      const key = String(site.group || site.groupName || '');
      if (!buckets.has(key)) buckets.set(key, { key, name: site.groupName || site.group || t('ungrouped'), ids: [] });
      buckets.get(key).ids.push(site.id);
    });
    let groups = Array.from(buckets.values());
    // v4.5.59: 组序默认取「各组首个站点当前的位置」，但允许用户在弹窗里上下调整。
    // 仅当 state.siteSortGroupOrder 恰好是当前组集合的一个排列时才采用 ——
    // 分组增删后该数组会失配，此时自动回落到默认序，避免用陈旧顺序排出错误结果。
    const custom = Array.isArray(state.siteSortGroupOrder) ? state.siteSortGroupOrder.map(String) : [];
    const keys = groups.map(item => String(item.key));
    const valid = custom.length === keys.length
      && custom.slice().sort().join('\u0001') === keys.slice().sort().join('\u0001');
    if (valid) groups = custom.map(key => groups.find(item => String(item.key) === key)).filter(Boolean);
    const nextIds = groups.reduce((acc, item) => acc.concat(item.ids), []);
    const current = siteSortOrderedIds();
    return { groups, nextIds, changed: nextIds.join('\u0001') !== current.join('\u0001') };
  }

  function moveSiteSortGroup(key, delta) {
    const plan = siteSortGroupPlan();
    const keys = plan.groups.map(item => String(item.key));
    const from = keys.indexOf(String(key));
    const to = from + Number(delta || 0);
    if (from < 0 || to < 0 || to > keys.length - 1) return;
    keys.splice(to, 0, keys.splice(from, 1)[0]);
    state.siteSortGroupOrder = keys;
    showSiteSortByGroupModal();
  }

  function showSiteSortByGroupModal() {
    const plan = siteSortGroupPlan();
    if (!plan.groups.length) return;
    const total = plan.groups.length;
    const rows = plan.groups.map((item, index) => `
      <div class="sfe-row" style="align-items:center;gap:8px;margin-top:8px;">
        <span class="sfe-tag sfe-sort-index">${index + 1}</span>
        <span style="flex:1;min-width:0;">${escapeHtml(item.name)}</span>
        <span class="sfe-muted">${escapeHtml(t('smCountItems', { n: item.ids.length }))}</span>
        <button class="sfe-btn small sfe-btn-icon-only" data-action="site-sort-group-up" data-group="${escapeHtml(item.key)}" aria-label="${t('moveUp')}" title="${t('moveUp')}"${index <= 0 ? ' disabled' : ''}>${sfeIcon('up')}</button>
        <button class="sfe-btn small sfe-btn-icon-only" data-action="site-sort-group-down" data-group="${escapeHtml(item.key)}" aria-label="${t('moveDown')}" title="${t('moveDown')}"${index >= total - 1 ? ' disabled' : ''}>${sfeIcon('down')}</button>
      </div>
    `).join('');
    const body = `
      <div class="sfe-card">${rows}</div>
      <div class="sfe-card">
        ${renderDial([{ dialAction: 'perform-site-sort-by-group', cls: plan.changed ? 'danger' : '', disabled: !plan.changed, label: plan.changed ? t('confirmSortByGroup') : t('alreadyGroupOrder') }])}
      </div>
    `;
    showModal(t('sortByGroup'), body);
  }

  function applySiteSortByGroup() {
    const plan = siteSortGroupPlan();
    closeModal({ silent: true });
    if (!plan.changed) { showToast(t('alreadyGroupOrder')); return; }
    applySiteOrderFromIds(plan.nextIds);
    state.siteSortGroupOrder = [];
    showToast(t('reorderedByGroup', { groups: plan.groups.map(item => item.name).join(' → ') }));
    render();
  }

  function showSiteSortMenu(id) {
    const site = siteSortSiteById(id);
    if (!site) return;
    const ids = siteSortOrderedIds();
    const index = ids.indexOf(id);
    if (index < 0) return;
    const total = ids.length;
    const atTop = index <= 0;
    const atBottom = index >= total - 1;
    const body = `
      <div class="sfe-card">
        <div class="sfe-detail-kv"><div class="sfe-detail-kv-label">${t('smCurrentPos')}</div><div class="sfe-detail-kv-value">${t('smPosOf', { pos: index + 1, total: total })}</div></div>
      </div>
      <div class="sfe-card">
        ${renderDial([
        { dialAction: 'site-sort-top', label: `${sfeIcon('top')}${t('moveToTop')}`, disabled: atTop, extra: ` data-id="${escapeHtml(id)}"` },
        { dialAction: 'site-sort-to', label: `${sfeIcon('swap')}${t('moveToEllipsis')}`, disabled: total <= 1, extra: ` data-id="${escapeHtml(id)}"` },
        { dialAction: 'site-sort-anchor', label: `${sfeIcon('beside')}${t('moveBeside')}`, disabled: total <= 1, extra: ` data-id="${escapeHtml(id)}"` },
        { dialAction: 'site-sort-bottom', label: `${sfeIcon('bottom')}${t('moveToBottom')}`, disabled: atBottom, extra: ` data-id="${escapeHtml(id)}"` }
      ])}
      </div>
    `;
    showModal(t('sortMenuTitle', { name: site.name || site.domain || '' }), body);
  }

  function showSiteSortJumpModal(id) {
    const site = siteSortSiteById(id);
    if (!site) return;
    const ids = siteSortOrderedIds();
    const index = ids.indexOf(id);
    if (index < 0) return;
    const total = ids.length;
    if (total <= 1) return;
    const body = `
      <div class="sfe-card">
        <div class="sfe-muted">${t('smJumpHint', { pos: index + 1, total: total })}</div>
        <div class="sfe-field" style="margin-top:10px;">
          <input class="sfe-input" id="sfe-sort-to-input" type="number" inputmode="numeric" min="1" max="${total}" value="${index + 1}">
        </div>
        <button class="sfe-btn full" style="margin-top:10px;" data-action="site-sort-apply-to" data-id="${escapeHtml(id)}">${t('smConfirmMove')}</button>
      </div>
    `;
    showModal(t('moveToTitle', { name: site.name || site.domain || '' }), body);
  }

  function applySiteSortJumpFromUi(id) {
    const ids = siteSortOrderedIds();
    const index = ids.indexOf(id);
    if (index < 0) return;
    const total = ids.length;
    const input = document.getElementById('sfe-sort-to-input');
    let pos = Math.round(Number(input && input.value));
    if (!isFinite(pos) || pos < 1) pos = 1;
    if (pos > total) pos = total;
    const moved = siteSortMoveTo(id, pos - 1);
    closeModal({ silent: true });
    if (moved) showToast(t('movedToPosition', { pos: pos }));
    render();
  }

  function siteSortJump(id, where) {
    const ids = siteSortOrderedIds();
    const moved = siteSortMoveTo(id, where === 'top' ? 0 : ids.length - 1);
    closeModal({ silent: true });
    if (moved) showToast(where === 'top' ? t('movedToTop') : t('movedToBottom'));
    render();
  }

  function findThemedSelect(target) {
    const root = document.getElementById('sfe-root');
    if (!root || !target || !target.closest) return null;
    let select = null;
    if (target.matches && target.matches('select.sfe-select')) select = target;
    if (!select) {
      const directSelect = target.closest('select.sfe-select');
      if (directSelect) select = directSelect;
    }
    if (!select) {
      const shell = target.closest('.sfe-select-shell');
      if (shell && root.contains(shell)) select = shell.querySelector('select.sfe-select');
    }
    if (!select || select.disabled || select.multiple) return null;
    if (!root.contains(select)) return null;
    return select;
  }

  function getSelectSheetTitle(select) {
    if (!select) return t('chooseOption');
    const labelledBy = select.getAttribute('aria-labelledby');
    if (labelledBy) {
      const labelEl = document.getElementById(labelledBy);
      const text = labelEl && labelEl.textContent && labelEl.textContent.trim();
      if (text) return text;
    }
    const aria = select.getAttribute('aria-label') || select.getAttribute('title');
    if (aria && aria.trim()) return aria.trim();
    if (select.id) {
      try {
        const safeId = String(select.id).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
        const label = document.querySelector(`label[for="${safeId}"]`);
        const text = label && label.textContent && label.textContent.trim();
        if (text) return text;
      } catch (err) {}
    }
    const shell = select.closest('.sfe-select-shell');
    const prev = shell && shell.previousElementSibling;
    if (prev && prev.textContent && prev.textContent.trim() && /sfe-label/.test(prev.className || '')) return prev.textContent.trim();
    return t('chooseOption');
  }

  function themedSelectOptions(select) {
    if (!select) return [];
    return Array.from(select.options || []).map((option, index) => ({
      index,
      value: option.value,
      label: option.textContent || option.label || option.value,
      selected: option.selected,
      disabled: option.disabled
    }));
  }

  function suppressChoiceOpen(select, ms = 360) {
    state.choiceOpenSuppressUntil = Date.now() + ms;
    state.choiceOpenSuppressSelect = select || state.activeChoiceSelect || null;
  }

  function shouldSuppressChoiceOpen(select) {
    const until = Number(state.choiceOpenSuppressUntil || 0);
    if (!until || Date.now() > until) {
      state.choiceOpenSuppressUntil = 0;
      state.choiceOpenSuppressSelect = null;
      return false;
    }
    const blocked = state.choiceOpenSuppressSelect;
    return !blocked || !select || blocked === select;
  }

  function clearChoiceTriggerState(options = {}) {
    state.pendingChoiceSelect = null;
    state.pendingChoicePointerId = null;
    state.pendingChoiceAt = 0;
    state.pendingChoicePoint = null;
    state.pendingChoiceRect = null;
    if (!(options && options.keepScheduled)) {
      state.scheduledChoiceSelect = null;
      state.choiceOpenToken = null;
    }
  }

  function armChoiceTrigger(select, event) {
    if (!select || !document.contains(select)) {
      clearChoiceTriggerState();
      return;
    }
    state.pendingChoiceSelect = select;
    state.pendingChoicePointerId = event && event.pointerId == null ? null : event.pointerId;
    state.pendingChoiceAt = Date.now();
    state.pendingChoicePoint = event && Number.isFinite(event.clientX) && Number.isFinite(event.clientY)
      ? { x: event.clientX, y: event.clientY }
      : null;
    try {
      const anchor = select.closest('.sfe-select-shell') || select;
      const rect = anchor && anchor.getBoundingClientRect ? anchor.getBoundingClientRect() : null;
      state.pendingChoiceRect = rect ? { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom } : null;
    } catch (err) {
      state.pendingChoiceRect = null;
    }
  }

  function isEventNearArmedChoice(event, margin = 28) {
    const rect = state.pendingChoiceRect;
    if (!rect || !event || !Number.isFinite(event.clientX) || !Number.isFinite(event.clientY)) return true;
    return event.clientX >= rect.left - margin
      && event.clientX <= rect.right + margin
      && event.clientY >= rect.top - margin
      && event.clientY <= rect.bottom + margin;
  }

  function consumeArmedChoiceSelect(event, options = {}) {
    const select = state.pendingChoiceSelect;
    const at = Number(state.pendingChoiceAt || 0);
    const ageOk = !!at && (Date.now() - at) <= (options.maxAgeMs || 650);
    const samePointer = !event
      || state.pendingChoicePointerId == null
      || event.pointerId == null
      || state.pendingChoicePointerId === event.pointerId;
    const near = options.skipNearCheck ? true : isEventNearArmedChoice(event);
    const valid = !!select && document.contains(select) && ageOk && samePointer && near;
    clearChoiceTriggerState({ keepScheduled: options.keepScheduled });
    return valid ? select : null;
  }

  function closeChoiceSheet(options = {}) {
    const root = document.getElementById('sfe-root');
    const closingSelect = state.activeChoiceSelect || state.pendingChoiceSelect || state.scheduledChoiceSelect || null;
    if (options && options.suppressReopen) suppressChoiceOpen(closingSelect);
    document.querySelectorAll('.sfe-choice-sheet-layer').forEach(layer => layer.remove());
    if (root) root.querySelectorAll('.sfe-select-shell.is-themed-select-active').forEach(el => el.classList.remove('is-themed-select-active'));
    if (closingSelect && typeof closingSelect.focus === 'function' && document.contains(closingSelect) && !(options && options.noFocus)) {
      try { closingSelect.focus({ preventScroll: true }); } catch (err) {}
    }
    state.activeChoiceSelect = null;
    state.choiceSheetGesture = null;
    clearChoiceTriggerState();
  }

  function closeTransientOverlays(options = {}) {
    // v4.3.4.5: keep all short-lived UI layers tied to the current render/modal
    // lifecycle. These layers are visual helpers only; closing them must never
    // change site run state, Patch rules, configs, or execution flow.
    closeChoiceSheet({ suppressReopen: true, noFocus: true });
    try { closeRunMenus(); } catch (err) {}
    document.querySelectorAll('.sfe-popover,.sfe-dropdown-layer,.sfe-floating-menu').forEach(layer => {
      if (layer && layer.parentNode && !layer.closest('.sfe-modal-card')) layer.remove();
    });
    if (options && options.clearPress) {
      document.querySelectorAll('.sfe-press-clean,.sfe-press-active').forEach(el => {
        el.classList.remove('sfe-press-clean');
        el.classList.remove('sfe-press-active');
      });
    }
  }

  function clampNumber(value, min, max) {
    if (!Number.isFinite(value)) return min;
    return Math.min(Math.max(value, min), max);
  }

  function getThemedChoicePlacement(select, options) {
    const shortList = (options || []).length > 0 && (options || []).length <= 8;
    if (!shortList || !select || typeof select.getBoundingClientRect !== 'function') {
      return { mode: 'sheet' };
    }
    const anchor = select.closest('.sfe-select-shell') || select;
    const rect = anchor.getBoundingClientRect();
    const viewportW = Math.max(320, window.innerWidth || document.documentElement.clientWidth || 320);
    const viewportH = Math.max(320, window.innerHeight || document.documentElement.clientHeight || 320);
    const margin = 12;
    const gap = 6;
    const itemHeight = 52;
    const estimatedHeight = Math.min(360, Math.max(64, (options.length * itemHeight) + 12));
    const minPopoverHeight = Math.min(estimatedHeight, 140);
    const spaceBelow = viewportH - rect.bottom - margin - gap;
    const spaceAbove = rect.top - margin - gap;
    let top;
    let maxHeight;
    if (spaceBelow >= minPopoverHeight || spaceBelow >= spaceAbove) {
      top = rect.bottom + gap;
      maxHeight = Math.max(96, Math.min(estimatedHeight, spaceBelow));
    } else {
      maxHeight = Math.max(96, Math.min(estimatedHeight, spaceAbove));
      top = rect.top - gap - maxHeight;
    }
    const width = Math.min(Math.max(rect.width, 220), viewportW - margin * 2);
    const left = clampNumber(rect.left, margin, viewportW - margin - width);
    top = clampNumber(top, margin, viewportH - margin - maxHeight);
    return { mode: 'popover', left, top, width, maxHeight };
  }

  function copyChoiceThemeVars(layer, root) {
    // v4.4.8.11.0 UI Kernel Foundation: body-level choice sheets use the shared Portal Adapter.
    // data-sfe-theme-route remains a compatibility marker only.
    copyPortalTokens(layer, root, { floating: 'choice' });
  }

  function consumeChoicePortalEvent(event, options = {}) {
    if (!event) return;
    if (options && options.preventDefault) {
      try { event.preventDefault(); } catch (err) {}
    }
    try { event.stopPropagation(); } catch (err) {}
    if (typeof event.stopImmediatePropagation === 'function') {
      try { event.stopImmediatePropagation(); } catch (err) {}
    }
  }

  function choiceSheetEventPoint(event) {
    if (!event) return { x: 0, y: 0 };
    const touch = event.changedTouches && event.changedTouches[0]
      ? event.changedTouches[0]
      : (event.touches && event.touches[0] ? event.touches[0] : null);
    const src = touch || event;
    return {
      x: Number.isFinite(src.clientX) ? src.clientX : 0,
      y: Number.isFinite(src.clientY) ? src.clientY : 0
    };
  }

  function installChoiceSheetTouchShield(ms = 560) {
    try { document.querySelectorAll('.sfe-choice-touch-shield').forEach(el => el.remove()); } catch (err) {}
    const shield = document.createElement('div');
    shield.className = 'sfe-choice-touch-shield';
    shield.setAttribute('aria-hidden', 'true');
    shield.setAttribute('data-sfe-floating', 'choice-touch-shield');
    const eat = event => consumeChoicePortalEvent(event, { preventDefault: true });
    ['pointerdown', 'pointerup', 'pointermove', 'pointercancel', 'touchstart', 'touchmove', 'touchend', 'touchcancel', 'mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu'].forEach(type => {
      try { shield.addEventListener(type, eat, { capture: true, passive: false }); } catch (err) {}
    });
    document.body.appendChild(shield);
    window.setTimeout(() => {
      try { if (shield && shield.parentNode) shield.remove(); } catch (err) {}
    }, ms);
  }

  function suppressChoiceSheetClickThrough(ms = 620) {
    state.choiceSheetClickThroughSuppressUntil = Date.now() + ms;
    state.choiceSheetClickThroughBlockNext = true;
    installChoiceSheetTouchShield(Math.max(360, ms));
  }

  function shouldSuppressChoiceSheetClickThrough(event) {
    const until = Number(state.choiceSheetClickThroughSuppressUntil || 0);
    if (!until || Date.now() > until || !state.choiceSheetClickThroughBlockNext) {
      state.choiceSheetClickThroughSuppressUntil = 0;
      state.choiceSheetClickThroughBlockNext = false;
      return false;
    }
    const target = event && event.target;
    if (target && target.closest && (target.closest('.sfe-choice-sheet-layer') || target.closest('.sfe-choice-touch-shield'))) return false;
    return true;
  }

  function handleChoiceSheetClickThroughGuard(event) {
    if (!shouldSuppressChoiceSheetClickThrough(event)) return;
    if (event && event.type === 'focusin' && event.target && typeof event.target.blur === 'function') {
      try { event.target.blur(); } catch (err) {}
    }
    consumeChoicePortalEvent(event, { preventDefault: true });
  }

  function classifyChoiceSheetTarget(layer, target) {
    if (!layer || !target || !target.closest) return { kind: 'unknown' };
    const option = target.closest('[data-action="choice-sheet-select"]');
    if (option && layer.contains(option)) return { kind: 'option', option };
    const close = target.closest('[data-action="choice-sheet-close"]');
    if (close && layer.contains(close)) return { kind: 'close', close };
    const sheet = target.closest('.sfe-choice-sheet');
    if (sheet && layer.contains(sheet)) {
      const list = target.closest('.sfe-choice-list');
      return { kind: list ? 'sheetBlank' : 'sheetChrome', sheet, list };
    }
    return { kind: 'backdrop' };
  }

  function sameChoiceSheetOption(a, b) {
    return !!a && !!b && a === b;
  }

  function isChoiceSheetBlankHit(hit) {
    return !!hit && (hit.kind === 'backdrop' || hit.kind === 'sheetBlank' || hit.kind === 'sheetChrome');
  }

  function sameChoiceSheetBlankZone(a, b) {
    if (!isChoiceSheetBlankHit(a) || !isChoiceSheetBlankHit(b)) return false;
    if (a.kind === 'backdrop' || b.kind === 'backdrop') return a.kind === b.kind;
    return true;
  }

  function handleChoiceSheetLayerPointerDown(event) {
    if (event && event.type && event.type.indexOf('touch') === 0 && window.PointerEvent) {
      consumeChoicePortalEvent(event);
      return;
    }
    const layer = event.currentTarget;
    if (!layer) return;
    const point = choiceSheetEventPoint(event);
    const hit = classifyChoiceSheetTarget(layer, event.target);
    state.choiceSheetGesture = {
      layer,
      kind: hit.kind,
      option: hit.option || null,
      close: hit.close || null,
      startX: point.x,
      startY: point.y,
      moved: false,
      pointerId: event.pointerId == null ? null : event.pointerId,
      at: Date.now()
    };
    // Keep all choice portal gestures inside the top-level body portal, but do
    // not prevent default for sheet/list touches so native inertial scrolling
    // remains available on mobile. Backdrop taps are resolved on pointerup.
    consumeChoicePortalEvent(event, { preventDefault: hit.kind === 'backdrop' });
  }

  function handleChoiceSheetLayerPointerMove(event) {
    if (event && event.type && event.type.indexOf('touch') === 0 && window.PointerEvent) {
      consumeChoicePortalEvent(event);
      return;
    }
    const gesture = state.choiceSheetGesture;
    if (!gesture) return;
    const point = choiceSheetEventPoint(event);
    const dx = Math.abs(point.x - gesture.startX);
    const dy = Math.abs(point.y - gesture.startY);
    if (dx > 8 || dy > 8) gesture.moved = true;
    const prevent = gesture.kind === 'backdrop';
    consumeChoicePortalEvent(event, { preventDefault: prevent });
  }

  function handleChoiceSheetLayerPointerUp(event) {
    if (event && event.type && event.type.indexOf('touch') === 0 && window.PointerEvent) {
      consumeChoicePortalEvent(event);
      return;
    }
    const layer = event.currentTarget;
    const gesture = state.choiceSheetGesture;
    const point = choiceSheetEventPoint(event);
    const hit = classifyChoiceSheetTarget(layer, event.target);
    const moved = !!gesture && (gesture.moved || Math.abs(point.x - gesture.startX) > 8 || Math.abs(point.y - gesture.startY) > 8);
    state.choiceSheetSuppressClickUntil = Date.now() + 420;
    state.choiceSheetGesture = null;
    consumeChoicePortalEvent(event, { preventDefault: !moved && (hit.kind === 'option' || hit.kind === 'close' || isChoiceSheetBlankHit(hit)) });
    if (moved) return;
    if (gesture && gesture.kind === 'close' && hit.kind === 'close') {
      suppressChoiceSheetClickThrough();
      closeChoiceSheet({ suppressReopen: true, noFocus: true });
      return;
    }
    if (gesture && gesture.kind === 'option' && hit.kind === 'option' && sameChoiceSheetOption(gesture.option, hit.option)) {
      suppressChoiceSheetClickThrough();
      selectThemedChoice(hit.option);
      return;
    }
    if (gesture && isChoiceSheetBlankHit(gesture) && isChoiceSheetBlankHit(hit) && sameChoiceSheetBlankZone(gesture, hit)) {
      suppressChoiceSheetClickThrough();
      closeChoiceSheet({ suppressReopen: true, noFocus: true });
    }
  }

  function handleChoiceSheetLayerClick(event) {
    const layer = event.currentTarget;
    if (!layer) return;
    if (Date.now() < Number(state.choiceSheetSuppressClickUntil || 0)) {
      consumeChoicePortalEvent(event, { preventDefault: true });
      return;
    }
    const hit = classifyChoiceSheetTarget(layer, event.target);
    consumeChoicePortalEvent(event, { preventDefault: true });
    if (hit.kind === 'close') {
      suppressChoiceSheetClickThrough();
      closeChoiceSheet({ suppressReopen: true, noFocus: true });
      return;
    }
    if (hit.kind === 'option') {
      suppressChoiceSheetClickThrough();
      selectThemedChoice(hit.option);
      return;
    }
    if (isChoiceSheetBlankHit(hit)) {
      suppressChoiceSheetClickThrough();
      closeChoiceSheet({ suppressReopen: true, noFocus: true });
    }
  }

  function handleChoiceSheetDocumentKeydown(event) {
    if (event.key === 'Escape' && document.querySelector('.sfe-choice-sheet-layer')) {
      event.preventDefault();
      event.stopPropagation();
      closeChoiceSheet();
    }
  }

  // v4.5.204: 头部外观 / 语言的选项弹层。
  // openThemedSelectSheet 要一个在文档里的 <select>（selectThemedChoice 会查
  // document.contains），而外观页那两个 select 只在管理页渲染时存在。
  // 头部随时可点，故临时造一个挂进拨盘窗口 —— 挂在那里是为了让弹层锚到按钮下方
  // （getThemedChoicePlacement 按 .sfe-select-shell 的 rect 定位）。
  // 弹层里没有保存按钮，所以选完即落盘，不沿用外观页「改完再点保存」的语义。
  function openHeaderAppearanceChoice(kind) {
    const root = document.getElementById('sfe-root');
    const win = root && root.querySelector('.sfe-header .sfe-dial.is-compact .sfe-dial-win');
    if (!win) return;
    root.querySelectorAll('.sfe-header-choice-host').forEach(el => el.remove());   // 清掉上一次的
    const cfg = getAppearanceSettings();
    const isLang = kind === 'language';
    const options = isLang
      ? [{ value: 'zh-CN', label: t('simplifiedChinese') },
         { value: 'en-US', label: t('english') },
         { value: 'auto', label: t('followBrowser') }]
      : [{ value: 'system', label: t('followSystem') },
         { value: 'dark', label: t('darkTheme') },
         { value: 'light', label: t('lightTheme') }];
    const value = isLang ? cfg.language : (cfg.theme === 'auto' ? 'system' : cfg.theme);
    const host = document.createElement('div');
    host.className = 'sfe-select-shell sfe-header-choice-host';
    // aria-label 决定弹层标题（getSelectSheetTitle 优先读它）
    host.innerHTML = `<select id="sfe-header-choice" class="sfe-select" aria-label="${escapeHtml(isLang ? t('language') : t('theme'))}">${renderSelectOptions(options, value)}</select>`;
    win.appendChild(host);
    const select = host.querySelector('select');
    if (!select) { host.remove(); return; }
    select.addEventListener('change', () => {
      const picked = String(select.value || '');
      if (isLang) cfg.language = ['zh-CN', 'en-US', 'auto'].includes(picked) ? picked : cfg.language;
      else cfg.theme = ['system', 'dark', 'light'].includes(picked) ? picked : cfg.theme;
      saveSettings();
      updateAppearanceClass();
      render();
      showToast(t('toastAppearanceSaved'));
    });
    openThemedSelectSheet(select);
  }

  function openThemedSelectSheet(select) {
    const root = document.getElementById('sfe-root');
    if (!root || !select) return;
    closeChoiceSheet();
    state.activeChoiceSelect = select;
    state.choiceSheetOpenedAt = Date.now();   // v4.5.288: 见 handleThemedSelectClick
    // v4.5.290: Firefox 内核（Iris 的 GeckoView）把打开它的那次点按的 click 派给抬手处——这时
    // 选项层已经盖上来（实测打开后 7ms 到达），落在空白处就关、落在选项上就选。打开后 400ms
    // 内落在层上的 click 一律吞掉；之后照常。Chromium 派给按下处，本来就不受影响。
    state.choiceSheetSuppressClickUntil = Math.max(Number(state.choiceSheetSuppressClickUntil || 0), Date.now() + 400);
    const shell = select.closest('.sfe-select-shell');
    if (shell) shell.classList.add('is-themed-select-active');
    const options = themedSelectOptions(select);
    const title = getSelectSheetTitle(select);
    const placement = getThemedChoicePlacement(select, options);
    const layer = document.createElement('div');
    layer.className = `sfe-choice-sheet-layer is-${placement.mode || 'sheet'}`;
    layer.setAttribute('role', 'presentation');
    copyChoiceThemeVars(layer, root);
    if (placement.mode === 'popover') {
      layer.style.setProperty('--sfe-choice-left', `${Math.round(placement.left)}px`);
      layer.style.setProperty('--sfe-choice-top', `${Math.round(placement.top)}px`);
      layer.style.setProperty('--sfe-choice-width', `${Math.round(placement.width)}px`);
      layer.style.setProperty('--sfe-choice-max-height', `${Math.round(placement.maxHeight)}px`);
    }
    const list = options.length ? options.map(opt => {
      const disabled = opt.disabled ? ' disabled aria-disabled="true"' : '';
      const selected = opt.selected ? ' is-selected' : '';
      return `<button type="button" class="sfe-choice-option${selected}" data-action="choice-sheet-select" data-value="${escapeHtml(opt.value)}" data-index="${opt.index}" role="option" aria-selected="${opt.selected ? 'true' : 'false'}"${disabled}><span class="sfe-choice-option-label">${escapeHtml(opt.label)}</span><span class="sfe-choice-check" aria-hidden="true"></span></button>`;
    }).join('') : `<div class="sfe-muted" style="padding:14px;">${escapeHtml(t('noOptions'))}</div>`;
    layer.innerHTML = `
      <div class="sfe-choice-sheet" role="listbox" aria-label="${escapeHtml(title)}">
        <div class="sfe-choice-sheet-head">
          <div class="sfe-choice-sheet-title">${escapeHtml(title)}</div>
          <button type="button" class="sfe-choice-sheet-close" data-action="choice-sheet-close" aria-label="${escapeHtml(t('closeSheet'))}">${sfeIcon('close')}</button>
        </div>
        <div class="sfe-choice-list">${list}</div>
      </div>
    `;
    layer.addEventListener('pointerdown', handleChoiceSheetLayerPointerDown, { capture: true, passive: false });
    layer.addEventListener('pointerup', handleChoiceSheetLayerPointerUp, { capture: true, passive: false });
    layer.addEventListener('pointermove', handleChoiceSheetLayerPointerMove, { capture: true, passive: false });
    layer.addEventListener('touchstart', handleChoiceSheetLayerPointerDown, { capture: true, passive: false });
    layer.addEventListener('touchmove', handleChoiceSheetLayerPointerMove, { capture: true, passive: false });
    layer.addEventListener('touchend', handleChoiceSheetLayerPointerUp, { capture: true, passive: false });
    layer.addEventListener('click', handleChoiceSheetLayerClick, { capture: true, passive: false });
    document.body.appendChild(layer);
    const selected = layer.querySelector('.sfe-choice-option.is-selected');
    if (selected && typeof selected.scrollIntoView === 'function') {
      try { selected.scrollIntoView({ block: 'nearest' }); } catch (err) {}
    }
  }

  function scheduleThemedSelectSheet(select) {
    if (!select || !document.contains(select) || !findThemedSelect(select)) return;
    const token = `${Date.now()}_${Math.random().toString(36).slice(2)}`;
    state.scheduledChoiceSelect = select;
    state.choiceOpenToken = token;
    window.setTimeout(() => {
      if (state.choiceOpenToken !== token || state.scheduledChoiceSelect !== select) return;
      if (!select || !document.contains(select) || !findThemedSelect(select)) return;
      state.scheduledChoiceSelect = null;
      state.choiceOpenToken = null;
      openThemedSelectSheet(select);
    }, 0);
  }

  function selectThemedChoice(button) {
    const select = state.activeChoiceSelect;
    if (!select || !document.contains(select) || !button) { closeChoiceSheet(); return; }
    const idx = Number(button.dataset.index);
    const option = Number.isFinite(idx) ? select.options[idx] : null;
    if (!option || option.disabled) return;
    const oldValue = select.value;
    select.value = option.value;
    option.selected = true;
    closeChoiceSheet({ noFocus: true });
    if (oldValue !== select.value) {
      if (zeroSyncBasicSelectDirect(select, { render: true, toast: false })) return;
      try { select.dispatchEvent(new Event('input', { bubbles: true })); } catch (err) {}
      try { select.dispatchEvent(new Event('change', { bubbles: true })); } catch (err) {}
    }
  }

  function handleThemedSelectPointerDown(event) {
    const select = findThemedSelect(event.target);
    if (!select) {
      clearChoiceTriggerState();
      if (document.querySelector('.sfe-choice-sheet-layer')) closeChoiceSheet({ suppressReopen: true, noFocus: true });
      return;
    }
    const openLayer = document.querySelector('.sfe-choice-sheet-layer');
    if (openLayer && state.activeChoiceSelect === select) {
      event.preventDefault();
      event.stopPropagation();
      suppressChoiceSheetClickThrough();
      closeChoiceSheet({ suppressReopen: true, noFocus: true });
      return;
    }
    armChoiceTrigger(select, event);
    event.preventDefault();
    event.stopPropagation();
  }

  function handleThemedSelectPointerUp(event) {
    const armedSelect = consumeArmedChoiceSelect(event, { keepScheduled: true });
    const select = armedSelect;
    if (!select || !document.contains(select)) return;
    event.preventDefault();
    event.stopPropagation();
    if (state.scheduledChoiceSelect === select) return;
    if (shouldSuppressChoiceOpen(select)) return;
    scheduleThemedSelectSheet(select);
  }

  function handleThemedSelectClick(event) {
    const actionTarget = event.target && event.target.closest && event.target.closest('[data-action="choice-sheet-close"],[data-action="choice-sheet-select"]');
    if (actionTarget) return;
    const layer = event.target && event.target.closest && event.target.closest('.sfe-choice-sheet-layer');
    // v4.5.288: Firefox 内核（Iris 用的 GeckoView）把一次点按的 click 派给抬手处的元素——那时选项
    // 层已经盖上来了，于是打开它的那一下又把它关掉（一闪就没）。Chromium 派给按下处，不会这样。
    // 刚打开的那一刻落在层上的 click 是同一次点按的，吞掉不关。
    if (layer && event.target === layer && Date.now() - Number(state.choiceSheetOpenedAt || 0) < 600) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (layer && event.target === layer) {
      event.preventDefault();
      event.stopPropagation();
      closeChoiceSheet({ suppressReopen: true, noFocus: true });
      return;
    }
    const directSelect = findThemedSelect(event.target);
    if (!directSelect) {
      clearChoiceTriggerState();
      if (document.querySelector('.sfe-choice-sheet-layer')) closeChoiceSheet({ suppressReopen: true, noFocus: true });
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (state.scheduledChoiceSelect === directSelect) {
      clearChoiceTriggerState({ keepScheduled: true });
      return;
    }
    // v4.3.4.4: click is no longer an independent opener. It only protects the
    // native select after pointerup has already consumed an explicit pointerdown
    // authorization. Without that same-gesture authorization, a click on stale or
    // indirectly focused select-like UI must not resurrect a choice popover.
    clearChoiceTriggerState();
  }

  function handleThemedSelectKeydown(event) {
    if (event.key === 'Escape' && document.querySelector('.sfe-choice-sheet-layer')) {
      event.preventDefault();
      closeChoiceSheet();
      return;
    }
    const select = findThemedSelect(event.target);
    if (!select) return;
    if (['Enter', ' ', 'Spacebar', 'ArrowDown'].includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      if (document.querySelector('.sfe-choice-sheet-layer') && state.activeChoiceSelect === select) {
        closeChoiceSheet({ suppressReopen: true });
      } else if (!shouldSuppressChoiceOpen(select)) {
        openThemedSelectSheet(select);
      }
    }
  }

  function applyHistoryFilterFromUi() {
    const logger = getLoggerSettings();
    logger.historyGroup = document.getElementById('sfe-history-filter-group')?.value || 'all';
    logger.historySiteId = document.getElementById('sfe-history-filter-site')?.value || 'all';
    logger.historyStatus = document.getElementById('sfe-history-filter-status')?.value || 'all';
    logger.historyLimit = document.getElementById('sfe-history-filter-limit')?.value || '100';
    saveSettings();
    render();
    showToast(t('toastFilterApplied'));
  }

  function resetHistoryFilter() {
    const logger = getLoggerSettings();
    logger.historyGroup = 'all';
    logger.historySiteId = 'all';
    logger.historyStatus = 'all';
    logger.historyLimit = '100';
    saveSettings();
    render();
    showToast(t('toastFilterReset'));
  }

  function exportFilteredHistoryJson() {
    const rows = getFilteredHistoryWithIndex();
    if (!rows.length) { showToast(t('toastNoHistoryExport')); return; }
    const payload = {
      app: APP.name,
      version: APP.version,
      exportedAt: nowIso(),
      filter: historyFilterSettings(),
      history: rows.map(row => row.run)
    };
    downloadText(exportFileName('history-filtered', 'json'), JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    showToast(t('toastHistoryExported'));
  }

  function deleteHistoryItem(index) {
    const n = Number(index);
    if (!Number.isFinite(n) || !state.history[n]) { showToast(t('toastHistoryNotFound')); return; }
    state.history.splice(n, 1);
    saveHistory();
    render();
    showToast(t('toastHistoryDeleted'));
  }

  function saveLogSettingsFromUi() {
    const checked = document.querySelector('input[name="sfe-log-mode"]:checked');
    const mode = checked ? checked.value : 'normal';
    const logger = getLoggerSettings();
    logger.mode = ['normal', 'detail', 'debug'].includes(mode) ? mode : 'normal';
    saveSettings();
    render();
    showToast(t('logModeIs', { mode: loggerModeLabel(logger.mode) }));
  }

  function confirmationLevelClass(level) {
    const key = String(level || 'warning').toLowerCase();
    if (['danger', 'warning', 'info'].includes(key)) return key;
    return 'warning';
  }

  function renderDataAttributes(attrs) {
    const obj = attrs && typeof attrs === 'object' ? attrs : {};
    return Object.keys(obj).filter(key => obj[key] != null).map(key => ` data-${escapeHtml(String(key))}="${escapeHtml(String(obj[key]))}"`).join('');
  }

  function renderActionConfirmationCard(options = {}) {
    const level = confirmationLevelClass(options.level);
    const tag = options.tag || (level === 'danger' ? t('highRisk') : level === 'warning' ? t('needsConfirm') : t('confirmTag'));
    const title = options.title || t('confirmThisAction');
    const subtitle = options.subtitle || t('confirmScopeFirst');
    const details = Array.isArray(options.details) ? options.details.filter(Boolean) : [];
    const confirmAction = options.confirmAction || '';
    const confirmData = options.confirmData || {};
    const confirmLabel = options.confirmLabel || t('confirmWord');
    const cancelLabel = options.cancelLabel || t('cancelWord');
    const phrase = String(options.confirmPhrase || '').trim();
    const inputId = phrase ? (options.inputId || ('sfe-confirm-phrase-' + Math.random().toString(36).slice(2))) : '';
    const phraseHtml = phrase ? `
      <div class="sfe-confirm-phrase">
        <div class="sfe-muted">${t('typePhraseHintPre')}<strong>${escapeHtml(phrase)}</strong> ${t('typePhraseHintPost')}</div>
        <input class="sfe-input sfe-confirm-phrase-input" id="${escapeHtml(inputId)}" autocomplete="off" placeholder="${t('typePhrasePlaceholder')}${t('chipColon')}${escapeHtml(phrase)}">
      </div>` : '';
    const detailHtml = details.length ? `<div class="sfe-confirm-detail-list">${details.map(item => `<div class="sfe-confirm-detail">${escapeHtml(item)}</div>`).join('')}</div>` : '';
    const extraHtml = options.extraHtml || '';
    const confirmAttrs = renderDataAttributes(confirmData);
    const phraseAttrs = phrase ? ` data-confirm-phrase="${escapeHtml(phrase)}" data-confirm-input="${escapeHtml(inputId)}"` : '';
    return `<div class="sfe-card sfe-card-action sfe-detail-card sfe-detail-action sfe-confirm-card is-${escapeHtml(level)}">
      <div class="sfe-detail-head"><div class="sfe-confirm-title">${escapeHtml(title)}</div><span class="sfe-tag ${level === 'danger' ? 'side-effect' : ''}">${escapeHtml(tag)}</span></div>
      <div class="sfe-confirm-subtitle">${escapeHtml(subtitle)}</div>
      ${detailHtml}
      ${extraHtml}
      ${phraseHtml}
      ${renderDial([
        { dialAction: escapeHtml(confirmAction), cls: level === 'danger' ? 'danger' : 'primary', label: escapeHtml(confirmLabel), extra: `${confirmAttrs}${phraseAttrs}` },
        { dialAction: '1', attr: 'data-modal-close', label: escapeHtml(cancelLabel) }
      ])}
    </div>`;
  }

  function showActionConfirmModal(title, options = {}) {
    const meta = Object.prototype.hasOwnProperty.call(options, 'modalMeta')
      ? options.modalMeta
      : { preserveCurrentView: true, originView: state.currentView };
    showModal(title || t('confirmAction'), renderActionConfirmationCard(options), {
      preserveExistingModal: !!options.preserveExistingModal,
      modalMeta: meta
    });
  }

  function checkConfirmPhrase(target) {
    const phrase = String(target && target.dataset && target.dataset.confirmPhrase || '').trim();
    if (!phrase) return true;
    const inputId = target.dataset.confirmInput || '';
    const input = inputId ? document.getElementById(inputId) : (target.closest('.sfe-modal') && target.closest('.sfe-modal').querySelector('.sfe-confirm-phrase-input'));
    const value = String(input && input.value || '').trim();
    if (value !== phrase) {
      showToast(t('typePhraseFirst', { phrase: phrase }));
      if (input && typeof input.focus === 'function') input.focus();
      return false;
    }
    return true;
  }


  function confirmDataImport(strategy) {
    const pending = state.pendingImport;
    if (!pending) { showToast(t('noPendingImport')); return; }
    const mode = String(strategy || 'merge');
    const count = Array.isArray(pending.sites) ? pending.sites.length : 0;
    const scriptRisk = pending.scriptRisk || scriptRiskSummaryForSites(pending.sites || []);
    const isRestore = mode === 'restore';
    const isOverwrite = mode === 'overwrite';
    const level = (isRestore || isOverwrite) ? 'danger' : (scriptRisk && scriptRisk.total ? 'warning' : 'info');
    const title = isRestore ? t('importFullRestore') : isOverwrite ? t('importOverwriteSites') : t('importMergeSites');
    const phrase = isRestore ? t('importRestore') : isOverwrite ? t('importOverwrite') : '';
    const details = isRestore ? [
      t('aboutToRestoreN', { n: count }),
      t('restoreOverwritesAll'),
      t('continueAfterBackup'),
      t('importNeverRunsSite')
    ] : isOverwrite ? [
      t('aboutToImportN', { n: count }),
      t('overwriteReplacesList'),
      t('overwriteKeepsLogs'),
      t('importItselfNeverRuns')
    ] : [
      t('aboutToMergeN', { n: count }),
      t('mergeUpdatesSameDomain'),
      t('mergeKeepsOrder'),
      t('mergeNeverRunsSite')
    ];
    if (scriptRisk && scriptRisk.total && getAdvancedSettings().warnOnImportScriptConfig !== false) {
      details.push(t('containsRiskyScripts', { n: scriptRisk.total }));
    }
    showActionConfirmModal(title, {
      level,
      tag: isRestore ? t('importRestore') : isOverwrite ? t('importOverwrite') : t('importMerge'),
      title,
      subtitle: t('confirmImportScope'),
      details,
      extraHtml: scriptRisk && scriptRisk.total ? renderScriptPermissionSummary(scriptRisk) : '',
      confirmAction: 'perform-data-import',
      confirmData: { strategy: mode },
      confirmPhrase: phrase,
      confirmLabel: isRestore ? t('confirmFullRestore') : isOverwrite ? t('confirmOverwriteImport') : t('confirmMergeImport')
    });
  }

  function confirmClearCurrentLogs() {
    showActionConfirmModal(t('clearCurrentLogs'), {
      level: 'warning',
      tag: t('clearLogsTitle'),
      title: t('clearCurrentLogs'),
      subtitle: t('clearLogsDesc'),
      details: [t('noRunTriggered'), t('latestStatesUnchanged')],
      confirmAction: 'perform-clear-current-logs',
      confirmLabel: t('confirmClearLogsPhrase')
    });
  }

  function confirmDeleteHistoryItem(index) {
    const item = state.history[Number(index)];
    if (!item) { showToast(t('toastHistoryNotFound')); return; }
    showActionConfirmModal(t('deleteHistoryEntry'), {
      level: 'warning',
      tag: t('dhTag'),
      title: t('deleteThisHistoryEntry'),
      subtitle: t('dhSubtitle'),
      details: [`${t('labelTime')}${t('chipColon')}${formatRunDateTimeFull(item.time || item.startTime || item.createdAt) || '-'}`, `${t('dhResultCount')}${t('chipColon')}${Array.isArray(item.results) ? item.results.length : 0}`],
      confirmAction: 'perform-delete-history-item',
      confirmData: { index },
      confirmLabel: t('dhConfirm')
    });
  }

  function confirmClearHistory() {
    showActionConfirmModal(t('clearRunHistory'), {
      level: 'danger',
      tag: t('confirmTitleClearHistory'),
      title: t('clearAllRunHistory'),
      subtitle: t('clearHistoryDesc'),
      details: [t('currentHistoryCount', { n: state.history.length }), t('latestStateUntouched')],
      confirmAction: 'perform-clear-history',
      confirmPhrase: t('clearHistory'),
      confirmLabel: t('confirmClearHistory')
    });
  }

  function confirmClearSiteRunState() {
    showActionConfirmModal(t('clearSiteRunState'), {
      level: 'danger',
      tag: t('confirmTitleClearRunState'),
      title: t('clearAllSiteRunState'),
      subtitle: t('clearRunStateDesc'),
      details: [t('noSiteContacted'), t('noFlowStepRuns'), t('homeBackToNotRun')],
      confirmAction: 'perform-clear-site-run-state',
      confirmPhrase: t('clearState'),
      confirmLabel: t('confirmClearState')
    });
  }

  function confirmClearUiPrefs() {
    showActionConfirmModal(t('resetUiPrefs'), {
      level: 'warning',
      tag: t('confirmTitleResetPrefs'),
      title: t('resetUiPrefsAndAdvanced'),
      subtitle: t('resetPrefsDesc'),
      details: [t('siteConfigsKept'), t('runHistoryKept'), t('noSiteRunAtAll')],
      confirmAction: 'perform-clear-ui-prefs',
      confirmLabel: t('confirmResetPrefs')
    });
  }

  function confirmClearAllData() {
    showActionConfirmModal(t('clearAllData'), {
      level: 'danger',
      tag: t('dangerOps'),
      title: t('clearAllLocalData'),
      subtitle: t('clearAllDataDesc'),
      details: [t('countSites', { n: state.sites.length }), t('countHistory', { n: state.history.length }), t('countLogs', { n: normalizeLogList(state.logs).length }), t('noSiteContactedDataErased')],
      confirmAction: 'perform-clear-all-data',
      confirmPhrase: t('clearAllData'),
      confirmLabel: t('confirmClearAllData')
    });
  }

  function confirmStorageRewrite() {
    showActionConfirmModal(t('rewriteDualStorage'), {
      level: 'warning',
      tag: t('confirmTitleRepairStorage'),
      title: t('rewriteDualStorageDesc'),
      subtitle: t('repairStorageDesc'),
      details: [t('noSiteRun'), t('inMemoryUnchanged'), t('exportConfigOrBackupFirst')],
      confirmAction: 'perform-storage-rewrite-current',
      confirmLabel: t('confirmRewriteStorage')
    });
  }

  function confirmStorageRestore(sourceName) {
    const label = sourceName === 'localStorage' ? 'localStorage' : 'GM';
    showActionConfirmModal(t('restoreStorageFrom', { label: label }), {
      level: 'danger',
      tag: t('confirmTitleRestoreStorage'),
      title: t('restoreStorageDesc', { label: label }),
      subtitle: t('restoreStorageDetail'),
      details: [t('noSiteRun'), t('mayReplaceInMemory'), t('exportBackupFirst')],
      confirmAction: 'perform-storage-restore',
      confirmData: { source: sourceName },
      confirmPhrase: t('restoreStorage'),
      confirmLabel: t('confirmRestoreStorage')
    });
  }

  function handleClick(event) {
    // v4.5.96: 点圆圈只选中，不触发所在 <summary> 的折叠。
    // 必须 preventDefault —— summary 的默认行为即 toggle，仅 stopPropagation 拦不住。
    const scopeRadio = event && event.target && event.target.closest
      ? event.target.closest('[data-plan-scope-radio]') : null;
    if (scopeRadio) {
      event.stopPropagation();
      event.preventDefault();
      const input = scopeRadio.querySelector('input[type="radio"]');
      if (input && !input.checked) {
        input.checked = true;
        try { input.dispatchEvent(new Event('change', { bubbles: true })); } catch (err) {}
      }
      return;
    }
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    if (!checkConfirmPhrase(target)) return;
    if (action === 'choice-sheet-close') { closeChoiceSheet(); return; }
    if (action === 'choice-sheet-select') { selectThemedChoice(target); return; }
    if (action === 'home') goHome();
    if (action === 'back') handleBack();
    if (action === 'view') go(target.dataset.view);
    if (action === 'invert-plan-selection') { invertPlanSelection(); return; }
    if (action === 'save-plan') saveRunPlanFromUi();
    if (action === 'reset-plan-settings') resetRunPlanSettings();
    if (action === 'toggle-home-view-scope') toggleHomeViewScope();
    if (action === 'toggle-site') { closeRunMenus(); toggleSite(target.dataset.id); }
    if (action === 'delete-site') { closeRunMenus(); confirmDeleteSite(target.dataset.id); }
    if (action === 'toggle-site-sort-mode') toggleSiteSortMode();
    if (action === 'site-sort-menu') showSiteSortMenu(target.dataset.id || '');
    if (action === 'site-sort-top') siteSortJump(target.dataset.id || '', 'top');
    if (action === 'site-sort-bottom') siteSortJump(target.dataset.id || '', 'bottom');
    if (action === 'site-sort-to') showSiteSortJumpModal(target.dataset.id || '');
    if (action === 'site-sort-anchor') showSiteSortAnchorModal(target.dataset.id || '');
    if (action === 'site-sort-before') applySiteSortAnchor(target.dataset.id || '', target.dataset.anchor || '', 'before');
    if (action === 'site-sort-after') applySiteSortAnchor(target.dataset.id || '', target.dataset.anchor || '', 'after');
    if (action === 'site-format') showSiteFormatModal();
    if (action === 'preview-site-format') previewSiteFormatFromUi();
    if (action === 'site-sort-by-group') { state.siteSortGroupOrder = []; showSiteSortByGroupModal(); }
    if (action === 'site-sort-group-up') moveSiteSortGroup(target.dataset.group || '', -1);
    if (action === 'site-sort-group-down') moveSiteSortGroup(target.dataset.group || '', 1);
    if (action === 'perform-site-sort-by-group') applySiteSortByGroup();
    if (action === 'site-sort-apply-to') applySiteSortJumpFromUi(target.dataset.id || '');
    if (action === 'perform-site-id-normalize') { performSiteIdNormalization(); return; }
    if (action === 'toggle-site-manage-filters') toggleSiteManageFilterPanel();
    if (action === 'apply-site-manage-filters') applySiteManageFiltersFromUi();
    if (action === 'reset-site-manage-filters') resetSiteManageFilters();
    if (action === 'apply-global-discovery-search') applyGlobalDiscoveryFiltersFromUi();
    if (action === 'remove-global-discovery-chip') removeGlobalDiscoveryChip(target);
    if (action === 'confirm-delete-site') deleteSite(target.dataset.id);
    if (action === 'import-config') importConfig();
    if (action === 'import-backup') importBackup();
    if (action === 'export-clean-current-config') exportCleanCurrentConfig();
    if (action === 'export-config') exportConfig();
    if (action === 'export-backup') exportBackup();
    if (action === 'export-run-data') exportRunData();
    if (action === 'validate-current-config') validateCurrentConfig();
    if (action === 'config-health-audit') showConfigHealthAudit();
    if (action === 'config-health-repair-workbench') showConfigHealthRepairWorkbench();
    if (action === 'config-health-repair-preview') previewConfigHealthRepairFromUi();
    if (action === 'config-health-repair-apply') applyConfigHealthRepairPreview();
    if (action === 'storage-diagnostics') showStorageDiagnostics();
    if (action === 'storage-recheck') recheckStorageDiagnostics();
    if (action === 'storage-rewrite-current') confirmStorageRewrite();
    if (action === 'perform-storage-rewrite-current') { closeModal({ silent: true }); rewriteCurrentStorage(); }
    if (action === 'storage-gm-to-local') confirmStorageRestore('gm');
    if (action === 'storage-local-to-gm') confirmStorageRestore('localStorage');
    if (action === 'perform-storage-restore') { const src = target.dataset.source || 'gm'; closeModal({ silent: true }); restoreStorageFrom(src); }
    if (action === 'confirm-data-import') confirmDataImport(target.dataset.strategy || 'merge');
    if (action === 'perform-data-import') performDataImport(target.dataset.strategy || 'merge');
    if (action === 'clear-site-run-state') confirmClearSiteRunState();
    if (action === 'perform-clear-site-run-state') { closeModal({ silent: true }); clearSiteRunState(); }
    if (action === 'clear-ui-prefs') confirmClearUiPrefs();
    if (action === 'perform-clear-ui-prefs') { closeModal({ silent: true }); clearUiPrefs(); }
    if (action === 'clear-all-data') confirmClearAllData();
    if (action === 'perform-clear-all-data') { closeModal({ silent: true }); clearAllData(); }
    if (action === 'site-config-detail') {
      event.preventDefault();
      closeRunMenus();
      if (typeof target.blur === 'function') target.blur();
      showSiteConfigDetail(target.dataset.id);
    }
    if (action === 'skip-running-site') { requestSkipSite(target.dataset.id || ''); return; }
    if (action === 'site-run-detail' || action === 'site-detail') {
      event.preventDefault();
      closeRunMenus();
      if (typeof target.blur === 'function') target.blur();
      showSiteRunDetail(target.dataset.id, {
        fromSummary: target.dataset.fromSummary === '1',
        preserveCurrentView: target.dataset.preserveCurrentView === '1' || (state.currentView !== 'home' && target.dataset.fromSummary !== '1')
      });
    }
    if (action === 'site-domain-update') { applySiteDomainChange(target.dataset.id || '', 'update'); return; }
    if (action === 'site-domain-clone') { applySiteDomainChange(target.dataset.id || '', 'clone'); return; }
    if (action === 'copy-site-config') {
      closeRunMenus();
      copySiteConfig(target.dataset.id);
    }
    if (action === 'export-site-config') {
      closeRunMenus();
      exportSiteConfig(target.dataset.id);
    }
    if (action === 'run-site-now') { closeModal({ silent: true }); Runner.runSingleSite(target.dataset.id); }
    if (action === 'toggle-run-menu') {
      event.preventDefault();
      event.stopPropagation();
      const wrap = target.closest('.sfe-run-menu-wrap');
      const wasOpen = wrap && wrap.classList.contains('is-open');
      closeRunMenus();
      if (wrap && !wasOpen) {
        wrap.classList.add('is-open');
        target.setAttribute('aria-expanded', 'true');
        openRunMenuPortal(wrap, target);
      }
      return;
    }
    if (action === 'copy-run-part') {
      closeRunMenus();
      copyRunPart(target.dataset.id, target.dataset.copyPart, target.dataset.copySource);
    }
    if (action === 'export-run-detail') {
      closeRunMenus();
      exportRunDetail(target.dataset.id, target.dataset.copySource);
    }
    if (action === 'header-settings') { forceScrollTopOnce = true; go('manage'); }
    if (action === 'header-appearance') openHeaderAppearanceChoice('theme');
    if (action === 'header-language') openHeaderAppearanceChoice('language');
    if (action === 'copy-all-logs') Logger.copyAll();
    if (action === 'copy-problem-logs') Logger.copyProblems();
    if (action === 'export-logs-txt') Logger.exportTxt(false);
    if (action === 'export-logs-json') Logger.exportJson(false);
    if (action === 'export-problem-logs-txt') Logger.exportTxt(true);
    if (action === 'export-problem-logs-json') Logger.exportJson(true);
    if (action === 'clear-current-logs') confirmClearCurrentLogs();
    if (action === 'perform-clear-current-logs') { closeModal({ silent: true }); Logger.clear(); }
    if (action === 'apply-history-filter') applyHistoryFilterFromUi();
    if (action === 'reset-history-filter') resetHistoryFilter();
    if (action === 'show-history-result') showHistoryRunSummary(target.dataset.index);
    if (action === 'copy-history-summary') copyHistorySummary(target.dataset.index);
    if (action === 'export-history-json') exportHistorySummaryJson(target.dataset.index);
    if (action === 'export-filtered-history-json') exportFilteredHistoryJson();
    if (action === 'delete-history-item') confirmDeleteHistoryItem(target.dataset.index);
    if (action === 'perform-delete-history-item') { closeModal({ silent: true }); deleteHistoryItem(target.dataset.index); }
    if (action === 'save-log-settings') saveLogSettingsFromUi();
    if (action === 'save-appearance-settings') saveAppearanceSettingsFromUi();
    if (action === 'reset-appearance-settings') resetAppearanceSettings();
    if (action === 'save-advanced-settings') saveAdvancedSettingsFromUi();
    if (action === 'reset-advanced-settings') resetAdvancedSettings();
    if (action === 'clear-history') confirmClearHistory();
    if (action === 'perform-clear-history') { closeModal({ silent: true }); state.history = []; saveHistory(); render(); showToast(t('toastHistoryCleared')); }
  }

  function handleInput(event) {
    const target = event && event.target;
    if (!target || !target.matches || !target.matches('input,textarea')) return;
  }

  function handleChange(event) {
    const target = event && event.target;
    if (!target || !target.matches || !target.matches('input,textarea,select')) return;
    if (isZeroBasicSelectId(target.id)) {
      zeroSyncBasicSelectDirect(target, { render: true, toast: false });
      return;
    }
    if (target.name === 'sfe-plan-type') {   // v4.5.80 切换作用域时联动启停两个列表
      // v4.5.96: 圆圈位于 <summary> 内，change 会随之冒泡触发折叠 —— 拦掉，
      // 使点圆圈只选中、不改变展开状态。
      if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
      syncPlanScopeEnabled();
      return;
    }
    if (target.classList && target.classList.contains('sfe-smf-option')) {   // v4.5.49 选中即生效
      applySiteManageFilterSelect(target);
      return;
    }
    if (target.id === 'sfe-global-discovery-scope') {
      // v4.5.56: 该 select 此前只被搜索按钮读取，改选范围后不点搜索就不生效。
      // applyGlobalDiscoveryFiltersFromUi 会同时读取输入框，故已输入未提交的搜索词不会丢。
      applyGlobalDiscoveryFiltersFromUi();
      return;
    }
    // Form controls intentionally keep native focus/open behavior. Most settings are applied by explicit buttons.
  }

  // v4.5.77: 运行方案的分组/站点勾选只存在于 DOM，保存时才由
  // `.sfe-plan-group:checked` / `.sfe-plan-site:checked` 读取。故反选直接翻转 checked 即可，
  // **不能调 render()** —— 重渲染会用 state 里的旧值覆盖掉尚未保存的勾选。
  // v4.5.80: 非当前作用域的列表置灰禁用 —— 此前切到「站点」后「分组」的勾选仍显示为选中，
  // 界面看不出哪一组在生效（功能上无害，getPlannedSites 只取 plan.type 对应那组，
  // 但显示与实际不符）。禁用而非清空，是为保留用户此前的选择。
  function syncPlanScopeEnabled() {
    const typed = document.querySelector('input[name="sfe-plan-type"]:checked');
    const kind = typed ? String(typed.value || '') : '';
    [['.sfe-plan-group', 'groups'], ['.sfe-plan-site', 'sites']].forEach(([cls, want]) => {
      const off = kind !== want;
      document.querySelectorAll(cls).forEach(input => {
        input.disabled = off;
        const line = input.closest('.sfe-choice-line');
        if (line) line.classList.toggle('is-disabled', off);
      });
    });
  }

  function invertPlanSelection() {
    // v4.5.79: 反选作用于**当前选中的运行范围**，三种都覆盖。
    // 「全部」的反选语义是「全不选」，但 runPlan.type 只有 all/groups/sites，
    // 没有 none 状态 —— 最接近的表示是 type='sites' + 空列表，
    // 故会把单选切到「站点」并取消全部勾选，使该状态在界面上可见、可再编辑。
    const typed = document.querySelector('input[name="sfe-plan-type"]:checked');
    const kind = typed ? String(typed.value || '') : '';
    if (kind === 'all') {
      const toSites = document.querySelector('input[name="sfe-plan-type"][value="sites"]');
      const list = Array.from(document.querySelectorAll('.sfe-plan-site'));
      if (!toSites) return;
      toSites.checked = true;
      list.forEach(input => { input.checked = false; });
      syncPlanScopeEnabled();
      showToast(t('invertedToNone', { n: list.length }));
      return;
    }
    const cls = kind === 'groups' ? '.sfe-plan-group' : kind === 'sites' ? '.sfe-plan-site' : '';
    if (!cls) return;
    const list = Array.from(document.querySelectorAll(cls));
    if (!list.length) { showToast(t('nothingToInvert')); return; }
    list.forEach(input => { input.checked = !input.checked; });
    showToast(t('smInverted', { n: list.filter(x => x.checked).length, total: list.length }));
  }

  // v4.5.81: 原实现只重置表单控件、不写 state，须再点「保存运行方案」才生效 ——
  // 而按钮与外观/高级能力共用「恢复默认」文案，那两处都是**立即生效**，同名不同行为。
  // 现对齐 resetAppearanceSettings: 直接写 state + 落盘 + 重渲染。
  // 重渲染后表单由新 state 生成，原先那五步 DOM 操作全部不再需要。
  function resetRunPlanSettings() {
    state.settings.runPlan = structuredCloneSafe(DEFAULT_SETTINGS.runPlan);
    saveSettings();
    closeChoiceSheet();
    render();
    showToast(t('toastPlanDefaultsRestored'));
  }

  function saveRunPlanFromUi() {
    const checkedType = document.querySelector('input[name="sfe-plan-type"]:checked');
    const plan = state.settings.runPlan;
    plan.type = checkedType ? checkedType.value : 'all';
    plan.groupIds = Array.from(document.querySelectorAll('.sfe-plan-group:checked')).map(x => x.value);
    plan.siteIds = Array.from(document.querySelectorAll('.sfe-plan-site:checked')).map(x => x.value);
    const interval = Number(document.getElementById('sfe-plan-interval')?.value || 0);
    plan.intervalMs = Number.isFinite(interval) ? Math.max(0, interval) : 1000;
    const verifyAction = document.getElementById('sfe-plan-manual-verify-action')?.value || 'mark-and-continue';
    plan.manualVerifyAction = ['mark-and-continue', 'pause-and-wait'].includes(verifyAction) ? verifyAction : 'mark-and-continue';
    saveSettings();
    showModal(t('runPlanSaved'), `<p>${escapeHtml(t('smDefaultPlan', { plan: planLabel() }))}</p>`);
    render();
  }

  function setCurrentPageAsConsole() {
    const cfg = getConsoleModeSettings();
    cfg.enabled = true;
    cfg.url = normalizeConsoleUrl(location.href);
    saveSettings();
    updateConsoleModeClass();
    showToast(t('consolePageSet'));
    render();
  }

  function saveAppearanceSettingsFromUi() {
    const cfg = getAppearanceSettings();
    const theme = document.getElementById('sfe-appearance-theme')?.value || 'dark';
    const language = document.getElementById('sfe-appearance-language')?.value || 'zh-CN';
    cfg.theme = ['system', 'dark', 'light'].includes(theme) ? theme : 'dark';
    cfg.language = ['zh-CN', 'en-US', 'auto'].includes(language) ? language : 'zh-CN';
    saveSettings();
    updateAppearanceClass();
    render();
    showToast(t('toastAppearanceSaved'));
  }

  function resetAppearanceSettings() {
    state.settings.appearance = structuredCloneSafe(DEFAULT_SETTINGS.appearance);
    saveSettings();
    updateAppearanceClass();
    render();
    showToast(t('toastAppearanceReset'));
  }

  function saveAdvancedSettingsFromUi() {
    const cfg = getAdvancedSettings();
    cfg.allowPageScript = !!document.getElementById('sfe-adv-page-script')?.checked;
    cfg.allowTrustedScript = !!document.getElementById('sfe-adv-trusted-script')?.checked;
    cfg.warnOnImportScriptConfig = !!document.getElementById('sfe-adv-import-warning')?.checked;
    saveSettings();
    render();
    showToast(t('advancedSaved'));
  }

  function resetAdvancedSettings() {
    state.settings.advanced = structuredCloneSafe(DEFAULT_SETTINGS.advanced);
    saveSettings();
    render();
    showToast(t('advancedReset'));
  }

  // v4.5.1: 域名变更 / 同结构复制。域名在配置中既是 site.domain,也可能出现在绝对 URL 中,
  // 故对整个站点对象做深度字符串替换;id 与运行现场按模式分别处理。
  function replaceDomainDeep(value, oldDomain, newDomain) {
    if (typeof value === 'string') return value.split(oldDomain).join(newDomain);
    if (Array.isArray(value)) return value.map(v => replaceDomainDeep(v, oldDomain, newDomain));
    if (value && typeof value === 'object') {
      const out = {};
      for (const k of Object.keys(value)) out[k] = replaceDomainDeep(value[k], oldDomain, newDomain);
      return out;
    }
    return value;
  }

  // id 由域名决定:优先取主标签(hdvideo.top -> hdvideo,跳过 www / m 等前缀);
  // 主标签被占用时退到完整域名(www.example.com -> www-example-com),仍冲突才追加序号。
  function siteIdFromDomain(domain, excludeSite) {
    const clean = String(domain || '').trim().toLowerCase();
    const parts = clean.split('.').filter(Boolean);
    const label = (parts[0] === 'www' || parts[0] === 'm') && parts.length > 1 ? parts[1] : (parts[0] || 'site');
    const taken = candidate => state.sites.some(s => s !== excludeSite && s.id === candidate);
    const primary = label.replace(/[^a-z0-9]+/g, '') || 'site';
    if (!taken(primary)) return primary;
    const full = clean.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || primary;
    if (!taken(full)) return full;
    let candidate = full;
    let n = 2;
    while (taken(candidate)) { candidate = full + '-' + n; n += 1; }
    return candidate;
  }

  function migrateSiteIdReferences(oldId, newId) {
    if (!oldId || !newId || oldId === newId) return 0;
    let moved = 0;
    (Array.isArray(state.history) ? state.history : []).forEach(entry => {
      if (!entry) return;
      if (entry.siteId === oldId) { entry.siteId = newId; moved += 1; }
      if (Array.isArray(entry.results)) entry.results.forEach(r => { if (r && r.siteId === oldId) { r.siteId = newId; moved += 1; } });
    });
    const run = state.currentRun;
    if (run) {
      if (Array.isArray(run.siteIds)) run.siteIds = run.siteIds.map(x => (x === oldId ? newId : x));
      if (run.results && Object.prototype.hasOwnProperty.call(run.results, oldId)) {
        run.results[newId] = run.results[oldId];
        delete run.results[oldId];
        if (run.results[newId] && run.results[newId].siteId === oldId) run.results[newId].siteId = newId;
      }
      if (run.activeSiteId === oldId) run.activeSiteId = newId;
    }
    return moved;
  }

  // v4.5.9: 批量格式化。当前仅站点 ID 一项;后续新增标准化项在此扩展分支。
  // 计划阶段独立重算全表,不复用 siteIdFromDomain —— 后者以现有 state.sites 查重,
  // 批量场景下会与尚未替换的旧 ID 互相冲突,故此处用本地 taken 集合按序分配。
  function planSiteIdNormalization() {
    const taken = new Set();
    const plan = [];
    orderedSites().forEach(site => {
      const clean = String(site.domain || '').trim().toLowerCase();
      const parts = clean.split('.').filter(Boolean);
      const label = (parts[0] === 'www' || parts[0] === 'm') && parts.length > 1 ? parts[1] : (parts[0] || 'site');
      const primary = label.replace(/[^a-z0-9]+/g, '') || 'site';
      const full = clean.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || primary;
      let next = primary;
      if (taken.has(next)) next = full;
      let n = 2;
      while (taken.has(next)) { next = full + '-' + n; n += 1; }
      taken.add(next);
      if (next !== site.id) plan.push({ site, oldId: site.id, newId: next });
    });
    return plan;
  }

  function showSiteIdNormalizePreview() {
    const plan = planSiteIdNormalization();
    if (!plan.length) { showToast(t('allSiteIdsValid')); return; }
    const rows = plan.map(item => `<div class="sfe-issue-msg">${escapeHtml(item.site.name || item.site.domain)}${t('chipColon')}${escapeHtml(item.oldId)} → ${escapeHtml(item.newId)}</div>`).join('');
    showActionConfirmModal(t('formatSiteIds'), {
      level: 'warning',
      subtitle: t('idNormSubtitle', { n: plan.length }),
      details: [t('idNormKeepRest'), t('idNormMigrateRefs')],
      extraHtml: `<div class="sfe-confirm-detail-list">${rows}</div>`,
      confirmLabel: t('idNormConfirm'),
      confirmAction: 'perform-site-id-normalize'
    });
  }

  function performSiteIdNormalization() {
    const plan = planSiteIdNormalization();
    closeModal({ silent: true });
    if (!plan.length) { showToast(t('allSiteIdsValid')); return; }
    plan.forEach(item => { item.site.id = item.newId; });
    plan.forEach(item => migrateSiteIdReferences(item.oldId, item.newId));
    saveSites();
    saveHistory();
    if (typeof saveCurrentRunSession === 'function') saveCurrentRunSession();
    addLog(t('smBatchFormatIds', { n: plan.length }), null, { siteName: 'System', level: 'info', status: 'done', phase: 'site-format' });
    showToast(t('formattedNSiteIds', { n: plan.length }));
    render();
  }

  function applySiteDomainChange(id, mode) {
    const site = state.sites.find(s => s.id === id);
    if (!site) return;
    const input = document.getElementById('sfe-site-domain-input');
    const nameInput = document.getElementById('sfe-site-name-input');
    const raw = String(input && input.value || '').trim();
    const nextName = String(nameInput && nameInput.value || '').trim();
    const next = raw.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').trim().toLowerCase();
    const current = String(site.domain || '').trim().toLowerCase();
    if (!next) { showToast(t('enterNewDomain')); return; }
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(next)) { showToast(t('domainLooksWrong')); return; }
    const taken = state.sites.some(s => s !== site && String(s.domain || '').toLowerCase() === next);
    if (taken) { showToast(t('domainAlreadyUsed')); return; }

    if (mode === 'update') {
      const rebuilt = normalizeSite(replaceDomainDeep(sanitizeSiteForConfigExport(site, {}), current, next));
      const nextId = siteIdFromDomain(next, site);
      rebuilt.id = nextId;
      rebuilt.domain = next;
      rebuilt.name = nextName || rebuilt.name || next;
      rebuilt.enabled = site.enabled;
      rebuilt.order = site.order;
      const idx = state.sites.indexOf(site);
      const movedRefs = migrateSiteIdReferences(site.id, nextId);
      state.sites[idx] = rebuilt;
      saveSites();
      if (movedRefs) saveHistory();
      if (typeof saveCurrentRunSession === 'function') saveCurrentRunSession();
      addLog(t('logSiteUpdated', { from: current, to: next, idPart: site.id !== nextId ? t('logSiteIdPart', { from: site.id, to: nextId, n: movedRefs }) : '' }), null, { site: rebuilt, siteName: rebuilt.name, level: 'info', status: 'done', phase: 'site-domain' });
      const changedBits = [];
      if (current !== next) changedBits.push(t('domainField'));
      if (String(site.name || '') !== String(rebuilt.name || '')) changedBits.push(t('nameField'));
      if (site.id !== nextId) changedBits.push(`ID → ${nextId}`);
      showToast(changedBits.length ? t('updatedPrefix') + changedBits.join('、') : t('domainAlreadyNormalized'));
      closeModal({ silent: true });
      render();
      return;
    }

    const clone = normalizeSite(replaceDomainDeep(sanitizeSiteForConfigExport(site, {}), current, next));
    const newId = siteIdFromDomain(next, site => false);
    clone.id = newId;
    clone.domain = next;
    clone.name = nextName && nextName !== String(site.name || '') ? nextName : (nextName || next);
    clone.enabled = true;
    clone.order = (state.sites.length ? Math.max(...state.sites.map(s => Number(s.order) || 0)) : 0) + 10;
    state.sites.push(clone);
    saveSites();
    addLog(t('logSiteCloned', { from: site.name || current, to: clone.name || next, id: newId }), null, { site: clone, siteName: clone.name, level: 'info', status: 'done', phase: 'site-domain' });
    showToast(t('siteAddedPrefix') + (clone.name || next));
    closeModal({ silent: true });
    render();
  }

  function toggleSite(id) {
    const site = state.sites.find(s => s.id === id);
    if (!site) return;
    site.enabled = !site.enabled;
    saveSites();
    render();
  }

  function confirmDeleteSite(id) {
    const site = state.sites.find(s => s.id === id);
    if (!site) return;
    showActionConfirmModal(t('deleteSite'), {
      level: 'danger',
      tag: t('deleteConfigTitle'),
      title: t('deleteNamedSite', { name: site.name }),
      subtitle: t('deleteSiteDesc2'),
      details: [`${t('labelDomain')}${t('chipColon')}${site.domain || '-'}`, `${t('labelGroup')}${t('chipColon')}${site.groupName || site.group || '-'}`, t('deleteSiteRestoreHint')],
      extraHtml: renderRiskPermissionCard(site, { title: t('deletedSiteRiskInfo'), note: t('deleteSiteDesc') }),
      confirmAction: 'confirm-delete-site',
      confirmData: { id: site.id },
      confirmPhrase: t('deleteSite'),
      confirmLabel: t('confirmDeleteSitePhrase')
    });
  }

  function deleteSite(id) {
    const site = state.sites.find(s => s.id === id);
    if (!site) return;
    state.sites = state.sites.filter(s => s.id !== id);
    saveSites();
    closeModal();
    showModal(t('siteDeleted'), `<p>${escapeHtml(t('smSiteRemoved', { name: site.name }))}</p>`);
    render();
  }

  function pushIssue(report, level, path, message) {
    const issue = { level, path: path || 'config', message: message || '' };
    if (level === 'error') report.errors.push(issue);
    else report.warnings.push(issue);
  }

  function collectTemplateRefs(value, refs) {
    if (typeof value === 'string') {
      String(value).replace(/\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g, (_, key) => {
        refs.push(String(key));
        return '';
      });
      return;
    }
    if (Array.isArray(value)) {
      value.forEach(item => collectTemplateRefs(item, refs));
      return;
    }
    if (value && typeof value === 'object') {
      Object.keys(value).forEach(k => collectTemplateRefs(value[k], refs));
    }
  }

  function checkRegexList(list, flags, report, path) {
    if (!Array.isArray(list)) return;
    list.forEach((pattern, index) => {
      try { new RegExp(String(pattern), flags || 'i'); }
      catch (err) { pushIssue(report, 'error', `${path}[${index}]`, `${t('invalidRegex')}${t('chipColon')}${err.message || err}`); }
    });
  }

  function getSavedVarName(step) {
    if (!step || typeof step !== 'object') return '';
    if (step.action === 'set') return String(step.name || step.saveAs || step.key || '');
    if (step.action === 'extract' && (step.target || 'var') !== 'reward') {
      return String(step.name || step.saveAs || step.target || '');
    }
    return '';
  }

  function isKnownTemplateKey(key, knownVars) {
    const k = String(key || '');
    if (!k) return true;
    if (['siteDomain', 'siteName'].includes(k)) return true;
    if (/^site\.(id|name|domain|group|groupName|enabled)$/i.test(k)) return true;
    if (/^page\.(url|text|html|status|method)$/i.test(k)) return true;
    if (/^result\./i.test(k)) return true;
    // v4.5.35: secret.* 是与 vars 平行的敏感值命名空间（ctx.secret），由 cookies action
    // 或 extract 的 secret:true 写入，不进运行结果。此处放行，避免误报未定义。
    if (/^secret\.[\w.-]+$/i.test(k)) return true;
    const varName = k.replace(/^vars\./, '');
    return knownVars.has(varName);
  }

  // v4.5.33: 判断某条规则/分支在其所属 action 下是否为终止态。
  // match 与 branch 的终止判定不同，必须按 action 分别计算。
  function ruleIsTerminalFor(rule, action) {
    if (!rule || typeof rule !== 'object') return false;
    if (rule.finish === true) return true;
    const status = String(rule.status || (typeof rule.finish === 'string' ? rule.finish : '') || '');
    if (!status) return false;
    if (action === 'branch') return !BRANCH_CONTINUE_STATES.includes(status);
    return ['failed', 'login_required', 'manual_verify', 'verify_waiting'].includes(status);
  }

  function validateRule(rule, report, path, stepIds, action) {
    if (!rule || typeof rule !== 'object') {
      pushIssue(report, 'warning', path, t('vrNotObject'));
      return;
    }
    if (rule.status && !VALID_STATUSES.has(String(rule.status))) {
      pushIssue(report, 'warning', `${path}.status`, t('vsUnknownStatus', { status: rule.status }));
    }
    if (rule.action && !['pause-and-wait', 'mark-and-continue'].includes(String(rule.action))) {
      pushIssue(report, 'warning', `${path}.action`, t('vrUnknownVerifyPolicy', { action: rule.action }));
    }
    checkRegexList(rule.regex, rule.flags, report, `${path}.regex`);
    const gotoId = rule.goto || rule.next;
    if (gotoId && !stepIds.has(String(gotoId))) {
      pushIssue(report, 'error', `${path}.goto`, t('vsGotoMissing', { id: gotoId }));
    } else if (gotoId && ruleIsTerminalFor(rule, action)) {
      // v4.5.33: 运行器先 `if (stepResult.finish) break;` 再处理 goto，
      // 因此终止态上的 goto 永不生效。属死配置而非故障，报警告。
      pushIssue(report, 'warning', `${path}.goto`, t('vrTerminalGoto'));
    }
  }

  function validateSite(site, siteIndex, report) {
    const base = `sites[${siteIndex}]`;
    if (!site || typeof site !== 'object') {
      pushIssue(report, 'error', base, t('vsNotObject'));
      return;
    }

    // v4.5.33: riskLevel 只接受 L0–L4。此前非法值经 riskLevelKey 模糊映射，
    // 'high' 不匹配任何分支而回落 L0「只读或普通配置」，把高危配置显示成最低风险。
    const declaredRisk = site && (site.riskLevel || site.risk || (site.flow && site.flow.riskLevel));
    if (declaredRisk && !/^L[0-4]$/.test(String(declaredRisk).trim().toUpperCase())) {
      pushIssue(report, 'error', `${base}.riskLevel`, t('vsRiskLevelRange', { got: declaredRisk }));
    }

    if (Object.prototype.hasOwnProperty.call(site, 'patches')) {
      pushIssue(report, 'error', `${base}.patches`, t('vsPatchesGone'));
    }

    const rawDomain = String(site.domain || '').trim();
    const normalizedDomain = rawDomain.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').trim();
    if (!rawDomain) pushIssue(report, 'error', `${base}.domain`, t('vsDomainEmpty'));
    if (/^https?:\/\//i.test(rawDomain) || /\//.test(rawDomain.replace(/^https?:\/\//i, ''))) {
      pushIssue(report, 'warning', `${base}.domain`, t('vsDomainBare'));
    }
    if (!String(site.name || '').trim()) pushIssue(report, 'warning', `${base}.name`, t('vsNameEmpty'));
    const siteNameForPolicy = String(site.name || '').trim();
    if (siteNameForPolicy && /(?:每日签到|每日打卡|打卡签到|手机页判断|快速选择|-hp\d*$)/i.test(siteNameForPolicy)) {
      pushIssue(report, 'warning', `${base}.name`, t('vsNameOnlySite'));
    }

    const steps = site.flow && Array.isArray(site.flow.steps) ? site.flow.steps : null;
    if (!steps) {
      pushIssue(report, 'error', `${base}.flow.steps`, t('vsStepsNotArray'));
      return;
    }
    if (!steps.length) {
      pushIssue(report, 'error', `${base}.flow.steps`, t('vsStepsEmpty'));
      return;
    }

    const stepIds = new Set();
    const duplicateStepIds = new Set();
    steps.forEach((step, index) => {
      const id = step && step.id;
      if (!id) return;
      if (stepIds.has(String(id))) duplicateStepIds.add(String(id));
      stepIds.add(String(id));
    });
    duplicateStepIds.forEach(id => pushIssue(report, 'error', `${base}.flow.steps`, t('vsDupStepId', { id: id })));

    // v4.5.32: 运行器以 Object.assign({}, site.vars || {}, {siteDomain, siteName}) 构造变量表,
    // 校验器此前只播种后两者,导致 site.vars 里定义的变量被误报未定义。
    const knownVars = new Set(['siteDomain', 'siteName']);
    if (site && site.vars && typeof site.vars === 'object' && !Array.isArray(site.vars)) {
      Object.keys(site.vars).forEach(key => knownVars.add(String(key)));
    }
    steps.forEach((step, index) => {
      const path = `${base}.flow.steps[${index}]`;
      if (!step || typeof step !== 'object') {
        pushIssue(report, 'error', path, t('vsStepNotObject'));
        return;
      }

      const id = step.id ? String(step.id) : '';
      if (!id) pushIssue(report, 'error', `${path}.id`, t('vsStepIdEmpty'));

      const action = String(step.action || '');
      if (!action) {
        pushIssue(report, 'error', `${path}.action`, t('vsActionEmpty'));
      } else if (!VALID_ACTIONS.has(action)) {
        pushIssue(report, 'error', `${path}.action`, t('vsUnknownAction', { action: action }));
      }

      if (action === 'match') {
        if (step.defaultStatus || step.defaultMessage || step.defaultFinish || step.goto || step.next) {
          pushIssue(report, 'warning', path, t('vsMatchNoDefaults'));
        }
        if (!Array.isArray(step.rules) || !step.rules.length) {
          pushIssue(report, 'warning', `${path}.rules`, t('vsMatchNoRules'));
        } else {
          step.rules.forEach((rule, ruleIndex) => validateRule(rule, report, `${path}.rules[${ruleIndex}]`, stepIds, 'match'));
        }
      }

      if (action === 'branch') {
        const cases = Array.isArray(step.cases) ? step.cases : [];
        if (!cases.length) pushIssue(report, 'warning', `${path}.cases`, t('vsBranchNoCases'));
        cases.forEach((item, caseIndex) => {
          const itemPath = `${path}.cases[${caseIndex}]`;
          if (!item || typeof item !== 'object') {
            pushIssue(report, 'warning', itemPath, t('vsBranchCaseNotObject'));
            return;
          }
          if (item.goto && !stepIds.has(String(item.goto))) {
            pushIssue(report, 'error', `${itemPath}.goto`, t('vsGotoMissing', { id: item.goto }));
          }
          if (item.when) validateRule(item.when, report, `${itemPath}.when`, stepIds, 'branch');
          else validateRule(item, report, itemPath, stepIds, 'branch');
          const finishStatus = item.status || item.finish;
          if (finishStatus && !VALID_STATUSES.has(String(finishStatus))) {
            pushIssue(report, 'warning', `${itemPath}.status`, t('vsUnknownStatus', { status: finishStatus }));
          }
        });
        // v4.5.33: branch 从不读取顶层 goto/next，写在这里的跳转会被静默丢弃。
        // 需要默认跳转请改用 defaultGoto。
        if (step.goto || step.next) {
          pushIssue(report, 'error', `${path}.goto`, t('vsBranchTopGoto'));
        }
        const defaultGotoId = step.defaultGoto || step.defaultNext;
        if (defaultGotoId && !stepIds.has(String(defaultGotoId))) {
          pushIssue(report, 'error', `${path}.defaultGoto`, t('vsDefaultGotoMissing', { id: defaultGotoId }));
        }
        const defaultStatus = step.defaultStatus || step.defaultFinish;
        if (defaultGotoId && defaultStatus && !BRANCH_CONTINUE_STATES.includes(String(defaultStatus))) {
          pushIssue(report, 'warning', `${path}.defaultGoto`, t('vsDefaultTerminal'));
        }
        if (defaultStatus && !VALID_STATUSES.has(String(defaultStatus))) {
          pushIssue(report, 'warning', `${path}.defaultStatus`, t('vsUnknownDefaultStatus', { status: defaultStatus }));
        }
      }

      if (action === 'extract') {
        if (!Array.isArray(step.patterns) || !step.patterns.length) {
          pushIssue(report, 'warning', `${path}.patterns`, t('vsExtractNoPatterns'));
        }
        checkRegexList(step.patterns, step.flags, report, `${path}.patterns`);
      }

      if (action === 'probe') {
        checkRegexList(step.patterns, step.flags, report, `${path}.patterns`);
      }

      if (action === 'click') {
        const hasSelector = !!(step.selector || (Array.isArray(step.selectors) && step.selectors.length));
        const hasText = !!(step.text || (Array.isArray(step.texts) && step.texts.length));
        if (!hasSelector && !hasText) pushIssue(report, 'warning', path, t('vsClickNoTarget'));
      }

      if (action === 'request' || action === 'submit' || action === 'open' || action === 'tabAction') {
        if (!step.path && !step.url) pushIssue(report, 'warning', path, t('vsNoPathUrl', { action: action }));
      }
      if (action === 'tabAction' && !step.formSelector) pushIssue(report, 'warning', `${path}.formSelector`, t('vsTabActionNoFormSelector'));
      if ((action === 'request' || action === 'submit' || action === 'privileged-post' || action === 'pageClick' || action === 'tabAction') && step.sideEffect !== true && !(site.sideEffect === true || site.testRunHasSideEffect === true)) {
        pushIssue(report, 'warning', path, t('vsMarkSideEffect'));
      }
      if (action === 'extract' && String(step.target || '') === 'reward') {
        const sourceName = String(step.source || step.from || 'page.text');
        const stepIdText = String(step.id || '').toLowerCase();
        if (/submit|request|post|action/.test(stepIdText) || /submit|request|post|action/i.test(sourceName)) {
          pushIssue(report, 'warning', path, t('vsRewardFromStable'));
        }
      }

      const refs = [];
      collectTemplateRefs(step, refs);
      refs.forEach(key => {
        if (!isKnownTemplateKey(key, knownVars)) {
          pushIssue(report, 'warning', path, t('vsUndefinedVar', { key: key }));
        }
      });

      const saved = getSavedVarName(step);
      if (saved) knownVars.add(saved);
    });

    report.normalizedDomains.push(normalizedDomain);
  }

  function validateSiteflowConfig(data) {
    const report = {
      errors: [],
      warnings: [],
      normalizedDomains: []
    };

    if (!data || typeof data !== 'object') {
      pushIssue(report, 'error', 'config', t('vcNotObject'));
      return report;
    }

    if (data.type !== 'siteflow.configs') {
      pushIssue(report, 'error', 'type', t('vcTypeMust'));
    }

    if (String(data.schemaVersion || '') !== SCHEMA_VERSION) {
      pushIssue(report, 'warning', 'schemaVersion', t('vcSchemaHint', { v: SCHEMA_VERSION }));
    }

    if (!Array.isArray(data.sites)) {
      pushIssue(report, 'error', 'sites', t('vcSitesArray'));
      return report;
    }

    const ids = new Set();
    const domains = new Set();
    data.sites.forEach((site, index) => {
      const id = site && site.id ? String(site.id) : '';
      if (id) {
        if (ids.has(id)) pushIssue(report, 'error', `sites[${index}].id`, t('vcDupSiteId', { id: id }));
        ids.add(id);
      }
      const rawDomain = site && site.domain ? String(site.domain).trim() : '';
      const normalizedDomain = rawDomain.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').trim();
      if (normalizedDomain) {
        if (domains.has(normalizedDomain)) pushIssue(report, 'error', `sites[${index}].domain`, t('vcDupDomain', { domain: normalizedDomain }));
        domains.add(normalizedDomain);
      }
      validateSite(site, index, report);
    });

    return report;
  }

  function renderValidationIssues(title, issues, cssClass) {
    if (!issues.length) return '';
    return `
      <div class="sfe-card">
        <strong>${escapeHtml(title)}${t('chipColon')}${issues.length}</strong>
        <div class="sfe-issue-list">
          ${issues.slice(0, 20).map(item => `
            <div class="sfe-issue ${cssClass}">
              <div class="sfe-issue-path">${escapeHtml(item.path)}</div>
              <div class="sfe-issue-msg">${escapeHtml(item.message)}</div>
            </div>
          `).join('')}
          ${issues.length > 20 ? `<div class="sfe-muted">${escapeHtml(t('smOnlyFirstN', { n: 20 }))}</div>` : ''}
        </div>
      </div>
    `;
  }

  function renderValidationReport(report, options) {
    const errors = report.errors || [];
    const warnings = report.warnings || [];
    const siteCount = options && typeof options.siteCount === 'number' ? options.siteCount : 0;
    return `
      <div class="sfe-card">
        <div class="sfe-row"><strong>${t('vrTitle')}</strong><span class="sfe-tag ${errors.length ? 'status-failed' : 'status-done'}">${errors.length ? t('vrFailed') : t('passed')}</span></div>
        <div class="sfe-muted">${t('labelSites')}${t('chipColon')}${siteCount} · ${t('levelError')}${t('chipColon')}${errors.length} · ${t('levelWarning')}${t('chipColon')}${warnings.length}</div>
      </div>
      ${renderValidationIssues(t('levelError'), errors, 'error')}
      ${renderValidationIssues(t('levelWarning'), warnings, 'warning')}
    `;
  }

  function configHealthSeverityClass(level) {
    if (level === 'error' || level === 'danger') return 'status-failed';
    if (level === 'warning') return 'side-effect';
    return 'status-done';
  }

  // v4.5.228: 健康检查分类改用固定标识。
  //
  // 此前 issue.category 存的是**当时语言的显示文案**，分派建议时又拿**当下语言的
  // 文案**去比（category === t('healthNaming')）。同一种语言下能对上，
  // 但检查完之后切语言就对不上 —— 建议与修复模式全部不显示。反向亦然。
  // 现改为存标识、比标识，只在显示时查表。
  const CAT = Object.freeze({
    naming: 'naming',
    matchFallback: 'matchFallback',
    structure: 'structure',
    stableVerify: 'stableVerify',
    rewardSource: 'rewardSource',
    statusSemantics: 'statusSemantics',
    riskFlag: 'riskFlag',
    capability: 'capability',
  });

  // 需要人工确认的几类（原先按中文关键词正则判断，英文界面下永不命中）
  const CAT_NEEDS_CONFIRM = new Set([
    CAT.stableVerify, CAT.rewardSource, CAT.statusSemantics, CAT.riskFlag, CAT.capability
  ]);

  function configHealthCategoryLabel(category) {
    const key = CAT_LABEL_KEY[category];
    return key ? t(key) : String(category || '');
  }

  const CAT_LABEL_KEY = Object.freeze({
    [CAT.naming]: 'healthNaming',
    [CAT.matchFallback]: 'healthMatchFallback',
    [CAT.structure]: 'healthStructure',
    [CAT.stableVerify]: 'catStableVerify',
    [CAT.rewardSource]: 'catRewardSource',
    [CAT.statusSemantics]: 'catStatusSemantics',
    [CAT.riskFlag]: 'catRiskFlag',
    [CAT.capability]: 'catCapability',
  });

  // v4.5.229: 由步骤 action 推出执行类型，作为分派建议的判据。
  // 不再从 message 文字里猜 —— message 已接 t()，中英文不同。
  function configHealthExecKind(action) {
    const a = String(action || '');
    if (a === 'submit' || a === 'privileged-post' || (a === 'request' && true)) return 'post';
    if (a === 'pageClick' || a === 'tabAction') return 'pageClick';
    return 'get';
  }

  function configHealthIssueMode(issue) {
    const category = String(issue && issue.category || '');
    const message = String(issue && issue.message || '');
    const level = String(issue && issue.level || '');
    if (level === 'info') return { key: 'hint', label: t('healthHintOnly'), cls: 'status-done', description: t('healthHintOnlyDesc') };
    if (category === CAT.naming || category === CAT.matchFallback) return { key: 'auto', label: t('healthAutoSuggest'), cls: 'status-success', description: t('healthAutoSuggestDesc') };
    if (category === CAT.structure) return { key: 'manual', label: t('healthManualFix'), cls: 'status-failed', description: t('healthStructureDesc') };
    if (CAT_NEEDS_CONFIRM.has(category) || /requiresCapabilities|sideEffect|riskLevel/.test(message)) return { key: 'manual', label: t('healthManualConfirm'), cls: 'side-effect', description: t('healthNoGuessDesc') };
    return { key: 'manual', label: t('healthManualConfirm'), cls: 'side-effect', description: t('healthUseWorkbenchDesc') };
  }

  function configHealthIssueGuidance(issue) {
    const category = String(issue && issue.category || '');
    const message = String(issue && issue.message || '');
    const hint = String(issue && issue.hint || '');
    if (category === CAT.naming) return `${t('guidancePrefix')}${t('chipColon')}${t('gdNaming')}`;
    if (category === CAT.matchFallback) return `${t('guidancePrefix')}${t('chipColon')}${t('gdMatchFallback')}`;
    if (category === CAT.stableVerify) return `${t('guidancePrefix')}${t('chipColon')}${t('gdStableVerify')}`;
    if (category === CAT.rewardSource) return `${t('guidancePrefix')}${t('chipColon')}${t('gdRewardSource')}`;
    if (category === CAT.statusSemantics) return `${t('guidancePrefix')}${t('chipColon')}${t('gdStatusSemantics')}`;
    if (category === CAT.riskFlag) return `${t('guidancePrefix')}${t('chipColon')}${t('gdRiskFlag')}`;
    if (category === CAT.capability) {
      // v4.5.229: 先看 hint（调用点给的判据），message 只作兜底 —— 老数据没有 hint。
      if (hint === 'privilegedGet' || (!hint && /privileged-get/.test(message))) return `${t('guidancePrefix')}${t('chipColon')}${t('gdCapAddGet')}`;
      if (hint === 'privilegedPost' || (!hint && /privileged-post/.test(message))) return `${t('guidancePrefix')}${t('chipColon')}${t('gdCapAddPost')}`;
      return `${t('guidancePrefix')}${t('chipColon')}${t('gdCapByType')}`;
    }
    if (category === CAT.structure) return `${t('guidancePrefix')}${t('chipColon')}${t('gdStructure')}`;
    return `${t('guidancePrefix')}${t('chipColon')}${t('gdWorkbench')}`;
  }

  function configHealthIssueSuggestedSnippet(issue) {
    const category = String(issue && issue.category || '');
    const message = String(issue && issue.message || '');
    const hint = String(issue && issue.hint || '');
    if (category === CAT.riskFlag) {
      // v4.5.229: 先看 hint。原先 /pageClick|点击/ 靠中文，英文界面下永不命中。
      if (hint === 'post' || (!hint && /POST|post|privileged-post/.test(message))) return '{ "sideEffect": true, "sideEffectType": "post", "sideEffectLabel": "执行型 POST", "riskLevel": "L2" }';
      if (hint === 'pageClick' || (!hint && /pageClick/.test(message))) return '{ "sideEffect": true, "sideEffectType": "pageClick", "sideEffectLabel": "页面点击执行", "riskLevel": "L2" }';
      return '{ "sideEffect": true, "sideEffectType": "get", "sideEffectLabel": "执行型 GET", "riskLevel": "L1" }';
    }
    if (category === CAT.capability) {
      if (hint === 'privilegedGet' || (!hint && /privileged-get/.test(message))) return '["privilegedGet", "extractText"]';
      if (hint === 'privilegedPost' || (!hint && /privileged-post/.test(message))) return '["privilegedGet", "privilegedPost", "extractText"]';
      return '["normalGet", "extractText"]';
    }
    if (category === CAT.stableVerify) return t('snStableVerify');
    if (category === CAT.rewardSource) return t('snRewardSource');
    return '';
  }

  function configHealthIssueLocation(issue) {
    const path = String(issue && issue.path || '');
    const siteMatch = path.match(/^sites\[(\d+)\]/);
    const stepMatch = path.match(/^sites\[(\d+)\]\.flow\.steps\[(\d+)\]/);
    const parts = [];
    if (siteMatch) {
      const siteIndex = Number(siteMatch[1]);
      const site = (state.sites || [])[siteIndex] || {};
      parts.push(`${t('locSite')} #${siteIndex + 1}${site.domain ? ` · ${site.domain}` : ''}`);
    }
    if (stepMatch) {
      const siteIndex = Number(stepMatch[1]);
      const stepIndex = Number(stepMatch[2]);
      const site = (state.sites || [])[siteIndex] || {};
      const steps = site && site.flow && Array.isArray(site.flow.steps) ? site.flow.steps : [];
      const step = steps[stepIndex] || {};
      const stepLabel = [step.id, step.action].filter(Boolean).join(' / ');
      parts.push(`${t('locStep')} #${stepIndex + 1}${stepLabel ? ` · ${stepLabel}` : ''}`);
      if (step.name) parts.push(`${t('locName')}${t('chipColon')}${step.name}`);
    }
    const fieldMatch = path.match(/\.([A-Za-z_][A-Za-z0-9_]*)$/);
    if (fieldMatch && !/steps|rules|cases/.test(fieldMatch[1])) parts.push(`${t('locField')}${t('chipColon')}${fieldMatch[1]}`);
    return parts.join('；');
  }

  function renderConfigHealthIssueCard(item) {
    const mode = configHealthIssueMode(item);
    const guidance = configHealthIssueGuidance(item);
    const location = configHealthIssueLocation(item);
    const snippet = configHealthIssueSuggestedSnippet(item);
    const canOpenWorkbench = mode.key !== 'hint';
    return `<div class="sfe-issue ${escapeHtml(item.level === 'info' ? 'warning' : item.level)}">
      <div class="sfe-issue-path">${escapeHtml(item.site)} · ${escapeHtml(item.path)}</div>
      <div class="sfe-issue-msg"><span class="sfe-tag ${configHealthSeverityClass(item.level)}">${escapeHtml(item.level)}</span> <span class="sfe-tag ${mode.cls}">${escapeHtml(mode.label)}</span> ${escapeHtml(item.message)}</div>
      ${location ? `<div class="sfe-muted" style="margin-top:6px;">${escapeHtml(t('chLocation'))}${t('chipColon')}${escapeHtml(location)}</div>` : ''}
      <div class="sfe-muted" style="margin-top:6px;">${escapeHtml(guidance)}</div>
      ${snippet ? `<pre class="sfe-code" style="margin-top:8px;white-space:pre-wrap;word-break:break-word;">${escapeHtml(snippet)}</pre>` : ''}
      ${canOpenWorkbench ? renderDial([{ dialAction: 'config-health-repair-workbench', cls: 'small', label: t('openWorkbench') }]) : ''}
    </div>`;
  }

  function renderConfigHealthIssueGuidanceList(issues) {
    const list = Array.isArray(issues) ? issues : [];
    if (!list.length) return `<div class="sfe-muted">${escapeHtml(t('chNoIssueForSite'))}</div>`;
    const rows = list.map(issue => {
      const mode = configHealthIssueMode(issue);
      const location = configHealthIssueLocation(issue);
      return `<div class="sfe-muted" style="margin-top:5px;">• <span class="sfe-tag ${mode.cls}">${escapeHtml(mode.label)}</span> ${escapeHtml(issue.category || '-')}${t('chipColon')}${escapeHtml(configHealthIssueGuidance(issue))}${location ? `<br><span style="color:#64748b;">${escapeHtml(t('chLocation'))}${t('chipColon')}${escapeHtml(location)}</span>` : ''}</div>`;
    }).join('');
    return rows;
  }

  function configHealthIssueModeCounts(issues) {
    return (Array.isArray(issues) ? issues : []).reduce((acc, issue) => {
      const mode = configHealthIssueMode(issue);
      acc[mode.key] = (acc[mode.key] || 0) + 1;
      return acc;
    }, { auto: 0, manual: 0, hint: 0 });
  }

  function configHealthIssuesBySite(issues) {
    const map = new Map();
    (Array.isArray(issues) ? issues : []).forEach(issue => {
      const path = String(issue.path || '');
      const match = path.match(/^sites\[(\d+)\]/);
      const index = match ? Number(match[1]) : -1;
      const site = index >= 0 ? (state.sites || [])[index] || {} : {};
      const key = index >= 0 ? String(index) : 'unknown';
      if (!map.has(key)) map.set(key, { index, name: issue.site || site.name || site.domain || t('unknownSite'), domain: site.domain || '', issues: [] });
      map.get(key).issues.push(issue);
    });
    return Array.from(map.values()).sort((a, b) => a.index - b.index);
  }

  function renderConfigHealthIssueDetails(title, issues, options = {}) {
    const list = Array.isArray(issues) ? issues : [];
    if (!list.length) return '';
    const open = options.open ? ' open' : '';
    const tagClass = options.tagClass || (list.some(item => item.level === 'error' || item.level === 'danger') ? 'status-failed' : 'side-effect');
    return `<details class="sfe-health-section"${open}>
      <summary><span>${escapeHtml(title)}</span><span class="sfe-tag ${tagClass}">${list.length}</span></summary>
      <div class="sfe-health-section-body"><div class="sfe-issue-list">${list.map(item => renderConfigHealthIssueCard(item)).join('')}</div></div>
    </details>`;
  }

  function renderConfigHealthModeSections(issues) {
    const groups = [
      { key: 'auto', label: t('healthAutoSuggest'), cls: 'status-success', desc: t('healthModeAutoDesc') },
      { key: 'manual', label: t('healthManualConfirm'), cls: 'side-effect', desc: t('healthModeManualDesc') },
      { key: 'hint', label: t('healthHintOnly'), cls: 'status-done', desc: t('healthHintOnlyDesc') }
    ];
    return groups.map(group => {
      const rows = (Array.isArray(issues) ? issues : []).filter(issue => configHealthIssueMode(issue).key === group.key);
      return renderConfigHealthIssueDetails(`${group.label} · ${group.desc}`, rows, { tagClass: group.cls, open: group.key !== 'hint' && rows.length > 0 && rows.length <= 3 });
    }).join('');
  }

  function renderConfigHealthSiteSections(issues) {
    const rows = configHealthIssuesBySite(issues);
    return rows.map((item, idx) => {
      const modeCounts = configHealthIssueModeCounts(item.issues);
      const tag = `${t('rwAuto')} ${modeCounts.auto || 0} · ${t('rwManual')} ${modeCounts.manual || 0} · ${t('rwHint')} ${modeCounts.hint || 0}`;
      return `<details class="sfe-health-section"${idx === 0 ? ' open' : ''}>
        <summary><span>${escapeHtml(item.name)}${item.domain ? ` · ${escapeHtml(item.domain)}` : ''}</span><span class="sfe-tag side-effect">${escapeHtml(tag)}</span></summary>
        <div class="sfe-health-section-body"><div class="sfe-issue-list">${item.issues.map(issue => renderConfigHealthIssueCard(issue)).join('')}</div></div>
      </details>`;
    }).join('');
  }

  function configHealthRuleStatus(rule) {
    if (!rule || typeof rule !== 'object') return '';
    return String(rule.status || rule.finishStatus || (typeof rule.finish === 'string' ? rule.finish : '') || '');
  }

  function configHealthRulesFromStep(step) {
    if (!step || typeof step !== 'object') return [];
    const action = String(step.action || '');
    if (action === 'match' && Array.isArray(step.rules)) return step.rules.filter(item => item && typeof item === 'object');
    if (action === 'branch' && Array.isArray(step.cases)) return step.cases.filter(item => item && typeof item === 'object');
    return [];
  }

  // v4.5.43: 「GET 即动作」形态 —— 该请求本身既执行动作又返回状态
  // （如 Discuz/NexusPHP 的 GET /attendance.php，访问即签到且同时告知「今天已签过」）。
  // 此类形态下，其后规则用 done/already 表示「运行前已完成」是合法的，
  // 不应按「执行后应为 success」告警。要求显式 sideEffect:true，避免过度放行。
  function configHealthStepIsSelfReportingGet(step) {
    if (!step || typeof step !== 'object') return false;
    if (step.sideEffect !== true) return false;
    const action = String(step.action || '');
    if (!['open', 'privileged-get', 'request'].includes(action)) return false;
    if (action === 'request' && !/^get$/i.test(String(step.method || 'GET'))) return false;
    const kind = String(step.sideEffectType || '');
    return !kind || /get/i.test(kind);
  }

  function configHealthStepIsExecution(step) {
    if (!step || typeof step !== 'object') return false;
    const action = String(step.action || '');
    if (step.sideEffect === true) return true;
    // v4.5.32: 此前任何 request 一律判执行型,无视 method/readOnly/sideEffect 声明,
    // 使只读 GET(如"后台读取签到列表")被要求回查。改为尊重显式只读声明。
    // 保守侧: method 缺省视为作者未表态,仍按执行型处理。
    if (action === 'request') {
      if (step.readOnly === true || step.sideEffect === false) return false;
      if (/^get$/i.test(String(step.method || ''))) return false;
      return true;
    }
    if (['submit', 'privileged-post', 'pageClick', 'tabAction'].includes(action)) return true;
    if (action === 'open' && step.sideEffect === true) return true;
    return false;
  }

  function configHealthStepLooksStableVerify(step) {
    if (!step || typeof step !== 'object') return false;
    const action = String(step.action || '');
    if (!['open', 'privileged-get', 'request', 'match', 'branch'].includes(action)) return false;
    const text = [step.id, step.name, step.message, step.path, step.source, step.target].map(v => String(v || '')).join(' ').toLowerCase();
    const hasVerifyName = /verify|status|home|entry|forum|user-home|回查|验证|驗證|首页|首頁|入口|稳定|穩定/.test(text);
    const rules = configHealthRulesFromStep(step);
    const hasSuccessRule = rules.some(rule => String(configHealthRuleStatus(rule)) === 'success');
    // v4.5.32: 仅靠步骤名正则会漏判命名未撞关键词的回查步(如 check_result_page)。
    // 结构判据: 决策步(match/branch)只要能产出终止结论 —— 规则含终止态,或写了默认终止态
    // —— 即视为回查,与其叫什么名字无关。
    const TERMINAL_STATES = ['success', 'done', 'already', 'failed', 'login_required'];
    const isDecision = action === 'match' || action === 'branch';
    const hasTerminalRule = rules.some(rule => TERMINAL_STATES.includes(String(configHealthRuleStatus(rule))));
    const hasTerminalDefault = TERMINAL_STATES.includes(String(step.defaultStatus || step.defaultFinish || ''));
    return hasVerifyName || hasSuccessRule || (isDecision && (hasTerminalRule || hasTerminalDefault));
  }

  function configHealthStepLooksStablePageSource(step) {
    if (!step || typeof step !== 'object') return false;
    const action = String(step.action || '');
    const text = [step.id, step.name, step.message, step.path, step.source, step.target].map(v => String(v || '')).join(' ').toLowerCase();
    if (configHealthStepLooksStableVerify(step)) return true;
    if (['open', 'privileged-get'].includes(action) && /home|entry|status|forum|user-home|mobile|verify|回查|验证|驗證|首页|首頁|入口|状态|狀態|稳定|穩定|\/u\.php/.test(text)) return true;
    return false;
  }

  function configHealthRuleGoto(rule) {
    if (!rule || typeof rule !== 'object') return '';
    return String(rule.goto || rule.next || rule.step || '').trim();
  }

  function configHealthRewardIncomingRules(steps, rewardStep) {
    const targetId = String(rewardStep && rewardStep.id || '').trim();
    if (!targetId) return [];
    const incoming = [];
    (Array.isArray(steps) ? steps : []).forEach((step, stepIndex) => {
      configHealthRulesFromStep(step).forEach((rule, ruleIndex) => {
        if (configHealthRuleGoto(rule) === targetId) incoming.push({ step, stepIndex, rule, ruleIndex, status: configHealthRuleStatus(rule) });
      });
    });
    return incoming;
  }

  function configHealthRewardLooksStableByName(step) {
    const text = [step && step.id, step && step.name, step && step.source, step && step.from].map(v => String(v || '')).join(' ').toLowerCase();
    if (/submit|post[_-]?response|action[_-]?response|request[_-]?response|ajax[_-]?response|接口返回/.test(text)) return false;
    return /reward[_-]?(done|success|home|entry|verify|stable)|extract[_-].*(reward|home|entry|verify|done|success)|home[_-]?reward|entry[_-]?reward|verify[_-]?reward|收益|奖励|魔力值/.test(text);
  }

  function configHealthRewardLooksExecutionResponse(step) {
    const text = [step && step.id, step && step.name, step && step.source, step && step.from].map(v => String(v || '')).join(' ').toLowerCase();
    return /submit|post[_-]?response|action[_-]?response|request[_-]?response|ajax[_-]?response|qiandao|punch[_-]?response|执行入口|接口返回/.test(text);
  }

  function configHealthRewardIsFromStablePage(steps, rewardStep, rewardIndex, firstExecutionIndex) {
    const incoming = configHealthRewardIncomingRules(steps, rewardStep);
    if (incoming.some(item => {
      const status = String(item.status || '');
      if (status === 'done' || status === 'already') return firstExecutionIndex < 0 || item.stepIndex < firstExecutionIndex;
      if (status === 'success') return item.stepIndex > firstExecutionIndex && configHealthStepLooksStableVerify(item.step);
      return false;
    })) return true;
    if (configHealthRewardLooksStableByName(rewardStep) && !configHealthRewardLooksExecutionResponse(rewardStep)) {
      if (incoming.some(item => configHealthStepLooksStableVerify(item.step))) return true;
      const previousStable = (Array.isArray(steps) ? steps : []).slice(0, rewardIndex).reverse().find(step => configHealthStepLooksStablePageSource(step));
      if (previousStable) return true;
    }
    return false;
  }

  function buildConfigHealthAudit(sites) {
    const list = Array.isArray(sites) ? sites : [];
    const audit = { sites: list.length, issues: [], summary: {}, categories: {} };
    const add = (level, category, site, path, message, hint) => {
      // v4.5.229: hint 是分派建议用的判据，在调用点显式给出。
      // 此前靠 /privileged-get/.test(message) 之类从文案里猜，而 message 已接 t()，
      // 中英文不同 —— 「点击」只有中文有，英文下那条永不命中。
      const issue = { level, category, site: site && (site.name || site.domain || site.id) || '-', path, message, hint: hint || '' };
      audit.issues.push(issue);
      audit.summary[level] = (audit.summary[level] || 0) + 1;
      audit.categories[category] = (audit.categories[category] || 0) + 1;
    };
    const pollutedNameRe = /(?:每日签到|每日打卡|打卡签到|签到|打卡|手机页判断|快速选择|-hp\d*$)/i;
    list.forEach((site, siteIndex) => {
      const base = `sites[${siteIndex}]`;
      if (!site || typeof site !== 'object') {
        add('error', CAT.structure, site, base, t('chSiteNotObject'));
        return;
      }
      const siteName = String(site.name || '').trim();
      if (siteName && pollutedNameRe.test(siteName)) {
        add('warning', CAT.naming, site, `${base}.name`, t('chNameOnlySite'));
      }
      const steps = site.flow && Array.isArray(site.flow.steps) ? site.flow.steps : [];
      if (!steps.length) {
        add('error', CAT.structure, site, `${base}.flow.steps`, t('chNoSteps'));
        return;
      }
      const capabilities = Array.isArray(site.requiresCapabilities) ? site.requiresCapabilities.map(String) : [];
      const hasExecution = steps.some(configHealthStepIsExecution);
      // v4.5.229: 站点级判据 —— 取首个执行型步骤的类型
      const siteExecKind = configHealthExecKind(
        (steps.find(configHealthStepIsExecution) || {}).action);
      if (hasExecution && site.sideEffect !== true && site.testRunHasSideEffect !== true) {
        add('warning', CAT.riskFlag, site, base, t('chNoSiteSideEffect'), siteExecKind);
      }
      if ((site.sideEffect === true || hasExecution) && !String(site.sideEffectLabel || site.sideEffectType || '').trim()) {
        add('warning', CAT.riskFlag, site, base, t('chNoSideEffectLabel'), siteExecKind);
      }
      if ((site.sideEffect === true || hasExecution) && !String(site.riskLevel || '').trim()) {
        add('warning', CAT.riskFlag, site, `${base}.riskLevel`, t('chNoRiskLevel'), siteExecKind);
      }
      const firstExecutionIndex = steps.findIndex(configHealthStepIsExecution);
      let seenExecution = false;
      let seenSelfReportingGet = false;   // v4.5.43
      steps.forEach((step, stepIndex) => {
        const stepPath = `${base}.flow.steps[${stepIndex}]`;
        if (!step || typeof step !== 'object') return;
        const action = String(step.action || '');
        const isExec = configHealthStepIsExecution(step);
        if (action === 'match' && (step.defaultStatus || step.defaultMessage || step.defaultFinish || step.goto || step.next)) {
          add('warning', CAT.matchFallback, site, stepPath, t('chMatchNoDefaults'));
        }
        if (isExec && step.sideEffect !== true && !(site.sideEffect === true || site.testRunHasSideEffect === true)) {
          add('warning', CAT.riskFlag, site, stepPath, t('chStepNoSideEffect'), configHealthExecKind(action));
        }
        if (action === 'privileged-get' && !capabilities.includes('privilegedGet')) add('warning', CAT.capability, site, stepPath, t('chCapMissGet'), 'privilegedGet');
        if (action === 'privileged-post' && !capabilities.includes('privilegedPost')) add('warning', CAT.capability, site, stepPath, t('chCapMissPost'), 'privilegedPost');
        if ((action === 'request' || action === 'submit') && !capabilities.some(item => /post|get|request/i.test(item))) add('info', CAT.capability, site, stepPath, t('chCapCheckNormal'), 'normal');
        const rules = configHealthRulesFromStep(step);
        rules.forEach((rule, ruleIndex) => {
          const status = configHealthRuleStatus(rule);
          const rulePath = `${stepPath}.${action === 'branch' ? 'cases' : 'rules'}[${ruleIndex}]`;
          if (status === 'success' && !seenExecution) add('warning', CAT.statusSemantics, site, rulePath, t('chSuccessMeaning'));
          if ((status === 'done' || status === 'already') && seenExecution && !seenSelfReportingGet) add('warning', CAT.statusSemantics, site, rulePath, t('chFinalSuccess'));
        });
        if (action === 'extract' && String(step.target || '') === 'reward') {
          const stableReward = configHealthRewardIsFromStablePage(steps, step, stepIndex, firstExecutionIndex);
          const executionReward = configHealthRewardLooksExecutionResponse(step);
          const laterStableVerify = steps.slice(stepIndex + 1).some(configHealthStepLooksStableVerify);
          if (!stableReward && (executionReward || (seenExecution && !laterStableVerify))) {
            add('warning', CAT.rewardSource, site, stepPath, t('chRewardStable'));
          }
        }
        if (isExec) {
          const hasLaterVerify = steps.slice(stepIndex + 1).some(configHealthStepLooksStableVerify);
          if (!hasLaterVerify) add('warning', CAT.stableVerify, site, stepPath, t('chNoVerifyAfter'));
          seenExecution = true;
          if (configHealthStepIsSelfReportingGet(step)) seenSelfReportingGet = true;
        }
      });
    });
    audit.ok = !audit.issues.some(item => item.level === 'error' || item.level === 'danger');
    return audit;
  }

  function renderConfigHealthAudit(audit) {
    const issues = audit.issues || [];
    const categoryNames = Object.keys(audit.categories || {});
    const groupOrder = [CAT.naming, CAT.statusSemantics, CAT.stableVerify, CAT.rewardSource,
      CAT.matchFallback, CAT.riskFlag, CAT.capability, CAT.structure];
    const groups = groupOrder.concat(categoryNames.filter(name => !groupOrder.includes(name)));
    const groupedHtml = groups.map((category, idx) => {
      const rows = issues.filter(item => item.category === category);
      if (!rows.length) return '';
      return renderConfigHealthIssueDetails(`${t('groupByCategory')} · ${configHealthCategoryLabel(category)}`, rows, { open: idx === 0, tagClass: rows.some(item => item.level === 'error' || item.level === 'danger') ? 'status-failed' : 'side-effect' });
    }).join('');
    const summaryTags = [
      [t('levelError'), audit.summary.error || 0, 'status-failed'],
      [t('levelWarning'), audit.summary.warning || 0, 'side-effect'],
      [t('levelInfo'), audit.summary.info || 0, 'status-done']
    ].map(([name, count, cls]) => `<span class="sfe-tag ${cls}">${name} ${count}</span>`).join(' ');
    const modeSummary = configHealthIssueModeCounts(issues || []);
    const modeTags = [
      [t('healthAutoSuggest'), modeSummary.auto || 0, 'status-success'],
      [t('healthManualConfirm'), modeSummary.manual || 0, 'side-effect'],
      [t('healthHintOnly'), modeSummary.hint || 0, 'status-done']
    ].map(([name, count, cls]) => `<span class="sfe-tag ${cls}">${name} ${count}</span>`).join(' ');
    const filterCards = [
      [t('all'), issues.length, t('healthFilterAllDesc'), ''],
      [t('healthAutoSuggest'), modeSummary.auto || 0, t('healthFilterAutoDesc'), 'status-success'],
      [t('healthManualConfirm'), modeSummary.manual || 0, t('healthFilterManualDesc'), 'side-effect'],
      [t('healthHintOnly'), modeSummary.hint || 0, t('healthHintOnlyDesc'), 'status-done']
    ].map(([title, count, desc, cls]) => `<div class="sfe-health-filter-card"><strong>${escapeHtml(title)} <span class="sfe-tag ${cls}">${Number(count || 0)}</span></strong><span>${escapeHtml(desc)}</span></div>`).join('');
    const modeSections = renderConfigHealthModeSections(issues);
    const siteSections = renderConfigHealthSiteSections(issues);
    return `<div class="sfe-card sfe-card-summary sfe-detail-card sfe-detail-summary">
        <div class="sfe-detail-head"><div class="sfe-detail-title">${t('configHealthTitle')}</div><span class="sfe-tag ${audit.ok ? 'status-done' : 'status-failed'}">${audit.ok ? t('healthNoBlocker') : t('healthHasBlocker')}</span></div>
        <div class="sfe-detail-subtitle">${t('healthAuditSubtitle')} ${t('labelSites')}${t('chipColon')}${Number(audit.sites || 0)} · ${t('labelProblems')}${t('chipColon')}${issues.length}</div>
        <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">${summaryTags}</div>
        <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">${modeTags}</div>
        <div class="sfe-health-filter-row">${filterCards}</div>
        ${issues.length ? renderDial([{ dialAction: 'config-health-repair-workbench', label: t('buildRepairWorkbench') }]) : ''}
      </div>
      <div class="sfe-card sfe-card-risk sfe-detail-card sfe-detail-risk is-l1">
        <div class="sfe-detail-head"><div class="sfe-detail-title">${t('healthPrinciples')}</div><span class="sfe-tag">${t('readOnlyTag')}</span></div>
        <div class="sfe-muted">${t('healthPrinciplesText')}</div>
      </div>
      ${issues.length ? `<div class="sfe-card sfe-card-result sfe-detail-card sfe-detail-result"><div class="sfe-detail-head"><div class="sfe-detail-title">${t('groupByHandling')}</div><span class="sfe-tag">${issues.length}</span></div>${modeSections}</div>` : ''}
      ${issues.length ? `<div class="sfe-card sfe-card-result sfe-detail-card sfe-detail-result"><div class="sfe-detail-head"><div class="sfe-detail-title">${t('groupBySite')}</div><span class="sfe-tag">${configHealthIssuesBySite(issues).length}</span></div>${siteSections}</div>` : ''}
      ${issues.length ? `<div class="sfe-card sfe-card-result sfe-detail-card sfe-detail-result"><div class="sfe-detail-head"><div class="sfe-detail-title">${t('groupByCategory')}</div><span class="sfe-tag">${groups.filter(category => issues.some(item => item.category === category)).length}</span></div>${groupedHtml}</div>` : `<div class="sfe-card"><span class="sfe-tag status-done">${t('passed')}</span><div class="sfe-muted" style="margin-top:8px;">${t('noHealthIssues')}</div></div>`}`;
  }

  function showConfigHealthAudit() {
    const audit = buildConfigHealthAudit(state.sites || []);
    showModal(t('configHealthCheck'), renderConfigHealthAudit(audit), { modalMeta: { preserveCurrentView: true, originView: state.currentView } });
  }

  let pendingConfigHealthRepair = null;

  function cleanSiteDisplayNameForRepair(name) {
    let clean = String(name || '').trim();
    if (!clean) return clean;
    clean = clean.replace(/[-_\s]*hp\d*$/i, '');
    clean = clean.replace(/\s*[（(][^）)]*(?:每日签到|每日打卡|打卡签到|签到|打卡|手机页判断|快速选择)[^）)]*[）)]\s*/ig, '');
    clean = clean.replace(/\s*(?:每日签到|每日打卡|打卡签到|手机页判断|快速选择)\s*/ig, '');
    clean = clean.replace(/\s{2,}/g, ' ').trim();
    return clean || String(name || '').trim();
  }

  function repairMatchDefaultFallbacks(site) {
    const changed = [];
    const steps = site && site.flow && Array.isArray(site.flow.steps) ? site.flow.steps : [];
    steps.forEach((step, index) => {
      if (!step || String(step.action || '') !== 'match') return;
      const hasDefault = step.defaultStatus || step.defaultMessage || step.defaultFinish || step.goto || step.next;
      if (!hasDefault) return;
      const fallback = {};
      fallback.status = step.defaultStatus || 'failed';
      if (step.defaultMessage) fallback.message = step.defaultMessage;
      else fallback.message = '未命中任何规则。';
      const target = step.goto || step.next || '';
      // v4.5.43: 此前不加判断照搬 step.goto。但运行器是 `if (stepResult.finish) break;`
      // 在 goto 处理之前 —— 终止态上的 goto 永不生效，生成出来即是死配置，
      // 随后又被校验器报警告（飞天资源论坛 steps[1].rules[5] 即由此产生）。
      // 改为: 仅当兜底不会终止时才带上 goto。
      const willFinish = !!(step.defaultFinish || (!target && step.finish));
      const terminalByStatus = MATCH_TERMINAL_STATES.includes(String(fallback.status));
      if (target && !willFinish && !terminalByStatus) fallback.goto = target;
      if (willFinish) fallback.finish = true;
      if (!Array.isArray(step.rules)) step.rules = [];
      const last = step.rules[step.rules.length - 1] || null;
      const lastHasCondition = !!(last && (last.text || last.regex || last.path || last.notText || last.notRegex || last.when || last.httpOk != null));
      if (!last || lastHasCondition || String(last.message || '') !== String(fallback.message || '') || String(last.status || '') !== String(fallback.status || '')) {
        step.rules.push(fallback);
      }
      delete step.defaultStatus;
      delete step.defaultMessage;
      delete step.defaultFinish;
      delete step.goto;
      delete step.next;
      changed.push(t('repairMatchFallback', { index }));
    });
    return changed;
  }

  function suggestConfigHealthRepair(site) {
    const proposed = structuredCloneSafe(site || {});
    const changes = [];
    const beforeName = String(proposed.name || '');
    const afterName = cleanSiteDisplayNameForRepair(beforeName);
    if (beforeName && afterName && beforeName !== afterName) {
      proposed.name = afterName;
      changes.push(`name: ${beforeName} → ${afterName}`);
    }
    changes.push(...repairMatchDefaultFallbacks(proposed));
    return { proposed: normalizeSite(sanitizeSiteForConfigExport(proposed)), changes };
  }

  function buildConfigHealthRepairPlan() {
    const audit = buildConfigHealthAudit(state.sites || []);
    const siteKeys = new Set((audit.issues || []).map(item => String(item.path || '').match(/^sites\[(\d+)\]/)).filter(Boolean).map(match => Number(match[1])));
    const items = Array.from(siteKeys).sort((a, b) => a - b).map(index => {
      const site = (state.sites || [])[index] || {};
      const siteIssues = (audit.issues || []).filter(item => String(item.path || '').startsWith(`sites[${index}]`));
      const suggestion = suggestConfigHealthRepair(site);
      const before = sanitizeSiteForConfigExport(site);
      const changed = stableConfigString(comparableCurrentSiteConfig(before)) !== stableConfigString(comparableCurrentSiteConfig(suggestion.proposed));
      return {
        index,
        siteId: site.id || '',
        domain: site.domain || '',
        name: site.name || site.domain || t('siteN', { n: index + 1 }),
        issueCount: siteIssues.length,
        issues: siteIssues,
        changes: suggestion.changes,
        changed,
        before,
        proposed: suggestion.proposed
      };
    });
    return { audit, items };
  }

  function renderConfigHealthRepairWorkbench(plan) {
    const items = plan.items || [];
    const summary = items.reduce((acc, item) => {
      acc.total += 1;
      if (item.changed) acc.auto += 1;
      const modeCounts = configHealthIssueModeCounts(item.issues || []);
      acc.manual += modeCounts.manual || 0;
      acc.hint += modeCounts.hint || 0;
      return acc;
    }, { total: 0, auto: 0, manual: 0, hint: 0 });
    const rows = items.map((item, idx) => {
      const json = JSON.stringify(item.proposed || {}, null, 2);
      const changes = item.changes && item.changes.length
        ? item.changes.map(change => `<div class="sfe-muted">• ${escapeHtml(change)}</div>`).join('')
        : `<div class="sfe-muted">${t('rwNoAutoSuggestion')}</div>`;
      const issueGuidance = renderConfigHealthIssueGuidanceList(item.issues || []);
      const modeCounts = configHealthIssueModeCounts(item.issues || []);
      const tagText = `${t('rwAuto')} ${item.changed ? 1 : 0} · ${t('rwManual')} ${modeCounts.manual || 0} · ${t('rwHint')} ${modeCounts.hint || 0}`;
      return `<details class="sfe-card sfe-card-result sfe-config-repair-item" data-repair-card="1" data-site-index="${Number(item.index)}"${idx === 0 ? ' open' : ''}>
        <summary>
          <div class="sfe-detail-head"><div class="sfe-detail-title">${escapeHtml(item.name)}</div><span class="sfe-tag ${item.changed ? 'side-effect' : 'status-done'}">${escapeHtml(tagText)}</span></div>
          <div class="sfe-muted" style="margin-top:6px;">${escapeHtml(item.domain || '-')} · ${t('labelProblems')} ${Number(item.issueCount || 0)}</div>
        </summary>
        <div class="sfe-repair-site-body">
          <label class="sfe-choice-line" style="margin-top:8px;"><input type="checkbox" class="sfe-config-repair-check" data-site-index="${Number(item.index)}" ${item.changed ? 'checked' : ''}> <span>${t('rwApplyThisSite')}</span></label>
          <div class="sfe-detail-title" style="margin-top:8px;">${t('rwAutoSuggestion')}</div>
          <div class="sfe-sync-field-list" style="margin-top:8px;">${changes}</div>
          <div class="sfe-card sfe-card-risk is-l1" style="margin-top:8px;">
            <div class="sfe-detail-title">${t('rwManualGuidance')}</div>
            ${issueGuidance}
          </div>
          <div class="sfe-muted" style="margin-top:10px;">${t('rwEditAreaNote')}</div>
          <textarea class="sfe-textarea sfe-config-repair-json" data-site-index="${Number(item.index)}" spellcheck="false">${escapeHtml(json)}</textarea>
        </div>
      </details>`;
    }).join('');
    const summaryCards = [
      [t('labelSites'), summary.total, t('rwCardSitesDesc'), ''],
      [t('rwAutoSuggestion'), summary.auto, t('rwCardAutoDesc'), 'status-success'],
      [t('rwManualConfirm'), summary.manual, t('rwCardManualDesc'), 'side-effect'],
      [t('healthHintOnly'), summary.hint, t('rwCardHintDesc'), 'status-done']
    ].map(([title, count, desc, cls]) => `<div class="sfe-health-filter-card"><strong>${escapeHtml(title)} <span class="sfe-tag ${cls}">${Number(count || 0)}</span></strong><span>${escapeHtml(desc)}</span></div>`).join('');
    return `<div class="sfe-card sfe-card-summary sfe-detail-card sfe-detail-summary">
      <div class="sfe-detail-head"><div class="sfe-detail-title">${t('rwTitle')}</div><span class="sfe-tag">${t('rwSemiAuto')}</span></div>
      <div class="sfe-health-filter-row">${summaryCards}</div>
      ${renderDial([
        { dialAction: 'config-health-repair-preview', label: t('previewSelectedRepairs') },
        { dialAction: 'config-health-audit', label: t('backToHealthCheck') }
      ])}
    </div>
    <div class="sfe-card sfe-card-risk sfe-detail-card sfe-detail-risk is-l1">
      <div class="sfe-detail-head"><div class="sfe-detail-title">${t('rwWriteBoundary')}</div><span class="sfe-tag">${t('rwRollbackable')}</span></div>
      <div class="sfe-muted">${t('rwWriteBoundaryNote')}</div>
    </div>
    ${rows || `<div class="sfe-card"><span class="sfe-tag status-done">${t('rwNoItems')}</span><div class="sfe-muted" style="margin-top:8px;">${t('rwNoItemsNote')}</div></div>`}`;
  }

  function showConfigHealthRepairWorkbench() {
    const plan = buildConfigHealthRepairPlan();
    showModal(t('repairWorkbenchTitle'), renderConfigHealthRepairWorkbench(plan), { modalMeta: { preserveCurrentView: true, originView: state.currentView } });
  }

  function collectConfigHealthRepairDrafts() {
    const root = document.getElementById('sfe-root');
    const modal = root && root.querySelector('.sfe-modal');
    const drafts = [];
    const errors = [];
    if (!modal) return { drafts, errors: [t('rwModalMissing')] };
    modal.querySelectorAll('.sfe-config-repair-check:checked').forEach(check => {
      const index = Number(check.getAttribute('data-site-index'));
      const textarea = modal.querySelector(`.sfe-config-repair-json[data-site-index="${index}"]`);
      if (!textarea) return;
      try {
        const parsed = JSON.parse(String(textarea.value || '{}'));
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error(t('rwNotObject'));
        if (!parsed.domain) throw new Error(t('rwNoDomain'));
        drafts.push({ index, site: parsed });
      } catch (err) {
        const site = (state.sites || [])[index] || {};
        errors.push(`${site.name || site.domain || `sites[${index}]`}：${err.message || err}`);
      }
    });
    return { drafts, errors };
  }

  function renderConfigHealthRepairPreview(payload) {
    const items = payload.items || [];
    const changedItems = items.filter(item => item.changed);
    const unchangedItems = items.filter(item => !item.changed);
    const rows = items.map((item, idx) => {
      const changes = item.changes && item.changes.length
        ? item.changes.map(change => {
            const isLarge = /flow\.steps|notes|vars|能力声明/.test(String(change || ''));
            return `<div class="sfe-muted" style="margin-top:3px;">• ${escapeHtml(change)}${isLarge ? ` <span class="sfe-tag">${t('rpSummaryTag')}</span>` : ''}</div>`;
          }).join('')
        : `<div class="sfe-muted">${t('rpNoChange')}</div>`;
      return `<details class="sfe-health-section"${idx === 0 ? ' open' : ''}>
        <summary><span>${escapeHtml(item.name || '-')}</span><span class="sfe-tag ${item.changed ? 'side-effect' : 'status-done'}">${item.changed ? t('rpWillUpdate') : t('rpUnchanged')}</span></summary>
        <div class="sfe-health-section-body"><div class="sfe-issue-msg">${escapeHtml(item.domain || '-')}</div><div class="sfe-diff-summary">${changes}</div></div>
      </details>`;
    }).join('');
    return `<div class="sfe-card sfe-card-summary sfe-detail-card sfe-detail-summary">
      <div class="sfe-detail-head"><div class="sfe-detail-title">${t('rpTitle')}</div><span class="sfe-tag">${t('rpChangeCount', { n: changedItems.length })}</span></div>
      <div class="sfe-health-filter-row">
        <div class="sfe-health-filter-card"><strong>${t('rpWillApply')} <span class="sfe-tag side-effect">${changedItems.length}</span></strong><span>${t('rpWillApplyNote')}</span></div>
        <div class="sfe-health-filter-card"><strong>${t('rpUnchanged')} <span class="sfe-tag status-done">${unchangedItems.length}</span></strong><span>${t('rpUnchangedNote')}</span></div>
      </div>
    </div>
    <div class="sfe-card sfe-card-result sfe-detail-card sfe-detail-result"><div class="sfe-detail-head"><div class="sfe-detail-title">${t('rpDiffDetail')}</div><span class="sfe-tag">${t('rpSummaryOnly')}</span></div>${rows || `<div class="sfe-muted">${t('rpNothingSelected')}</div>`}</div>
    <div class="sfe-card sfe-card-action sfe-detail-card sfe-detail-action">${renderDial([
  { dialAction: 'config-health-repair-apply', cls: 'danger', label: t('applySelectedRepairs') },
  { dialAction: 'config-health-repair-workbench', label: t('backToEditing') }
])}
/div>`;
  }

  function previewConfigHealthRepairFromUi() {
    const collected = collectConfigHealthRepairDrafts();
    if (collected.errors.length) {
      showModal(t('repairPreviewFailed'), `<div class="sfe-card sfe-card-risk"><div class="sfe-detail-title">${escapeHtml(t('rwJsonFailed'))}</div><div class="sfe-issue-list" style="margin-top:10px;">${collected.errors.map(error => `<div class="sfe-issue error"><div class="sfe-issue-msg">${escapeHtml(error)}</div></div>`).join('')}</div></div>`, { modalMeta: { preserveCurrentView: true, originView: state.currentView } });
      return;
    }
    if (!collected.drafts.length) { showToast(t('noRepairSelected')); return; }
    const items = collected.drafts.map(draft => {
      const current = (state.sites || [])[draft.index] || {};
      const incoming = normalizeSite(sanitizeSiteForConfigExport(draft.site));
      const merged = mergeSiteConfigPreserveRuntime(current, incoming);
      const beforeComparable = comparableCurrentSiteConfig(current);
      const afterComparable = comparableCurrentSiteConfig(merged);
      const changed = stableConfigString(beforeComparable) !== stableConfigString(afterComparable);
      return { index: draft.index, site: merged, name: merged.name || merged.domain, domain: merged.domain, changed, changes: changed ? currentSiteImportantChanges(beforeComparable, afterComparable) : [] };
    });
    pendingConfigHealthRepair = { createdAt: nowIso(), items };
    showModal(t('repairPreviewTitle'), renderConfigHealthRepairPreview(pendingConfigHealthRepair), { modalMeta: { preserveCurrentView: true, originView: state.currentView } });
  }

  function applyConfigHealthRepairPreview() {
    const payload = pendingConfigHealthRepair;
    if (!payload || !Array.isArray(payload.items) || !payload.items.length) { showToast(t('noRepairPreviewToApply')); return; }
    const changedItems = payload.items.filter(item => item.changed);
    if (!changedItems.length) { showToast(t('selectedConfigUnchanged')); return; }
    const restorePoint = createSiteSyncRestorePoint('config-health-repair-workbench', { add: 0, update: changedItems.length, same: 0, conflict: 0, writable: changedItems.length });
    changedItems.forEach(item => {
      const index = Number(item.index);
      const current = (state.sites || [])[index];
      if (!current) return;
      state.sites[index] = mergeSiteConfigPreserveRuntime(current, item.site);
    });
    state.sites = orderedSites((state.sites || []).map(site => normalizeSite(site)).filter(site => site.domain));
    saveSites();
    pendingConfigHealthRepair = null;
    addLog(t('chRepairApplied', { n: changedItems.length }), null, { siteName: 'System', level: 'warning', status: 'done', phase: 'config-health' });
    render();
    closeModal({ silent: true });
    showToast(t('chRepairToast', { n: changedItems.length, restore: restorePoint ? t('chRestoreSaved') : '' }));
    showConfigHealthAudit();
  }

  const RUNTIME_SITE_FIELDS = ['lastResult', 'lastRunAt', 'reward', 'lastStatus', 'lastMessage', 'manualVerify', 'verifyUrl', 'runtime', 'runState'];

  function sanitizeSiteForConfigExport(site, options = {}) {
    const clean = structuredCloneSafe(site || {});
    RUNTIME_SITE_FIELDS.forEach(key => { delete clean[key]; });
    delete clean.samples;   // v4.5.161: 无条件剥掉，不让遗留样本随配置流转
    return clean;
  }

  function configPayloadSites(options = {}) {
    return orderedSites().map(site => sanitizeSiteForConfigExport(site, options));
  }

  function runtimePayloadSites() {
    return orderedSites().map(site => structuredCloneSafe(site));
  }

  // v4.5.165: 量存储里已有的 JSON 原文，不再序列化。
  // 原先每次渲染都 JSON.stringify(buildBackupPayload())，二十余 MB 同步阻塞主线程，
  // 这就是数据页的迟滞感来源。Store 存的本就是字符串，readSources → decodeRecord
  // 已把 raw 带出来，逐 key 取两源中较长者相加即可。
  // key 清单取自 Store.get/set 的实际调用，不手写。
  const STORE_KEYS = [
    'activeConfigDraftId',
    'configDrafts',
    'currentRun',
    'history',
    'launcherPosition',   // v4.5.299: 悬浮按钮已删；留着键名，清空数据时一并抹掉旧版存的位置
    'logs',
    'pendingLiveRun',
    'pendingOriginReturn',
    'settings',
    'siteSyncRestorePoints',
    'sites',
    'zeroOptionLibrary'
  ];

  function storedBytes() {
    let total = 0;
    STORE_KEYS.forEach(name => {
      let sources;
      try { sources = Store.readSources(name, null); } catch (err) { return; }
      const gm = (sources && sources.gm && sources.gm.raw) || '';
      const local = (sources && sources.local && sources.local.raw) || '';
      total += Math.max(gm.length, local.length);
    });
    return total;
  }

  function getDataOverview() {
    const rawBytes = storedBytes();
    return {
      siteCount: (state.sites || []).length,
      groupCount: getGroups().length,
      planCount: state.settings && state.settings.runPlan ? 1 : 0,
      templateCount: 5,
      historyCount: Array.isArray(state.history) ? state.history.length : 0,
      logCount: normalizeLogList(state.logs).length,
      // v4.5.100: 原为「浅色主题 / 简体中文」单项，约 26 字宽，在两列网格里放不下而折行。
      // 同块其余六项均为「标签：一个值」，故拆开，形态一致且各自够短。
      themeText: appearanceThemeLabel(getAppearanceSettings().theme),
      languageText: appearanceLanguageLabel(getAppearanceSettings().language),
      sizeText: formatBytes(rawBytes)
    };
  }

  function formatBytes(bytes) {
    const n = Number(bytes || 0);
    if (n >= 1024 * 1024) return (n / 1024 / 1024).toFixed(2) + ' MB';
    if (n >= 1024) return (n / 1024).toFixed(1) + ' KB';
    return n + ' B';
  }

  function buildConfigPayload(options = {}) {
    const sites = configPayloadSites(options);
    return {
      type: 'siteflow.configs',
      schemaVersion: SCHEMA_VERSION,
      app: APP.name,
      version: APP.version,
      exportedAt: nowIso(),
      groups: getGroups(),
      runPlan: structuredCloneSafe((state.settings && state.settings.runPlan) || DEFAULT_SETTINGS.runPlan),
      templates: [],
      sites
    };
  }

  function buildBackupPayload() {
    return {
      type: 'siteflow.backup',
      schemaVersion: SCHEMA_VERSION,
      app: APP.name,
      version: APP.version,
      exportedAt: nowIso(),
      data: {
        sites: runtimePayloadSites(),
        groups: getGroups(),
        settings: structuredCloneSafe(state.settings || DEFAULT_SETTINGS),
        history: structuredCloneSafe(Array.isArray(state.history) ? state.history : []),
        logs: Logger.normalizeList(state.logs),
        currentRun: structuredCloneSafe(state.currentRun || null),
        ui: {}
      }
    };
  }

  function buildRunDataPayload() {
    return {
      type: 'siteflow.runData',
      schemaVersion: SCHEMA_VERSION,
      app: APP.name,
      version: APP.version,
      exportedAt: nowIso(),
      history: structuredCloneSafe(Array.isArray(state.history) ? state.history : []),
      logs: Logger.normalizeList(state.logs),
      currentRun: structuredCloneSafe(state.currentRun || null),
      latestResults: runtimePayloadSites().map(site => ({
        siteId: site.id,
        siteName: site.name,
        domain: site.domain,
        group: site.group,
        groupName: site.groupName,
        lastResult: site.lastResult || null
      }))
    };
  }

  function exportCleanCurrentConfig() {
    const payload = buildConfigPayload({});
    downloadText(exportFileName('configs-clean', 'json'), JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    showToast(t('exportedCleanCurrent'));
  }

  function exportConfig() {
    downloadText(exportFileName('configs', 'json'), JSON.stringify(buildConfigPayload({}), null, 2), 'application/json;charset=utf-8');
    showToast(t('exportedConfigPack'));
  }

  function exportBackup() {
    downloadText(exportFileName('backup', 'json'), JSON.stringify(buildBackupPayload(), null, 2), 'application/json;charset=utf-8');
    showToast(t('exportedFullBackup'));
  }

  function exportRunData() {
    downloadText(exportFileName('run-data', 'json'), JSON.stringify(buildRunDataPayload(), null, 2), 'application/json;charset=utf-8');
    showToast(t('exportedRunData'));
  }

  function normalizeImportData(data) {
    const warnings = [];
    if (!data || typeof data !== 'object') throw new Error(t('impNotObject'));
    if (data.type === 'siteflow.backup') {
      const payload = data.data && typeof data.data === 'object' ? data.data : {};
      return {
        sourceType: 'siteflow.backup',
        label: t('fileTypeFullBackup'),
        sites: Array.isArray(payload.sites) ? payload.sites.map(normalizeSite) : [],
        settings: payload.settings || null,
        history: Array.isArray(payload.history) ? payload.history : [],
        logs: Array.isArray(payload.logs) ? payload.logs : [],
        currentRun: payload.currentRun || null,
        ui: payload.ui || {},
        warnings
      };
    }
    if (data.type === 'siteflow.configs' || (Array.isArray(data.sites) && !data.type)) {
      return {
        sourceType: data.type || 'siteflow.configs',
        label: t('fileTypeConfigPack'),
        sites: (Array.isArray(data.sites) ? data.sites : []).map(normalizeSite),
        settings: data.settings ? Object.assign({}, data.settings, data.runPlan ? { runPlan: data.runPlan } : {}) : (data.runPlan ? { runPlan: data.runPlan } : null),
        history: [],
        logs: [],
        ui: {},
        warnings
      };

    }
    throw new Error(t('impUnsupported'));
  }

  function parseVersionParts(value) {
    return String(value || '').match(/\d+/g)?.map(Number) || [];
  }

  function compareVersions(a, b) {
    const av = parseVersionParts(a);
    const bv = parseVersionParts(b);
    const len = Math.max(av.length, bv.length, 1);
    for (let i = 0; i < len; i += 1) {
      const ai = av[i] || 0;
      const bi = bv[i] || 0;
      if (ai > bi) return 1;
      if (ai < bi) return -1;
    }
    return 0;
  }

  function siteMinEngineVersion(site) {
    return String(site && (site.engineMinVersion || site.minEngineVersion || site.engineVersion || (site.flow && site.flow.engineMinVersion)) || '').trim();
  }

  function capabilityLabel(cap) {
    const key = String(cap || '');
    const map = {
      normalGet: t('capPlainGet'),
      normalPost: t('capPlainPost'),
      privilegedGet: t('capPrivilegedGet'),
      privilegedPost: t('capPrivilegedPost'),
      pageScript: t('capPageScript'),
      trustedScript: t('capTrustedScript'),
      extractText: t('capTextExtract'),
      crossPageResume: t('capCrossPageResume'),
      gmStorage: t('capGmStorage'),
      localStorageMirror: t('capLocalMirror')
    };
    return map[key] || key || '-';
  }

  function buildImportPreflight(sites, payload) {
    const normalizedSites = (Array.isArray(sites) ? sites : []).map(normalizeSite);
    const capabilityCounts = {};
    const riskCounts = {};
    const sideEffectSites = [];
    const highCapabilitySites = [];
    const versionIssues = [];
    const currentVersion = APP.version;

    normalizedSites.forEach(site => {
      const caps = inferSiteCapabilities(site);
      caps.forEach(cap => { capabilityCounts[cap] = (capabilityCounts[cap] || 0) + 1; });
      const risk = siteRiskLevel(site);
      riskCounts[risk] = (riskCounts[risk] || 0) + 1;
      if (isSideEffectSite(site)) sideEffectSites.push(site);
      const highCaps = caps.filter(cap => ['privilegedGet', 'privilegedPost', 'pageScript', 'trustedScript'].includes(cap));
      if (highCaps.length) highCapabilitySites.push({ site, caps: highCaps });
      const minVersion = siteMinEngineVersion(site);
      if (minVersion && compareVersions(currentVersion, minVersion) < 0) versionIssues.push({ site, minVersion });
    });

    const scriptRisk = (payload && payload.scriptRisk) || scriptRiskSummaryForSites(normalizedSites);
    return {
      siteCount: normalizedSites.length,
      capabilityCounts,
      riskCounts,
      sideEffectSites,
      highCapabilitySites,
      versionIssues,
      currentVersion,
      scriptRisk
    };
  }

  function renderImportPreflight(preflight) {
    if (!preflight) return '';
    const capSummary = Object.keys(preflight.capabilityCounts || {}).map(cap => `${capabilityLabel(cap)} ${preflight.capabilityCounts[cap]}`).join(' · ') || t('pfNoDeclaration');
    const riskSummary = Object.keys(preflight.riskCounts || {}).sort().map(risk => `${risk} ${preflight.riskCounts[risk]}`).join(' · ') || '-';
    const sideList = (preflight.sideEffectSites || []).slice(0, 8).map(site => `${site.name || site.domain} · ${sideEffectLabel(site) || t('capSideEffect')}`);
    const highList = (preflight.highCapabilitySites || []).slice(0, 8).map(item => `${item.site.name || item.site.domain} · ${item.caps.map(capabilityLabel).join(' / ')}`);
    const capKeys = Object.keys(preflight.capabilityCounts || {});
    const highCaps = Array.from(new Set((preflight.highCapabilitySites || []).flatMap(item => item.caps || [])));
    const versionHtml = preflight.versionIssues && preflight.versionIssues.length ?
      `<div class="sfe-card sfe-card-risk sfe-detail-card sfe-detail-risk"><div class="sfe-row"><strong>⚠ ${t('pfVersionMayLack')}</strong><span class="sfe-tag status-failed">${preflight.versionIssues.length}</span></div><div class="sfe-muted" style="margin-top:8px;">${t('pfCurrentEngine')}${t('chipColon')}${escapeHtml(preflight.currentVersion)}<br>${preflight.versionIssues.slice(0, 8).map(item => escapeHtml(t('pfRequires', { site: item.site.name || item.site.domain, ver: item.minVersion }))).join('<br>')}</div></div>` :
      `<div class="sfe-card sfe-card-summary sfe-detail-card sfe-detail-section"><div class="sfe-row"><strong>${t('pfVersionCheck')}</strong><span class="sfe-tag status-done">${t('pfAvailable')}</span></div><div class="sfe-muted" style="margin-top:8px;">${t('pfCurrentEngine')}${t('chipColon')}${escapeHtml(preflight.currentVersion)}${t('pfNoHigherReq')}</div></div>`;

    return `
      <div class="sfe-card sfe-card-summary sfe-detail-card sfe-detail-summary">
        <div class="sfe-row"><strong>${t('pfTitle')}</strong><span class="sfe-tag">v4.3.0</span></div>
        <div class="sfe-grid" style="margin-top:10px;">
          <div class="sfe-muted">${t('pfRiskLevel')}${t('chipColon')}<strong>${escapeHtml(riskSummary)}</strong></div>
          <div class="sfe-muted">${t('pfSideEffectSites')}${t('chipColon')}<strong>${(preflight.sideEffectSites || []).length}</strong></div>
          <div class="sfe-muted">${t('pfHighCapSites')}${t('chipColon')}<strong>${(preflight.highCapabilitySites || []).length}</strong></div>
        </div>
        <div class="sfe-muted" style="margin-top:8px;">${t('pfReadOnlyNote')}</div>
      </div>
      <div class="sfe-card sfe-card-risk sfe-detail-card sfe-detail-risk sfe-risk-card is-l2"><div class="sfe-detail-head"><div class="sfe-detail-title">${t('pfCapNeeds')}</div><span class="sfe-tag">Capabilities</span></div><div class="sfe-detail-subtitle">${escapeHtml(capSummary)}</div><div class="sfe-permission-list">${renderPermissionRows(capKeys)}</div></div>
      ${sideList.length ? `<div class="sfe-card sfe-card-risk sfe-detail-card sfe-detail-risk sfe-risk-card is-l1"><div class="sfe-detail-head"><div class="sfe-detail-title">⚠ ${t('pfSideEffectSites')}</div><span class="sfe-tag side-effect">${sideList.length}</span></div><div class="sfe-detail-subtitle">${sideList.map(escapeHtml).join('<br>')}</div></div>` : ''}
      ${highList.length ? `<div class="sfe-card sfe-card-risk danger sfe-detail-card sfe-detail-risk sfe-risk-card is-l4"><div class="sfe-detail-head"><div class="sfe-detail-title">⚠ ${t('pfHighCap')}</div><span class="sfe-tag side-effect">${highList.length}</span></div><div class="sfe-detail-subtitle">${highList.map(escapeHtml).join('<br>')}</div><div class="sfe-permission-list">${renderPermissionRows(highCaps)}</div></div>` : ''}
      ${versionHtml}
    `;
  }

  function analyzeImportSites(incomingSites) {
    const existingByDomain = new Map((state.sites || []).map(site => [String(site.domain || '').toLowerCase(), site]));
    const added = [];
    const updated = [];
    const unchanged = [];
    (incomingSites || []).forEach(site => {
      const key = String(site.domain || '').toLowerCase();
      const existing = existingByDomain.get(key);
      if (!existing) added.push(site);
      else if (JSON.stringify(Object.assign({}, existing, { lastResult: undefined })) === JSON.stringify(Object.assign({}, site, { lastResult: undefined }))) unchanged.push(site);
      else updated.push({ incoming: site, existing });
    });
    return { added, updated, unchanged };
  }

  function renderImportPreview(payload, report) {
    const analysis = payload.analysis || analyzeImportSites(payload.sites || []);
    const preflight = payload.preflight || buildImportPreflight(payload.sites || [], payload);
    const warnings = (payload.warnings || []).concat((report && report.warnings || []).map(w => `${w.path}${t('chipColon')}${w.message}`));
    const list = (title, items, getName) => {
      if (!items.length) return '';
      return `<div class="sfe-card sfe-card-result sfe-detail-card sfe-detail-result"><strong>${escapeHtml(title)}${t('chipColon')}${items.length}</strong><div class="sfe-muted" style="margin-top:6px;">${items.slice(0, 12).map(item => escapeHtml(getName(item))).join('<br>')}${items.length > 12 ? `<br>${t('showFirst12Items')}` : ''}</div></div>`;
    };
    const canRestore = payload.sourceType === 'siteflow.backup';
    return `
      <div class="sfe-card sfe-card-summary sfe-detail-card sfe-detail-summary">
        <div class="sfe-row"><strong>${escapeHtml(payload.label || t('configImport'))}</strong><span class="sfe-tag">${escapeHtml(payload.sourceType || '')}</span></div>
        <div class="sfe-muted" style="margin-top:8px;">${t('labelSites')}${t('chipColon')}${(payload.sites || []).length} · ${t('countAdded')}${t('chipColon')}${analysis.added.length} · ${t('countUpdated')}${t('chipColon')}${analysis.updated.length} · ${t('countUnchanged')}${t('chipColon')}${analysis.unchanged.length}</div>
      </div>
      ${renderImportPreflight(preflight)}
      ${payload.scriptRisk && payload.scriptRisk.total ? renderScriptPermissionSummary(payload.scriptRisk) : ''}
      ${list(t('willAdd'), analysis.added, item => `${item.name} · ${item.domain}`)}
      ${list(t('willUpdate'), analysis.updated, item => `${item.incoming.name} · ${item.incoming.domain}`)}
      ${list(t('unchanged'), analysis.unchanged, item => `${item.name} · ${item.domain}`)}
      ${warnings.length ? `<div class="sfe-card sfe-card-risk sfe-detail-card sfe-detail-risk"><strong>${t('noticeWarning')}${t('chipColon')}${warnings.length}</strong><div class="sfe-muted" style="margin-top:6px;">${warnings.slice(0, 12).map(escapeHtml).join('<br>')}${warnings.length > 12 ? `<br>${t('showFirst12Entries')}` : ''}</div></div>` : ''}
      <div class="sfe-card sfe-card-action sfe-detail-card sfe-detail-action">
        <div class="sfe-row"><strong>${t('importStrategy')}</strong><span class="sfe-tag">${t('mergeRecommended')}</span></div>
        ${renderDial([
          { dialAction: 'confirm-data-import', label: t('importMerge'), extra: ' data-strategy="merge"' },
          { dialAction: 'confirm-data-import', cls: 'danger', label: t('importOverwrite'), extra: ' data-strategy="overwrite"' },
          { dialAction: 'confirm-data-import', cls: 'danger', label: t('importRestore'), extra: ' data-strategy="restore"' }
        ])}
        <div class="sfe-muted" style="margin-top:10px;">${t('importStrategyDesc')}</div>
      </div>
    `;
  }

  function importConfig() {
    importDataFile('config');
  }

  function importBackup() {
    importDataFile('backup');
  }

  function importDataFile(kind) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.addEventListener('change', () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result || '{}'));
          const normalized = normalizeImportData(data);
          if (kind === 'backup' && normalized.sourceType !== 'siteflow.backup') {
            normalized.warnings.push(t('impNotFullBackup'));
          }
          normalized.scriptRisk = scriptRiskSummaryForSites(normalized.sites || []);
          if (normalized.scriptRisk.total) normalized.warnings.push(t('impScriptSteps', { n: normalized.scriptRisk.total, page: normalized.scriptRisk.pageScriptCount, trusted: normalized.scriptRisk.trustedScriptCount }));
          normalized.preflight = buildImportPreflight(normalized.sites || [], normalized);
          if (normalized.preflight.sideEffectSites && normalized.preflight.sideEffectSites.length) normalized.warnings.push(t('impSideEffectSites', { n: normalized.preflight.sideEffectSites.length }));
          if (normalized.preflight.versionIssues && normalized.preflight.versionIssues.length) normalized.warnings.push(t('impVersionIssues', { n: normalized.preflight.versionIssues.length }));
          const report = validateSiteflowConfig({ type: 'siteflow.configs', schemaVersion: SCHEMA_VERSION, sites: normalized.sites || [] });
          const siteCount = Array.isArray(normalized.sites) ? normalized.sites.length : 0;
          if (report.errors.length) {
            state.pendingImport = null;
            showModal(t('importFailedValidation'), renderValidationReport(report, { siteCount }));
            return;
          }
          normalized.analysis = analyzeImportSites(normalized.sites || []);
          normalized.report = report;
          state.pendingImport = normalized;
          addLog(t('impPreflightLog', { sites: (normalized.sites || []).length, side: normalized.preflight && normalized.preflight.sideEffectSites && normalized.preflight.sideEffectSites.length || 0 }), null, { siteName: 'System', status: 'done', level: 'info', phase: 'import-preflight' });
          showModal(t('importPreview'), renderImportPreview(normalized, report));
        } catch (err) {
          state.pendingImport = null;
          showModal(t('importFailed'), `<p>${escapeHtml(err.message || err)}</p>`);
        }
      };
      reader.readAsText(file);
    });
    input.click();
  }

  function performDataImport(strategy) {
    const pending = state.pendingImport;
    if (!pending) { showToast(t('noPendingImport')); return; }
    let incoming = (pending.sites || []).map(normalizeSite).filter(s => s.domain);
    if (pending.sourceType !== 'siteflow.backup') incoming = incoming.map(site => sanitizeSiteForConfigExport(site));
    if (strategy === 'restore') {
      if (pending.sourceType !== 'siteflow.backup') { showToast(t('notAFullBackup')); return; }
      state.sites = incoming;
      state.settings = normalizeSettings(pending.settings || {});
      state.history = Array.isArray(pending.history) ? pending.history.slice(0, 1000) : [];
      state.logs = Logger.normalizeList(pending.logs || []);
      state.currentRun = normalizePersistedRunSession(pending.currentRun || null, state.sites);
      saveSites(); saveSettings(); saveHistory(); Store.set('logs', state.logs); saveCurrentRunSession();
      const restoredPersisted = verifySitesPersisted(state.sites.length);
      updateConsoleModeClass();
      updateAppearanceClass();
      state.pendingImport = null;
      closeModal({ silent: true });
      render();
      showToast(t('fullBackupRestored') + (restoredPersisted ? t('suffixSaved') : t('suffixRefreshLater')));
      return;
    }
    if (strategy === 'overwrite') {
      state.sites = incoming;
      state.currentRun = null;
      saveCurrentRunSession();
    } else {
      const idRemap = [];
      incoming.forEach(site => {
        const index = state.sites.findIndex(s => String(s.domain || '').toLowerCase() === String(site.domain || '').toLowerCase());
        if (index >= 0) {
          const local = state.sites[index];
          // v4.5.8: order 与 enabled 同属本机偏好,更新时一律沿用本地值,不随导入文件覆盖
          site.order = local.order;
          if (!site.lastResult && local.lastResult) site.lastResult = local.lastResult;
          // v4.5.7: 启用状态属本机偏好,不随导入的配置文件覆盖(此前会被静默重置)
          site.enabled = local.enabled;
          // v4.5.7: ID 按域名归一,避免导入旧配置把已归一的 ID 冲回遗留写法
          const normalizedId = siteIdFromDomain(site.domain, local);
          if (normalizedId !== local.id) idRemap.push([local.id, normalizedId]);
          site.id = normalizedId;
          state.sites[index] = site;
        } else {
          // v4.5.8: 新增站点一律排到末尾,忽略导入文件中的 order
          site.order = nextSiteOrder();
          site.id = siteIdFromDomain(site.domain, null);
          state.sites.push(site);
        }
      });
      idRemap.forEach(([oldId, newId]) => migrateSiteIdReferences(oldId, newId));
      if (idRemap.length) { saveHistory(); saveCurrentRunSession(); }
    }
    if (pending.settings && pending.settings.runPlan) {
      state.settings.runPlan = Object.assign(structuredCloneSafe(DEFAULT_SETTINGS.runPlan), pending.settings.runPlan || {});
      saveSettings();
    }
    saveSites();
    const persisted = verifySitesPersisted(state.sites.length);
    state.pendingImport = null;
    closeModal({ silent: true });
    render();
    showToast((strategy === 'overwrite' ? t('importedOverwriteN', { n: incoming.length }) : t('importedMergeN', { n: incoming.length })) + (persisted ? t('suffixSaved') : t('suffixRefreshLater')));
  }

  function validateCurrentConfig() {
    const payload = buildConfigPayload();
    const report = validateSiteflowConfig(payload);
    showModal(t('validateCurrentConfig'), renderValidationReport(report, { siteCount: state.sites.length }));
  }

  function clearSiteRunState() {
    state.sites.forEach(site => { delete site.lastResult; delete site.lastRunAt; delete site.reward; });
    state.currentRun = null;
    // v4.5.174: 171 把「最近运行时间」挪到了 settings，此处须一并清，
    // 否则清空后首页的日期标签仍在。clearAllData 无需改 —— 它整个重置 settings。
    if (state.settings && typeof state.settings === 'object') {
      delete state.settings.lastRunAt;
      Store.set('settings', state.settings);
    }
    saveSites();
    saveCurrentRunSession();
    render();
    showToast(t('siteRunStateCleared'));
  }

  function clearUiPrefs() {
    state.settings.consoleMode = structuredCloneSafe(DEFAULT_SETTINGS.consoleMode);
    state.settings.logger = structuredCloneSafe(DEFAULT_SETTINGS.logger);
    state.settings.appearance = structuredCloneSafe(DEFAULT_SETTINGS.appearance);
    state.settings.advanced = structuredCloneSafe(DEFAULT_SETTINGS.advanced);
    saveSettings();
    updateConsoleModeClass();
    updateAppearanceClass();
    render();
    showToast(t('uiPrefsReset'));
  }

  function clearAllData() {
    state.sites = [];
    state.settings = structuredCloneSafe(DEFAULT_SETTINGS);
    state.history = [];
    state.logs = [];
    state.pendingImport = null;
    state.configDrafts = [];
    state.activeConfigDraftId = '';
    state.zeroOptionLibrary = { groups: [], types: [], templates: [] };
    state.currentRun = null;
    Store.set('sites', []);
    Store.set('currentRun', null);
    Store.set('settings', state.settings);
    Store.set('history', []);
    Store.set('logs', []);
    Store.set('configDrafts', []);
    Store.set('activeConfigDraftId', '');
    Store.set('zeroOptionLibrary', { groups: [], types: [], templates: [] });
    updateConsoleModeClass();
    updateAppearanceClass();
    render();
    showToast(t('allDataCleared'));
  }

  function downloadText(filename, text, type) {
    const blob = new Blob([text], { type: type || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    // v4.5.286: 延后作废。安卓把下载交给系统下载器异步去取，立刻作废就取不到；
    // 本函数全脚本 10 处导出共用（含数据管理的导出配置、完整备份）。
    setTimeout(() => { try { URL.revokeObjectURL(url); } catch (err) {} }, 60000);
  }

  function ruleTextSummary(rule) {
    if (!rule) return '';
    const parts = [];
    if (Array.isArray(rule.text) && rule.text.length) parts.push(`${t('ruleText')}${t('chipColon')}${rule.text.join(' / ')}`);
    if (Array.isArray(rule.regex) && rule.regex.length) parts.push(`${t('ruleRegex')}${t('chipColon')}${rule.regex.join(' / ')}`);
    if (Array.isArray(rule.path) && rule.path.length) parts.push(`${t('rulePath')}${t('chipColon')}${rule.path.join(' / ')}`);
    return parts.join('；') || t('ruleFallback');
  }

  function renderEffectiveRulesPreview(site) {
    const steps = site && site.flow && Array.isArray(site.flow.steps) ? site.flow.steps : [];
    const matchRows = [];
    const extractRows = [];
    steps.forEach(step => {
      if (!step || step.action === undefined) return;
      if (String(step.action) === 'match') {
        const base = Array.isArray(step.rules) ? step.rules : [];
        if (base.length) {
          matchRows.push(`<div class="sfe-muted" style="margin-top:8px;"><strong>${escapeHtml(step.id || 'match')}</strong> · ${t('erpRawRules', { n: base.length })}</div>`);
          base.slice(0, 8).forEach(rule => matchRows.push(`<div class="sfe-muted">- ${escapeHtml(rule.status ? statusLabel(rule.status) : 'matched')}${t('chipColon')}${escapeHtml(ruleTextSummary(rule))}</div>`));
        }
      }
      if (String(step.action) === 'extract') {
        const base = Array.isArray(step.patterns) ? step.patterns : [];
        if (base.length) extractRows.push(`<div class="sfe-muted" style="margin-top:8px;"><strong>${escapeHtml(step.id || 'extract')}</strong> · ${t('erpRawPatterns', { n: base.length })}</div>`);
        base.slice(0, 8).forEach(pattern => extractRows.push(`<div class="sfe-muted">- ${escapeHtml(pattern)}</div>`));
      }
    });
    return `
      <div class="sfe-card sfe-card-result sfe-detail-card sfe-detail-result">
        <div class="sfe-detail-head"><div class="sfe-detail-title">${t('erpTitle')}</div><span class="sfe-tag">${t('readOnlyTag')}</span></div>
        <details style="margin-top:10px;"><summary class="sfe-muted">${t('erpMatchChain')}</summary>${matchRows.join('') || `<div class="sfe-muted">${t('erpNoMatchRules')}</div>`}</details>
        <details style="margin-top:10px;"><summary class="sfe-muted">${t('erpExtractChain')}</summary>${extractRows.join('') || `<div class="sfe-muted">${t('erpNoExtractRules')}</div>`}</details>
      </div>
    `;
  }

  function siteRawJsonText(site) {
    return JSON.stringify(sanitizeSiteForConfigExport(site || {}, {}), null, 2);
  }

  function collectSiteStepActions(site) {
    const steps = site && site.flow && Array.isArray(site.flow.steps) ? site.flow.steps : [];
    return steps.map(step => String(step && (step.action || step.type || step.id) || '')).filter(Boolean);
  }

  function inferSiteCapabilities(site) {
    const declared = [];
    const add = value => {
      if (!value) return;
      if (Array.isArray(value)) value.forEach(add);
      else declared.push(String(value));
    };
    add(site && site.requiresCapabilities);
    add(site && site.capabilities);
    add(site && site.flow && site.flow.requiresCapabilities);
    add(site && site.flow && site.flow.capabilities);

    const steps = site && site.flow && Array.isArray(site.flow.steps) ? site.flow.steps : [];
    steps.forEach(step => {
      const action = String(step && (step.action || step.type) || '');
      const method = String(step && (step.method || step.requestMethod || step.submitMethod || '') || '').toUpperCase();
      if (action === 'privileged-get') declared.push('privilegedGet');
      if (action === 'privileged-post') declared.push('privilegedPost');
      if (action === 'pageScript' || action === 'page-script' || action === 'liveEval' || action === 'live-eval') declared.push('pageScript');
      if (action === 'trustedScript' || action === 'trusted-script') declared.push('trustedScript');
      if (action === 'navigate' || action === 'pageClick' || action === 'liveSubmit') declared.push('crossPageResume');
      if (action === 'tabAction') declared.push('tabAction');
      if (action === 'open' || action === 'tabRead' || action === 'request' || action === 'submit') {
        if (method === 'POST') declared.push('normalPost');
        else declared.push('normalGet');
      }
      if (action === 'extract' || action === 'match' || action === 'probe') declared.push('extractText');
    });

    if (isSideEffectSite(site) && !declared.length) declared.push('normalGet');
    return Array.from(new Set(declared.filter(Boolean)));
  }

  function siteRiskLevel(site) {
    const explicit = site && (site.riskLevel || site.risk || (site.flow && site.flow.riskLevel));
    // v4.5.33: 只接受 L0–L4。此前任何显式值原样返回，再由 riskLevelKey 模糊映射，
    // 'high' 不匹配任何分支而回落 L0「只读或普通配置」—— 高危配置被显示成最低风险。
    // 非法值一律忽略，改用基于能力的推断；校验器另行报错要求改正。
    const explicitKey = String(explicit || '').trim().toUpperCase();
    if (/^L[0-4]$/.test(explicitKey)) return explicitKey;
    const caps = inferSiteCapabilities(site);
    if (caps.includes('trustedScript')) return 'L4';
    if (caps.includes('pageScript')) return 'L3';
    if (caps.includes('privilegedGet') || caps.includes('privilegedPost')) return 'L2';
    if (isSideEffectSite(site)) return 'L1';
    return 'L0';
  }

  function riskLevelKey(level) {
    const raw = String(level || 'L0').trim();
    const key = raw.toUpperCase();
    if (/^L[0-4]$/.test(key)) return key;
    const lower = raw.toLowerCase();
    if (/critical|danger|trusted|l4/.test(lower)) return 'L4';
    if (/script|page|eval|l3/.test(lower)) return 'L3';
    if (/privileged|gm|admin|medium|l2/.test(lower)) return 'L2';
    if (/side|effect|write|post|execute|exec|l1/.test(lower)) return 'L1';
    return 'L0';
  }

  function riskLevelDescription(level) {
    const key = riskLevelKey(level);
    if (key === 'L4') return t('riskDescL4');
    if (key === 'L3') return t('riskDescL3');
    if (key === 'L2') return t('riskDescL2');
    if (key === 'L1') return t('riskDescL1');
    return t('riskDescL0');
  }

  function riskLevelClass(level) {
    return 'is-' + riskLevelKey(level).toLowerCase();
  }

  function riskLevelTitle(level) {
    const key = riskLevelKey(level);
    if (key === 'L4') return `L4 · ${t('riskL4')}`;
    if (key === 'L3') return `L3 · ${t('riskL3')}`;
    if (key === 'L2') return `L2 · ${t('riskL2')}`;
    if (key === 'L1') return `L1 · ${t('riskL1')}`;
    return `L0 · ${t('riskL0')}`;
  }

  function capabilityPermissionState(cap) {
    const key = String(cap || '');
    const advanced = getAdvancedSettings();
    if (key === 'pageScript') {
      return {
        state: advanced.allowPageScript ? 'on' : 'off',
        label: advanced.allowPageScript ? t('globallyOn') : t('globallyOff'),
        desc: t('pageScriptStillNeedsDecl')
      };
    }
    if (key === 'trustedScript') {
      return {
        state: advanced.allowTrustedScript ? 'on' : 'off',
        label: advanced.allowTrustedScript ? t('globallyOn') : t('globallyOff'),
        desc: t('trustedScriptStillNeedsDecl')
      };
    }
    if (key === 'privilegedGet' || key === 'privilegedPost') {
      return {
        state: 'warn',
        label: t('capPrivileged'),
        desc: t('privilegedDesc')
      };
    }
    if (key === 'normalPost') {
      return { state: 'warn', label: t('mayWrite'), desc: t('mayWriteDesc') };
    }
    if (key === 'normalGet') {
      return { state: 'on', label: t('plainRequest'), desc: t('plainRequestDesc') };
    }
    if (key === 'crossPageResume') {
      return { state: 'warn', label: t('crossPage'), desc: t('crossPageDesc') };
    }
    return { state: 'on', label: t('available'), desc: t('availableDesc') };
  }

  function renderRiskCapabilityChips(caps) {
    const list = Array.from(new Set((Array.isArray(caps) ? caps : []).filter(Boolean)));
    if (!list.length) return `<span class="sfe-tag">${escapeHtml(t('dtNoCapability'))}</span>`;
    return list.map(cap => `<span class="sfe-tag">${escapeHtml(capabilityLabel(cap))}</span>`).join(' ');
  }

  function renderPermissionRows(caps) {
    const list = Array.from(new Set((Array.isArray(caps) ? caps : []).filter(Boolean)));
    if (!list.length) {
      return `<div class="sfe-permission-row"><div class="sfe-permission-main"><div class="sfe-permission-title">${t('permNoHighRisk')}</div><div class="sfe-permission-desc">${t('permNoHighRiskDesc')}</div></div><span class="sfe-permission-state is-on">${t('permLowRisk')}</span></div>`;
    }
    return list.map(cap => {
      const info = capabilityPermissionState(cap);
      return `<div class="sfe-permission-row"><div class="sfe-permission-main"><div class="sfe-permission-title">${escapeHtml(capabilityLabel(cap))}</div><div class="sfe-permission-desc">${escapeHtml(info.desc)}</div></div><span class="sfe-permission-state is-${escapeHtml(info.state)}">${escapeHtml(info.label)}</span></div>`;
    }).join('');
  }

  function renderRiskPermissionCard(site, options = {}) {
    const caps = inferSiteCapabilities(site);
    const risk = siteRiskLevel(site);
    const sideEffect = isSideEffectSite(site);
    const title = options.title || t('riskPermTitle');
    const tag = options.tag || riskLevelTitle(risk);
    const note = options.note || t('riskPermNote');
    const effectLine = sideEffect
      ? `${t('labelSideEffectFlag')}${t('chipColon')}${sideEffectLabel(site)}`
      : `${t('labelSideEffectFlag')}${t('chipColon')}${t('notMarkedSideEffect')}`;
    return `<div class="sfe-card sfe-card-risk sfe-detail-card sfe-detail-risk sfe-risk-card ${escapeHtml(riskLevelClass(risk))}">
      <div class="sfe-detail-head"><div class="sfe-detail-title">${escapeHtml(title)}</div><span class="sfe-tag side-effect">${escapeHtml(tag)}</span></div>
      <div class="sfe-detail-subtitle">${escapeHtml(riskLevelDescription(risk))}</div>
      <div class="sfe-risk-chips">${renderRiskCapabilityChips(caps)}</div>
      <div class="sfe-permission-list">${renderPermissionRows(caps)}</div>
      <div class="sfe-risk-note">${escapeHtml(effectLine)}<br>${escapeHtml(note)}</div>
    </div>`;
  }

  function renderScriptPermissionSummary(scriptRisk) {
    const risk = scriptRisk || {};
    const caps = [];
    if ((risk.pageScriptCount || 0) > 0) caps.push('pageScript');
    if ((risk.trustedScriptCount || 0) > 0) caps.push('trustedScript');
    if (!caps.length) return '';
    return `<div class="sfe-card sfe-card-risk danger sfe-detail-card sfe-detail-risk sfe-risk-card is-l4">
      <div class="sfe-detail-head"><div class="sfe-detail-title">⚠ ${escapeHtml(t('dtScriptGate'))}</div><span class="sfe-tag side-effect">${escapeHtml(t('chipScript'))} ${escapeHtml(String(risk.total || 0))}</span></div>
      <div class="sfe-detail-subtitle">pageScript${t('chipColon')}${escapeHtml(String(risk.pageScriptCount || 0))} · trustedScript${t('chipColon')}${escapeHtml(String(risk.trustedScriptCount || 0))}</div>
      <div class="sfe-permission-list">${renderPermissionRows(caps)}</div>
      
    </div>`;
  }

  function siteVersionLine(site) {
    const parts = [];
    const schema = site && (site.schemaVersion || (site.flow && site.flow.schemaVersion));
    const engineMin = site && (site.engineMinVersion || (site.flow && site.flow.engineMinVersion));
    const configVersion = site && (site.configVersion || site.version || (site.flow && site.flow.configVersion));
    if (schema) parts.push('Schema ' + schema);
    if (configVersion) parts.push(t('svConfigVer', { v: configVersion }));
    if (engineMin) parts.push(t('svEngineMin', { v: engineMin }));
    return parts.join(' · ') || t('svNoVersion');
  }

  function renderSiteConfigNotes(site) {
    const notes = [];
    const add = value => {
      if (!value) return;
      if (Array.isArray(value)) value.forEach(add);
      else notes.push(String(value));
    };
    add(site && site.notes);
    add(site && site.riskNotes);
    add(site && site.knownRisks);
    if (isSideEffectSite(site)) add(sideEffectDescription(site));
    const scripts = scriptRiskSummaryForSites([site]);
    if (scripts.total) add(t('noteScriptSteps', { page: scripts.pageScriptCount, trusted: scripts.trustedScriptCount }));
    return notes.length ? notes.map(item => `<div class="sfe-muted" style="margin-top:6px;">• ${escapeHtml(item)}</div>`).join('') : `<div class="sfe-muted">${t('noteNone')}</div>`;
  }

  function showSiteConfigDetail(id) {
    const site = state.sites.find(s => s.id === id);
    if (!site) return;
    const enabled = site.enabled !== false;
    const r = getAnchoredRunResult(site) || getSiteResult(site);
    const reward = formatReward(r.reward);
    const recentRunText = formatRecentRunLine(r);
    const actions = collectSiteStepActions(site);
    const steps = site && site.flow && Array.isArray(site.flow.steps) ? site.flow.steps : [];
    const actionSummary = actions.length ? Array.from(new Set(actions)).slice(0, 12).join(' · ') : t('scdNoSteps');
    const rawJson = siteRawJsonText(site);
    showModal(t('siteDetail'), `
      <div class="sfe-card sfe-card-summary sfe-detail-card sfe-detail-summary">
        <div class="sfe-detail-head"><div class="sfe-detail-title">${escapeHtml(site.name)}</div><span class="sfe-tag ${enabled ? 'status-done' : 'status-stopped'}">${escapeHtml(enabled ? t('enabledOn') : t('enabledOff'))}</span></div>
        <div class="sfe-detail-subtitle">${escapeHtml(site.domain)} · ${escapeHtml(site.groupName || site.group)}</div>
        <div class="sfe-detail-kv">
          <div class="sfe-detail-kv-item"><div class="sfe-detail-kv-label">${t('scdSiteId')}</div><div class="sfe-detail-kv-value">${escapeHtml(site.id)}</div></div>
          <div class="sfe-detail-kv-item"><div class="sfe-detail-kv-label">Schema</div><div class="sfe-detail-kv-value">${escapeHtml(site.schemaVersion || 'legacy')}</div></div>
        </div>
        <div class="sfe-muted" style="margin-top:8px;">${escapeHtml(siteVersionLine(site))}</div>
      </div>
      ${renderRiskPermissionCard(site, { title: t('capRiskPermission') })}
      <div class="sfe-card sfe-card-summary sfe-detail-card sfe-detail-section">
        <div class="sfe-detail-head"><div class="sfe-detail-title">${t('scdConfigSummary')}</div><span class="sfe-tag">${escapeHtml(String(steps.length))} steps</span></div>
        <div class="sfe-muted" style="margin-top:8px;">${t('scdActions')}${t('chipColon')}${escapeHtml(actionSummary)}</div>
        <div class="sfe-muted" style="margin-top:8px;">${t('scdLastRun')}${t('chipColon')}${escapeHtml(recentRunText)}</div>
      </div>
      <div class="sfe-card sfe-card-risk sfe-detail-card sfe-detail-risk">
        <div class="sfe-detail-head"><div class="sfe-detail-title">${t('scdNotesAndRisk')}</div></div>
        ${renderSiteConfigNotes(site)}
      </div>
      ${renderEffectiveRulesPreview(site)}
      <div class="sfe-card sfe-card-action sfe-detail-card sfe-detail-action">
        <div class="sfe-detail-head"><div class="sfe-detail-title">${t('scdNameAndDomain')}</div><span class="sfe-tag">${escapeHtml(site.domain)}</span></div>
        ${renderInputField({ id: 'sfe-site-name-input', label: t('nameField'), value: site.name, placeholder: t('siteDisplayName') })}
        ${renderInputField({ id: 'sfe-site-domain-input', label: t('domainField'), value: site.domain, placeholder: t('domainPlaceholder') })}
        ${renderDial([
          { dialAction: 'site-domain-update', label: t('update'), extra: ` data-id="${escapeHtml(site.id)}"` },
          { dialAction: 'site-domain-clone', label: t('addNew'), extra: ` data-id="${escapeHtml(site.id)}"` }
        ])}
      </div>
      <div class="sfe-card sfe-card-action sfe-detail-card sfe-detail-action">
        <div class="sfe-detail-head"><div class="sfe-detail-title">${t('scdActionsCard')}</div><span class="sfe-tag">${t('scdThisSite')}</span></div>
        ${renderDial([
          { dialAction: 'site-run-detail', label: t('viewRunDetail'), extra: ` data-id="${escapeHtml(site.id)}" data-preserve-current-view="1"` },
          { dialAction: 'copy-site-config', label: t('copyJson'), extra: ` data-id="${escapeHtml(site.id)}"` },
          { dialAction: 'export-site-config', label: t('exportConfigBtn'), extra: ` data-id="${escapeHtml(site.id)}"` },
          { dialAction: 'delete-site', cls: 'danger', label: t('deleteSite'), extra: ` data-id="${escapeHtml(site.id)}"` }
        ])}
      </div>
      <div class="sfe-card sfe-card-result sfe-detail-card sfe-detail-result">
        <div class="sfe-section-head"><strong>${t('scdConfigJson')}</strong><button class="sfe-icon" data-action="copy-site-config" data-id="${escapeHtml(site.id)}" title="${t('copyJson')}" aria-label="${t('copyJson')}">${sfeIcon('copy')}</button></div>
        <pre class="sfe-pre" style="max-height:260px;">${escapeHtml(rawJson)}</pre>
      </div>
    `);
  }

  function copySiteConfig(id) {
    const site = state.sites.find(s => s.id === id);
    if (!site) return;
    const text = siteRawJsonText(site);
    copyText(text).then(() => showToast(t('siteConfigJsonCopied'))).catch(() => showModal(t('copyFailedSelectManually'), `<pre class="sfe-pre">${escapeHtml(text)}</pre>`));
  }

  function exportSiteConfig(id) {
    const site = state.sites.find(s => s.id === id);
    if (!site) return;
    const payload = {
      type: 'siteflow.configs',
      schemaVersion: SCHEMA_VERSION,
      app: APP.name,
      version: APP.version,
      exportedAt: nowIso(),
      groups: [{ id: site.group, name: site.groupName || site.group }],
      sites: [sanitizeSiteForConfigExport(site, {})]
    };
    const safeId = String(site.id || site.domain || 'site').replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'site';
    downloadText(exportFileName('config', 'json', safeId), JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    showToast(t('siteConfigExported'));
  }

  function showSiteRunDetail(id, options = {}) {
    if (options && options.fromSummary && state.activeRunSummary) {
      const root = document.getElementById('sfe-root');
      if (root) root.classList.add('sfe-open');
    } else if (options && options.preserveCurrentView) {
      const root = document.getElementById('sfe-root');
      if (root) root.classList.add('sfe-open');
    } else {
      ensureHomeRendered();
    }
    const summaryResult = options && options.fromSummary ? getSummaryResultForSite(id) : null;
    const site = state.sites.find(s => s.id === id) || (summaryResult ? {
      id: summaryResult.siteId || id,
      name: summaryResult.siteName || summaryResult.siteId || t('unknownSite'),
      domain: summaryResult.domain || '',
      group: summaryResult.group || '',
      groupName: summaryResult.groupName || summaryResult.group || ''
    } : null);
    if (!site) return;
    const r = summaryResult || getAnchoredRunResult(site) || makeNotRunResult(site);
    // v4.5.74: 详情用的是 summaryResult 还是站点锚定结果，必须传给复制/导出，
    // 否则二者各取各的 —— 从运行摘要点进来时会出现「显示这次运行、复制另一次结果」。
    const copySrc = summaryResult ? ' data-copy-source="summary"' : '';
    const stepsText = buildSiteStepsText(r);
    const detailText = buildSiteRunDetailDisplayText(r);
    const steps = Array.isArray(r.steps) ? r.steps.map(s => `<div class="sfe-muted">${escapeHtml(s.stepId || s.action)} · ${escapeHtml(statusLabel(s.status))} · ${escapeHtml(s.message)}</div>`).join('') : '';
    const reward = formatReward(r.reward);
    const runTimeFull = shouldShowRunTime(r) ? formatRunDateTimeFull(runResultTimeValue(r)) : '';
    const durationText = (r && r.durationMs != null && String(r.status || '') !== 'not_run') ? formatDurationHuman(r.durationMs) : '';
    const sideEffect = isSideEffectSite(site);
    const riskPermissionHtml = renderRiskPermissionCard(site, { title: t('runRiskPermission'), note: t('runRiskCardDesc') });
    showModal(t('siteRunDetail'), `
      <div class="sfe-card sfe-card-summary sfe-detail-card sfe-detail-summary">
        <div class="sfe-detail-head"><div class="sfe-detail-title">${escapeHtml(site.name)}</div><span class="sfe-tag status-${escapeHtml(r.status)}">${escapeHtml(statusLabel(r.status))}</span></div>
        <div class="sfe-muted">${escapeHtml(site.domain)} · ${escapeHtml(site.groupName || site.group)}</div>
        <div class="sfe-muted" style="margin-top:8px;">${t('labelStatus')}${t('chipColon')}${escapeHtml(statusLabel(r.status))}</div>
        ${reward ? `<div class="sfe-muted" style="margin-top:6px;">${t('labelReward')}${t('chipColon')}${escapeHtml(reward)}</div>` : ''}
        ${runTimeFull ? `<div class="sfe-muted" style="margin-top:6px;">${t('labelRunTime')}${t('chipColon')}${escapeHtml(runTimeFull)}</div>` : ''}
        ${durationText ? `<div class="sfe-muted" style="margin-top:6px;">${t('labelDuration')}${t('chipColon')}${escapeHtml(durationText)}</div>` : ''}
        ${sideEffect ? `<div style="margin-top:8px;"><span class="sfe-tag side-effect">⚠ ${escapeHtml(sideEffectLabel(site))}</span></div>` : ''}
      </div>
      ${riskPermissionHtml}
      <div class="sfe-card sfe-card-result sfe-detail-card sfe-detail-result">
        <div class="sfe-section-head">
          <strong>${t('stepsTitle')}</strong>
          <button class="sfe-icon" data-action="copy-run-part" data-id="${escapeHtml(site.id)}" data-copy-part="steps"${copySrc} title="${t('copySteps')}" aria-label="${t('copySteps')}">${sfeIcon('copy')}</button>
        </div>
        <div class="sfe-copy-zone-body" data-select-zone="steps" tabindex="0" aria-label="${t('stepsRegionHint')}">${steps || `<div class="sfe-muted">${t('noStepResults')}</div>`}</div>
      </div>
      <div class="sfe-card sfe-card-result sfe-detail-card sfe-detail-result">
        <div class="sfe-section-head">
          <strong>${t('rcFullDetail')}</strong>
          <button class="sfe-icon" data-action="copy-run-part" data-id="${escapeHtml(site.id)}" data-copy-part="detail"${copySrc} title="${t('copyRawFullDetail')}" aria-label="${t('copyRawFullDetail')}">${sfeIcon('copy')}</button>
        </div>
        <pre class="sfe-pre sfe-copy-zone-body" data-select-zone="detail" tabindex="0" aria-label="${t('fullDetailRegionHint')}">${escapeHtml(detailText)}</pre>
      </div>
    `, {
      headerActionsHtml: `
        <button class="sfe-icon" data-action="run-site-now" data-id="${escapeHtml(site.id)}" title="${t('runThisSiteNow')}" aria-label="${t('runThisSiteNow')}">${sfeIcon('run')}</button>
        <div class="sfe-run-menu-wrap">
          <button class="sfe-icon" data-action="toggle-run-menu" title="${t('moreActions')}" aria-label="${t('moreActions')}" aria-haspopup="true" aria-expanded="false">${sfeIcon('more')}</button>
          <div class="sfe-run-menu" role="menu" data-sfe-floating="menu">
            <button class="sfe-run-menu-item" data-action="site-config-detail" data-id="${escapeHtml(site.id)}" role="menuitem">${t('openSiteDetail')}</button>
            <button class="sfe-run-menu-item" data-action="copy-run-part" data-id="${escapeHtml(site.id)}" data-copy-part="summary"${copySrc} role="menuitem">${t('copySummary')}</button>
            <button class="sfe-run-menu-item" data-action="copy-run-part" data-id="${escapeHtml(site.id)}" data-copy-part="detail"${copySrc} role="menuitem">${t('copyFullDetail')}</button>
            <button class="sfe-run-menu-item" data-action="export-run-detail" data-id="${escapeHtml(site.id)}"${copySrc} role="menuitem">${t('exportTxt')}</button>
          </div>
        </div>
      `,
      preserveExistingModal: !!options.fromSummary,
      modalMeta: options.fromSummary ? { backToSummary: true, summaryLazy: !!((options && Object.prototype.hasOwnProperty.call(options, 'summaryLazy')) ? options.summaryLazy : state.activeRunSummaryLazy) } : (options.preserveCurrentView ? { preserveCurrentView: true, originView: state.currentView } : null)
    });
  }

  // v4.5.280: 面板内「…」菜单的轻触关闭（light dismiss）。
  // 此前「点外面关菜单」只有 document pointerdown 那一处，而它遇到面板内的点击就 return ——
  // 面板里点别处会直接点穿：站点卡片自带 data-action，菜单开着时点卡片空白处就打开了详情。
  // 做法照选择层的防点穿（suppressChoiceSheetClickThrough，620ms）：pointerdown 捕获阶段
  // 关菜单并吞掉这一下，同一次触碰随后的 pointerup/touchend/mouse*/click 也吞掉。
  function dismissRunMenuOnInsideTap(event) {
    const target = event && event.target;
    const rootEl = document.getElementById('sfe-root');
    if (!target || !target.closest || !rootEl || !rootEl.contains(target)) return false;
    const openWraps = Array.from(rootEl.querySelectorAll('.sfe-run-menu-wrap.is-open'));
    const portals = Array.from(rootEl.querySelectorAll('.sfe-run-menu-portal'));
    if (!openWraps.length && !portals.length) return false;
    if (openWraps.some(w => w.contains(target)) || portals.some(p => p.contains(target))) return false;
    const trigger = target.closest('[data-action="toggle-run-menu"]');
    if (trigger && trigger.getAttribute('aria-expanded') === 'true') return false;
    closeRunMenus();
    state.runMenuDismissSwallowUntil = Date.now() + 620;
    consumeChoicePortalEvent(event, { preventDefault: true });
    return true;
  }

  function handleRunMenuDismissSwallow(event) {
    // v4.5.286: 只吞真实输入。导出靠 a.click() 触发下载，那一下是脚本派发的（isTrusted=false）；
    // 284 起菜单项执行前就开窗口，这一下被当成幽灵点击 preventDefault，下载被取消。
    if (event && event.isTrusted === false) return;
    const until = Number(state.runMenuDismissSwallowUntil || 0);
    if (!until) return;
    if (Date.now() > until) { state.runMenuDismissSwallowUntil = 0; return; }
    consumeChoicePortalEvent(event, { preventDefault: true });
    if (event && event.type === 'click') state.runMenuDismissSwallowUntil = 0;
  }

  function closeRunMenus(scope) {
    document.querySelectorAll('#sfe-root .sfe-run-menu-portal').forEach(menu => menu.remove());
    // v4.4.8.9.41: a run-menu toggle can leave the parent site card in a
    // pressed/active visual state on mobile. Clear transient press classes when
    // the menu closes so light-solid cards return to their normal light surface.
    document.querySelectorAll('#sfe-root .sfe-press-clean,#sfe-root .sfe-press-active').forEach(el => {
      el.classList.remove('sfe-press-clean');
      el.classList.remove('sfe-press-active');
      if (typeof el.blur === 'function') {
        try { el.blur(); } catch (err) {}
      }
    });
    const root = scope || document;
    root.querySelectorAll('.sfe-run-menu-wrap.is-open').forEach(wrap => {
      wrap.classList.remove('is-open');
      const btn = wrap.querySelector('[data-action="toggle-run-menu"]');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
    if (scope && scope !== document) {
      document.querySelectorAll('.sfe-run-menu-wrap.is-open').forEach(wrap => {
        if (!scope.contains(wrap)) {
          wrap.classList.remove('is-open');
          const btn = wrap.querySelector('[data-action="toggle-run-menu"]');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    }
    // v4.5.285: 菜单里原地切换过开关 —— 菜单关掉时整页刷新一次，让按启用状态筛选、计数等跟上。
    // 先清标记再 render；render 不调 closeRunMenus，不会绕成循环。
    if (state.siteListDirtyAfterMenu) {
      state.siteListDirtyAfterMenu = false;
      render();
    }
  }

  // v4.5.285: 菜单里的开关原地切换 —— 翻状态、存盘、同步菜单与卡片，菜单不关，可反复点。
  // 原先走 closeRunMenus() + toggleSite()，后者整页重画，菜单随之消失。
  // 卡片里那份原位菜单也同步（下次打开菜单从它复制）；其余依赖启用状态的地方在菜单关掉时整页刷新。
  function toggleSiteInPlace(id, portal) {
    const site = (state.sites || []).find(s => s.id === id);
    if (!site) return;
    site.enabled = !site.enabled;
    saveSites();
    const on = site.enabled !== false;
    const syncRows = scope => {
      if (!scope) return;
      scope.querySelectorAll('.sfe-menu-switch-row[data-action="toggle-site"]').forEach(row => {
        if (row.dataset.id !== String(id)) return;
        row.setAttribute('aria-checked', on ? 'true' : 'false');
        const sw = row.querySelector('.sfe-switch');
        if (sw) sw.classList.toggle('is-on', on);
      });
    };
    syncRows(portal);
    const root = document.getElementById('sfe-root');
    if (root) {
      root.querySelectorAll('.sfe-manage-site').forEach(card => {
        if (card.dataset.siteId !== String(id)) return;
        card.classList.toggle('is-disabled', !on);
        syncRows(card);
      });
    }
    state.siteListDirtyAfterMenu = true;
  }

  function openRunMenuPortal(wrap, trigger) {
    const root = document.getElementById('sfe-root');
    const source = wrap && wrap.querySelector('.sfe-run-menu:not(.sfe-run-menu-portal)');
    if (!root || !source || !trigger) return;
    const portal = document.createElement('div');
    portal.className = 'sfe-run-menu sfe-run-menu-portal';
    portal.setAttribute('role', 'menu');
    portal.setAttribute('data-sfe-floating', 'menu');
    portal.setAttribute('data-sfe-portal', 'run-menu');
    // v4.4.8.11.0 UI Kernel Foundation: run-menu portals use the shared Portal Adapter.
    // Base geometry, z-index, event behavior and copied menu actions remain unchanged.
    copyPortalTokens(portal, root, { floating: 'menu', portal: 'run-menu' });
    portal.innerHTML = source.innerHTML;
    // v4.2.6.22: run-detail menu is rendered as an opaque portal. Do not rely on
    // event bubbling or mutating Event.target: both are fragile on mobile WebViews.
    // Handle the copied menu items directly on pointerup and click, with a small
    // duplicate guard so a tap fires only once.
    let portalActionHandledAt = 0;
    const handlePortalMenuAction = event => {
      const actionTarget = event.target && event.target.closest && event.target.closest('.sfe-run-menu-item[data-action], [data-sfe-portal="run-menu"] [data-action]');
      if (!actionTarget) {
        event.stopPropagation();
        return false;
      }
      event.preventDefault();
      event.stopPropagation();
      const now = Date.now();
      // v4.5.285: 只忽略紧跟在 pointerup 之后、同一次触碰补发的 click；两次独立的触碰都执行（开关可连点）
      if (event.type === 'click' && now - portalActionHandledAt < 420) return true;
      if (event.type === 'pointerup') portalActionHandledAt = now;
      // v4.5.284: 在 pointerup 上执行的动作会把菜单删掉（「启用状态」还会重绘列表），浏览器随后补发的
      // click 落在菜单下面的卡片上 → 点穿打开详情。借 280 的吞点击窗口吞掉随后的 touchend / click。
      // 只在 pointerup 时开：click 本是最后一个事件，在它上面开窗口会误吞下一次点击。
      // v4.5.285: 开关原地切换、菜单不消失，没有点穿可言；开窗口反而会吞掉下一次点击
      if (event.type === 'pointerup' && actionTarget.dataset.action !== 'toggle-site') state.runMenuDismissSwallowUntil = Date.now() + 620;
      const action = actionTarget.dataset.action;
      const siteId = actionTarget.dataset.id;
      if (action === 'copy-run-part') {
        const part = actionTarget.dataset.copyPart || 'summary';
        closeRunMenus();
        copyRunPart(siteId, part, actionTarget.dataset.copySource);
        return true;
      }
      if (action === 'export-run-detail') {
        closeRunMenus();
        exportRunDetail(siteId, actionTarget.dataset.copySource);
        return true;
      }
      if (action === 'site-config-detail') {
        closeRunMenus();
        showSiteConfigDetail(siteId);
        return true;
      }
      if (action === 'site-run-detail' || action === 'site-detail') {
        closeRunMenus();
        showSiteRunDetail(siteId, { preserveCurrentView: state.currentView !== 'home' });
        return true;
      }
    if (action === 'copy-site-config') {
        closeRunMenus();
        copySiteConfig(siteId);
        return true;
      }
      if (action === 'export-site-config') {
        closeRunMenus();
        exportSiteConfig(siteId);
        return true;
      }
      if (action === 'toggle-site') {   // v4.5.285: 原地切换，菜单不关，可反复点
        toggleSiteInPlace(siteId, portal);
        return true;
      }
      if (action === 'delete-site') {
        closeRunMenus();
        confirmDeleteSite(siteId);
        return true;
      }
      closeRunMenus();
      return true;
    };
    portal.addEventListener('pointerup', handlePortalMenuAction, { passive: false });
    portal.addEventListener('click', handlePortalMenuAction, { passive: false });
    root.appendChild(portal);

    const triggerRect = trigger.getBoundingClientRect();
    const menuRect = portal.getBoundingClientRect();
    const gap = 16;
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
    const width = Math.min(Math.max(menuRect.width || 180, 180), Math.max(180, vw - gap * 2));
    const height = Math.min(menuRect.height || 132, Math.max(96, vh - gap * 2));
    let left = triggerRect.right - width;
    left = Math.max(gap, Math.min(left, vw - width - gap));
    let top = triggerRect.bottom + gap;
    if (top + height > vh - gap) top = Math.max(gap, triggerRect.top - height - gap);

    Object.assign(portal.style, {
      left: Math.round(left) + 'px',
      top: Math.round(top) + 'px',
      width: Math.round(width) + 'px',
      maxWidth: 'calc(100vw - 32px)',
      maxHeight: Math.round(Math.max(96, vh - top - gap)) + 'px',
      boxSizing: 'border-box'
    });
  }

  function getRunPartCopyLabel(part) {
    if (part === 'summary') return t('rpSummaryTag');
    if (part === 'steps') return t('stepsTitle');
    if (part === 'detail') return t('rcFullDetail');
    if (part === 'patch') return t('rcPatchTrace');
    return t('rcRunReport');
  }

  function buildSiteSummaryText(site, r) {
    const lines = [
      `${t('labelSites')}${t('chipColon')}${site.name || ''}`,
      `${t('labelDomain')}${t('chipColon')}${site.domain || ''}`,
      `${t('labelGroup')}${t('chipColon')}${site.groupName || site.group || ''}`,
      `${t('labelStatus')}${t('chipColon')}${statusLabel(r.status)}`
    ];
    const reward = formatReward(r.reward);
    if (reward) lines.push(`${t('labelReward')}${t('chipColon')}${reward}`);
    if (shouldShowRunTime(r)) {
      const runTime = formatRunDateTimeFull(runResultTimeValue(r));
      if (runTime) lines.push(`${t('labelRunTime')}${t('chipColon')}${runTime}`);
    }
    const durationText = (r && r.durationMs != null && String(r.status || '') !== 'not_run') ? formatDurationHuman(r.durationMs) : '';
    if (durationText) lines.push(`${t('labelDuration')}${t('chipColon')}${durationText}`);
    if (isSideEffectSite(site)) lines.push(`${t('labelType')}${t('chipColon')}${sideEffectLabel(site)}`);
    if (r.message) lines.push(`${t('labelMessage')}${t('chipColon')}${r.message}`);
    return lines.join('\n');
  }

  function buildSiteStepsText(r) {
    if (!Array.isArray(r.steps) || !r.steps.length) return t('noStepResults');
    return r.steps.map(s => `${s.stepId || s.action || ''} · ${statusLabel(s.status)} · ${s.message || ''}`).join('\n');
  }

  function buildSiteRawDetailText(r) {
    return r.raw || r.message || t('noDetail');
  }

  function compactRunDetailDisplayText(text) {
    const raw = String(text || '');
    if (!raw.trim()) return raw || t('noDetail');
    const lines = raw.replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    lines.forEach(line => {
      const compact = String(line || '')
        .replace(/[\t\f\v]+/g, ' ')
        .replace(/[ \u00a0]+/g, ' ')
        .trim();
      if (!compact) return;
      out.push(compact);
    });
    return out.join('\n').trim() || t('noDetail');
  }

  function buildVisibleRawDisplayText(text) {
    return compactRunDetailDisplayText(text);
  }

  function buildSiteRunDetailDisplayText(r) {
    return buildVisibleRawDisplayText(buildSiteRawDetailText(r));
  }

  function buildSiteRunReportText(site, r) {
    return [
      t('reportTitle'),
      '==============================',
      buildSiteSummaryText(site, r),
      '',
      t('stepsTitle'),
      '----',
      buildSiteStepsText(r),
      '',
      t('rcFullDetail'),
      '--------',
      buildSiteRawDetailText(r)
    ].join('\n');
  }

  // v4.5.74: source==='summary' 时取运行摘要里的该站结果，与详情视图同源。
  function resolveRunResultForCopy(site, source) {
    if (String(source || '') === 'summary') {
      const fromSummary = getSummaryResultForSite(site && site.id);
      if (fromSummary) return fromSummary;
    }
    return getAnchoredRunResult(site) || makeNotRunResult(site);
  }

  function getRunCopyText(siteId, part, source) {
    const site = state.sites.find(s => s.id === siteId);
    if (!site) return '';
    const r = resolveRunResultForCopy(site, source);
    if (part === 'summary') return buildSiteSummaryText(site, r);
    if (part === 'steps') return buildSiteStepsText(r);
    if (part === 'detail') return buildSiteRawDetailText(r);
    return buildSiteRunReportText(site, r);
  }

  function copyRunPart(siteId, part, source) {
    const text = getRunCopyText(siteId, part, source);
    if (!text) { showToast(t('nothingToCopy')); return; }
    copyText(text).then(() => showToast(t('copiedPart', { part: getRunPartCopyLabel(part) }))).catch(() => showToast(t('copyFailedLongPress')));
  }

  function exportRunDetail(siteId, source) {
    const site = state.sites.find(s => s.id === siteId);
    if (!site) return;
    const r = resolveRunResultForCopy(site, source);
    const safeId = String(site.id || site.domain || 'site').replace(/[^a-z0-9_-]+/gi, '-').replace(/^-+|-+$/g, '') || 'site';
    downloadText(exportFileName('run', 'txt', safeId), buildSiteRunReportText(site, r), 'text/plain;charset=utf-8');
    showToast(t('txtExported'));
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        const ok = document.execCommand('copy');
        ta.remove();
        ok ? resolve() : reject(new Error('copy failed'));
      } catch (err) {
        ta.remove();
        reject(err);
      }
    });
  }

  function showToast(message) {
    const root = document.getElementById('sfe-root') || document.body;
    const old = document.getElementById('sfe-toast');
    if (old) old.remove();
    const toast = document.createElement('div');
    toast.id = 'sfe-toast';
    toast.textContent = message;
    root.appendChild(toast);
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 1600);
  }

  function showRunSummary(summary, options = {}) {
    const lazyHome = !!(options && options.lazyHome);
    const preserveCurrentView = !!(options && options.preserveCurrentView);
    if (lazyHome || preserveCurrentView) {
      const root = document.getElementById('sfe-root');
      if (root) root.classList.add('sfe-open');
    } else {
      ensureHomeRendered();
    }
    state.activeRunSummary = summary;
    state.activeRunSummaryLazy = lazyHome;
    const rows = sortRunResultsBySiteOrder(Array.isArray(summary && summary.results) ? summary.results : []).map(r => {
      const reward = formatReward(r.reward);
      return `<div class="sfe-site sfe-result-card" data-action="site-run-detail" data-from-summary="1" data-id="${escapeHtml(r.siteId)}" title="${escapeHtml(t('viewSiteRunDetail'))}"><div class="sfe-row"><strong>${escapeHtml(r.siteName)}</strong><span class="sfe-tag status-${escapeHtml(r.status)}">${escapeHtml(statusLabel(r.status))}</span></div><div class="sfe-muted">${escapeHtml(r.domain)} ${reward ? '· ' + escapeHtml(reward) : ''}</div><div class="sfe-muted">${escapeHtml(r.message)}</div></div>`;
    }).join('');
    showModal(t('runResult'), `
      <div class="sfe-card"><div class="sfe-muted">${t('labelDuration')}${t('chipColon')}${formatDurationHuman(summary.durationMs)} · ${Object.entries(summary.counts || {}).map(([k,v]) => `${statusLabel(k)}${t('chipColon')}${v}`).join(' · ')}</div></div>
      ${rows}
    `, {
      modalMeta: { isRunSummary: true, lazyHomeOnClose: lazyHome, preserveCurrentView }
    });
  }

  function showModal(title, bodyHtml, options = {}) {
    closeTransientOverlays({ clearPress: true });
    options = options || {};
    const explicitMeta = Object.prototype.hasOwnProperty.call(options, 'modalMeta');
    const preserveExistingModal = !!(options.preserveExistingModal && state.modal);
    const shouldPreserveCurrentView = !explicitMeta && state.currentView && state.currentView !== 'home';
    const inferredModalMeta = shouldPreserveCurrentView ? {
      preserveCurrentView: true,
      originView: state.currentView
    } : null;
    if (preserveExistingModal) {
      state.modalStack.push({ modal: state.modal, meta: state.modalMeta });
    } else {
      closeModal({ silent: true });
    }
    const root = document.getElementById('sfe-root');
    if (!root) return;
    root.classList.add('sfe-open');
    const modal = document.createElement('div');
    modal.className = 'sfe-modal';
    // v4.5.16: 弹窗内容不经 render(),需自行触发按钮跑马灯测量
    requestAnimationFrame(() => requestAnimationFrame(() => { try { setupButtonMarquee(); } catch (e) {} }));
    modal.innerHTML = `
      <div class="sfe-modal-card">
        <div class="sfe-modal-head">
          <span>${escapeHtml(title)}</span>
          <div class="sfe-modal-head-actions">${options.headerActionsHtml || ''}<button class="sfe-icon" data-modal-close="1" title="${escapeHtml(t('close'))}" aria-label="${escapeHtml(t('close'))}">${sfeIcon('close')}</button></div>
        </div>
        <div class="sfe-modal-body">${bodyHtml}</div>
      </div>
    `;
    let backdropPress = null;
    let allowBackdropClick = false;
    const resetBackdropPress = () => {
      backdropPress = null;
      allowBackdropClick = false;
    };
    modal.addEventListener('pointerdown', event => {
      if (event.target !== modal) {
        resetBackdropPress();
        return;
      }
      backdropPress = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        moved: false
      };
      allowBackdropClick = false;
    });
    modal.addEventListener('pointermove', event => {
      if (!backdropPress || event.pointerId !== backdropPress.pointerId) return;
      if (Math.hypot(event.clientX - backdropPress.x, event.clientY - backdropPress.y) > 8) {
        backdropPress.moved = true;
      }
    });
    modal.addEventListener('pointerup', event => {
      if (!backdropPress || event.pointerId !== backdropPress.pointerId) {
        allowBackdropClick = false;
        return;
      }
      allowBackdropClick = event.target === modal && !backdropPress.moved && Math.hypot(event.clientX - backdropPress.x, event.clientY - backdropPress.y) <= 8;
      backdropPress = null;
    });
    modal.addEventListener('pointercancel', resetBackdropPress);
    modal.addEventListener('click', event => {
      if (!event.target.closest('.sfe-run-menu-wrap')) closeRunMenus(modal);
      if (event.target.closest('[data-modal-close]')) {
        resetBackdropPress();
        closeModal();
        return;
      }
      if (event.target === modal) {
        // v4.5.166: 模态一律不再点空白关闭（使用者裁定）。
        // 关闭仍走右上角 × 与拨盘里的「取消」项；点空白会经闸门触发 dialResetAll，
        // 即「重置拨盘」，正是所需效果。
        resetBackdropPress();
      }
    });
    attachScopedSelection(modal);
    root.appendChild(modal);
    state.modal = modal;
    state.modalMeta = explicitMeta ? options.modalMeta : inferredModalMeta;
  }

  function attachScopedSelection(container) {
    let timer = null;
    let startX = 0;
    let startY = 0;
    const clear = () => {
      if (timer) clearTimeout(timer);
      timer = null;
    };
    container.addEventListener('touchstart', event => {
      const zone = event.target.closest('[data-select-zone]');
      if (!zone) return;
      const touch = event.touches && event.touches[0];
      if (!touch) return;
      startX = touch.clientX;
      startY = touch.clientY;
      clear();
      timer = setTimeout(() => {
        selectZoneText(zone);
        showToast(t('regionSelected'));
      }, 520);
    }, { passive: true });
    container.addEventListener('touchmove', event => {
      if (!timer) return;
      const touch = event.touches && event.touches[0];
      if (!touch) return;
      if (Math.hypot(touch.clientX - startX, touch.clientY - startY) > 8) clear();
    }, { passive: true });
    container.addEventListener('touchend', clear, { passive: true });
    container.addEventListener('touchcancel', clear, { passive: true });
  }

  function selectZoneText(el) {
    const selection = window.getSelection && window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    selection.removeAllRanges();
    range.selectNodeContents(el);
    selection.addRange(range);
  }

  function closeModal(options = {}) {
    closeTransientOverlays({ clearPress: true });
    const meta = state.modalMeta;
    const modal = state.modal;
    state.modal = null;
    state.modalMeta = null;
    if (options && options.silent) {
      if (modal) modal.remove();
      if (Array.isArray(state.modalStack) && state.modalStack.length) {
        state.modalStack.forEach(item => {
          if (item && item.modal && item.modal.parentNode) item.modal.remove();
        });
        state.modalStack = [];
      }
      return;
    }
    if (Array.isArray(state.modalStack) && state.modalStack.length) {
      if (modal) modal.remove();
      const previous = state.modalStack.pop();
      state.modal = previous && previous.modal ? previous.modal : null;
      state.modalMeta = previous && previous.meta ? previous.meta : null;
      return;
    }
    if (meta && meta.backToSummary && state.activeRunSummary) {
      if (modal) modal.remove();
      setTimeout(() => { showRunSummary(state.activeRunSummary, { lazyHome: !!meta.summaryLazy, preserveCurrentView: !!meta.preserveCurrentView }); }, 0);
      return;
    }
    if (meta && meta.isRunSummary && meta.preserveCurrentView) {
      if (modal) modal.remove();
      state.activeRunSummary = null;
      state.activeRunSummaryLazy = false;
      return;
    }
    if (meta && meta.preserveCurrentView) {
      if (modal) modal.remove();
      return;
    }
    if (meta && meta.isRunSummary && meta.lazyHomeOnClose) {
      ensureHomeRendered();
      if (modal) modal.remove();
      state.activeRunSummary = null;
      state.activeRunSummaryLazy = false;
      return;
    }
    if (modal) modal.remove();
    ensureHomeRendered();
    if (meta && meta.isRunSummary) {
      state.activeRunSummary = null;
      state.activeRunSummaryLazy = false;
    }
  }
  // v4.5.287: Iris 里它自己的页面：标上 sfe-iris，给出状态栏 / 手势条高度。
  function setupIrisHome() {
    const top = Math.max(0, Number(GM_info.iris.top) || 0);
    const bottom = Math.max(0, Number(GM_info.iris.bottom) || 0);
    const html = document.documentElement;
    html.classList.add('sfe-iris');
    html.style.setProperty('--sfe-iris-top', top + 'px');
    html.style.setProperty('--sfe-iris-bottom', bottom + 'px');
    const css = document.createElement('style');
    css.id = 'sfe-iris-style';
    css.textContent = [
      'html.sfe-iris #sfe-root .sfe-header{top:var(--sfe-iris-top) !important;}',
      'html.sfe-iris #sfe-root .sfe-body{padding-top:calc(var(--sfe-header-m) * 2 + var(--sfe-header-h) + var(--sfe-iris-top)) !important;' +
        'padding-bottom:calc(12px + var(--sfe-iris-bottom)) !important;}',
      // v4.5.292/293: 滚到顶栏（连同上面的状态栏）底下的内容不再被硬切成半截：从屏幕上沿到顶栏下方 16px
      // 一条渐隐带，铺页面底色并模糊，贴顶最浓，往下渐变到全透明。放在面板上、顶栏之下（z 4 < 顶栏 5），
      // 只模糊滚过去的内容，不碰顶栏本身（4.5.292 挂在顶栏里，把顶栏也一起糊了）。
      'html.sfe-iris #sfe-root .sfe-panel::after{content:"";position:absolute;z-index:4;pointer-events:none;left:0;right:0;top:0;' +
        'height:calc(var(--sfe-iris-top) + var(--sfe-header-m) + var(--sfe-header-h) + 16px);' +
        'background:linear-gradient(to bottom,color-mix(in srgb,var(--sfe-ds-bg,hsl(222 48% 8%)) 92%,transparent),' +
        'color-mix(in srgb,var(--sfe-ds-bg,hsl(222 48% 8%)) 70%,transparent) 65%,transparent);' +
        'backdrop-filter:blur(12px);mask-image:linear-gradient(to bottom,#000 60%,transparent);}',
      // v4.5.294/295: 弹层避开状态栏（状态栏盖在页面上，会把弹层头部压住）。Iris 里页面铺到状态栏底下，
      // env(safe-area-inset-top) 是 0，原来只靠它的地方（居中弹窗、底部选择面板、弹出小菜单）改取它和 Iris 给的
      // 状态栏高度中大的那个。手势条压在上面不挡内容，底部不用避让（4.5.294 避了，4.5.295 收回）。
      'html.sfe-iris .sfe-modal{padding-top:calc(8px + max(env(safe-area-inset-top,0px),var(--sfe-iris-top))) !important;}',
      'html.sfe-iris .sfe-modal-card{max-height:calc(100dvh - 16px - max(env(safe-area-inset-top,0px),var(--sfe-iris-top)) - env(safe-area-inset-bottom,0px)) !important;}',
      'html.sfe-iris .sfe-choice-sheet-layer{padding-top:calc(12px + max(env(safe-area-inset-top,0px),var(--sfe-iris-top))) !important;}',
      'html.sfe-iris .sfe-choice-sheet-layer.is-popover .sfe-choice-sheet{top:max(var(--sfe-choice-top,12px),calc(8px + max(env(safe-area-inset-top,0px),var(--sfe-iris-top)))) !important;' +
        'max-height:min(var(--sfe-choice-max-height,360px),calc(100dvh - 16px - max(env(safe-area-inset-top,0px),var(--sfe-iris-top)))) !important;}'
    ].join('');
    (document.head || html).appendChild(css);
  }

  // v4.5.299/300: 入口只在脚本菜单，同 Consora。在 Iris 里一条都不注册：它有自己的应用页。
  // 别处：不是控制台页时「设为 SiteFlow 控制台」（换一页也是它）；设了控制台、又不在它上面时
  // 「打开 SiteFlow 控制台」。控制台页上一条都没有：面板一加载就开，✕ 收起后刷新即回。
  function inIris() {
    try { return typeof GM_info === 'object' && GM_info && GM_info.scriptHandler === 'Iris'; } catch (err) { return false; }
  }

  function registerMenus() {
    if (typeof GM_registerMenuCommand !== 'function' || inIris()) return;
    if (isConsolePage()) return;
    GM_registerMenuCommand(t('menuSetConsole'), () => { setCurrentPageAsConsole(); togglePanel(true); });
    const cfg = getConsoleModeSettings();
    if (cfg.url) GM_registerMenuCommand(t('menuOpenConsole'), () => {
      const url = normalizeConsoleUrl(cfg.url);
      try { GM_openInTab(url, { active: true, insert: true }); } catch (err) { location.href = url; }
    });
  }

  function init() {
    installPageLifecycleListeners();   // 须在 createUi 之前 —— 后者可能提前返回
    createStyles();
    createUi();

    try {
      loadState();
    } catch (err) {
      console.error('[SiteFlow Engine] loadState failed', err);
      state.sites = [];
      state.settings = normalizeSettings(DEFAULT_SETTINGS);
      state.history = [];
      state.logs = [];
    }

    if (irisHome()) setupIrisHome();
    registerMenus();
    updateConsoleModeClass();
    updateAppearanceClass();
    try {
      const mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)');
      if (mq && !mq.datasetSfeBound) {
        const onThemeChange = () => updateAppearanceClass();
        if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onThemeChange);
        else if (typeof mq.addListener === 'function') mq.addListener(onThemeChange);
        mq.datasetSfeBound = '1';
      }
    } catch (err) {}
    addLog(`${APP.name} v${APP.version} loaded`, null, { level: 'success', status: 'done', phase: 'system' });
    const storageDiag = state.storageDiagnostics && state.storageDiagnostics.sites;
    if (storageDiag && storageDiag.source && storageDiag.source !== 'fallback') {
      addLog(t('logStorageRecon', { prefix: t('logStorageReconPrefix'), source: storageDiag.source, gmCount: storageDiag.gmCount || 0, gmHash: storageDiag.gmHash || '-', localCount: storageDiag.localCount || 0, localHash: storageDiag.localHash || '-', same: storageDiag.contentSame ? t('storageSame') : t('storageDiffer') }), storageDiag, { level: storageDiag.contentSame ? 'info' : 'warning', status: storageDiag.contentSame ? 'done' : 'matched', phase: 'storage' });
    }
    if (state.currentRun && state.currentRun.id) {
      const restoredCount = state.currentRun.results ? Object.keys(state.currentRun.results).length : 0;
      addLog(t('logRunStateRestored', { id: state.currentRun.id, n: restoredCount }), state.currentRun, { level: 'info', status: 'done', phase: 'run-state' });
    }
    if (irisHome()) togglePanel(true);
    if (maybeServeTabAction()) return; // v4.5.301: 真实标签等待人工验证后执行受控页面动作并回传
    if (maybeServeTabRead()) return;   // v4.5.277: 读页标签只读页、回传、关闭，不续跑
    if (!maybeResumeOriginReturn()) {
      maybeResumePendingLiveRun();
      if (isConsolePage()) setTimeout(() => togglePanel(true), 250);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

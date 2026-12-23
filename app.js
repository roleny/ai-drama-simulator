/* ============================================================
   AI 辅助短剧创作与商用 · 合规决策模拟器
   数据 + 逻辑合并文件（扁平结构版）
   路径：/app.js
   ============================================================ */

/* ==================== 一、数据部分 ==================== */

/* ---------- 1. 五个流程环节 ---------- */
const GUANKA = [
  {
    id: 1,
    name: '数据与素材输入',
    acts: '抓取影视剧、小说、明星照片/声音训练模型或做参考图',
    issues: '著作权（复制、改编）、训练数据合法性、个人信息与声音权益',
    rules: [
      '《著作权法》§24',
      '《生成式人工智能服务管理暂行办法》§7',
      '《最高人民法院关于依法审理涉人工智能纠纷案件的意见》§6、§12',
      '《网络视听领域版权保护行业自律公约》第 5 条'
    ]
  },
  {
    id: 2,
    name: '剧本与内容生成',
    acts: 'AI 写剧本、生成分镜/画面/配音、换脸、数字人',
    issues: 'AIGC 是否构成作品、权属归谁；真人肖像/声音可识别性',
    rules: [
      '《著作权法》§3、§11、§17',
      '《民法典》§1018、§1023',
      '《最高人民法院涉人工智能纠纷意见》§4',
      '工具平台用户协议（如即梦 AI 协议 9.2）'
    ]
  },
  {
    id: 3,
    name: '标识与披露',
    acts: '发布前添加 AI 标识、隐式元数据、内容标签',
    issues: '显式标识位置与尺寸、隐式标识写入、平台必选标签',
    rules: [
      '《人工智能生成合成内容标识办法》§4、§5',
      '《互联网信息服务深度合成管理规定》§16、§17',
      '《微短剧发展管理办法》§34',
      '各平台创作者规范'
    ]
  },
  {
    id: 4,
    name: '平台发布与审核',
    acts: '上传至抖音/快手/红果/B站/小红书/视频号',
    issues: '平台准入、内容审核、限流与下架、账号处罚',
    rules: [
      '《网络音视频信息服务管理规定》',
      '《微短剧发展管理办法》§17、§25',
      '平台社区规范与创作者协议',
      '中央网信办 6 类必选标签要求'
    ]
  },
  {
    id: 5,
    name: '商用与分发变现',
    acts: '付费观看、广告变现、IP 授权、二次改编',
    issues: '授权链条完整性、收益分配、侵权追责、合同风险',
    rules: [
      '《著作权法》§10、§24、§53',
      '《民法典》合同编相关条款',
      '《信息网络传播权保护条例》',
      '平台分账与结算规则'
    ]
  }
];

/* ---------- 2. 规范体系 ---------- */
const GUIFAN = [
  {
    group: '法律',
    items: [
      { name: '《中华人民共和国民法典》（人格权编 §1018、§1019、§1023）', url: 'npc.gov.cn' },
      { name: '《中华人民共和国著作权法》（2020 修正）', url: 'npc.gov.cn' },
      { name: '《中华人民共和国个人信息保护法》', url: 'npc.gov.cn' },
      { name: '《中华人民共和国刑法》', url: 'npc.gov.cn' },
      { name: '《中华人民共和国网络安全法》修改决定（2025-10-28 通过，2026-01-01 施行）', url: 'npc.gov.cn；解读见 cac.gov.cn' }
    ]
  },
  {
    group: '行政法规',
    items: [
      { name: '《广播电视管理条例》（1997 国务院令第 228 号，2020 修订）', url: 'gov.cn' },
      { name: '《信息网络传播权保护条例》（2006 国务院令第 468 号，2013 修订）', url: 'gov.cn' },
      { name: '《未成年人网络保护条例》（2023-10-16 公布，2024-01-01 施行）', url: 'gov.cn' }
    ]
  },
  {
    group: '部门规章与规范性文件',
    items: [
      { name: '《生成式人工智能服务管理暂行办法》', url: 'gov.cn/zhengce/202311/content_6917778.htm' },
      { name: '《互联网信息服务深度合成管理规定》', url: 'cac.gov.cn/2022-12/11/c_1672221949354811.htm' },
      { name: '《人工智能生成合成内容标识办法》', url: 'cac.gov.cn/2025-03/14/c_1743654684782215.htm' },
      { name: '《网络音视频信息服务管理规定》', url: 'cac.gov.cn/2019-11/29/c_1576561820967678.htm' },
      { name: '《微短剧发展管理办法》', url: 'nrta.gov.cn' }
    ]
  },
  {
    group: '司法解释与司法政策',
    items: [
      {
        level: '司法政策',
        files: '最高法涉人工智能纠纷意见（法发〔2026〕10 号）',
        time: '2026-09-07',
        core: '过错责任、AI 换脸拟声、训练数据、通知—删除、证据规则'
      }
    ]
  },
  {
    group: '行业自律规范',
    items: [
      { name: '《网络视听领域版权保护行业自律公约》第 5 条', url: '行业协会发布' }
    ]
  }
];

/* ---------- 3. 平台规则横向速查表 ---------- */
const PINGTAI = [
  {
    item: 'AI 标识（显式）',
    legal: '视频起始画面+播放周边（标识办法 §4）；微短剧每集明显位置（微短剧办法 §34）',
    platform: '抖音：起始/周边 + 元数据核验；快手小程序：片头 3 秒动画 + 每集右上角 3 秒；B 站/小红书/视频号：发布页勾选声明 + 平台补标'
  },
  {
    item: 'AI 标识（隐式）',
    legal: '元数据写入属性、服务商编码、内容编号（标识办法 §5）',
    platform: '抖音已上线"元数据标识读写"；腾讯称已嵌入隐式标识'
  },
  {
    item: '内容标签',
    legal: '暂无统一法定标签',
    platform: '中央网信办 6 类必选标签："含有 AI 生成内容""含有虚构演绎内容""含有营销信息"等，发布必经'
  },
  {
    item: '人格权',
    legal: '可识别性标准（民法典 §1018、§1023；最高法意见 §4）',
    platform: '抖音"AI 恶搞肖像/AI 声音侵权"专项；红果"肖像问题"处置 4.3 万余部；快手禁止未授权 AI 生成他人形象直播'
  },
  {
    item: '版权',
    legal: '未经授权不得剪切、改编（著作权法 §10；短视频细则第 93 条）',
    platform: '红果四类典型案例（卡通形象、品牌商标、游戏角色、演员形象）；抖音"AI 著作权侵权"专项'
  },
  {
    item: '违规后果',
    legal: '行政处罚、民事赔偿、刑责',
    platform: '前置拦截、限流不分发、下架、禁投、封号、扣保证金、终止合作、移送执法——速度远快于诉讼'
  }
];

/* ---------- 4. 四层漏斗（决策模拟器） ---------- */
const Juece = {
  level1: {
    name: '第一层 · 一票否决',
    color: 'red',
    desc: '触碰即构成违法或规章明确禁止，不建议推进。',
    items: [
      {
        id: 'L1-1',
        label: '触碰微短剧禁止内容（11 类）',
        basis: '《微短剧发展管理办法》第 25 条',
        detail: '不得载有违反宪法基本原则、危害国家统一、煽动民族仇恨、诋毁中华优秀传统文化、侵害未成年人、侮辱诽谤他人、宣扬淫秽赌博吸毒、散布虚假信息等 11 类内容。'
      },
      {
        id: 'L1-2',
        label: '未取得许可/备案即播出',
        basis: '《微短剧发展管理办法》第 17 条',
        detail: '一类、二类微短剧播出前须申请内容审核和发行许可；三类由符合条件的播出单位播前审核并标注节目编号。未取得许可/批准文件/未经审核的，不得播出和参加评奖评优。'
      },
      {
        id: 'L1-3',
        label: '未经同意对真人换脸 / 克隆声音并商用',
        basis: '《民法典》§1019、§1023；最高法意见 §4',
        detail: '未经自然人同意，利用人工智能处理其姓名、肖像，生成可识别该自然人的虚拟数字形象并使用、公开，构成侵害姓名权、肖像权。未经同意使用自然人声音作为训练语料，模仿其音色、语调和发音风格生成可识别的合成人声，构成侵害声音权益。'
      }
    ]
  },
  level2: {
    name: '第二层 · 平台拦截',
    color: 'orange',
    desc: '不必然违法，但目标平台大概率前置拦截、限流或下架。',
    items: [
      {
        id: 'L2-1',
        label: '未添加 AI 显式标识即上传',
        basis: '《标识办法》§4；各平台创作者规范',
        detail: '未在视频起始画面或播放周边添加 AI 生成提示标识，平台审核阶段通常直接拦截。快手小程序要求片头 3 秒动画 + 每集右上角 3 秒，标识尺寸 75px/70px。'
      },
      {
        id: 'L2-2',
        label: '使用无授权的知名 IP 形象/角色',
        basis: '《著作权法》§10；红果四类典型案例',
        detail: '卡通形象、品牌商标、游戏角色、演员形象四类为平台重点监测对象，AI 生成后使用同样构成侵权，平台侧多为前置拦截处置。'
      },
      {
        id: 'L2-3',
        label: '未勾选平台必选内容标签',
        basis: '中央网信办 6 类必选标签要求',
        detail: '发布时未勾选"含有 AI 生成内容""含有虚构演绎内容"等必选标签，属于发布流程不完整，平台会退回或限制分发。'
      }
    ]
  },
  level3: {
    name: '第三层 · 需整改',
    color: 'blue',
    desc: '存在明确可识别的合规瑕疵，可推进但须先整改。',
    items: [
      {
        id: 'L3-1',
        label: '训练数据来源不明或未留存授权证据',
        basis: '《生成式人工智能服务管理暂行办法》§7',
        detail: '训练数据应来源合法、不侵害他人知识产权。未留存授权链条证据，在争议中无法完成举证，处于不利地位。建议补齐素材授权文件与来源记录。'
      },
      {
        id: 'L3-2',
        label: 'AIGC 权属约定不清',
        basis: '《著作权法》§3、§11、§17',
        detail: 'AI 生成内容是否构成作品、著作权归属在司法实践中仍存在争议。与工具平台、合作方之间未约定成果权属，会在商用、授权、维权环节产生风险。建议在合同或用户协议中明确约定。'
      },
      {
        id: 'L3-3',
        label: '隐式标识未写入元数据',
        basis: '《标识办法》§5',
        detail: '应在文件元数据中写入生成合成内容属性信息、服务提供者名称或编码、内容编号等。未写入虽不一定被即时拦截，但不符合标识办法要求，属于可被追溯的瑕疵。'
      }
    ]
  },
  level4: {
    name: '第四层 · 最佳实践',
    color: 'green',
    desc: '已落实的规范性动作，可增强抗风险能力。',
    items: [
      {
        id: 'L4-1',
        label: '已留存素材授权与训练数据来源记录',
        basis: '《著作权法》§24；《暂行办法》§7',
        detail: '完整留存素材授权文件、训练数据来源说明、处理记录，可在争议中完成举证，是抗辩的核心证据。'
      },
      {
        id: 'L4-2',
        label: '已完成内容合规自查并留存记录',
        basis: '《微短剧发展管理办法》§25、§34',
        detail: '上线前对照 11 类禁止内容逐项自查、确认标识添加到位，并留存自查记录，便于应对平台问询与监管检查。'
      },
      {
        id: 'L4-3',
        label: '已明确约定成果权属与收益分配',
        basis: '《著作权法》§17；《民法典》合同编',
        detail: '与工具平台、合作方、演员等主体分别约定成果权属、使用范围、收益分配与违约责任，降低商用环节纠纷概率。'
      }
    ]
  }
};

/* ---------- 5. 检索来源 ---------- */
const SUYUAN = [
  {
    group: '法律法规原文',
    items: [
      { name: '《中华人民共和国民法典》', url: 'http://www.npc.gov.cn' },
      { name: '《中华人民共和国著作权法》', url: 'http://www.npc.gov.cn' },
      { name: '《中华人民共和国个人信息保护法》', url: 'http://www.npc.gov.cn' },
      { name: '《中华人民共和国刑法》', url: 'http://www.npc.gov.cn' }
    ]
  },
  {
    group: '部门规章与规范性文件',
    items: [
      { name: '《生成式人工智能服务管理暂行办法》', url: 'https://www.gov.cn/zhengce/202311/content_6917778.htm' },
      { name: '《互联网信息服务深度合成管理规定》', url: 'https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm' },
      { name: '《人工智能生成合成内容标识办法》', url: 'https://www.cac.gov.cn/2025-03/14/c_1743654684782215.htm' },
      { name: '《网络音视频信息服务管理规定》', url: 'https://www.cac.gov.cn/2019-11/29/c_1576561820967678.htm' }
    ]
  },
  {
    group: '课程资料',
    items: [
      { name: '《AI辅助短剧创作与商用条文检索》（条文原文汇编）', url: '' },
      { name: '《AI短剧创作与商用_法条文献检索报告》', url: '' }
    ]
  }
];

/* ---------- 6. 核心观点 ---------- */
const KEY_POINT = {
  title: '四级传递：法律 → 规章 → 行业规范 → 平台规则',
  paras: [
    '法律给标准，规章给义务，平台给操作。民法典只给"可识别性"标准，最高法意见第 4 条将其适用于 AI 合成人声，而平台把它翻译成"AI 声音侵权"专项治理；微短剧办法第 34 条只写"每集明显位置添加提示标识"，快手小程序规范则细化为"片头 3 秒 + 右上角 3 秒 + 标识尺寸 75px/70px"。',
    '平台规则比法律更严、更快。法律上"未经同意使用他人肖像"要经过诉讼、举证、判决；平台上则是上传阶段前置拦截（红果肖像类处置 43992 部中 43698 部为前置拦截）。对制作方而言，合规的实际约束力来自平台准入而非判决。',
    '行业自律公约承担"填补空白"功能。《网络视听领域版权保护行业自律公约》第 5 条把"AI 批量洗稿、低质搬运、同质化仿制"列为抵制对象——这是法律尚未明确禁止、但行业已自我规制的"伦理条款"。',
    '平台规则自身也在被规制。标识办法第 6、7 条对传播平台、应用分发平台设定义务；微短剧办法第 33、37 条要求平台核验、审核、算法评估；中央网信办以 6 类必选标签统一各平台标注口径——平台不是"法外之地"，而是被法律塑造的执行者。'
  ]
};

/* ==================== 二、通用工具 ==================== */

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ---------- 导航 ---------- */
function renderNav(active) {
  const links = [
    { href: 'index.html', text: '首页' },
    { href: 'guankai.html', text: '五关卡' },
    { href: 'guifan.html', text: '规范体系' },
    { href: 'pingtai.html', text: '平台规则' },
    { href: 'juece.html', text: '决策模拟器' },
    { href: 'suyuan.html', text: '检索来源' }
  ];
  return `
    <div class="topbar">
      <div class="topbar-inner">
        <a href="index.html" class="brand">AI 短剧<span>合规顾问</span></a>
        <nav class="nav-links">
          ${links.map(l =>
            `<a href="${l.href}" class="${l.href === active ? 'active' : ''}">${l.text}</a>`
          ).join('')}
        </nav>
      </div>
    </div>`;
}

/* ---------- 页脚 ---------- */
function renderFooter() {
  return `
    <div class="footer">
      <p><strong>免责声明</strong>：本工具为课程作业成果，内容基于公开法律法规、部门规章、行业规范与平台规则的检索整理，仅供学习研究与合规自查参考，不构成法律意见。</p>
      <p>检索截止：2026 年 12 月 16 日。规范性文件均核对官方发布文本。</p>
    </div>`;
}

/* ---------- 页面框架注入 ---------- */
function initPage(active) {
  document.body.insertAdjacentHTML('afterbegin', renderNav(active));
  document.body.insertAdjacentHTML('beforeend', renderFooter());
}

/* ==================== 三、各页面渲染 ==================== */

/* ---------- 首页 index.html ---------- */
function renderIndex() {
  const el = document.getElementById('page-content');
  if (!el) return;
  el.innerHTML = `
    <section class="hero">
      <h1>AI 短剧合规决策模拟器</h1>
      <p class="lead">AI 辅助短剧创作与商用的知识产权 · 人格权 · 法律伦理自查工具</p>
      <p class="desc">从素材输入到商用变现，逐环节排查法律与平台风险。所有结论均标注法律依据与平台规则来源。</p>
    </section>

    <section class="card-grid">
      <a class="card" href="guankai.html">
        <h3>① 五关卡</h3>
        <p>按创作流程的五个环节，逐环节查看涉及的法律问题与规范依据。</p>
      </a>
      <a class="card" href="guifan.html">
        <h3>② 规范体系</h3>
        <p>法律、行政法规、部门规章、司法解释、行业自律五层规范全景。</p>
      </a>
      <a class="card" href="pingtai.html">
        <h3>③ 平台规则</h3>
        <p>六大主流平台在标识、标签、人格权、版权上的具体规则对照。</p>
      </a>
      <a class="card" href="juece.html">
        <h3>④ 决策模拟器</h3>
        <p>勾选你计划采取的做法，实时获得一票否决 / 平台拦截 / 需整改 / 最佳实践四级结论。</p>
      </a>
      <a class="card" href="suyuan.html">
        <h3>⑤ 检索来源</h3>
        <p>全部规范性文件的官方原文链接与检索说明。</p>
      </a>
    </section>

    <section class="block">
      <h2>${esc(KEY_POINT.title)}</h2>
      ${KEY_POINT.paras.map(p => `<p>${esc(p)}</p>`).join('')}
    </section>
  `;
}

/* ---------- 五关卡 guankai.html ---------- */
function renderGuankai() {
  const el = document.getElementById('page-content');
  if (!el) return;
  el.innerHTML = `
    <section class="hero">
      <h1>五个流程环节</h1>
      <p class="lead">从素材输入到商用变现，每个环节的法律问题与规范依据</p>
    </section>
    <section class="block">
      ${GUANKA.map(g => `
        <div class="stage">
          <div class="stage-head">
            <span class="stage-num">${g.id}</span>
            <h2>${esc(g.name)}</h2>
          </div>
          <div class="stage-body">
            <div class="stage-row"><span class="label">典型行为</span><p>${esc(g.acts)}</p></div>
            <div class="stage-row"><span class="label">法律问题</span><p>${esc(g.issues)}</p></div>
            <div class="stage-row"><span class="label">规范依据</span>
              <ul class="rules">${g.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      `).join('')}
    </section>
  `;
}

/* ---------- 规范体系 guifan.html ---------- */
function renderGuifan() {
  const el = document.getElementById('page-content');
  if (!el) return;
  el.innerHTML = `
    <section class="hero">
      <h1>规范体系全景</h1>
      <p class="lead">法律 → 行政法规 → 部门规章 → 司法解释 → 行业自律</p>
    </section>
    <section class="block">
      ${GUIFAN.map(g => `
        <div class="group">
          <h2 class="group-title">${esc(g.group)}</h2>
          <ul class="doc-list">
            ${g.items.map(it => `
              <li class="doc-item">
                <span class="doc-name">${esc(it.name || it.files || '')}</span>
                ${it.core ? `<span class="doc-meta">${esc(it.time || '')} · ${esc(it.core)}</span>` : ''}
                ${it.url ? `<span class="doc-url">${esc(it.url)}</span>` : ''}
              </li>
            `).join('')}
          </ul>
        </div>
      `).join('')}
    </section>
  `;
}

/* ---------- 平台规则 pingtai.html ---------- */
function renderPingtai() {
  const el = document.getElementById('page-content');
  if (!el) return;
  el.innerHTML = `
    <section class="hero">
      <h1>平台规则横向速查</h1>
      <p class="lead">法定要求 vs 平台实际执行</p>
    </section>
    <section class="block">
      <div class="table-wrap">
        <table class="compare">
          <thead>
            <tr><th>合规项</th><th>法律与规章要求</th><th>平台实际规则</th></tr>
          </thead>
          <tbody>
            ${PINGTAI.map(r => `
              <tr>
                <td class="col-item">${esc(r.item)}</td>
                <td>${esc(r.legal)}</td>
                <td>${esc(r.platform)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

/* ---------- 决策模拟器 juece.html ---------- */
function renderJuece() {
  const el = document.getElementById('page-content');
  if (!el) return;
  el.innerHTML = `
    <section class="hero">
      <h1>决策模拟器</h1>
      <p class="lead">勾选你计划采取的做法，系统实时给出合规结论</p>
    </section>
    <section class="block">
      <div id="layers"></div>
      <div class="verdict-box">
        <h3>综合结论</h3>
        <div id="verdict"></div>
        <div id="verdict-detail"></div>
        <button id="reset-btn" class="btn-reset">重置全部</button>
      </div>
    </section>
  `;
  initJueceLogic();
}

function initJueceLogic() {
  const layers = [
    { data: Juece.level1 },
    { data: Juece.level2 },
    { data: Juece.level3 },
    { data: Juece.level4 }
  ];

  const container = document.getElementById('layers');
  if (!container) return;

  container.innerHTML = layers.map(({ data }) => `
    <div class="layer ${data.color}">
      <div class="layer-head">
        <h3>${esc(data.name)}</h3>
        <p class="sub">${esc(data.desc)}</p>
      </div>
      <div class="layer-body">
        ${data.items.map(it => `
          <div class="item" data-id="${esc(it.id)}">
            <div class="check"></div>
            <div class="item-main">
              <div class="item-label">${esc(it.label)}</div>
              <div class="item-basis">${esc(it.basis)}</div>
              <div class="item-detail">${esc(it.detail)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  const state = {};

  container.addEventListener('click', e => {
    const item = e.target.closest('.item');
    if (!item) return;
    const id = item.dataset.id;

    if (e.target.closest('.check')) {
      item.classList.toggle('checked');
      state[id] = item.classList.contains('checked');
    } else {
      item.classList.toggle('expanded');
    }
    updateResult(state);
  });

  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      container.querySelectorAll('.item').forEach(el => {
        el.classList.remove('checked', 'expanded');
      });
      Object.keys(state).forEach(k => delete state[k]);
      updateResult(state);
    });
  }

  updateResult(state);
}

function updateResult(state) {
  const c1 = Juece.level1.items.filter(i => state[i.id]).length;
  const c2 = Juece.level2.items.filter(i => state[i.id]).length;
  const c3 = Juece.level3.items.filter(i => state[i.id]).length;
  const c4 = Juece.level4.items.filter(i => state[i.id]).length;

  const verdict = document.getElementById('verdict');
  const detail = document.getElementById('verdict-detail');
  if (!verdict || !detail) return;

  let tag = '', text = '', body = '';

  if (c1 > 0) {
    tag = '<span class="tag tag-red">一票否决</span>';
    text = `命中 ${c1} 项禁止性规定`;
    body = '<strong style="color:var(--red);">不建议推进。</strong>你勾选的做法触及法律或部门规章的明确禁止情形，属于一票否决项。应先停止该做法，从根本上调整方案，而非补做授权或标识来规避。展开对应条目可查看具体依据。';
  } else if (c2 > 0) {
    tag = '<span class="tag tag-red">平台拦截</span>';
    text = `命中 ${c2} 项平台处置风险`;
    body = '<strong style="color:var(--red);">极易被前置拦截。</strong>这些做法不必然违法，但目标平台大概率在审核阶段拦截、限流或下架。建议按平台规则补齐后再上传——因为对制作方而言，平台准入的实际约束力强于诉讼。';
  } else if (c3 > 0) {
    tag = '<span class="tag tag-orange">需整改</span>';
    text = `存在 ${c3} 项合规瑕疵`;
    body = '<strong style="color:var(--orange);">可推进，但须先整改。</strong>这些属于明确可识别的合规瑕疵，不整改会在争议中处于不利地位或增加被处置的概率。建议逐项补齐后再上线。';
  } else if (c4 > 0) {
    tag = '<span class="tag tag-green">最佳实践</span>';
    text = `已落实 ${c4} 项规范动作`;
    body = '<strong style="color:var(--green);">当前无阻断性风险。</strong>你已落实关键的合规动作，抗风险能力较好。继续按平台规则完成标识与标签流程即可推进。';
  } else {
    tag = '<span class="tag tag-gray">待勾选</span>';
    text = '尚未选择任何做法';
    body = '请在上方逐层勾选你的做法，系统会实时给出结论。';
  }

  verdict.innerHTML = tag + '<span>' + text + '</span>';
  detail.innerHTML = body;
}

/* ---------- 检索来源 suyuan.html ---------- */
function renderSuyuan() {
  const el = document.getElementById('page-content');
  if (!el) return;
  el.innerHTML = `
    <section class="hero">
      <h1>检索来源</h1>
      <p class="lead">全部规范性文件的官方原文入口</p>
    </section>
    <section class="block">
      ${SUYUAN.map(g => `
        <div class="group">
          <h2 class="group-title">${esc(g.group)}</h2>
          <ul class="doc-list">
            ${g.items.map(it => `
              <li class="doc-item">
                <span class="doc-name">${esc(it.name)}</span>
                ${it.url ? `<a class="doc-url" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.url)}</a>` : '<span class="doc-url">课程资料</span>'}
              </li>
            `).join('')}
          </ul>
        </div>
      `).join('')}
    </section>
  `;
}

/* ==================== 四、初始化入口 ==================== */

function bootstrap() {
  const path = location.pathname.split('/').pop() || 'index.html';

  const pages = {
    'index.html': { active: 'index.html', init: renderIndex },
    '': { active: 'index.html', init: renderIndex },
    'guankai.html': { active: 'guankai.html', init: renderGuankai },
    'guifan.html': { active: 'guifan.html', init: renderGuifan },
    'pingtai.html': { active: 'pingtai.html', init: renderPingtai },
    'juece.html': { active: 'juece.html', init: renderJuece },
    'suyuan.html': { active: 'suyuan.html', init: renderSuyuan }
  };

  const page = pages[path] || pages['index.html'];

  initPage(page.active);
  page.init();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

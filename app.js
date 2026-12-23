/* ============================================================
   AI 辅助短剧创作与商用 · 合规决策模拟器
   数据 + 逻辑合并文件
   修改内容只需改本文件的数据部分
   内容来源：AI辅助短剧创作与商用条文检索.docx
             AI短剧创作与商用_法条文献检索报告.md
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
    name: '后期与标识',
    acts: '去水印、去掉"AI 生成"标记、修改台词',
    issues: '不得删除、篡改、隐匿标识；深度合成显著标识义务',
    rules: [
      '《人工智能生成合成内容标识办法》§4—§10',
      '《互联网信息服务深度合成管理规定》§16—§18',
      '《微短剧发展管理办法》§34',
      '平台标识规范（快手小程序 AI 微短剧标识规范等）'
    ]
  },
  {
    id: 4,
    name: '上线与传播',
    acts: '平台分账、投流、付费解锁',
    issues: '微短剧备案/许可、平台审核、算法推荐合规、内容标签',
    rules: [
      '《微短剧发展管理办法》§5、§17、§25、§27、§33、§37',
      '《网络短视频内容审核标准细则》100 条',
      '平台审核与处置规则（红果、抖音、快手等）'
    ]
  },
  {
    id: 5,
    name: '商业化与出海',
    acts: '广告植入、IP 授权、品牌定制、直播带货、出海发行',
    issues: '广告可识别性、数字人代言、虚假宣传、未成年人保护、刑事红线',
    rules: [
      '《广告法》',
      '《互联网广告管理办法》§9',
      '《直播电商监督管理办法》§37',
      '《刑法》§217、§253 之一、§246、§266'
    ]
  }
];

/* ---------- 2. 规范体系全景 ---------- */
const GUIFAN = [
  {
    level: '法律',
    files: '著作权法、民法典、个人信息保护法、刑法、网络安全法（2025 修正）',
    time: '网络安全法 2026-01-01 施行',
    core: '权属、人格权、个人信息、刑责；网络安全法新增第 20 条把人工智能写入国家法律'
  },
  {
    level: '行政法规',
    files: '广播电视管理条例、信息网络传播权保护条例、未成年人网络保护条例',
    time: '—',
    core: '无证播出处罚、通知—删除与避风港、未成年人保护'
  },
  {
    level: '部门规章',
    files: '生成式AI暂行办法、深度合成规定、标识办法、算法推荐规定、网络音视频信息服务管理规定、直播电商监督管理办法、互联网广告管理办法、微短剧发展管理办法',
    time: '2023—2026',
    core: '训练数据、标识、备案、数字人、广告、微短剧备案许可'
  },
  {
    level: '规范性文件',
    files: '网络信息内容生态治理规定、广电总局微短剧系列通知',
    time: '2020—2025',
    core: '内容底线；微短剧分类分层审核沿革'
  },
  {
    level: '行业规范',
    files: '网络视听节目内容审核通则、网络短视频内容审核标准细则（100 条）、网络视听领域版权保护行业自律公约、微短剧创作指引',
    time: '2017—2026',
    core: '审核标准清单、"先授权后使用"、AI 视听创作自律'
  },
  {
    level: '平台规则',
    files: '抖音、红果短剧、快手、腾讯/微信、B 站、小红书等公告与规范；AI 工具平台用户协议',
    time: '2023—2026',
    core: '标签、标识规格、审核拦截、限流下架封号、生成内容权属条款'
  },
  {
    level: '司法政策',
    files: '最高法涉人工智能纠纷意见（法发〔2026〕10 号）',
    time: '2026-09-07',
    core: '过错责任、AI 换脸拟声、训练数据、通知—删除、证据规则'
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

/* ---------- 4. 四层漏斗 ---------- */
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
      },
      {
        id: 'L1-4',
        label: '恶意删除、篡改、隐匿 AI 标识',
        basis: '《标识办法》§10；《深度合成规定》§18',
        detail: '任何组织和个人不得恶意删除、篡改、伪造、隐匿生成合成内容标识，不得为他人实施上述行为提供工具或服务。'
      },
      {
        id: 'L1-5',
        label: '未经授权剪切、改编影视剧片段',
        basis: '《短视频内容审核标准细则》第 93 条',
        detail: '未经授权不得对影视剧进行剪切、改编、搬运传播。'
      }
    ]
  },

  level2: {
    name: '第二层 · 平台拦截/处置',
    color: 'red',
    desc: '不直接触犯法律，但平台大概率前置拦截、限流或下架。',
    items: [
      {
        id: 'L2-1',
        label: '发布页未勾选"含有 AI 生成内容 / 虚构演绎内容"标签',
        basis: '中央网信办短视频标注要求',
        detail: '6 类必选标签为发布必经环节，未勾选将被平台拦截。'
      },
      {
        id: 'L2-2',
        label: '未按目标平台规格添加标识',
        basis: '快手小程序《AI 微短剧标识管理规范》等',
        detail: '例如快手小程序要求片头 3 秒动画 + 每集右上角标识 3 秒；规格不符将被拦截。'
      },
      {
        id: 'L2-3',
        label: '使用卡通形象 / 游戏角色 / 品牌商标 / 演员形象而无授权证明',
        basis: '红果四类典型案例',
        detail: '红果将卡通形象、品牌商标、游戏角色、演员形象列为四类重点治理对象。'
      },
      {
        id: 'L2-4',
        label: 'AI 魔改经典 / 儿童题材成人化',
        basis: '平台内容治理专项',
        detail: '属平台重点处置场景。据检索报告，红果 2026 年 10 月单月拦截含儿童负面情节的 AI 剧 253 部。'
      },
      {
        id: 'L2-5',
        label: 'AI 仿冒名人带货',
        basis: '抖音、快手电商重点治理',
        detail: '属平台重点处置场景。'
      }
    ]
  },

  level3: {
    name: '第三层 · 高风险需整改',
    color: 'orange',
    desc: '不必然违法，但存在明确合规瑕疵，须整改后推进。',
    items: [
      {
        id: 'L3-1',
        label: '训练数据来源不明',
        basis: '《生成式人工智能服务管理暂行办法》§7',
        detail: '训练数据须来源合法、不侵害知识产权、涉及个人信息须取得同意。来源不明的训练数据构成合规瑕疵。'
      },
      {
        id: 'L3-2',
        label: '仅凭著作权授权即播出，未审查肖像权',
        basis: '2025 年 12 月换脸短剧案',
        detail: '著作权授权不能替代肖像权审查，二者是独立的权利基础。'
      },
      {
        id: 'L3-3',
        label: 'AI 生成内容未加提示标识',
        basis: '《微短剧发展管理办法》§34',
        detail: '使用人工智能技术生成、制作的微短剧，制作机构和播出单位应在每集明显位置添加提示标识。'
      },
      {
        id: 'L3-4',
        label: '作品权属约定不明',
        basis: '《著作权法》§17、§19',
        detail: '视听作品著作权归属由当事人约定；没有约定或约定不明的，由制作者享有。AIGC 部分权属更需明确约定。'
      },
      {
        id: 'L3-5',
        label: '平台未履行通知—删除义务',
        basis: '《民法典》§1195；最高法意见 §7',
        detail: '权利人通知后，服务提供者未及时采取停止生成侵权内容等必要措施的，应对损害扩大部分承担责任。'
      },
      {
        id: 'L3-6',
        label: '生成工具协议约定内容被用于模型训练，而项目需保密',
        basis: '即梦 AI 协议 9.3',
        detail: '使用商用生成工具前须审阅用户协议中关于内容使用、模型训练的条款。'
      }
    ]
  },

  level4: {
    name: '第四层 · 提示与最佳实践',
    color: 'green',
    desc: '不构成违规，但做好可显著降低风险、提升自证能力。',
    items: [
      {
        id: 'L4-1',
        label: '保留提示词、参数、迭代记录',
        basis: '"AI 文生图案"举证标准',
        detail: '是主张人类实质性智力投入、证明著作权归属的核心证据。'
      },
      {
        id: 'L4-2',
        label: '对输入/输出做关键词过滤与相似度检测',
        basis: '奥特曼案判项',
        detail: '可有效降低输出内容与在先作品实质相似的风险。'
      },
      {
        id: 'L4-3',
        label: '开展安全评估与算法备案',
        basis: '《生成式人工智能服务管理暂行办法》§17',
        detail: '具有舆论属性或社会动员能力的，应开展安全评估并履行算法备案。'
      },
      {
        id: 'L4-4',
        label: '对敏感个人信息做影响评估',
        basis: '《个人信息保护法》§55',
        detail: '处理敏感个人信息应事前进行个人信息保护影响评估并记录处理情况。'
      },
      {
        id: 'L4-5',
        label: '建立"先审后播 + 3 人审核 + 书面意见"留痕',
        basis: '《网络视听节目内容审核通则》',
        detail: '制度化审核留痕，是可复核、可抗辩的合规基础。'
      }
    ]
  }
};

/* ---------- 5. 检索来源 ---------- */
const SUYUAN = [
  {
    group: '法律',
    items: [
      { name: '《中华人民共和国民法典》', url: 'npc.gov.cn' },
      { name: '《中华人民共和国著作权法》', url: 'npc.gov.cn' },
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
      { name: '《直播电商监督管理办法》（市场监管总局、网信办令第 117 号，2026-02-01 施行）', url: 'cac.gov.cn/2026-01/07/c_1769516655383334.htm' },
      { name: '《微短剧发展管理办法》（广电总局令第 16 号）', url: 'nrta.gov.cn' },
      { name: '《互联网信息服务算法推荐管理规定》（2022-03-01 施行）', url: 'cac.gov.cn' },
      { name: '《网络信息内容生态治理规定》（2020-03-01 施行）', url: 'cac.gov.cn' }
    ]
  },
  {
    group: '司法政策',
    items: [
      { name: '《最高人民法院关于依法审理涉人工智能纠纷案件的意见》（法发〔2026〕10 号，2026-09-07）', url: 'court.gov.cn' }
    ]
  },
  {
    group: '行业规范',
    items: [
      { name: '《网络视听领域版权保护行业自律公约》（中国网络视听节目服务协会，2026-11-24）', url: 'cnsa.cn' },
      { name: '《微短剧创作指引（2026 年 Q2）》', url: '行业公开资料' },
      { name: '《网络视听节目内容审核通则》', url: 'cnsa.cn' },
      { name: '《网络短视频内容审核标准细则》（100 条）', url: 'cnsa.cn' }
    ]
  },
  {
    group: '配套标准',
    items: [
      { name: 'GB 45438—2025《网络安全技术 人工智能生成合成内容标识方法》', url: '国家标准全文公开系统' }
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


/* ==================== 二、通用逻辑 ==================== */

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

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

function renderFooter() {
  return `
    <div class="footer">
      <p><strong>免责声明</strong>：本工具为课程作业成果，内容基于公开法律法规、部门规章、行业规范与平台规则的检索整理，仅供学习研究与合规自查参考，不构成法律意见。</p>
      <p>检索截止：2026 年 12 月 16 日。规范性文件均核对官方发布文本。</p>
    </div>`;
}

function initPage(active) {
  document.body.insertAdjacentHTML('afterbegin', renderNav(active));
  document.body.insertAdjacentHTML('beforeend', renderFooter());
}


/* ==================== 三、决策模拟器逻辑 ==================== */

function initJuece() {
  const layers = [
    { key: 'level1', data: Juece.level1 },
    { key: 'level2', data: Juece.level2 },
    { key: 'level3', data: Juece.level3 },
    { key: 'level4', data: Juece.level4 }
  ];

  const container = document.getElementById('layers');
  if (!container) return;

  container.innerHTML = layers.map(({ key, data }) => `
    <div class="layer ${data.color}">
      <div class="layer-head">
        <h3>${esc(data.name)}</h3>
        <p class="sub">${esc(data.desc)}</p>
      </div>
      <div class="layer-body">
        ${data.items.map(it => `
          <div class="item" data-id="${it.id}">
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
    body = '<strong style="color:var(--green);">风险控制良好。</strong>你已落实多项最佳实践，这些不构成强制义务，但能显著提升争议中的自证能力。继续保持。';
  } else {
    tag = '<span class="tag tag-green">当前</span>';
    text = '未发现风险项';
    body = '请在上方逐层勾选你的做法，系统会实时给出结论。';
  }

  verdict.innerHTML = tag + '<span>' + text + '</span>';
  detail.innerHTML = body;
}

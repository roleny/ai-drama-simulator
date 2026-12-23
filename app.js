/* ============================================================
   AI 短剧合规决策模拟器 · 逻辑文件
   配套 index.html（单页 + 4 tab + 追问式体检）
   数据来源：
   - AI辅助短剧创作与商用条文检索.docx（条文原文）
   - AI短剧创作与商用_法条文献检索报告.md（检索报告）
   检索截止：2026 年 12 月 16 日
   ============================================================ */

/* ==================== 一、法条原文库 ==================== */

const LAWS = [
  {
    id: 'law-zp-3', cat: '法律', title: '《著作权法》第三条', subtitle: '作品的定义',
    text: '本法所称作品，是指文学、艺术和科学领域内具有独创性并能以一定形式表现的智力成果，包括：（一）文字作品；（二）口述作品；（三）音乐、戏剧、曲艺、舞蹈、杂技艺术作品；（四）美术、建筑作品；（五）摄影作品；（六）视听作品；（七）工程设计图、产品设计图、地图、示意图等图形作品和模型作品；（八）计算机软件；（九）符合作品特征的其他智力成果。',
    point: 'AI 生成内容能否构成“作品”，核心在于是否具备“独创性”并能以一定形式表现。这是 AIGC 权属争议的起点。'
  },
  {
    id: 'law-zp-10', cat: '法律', title: '《著作权法》第十条', subtitle: '著作权权利内容（节录）',
    text: '著作权包括下列人身权和财产权：……（十二）信息网络传播权，即以有线或者无线方式向公众提供，使公众可以在其选定的时间和地点获得作品的权利；……',
    point: '短剧上线播出，直接对应“信息网络传播权”。未经授权剪切、改编他人影视片段，落入本条规制范围。'
  },
  {
    id: 'law-zp-17', cat: '法律', title: '《著作权法》第十七条', subtitle: '视听作品著作权归属',
    text: '视听作品中的电影作品、电视剧作品的著作权由制作者享有，但编剧、导演、摄影、作词、作曲等作者享有署名权，并有权按照与制作者签订的合同获得报酬。前款规定以外的视听作品的著作权归属由当事人约定；没有约定或者约定不明确的，由制作者享有，但作者享有署名权和获得报酬的权利。视听作品中的剧本、音乐等可以单独使用的作品的作者有权单独行使其著作权。',
    point: '微短剧属于“前款规定以外的视听作品”，权属由当事人约定；未约定则归制作者。AI 参与创作时，务必在合同里写清权属。'
  },
  {
    id: 'law-zp-52', cat: '法律', title: '《著作权法》第五十二条', subtitle: '侵权行为与民事责任',
    text: '有下列侵权行为的，应当根据情况，承担停止侵害、消除影响、赔礼道歉、赔偿损失等民事责任：（一）未经著作权人许可，发表其作品的；（二）未经合作作者许可，将与他人合作创作的作品当作自己单独创作的作品发表的；（三）没有参加创作，为谋取个人名利，在他人作品上署名的；（四）歪曲、篡改他人作品的；（五）剽窃他人作品的；（六）未经著作权人许可，以展览、摄制视听作品的方法使用作品，或者以改编、翻译、注释等方式使用作品的，本法另有规定的除外；（七）使用他人作品，应当支付报酬而未支付的；（八）未经视听作品、计算机软件、录音录像制品的著作权人、表演者或者录音录像制作者许可，出租其作品或者录音录像制品的原件或者复制件的，本法另有规定的除外；（九）未经出版者许可，使用其出版的图书、期刊的版式设计的；（十）未经表演者许可，从现场直播或者公开传送其现场表演，或者录制其表演的；（十一）其他侵犯著作权以及与著作权有关的权益的行为。',
    point: '第（四）（五）（六）项是 AI“洗稿”“魔改”的高频落点。'
  },
  {
    id: 'law-mf-990', cat: '法律', title: '《民法典》第九百九十条', subtitle: '人格权类型',
    text: '人格权是民事主体享有的生命权、身体权、健康权、姓名权、名称权、肖像权、名誉权、荣誉权、隐私权等权利。除前款规定的人格权外，自然人享有基于人身自由、人格尊严产生的其他人格权益。',
    point: '声音权益正是通过“基于人身自由、人格尊严产生的其他人格权益”获得保护。'
  },
  {
    id: 'law-mf-994', cat: '法律', title: '《民法典》第九百九十四条', subtitle: '死者人格利益保护',
    text: '死者的姓名、肖像、名誉、荣誉、隐私、遗体等受到侵害的，其配偶、子女、父母有权依法请求行为人承担民事责任；死者没有配偶、子女且父母已经死亡的，其他近亲属有权依法请求行为人承担民事责任。',
    point: 'AI“复活逝者”、生成已故演员形象，可能触发本条，起诉主体是近亲属。'
  },
  {
    id: 'law-mf-1018', cat: '法律', title: '《民法典》第一千零一十八条', subtitle: '肖像权与肖像定义',
    text: '自然人享有肖像权，有权依法制作、使用、公开或者许可他人使用自己的肖像。肖像是通过影像、雕塑、绘画等方式在一定载体上所反映的特定自然人可以被识别的外部形象。',
    point: '关键在“可以被识别”。不要求完全一致——AI 换脸后仍能被认出是谁，即落入肖像权保护范围。'
  },
  {
    id: 'law-mf-1019', cat: '法律', title: '《民法典》第一千零一十九条', subtitle: '禁止侵害肖像权',
    text: '任何组织或者个人不得以丑化、污损，或者利用信息技术手段伪造等方式侵害他人的肖像权。未经肖像权人同意，不得制作、使用、公开肖像权人的肖像，但是法律另有规定的除外。未经肖像权人同意，肖像作品权利人不得以发表、复制、发行、出租、展览等方式使用或者公开肖像权人的肖像。',
    point: 'AI 换脸属于典型的“利用信息技术手段伪造”。未经同意即制作、使用、公开，构成侵权。'
  },
  {
    id: 'law-mf-1020', cat: '法律', title: '《民法典》第一千零二十条', subtitle: '肖像合理使用',
    text: '合理实施下列行为的，可以不经肖像权人同意：（一）为个人学习、艺术欣赏、课堂教学或者科学研究，在必要范围内使用肖像权人已经公开的肖像；（二）为实施新闻报道，不可避免地制作、使用、公开肖像权人的肖像；（三）为依法履行职责，国家机关在必要范围内制作、使用、公开肖像权人的肖像；（四）为展示特定公共环境，不可避免地制作、使用、公开肖像权人的肖像；（五）为维护公共利益或者肖像权人合法权益，制作、使用、公开肖像权人的肖像的其他行为。',
    point: '商用短剧难以落入任何一项合理使用情形——这是“商用”与“学习”的分界线。'
  },
  {
    id: 'law-mf-1023', cat: '法律', title: '《民法典》第一千零二十三条', subtitle: '姓名许可与声音保护',
    text: '对姓名等的许可使用，参照适用肖像许可使用的有关规定。对自然人声音的保护，参照适用肖像权保护的有关规定。',
    point: '这是 AI 声音克隆受保护的法律依据——声音参照肖像权保护。'
  },
  {
    id: 'law-mf-1024', cat: '法律', title: '《民法典》第一千零二十四条', subtitle: '名誉权',
    text: '民事主体享有名誉权。任何组织或者个人不得以侮辱、诽谤等方式侵害他人的名誉权。名誉是对民事主体的品德、声望、才能、信用等的社会评价。',
    point: 'AI 生成内容丑化特定人，或让虚拟形象发表不实言论，可能同时侵害名誉权。'
  },
  {
    id: 'law-mf-1195', cat: '法律', title: '《民法典》第一千一百九十五条', subtitle: '通知—删除规则',
    text: '网络用户利用网络服务实施侵权行为的，权利人有权通知网络服务提供者采取删除、屏蔽、断开链接等必要措施。通知应当包括构成侵权的初步证据及权利人的真实身份信息。网络服务提供者接到通知后，应当及时将该通知转送相关网络用户，并根据构成侵权的初步证据和服务类型采取必要措施；未及时采取必要措施的，对损害的扩大部分与该网络用户承担连带责任。权利人因错误通知造成网络用户或者网络服务提供者损害的，应当承担侵权责任。法律另有规定的，依照其规定。',
    point: '平台责任的基础规则。被投诉后未及时下架，平台对损害扩大部分承担连带责任。'
  },
  {
    id: 'law-pi-6', cat: '法律', title: '《个人信息保护法》第六条', subtitle: '最小必要原则',
    text: '处理个人信息应当具有明确、合理的目的，并应当与处理目的直接相关，采取对个人权益影响最小的方式。收集个人信息，应当限于实现处理目的的最小范围，不得过度收集个人信息。',
    point: '训练数据抓取人脸、声音时，收集范围应限于实现目的的最小范围。'
  },
  {
    id: 'law-pi-13', cat: '法律', title: '《个人信息保护法》第十三条', subtitle: '处理个人信息的合法性基础',
    text: '符合下列情形之一的，个人信息处理者方可处理个人信息：（一）取得个人的同意；（二）为订立、履行个人作为一方当事人的合同所必需，或者按照依法制定的劳动规章制度和依法签订的集体合同实施人力资源管理所必需；（三）为履行法定职责或者法定义务所必需；（四）为应对突发公共卫生事件，或者紧急情况下为保护自然人的生命健康和财产安全所必需；（五）为公共利益实施新闻报道、舆论监督等行为，在合理的范围内处理个人信息；（六）依照本法规定在合理的范围内处理个人自行公开或者其他已经合法公开的个人信息；（七）法律、行政法规规定的其他情形。依照本法其他有关规定，处理个人信息应当取得个人同意，但是有前款第二项至第七项规定情形的，不需取得个人同意。',
    point: '商用场景下通常只能依赖“取得个人同意”，难以落入其他例外情形。'
  },
  {
    id: 'law-pi-28', cat: '法律', title: '《个人信息保护法》第二十八条', subtitle: '敏感个人信息',
    text: '敏感个人信息是一旦泄露或者非法使用，容易导致自然人的人格尊严受到侵害或者人身、财产安全受到危害的个人信息，包括生物识别、宗教信仰、特定身份、医疗健康、金融账户、行踪轨迹等信息，以及不满十四周岁未成年人的个人信息。只有在具有特定的目的和充分的必要性，并采取严格保护措施的情形下，个人信息处理者方可处理敏感个人信息。',
    point: '人脸、声纹属于生物识别信息，是敏感个人信息，处理门槛显著更高。'
  },
  {
    id: 'law-pi-29', cat: '法律', title: '《个人信息保护法》第二十九条', subtitle: '敏感个人信息单独同意',
    text: '处理敏感个人信息应当取得个人的同意；法律、行政法规规定处理敏感个人信息应当取得单独同意的，从其规定。',
    point: '注意“单独同意”——概括性授权条款不足以满足要求。'
  },
  {
    id: 'law-aigc-2', cat: '部门规章', title: '《生成式人工智能服务管理暂行办法》第二条', subtitle: '适用范围',
    text: '利用生成式人工智能技术向中华人民共和国境内公众提供生成文本、图片、音频、视频等内容的服务（以下称生成式人工智能服务），适用本办法。国家对利用生成式人工智能服务从事新闻出版、影视制作、文艺创作等活动另有规定的，从其规定。行业组织、企业、教育和科研机构、公共文化机构、有关专业机构等研发、应用生成式人工智能技术，未向境内公众提供生成式人工智能服务的，不适用本办法的规定。',
    point: 'AI 短剧面向公众提供视频内容，明确落入本办法适用范围。'
  },
  {
    id: 'law-aigc-4', cat: '部门规章', title: '《生成式人工智能服务管理暂行办法》第四条', subtitle: '内容底线与权益尊重',
    text: '提供和使用生成式人工智能服务，应当遵守法律、行政法规，尊重社会公德和伦理道德，遵守以下规定：（一）坚持社会主义核心价值观，不得生成煽动颠覆国家政权、推翻社会主义制度，危害国家安全和利益、损害国家形象，煽动分裂国家、破坏国家统一和社会稳定，宣扬恐怖主义、极端主义，宣扬民族仇恨、民族歧视，暴力、淫秽色情，以及虚假有害信息等法律、行政法规禁止的内容；（二）在算法设计、训练数据选择、模型生成和优化、提供服务等过程中，采取有效措施防止产生民族、信仰、国别、地域、性别、年龄、职业、健康等歧视；（三）尊重知识产权、商业道德，保守商业秘密，不得利用算法、数据、平台等优势，实施垄断和不正当竞争行为；（四）尊重他人合法权益，不得危害他人身心健康，不得侵害他人肖像权、名誉权、荣誉权、隐私权和个人信息权益；（五）基于服务类型特点，采取有效措施，提升生成式人工智能服务的透明度，提高生成内容的准确性和可靠性。',
    point: '第（四）项直接写明不得侵害肖像权、名誉权等——使用 AI 工具也有义务，不能以“是工具生成的”免责。'
  },
  {
    id: 'law-aigc-7', cat: '部门规章', title: '《生成式人工智能服务管理暂行办法》第七条', subtitle: '训练数据处理义务',
    text: '生成式人工智能服务提供者（以下称提供者）应当依法开展预训练、优化训练等训练数据处理活动，遵守以下规定：（一）使用具有合法来源的数据和基础模型；（二）涉及知识产权的，不得侵害他人依法享有的知识产权；（三）涉及个人信息的，应当取得个人同意或者符合法律、行政法规规定的其他情形；（四）采取有效措施提高训练数据质量，增强训练数据的真实性、准确性、客观性、多样性；（五）《中华人民共和国网络安全法》、《中华人民共和国数据安全法》、《中华人民共和国个人信息保护法》等法律、行政法规的其他有关规定和有关主管部门的相关监管要求。',
    point: '第（一）（二）项最常被援引：训练数据须来源合法，涉及知识产权不得侵害。'
  },
  {
    id: 'law-aigc-9', cat: '部门规章', title: '《生成式人工智能服务管理暂行办法》第九条', subtitle: '服务协议与责任',
    text: '提供者应当依法承担网络信息内容生产者责任，履行网络信息安全义务。涉及个人信息的，依法承担个人信息处理者责任，履行个人信息保护义务。提供者应当与注册其服务的生成式人工智能服务使用者（以下称使用者）签订服务协议，明确双方权利义务。',
    point: '工具平台的用户协议正是本条要求的产物——签约前务必看清权属与商用条款。'
  },
  {
    id: 'law-aigc-12', cat: '部门规章', title: '《生成式人工智能服务管理暂行办法》第十二条', subtitle: '标识义务',
    text: '提供者应当按照《互联网信息服务深度合成管理规定》对图片、视频等生成内容进行标识。',
    point: '生成式 AI 的标识义务直接指向深度合成规定。'
  },
  {
    id: 'law-sd-14', cat: '部门规章', title: '《互联网信息服务深度合成管理规定》第十四条', subtitle: '训练数据与生物识别编辑',
    text: '深度合成服务提供者和技术支持者应当加强训练数据管理，采取必要措施保障训练数据安全；训练数据包含个人信息的，应当遵守个人信息保护的有关规定。深度合成服务提供者和技术支持者提供人脸、人声等生物识别信息编辑功能的，应当提示深度合成服务使用者依法告知被编辑的个人，并取得其单独同意。',
    point: '“人脸、人声编辑需单独同意”的具体落地条款，AI 换脸、声音克隆直接适用。'
  },
  {
    id: 'law-sd-16', cat: '部门规章', title: '《互联网信息服务深度合成管理规定》第十六条', subtitle: '技术标识与日志',
    text: '深度合成服务提供者对使用其服务生成或者编辑的信息内容，应当采取技术措施添加不影响用户使用的标识，并依照法律、行政法规和国家有关规定保存日志信息。',
    point: '这是隐式标识（元数据）义务的源头。'
  },
  {
    id: 'law-sd-17', cat: '部门规章', title: '《互联网信息服务深度合成管理规定》第十七条', subtitle: '显著标识义务',
    text: '深度合成服务提供者提供以下深度合成服务，可能导致公众混淆或者误认的，应当在生成或者编辑的信息内容的合理位置、区域进行显著标识，向公众提示深度合成情况：（一）智能对话、智能写作等模拟自然人进行文本的生成或者编辑服务；（二）合成人声、仿声等语音生成或者显著改变个人身份特征的编辑服务；（三）人脸生成、人脸替换、人脸操控、姿态操控等人物图像、视频生成或者显著改变个人身份特征的编辑服务；（四）沉浸式拟真场景等生成或者编辑服务；（五）其他具有生成或者显著改变信息内容功能的服务。深度合成服务提供者提供前款规定之外的深度合成服务的，应当提供显著标识功能，并提示深度合成服务使用者可以进行显著标识。',
    point: '第（二）（三）项正是 AI 短剧最常用的换脸、配音功能。'
  },
  {
    id: 'law-sd-18', cat: '部门规章', title: '《互联网信息服务深度合成管理规定》第十八条', subtitle: '禁止删除篡改标识',
    text: '任何组织和个人不得采用技术手段删除、篡改、隐匿本规定第十六条和第十七条规定的深度合成标识。',
    point: '“去水印”“删 AI 标记”直接违反本条。'
  },
  {
    id: 'law-bs-4', cat: '部门规章', title: '《人工智能生成合成内容标识办法》第四条', subtitle: '显式标识具体要求',
    text: '服务提供者提供的生成合成服务属于《互联网信息服务深度合成管理规定》第十七条第一款情形的，应当按照下列要求对生成合成内容添加显式标识：（一）在文本的起始、末尾或者中间适当位置添加文字提示或者通用符号提示等标识，或者在交互场景界面、文字周边添加显著的提示标识；（二）在音频的起始、末尾或者中间适当位置添加语音提示或者音频节奏提示等标识，或者在交互场景界面中添加显著的提示标识；（三）在图片的适当位置添加显著的提示标识；（四）在视频起始画面和视频播放周边的适当位置添加显著的提示标识，可以在视频末尾和中间适当位置添加显著的提示标识；（五）呈现虚拟场景时，在起始画面的适当位置添加显著的提示标识，可以在虚拟场景持续服务过程中的适当位置添加显著的提示标识；（六）其他生成合成服务场景根据自身应用特点添加显著的提示标识。服务提供者提供生成合成内容下载、复制、导出等功能时，应当确保文件中含有满足要求的显式标识。',
    point: '第（四）项是视频的核心要求：起始画面 + 播放周边。这也正是各平台细化规则的来源。'
  },
  {
    id: 'law-bs-5', cat: '部门规章', title: '《人工智能生成合成内容标识办法》第五条', subtitle: '隐式标识',
    text: '服务提供者应当按照《互联网信息服务深度合成管理规定》第十六条的规定，在生成合成内容的文件元数据中添加隐式标识，隐式标识包含生成合成内容属性信息、服务提供者名称或者编码、内容编号等制作要素信息。鼓励服务提供者在生成合成内容中添加数字水印等形式的隐式标识。',
    point: '隐式标识写在元数据里，用户看不见但平台可核验。抖音已上线“元数据标识读写”功能。'
  },
  {
    id: 'law-bs-6', cat: '部门规章', title: '《人工智能生成合成内容标识办法》第六条', subtitle: '传播平台义务',
    text: '提供网络信息内容传播服务的服务提供者应当采取下列措施，规范生成合成内容传播活动：（一）核验文件元数据中是否含有隐式标识，文件元数据明确标明为生成合成内容的，采取适当方式在发布内容周边添加显著的提示标识，明确提醒公众该内容属于生成合成内容；（二）文件元数据中未核验到隐式标识，但用户声明为生成合成内容的，采取适当方式在发布内容周边添加显著的提示标识，提醒公众该内容可能为生成合成内容；（三）文件元数据中未核验到隐式标识，用户也未声明为生成合成内容，但提供网络信息内容传播服务的服务提供者检测到显式标识或者其他生成合成痕迹的，识别为疑似生成合成内容，采取适当方式在发布内容周边添加显著的提示标识，提醒公众该内容疑似生成合成内容；（四）提供必要的标识功能，并提醒用户主动声明发布内容中是否包含生成合成内容。有前款第一项至第三项情形的，应当在文件元数据中添加生成合成内容属性信息、传播平台名称或者编码、内容编号等传播要素信息。',
    point: '平台不是“法外之地”——本条给传播平台设定义务，平台也在被法律规制。'
  },
  {
    id: 'law-bs-10', cat: '部门规章', title: '《人工智能生成合成内容标识办法》第十条', subtitle: '用户声明与禁止恶意删除',
    text: '用户使用网络信息内容传播服务发布生成合成内容的，应当主动声明并使用服务提供者提供的标识功能进行标识。任何组织和个人不得恶意删除、篡改、伪造、隐匿本办法规定的生成合成内容标识，不得为他人实施上述恶意行为提供工具或者服务，不得通过不正当标识手段损害他人合法权益。',
    point: '发布者的主动声明义务在此明确。删标识不止违规，还可能构成不正当竞争。'
  },
  {
    id: 'law-wd-2', cat: '部门规章', title: '《微短剧发展管理办法》第二条', subtitle: '微短剧定义与适用范围',
    text: '本办法所称微短剧，是指单集时长少于二十分钟，主题主线明确、故事情节连续完整、人物角色突出的剧集。在中华人民共和国境内，通过互联网站、互联网应用程序和分发平台、广播电视频道和专区、互联网电视、交互式网络电视（IPTV）、有线电视等播出渠道，以电视机、手机、平板、电脑、公共电子屏、智能（可穿戴）和车载设备等为接收终端，面向公众播出的微短剧，适用本办法。',
    point: '“单集少于 20 分钟”是本办法的适用门槛。'
  },
  {
    id: 'law-wd-3', cat: '部门规章', title: '《微短剧发展管理办法》第三条', subtitle: '创作播出基本要求',
    text: '微短剧的创作和播出应当遵守宪法、法律和行政法规。应当坚持正确政治方向、舆论导向、价值取向。应当坚持为人民服务、为社会主义服务，把社会效益放在首位、社会效益和经济效益相统一。应当尊重原创，保护著作权，公平竞争，规范发展。',
    point: '“尊重原创、保护著作权”被写入总则性条款。'
  },
  {
    id: 'law-wd-10', cat: '部门规章', title: '《微短剧发展管理办法》第十条', subtitle: '知识产权保护',
    text: '与微短剧有关的知识产权受法律保护，任何组织和个人不得侵犯。从事微短剧活动的组织和个人应当增强知识产权意识，提高知识产权创造、运用、保护、管理和服务的能力。鼓励行业创新著作权服务模式。会同有关部门健全微短剧有关著作权保护体系。',
    point: '微短剧领域的知识产权保护被单列一条，体现监管重视程度。'
  },
  {
    id: 'law-wd-17', cat: '部门规章', title: '《微短剧发展管理办法》第十七条', subtitle: '分类审核与发行许可',
    text: '拍摄、制作完成的一类微短剧和二类微短剧在播出前应当向省、自治区、直辖市以上人民政府广播电视主管部门申请内容审核和发行许可。审核通过的一类微短剧，由省、自治区、直辖市以上人民政府广播电视主管部门颁发《微短剧发行许可证》。审核通过的二类微短剧，由省、自治区、直辖市人民政府广播电视主管部门颁发批准文件。三类微短剧由符合条件的播出单位履行内容管理职责，进行播前审核并标注节目编号。《微短剧发行许可证》由国务院广播电视主管部门统一印制。二类微短剧批准文件编号规则由国务院广播电视主管部门统一制定。未按本办法规定取得《微短剧发行许可证》、批准文件，以及未经过播出单位审核并标注节目编号的微短剧，不得播出和参加评奖评优。',
    point: '这是“未取得许可即播出”一票否决项的依据。'
  },
  {
    id: 'law-wd-25', cat: '部门规章', title: '《微短剧发展管理办法》第二十五条', subtitle: '禁止内容（11 类）',
    text: '微短剧不得载有下列内容：（一）违反宪法确定的基本原则，煽动抗拒或者破坏宪法、法律、行政法规和规章实施；（二）危害国家统一、主权和领土完整，泄露国家秘密，危害国家安全，损害国家尊严、荣誉和利益，宣扬恐怖主义、极端主义；（三）煽动民族仇恨、民族歧视，侵害民族风俗习惯，歪曲民族历史或者民族历史人物，伤害民族感情，破坏民族团结；（四）诋毁中华优秀传统文化，歪曲、否定革命文化、社会主义先进文化，宣扬文化虚无主义、历史虚无主义，丑化、亵渎英雄烈士事迹和精神；（五）煽动破坏国家宗教政策，宣扬邪教、迷信；（六）侵害未成年人合法权益或者危害未成年人身心健康；（七）侮辱、诽谤他人或者散布他人隐私，损害他人合法权益或者公共利益；（八）宣扬破坏生态环境保护，危害公共健康；（九）宣扬淫秽、赌博、吸毒、拜金主义、奢靡之风，宣扬基于种族、国籍、地域、性别、职业、身心缺陷等理由的歧视，以及其他危害社会公德和违背公序良俗的内容；（十）散布虚假信息，渲染暴力、恐怖，教唆犯罪或者传授犯罪方法，以及其他扰乱社会秩序的内容；（十一）法律、行政法规和规章禁止的其他内容。',
    point: '触碰任一项即构成一票否决，是模拟器第一层的核心依据。'
  },
  {
    id: 'law-wd-34', cat: '部门规章', title: '《微短剧发展管理办法》第三十四条', subtitle: 'AI 微短剧标识义务',
    text: '使用人工智能技术生成、制作的微短剧，制作机构和播出单位应当遵守国家有关规定，并依据有关规定在每集明显位置添加提示标识。',
    point: '本条只写“每集明显位置”——平台把它细化为“片头 3 秒 + 右上角 3 秒 + 75px/70px”，这正是四级传递的典型案例。'
  },
  {
    id: 'law-sp-4', cat: '司法政策', title: '最高法涉人工智能纠纷意见（四）', subtitle: 'AI 换脸拟声、AI 复活逝者',
    text: '依法规制“AI 换脸拟声”“AI 复活逝者”等利用生成式人工智能侵害人格权益的行为。利用生成式人工智能处理特定自然人或者死者的姓名、肖像等，不得违反法律、法规，不得违背公序良俗。除法律另有规定的外，未经自然人同意，利用人工智能处理自然人的姓名、肖像等，生成可识别该自然人的虚拟数字形象并使用、公开，该自然人主张行为人侵害其姓名权、肖像权等人格权益的，人民法院依法予以支持。除法律另有规定的外，未经自然人同意，使用自然人的声音作为训练语料，模仿该自然人的音色、语调和发音风格等生成能够识别该自然人的合成人声，该自然人主张行为人侵害其声音权益的，人民法院依法予以支持。操控生成合成的能够识别特定自然人的虚拟数字形象、声音实施不当行为或者发表不实言论，降低该自然人或者他人社会评价的，人民法院应当依法认定构成对名誉权的侵害。利用人工智能技术擅自制作、使用死者的虚拟数字形象致使死者的姓名、肖像、名誉等受到侵害，死者近亲属依据民法典第九百九十四条的规定请求行为人承担民事责任的，人民法院依法予以支持。',
    point: '这是把民法典“可识别性”标准具体适用于 AI 换脸、AI 拟声的关键司法政策。'
  },
  {
    id: 'law-sp-7', cat: '司法政策', title: '最高法涉人工智能纠纷意见（七）', subtitle: '服务提供者侵权责任',
    text: '审慎认定生成式人工智能服务提供者的侵权责任。生成式人工智能自动生成的内容侵害他人名誉权、隐私权等人格权益，经权利人通知，生成式人工智能服务提供者未及时采取停止生成侵权内容等必要措施的，应当对造成的损害依法承担侵权责任。通知应当包括构成侵权的初步证据及权利人的真实身份信息。网络用户通过输入侵权提示词等方式恶意诱导生成式人工智能生成侵权内容并造成他人损害的，该网络用户应当依法承担侵权责任；经权利人通知，生成式人工智能服务提供者未及时采取停止生成侵权内容、屏蔽相关生成指令等必要措施，权利人依据民法典第一千一百九十五条的规定请求该网络用户、生成式人工智能服务提供者承担民事责任的，人民法院依法予以支持。',
    point: '“输入侵权提示词恶意诱导”的用户也要担责——使用者不能把责任全推给工具。'
  },
  {
    id: 'law-sp-12', cat: '司法政策', title: '最高法涉人工智能纠纷意见（十二）', subtitle: 'AI 侵害知识产权责任认定',
    text: '依法规制涉人工智能侵害知识产权的行为。人工智能生成内容侵害他人著作权的，人民法院应当综合考量人工智能服务类型、行业特点、训练数据来源、各方参与度、采取的必要措施以及获利情况等因素，依法合理认定人工智能开发者、提供者、使用者的责任。人工智能开发者提出不侵权抗辩的，应当责令其提供训练数据来源、训练过程记录、模型运行模式以及科学理论依据等予以佐证。权利人主张人工智能提供者利用算法技术侵害其著作权的，应当提供相关证据。人工智能使用者知道或者应当知道在先作品存在，利用人工智能生成与在先作品实质相似的作品且无合理抗辩理由，在先作品权利人请求其承担侵权责任的，人民法院应予支持。利用人工智能实施侵权假冒、虚假宣传、刷量刷单等行为，侵害他人权利或者构成不正当竞争的，依法承担相应责任。',
    point: '“实质相似 + 知道或应当知道”即可能担责。用 AI 抽卡碰上他人作品，不能以“巧合”当然免责。'
  }
];

/* ==================== 二、法律问答库 ==================== */

const QA = [
  {
    keys: ['著作权', '归谁', '权属', '归属', '版权', '剧本'],
    q: 'AI 写的剧本，著作权归谁？',
    a: '<b>结论：先看约定，无约定再按法定规则。</b><br><br>① <b>能否构成作品</b>：需具备独创性并能以一定形式表现（著作权法 §3）。AI 生成内容若由人主导创作、体现人的个性化选择，可能被认定为作品。<br><br>② <b>归谁</b>：剧本属于文字作品。委托创作按合同约定；无约定则归受托人。属于视听作品中的剧本，作者享有署名权并可单独行使著作权（§17）。<br><br>③ <b>实操建议</b>：与 AI 工具平台、编剧、合作方分别书面约定成果权属、使用范围与收益分配。AI 工具用户协议常约定生成内容权属归平台，务必先看协议。',
    refs: ['law-zp-3', 'law-zp-17', 'law-sp-12']
  },
  {
    keys: ['换脸', '肖像', '明星', '演员', '脸', 'deepfake'],
    q: '用 AI 把演员的脸换到我的短剧里，侵权吗？',
    a: '<b>结论：未经同意，构成侵害肖像权，且有平台拦截风险。</b><br><br>① <b>肖像权</b>：肖像是可被识别的外部形象，不要求完全一致（民法典 §1018）。利用信息技术手段伪造他人肖像，未经同意不得制作、使用、公开（§1019）。<br><br>② <b>司法政策</b>：最高法意见明确，未经同意利用 AI 处理自然人肖像、生成可识别该自然人的虚拟数字形象并使用公开，法院支持侵权主张。<br><br>③ <b>平台侧</b>：抖音“AI 恶搞肖像”、红果“肖像问题”都是重点处置场景，以前置拦截为主。<br><br>④ <b>例外</b>：需取得肖像权人书面许可，且写明“AI 处理”与“商用”范围。商用难以落入合理使用（§1020）。',
    refs: ['law-mf-1018', 'law-mf-1019', 'law-mf-1020', 'law-sp-4']
  },
  {
    keys: ['声音', '配音', '克隆', '拟声', '音色', '盗声'],
    q: 'AI 克隆配音演员的声音做商用，可以吗？',
    a: '<b>结论：不可以，除非取得单独同意。</b><br><br>① <b>法律依据</b>：对自然人声音的保护，参照适用肖像权保护的规定（民法典 §1023）。<br><br>② <b>司法政策</b>：未经同意使用自然人声音作为训练语料，模仿其音色、语调生成可识别的合成人声，法院支持侵害声音权益的主张（最高法意见 §4）。<br><br>③ <b>规章要求</b>：提供人脸、人声等生物识别编辑功能的，应提示使用者告知被编辑个人并取得其<b>单独同意</b>（深度合成规定 §14）。声纹属敏感个人信息（个保法 §28、§29）。<br><br>④ <b>平台侧</b>：抖音“AI 声音侵权”为重点处置场景，未经授权克隆他人声音用于带货、配音会被处置。',
    refs: ['law-mf-1023', 'law-sd-14', 'law-pi-28', 'law-pi-29', 'law-sp-4']
  },
  {
    keys: ['标识', '标注', '水印', 'AI生成', '标记', '提示', '声明'],
    q: 'AI 生成的短剧必须加标识吗？加在哪？',
    a: '<b>结论：必须加，且要显式 + 隐式双轨。</b><br><br>① <b>显式标识</b>：视频应在<b>起始画面和播放周边</b>的适当位置添加显著提示，可在末尾和中间也加（标识办法 §4）。微短剧则要求在<b>每集明显位置</b>添加（微短剧办法 §34）。<br><br>② <b>隐式标识</b>：在文件元数据中添加生成合成内容属性、服务提供者名称或编码、内容编号（标识办法 §5）。<br><br>③ <b>平台细化</b>：抖音要求起始画面 + 播放周边 + 元数据核验；快手小程序要求<b>片头 3 秒动画 + 每集右上角 3 秒，标识尺寸 75px/70px</b>。<br><br>④ <b>禁止删除</b>：任何组织和个人不得删除、篡改、隐匿标识（深度合成规定 §18、标识办法 §10）。',
    refs: ['law-bs-4', 'law-bs-5', 'law-wd-34', 'law-sd-18', 'law-bs-10']
  },
  {
    keys: ['训练', '素材', '数据来源', '抓取', '爬取', '爬虫'],
    q: '用网络上的影视剧片段训练模型，有问题吗？',
    a: '<b>结论：高风险，训练数据必须来源合法。</b><br><br>① <b>规章</b>：应使用具有合法来源的数据，涉及知识产权的不得侵害他人依法享有的知识产权，涉及个人信息的应取得同意（生成式 AI 办法 §7）。<br><br>② <b>著作权</b>：未经许可复制、改编他人作品，落入著作权法 §52 规制范围。<br><br>③ <b>举证</b>：开发者主张不侵权，需提供训练数据来源、训练过程记录、模型运行模式等佐证（最高法意见 §12）。<br><br>④ <b>建议</b>：留存素材授权文件、来源记录、处理日志，这是抗辩的核心证据。',
    refs: ['law-aigc-7', 'law-zp-52', 'law-sp-12']
  },
  {
    keys: ['洗稿', '改编', '魔改', '二创', '二次创作', '搬运'],
    q: '把别人的短剧用 AI 洗稿改编，算侵权吗？',
    a: '<b>结论：构成侵权风险很高。</b><br><br>① <b>著作权</b>：未经许可改编、剽窃他人作品，承担停止侵害、赔偿损失等责任（著作权法 §52 第（四）（五）（六）项）。<br><br>② <b>司法认定</b>：使用者知道或应当知道在先作品存在，利用 AI 生成与在先作品<b>实质相似</b>的作品且无合理抗辩理由，法院支持侵权主张（最高法意见 §12）。<br><br>③ <b>行业自律</b>：《网络视听领域版权保护行业自律公约》第 5 条明确把“AI 批量洗稿、低质搬运、同质化仿制”列为抵制对象。<br><br>④ <b>平台侧</b>：抖音“AI 著作权侵权”专项、红果四类典型案例，均以前置拦截和直接下架处置。',
    refs: ['law-zp-52', 'law-sp-12']
  },
  {
    keys: ['备案', '许可', '审核', '上线', '发行', '播出'],
    q: 'AI 短剧上线前要备案或许可吗？',
    a: '<b>结论：要，按分类分层办理。</b><br><br>① <b>适用门槛</b>：微短剧指单集时长少于 20 分钟的剧集（微短剧办法 §2）。<br><br>② <b>许可要求</b>：一类、二类微短剧播出前须向省级以上广电主管部门申请内容审核和发行许可；三类由符合条件的播出单位播前审核并标注节目编号。未取得的，<b>不得播出和参加评奖评优</b>（§17）。<br><br>③ <b>风险</b>：未取得许可即播出，属于一票否决项。<br><br>④ <b>建议</b>：上线前确认类别归属，备齐许可文件或节目编号。',
    refs: ['law-wd-2', 'law-wd-17']
  },
  {
    keys: ['标签', '勾选', '发布', '必选', '六类'],
    q: '发布时平台要求勾选的标签是什么？',
    a: '<b>结论：6 类必选标签，不选不能发布。</b><br><br>① <b>监管要求</b>：中央网信办指导抖音、快手、腾讯、小红书、B 站等 12 家平台先行先试，提供 6 类"必选标签"：<b>"含有虚构演绎内容""含有 AI 生成内容""含有营销信息""内容为转载""内容为个人观点""无需标注"</b>，并将内容标注设为发布必经环节。<br><br>② <b>对 AI 短剧的影响</b>：几乎必然同时命中"含有 AI 生成内容"和"含有虚构演绎内容"两个标签。<br><br>③ <b>法律依据</b>：发布者应主动声明并使用平台标识功能（标识办法 §10）。<br><br>④ <b>建议</b>：把"勾选标签"作为发布流程的必做步骤写入内部合规清单。',
    refs: ['law-bs-10', 'law-bs-6']
  },
  {
    keys: ['卡通', '动漫', 'IP', '角色', '游戏', '商标', '品牌'],
    q: '用知名卡通形象、游戏角色做 AI 短剧，行不行？',
    a: '<b>结论：无授权即违规，平台直接下架。</b><br><br>① <b>著作权</b>：卡通形象、游戏角色属美术作品，未经许可使用、改编构成侵权（著作权法 §52）。<br><br>② <b>平台案例</b>：红果短剧 2026-04-06 公告曝光四类典型案例——① 擅自使用大众熟知卡通形象（无法提供授权证明）→ 下架；② 违规使用 AI 品牌形象与商标标识 → 两季内容全部下架；③ 盗用游戏原创角色形象（人物设定高度相似）→ 下架；④ AI 生成内容冒用演员形象 → 处置。<br><br>③ <b>建议</b>：四条授权链分别核实——卡通/IP 形象、商标与品牌形象、游戏角色、演员肖像。',
    refs: ['law-zp-52', 'law-sp-12']
  },
  {
    keys: ['死者', '已故', '复活', '去世', '逝者'],
    q: '用 AI"复活"已故演员拍短剧，可以吗？',
    a: '<b>结论：需近亲属同意，否则构成侵权。</b><br><br>① <b>法律依据</b>：死者的姓名、肖像、名誉等受侵害，其配偶、子女、父母有权请求承担民事责任；无上述亲属且父母已死亡，其他近亲属可主张（民法典 §994）。<br><br>② <b>司法政策</b>：擅自制作、使用死者虚拟数字形象致其姓名、肖像、名誉受侵害，近亲属依 §994 请求担责的，法院依法支持（最高法意见 §4）。<br><br>③ <b>建议</b>：取得近亲属书面同意，明确使用范围、期限与商用方式。',
    refs: ['law-mf-994', 'law-sp-4']
  },
  {
    keys: ['未成年', '孩子', '儿童', '青少年'],
    q: '短剧里有未成年人出镜，有额外要求吗？',
    a: '<b>结论：有，属于敏感个人信息与内容双重管控。</b><br><br>① <b>个人信息</b>：不满十四周岁未成年人的个人信息属敏感个人信息（个保法 §28），处理需特定目的、充分必要性与严格保护措施。<br><br>② <b>内容底线</b>：微短剧不得载有侵害未成年人合法权益或危害其身心健康的内容（微短剧办法 §25 第（六）项）。<br><br>③ <b>平台侧</b>：红果短剧已收紧儿童类微短剧审核，2026 年 10 月拦截处置存在儿童负面情节的 AI 剧 253 部。<br><br>④ <b>建议</b>：取得监护人单独同意，内容上避免成人化、猎奇化表达。',
    refs: ['law-pi-28', 'law-wd-25']
  },
  {
    keys: ['工具', '协议', '即梦', '用户协议', '商用授权'],
    q: 'AI 工具的用户协议要注意什么？',
    a: '<b>结论：重点看权属、商用授权、训练使用三条。</b><br><br>① <b>成果权属</b>：协议常约定生成内容权属归平台，或授予平台使用权。<br><br>② <b>商用授权</b>：部分工具免费版禁止商用，商用需付费或单独授权。<br><br>③ <b>训练使用</b>：你的输入与生成内容可能被用于模型训练，涉及商业秘密或未公开剧本时有泄露风险。<br><br>④ <b>法律背景</b>：服务提供者应与使用者签订服务协议明确双方权利义务（生成式 AI 办法 §9）；使用者恶意输入侵权提示词造成损害的，自身也要担责（最高法意见 §7）。<br><br>⑤ <b>建议</b>：签署前把关键条款摘出，作为项目合规档案的一部分。',
    refs: ['law-aigc-9', 'law-aigc-4', 'law-sp-7']
  },
  {
    keys: ['名誉', '诽谤', '丑化', '抹黑', '不实'],
    q: 'AI 生成的剧情让真人形象说坏话，违法吗？',
    a: '<b>结论：可能同时侵害肖像权与名誉权。</b><br><br>① <b>肖像权</b>：利用信息技术手段伪造他人肖像，未经同意不得制作、使用、公开（民法典 §1019）。<br><br>② <b>名誉权</b>：不得以侮辱、诽谤等方式侵害他人名誉权（§1024）。<br><br>③ <b>司法政策</b>：操控生成的虚拟数字形象、声音实施不当行为或发表不实言论，降低他人社会评价的，法院应认定构成对名誉权的侵害（最高法意见 §4）。<br><br>④ <b>平台侧</b>：抖音"AI 恶搞肖像"列为五类重点处置场景之首。',
    refs: ['law-mf-1019', 'law-mf-1024', 'law-sp-4']
  },
  {
    keys: ['投诉', '下架', '通知', '平台责任', '删除'],
    q: '被投诉侵权，平台什么时候要担责？',
    a: '<b>结论：接到合格通知后未及时处理，即对损害扩大部分连带担责。</b><br><br>① <b>通知要件</b>：应包含构成侵权的初步证据及权利人真实身份信息。<br><br>② <b>平台义务</b>：接到通知后应及时转送相关用户，并根据初步证据和服务类型采取必要措施；未及时采取的，对损害扩大部分承担连带责任（民法典 §1195）。<br><br>③ <b>司法政策</b>：生成内容侵害他人名誉权、隐私权等，经通知未及时停止生成的，承担侵权责任（最高法意见 §7）。<br><br>④ <b>反向风险</b>：权利人错误通知造成损害的，也要承担侵权责任。',
    refs: ['law-mf-1195', 'law-sp-7', 'law-bs-6']
  }
];

/* ==================== 三、合规体检追问流程 ==================== */

const QUIZ = [
  {
    id: 'q1',
    title: '你使用的素材主要来自哪里？',
    desc: '这一题决定训练数据与著作权风险。',
    multi: true,
    options: [
      { id: 'q1-own', label: '自己拍摄 / 完全原创', level: 0, hint: '无第三方素材', refs: [] },
      { id: 'q1-film', label: '影视剧、小说、动漫等已有作品', level: 2, hint: '需授权，否则涉著作权', refs: ['law-zp-52', 'law-aigc-7'] },
      { id: 'q1-star', label: '明星 / 演员的照片或声音', level: 1, hint: '涉及肖像权、声音权益', refs: ['law-mf-1019', 'law-mf-1023'] },
      { id: 'q1-cartoon', label: '卡通形象、游戏角色、品牌商标', level: 2, hint: '红果四类重点处置对象', refs: ['law-zp-52'] },
      { id: 'q1-web', label: '公开网络图片 / 爬取数据', level: 3, hint: '来源合法性存疑', refs: ['law-aigc-7', 'law-pi-13'] }
    ]
  },
  {
    id: 'q2',
    title: '内容中是否涉及真实自然人？',
    desc: '肖像、声音、姓名，任一涉及都要评估人格权风险。',
    multi: true,
    options: [
      { id: 'q2-none', label: '不涉及真人，全为虚构角色', level: 0, hint: '人格权风险低', refs: [] },
      { id: 'q2-face', label: '使用真人照片 / 换脸 / 生成数字形象', level: 1, hint: '需书面许可，写明 AI 处理与商用', refs: ['law-mf-1018', 'law-mf-1019', 'law-sp-4'] },
      { id: 'q2-voice', label: '克隆或模仿真人声音', level: 1, hint: '需单独同意', refs: ['law-mf-1023', 'law-sd-14', 'law-pi-29'] },
      { id: 'q2-dead', label: '涉及已故人物', level: 2, hint: '需近亲属同意', refs: ['law-mf-994', 'law-sp-4'] },
      { id: 'q2-minor', label: '涉及未成年人', level: 2, hint: '敏感个人信息 + 内容双重管控', refs: ['law-pi-28', 'law-wd-25'] }
    ]
  },
  {
    id: 'q3',
    title: '你是否已取得相应授权？',
    desc: '这是区分「一票否决」与「需整改」的关键。',
    multi: false,
    options: [
      { id: 'q3-full', label: '已取得全部书面授权', level: 0, hint: '请留存授权文件备查', refs: [] },
      { id: 'q3-part', label: '部分取得，或仅有口头同意', level: 2, hint: '举证不足，争议中处于不利地位', refs: ['law-sp-12', 'law-aigc-7'] },
      { id: 'q3-none', label: '未取得任何授权', level: 1, hint: '未经同意使用即构成侵权', refs: ['law-mf-1019', 'law-sp-4'] },
      { id: 'q3-unknown', label: '不清楚 / 没核查过', level: 2, hint: '建议立即补做授权链核查', refs: ['law-aigc-7'] }
    ]
  },
  {
    id: 'q4',
    title: '你的内容计划如何发布？',
    desc: '发布方式决定备案许可与平台审核要求。',
    multi: true,
    options: [
      { id: 'q4-test', label: '仅内部测试，不对外发布', level: 0, hint: '合规门槛最低', refs: [] },
      { id: 'q4-free', label: '免费发布到公开平台', level: 2, hint: '需完成标识与标签', refs: ['law-bs-4', 'law-wd-34'] },
      { id: 'q4-paid', label: '付费分账 / 会员解锁', level: 2, hint: '涉备案许可与平台分账规则', refs: ['law-wd-17'] },
      { id: 'q4-ad', label: '广告植入 / 品牌定制 / 直播带货', level: 2, hint: '叠加广告法与电商合规要求', refs: ['law-zp-52'] },
      { id: 'q4-oversea', label: '出海发行', level: 2, hint: '需评估目标地法律', refs: [] }
    ]
  },
  {
    id: 'q5',
    title: '备案与许可办理情况如何？',
    desc: '微短剧分类审核是硬性要求（办法 §17）。',
    multi: false,
    options: [
      { id: 'q5-done', label: '已取得发行许可证 / 批准文件 / 节目编号', level: 0, hint: '符合办法 §17', refs: ['law-wd-17'] },
      { id: 'q5-progress', label: '正在办理中', level: 2, hint: '未取得前不得播出', refs: ['law-wd-17'] },
      { id: 'q5-notyet', label: '尚未办理', level: 1, hint: '未取得许可即播出属一票否决项', refs: ['law-wd-17'] },
      { id: 'q5-na', label: '不适用（仅内部测试）', level: 0, hint: '', refs: [] }
    ]
  },
  {
    id: 'q6',
    title: 'AI 标识与平台标签的落实情况？',
    desc: '显式标识、隐式标识、平台必选标签，三项都要看。',
    multi: true,
    options: [
      { id: 'q6-show', label: '已添加显式标识（起始画面 / 每集明显位置）', level: 0, hint: '符合标识办法 §4、微短剧办法 §34', refs: ['law-bs-4', 'law-wd-34'] },
      { id: 'q6-hide', label: '已写入隐式标识（元数据）', level: 0, hint: '符合标识办法 §5', refs: ['law-bs-5'] },
      { id: 'q6-tag', label: '发布时已勾选平台必选标签', level: 0, hint: '6 类必选标签，不选不能发布', refs: ['law-bs-10'] },
      { id: 'q6-no', label: '都还没做', level: 2, hint: '平台审核大概率拦截', refs: ['law-bs-4', 'law-bs-6'] },
      { id: 'q6-remove', label: '曾经去水印 / 删除 AI 标记', level: 1, hint: '禁止删除、篡改、隐匿标识', refs: ['law-sd-18', 'law-bs-10'] }
    ]
  },
  {
    id: 'q7',
    title: '内容本身是否触碰禁止性规定？',
    desc: '微短剧办法 §25 列明 11 类禁止内容。',
    multi: false,
    options: [
      { id: 'q7-clean', label: '已逐项自查，未触碰', level: 0, hint: '建议留存自查记录', refs: [] },
      { id: 'q7-unsure', label: '未做过系统自查', level: 2, hint: '建议对照 11 类逐项核验', refs: ['law-wd-25'] },
      { id: 'q7-touch', label: '存在可能触碰的情形', level: 1, hint: '触碰即构成一票否决项', refs: ['law-wd-25'] }
    ]
  }
];

/* ==================== 四、通用工具 ==================== */

function $(id) { return document.getElementById(id); }

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toast(msg) {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  void el.offsetWidth;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => { el.hidden = true; }, 260);
  }, 1900);
}

/* ==================== 五、合规体检 ==================== */

const quizState = { answers: {}, index: 0 };

function hasAnswer(q) {
  const a = quizState.answers[q.id];
  return !!(a && a.length);
}

function renderQuiz() {
  const q = QUIZ[quizState.index];
  if (!q) return;

  const stepEl = $('q-step');
  const typeEl = $('q-type');
  const titleEl = $('q-title');
  const descEl = $('q-desc');
  const optEl = $('options');
  const barEl = $('bar');
  const prevBtn = $('prev');
  const nextBtn = $('next');
  const cardEl = $('quiz-card');
  const resultEl = $('result');

  if (cardEl) cardEl.style.display = '';
  if (resultEl) { resultEl.hidden = true; resultEl.innerHTML = ''; }

  if (stepEl) stepEl.textContent = `第 ${quizState.index + 1} / ${QUIZ.length} 题`;
  if (typeEl) typeEl.textContent = q.multi ? '可多选' : '单选';
  titleEl.textContent = q.title;
  descEl.textContent = q.desc;

  const picked = quizState.answers[q.id] || [];
  optEl.innerHTML = q.options.map(o => {
    const on = picked.indexOf(o.id) > -1;
    return `
      <button class="option${on ? ' picked' : ''}" data-opt="${esc(o.id)}" type="button">
        <span class="opt-check"></span>
        <span class="opt-label">${esc(o.label)}</span>
        ${o.hint ? `<span class="opt-hint">${esc(o.hint)}</span>` : ''}
      </button>`;
  }).join('');

  optEl.querySelectorAll('.option').forEach(btn => {
    btn.addEventListener('click', () => handlePick(q, btn.dataset.opt));
  });

  if (barEl) {
    const pct = ((quizState.index + (hasAnswer(q) ? 1 : 0)) / QUIZ.length) * 100;
    barEl.style.width = pct + '%';
  }

  if (prevBtn) prevBtn.hidden = quizState.index === 0;

  if (nextBtn) {
    if (q.multi) {
      nextBtn.hidden = false;
      nextBtn.disabled = !hasAnswer(q);
      nextBtn.textContent = quizState.index === QUIZ.length - 1 ? '查看体检结果 →' : '下一题 →';
    } else {
      nextBtn.hidden = true;
    }
  }
}

function handlePick(q, optId) {
  if (!quizState.answers[q.id]) quizState.answers[q.id] = [];
  const arr = quizState.answers[q.id];

  if (q.multi) {
    const i = arr.indexOf(optId);
    if (i > -1) arr.splice(i, 1); else arr.push(optId);
    renderQuiz();
    return;
  }

  // 单选：先高亮，短暂延迟后自动前进
  arr.length = 0;
  arr.push(optId);
  renderQuiz();

  const optEl = $('options');
  if (optEl) {
    const btn = optEl.querySelector(`[data-opt="${optId}"]`);
    if (btn) btn.classList.add('just-picked');
  }

  setTimeout(() => goNext(), 280);
}

function goNext() {
  const q = QUIZ[quizState.index];
  if (!q) return;

  if (!hasAnswer(q)) { toast('请先选择一个选项'); return; }

  quizState.index++;
  if (quizState.index >= QUIZ.length) {
    showResult();
  } else {
    renderQuiz();
  }
}

function goPrev() {
  if (quizState.index === 0) return;
  quizState.index--;
  renderQuiz();
}

function collectHits() {
  const lv1 = [], lv2 = [], lv3 = [];
  const refs = new Set();

  QUIZ.forEach(q => {
    const picked = quizState.answers[q.id] || [];
    picked.forEach(pid => {
      const o = q.options.find(x => x.id === pid);
      if (!o) return;
      const rec = { q: q.title, o };
      if (o.level === 1) lv1.push(rec);
      else if (o.level === 2) lv2.push(rec);
      else if (o.level === 3) lv3.push(rec);
      (o.refs || []).forEach(r => refs.add(r));
    });
  });

  return { lv1, lv2, lv3, refs: Array.from(refs) };
}

function levelInfo(lv1, lv2, lv3) {
  if (lv1.length) return {
    level: '高风险 · 不建议推进', cls: 'lv-high',
    conclusion: '你勾选的做法触及法律或部门规章的明确禁止性规定，属于一票否决项。',
    advice: '应先停止该做法，从根本上调整方案，而不是靠补授权或补标识来规避。展开下方依据可查看具体条文。'
  };
  if (lv2.length) return {
    level: '中高风险 · 需整改后推进', cls: 'lv-mid',
    conclusion: '存在明确可识别的合规瑕疵，不必然违法，但平台拦截、限流、下架的概率很高。',
    advice: '逐项补齐授权、标识、备案、标签后再上线。对制作方而言，平台准入的实际约束力强于诉讼。'
  };
  if (lv3.length) return {
    level: '中风险 · 建议补强', cls: 'lv-mid',
    conclusion: '未发现硬性违规，但存在可被追溯的瑕疵（如数据来源证明、权属约定）。',
    advice: '补齐证据链：素材授权文件、训练数据来源记录、权属约定、自查留痕。'
  };
  return {
    level: '低风险 · 符合规范要求', cls: 'lv-low',
    conclusion: '你勾选的做法未发现阻断性风险，已落实关键合规动作。',
    advice: '继续按平台规则完成标识与标签流程即可推进，同时留存全部合规记录备查。'
  };
}

function showResult() {
  const { lv1, lv2, lv3, refs } = collectHits();
  const resultEl = $('result');
  const cardEl = $('quiz-card');
  if (!resultEl) return;

  const info = levelInfo(lv1, lv2, lv3);

  const groups = [
    { name: '触碰禁止性规定 / 硬性违规', items: lv1 },
    { name: '需整改事项', items: lv2 },
    { name: '可追溯瑕疵', items: lv3 }
  ].filter(g => g.items.length);

  resultEl.innerHTML = `
    <div class="result-head ${info.cls}">
      <div class="result-level">${esc(info.level)}</div>
      <div class="result-sub">共 ${lv1.length + lv2.length + lv3.length} 项需关注</div>
    </div>
    <p class="result-conclusion">${esc(info.conclusion)}</p>
    <p class="result-advice"><b>整改建议：</b>${esc(info.advice)}</p>

    ${groups.map(g => `
      <div class="result-group">
        <h4>${esc(g.name)}</h4>
        <ul>
          ${g.items.map(it => `<li><b>${esc(it.o.label)}</b>（${esc(it.q)}）${it.o.hint ? ' —— ' + esc(it.o.hint) : ''}</li>`).join('')}
        </ul>
      </div>
    `).join('')}

    ${refs.length ? `
      <div class="result-group">
        <h4>法律与平台规则依据（点击查看条文原文）</h4>
        <div class="ref-chips">
          ${refs.map(r => {
            const law = LAWS.find(x => x.id === r);
            return law ? `<button class="ref-chip" data-law="${esc(r)}" type="button">${esc(law.title)}</button>` : '';
          }).join('')}
        </div>
      </div>` : ''}

    <div class="result-actions">
      <button id="btn-print" class="primary" type="button">导出 PDF 报告</button>
      <button id="btn-txt" class="ghost" type="button">下载 TXT 备份</button>
      <button id="btn-again" class="ghost" type="button">重新体检</button>
    </div>
  `;

  resultEl.hidden = false;
  if (cardEl) cardEl.style.display = 'none';

  resultEl.querySelectorAll('.ref-chip').forEach(b => {
    b.addEventListener('click', () => openLaw(b.dataset.law));
  });
  $('btn-print').addEventListener('click', exportPDF);
  $('btn-txt').addEventListener('click', exportTXT);
  $('btn-again').addEventListener('click', resetQuiz);

  resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetQuiz() {
  quizState.answers = {};
  quizState.index = 0;
  const cardEl = $('quiz-card');
  const resultEl = $('result');
  if (cardEl) cardEl.style.display = '';
  if (resultEl) { resultEl.hidden = true; resultEl.innerHTML = ''; }
  renderQuiz();
  toast('已重新开始体检');
}

function buildReportText() {
  const { lv1, lv2, lv3, refs } = collectHits();
  const info = levelInfo(lv1, lv2, lv3);
  const now = new Date();
  const p = n => String(n).padStart(2, '0');
  const stamp = `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())} ${p(now.getHours())}:${p(now.getMinutes())}`;
  const L = [];

  L.push('AI 短剧合规决策模拟器 · 合规体检报告');
  L.push('生成时间：' + stamp);
  L.push('='.repeat(54), '');
  L.push('【风险结论】' + info.level);
  L.push('【结论说明】' + info.conclusion);
  L.push('【整改建议】' + info.advice, '');

  L.push('【逐项作答】');
  QUIZ.forEach((q, i) => {
    const picked = (quizState.answers[q.id] || []).map(pid => {
      const o = q.options.find(x => x.id === pid);
      return o ? o.label : pid;
    });
    L.push(`${i + 1}. ${q.title}`);
    L.push('   答：' + (picked.length ? picked.join('、') : '未作答'));
  });
  L.push('');

  if (lv1.length) {
    L.push('【触碰禁止性规定】');
    lv1.forEach(it => L.push('  · ' + it.o.label + (it.o.hint ? ' —— ' + it.o.hint : '')));
    L.push('');
  }
  if (lv2.length) {
    L.push('【需整改事项】');
    lv2.forEach(it => L.push('  · ' + it.o.label + (it.o.hint ? ' —— ' + it.o.hint : '')));
    L.push('');
  }
  if (lv3.length) {
    L.push('【可追溯瑕疵】');
    lv3.forEach(it => L.push('  · ' + it.o.label + (it.o.hint ? ' —— ' + it.o.hint : '')));
    L.push('');
  }

  if (refs.length) {
    L.push('【法律与规章依据】');
    refs.forEach((r, i) => {
      const law = LAWS.find(x => x.id === r);
      if (!law) return;
      L.push(`${i + 1}) ${law.title}　${law.subtitle || ''}`);
      L.push('   条文：' + law.text);
      if (law.point) L.push('   要点：' + law.point);
      L.push('');
    });
  }

  L.push('='.repeat(54));
  L.push('检索截止：2026 年 12 月 16 日');
  L.push('免责声明：本工具为课程作业成果，内容基于公开法律法规、部门规章、行业规范与平台规则的检索整理，仅供学习研究与合规自查参考，不构成法律意见。');

  return L.join('\n');
}

function exportPDF() {
  const el = $('print-report');
  if (!el) { toast('未找到打印容器'); return; }
  el.innerHTML = '<pre class="print-pre">' + esc(buildReportText()) + '</pre>';
  toast('正在调起打印，请选择「另存为 PDF」');
  setTimeout(() => { window.print(); }, 320);
}

function exportTXT() {
  const text = buildReportText();
  const blob = new Blob(['\ufeff' + text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const now = new Date();
  const p = n => String(n).padStart(2, '0');
  a.href = url;
  a.download = `AI短剧合规体检报告_${now.getFullYear()}${p(now.getMonth() + 1)}${p(now.getDate())}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  toast('TXT 报告已下载');
}

/* ==================== 六、法律问答 ==================== */

function scoreQA(qa, query) {
  const q = String(query || '').toLowerCase().replace(/\s+/g, '');
  if (!q) return 0;
  let score = 0;
  qa.keys.forEach(k => {
    if (q.indexOf(k.toLowerCase()) > -1) score += k.length;
  });
  if (qa.q.toLowerCase().indexOf(q) > -1) score += 6;
  return score;
}

function askQuestion(query) {
  const ansEl = $('qa-answer');
  if (!ansEl) return;
  const text = String(query || '').trim();
  if (!text) { toast('请输入问题'); return; }

  const scored = QA
    .map(qa => ({ qa, s: scoreQA(qa, text) }))
    .filter(x => x.s > 0)
    .sort((a, b) => b.s - a.s);

  if (!scored.length) {
    ansEl.innerHTML = `
      <h3>未匹配到相关条目</h3>
      <p class="ans-text">建议换个说法，或直接点击上方常见问题。也可以到「③ 法条速查」按主题浏览全部条文原文。</p>`;
    ansEl.hidden = false;
    return;
  }

  const top = scored.slice(0, 2);
  ansEl.innerHTML = top.map(({ qa }) => `
    <div class="qa-item">
      <h3>${esc(qa.q)}</h3>
      <div class="ans-text">${qa.a}</div>
      <div class="ref-chips">
        ${qa.refs.map(r => {
          const law = LAWS.find(x => x.id === r);
          return law ? `<button class="ref-chip" data-law="${esc(r)}" type="button">${esc(law.title)}</button>` : '';
        }).join('')}
      </div>
    </div>
  `).join('');

  ansEl.hidden = false;
  ansEl.querySelectorAll('.ref-chip').forEach(b => {
    b.addEventListener('click', () => openLaw(b.dataset.law));
  });
}

function initQA() {
  const hotEl = $('qa-hot');
  const inputEl = $('qa-input');
  const btnEl = $('qa-btn');
  if (!hotEl) return;

  hotEl.innerHTML = QA.slice(0, 6).map((qa, i) =>
    `<button class="chip" data-i="${i}" type="button">${esc(qa.q)}</button>`
  ).join('');

  hotEl.querySelectorAll('.chip').forEach(b => {
    b.addEventListener('click', () => {
      const qa = QA[Number(b.dataset.i)];
      if (inputEl) inputEl.value = qa.q;
      askQuestion(qa.q);
    });
  });

  if (btnEl) btnEl.addEventListener('click', () => askQuestion(inputEl ? inputEl.value : ''));
  if (inputEl) {
    inputEl.addEventListener('keydown', e => {
      if (e.key === 'Enter') askQuestion(inputEl.value);
    });
  }
}

/* ==================== 七、法条速查 ==================== */

function initLaws() {
  const listEl = $('law-list');
  if (!listEl) return;

  const cats = ['全部', '法律', '部门规章', '司法政策'];
  listEl.innerHTML = `
    <div class="law-filter">
      ${cats.map((c, i) => `<button class="filter-btn${i === 0 ? ' active' : ''}" data-cat="${esc(c)}" type="button">${esc(c)}</button>`).join('')}
    </div>
    <div class="law-grid" id="law-grid"></div>
  `;

  renderLawGrid('全部');

  listEl.querySelectorAll('.filter-btn').forEach(b => {
    b.addEventListener('click', () => {
      listEl.querySelectorAll('.filter-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      renderLawGrid(b.dataset.cat);
    });
  });
}

function renderLawGrid(cat) {
  const grid = $('law-grid');
  if (!grid) return;
  const items = cat === '全部' ? LAWS : LAWS.filter(l => l.cat === cat);

  grid.innerHTML = items.map(l => `
    <button class="law-card" data-law="${esc(l.id)}" type="button">
      <span class="law-cat">${esc(l.cat)}</span>
      <span class="law-title">${esc(l.title)}</span>
      <span class="law-sub">${esc(l.subtitle || '')}</span>
    </button>
  `).join('');

  grid.querySelectorAll('.law-card').forEach(b => {
    b.addEventListener('click', () => openLaw(b.dataset.law));
  });
}

function openLaw(lawId) {
  const law = LAWS.find(x => x.id === lawId);
  if (!law) return;

  switchTab('law');

  const detailEl = $('law-detail');
  if (!detailEl) return;

  detailEl.innerHTML = `
    <button class="detail-close" id="detail-close" type="button">关闭 ✕</button>
    <span class="law-cat">${esc(law.cat)}</span>
    <h3>${esc(law.title)}</h3>
    <p class="law-sub-detail">${esc(law.subtitle || '')}</p>
    <div class="law-body">${esc(law.text)}</div>
    ${law.point ? `<div class="law-point"><b>要点解读</b>${esc(law.point)}</div>` : ''}
  `;
  detailEl.hidden = false;

  const cb = $('detail-close');
  if (cb) cb.addEventListener('click', () => {
    detailEl.hidden = true;
    detailEl.innerHTML = '';
  });

  setTimeout(() => {
    detailEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 60);
}

/* ==================== 八、Tab 切换 ==================== */

function switchTab(name) {
  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === name);
  });
  document.querySelectorAll('.panel').forEach(p => {
    p.classList.toggle('active', p.id === name);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initTabs() {
  document.querySelectorAll('.tab').forEach(t => {
    t.addEventListener('click', () => switchTab(t.dataset.tab));
  });
}

/* ==================== 九、启动 ==================== */

function bootstrap() {
  initTabs();
  renderQuiz();
  initQA();
  initLaws();

  const prevBtn = $('prev');
  const nextBtn = $('next');
  if (prevBtn) prevBtn.addEventListener('click', goPrev);
  if (nextBtn) nextBtn.addEventListener('click', goNext);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

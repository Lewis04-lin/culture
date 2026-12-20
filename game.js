/* 职场送礼指北 · 根本没有这样的galgame — 游戏引擎与完整脚本 */
(function () {
  'use strict';

  var IMG = 'assets/scene/';
  var SAVE_KEY = 'giftgame_save_v1';

  /* ---------- 图鉴数据 ---------- */
  var CODEX = [
    { id: 'c1', cat: '礼仪', tier: 2, title: '香水与鲜花的语境', text: '在法国，送香水给异性可能带暧昧含义；菊花多用于墓地与诸圣节，不宜随意送人。同一件礼物在不同文化语境里含义不同——并非所有法国人都在意。' },
    { id: 'c2', cat: '礼仪', tier: 2, title: '颜色与送礼语境', text: '巴西：紫色关联悲伤、黄色关联绝望；日本忌绿色与 4/9。颜色含义因文化而异，同一颜色在不同文化里可能完全相反。' },
    { id: 'c3', cat: '礼仪', tier: 3, title: '花卉禁忌：传统≠现代制度', text: '菊花在日本与法国都与丧葬相关，白百合亦需谨慎。传统习俗讲寓意，现代公司制度讲规定——两者不是一回事。' },
    { id: 'c4', cat: '礼仪', tier: 2, title: '门槛与花枝奇偶', text: '俄罗斯/东欧有「不隔门槛递礼」的说法（门槛冒犯家神）；东欧奇数花枝喜庆、偶数用于葬礼。现代年轻人多不在意，长辈仍讲究——因地、因代而异。' },
    { id: 'c5', cat: '职场', tier: 1, title: '旅行归来的伴手礼', text: '出差或旅行归来给同事带小伴手礼，是较常见的职场习惯。但「怎么分、给谁」因公司、团队、地区而异。' },
    { id: 'c6', cat: '职场', tier: 2, title: '只送上级易被误读', text: '在不熟悉的公司文化里，公开场合只给上级送礼、忽略平级，容易被读成「站队」。规则要放进关系里看。' },
    { id: 'c7', cat: '职场', tier: 1, title: '递礼的礼数与时机', text: '双手递上、附谦辞是常见礼数；但礼数要服从场合。会议中打断递礼，比「隔桌推礼」更失礼。' },
    { id: 'c8', cat: '职场', tier: 4, title: '德国人拒绝就是不礼貌？', text: '以偏概全。Stefan 最终接受了小饼干——拒绝的原因可能是太贵重、不想欠人情或公司规定。个案不可当普遍规则。' },
    { id: 'c9', cat: '职场', tier: 3, title: '企业收礼制度≠情商', text: '许多公司严格限制收受客户或供应商礼物的价值。「不收不给面子」是特定关系逻辑，不能凌驾于合规制度之上。' },
    { id: 'c10', cat: '语言', tier: 1, title: '递礼谦辞「つまらないものですが」', text: '字面是「一点不成样子的东西」，即中文的「一点小意思，不成敬意」。是自谦表达，不是真的贬低礼物。' },
    { id: 'c11', cat: '语言', tier: 2, title: '「先看看对方和场合吧」', text: '小林葵的口头禅。真正的跨文化能力是元技能：把具体的人与场合纳入判断，而不是套用任何公式。' },
    { id: 'c12', cat: '节日', tier: 3, title: '中元·岁暮与传统送礼', text: '日本有中元（夏季）与岁暮（年末）送礼习俗，属于传统人情往来；这与现代公司的收礼合规制度是两回事，不可混为一谈。' },
    { id: 'c13', cat: '职场', tier: 2, title: '右手递接的普遍礼仪', text: '穆斯林、印度、中东、东南亚、西非等地习惯用右手递接物品，左手递礼被视为不洁或冒犯。属常见习惯，但具体程度因地区与个人而异。' },
    { id: 'c14', cat: '礼仪', tier: 4, title: '探病避免盆栽与 13 枝花', text: '日本探病避免送根部盆栽（「根付く」联想久病缠身）；欧美避 13 枝花。此类说法流传广但依据参差，属个案与民俗，勿当硬规则。' }
  ];
  var TIER_LABEL = { 1: '①通行做法', 2: '②因地而异', 3: '③传统≠制度', 4: '④个案·勿推广' };

  /* ---------- 完整脚本 ---------- */
  var STORY = {
    prologue: [
      { narr: '落地窗，咖啡机咕噜作响。今天是你入职日本某外企的第一天。你怀里抱着一盒家乡特产，计划「雨露均沾」。' },
      { os: '入职第一天，先把关系搞熟！中国经验第一条——见面礼，人情嘛，越热乎越好！' },
      { img: 'kobayashi_smile', role: '小林葵', expr: '温和礼貌微笑', orig: 'お疲れ様です！林さん、ようこそ。', text: '「辛苦了！林，欢迎加入。」（她递来一杯咖啡，笑意温和）' },
      { img: 'kobayashi_smile', role: '小林葵', expr: '温和礼貌微笑', text: '「同事们来自不同的国家，可能大家性格差别比较大。不过——今天你可以先凭感觉来。」' },
      { img: 'sato_neutral', role: '佐藤部长', expr: '面无表情', orig: '……あ、林くん。よろしく。', text: '「啊，林。请多关照。」（从咖啡机旁抬头，目光扫过你怀里的盒子，短促地）' },
      { os: '完了！部长脸好冷！是不是嫌我带东西了？——其实[面无表情]的他只是在思考今天行程。' },
      { img: 'camille_eyes_shine', role: 'Camille', expr: '眼睛发亮、惊喜', orig: 'Oh~！Quelle odeur délicieuse~！C\'est très chic~！', text: '「哦~这香味太迷人了~！」「太有格调了~！」（戏剧性地捂住胸口）你、你带来的吗？真有格调呢~' },
      { choice: { key: 'K1', prompt: '你要怎么分这盒特产？', options: [
        { k: 'A', text: '见人就发！热情地把特产塞给每一个路过的同事，「尝尝尝尝！」', next: 'prologue_A' },
        { k: 'B', text: '只按「日本规矩」郑重送给佐藤部长，对平级同事点头示意就好。', next: 'prologue_B' },
        { k: 'C', text: '问小林葵「这里一般怎么分享比较自然？」', next: 'prologue_C' }
      ] } }
    ],
    prologue_A: [
      { narr: '你旋风式发完。有人笑着接了，也有人（Stefan）后退半步，盯着被塞过来的盒子如同盯一个流程外的异常项。' },
      { img: 'stefan_frown', role: 'Stefan', expr: '皱眉', orig: 'Das ist nicht prozesskonform.', text: '「这不符合流程。」（小声）……我不太习惯。' },
      { os: '不是吧，热情也有错？——先看到的是尴尬，不是道理。' },
      { img: 'kobayashi_smile', role: '小林葵', expr: '温和礼貌微笑', orig: 'まず、相手と場面を見てみましょう', text: '「或许可以注意一下场合？」热心是好的，但「递给谁、怎么递」，也要看对方和场合哟。' },
      { culture: { title: '序章 · 茶水间的特产', blocks: [
        { h: '刚才发生了什么', b: '你在茶水间第一次面对「要不要递礼物、递给谁」的问题。' },
        { h: '文化知识', b: '职场分享讲究自然与场合（层级①常见习惯）；「只送上级」易被误读为站队（层级②因企业而异）。', tier: 2 },
        { h: '跨文化提醒', b: '热情不是错，但先花三秒看看「这是谁、在什么场合」。' }
      ], next: 'ch1' } }
    ],
    prologue_B: [
      { img: 'sato_polite_smile', role: '佐藤部长', expr: '礼貌微笑', orig: '…まあ、結構ですけど', text: '「嘛，不客气倒也不用……」（略显意外）' },
      { narr: '你双手郑重奉上。而当你转身要走，几个平级同事的目光停留在你空掉的盒子上——你突然成了「只朝上送礼」的那个人。' },
      { os: '规矩没错啊，怎么气氛怪怪的？' },
      { culture: { title: '序章 · 茶水间的特产', blocks: [
        { h: '刚才发生了什么', b: '你按「日本规矩」只把特产送给了佐藤部长，平级同事的目光让你意识到气氛不对。' },
        { h: '文化知识', b: '按规矩执行没有错，但只给上级、忽略平级，在不熟悉的公司文化里容易被读成「站队」。规则也要放进关系里看（层级②）。', tier: 2 },
        { h: '跨文化提醒', b: '热情不是错，但先花三秒看看「这是谁、在什么场合」。' }
      ], next: 'ch1' } }
    ],
    prologue_C: [
      { narr: '你拦住小林葵：' },
      { me: '葵姐，这盒子……在这儿一般怎么分比较自然？' },
      { img: 'kobayashi_thinking', role: '小林葵', expr: '思考', orig: 'まず、相手と場面を見てみましょう', text: '「或许可以注意一下场合？」嗯——茶水间嘛，放桌上大家一起拿，就很自然；想特别感谢谁，找个合适的时机单独说一句就好。' },
      { narr: '你若有所思地点点头，把盒子放在公共桌上，附了张手写小卡：「请大家尝尝，来自我的家乡。」' },
      { img: 'sato_polite_smile', role: '佐藤部长', expr: '礼貌微笑', orig: 'ありがとう', text: '「谢谢。」（自然拿了一块）' },
      { culture: { title: '序章 · 茶水间的特产', blocks: [
        { h: '刚才发生了什么', b: '你先问了小林葵，把特产放到公共桌上自然分享。' },
        { h: '文化知识', b: '把「分享」变成公共、自然的形式，既照顾关系也避开「只送一人」的尴尬。判断力来自读场合，不是背公式（层级②）。', tier: 2 },
        { h: '跨文化提醒', b: '热情不是错，但先花三秒看看「这是谁、在什么场合」。' }
      ], next: 'ch1' } }
    ],

    ch1: [
      { chapter: { num: 'CHAPTER 01', name: '出差归来 · 伴手礼怎么分', place: '办公区 · 午后' } },
      { narr: '♪「叮——」电梯门开。你从大阪出差归来，手里一盒精致的和果子伴手礼（omiyage）。组的五位同事抬头。' },
      { os: '出差回来带伴手礼，日本职场的常识！我可是做足了功课——等等，给谁呢？' },
      { img: 'kobayashi_smile', role: '小林葵', expr: '温和礼貌微笑', orig: 'お帰りなさい！大変だった？', text: '「欢迎回来！辛苦了吧？」她注意到你手里的盒子，「或许可以注意一下场合？」' },
      { choice: { key: 'K2', prompt: '这盒和果子，你怎么分？', options: [
        { k: 'A', text: '挑最贵的一块，单独郑重地送给「关系最近」的佐藤部长；剩下的随意分。', next: 'ch1_A' },
        { k: 'B', text: '全组每人一份一模一样的，绝不单独给任何人，连葵姐也不给。', next: 'ch1_B' },
        { k: 'C', text: '全组统一放公共区一起分享；另外私下单独感谢替你顶了活的葵姐，附一句家常感谢。', next: 'ch1_C' }
      ] } }
    ],
    ch1_A: [
      { narr: '你走到佐藤面前、双手奉上最贵的那块。' },
      { img: 'sato_polite_smile', role: '佐藤部长', expr: '礼貌微笑', orig: 'ありがとう。…でも、どうして私だけ？', text: '「谢谢……不过，为什么只给我？」（眼神掠过其他同事）' },
      { narr: '空气凝固。Lucas 的笑容僵在脸上；Stefan 低声「Das ist nicht prozesskonform」；Ivan 挑眉不语。' },
      { os: '糟糕，好像把气氛搞成了「献礼」……' },
      { culture: { title: '第一章 · 伴手礼怎么分', blocks: [
        { h: '刚才发生了什么', b: '你在公共场合只把最好的一块送给了佐藤部长，同事们都尴尬了。' },
        { h: '文化知识', b: '公共场合只送一人、且明显是「最好的」，容易被解读为特殊关系或站队。同事的尴尬是真实反应，不是你想多了（层级②）。', tier: 2 },
        { h: '跨文化提醒', b: '公共的归公共，私下的归私下；感谢要落到具体的人，别让规矩替你说话。' }
      ], next: 'ch2a' } }
    ],
    ch1_B: [
      { narr: '你把和果子切成完全均等的份，一人一盒，一丝不苟，连葵姐也「公事公办」。' },
      { img: 'lucas_confused', role: 'Lucas', expr: '困惑、数盒子', text: 'Hmm... 这很…公平？可是有点像发文件，哈哈。（小声）Que legal...? 语气里没了热情。' },
      { img: 'camille_serious', role: 'Camille', expr: '突然严肃', text: '「哦~太『正确』了，正确到…没有温度呢。」（叹气）' },
      { os: '我明明一点错都没有啊！' },
      { culture: { title: '第一章 · 伴手礼怎么分', blocks: [
        { h: '刚才发生了什么', b: '你把伴手礼绝对平均地分给了每个人，连小林葵也一视同仁。' },
        { h: '文化知识', b: '按规矩做到绝对平均没有错，但关系是「具体的人」。完全抹平差异，会让感谢失去对象、让细心变成流程。规则是底线，不是全部（层级②）。', tier: 2 },
        { h: '跨文化提醒', b: '公共的归公共，私下的归私下；感谢要落到具体的人，别让规矩替你说话。' }
      ], next: 'ch2a' } }
    ],
    ch1_C: [
      { narr: '你把和果子放在公共区，附一张小卡：「大阪的伴手礼，大家一起尝~」。然后趁茶水间没人，你把一小袋单独递给小林葵：' },
      { me: '葵姐，这几天帮我顶了客户的活，这袋是特意给你留的，谢谢你。' },
      { img: 'kobayashi_nod', role: '小林葵', expr: '理解与赞许', orig: '気を遣ってくれたんだね。ありがとう', text: '「你还特意惦记着我呀，谢谢。」（微微一愣，随即眼里漾开笑，轻轻收下）' },
      { img: 'sato_polite_smile', role: '佐藤部长', expr: '礼貌微笑', flash: 'sato_neutral', orig: 'みんなで分ける、いいね', text: '「大家一起分，挺好。」（[面无表情]转身时其实在满意地思考）' },
      { culture: { title: '第一章 · 伴手礼怎么分', blocks: [
        { h: '刚才发生了什么', b: '你公共分享 + 私下单独感谢，两件事分开做了。' },
        { h: '文化知识', b: '公共分享照顾「场合」，私下单独感谢照顾「关系」——两件事分开做，就都成立了（层级②）。旅行归来带伴手礼是较常见的职场习惯（层级①）。', tier: 2 },
        { h: '跨文化提醒', b: '公共的归公共，私下的归私下；感谢要落到具体的人，别让规矩替你说话。' }
      ], next: 'ch2a' } }
    ],

    ch2a: [
      { chapter: { num: 'CHAPTER 02', name: '会议递礼 & Stefan 的谢礼', place: '会议室 / 茶水间' } },
      { narr: '长桌。佐藤部长[严肃]正在主持。你要把一份资料和小礼品递给他，隔着一张宽大的会议桌。' },
      { os: '东西得递过去。怎么递？——我脑子里同时冒出三套方案。' },
      { img: 'sato_serious', role: '佐藤部长', expr: '严肃', orig: '…では、次の議題へ。', text: '「那么，进入下一个议题。」（低头看资料）' },
      { choice: { key: 'K3', prompt: '你怎么把东西递给佐藤？', options: [
        { k: 'A', text: '隔着桌子，伸手把礼品推过去，「佐藤部长，一点小意思~」', next: 'ch2a_A' },
        { k: 'B', text: '起身绕过会议桌，走到佐藤面前，双手递上 + 深鞠躬 + 谦辞，正式完成礼仪。', next: 'ch2a_B' },
        { k: 'C', text: '不在会议中打断，先记下；散会后单独找佐藤，双手递上，简短一句谦辞。', next: 'ch2a_C' }
      ] } }
    ],
    ch2a_A: [
      { narr: '你伸手一推，礼品在光滑桌面上滑了半米，停在佐藤手边。' },
      { img: 'sato_displeased', role: '佐藤部长', expr: '不太满意', orig: '…机上のものは、あとで。', text: '「桌上的，等会儿再说。」（眉头微蹙，并未伸手）' },
      { os: '他皱眉了！完了完了——等等，葵姐说过，皱眉也可能是他正在专注、觉得被打断……' },
      { culture: { title: '第二章 A · 会议室递礼', blocks: [
        { h: '刚才发生了什么', b: '你隔着会议桌把礼品推了过去，佐藤没有伸手，会议被打断。' },
        { h: '文化知识', b: '很多文化里隔桌推递物品显得随意；但真正的问题不在「礼数」，而在「场合」。表情≠判断（层级①）。', tier: 1 },
        { h: '跨文化提醒', b: '一个表情、一句拒绝，未必是你以为的意思——先问一句为什么。' }
      ], next: 'ch2b' } }
    ],
    ch2a_B: [
      { narr: '你起身绕过大半个会议室，双手奉上，深深鞠躬：「つまらないものですが」。全场目光聚拢。会议硬生生停了三秒。' },
      { img: 'sato_awkward', role: '佐藤部长', expr: '尴尬', orig: '…林くん、会議中です。', text: '「林，现在是在开会。」（声音不大，但空气冻住）' },
      { os: '我礼仪做对了啊！！为什么反而更尴尬……' },
      { culture: { title: '第二章 A · 会议室递礼', blocks: [
        { h: '刚才发生了什么', b: '你在会议进行中绕到佐藤面前完成全套礼仪，被打断的会议让双方都不自在。' },
        { h: '文化知识', b: '礼仪动作本身没错，但用错了时机。参会者被打断、老板当众被迫「表演收礼」——规则要服从场合（层级②）。', tier: 2 },
        { h: '跨文化提醒', b: '一个表情、一句拒绝，未必是你以为的意思——先问一句为什么。' }
      ], next: 'ch2b' } }
    ],
    ch2a_C: [
      { narr: '你把东西轻轻放在手边，没有起身。会议结束，人群散去。你走到佐藤桌前。' },
      { me: '佐藤部长，打扰了。这是刚才说的资料，还有……「つまらないものですが」（双手递上，微微欠身）' },
      { img: 'sato_polite_smile', role: '佐藤部长', expr: '礼貌微笑', flash: 'sato_neutral', orig: 'あ、どうも。落ち着いて対応したね', text: '「啊，谢谢。你应对得挺沉稳。」（[面无表情]地低头翻看——其实在赞许，表情继续当烟雾弹）' },
      { culture: { title: '第二章 A · 会议室递礼', blocks: [
        { h: '刚才发生了什么', b: '你没打断会议，散会后单独双手递上并附谦辞。' },
        { h: '文化知识', b: '同样的双手 + 谦辞，放在「会后单独」这个场合，就从尴尬变成得体。变的不是礼数，是时机（层级①）。', tier: 1 },
        { h: '跨文化提醒', b: '一个表情、一句拒绝，未必是你以为的意思——先问一句为什么。' }
      ], next: 'ch2b' } }
    ],

    ch2b: [
      { narr: 'Stefan 帮你改了一整晚的方案。你想送一支好笔答谢。' },
      { os: '人家帮了大忙，一支笔不过分吧？中国经验：礼多人不怪！' },
      { img: 'stefan_serious', role: 'Stefan', expr: '认真、公式化', orig: 'Danke.', text: '「谢谢。」（接过笔，端详，公式化地点头）嗯，收到。' },
      { narr: '五分钟后，他偶然听到你说「那支笔是特意为你买的顶级货」。' },
      { img: 'stefan_shock', role: 'Stefan', expr: '震惊（瞳孔地震）', orig: 'Zu teuer!!', text: '「太贵了！！」（像被烫到一样把笔放回桌上，双手在胸前交叉）Das... 不能接受。' },
      { os: '哎？收了又退，这不就是客气嘛——' },
      { img: 'stefan_refusal', role: 'Stefan', expr: '严肃拒绝', orig: 'Nein. Nein, danke.', text: '「不。我真的不能收。不用了，谢谢。」' },
      { narr: '♪（空气里飘过一丝尴尬的风）' },
      { choice: { key: 'K4', prompt: 'Stefan 坚决不收，你怎么办？', options: [
        { k: 'A', text: '中国式热情：反复劝。「收下嘛！一枝笔而已，别客气！」', next: 'ch2b_A' },
        { k: 'B', text: '「我查过啦，德国文化里拒绝收礼才是不礼貌的，你就收下吧！」', next: 'ch2b_B' },
        { k: 'C', text: '停手，先问原因：「是太贵重了吗？还是有别的顾虑？」', next: 'ch2b_C' }
      ] } }
    ],
    ch2b_A: [
      { narr: '你第三次把笔塞过去。' },
      { img: 'stefan_awkward', role: 'Stefan', expr: '尴尬、后退', text: '「Nein! 请不要——」（他把笔推回，声音提高）我说不能收就是不能收！' },
      { me: '哎呀拿着拿着！' },
      { img: 'stefan_refusal', role: 'Stefan', expr: '严肃拒绝', orig: 'Bitte hören Sie auf!', text: '「请停下！」（脸涨红，转身快步离开，茶水间只剩尴尬的你和那支笔）' },
      { os: '……我只是想谢谢他啊。' },
      { culture: { title: '第二章 B · Stefan 的谢礼', blocks: [
        { h: '刚才发生了什么', b: '你把 Stefan 的认真拒绝当成客套，反复劝说，最后他愤然离开。' },
        { h: '文化知识', b: '把拒绝一律当客套，会把对方的「认真拒绝」逼成「当面冲突」。这里没有礼仪问题，只有「没听见对方的『不』」（层级④）。', tier: 4 },
        { h: '跨文化提醒', b: '拒绝未必是客套，也未必是冒犯——先问一句为什么。' }
      ], next: 'ch3' } }
    ],
    ch2b_B: [
      { narr: '你搬出「德国人拒绝不礼貌」的规则。' },
      { img: 'stefan_frown', role: 'Stefan', expr: '皱眉', orig: 'Das ist nicht prozesskonform.', text: '「所以，你的意思是——因为我是德国人，就该违反我的意愿收下？这不符合流程。」（他把规则原样奉还）你查到的，是刻板印象，不是我。' },
      { os: '我明明是「按规矩」啊……' },
      { culture: { title: '第二章 B · Stefan 的谢礼', blocks: [
        { h: '刚才发生了什么', b: '你用「德国文化如何」的规则去施压 Stefan，他把规则原样奉还。' },
        { h: '文化知识', b: '把「某国文化如何」当成作用于具体个人的指令，本身就是一种新的冒犯。规则是理解工具，不是说服武器（层级④）。', tier: 4 },
        { h: '跨文化提醒', b: '一条「文化规则」永远不能代替眼前这个人的话。' }
      ], next: 'ch3' } }
    ],
    ch2b_C: [
      { narr: '你收回手，把笔放在桌上，语气放软。' },
      { me: '等一下，Stefan。你拒绝，是因为它太贵了吗？还是有别的顾虑？我想听懂，而不是劝你。' },
      { img: 'stefan_thinking', role: 'Stefan', expr: '思考、放松', text: '（愣了一下，肩膀放松）……是的。太贵了。而且——（他认真地看着你）我不喜欢欠人情。收到这么贵的东西，我会一直想着怎么还，这让我有压力。' },
      { me: '原来如此。那我换成一杯咖啡，或者我们自己做的饼干，行吗？不为还人情，就是「谢谢你今晚」的意思。' },
      { img: 'stefan_accept', role: 'Stefan', expr: '礼貌微笑、欣然接受', orig: 'Das ist vernünftig.', text: '「这很合理。」（郑重地收下你递来的小饼干）这个，我可以收。谢谢你的——「听懂」。' },
      { culture: { title: '第二章 B · Stefan 的谢礼', blocks: [
        { h: '刚才发生了什么', b: '你停手问原因，Stefan 说出了真实顾虑；换成小饼干后他欣然接受。' },
        { h: '文化知识', b: '拒绝有时是「太贵重/不想欠人情」，未必是客套也未必是文化规则。注意——Stefan 最终接受了，所以「德国人一定拒绝」同样是错的（层级④）。', tier: 4 },
        { h: '跨文化提醒', b: '拒绝未必是客套，也未必是冒犯——先问一句为什么；一条文化规则永远不能代替眼前这个人的话。' }
      ], next: 'ch3' } }
    ],

    ch3: [
      { chapter: { num: 'CHAPTER 03', name: '礼物还是利益输送', place: '办公室 · 傍晚，人已散尽' } },
      { narr: '夕阳斜照。供应商的陈经理笑眯眯地凑到你工位旁，飞快地把一个厚厚的信封塞进你抽屉。' },
      { img: 'chen_fawning', role: '陈经理', expr: '谄笑、讨好', text: '「林先生，项目上的事，还请您多关照。一点心意，咱们之间不用客气。」（压低声音）就咱俩知道。' },
      { os: '厚厚一沓……他说「不用客气」，这就是人情往来吧？不收，是不是太不给面子了？' },
      { narr: '小林葵今天请假。佐藤部长在开视频会。办公室只剩你一个人。手机震动——公司合规手册弹窗：《关于收受客户及供应商礼品的暂行规定》。' },
      { os: '这一次，该由你自己做决定了！' },
      { choice: { key: 'K5', prompt: '你怎么处理这个信封？', options: [
        { k: 'A', text: '中国式直觉：收下。「人家一片心意，不收就是不给面子，以后不好合作。」关上抽屉。', next: 'ch3_A' },
        { k: 'B', text: '机械照条款：当场冷冷推回去，「公司规定不能收」，然后转身下班。', next: 'ch3_B' },
        { k: 'C', text: '当场礼貌婉拒并说明合规要求；事后主动报备、留下书面记录，并引导对方走正式渠道。', next: 'ch3_C' }
      ] } }
    ],
    ch3_A: [
      { narr: '你把信封塞进抽屉深处。陈经理满意地走了。' },
      { narr: '♪（几天后）画面转红：合规弹窗盖满全屏。' },
      { img: 'sato_serious', role: '佐藤部长', expr: '严肃', orig: 'これは、贈収賄です。林くん、説明してください。', text: '「这是行贿受贿。林，请解释。」（声音冰冷）' },
      { os: '我只是……不想不给面子啊……' },
      { culture: { title: '第三章 · 礼物还是利益输送', blocks: [
        { h: '刚才发生了什么', b: '你收下了厚礼且未申报，几天后合规弹窗盖满全屏。' },
        { h: '文化知识', b: '外企合规红线不因「文化差异」「人情心意」而变通。关键不是收到多贵，而是收了、且未申报（层级③）。', tier: 3 },
        { h: '跨文化提醒', b: '心意可以跨文化，合规不能打折；拒绝之后，记得留痕。' }
      ], next: 'ENDING' } }
    ],
    ch3_B: [
      { narr: '你生硬地把信封推回，扔下一句「公司规定不能收」，转身就走。' },
      { img: 'chen_standard', role: '陈经理', expr: '标准照', text: '（尴尬地收回信封）林先生，这……' },
      { narr: '你自己也心里打鼓：这样算处理完了吗？一周后合规抽查，这笔「未申报的接触」被翻出来。虽然你没收，但因为没报告、没留痕，仍被记了一次警示。' },
      { culture: { title: '第三章 · 礼物还是利益输送', blocks: [
        { h: '刚才发生了什么', b: '你拒绝了你以为的「人情」，但没有报告、没有留痕。' },
        { h: '文化知识', b: '拒绝做对了，但流程没走完。合规的精髓是「可追溯」——拒收也要记录和报备，保护的是你自己（层级③）。', tier: 3 },
        { h: '跨文化提醒', b: '心意可以跨文化，合规不能打折；拒绝之后，记得留痕。' }
      ], next: 'ENDING' } }
    ],
    ch3_C: [
      { narr: '你站起身，语气平稳但坚定。' },
      { me: '陈经理，谢谢您的心意。但公司有明确的合规规定，这样的礼品我不能收——不是不给您面子，是我必须保护我们双方的合作。（把信封轻轻推回）如果您有需要沟通的事项，欢迎走正式的商务渠道，我很乐意配合。' },
      { img: 'chen_admire', role: '陈经理', expr: '尴尬转为佩服', text: '「林先生，您这话说得敞亮。」（收回信封）' },
      { narr: '你回到工位，打开邮件，给佐藤部长和合规部门发了一封简短的报备：时间、人物、事项、处理结果，抄送留痕。' },
      { img: 'sato_polite_smile', role: '佐藤部长', expr: '礼貌微笑', flash: 'sato_neutral', orig: '迅速な対応で、立派です', text: '（邮件回复）「应对迅速，做得漂亮。」（[面无表情]地敲下回车——他满意时，依然是这张脸）' },
      { culture: { title: '第三章 · 礼物还是利益输送', blocks: [
        { h: '刚才发生了什么', b: '你礼貌婉拒 + 说明合规 + 事后主动报备留痕，引导对方走正式渠道。' },
        { h: '文化知识', b: '真正的判断力，是同时看见「对方的面子」和「制度的边界」。报备不是打小报告，是职业保护（层级③）。', tier: 3 },
        { h: '跨文化提醒', b: '心意可以跨文化，合规不能打折；拒绝之后，记得留痕——保护对方，也保护自己。' }
      ], next: 'ENDING' } }
    ]
  };

  /* ---------- 状态 ---------- */
  var S = {
    codex: {}, node: 'prologue', idx: 0,
    lastNode: 'prologue', lastIdx: 0
  };

  /* ---------- DOM ---------- */
  function $(id) { return document.getElementById(id); }
  var el = {
    scene: $('scene'), scenePh: $('scenePh'), phRole: $('phRole'), phExpr: $('phExpr'),
    bubble: $('bubble'), dialogue: $('dialogue'), name: $('name'), expr: $('expr'),
    orig: $('orig'), text: $('text'), nextTip: $('nextTip'),
    choice: $('choice'), floatLayer: $('floatLayer'), chapter: $('chapter'),
    modal: $('modal'), modalTitle: $('modalTitle'), modalContent: $('modalContent'), modalActions: $('modalActions'),
    title: $('titleScreen'), btnNew: $('btnNew'), btnContinue: $('btnContinue'), btnCodex: $('btnCodex'),
    codexScreen: $('codexScreen'), codexTabs: $('codexTabs'), codexGrid: $('codexGrid'), btnCodexBack: $('btnCodexBack'),
    ending: $('endingScreen'), endingImg: $('endingImg'), endingTitle: $('endingTitle'),
    endingText: $('endingText'), endingActions: $('endingActions')
  };
  var stub = { classList: { add: function () {}, remove: function () {}, toggle: function () {} }, addEventListener: function () {}, style: {} };
  ['bubble', 'codexScreen', 'codexTabs', 'codexGrid', 'btnCodex', 'btnCodexBack'].forEach(function (k) { if (!el[k]) el[k] = stub; });

  var typeTimer = null, typing = false, fullText = '', chapterTimer = null, flashTimers = [];

  /* ---------- 显示工具 ---------- */
  function showScene(imgName, role, expr, flashName) {
    clearFlash();
    if (!imgName) return;
    el.scenePh.classList.add('hidden');
    el.scene.style.opacity = '0';
    var probe = new Image();
    probe.onload = function () {
      el.scene.src = IMG + imgName + '.jpeg';
      el.scene.style.opacity = '1';
      if (role) { el.phRole.textContent = role; el.phExpr.textContent = expr || ''; }
      if (flashName) {
        flashTimers.push(setTimeout(function () {
          el.scene.style.opacity = '0';
          setTimeout(function () { el.scene.src = IMG + flashName + '.jpeg'; el.scene.style.opacity = '1'; }, 60);
        }, 120));
        flashTimers.push(setTimeout(function () {
          el.scene.style.opacity = '0';
          setTimeout(function () { el.scene.src = IMG + imgName + '.jpeg'; el.scene.style.opacity = '1'; }, 60);
        }, 520));
      }
    };
    probe.onerror = function () {
      el.scenePh.classList.remove('hidden');
      el.scenePh.style.background = '';
      el.phRole.textContent = role || '';
      el.phExpr.textContent = expr || '';
      el.scene.style.opacity = '0';
    };
    probe.src = IMG + imgName + '.jpeg';
  }
  function clearFlash() { flashTimers.forEach(clearTimeout); flashTimers = []; }

  function showDialogue(step) {
    el.choice.classList.add('hidden');
    el.bubble.classList.add('hidden');
    el.dialogue.classList.remove('hidden');
    el.name.textContent = step.me ? '我' : (step.role || '');
    el.expr.textContent = step.expr || '';
    el.expr.classList.toggle('hidden', !step.expr);
    el.orig.textContent = step.orig || '';
    fullText = step.text || '';
    typeText(fullText);
    el.nextTip.textContent = '▼ 点击继续';
  }
  function typeText(full) {
    clearInterval(typeTimer);
    typing = true;
    var i = 0;
    el.text.textContent = '';
    typeTimer = setInterval(function () {
      i++;
      el.text.textContent = full.slice(0, i);
      if (i >= full.length) { clearInterval(typeTimer); typing = false; }
    }, 28);
  }
  function finishTyping() { clearInterval(typeTimer); typing = false; el.text.textContent = fullText; }

  function showChoice(choice) {
    el.dialogue.classList.remove('hidden');
    el.name.textContent = '选择';
    el.expr.classList.add('hidden');
    el.orig.textContent = '';
    el.text.textContent = choice.prompt;
    el.nextTip.textContent = '请选择你的应对';
    el.choice.innerHTML = '';
    choice.options.forEach(function (opt, i) {
      var b = document.createElement('button');
      b.innerHTML = '<span class="badge">' + opt.k + '</span><span>' + opt.text + '</span>';
      b.style.animation = 'fadeIn .3s ' + (i * 0.1) + 's both';
      b.addEventListener('click', function () { pickChoice(choice.key, opt); });
      el.choice.appendChild(b);
    });
    el.choice.classList.remove('hidden');
  }
  function showBubble(b) {
    el.bubble.classList.remove('hidden');
    el.bubble.onclick = function () {
      el.bubble.classList.add('hidden');
      S.codex[b.codex] = true;
      save();
      var item = CODEX.filter(function (c) { return c.id === b.codex; })[0];
      el.modalTitle.textContent = '文化图鉴 · ' + (item ? item.title : '新条目');
      el.modalContent.innerHTML = '<div class="culture-block"><h4>▸ 听听 ' + b.role + ' 怎么说</h4><p>' + b.text + '</p></div>' +
        (item ? '<div class="culture-block"><h4>▸ 图鉴条目 <span class="tier t' + item.tier + '">' + TIER_LABEL[item.tier] + '</span></h4><p>' + item.text + '</p></div>' : '');
      el.modalActions.innerHTML = '<button id="bubbleOk">明白了（图鉴 +1）</button>';
      $('bubbleOk').onclick = function () { el.modal.classList.add('hidden'); };
      el.modal.classList.remove('hidden');
      toast('文化图鉴 +1');
    };
  }

  function showChapter(ch) {
    clearTimeout(chapterTimer);
    el.chapter.innerHTML = '<div class="ch-num">' + ch.num + '</div><div class="ch-line"></div>' +
      '<div class="ch-name">' + ch.name + '</div><div class="ch-place">' + ch.place + '</div>';
    el.chapter.classList.remove('hidden');
    el.chapter.onclick = function () { el.chapter.classList.add('hidden'); nextStep(); };
    chapterTimer = setTimeout(function () { el.chapter.classList.add('hidden'); nextStep(); }, 1800);
  }
  function showCulture(c) {
    el.modalTitle.textContent = c.title;
    el.modalContent.innerHTML = c.blocks.map(function (b) {
      var tierHtml = b.tier ? ' <span class="tier t' + b.tier + '">' + TIER_LABEL[b.tier] + '</span>' : '';
      var body = b.b;
      if (/\[中国\]|\[日本\]/.test(body)) {
        var parts = body.split(/\[(中国|日本)\]/);
        body = '<div class="compare"><div><strong>中国</strong><br>' + (parts[1] || '').trim() + '</div><div><strong>日本</strong><br>' + (parts[3] || '').trim() + '</div></div>';
      }
      return '<div class="culture-block"><h4>▸ ' + b.h + tierHtml + '</h4><p>' + body + '</p></div>';
    }).join('');
    el.modalActions.innerHTML = '<button id="modalOk">明白了</button>';
    $('modalOk').onclick = function () { el.modal.classList.add('hidden'); runNode(c.next); };
    el.modal.classList.remove('hidden');
  }
  function toast(msg) {
    var d = document.createElement('div');
    d.className = 'float-num good';
    d.style.top = '30%';
    d.textContent = msg;
    el.floatLayer.appendChild(d);
    setTimeout(function () { d.remove(); }, 1000);
  }

  /* ---------- 选择推进（纯剧情，无数值结算） ---------- */
  function pickChoice(key, opt) {
    el.choice.classList.add('hidden');
    save();
    setTimeout(function () { runNode(opt.next); }, 460);
  }

  /* ---------- 流程控制 ---------- */
  function runNode(id) {
    if (id === 'ENDING') { showEnding(); return; }
    S.node = id; S.idx = 0;
    S.lastNode = id; S.lastIdx = 0;
    save();
    nextStep();
  }
  function nextStep() {
    var steps = STORY[S.node];
    if (!steps) { return; }
    if (S.idx >= steps.length) { if (S.node === 'ENDING') return; runNode(afterNode(S.node)); return; }
    var step = steps[S.idx++];
    S.lastIdx = S.idx;
    save();
    handleStep(step);
  }
  function afterNode() { return 'ENDING'; }

  function handleStep(step) {
    if (step.narr || step.os) {
      showScene('office_empty', '', '');
      el.dialogue.classList.remove('hidden');
      el.choice.classList.add('hidden');
      el.bubble.classList.add('hidden');
      el.name.textContent = step.narr ? '旁白' : '我（内心）';
      el.expr.classList.add('hidden');
      el.orig.textContent = '';
      showDialogue({ text: step.narr || step.os });
      el.name.textContent = step.narr ? '旁白' : '我（内心）';
      return;
    }
    if (step.me) {
      el.dialogue.classList.remove('hidden');
      el.choice.classList.add('hidden');
      el.bubble.classList.add('hidden');
      showDialogue({ me: true, text: step.me });
      return;
    }
    if (step.img) {
      showScene(step.img, step.role, step.expr, step.flash);
      showDialogue(step);
      return;
    }
    if (step.bubble) { showBubble(step.bubble); nextStep(); return; }
    if (step.choice) { showChoice(step.choice); return; }
    if (step.chapter) { showChapter(step.chapter); return; }
    if (step.culture) { runNode(step.culture.next); return; }
  }

  function showEnding() {
    el.scene.style.opacity = '0';
    el.dialogue.classList.add('hidden');
    el.choice.classList.add('hidden');
    el.bubble.classList.add('hidden');
    el.endingImg.src = IMG + 'kobayashi_nod.jpeg';
    el.endingTitle.classList.add('hidden');
    el.endingText.textContent = '真是职场艰难又愉快的职场一日啊！辛苦你了。';
    el.endingActions.innerHTML = '';
    var b1 = document.createElement('button');
    b1.textContent = '重新开始';
    b1.onclick = function () { el.ending.classList.add('hidden'); newGame(); };
    el.endingActions.appendChild(b1);
    el.ending.classList.remove('hidden');
    localStorage.removeItem(SAVE_KEY);
  }

  /* ---------- 图鉴界面 ---------- */
  var currentCat = '全部';
  function openCodex() {
    el.title.classList.add('hidden');
    el.codexScreen.classList.remove('hidden');
    renderCodex();
  }
  function renderCodex() {
    var cats = ['全部', '礼仪', '语言', '职场', '节日'];
    el.codexTabs.innerHTML = '';
    cats.forEach(function (cat) {
      var b = document.createElement('button');
      b.textContent = cat;
      if (cat === currentCat) b.className = 'on';
      b.onclick = function () { currentCat = cat; renderCodex(); };
      el.codexTabs.appendChild(b);
    });
    el.codexGrid.innerHTML = '';
    CODEX.filter(function (c) { return currentCat === '全部' || c.cat === currentCat; }).forEach(function (c) {
      var d = document.createElement('div');
      if (!S.codex[c.id]) {
        d.className = 'codex-card locked'; d.textContent = '???';
      } else {
        d.className = 'codex-card';
        d.innerHTML = '<span class="tier t' + c.tier + '">' + TIER_LABEL[c.tier] + '</span>' +
          '<h3>' + c.title + '</h3><p>' + c.text + '</p>';
      }
      el.codexGrid.appendChild(d);
    });
  }

  /* ---------- 存档 ---------- */
  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        node: S.node, idx: S.idx, codex: S.codex,
        lastNode: S.lastNode, lastIdx: S.lastIdx
      }));
      el.btnContinue.classList.remove('hidden');
    } catch (e) {}
  }
  function load() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      var d = JSON.parse(raw);
      S.node = d.node; S.idx = d.idx; S.codex = d.codex || {};
      S.lastNode = d.lastNode || 'prologue'; S.lastIdx = d.lastIdx || 0;
      return true;
    } catch (e) { return false; }
  }

  /* ---------- 开始 / 重置 ---------- */
  function newGame() {
    S = { codex: {}, node: 'prologue', idx: 0, lastNode: 'prologue', lastIdx: 0 };
    el.title.classList.add('hidden');
    el.codexScreen.classList.add('hidden');
    el.ending.classList.add('hidden');
    el.modal.classList.add('hidden');
    el.chapter.classList.add('hidden');
    el.dialogue.classList.remove('hidden');
    runNode('prologue');
  }
  function continueGame() {
    if (!load()) { newGame(); return; }
    el.title.classList.add('hidden');
    el.ending.classList.add('hidden');
    el.chapter.classList.add('hidden');
    el.modal.classList.add('hidden');
    el.dialogue.classList.remove('hidden');
    if (S.node === 'ENDING') { showEnding(); return; }
    var steps = STORY[S.node] || [];
    if (S.idx > 0 && steps[S.idx - 1] && steps[S.idx - 1].img) {
      var prev = steps[S.idx - 1];
      showScene(prev.img, prev.role, prev.expr);
    }
    nextStep();
  }

  /* ---------- 事件绑定 ---------- */
  el.dialogue.addEventListener('click', function () {
    if (typing) { finishTyping(); return; }
    nextStep();
  });
  el.dialogue.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.dialogue.click(); }
  });
  el.btnNew.addEventListener('click', newGame);
  el.btnContinue.addEventListener('click', continueGame);
  if (el.btnCodex) el.btnCodex.addEventListener('click', openCodex);
  if (el.btnCodexBack) el.btnCodexBack.addEventListener('click', function () {
    el.codexScreen.classList.add('hidden');
    el.title.classList.remove('hidden');
  });

  /* ---------- 初始 ---------- */
  showScene('sato_standard', '佐藤部长', '标准人物照');
  if (localStorage.getItem(SAVE_KEY)) el.btnContinue.classList.remove('hidden');
  window.__giftgame = { S: S, newGame: newGame, CODEX: CODEX, STORY: STORY, showEnding: showEnding };
})();

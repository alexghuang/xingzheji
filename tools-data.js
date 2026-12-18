/**
 * 行者记 (xingzheji.com) 工具矩阵与社交矩阵配置文件 (v2.0 宋式线描器物图标版)
 * 日后新增微工具时，只需在 TOOLS_DATA 数组中添加一条记录，并升级 sw.js 版本号即可。
 */

const CATEGORIES_DATA = [
  { id: 'all', label: '全部宝物' },
  { id: 'english', label: '研习 · 英语' },
  { id: 'folk', label: '岁时 · 民俗' },
  { id: 'healing', label: '清心 · 疗愈' },
  { id: 'creation', label: '文房 · 创作' }
];

const TOOLS_DATA = [
  {
    id: 'echoflow',
    name: 'EchoFlow 多语言声波复读机',
    category: 'english',
    status: '已上线',
    statusType: 'live',
    url: 'https://echoflow.xingzheji.com',
    // 宋式线描：声波韵律与古琴意象
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M3 12h2l2-5 3 10 3-8 2 6 2-3h4"/><path d="M4 19h16"/></svg>',
    description: '免字幕自动按停顿断句，支持智能留白跟读与难句收藏导出',
    tags: ['免字幕断句', '影子跟读神器', '离线可用']
  },
  {
    id: 'knowledge-card',
    name: '小红书 & 公众号知识卡片',
    category: 'creation',
    status: '已上线',
    statusType: 'live',
    url: 'https://card.xingzheji.com',
    // 宋式线描：卷轴与折页信笺
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M8 9h7M8 13h7M8 17h4"/></svg>',
    description: '一键生成 3:4 小红书竖图与防裁切公众号封面，自动高亮核心词伙',
    tags: ['爆款排版', '高清原图']
  },
  {
    id: 'worry-pavilion',
    name: '行者解忧馆',
    category: 'healing',
    status: '新上线',
    statusType: 'new',
    url: 'https://jieyou.xingzheji.com',
    // 宋式线描：六角宫灯与暖烛
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2v2M7 7l5-3 5 3M7 7h10l1 9H6l1-9z"/><path d="M9 16l3 3 3-3M12 19v3M12 10v3"/></svg>',
    description: '忘忧小炉燃尽焦虑、解忧签、4-7-8 颂钵呼吸光球，2分钟平复内耗',
    tags: ['忘忧小炉', '解忧签', '白噪音']
  },
  {
    id: 'lunar-almanac',
    name: '传家老黄历',
    category: 'folk',
    status: '即将上线',
    statusType: 'soon',
    url: '',
    // 宋式线描：线装历书与节气圆月
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 2v4M16 2v4M4 9h16"/><circle cx="12" cy="14.5" r="2.5"/></svg>',
    description: '红金喜庆与宋代水墨双主题，超大字号查农历宜忌、语音播报与良缘择吉',
    tags: ['适老超大字', '良缘择吉']
  },
  {
    id: 'poetry-naming',
    name: '新中式诗词取名帖',
    category: 'folk',
    status: '即将上线',
    statusType: 'soon',
    url: '',
    // 宋式线描：狼毫毛笔与墨砚
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 3 21l.5-4.5L17 3z"/><path d="M14 6l4 4"/></svg>',
    description: '融合诗经楚辞典故、平仄音律与生辰五行，一键生成竖版水墨篆印取名帖',
    tags: ['诗经楚辞', '水墨取名帖']
  }
];

const SOCIAL_MODALS_DATA = {
  xiaohongshu: {
    id: 'xiaohongshu',
    // 宋式线描：线装手记册页
    btnIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    btnLabel: '小红书：胡思乱想的行者',
    title: '小红书 · 造物手记',
    accountName: '胡思乱想的行者',
    copyable: true,
    tipText: '记录独立开发日常与微工具使用技巧，点击下方按钮复制账号名，或长按识别二维码。',
    qrSrc: './images/xhs-qr.png',
    qrAlt: '小红书二维码'
  },
  wechat: {
    id: 'wechat',
    // 宋式线描：双云笺札记
    btnIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    btnLabel: '微信公众号：胡思乱想的行者',
    title: '微信公众号 · 行者札记',
    accountName: '胡思乱想的行者',
    copyable: true,
    tipText: '新工具首发通知与长文思考沉淀，复制公众号名称搜索或长按识别下方二维码。',
    qrSrc: './images/wechat-qr.png',
    qrAlt: '微信公众号二维码'
  },
  miniprogram: {
    id: 'miniprogram',
    // 宋式线描：方寸掌中器物框
    btnIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    btnLabel: '微信小程序：行者系列',
    title: '微信小程序 · 行者系列',
    accountName: '行者系列',
    copyable: false,
    tipText: '微信扫码即用，无需下载安装，随手开启宋式清雅小工具。',
    qrSrc: './images/mp-qr.png',
    qrAlt: '微信小程序码'
  },
  tea: {
    id: 'tea',
    // 宋式线描：青瓷茶盏与袅袅茶烟
    btnIcon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    btnLabel: '请行者喝杯茶',
    title: '奉茶一盏 · 随喜支持',
    accountName: '',
    copyable: false,
    tipText: '所有工具坚持纯净无扰，无弹窗式广告。若某件小器物恰好帮到了您，欢迎随喜请行者喝杯清茶。',
    qrSrc: './images/tip-qr.png',
    qrAlt: '赞赏码'
  }
};

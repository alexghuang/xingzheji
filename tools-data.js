/**
 * 行者记 (xingzheji.com) 工具矩阵与社交矩阵配置文件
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
    name: 'EchoFlow 英语声波复读机',
    category: 'english',
    status: '已上线',       // 可选值: '已上线' | '新上线' | '筹备中'
    statusType: 'live',     // 样式映射: 'live' (竹青) | 'new' (朱砂红) | 'soon' (淡墨)
    url: 'https://echo.xingzheji.com',
    icon: '🌊',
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
    icon: '📜',
    description: '一键生成 3:4 小红书竖图与防裁切公众号封面，自动高亮核心词伙',
    tags: ['爆款排版', '高清原图']
  },
  {
    id: 'worry-pavilion',
    name: '行者解忧馆',
    category: 'healing',
    status: '新上线',
    statusType: 'new',
    url: 'https://xingzheji.com',
    icon: '🏮',
    description: '焚心炉燃尽焦虑、宋式解忧签、4-7-8 颂钵呼吸光球，2分钟平复内耗',
    tags: ['焚心炉', '宋式解忧签', '白噪音']
  },
  {
    id: 'lunar-almanac',
    name: '传家无广告老黄历',
    category: 'folk',
    status: '筹备中',
    statusType: 'soon',
    url: '',
    icon: '🗓️',
    description: '红金喜庆与宋代水墨双主题，超大字号查农历宜忌、语音播报与良缘择吉',
    tags: ['适老超大字', '良缘择吉']
  },
  {
    id: 'poetry-naming',
    name: '新中式诗词取名帖',
    category: 'folk',
    status: '筹备中',
    statusType: 'soon',
    url: '',
    icon: '✒️',
    description: '融合诗经楚辞典故、平仄音律与生辰五行，一键生成竖版水墨篆印取名帖',
    tags: ['诗经楚辞', '水墨取名帖']
  }
];

const SOCIAL_MODALS_DATA = {
  xiaohongshu: {
    id: 'xiaohongshu',
    btnIcon: '📕',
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
    btnIcon: '💬',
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
    btnIcon: '📱',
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
    btnIcon: '🍵',
    btnLabel: '请行者喝杯茶',
    title: '奉茶一盏 · 随喜支持',
    accountName: '',
    copyable: false,
    tipText: '所有工具坚持全免费、无广告。若某件小器物恰好帮到了您，欢迎随喜请行者喝杯清茶。',
    qrSrc: './images/tip-qr.png',
    qrAlt: '赞赏码'
  }
};

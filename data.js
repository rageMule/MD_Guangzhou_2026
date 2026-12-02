// Guangzhou Ingress Mission Day 2026 x OWCS World Finals Day 5 Transit Guide
// Coordinates are stored consistently as [lat, lng] in both wgs and gcj fields.
// When generating Amap URLs, app.js formats them as `${lng},${lat}`.

window.GZMD_DATA = {
  META: {
    title: "古今羊城 · 广州 MD 2026 × OWCS 总决赛交通攻略",
    subtitle: "Mission Day 广州站（12.06 全天）× 守望先锋 OWCS 2026 全球总决赛 Day 5（广州体育馆 1 号馆）× 白云机场周末行程",
    eventDate: "2026.12.06 (周日)",
    medalRule: "2026年12月6日当天（通常 00:00–23:59）在 Scanner 内完成任意 6 个官方 MD 任务即可获得 Mission Day 奖牌（全城共 24 个任务：12 个历史风韵 + 12 个现代风尚）。",
    gzmdUrl: "https://gzmd.boki.one/",
    gzmdMapUrl: "https://gzmd.boki.one/map.html",
    gzmdFoodUrl: "https://gzmd.boki.one/shops.html",
    amapOfficialUrl: "https://surl.amap.com/CsFEkdUQ6hE",
    googleMapUrl: "https://www.google.com/maps/d/u/0/view?mid=1RnHmkGn6-j7n-jO4w8vLRRngPvoRQRY",
    checkin: {
      location: "PENTA Coffee（T.I.T 文创园店）",
      address: "海珠区工业大道北 132 号之二十一栋（8号线/广佛线 沙园站）",
      dates: "12月5日 14:00–18:00（第一批领周边/交流）；12月6日 11:00–18:00（第二批领周边/线下签到，支持凭付款截图与 Agent ID 代领）",
      merchNote: "官方周边预售截止 11月30日 21:00"
    },
    ifs: {
      date: "2026年12月5日（周六 15:00 开始）",
      bannerName: "Shayuan Memory 2612（沙园纪念牌）",
      detail: "6 任务任意顺序、约 1.3 km 步行，位于海珠区沙园/T.I.T 文创园周边，可顺路在 PENTA Coffee 完成周边领取与线下交流。",
      eventUrl: "https://globalresonator.com/ifs/event/?e=30411",
      bannerUrl: "https://bannergress.com/banner/shayuan-memory-2612-0b6d"
    }
  },

  IFS: {
    title: "2026年12月 广州 IFS（海珠沙园）",
    startTime: "2026年12月5日（周六）15:00",
    location: "广州市海珠区 PENTA Coffee（T.I.T 文创园）",
    metro: "广州地铁 8 号线 / 广佛线 沙园站",
    eventUrl: "https://globalresonator.com/ifs/event/?e=30411",
    rsvpUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeZehg1s-iD5gEBNK6rbObQ3VktCO04wQqj4IgUhu9P50FfmA/viewform?embedded=true&entry.1713568541=Haizhu+District%2C+Guangzhou%2C+China+-+December+2026",
    bannerUrl: "https://bannergress.com/banner/shayuan-memory-2612-0b6d",
    bannerName: "shayuan-memory",
    newRule: "除线下签到（找工作人员）及线上填表外，必须在活动时间内 Hack 集合 Portal（TiT 555人文创新宣传）或任一解密 Portal 获得 IFS Media 才能获得计数；结束后签退需确认 AP 增量 ≥ 10,000。",
    schedule: [
      { time: "15:00", text: "活动开始，找现场工作人员签到并填表记录数据（视情况可能提前开放），当场组织 MD 周边的领取及贩售" },
      { time: "16:00", text: "组织合照（视实际情况调整）" },
      { time: "17:00", text: "补仓 Portal「花城往事」激活，90 分钟内首次 Hack 可获额外奖励" },
      { time: "结束后", text: "自行提交数据签退，并确认 AP 增量达到 10,000" }
    ],
    points: {
      metro: {
        id: "ifs_metro",
        icon: "🚇",
        name: "沙园站（8号线 / 广佛线）",
        shortName: "沙园站 8/广佛",
        gcj: [23.090800, 113.260200],
        note: "乘地铁 8 号线或广佛线至沙园站，向南沿工业大道北步行/骑行约 700m 进 T.I.T 文创园。"
      },
      checkin: {
        id: "ifs_checkin",
        icon: "☕",
        name: "PENTA Coffee（T.I.T 文创园 · IFS 签到）",
        shortName: "PENTA Coffee 签到",
        gcj: [23.084600, 113.260200],
        note: "15:00 现场找工作人员签到填表，同期领取/贩售 MD 周边。"
      },
      meet: {
        id: "ifs_meet",
        icon: "📍",
        name: "TiT 555人文创新宣传（IFS 集合 Portal）",
        shortName: "集合Po · TiT 555",
        wgs: [23.085986, 113.256745],
        gcj: [23.083288, 113.262068],
        intelUrl: "https://intel.ingress.com/?pll=23.085986,113.256745",
        note: "⚠️ 新规必刷：活动时间内 Hack 本集合 Portal 或任一解密 Portal 获得 IFS Media 才能获得计数！"
      },
      restock: {
        id: "ifs_restock",
        icon: "🏖️",
        name: "花城往事（IFS 补仓 Portal）",
        shortName: "补仓Po · 花城往事",
        wgs: [23.086495, 113.258545],
        gcj: [23.083798, 113.263868],
        intelUrl: "https://intel.ingress.com/?pll=23.086495,113.258545",
        note: "17:00 激活！90 分钟内首次 Hack 可获得额外奖励（距集合 Po 约 193m）。"
      }
    }
  },

  METRO_LINES: {
    "1": { name: "1号线", color: "#F3D03E", textColor: "#1B3B2B" },
    "2": { name: "2号线", color: "#00629B", textColor: "#FFFFFF" },
    "3": { name: "3号线", color: "#ECA154", textColor: "#1B3B2B" },
    "5": { name: "5号线", color: "#C5003E", textColor: "#FFFFFF" },
    "6": { name: "6号线", color: "#80225F", textColor: "#FFFFFF" },
    "8": { name: "8号线", color: "#008C95", textColor: "#FFFFFF" },
    "12": { name: "12号线", color: "#4A9E5C", textColor: "#FFFFFF" },
    "APM": { name: "APM线", color: "#00B5E2", textColor: "#FFFFFF" },
    "广佛": { name: "广佛线", color: "#8CC63F", textColor: "#1B3B2B" },
    "城际": { name: "广东城际", color: "#3B5998", textColor: "#FFFFFF" }
  },

  METRO_EXITS: {
    kecun_d: { id: "kecun_d", name: "客村站 D口", shortName: "客村 D口", lines: ["3", "8"], gcj: [23.096197, 113.320331] },
    cantontower_b: { id: "cantontower_b", name: "广州塔站 B口", shortName: "广州塔 B口", lines: ["3", "APM"], gcj: [23.105891, 113.325512] },
    huachengave_b: { id: "huachengave_b", name: "花城大道站 B口", shortName: "花城大道 B口", lines: ["APM"], gcj: [23.118975, 113.324483] },
    tianhenan_a: { id: "tianhenan_a", name: "天河南站 A口", shortName: "天河南 A口", lines: ["APM"], gcj: [23.131499, 113.324281] },
    tiyuzhongxinnan_a: { id: "tiyuzhongxinnan_a", name: "体育中心南站 A口", shortName: "体育中心南 A口", lines: ["APM"], gcj: [23.134275, 113.323876] },
    linhexi_d: { id: "linhexi_d", name: "林和西站 D口", shortName: "林和西 D口", lines: ["3", "APM"], gcj: [23.141291, 113.323830] },
    zhujiangnewtown: { id: "zhujiangnewtown", name: "珠江新城站（3⇄5换乘）", shortName: "珠江新城 3⇄5", lines: ["3", "5"], isTransfer: true, gcj: [23.119366, 113.321202] },
    taojin_b: { id: "taojin_b", name: "淘金站 B口", shortName: "淘金 B口", lines: ["5"], gcj: [23.136390, 113.286700] },
    xiaobei_a: { id: "xiaobei_a", name: "小北站 A口", shortName: "小北 A口", lines: ["5"], gcj: [23.139683, 113.275785] },
    gongyuanqian: { id: "gongyuanqian", name: "公园前站（1⇄2换乘）", shortName: "公园前 1⇄2", lines: ["1", "2"], isTransfer: true, gcj: [23.125419, 113.264183] },
    haizhusq_f: { id: "haizhusq_f", name: "海珠广场站 F口", shortName: "海珠广场 F口", lines: ["2", "6"], gcj: [23.115234, 113.265802] },
    yidelu_a: { id: "yidelu_a", name: "一德路站 A口", shortName: "一德路 A口", lines: ["6"], gcj: [23.114620, 113.256210] },
    changshoulu_d2: { id: "changshoulu_d2", name: "长寿路站 D2口", shortName: "长寿路 D2口", lines: ["1"], gcj: [23.119200, 113.243500] },
    chenjiaci_e: { id: "chenjiaci_e", name: "陈家祠站 E口", shortName: "陈家祠 E口", lines: ["1", "8"], gcj: [23.125751, 113.246621] },
    ximenkou_c: { id: "ximenkou_c", name: "西门口站 C口", shortName: "西门口 C口", lines: ["1"], gcj: [23.123820, 113.253450] },
    yuexiupark_b1: { id: "yuexiupark_b1", name: "越秀公园站 B1口", shortName: "越秀公园 B1口", lines: ["2"], gcj: [23.140800, 113.260800] },
    gztrain_d1: { id: "gztrain_d1", name: "广州火车站 D1口", shortName: "广州火车站 D1口", lines: ["2", "5"], gcj: [23.147800, 113.256200] },
    baiyunpark_c: { id: "baiyunpark_c", name: "白云公园站 C口", shortName: "白云公园 C口", lines: ["2"], gcj: [23.181613, 113.270966] },
    jiahewanggang: { id: "jiahewanggang", name: "嘉禾望岗站（2⇄3换乘）", shortName: "嘉禾望岗 2⇄3", lines: ["2", "3"], isTransfer: true, gcj: [23.237460, 113.289243] },
    airportnorth: { id: "airportnorth", name: "机场北站（T2）", shortName: "机场北 T2", lines: ["3"], gcj: [23.395587, 113.305074] }
  },

  VENUES: {
    airport_t2: {
      id: "airport_t2",
      kind: "venue",
      icon: "✈️",
      badge: "起终点 · T2",
      name: "白云国际机场 T2（机场北站）",
      shortName: "白云机场 T2",
      district: "花都/白云交界",
      address: "白云国际机场 T2 航站楼 / 地铁 3 号线机场北站",
      gcj: [23.395587, 113.305074],
      metro: "3号线北延段 机场北站（往体育西路首班 06:00，末班 23:15）；广东城际 白云机场北站",
      note: "周五晚 23:15 后落地或前往无直达地铁的 T3 航站楼，直接打车走机场高速进城（约 40–50 分钟，¥95–130）。机场南(T1)2026年5月起已调整功能，乘机务必先核对航司所在航站楼（T2 或 T3）。"
    },
    airport_t3: {
      id: "airport_t3",
      kind: "venue",
      icon: "🛫",
      badge: "T3 备选",
      name: "白云国际机场 T3（白云机场东站）",
      shortName: "白云机场 T3",
      district: "白云区",
      address: "白云国际机场 T3 航站楼综合交通中心（GTC）",
      gcj: [23.368651, 113.321681],
      metro: "广东城际 白云机场东站（GTC 负二层直达）；暂无直达地铁（需在 3号线高增站 换乘接驳专线约 15 分钟）",
      note: "2026年5月原 T1 多家航司转场至 T3！周日赶 22:00 航班若在 T3 起飞，建议直接从广州体育馆打车走机场高速前往（约 30–40 分钟），比“地铁+高增接驳”更稳。"
    },
    hub_jiahe: {
      id: "hub_jiahe",
      kind: "venue",
      icon: "🔁",
      badge: "换乘枢纽",
      name: "嘉禾望岗站（2/3号线大枢纽）",
      shortName: "嘉禾望岗",
      district: "白云区",
      address: "地铁 2 号线 / 3 号线北延段 嘉禾望岗站",
      gcj: [23.237460, 113.289243],
      metro: "2号线北端终点 ⇄ 3号线北延段换乘枢纽（同站台/短步换乘）",
      note: "T2 机场北进城核心换乘站：机场北 → 嘉禾望岗（约 25 分钟）→ 换乘 2 号线一路向南直达白云公园（体育馆）、广州火车站、越秀公园、公园前、海珠广场。"
    },
    owcs_gym: {
      id: "owcs_gym",
      kind: "venue",
      icon: "🎮",
      badge: "OWCS 决赛",
      name: "广州体育馆 1 号馆（OWCS 2026 总决赛）",
      shortName: "广州体育馆 1 号馆",
      district: "白云区",
      address: "白云区景泰街道白云大道南 783 号",
      gcj: [23.181290, 113.276676],
      metro: "2号线 白云公园站 C 口（步行约 400m / 7–10 分钟）；或 12号线 广州体育馆站 A/B 口（50–100m）",
      note: "12月6日 Day 5 约 11:30 开放入场、12:00/12:30 开赛，压轴 Grand Final（FT4 七局四胜）约 19:00 开打！⚠️ 场馆无官方大件行李寄存处（禁带大包/瓶装水/长柄伞），务必先在白云公园站或凯德广场·云尚寄存行李。⚠️ 22:00 起飞最晚 19:45 必须离场打车！"
    },
    metro_baiyunpark: {
      id: "metro_baiyunpark",
      kind: "venue",
      icon: "🧳",
      badge: "寄存 & 地铁",
      name: "地铁白云公园站（2号线 · 寄存推荐点）",
      shortName: "白云公园站",
      district: "白云区",
      address: "2号线白云公园站 C 口 / 凯德广场·云尚",
      gcj: [23.181613, 113.270966],
      metro: "2号线 白云公园站（往广州南站首班 06:11 / 末班 23:45；往嘉禾望岗首班 06:14 / 末班 00:09）",
      note: "退房后拖箱必停节点：在站内智能柜或 C 口旁凯德广场·云尚「途简单」寄存点存好大件行李，轻装步行 400m（约 7 分钟）进广州体育馆看比赛；19:45 离场顺路取箱直接叫网约车去机场。"
    },
    hotel_hub: {
      id: "hotel_hub",
      kind: "venue",
      icon: "🏨",
      badge: "住宿基站",
      name: "公园前 / 海珠广场酒店枢纽（2号线中段）",
      shortName: "公园前/海珠广场",
      district: "越秀区",
      address: "越秀区北京路 / 海珠广场 / 公园前地铁站周边",
      gcj: [23.125500, 113.264400],
      metro: "1号线 & 2号线（公园前）、2号线 & 6号线（海珠广场）",
      note: "本次行程最省心的住宿区：夜刷千年城脉 6 任务（06 → 05 → 02 → 03 → 01 → 07）步行即回酒店补觉；周日睡醒后直接乘 2 号线向北 6 站（约 16 分钟）直达白云公园站看 OWCS 决赛，全程零换乘。"
    },
    checkin_penta: {
      id: "checkin_penta",
      kind: "venue",
      icon: "☕",
      badge: "MD 签到 / IFS",
      name: "PENTA Coffee（T.I.T 文创园 · 签到与周边点）",
      shortName: "PENTA Coffee 签到点",
      district: "海珠区",
      address: "海珠区工业大道北 132 号之二十一栋（邻近周六沙园 IFS）",
      gcj: [23.084600, 113.260200],
      metro: "8号线 / 广佛线 沙园站（步行或骑行约 500–700m 进 T.I.T 文创园）",
      note: "MD 线下签到与官方周边领取点（周六 14:00–18:00 / 周日 11:00–18:00）。周六全天在沙园同步举办 Ingress First Saturday（IFS 纪念牌 Shayuan Memory 2612，6 任务 1.3 km），周六来签到可一举两得，周日即可专心看 OWCS。"
    }
  },

  MISSIONS: {
    "01": {
      id: "01",
      name: "南越王博物院（王宫展区）",
      officialName: "MD 2026: 广州，南越王宫",
      category: "历史风韵",
      district: "越秀区",
      address: "越秀区 · 中山四路 316 号",
      metro: "1/2号线 公园前站 E口（≈670m，约 12 分钟步行）",
      nightOk: true,
      hours: "街道及外围 6 个 Portal 均 24 小时可刷（平地无障碍）；展馆内部 09:00–17:30（周一闭馆）",
      bikeNote: "园内禁骑，可将共享单车停在中山四路非机动车道旁",
      tags: ["24h室外", "平地友好"],
      estMins: 16,
      color: "#C84B31",
      portals: [
        { name: "南越王宫博物馆", wgs: [23.128649, 113.265668], gcj: [23.125973, 113.270998] },
        { name: "廣州都城隍廟", wgs: [23.128925, 113.265759], gcj: [23.126249, 113.271090] },
        { name: "万木草堂", wgs: [23.128665, 113.267173], gcj: [23.125990, 113.272505] },
        { name: "南宫侯", wgs: [23.129056, 113.269104], gcj: [23.126382, 113.274437] },
        { name: "秉正不阿", wgs: [23.129309, 113.269647], gcj: [23.126636, 113.274981] },
        { name: "Peasant Movement Institute", wgs: [23.129469, 113.271335], gcj: [23.126797, 113.276670] }
      ]
    },
    "02": {
      id: "02",
      name: "大佛寺",
      officialName: "MD 2026: 广州，大佛寺",
      category: "历史风韵",
      district: "越秀区",
      address: "越秀区 · 惠福东路惠新中街",
      metro: "1/2号线 公园前站 D口（≈710m，约 13 分钟步行）",
      nightOk: true,
      hours: "外围街道 24 小时可刷，夜景亮灯 19:00–22:00；寺内开放 08:00–21:30",
      bikeNote: "惠福东路属共享单车核心禁停区，建议步行",
      tags: ["24h室外", "推荐夜刷", "骑楼避雨", "禁停单车"],
      estMins: 14,
      color: "#D97706",
      portals: [
        { name: "廖承志舉辦新聞界招待會舊址", wgs: [23.123669, 113.264092], gcj: [23.120990, 113.269421] },
        { name: "北京路方位指示牌", wgs: [23.124201, 113.263908], gcj: [23.121522, 113.269237] },
        { name: "佛光普照", wgs: [23.123869, 113.263208], gcj: [23.121190, 113.268536] },
        { name: "Giant Buddha Temple", wgs: [23.124245, 113.263138], gcj: [23.121566, 113.268466] },
        { name: "大佛古寺藏经阁", wgs: [23.124674, 113.262523], gcj: [23.121995, 113.267851] },
        { name: "大佛寺殿堂", wgs: [23.125442, 113.262433], gcj: [23.122763, 113.267761] }
      ]
    },
    "03": {
      id: "03",
      name: "北京路古道遗址",
      officialName: "MD 2026: 广州，古道遗址",
      category: "历史风韵",
      district: "越秀区",
      address: "越秀区 · 北京路步行街中段",
      metro: "1/2号线 公园前站 D口（≈550m，约 10 分钟步行）",
      nightOk: true,
      hours: "露天遗址 24 小时免费开放，步行街亮灯至 22:30，夜间人少更好刷",
      bikeNote: "步行街全天禁骑，共享单车请停在中山五路外围",
      tags: ["24h室外", "推荐夜刷", "骑楼避雨", "禁骑区"],
      estMins: 12,
      color: "#B45309",
      portals: [
        { name: "北京路步行街", wgs: [23.125742, 113.263874], gcj: [23.123064, 113.269203] },
        { name: "明代拱北楼抱鼓石", wgs: [23.125892, 113.263859], gcj: [23.123214, 113.269188] },
        { name: "Stele of Millennium Trail Site | 千年古道遗址石碑", wgs: [23.126301, 113.263746], gcj: [23.123623, 113.269075] },
        { name: "Millennium Trail Site | 千年古道遗址", wgs: [23.127359, 113.263735], gcj: [23.124681, 113.269064] },
        { name: "Guangzhou in Qing | 清代广州城坊", wgs: [23.127939, 113.263724], gcj: [23.125262, 113.269053] },
        { name: "越秀区全域旅游导览图（北京路）", wgs: [23.128447, 113.263715], gcj: [23.125770, 113.269044] }
      ]
    },
    "04": {
      id: "04",
      name: "五仙古观",
      officialName: "MD 2026: 广州，五仙观",
      category: "历史风韵",
      district: "越秀区",
      address: "越秀区 · 惠福西路",
      metro: "1号线 西门口站 B口（≈790m，约 14 分钟步行）",
      nightOk: true,
      hours: "街道及外围 24 小时可达；观内 09:00–17:00（周一闭馆）",
      bikeNote: "惠福西路骑楼段人车混行，注意安全",
      tags: ["24h室外", "骑楼避雨"],
      estMins: 15,
      color: "#9A3412",
      portals: [
        { name: "五仙古观", wgs: [23.122909, 113.254709], gcj: [23.120226, 113.260034] },
        { name: "五仙亭", wgs: [23.123334, 113.255035], gcj: [23.120652, 113.260360] },
        { name: "广州市文物保护单位：中国劳动组合书记部南方分部旧址", wgs: [23.123428, 113.256354], gcj: [23.120746, 113.261679] },
        { name: "学宫街缘起", wgs: [23.124010, 113.256165], gcj: [23.121328, 113.261490] },
        { name: "学宫街街坊", wgs: [23.124170, 113.257301], gcj: [23.121488, 113.262626] },
        { name: "惠福路口袋公园", wgs: [23.122594, 113.257184], gcj: [23.119912, 113.262509] }
      ]
    },
    "05": {
      id: "05",
      name: "天字码头",
      officialName: "MD 2026: 广州，天字码头",
      category: "历史风韵",
      district: "越秀区",
      address: "越秀区 · 沿江中路北京路南端珠江边",
      metro: "2/6号线 海珠广场站 F口（≈350m，约 6 分钟步行）",
      nightOk: true,
      hours: "沿江步道 24 小时免费开放（平地无障碍）",
      bikeNote: "沿江中路人行道宽敞，亦可骑单车转场",
      tags: ["24h室外", "推荐夜刷", "平地友好"],
      estMins: 14,
      color: "#0284C7",
      portals: [
        { name: "中国人民银行旧址", wgs: [23.117235, 113.264091], gcj: [23.114553, 113.269420] },
        { name: "天字码头碑", wgs: [23.117375, 113.265277], gcj: [23.114694, 113.270606] },
        { name: "The Tianzi Pier | 天字码头", wgs: [23.117548, 113.265972], gcj: [23.114868, 113.271302] },
        { name: "历史文化片区：海珠广场", wgs: [23.117972, 113.265601], gcj: [23.115292, 113.270931] },
        { name: "同慶坊", wgs: [23.119300, 113.265116], gcj: [23.116620, 113.270445] },
        { name: "太平沙牌坊", wgs: [23.120307, 113.265077], gcj: [23.117627, 113.270406] }
      ]
    },
    "06": {
      id: "06",
      name: "广州解放纪念像/海珠广场",
      officialName: "MD 2026: 广州，解放纪念像",
      category: "历史风韵",
      district: "越秀区",
      address: "越秀区 · 海珠广场",
      metro: "2/6号线 海珠广场站 F口（≈190m，约 3 分钟步行）",
      nightOk: true,
      hours: "市政广场 24 小时免费开放，有夜间照明，平地无障碍",
      bikeNote: "广场周边路边设有共享单车停放区",
      tags: ["24h室外", "推荐夜刷", "平地友好"],
      estMins: 12,
      color: "#0369A1",
      portals: [
        { name: "蔬菜水果", wgs: [23.117337, 113.259892], gcj: [23.114653, 113.265218] },
        { name: "海珠广场导览铭牌", wgs: [23.117718, 113.261106], gcj: [23.115035, 113.266433] },
        { name: "海珠廣場西廣場導航牌", wgs: [23.117054, 113.261624], gcj: [23.114371, 113.266951] },
        { name: "海珠廣場平面圖", wgs: [23.117007, 113.261876], gcj: [23.114324, 113.267203] },
        { name: "華厦大酒店", wgs: [23.117260, 113.262450], gcj: [23.114578, 113.267778] },
        { name: "广州起义史迹 - 肇庆会馆遗址", wgs: [23.117715, 113.262312], gcj: [23.115033, 113.267640] }
      ]
    },
    "07": {
      id: "07",
      name: "广东贡院明远楼旧址",
      officialName: "MD 2026: 广州，明远楼",
      category: "历史风韵",
      district: "越秀区",
      address: "越秀区 · 越秀中路广东省立中山图书馆院内",
      metro: "1号线 农讲所站 C口（≈460m，约 8 分钟步行）",
      nightOk: true,
      hours: "外围街道 24 小时可达（平地）；省图大院 09:00–17:00 / 主馆至 21:00（周一闭馆）",
      bikeNote: "省图大院内需下车推行",
      tags: ["24h室外", "平地友好"],
      estMins: 16,
      color: "#7C2D12",
      portals: [
        { name: "Dong Ping Da Ya | 东平大押", wgs: [23.129351, 113.273365], gcj: [23.126681, 113.278702] },
        { name: "康有为梁启超", wgs: [23.127758, 113.272267], gcj: [23.125086, 113.277603] },
        { name: "归来，纪念国立中山大学教授张云", wgs: [23.127613, 113.272587], gcj: [23.124941, 113.277923] },
        { name: "龙腾社区", wgs: [23.127304, 113.273213], gcj: [23.124633, 113.278550] },
        { name: "古树沧桑", wgs: [23.125495, 113.272225], gcj: [23.122822, 113.277561] },
        { name: "总工会旧址", wgs: [23.125754, 113.271463], gcj: [23.123081, 113.276798] }
      ]
    },
    "08": {
      id: "08",
      name: "光孝寺",
      officialName: "MD 2026: 广州，光孝寺",
      category: "历史风韵",
      district: "越秀区",
      address: "越秀区 · 光孝路",
      metro: "1号线 西门口站 C口（≈170m，约 3 分钟步行）",
      nightOk: true,
      hours: "外围光孝路/祝寿巷 24 小时可达；寺内 08:30–16:30（门票 ¥5）",
      bikeNote: "光孝路/祝寿巷窄巷需下车推行",
      tags: ["24h室外", "骑楼避雨"],
      estMins: 16,
      color: "#65A30D",
      portals: [
        { name: "西门瓮城遗址简介", wgs: [23.127792, 113.249153], gcj: [23.125111, 113.254477] },
        { name: "伦文叙纪念广场", wgs: [23.127842, 113.251956], gcj: [23.125161, 113.257280] },
        { name: "祝寿巷 Zhushou Alley", wgs: [23.129660, 113.250902], gcj: [23.126980, 113.256226] },
        { name: "書同巷 Shutong Alley", wgs: [23.130168, 113.251092], gcj: [23.127488, 113.256416] },
        { name: "光孝寺 Guangxiao Buddhist Temple", wgs: [23.130980, 113.250670], gcj: [23.128300, 113.255994] },
        { name: "关帝庙巷", wgs: [23.131036, 113.250306], gcj: [23.128356, 113.255630] }
      ]
    },
    "09": {
      id: "09",
      name: "陈家祠",
      officialName: "MD 2026: 广州，陈家祠",
      category: "历史风韵",
      district: "荔湾区",
      address: "荔湾区 · 中山七路恩龙里",
      metro: "1/8号线 陈家祠站 E口（≈20m，出站即达）",
      nightOk: true,
      hours: "外围广场及 6 个 Portal 均位于公共街道/广场，24 小时可达；馆内 09:00–17:30（¥10，周二闭馆）",
      bikeNote: "前广场文保区域禁骑",
      tags: ["24h室外", "平地友好"],
      estMins: 15,
      color: "#16A34A",
      portals: [
        { name: "陈家祠简介牌", wgs: [23.128559, 113.241334], gcj: [23.125879, 113.246659] },
        { name: "古祠流芳", wgs: [23.128677, 113.240138], gcj: [23.125998, 113.245463] },
        { name: "陈氏书院", wgs: [23.129501, 113.239565], gcj: [23.126822, 113.244890] },
        { name: "荔湾体育馆", wgs: [23.129731, 113.237982], gcj: [23.127053, 113.243308] },
        { name: "唐铭街牌坊", wgs: [23.130914, 113.239001], gcj: [23.128236, 113.244326] },
        { name: "动感小西关", wgs: [23.131470, 113.238749], gcj: [23.128793, 113.244075] }
      ]
    },
    "10": {
      id: "10",
      name: "广州古城墙（越秀公园）",
      officialName: "MD 2026: 广州，广州古城墙",
      category: "历史风韵",
      district: "越秀区",
      address: "越秀区 · 越秀公园内",
      metro: "2号线 越秀公园站 B1口（≈480m，约 9 分钟步行）",
      nightOk: false,
      hours: "⚠️ 夜间闭园！越秀公园开放 06:00–22:00（免费）；镇海楼 09:00–17:30（¥10，周一闭馆）",
      bikeNote: "公园内严禁骑行或推车入园，单车停西门/东门外；有陡坡石阶",
      tags: ["⚠️夜间闭园", "禁骑区", "有台阶"],
      estMins: 25,
      color: "#DC2626",
      portals: [
        { name: "像雕羊五", wgs: [23.139816, 113.258312], gcj: [23.137141, 113.263639] },
        { name: "鎮海樓 Zhenhai Tower", wgs: [23.140505, 113.260421], gcj: [23.137831, 113.265749] },
        { name: "Guangzhou Museum", wgs: [23.140133, 113.260398], gcj: [23.137459, 113.265726] },
        { name: "广州博物馆(仲元楼展区)入口", wgs: [23.139318, 113.262556], gcj: [23.136644, 113.267885] },
        { name: "全国重点文物保护单位镇海楼与广州明城墙", wgs: [23.139221, 113.266073], gcj: [23.136549, 113.271404] },
        { name: "越秀公园东门East gate of Yuexiu Park", wgs: [23.139159, 113.266706], gcj: [23.136488, 113.272038] }
      ]
    },
    "11": {
      id: "11",
      name: "永庆坊",
      officialName: "MD 2026: 广州，永庆坊",
      category: "历史风韵",
      district: "荔湾区",
      address: "荔湾区 · 恩宁路",
      metro: "1号线 长寿路站 D2口（≈680m，约 12 分钟步行）",
      nightOk: true,
      hours: "历史街区 24 小时免费开放（月亮桥夜景佳）；粤剧博物馆 09:00–21:00（需预约，周一闭馆）",
      bikeNote: "街区内禁骑，请停恩宁路外侧",
      tags: ["24h室外", "推荐夜刷", "骑楼避雨", "禁骑区"],
      estMins: 16,
      color: "#0D9488",
      portals: [
        { name: "永庆坊志", wgs: [23.116413, 113.235589], gcj: [23.113731, 113.240915] },
        { name: "詹天佑故居", wgs: [23.115659, 113.234141], gcj: [23.112977, 113.239467] },
        { name: "八和会馆", wgs: [23.116728, 113.234041], gcj: [23.114047, 113.239368] },
        { name: "粤剧艺术博物馆", wgs: [23.116870, 113.232775], gcj: [23.114190, 113.238102] },
        { name: "永庆大街", wgs: [23.117447, 113.232087], gcj: [23.114767, 113.237415] },
        { name: "永庆坊导览图", wgs: [23.118148, 113.231255], gcj: [23.115469, 113.236583] }
      ]
    },
    "12": {
      id: "12",
      name: "广州十三行博物馆",
      officialName: "MD 2026: 广州，十三行",
      category: "历史风韵",
      district: "荔湾区",
      address: "荔湾区 · 西堤二马路文化公园内",
      metro: "6/8号线 文化公园站 B口（≈570m，约 10 分钟步行）",
      nightOk: true,
      hours: "文化公园及外围步道 24 小时开放；博物馆 09:00–17:30（周一闭馆）",
      bikeNote: "文化公园内禁止骑行",
      tags: ["24h室外", "平地友好"],
      estMins: 18,
      color: "#0891B2",
      portals: [
        { name: "友好园 ~ Friendship Garden @Shamian", wgs: [23.109974, 113.239642], gcj: [23.107287, 113.244966] },
        { name: "沙面北街", wgs: [23.110962, 113.239499], gcj: [23.108276, 113.244823] },
        { name: "荔湾西关景区全景导览", wgs: [23.111485, 113.242870], gcj: [23.108798, 113.248193] },
        { name: "文化公园", wgs: [23.112599, 113.243874], gcj: [23.109912, 113.249197] },
        { name: "简介", wgs: [23.111816, 113.244030], gcj: [23.109129, 113.249353] },
        { name: "广州十三行科技文化中心浮雕", wgs: [23.111499, 113.246539], gcj: [23.108811, 113.251862] }
      ]
    },
    "13": {
      id: "13",
      name: "中信大厦",
      officialName: "MD 2026: 广州，中信大厦",
      category: "现代风尚",
      district: "天河区",
      address: "天河区 · 天河北路",
      metro: "3/APM号线 林和西站 D口（≈250m，约 4 分钟步行）；1/3号线 广州东站 B1口（≈1070m）",
      nightOk: true,
      hours: "广场及室外 24 小时自由通行（商场 10:00–22:00）",
      bikeNote: "天河北路与林和西路设单车停放区",
      tags: ["24h室外", "平地友好"],
      estMins: 15,
      color: "#4F46E5",
      portals: [
        { name: "拥抱世界", wgs: [23.144191, 113.321150], gcj: [23.141598, 113.326567] },
        { name: "中信广场", wgs: [23.144692, 113.319556], gcj: [23.142096, 113.324970] },
        { name: "中天购物城", wgs: [23.145373, 113.320401], gcj: [23.142779, 113.325816] },
        { name: "Guangzhou East Garden Plaza", wgs: [23.146085, 113.319770], gcj: [23.143490, 113.325184] },
        { name: "羊城地板标志", wgs: [23.147635, 113.319421], gcj: [23.145040, 113.324835] },
        { name: "体院浮雕", wgs: [23.147099, 113.318468], gcj: [23.144502, 113.323880] }
      ]
    },
    "14": {
      id: "14",
      name: "天环 Parc Central",
      officialName: "MD 2026: 广州，天环广场",
      category: "现代风尚",
      district: "天河区",
      address: "天河区 · 天河路商圈",
      metro: "APM 天河南站 A口（≈70m）；1/3号线 体育西路站 B口（≈270m）",
      nightOk: true,
      hours: "地面公园与公共步道 24 小时通行（下沉商场 10:00–22:00）",
      bikeNote: "地面及下沉广场内禁骑",
      tags: ["24h室外", "推荐夜刷", "平地友好"],
      estMins: 14,
      color: "#6366F1",
      portals: [
        { name: "天河南商業街", wgs: [23.133552, 113.320810], gcj: [23.130954, 113.326225] },
        { name: "天河南步行街", wgs: [23.133586, 113.319037], gcj: [23.130985, 113.324449] },
        { name: "South Gate of Tee Mall", wgs: [23.133925, 113.317295], gcj: [23.131321, 113.322703] },
        { name: "天环喷水池", wgs: [23.135650, 113.318477], gcj: [23.133049, 113.323888] },
        { name: "天环圆球", wgs: [23.135940, 113.319368], gcj: [23.133340, 113.324781] },
        { name: "正佳广场(Grandview Mall/Zhengjia Plaza)", wgs: [23.135661, 113.321037], gcj: [23.133064, 113.326453] }
      ]
    },
    "15": {
      id: "15",
      name: "广州大剧院",
      officialName: "MD 2026: 广州，广州大剧院",
      category: "现代风尚",
      district: "天河区",
      address: "天河区 · 珠江新城珠江西路 1 号（花城广场）",
      metro: "APM 大剧院站 A口（≈280m，约 5 分钟）；3/5号线 珠江新城站 D口（≈760m）",
      nightOk: true,
      hours: "花城广场室外全天开放，夜景灯光极佳（平地无障碍）",
      bikeNote: "花城广场核心区禁骑共享单车",
      tags: ["24h室外", "推荐夜刷", "禁骑区", "平地友好"],
      estMins: 14,
      color: "#7C3AED",
      portals: [
        { name: "廣州大劇院路牌", wgs: [23.117066, 113.317131], gcj: [23.114455, 113.322538] },
        { name: "Statue - Violins", wgs: [23.117599, 113.317468], gcj: [23.114988, 113.322876] },
        { name: "广州少年宫 - Children's Palace GZ", wgs: [23.118772, 113.318267], gcj: [23.116163, 113.323676] },
        { name: "广州大剧院", wgs: [23.117896, 113.318594], gcj: [23.115288, 113.324004] },
        { name: "肥妹飞钢琴", wgs: [23.117049, 113.318463], gcj: [23.114440, 113.323873] },
        { name: "The Stone of Huacheng Square", wgs: [23.115848, 113.319268], gcj: [23.113240, 113.324679] }
      ]
    },
    "16": {
      id: "16",
      name: "广州图书馆",
      officialName: "MD 2026: 广州，广州图书馆",
      category: "现代风尚",
      district: "天河区",
      address: "天河区 · 珠江东路花城广场东侧",
      metro: "APM 花城大道站 B口（≈350m，约 6 分钟）；3/5号线 珠江新城站 D口（≈550m）",
      nightOk: true,
      hours: "外围广场 6 个 Portal 均 24 小时可达；馆内 09:00–21:00（周三闭馆）",
      bikeNote: "花城广场禁骑单车",
      tags: ["24h室外", "推荐夜刷", "禁骑区", "平地友好"],
      estMins: 12,
      color: "#9333EA",
      portals: [
        { name: "图书馆 - Library GZ", wgs: [23.118737, 113.320134], gcj: [23.116132, 113.325547] },
        { name: "CHINA POST 万花筒邮局", wgs: [23.118836, 113.319892], gcj: [23.116230, 113.325305] },
        { name: "亚运投影", wgs: [23.118829, 113.319579], gcj: [23.116223, 113.324991] },
        { name: "Flower City Square - Music Fountain", wgs: [23.120205, 113.319356], gcj: [23.117599, 113.324768] },
        { name: "Guangzhou International Finance Center", wgs: [23.120640, 113.318474], gcj: [23.118033, 113.323884] },
        { name: "K11", wgs: [23.121189, 113.320696], gcj: [23.118586, 113.326110] }
      ]
    },
    "17": {
      id: "17",
      name: "海心桥",
      officialName: "MD 2026: 广州，海心桥",
      category: "现代风尚",
      district: "天河/海珠",
      address: "天河区/海珠区 · 跨珠江前航道（海心沙至广州塔）",
      metro: "APM 海心沙站 A口（≈120m）；3/APM号线 广州塔站 A口（≈670m）",
      nightOk: false,
      hours: "⚠️ 夜间封闭且周末需预约！人行桥仅 07:00–23:00 开放（22:45 停止入桥）；周日需提前在「海心桥」官微实名预约时段！",
      bikeNote: "桥面及海心沙严禁骑行或推车",
      tags: ["⚠️夜间封闭", "需实名预约", "禁骑区"],
      estMins: 22,
      color: "#E11D48",
      portals: [
        { name: "I LOVE GZ", wgs: [23.115035, 113.319262], gcj: [23.112427, 113.324673] },
        { name: "海心沙志愿服务主题公园", wgs: [23.114438, 113.316714], gcj: [23.111825, 113.322120] },
        { name: "海心沙", wgs: [23.113669, 113.316187], gcj: [23.111054, 113.321592] },
        { name: "二沙岛(Ersha Island)", wgs: [23.113095, 113.315677], gcj: [23.110479, 113.321081] },
        { name: "海心桥建设浮雕", wgs: [23.110442, 113.313877], gcj: [23.107822, 113.319277] },
        { name: "海心桥", wgs: [23.110057, 113.315709], gcj: [23.107440, 113.321113] }
      ]
    },
    "18": {
      id: "18",
      name: "广州塔",
      officialName: "MD 2026: 广州，广州塔",
      category: "现代风尚",
      district: "海珠区",
      address: "海珠区 · 阅江西路珠江边",
      metro: "3/APM号线 广州塔站 A口（≈230m，约 4 分钟步行）",
      nightOk: true,
      hours: "地面广场与江边 6 个 Portal 均 24 小时免费可达；塔身亮灯 19:00–22:30",
      bikeNote: "观景平台与江畔禁骑禁停共享单车",
      tags: ["24h室外", "推荐夜刷", "禁骑区", "平地友好"],
      estMins: 14,
      color: "#DB2777",
      portals: [
        { name: "广州塔全景图", wgs: [23.108939, 113.318265], gcj: [23.106326, 113.323674] },
        { name: "媒体港", wgs: [23.108104, 113.317441], gcj: [23.105489, 113.322848] },
        { name: "扭牌", wgs: [23.107601, 113.318159], gcj: [23.104988, 113.323567] },
        { name: "广州塔广场", wgs: [23.107251, 113.319441], gcj: [23.104640, 113.324852] },
        { name: "广州塔剧场", wgs: [23.107910, 113.320372], gcj: [23.105301, 113.325785] },
        { name: "广州塔奠基石", wgs: [23.109111, 113.320787], gcj: [23.106503, 113.326201] }
      ]
    },
    "19": {
      id: "19",
      name: "珠影星光城",
      officialName: "MD 2026: 广州，珠影星光城",
      category: "现代风尚",
      district: "海珠区",
      address: "海珠区 · 新港中路 354 号",
      metro: "3/8号线 客村站 D口（≈60m，出站即达）",
      nightOk: true,
      hours: "开放式街区 24 小时免费通行，宵夜餐饮营业至凌晨",
      bikeNote: "新港中路两侧均可停放单车",
      tags: ["24h室外", "推荐夜刷", "平地友好"],
      estMins: 12,
      color: "#C026D3",
      portals: [
        { name: "达盖尔的旗帜", wgs: [23.098309, 113.315464], gcj: [23.095687, 113.320866] },
        { name: "丽影广场", wgs: [23.098374, 113.315775], gcj: [23.095752, 113.321178] },
        { name: "珠影广场", wgs: [23.097585, 113.315837], gcj: [23.094963, 113.321240] },
        { name: "蔡楚生", wgs: [23.096843, 113.315578], gcj: [23.094220, 113.320980] },
        { name: "中国电影华表奖", wgs: [23.096589, 113.315565], gcj: [23.093966, 113.320967] },
        { name: "旗帜鲜明2", wgs: [23.096561, 113.315294], gcj: [23.093938, 113.320696] }
      ]
    },
    "20": {
      id: "20",
      name: "白云宾馆",
      officialName: "MD 2026: 广州，白云宾馆",
      category: "现代风尚",
      district: "越秀区",
      address: "越秀区 · 环市东路 367 号",
      metro: "5号线 淘金站 B口（≈60m，出站即达）",
      nightOk: true,
      hours: "市政绿道与宾馆前广场 24 小时开放（平地无障碍）",
      bikeNote: "环市东路非机动车道可骑行停放",
      tags: ["24h室外", "平地友好"],
      estMins: 12,
      color: "#EA580C",
      portals: [
        { name: "淘金", wgs: [23.139947, 113.282206], gcj: [23.137290, 113.287554] },
        { name: "广州友谊商店", wgs: [23.140035, 113.281838], gcj: [23.137378, 113.287186] },
        { name: "白云宾馆", wgs: [23.139492, 113.281193], gcj: [23.136834, 113.286540] },
        { name: "环市东广场 Huanshi Donglu Square", wgs: [23.139220, 113.281662], gcj: [23.136562, 113.287009] },
        { name: "淘金金融街碑石", wgs: [23.138806, 113.282725], gcj: [23.136149, 113.288074] },
        { name: "淘金口袋公園", wgs: [23.138498, 113.283073], gcj: [23.135841, 113.288422] }
      ]
    },
    "21": {
      id: "21",
      name: "花园酒店",
      officialName: "MD 2026: 广州，花园酒店",
      category: "现代风尚",
      district: "越秀区",
      address: "越秀区 · 环市东路 368 号",
      metro: "5号线 淘金站 A口（≈140m，约 3 分钟步行）",
      nightOk: true,
      hours: "前广场 24 小时开放；一楼瀑布后花园 07:00–22:00；6 个点位夜间可从前广场及大堂门外覆盖",
      bikeNote: "环市东路人行道停放单车",
      tags: ["24h室外", "平地友好"],
      estMins: 12,
      color: "#F59E0B",
      portals: [
        { name: "淘金口袋公园雕塑", wgs: [23.139846, 113.280414], gcj: [23.137187, 113.285760] },
        { name: "一帆风顺", wgs: [23.139587, 113.280677], gcj: [23.136928, 113.286023] },
        { name: "大飆客", wgs: [23.139172, 113.280140], gcj: [23.136512, 113.285485] },
        { name: "Garden Hotel - 花园酒店", wgs: [23.138777, 113.280878], gcj: [23.136118, 113.286224] },
        { name: "花园酒店喷泉", wgs: [23.138620, 113.281230], gcj: [23.135961, 113.286577] },
        { name: "花园酒店大堂壁画", wgs: [23.138071, 113.281216], gcj: [23.135412, 113.286563] }
      ]
    },
    "22": {
      id: "22",
      name: "爱群大厦",
      officialName: "MD 2026: 广州，爱群大厦",
      category: "现代风尚",
      district: "越秀区",
      address: "越秀区 · 沿江西路 113 号",
      metro: "6/8号线 文化公园站 A口（≈320m，约 6 分钟步行）",
      nightOk: true,
      hours: "沿江骑楼街 24 小时免费开放，夜景灯光佳，平地无障碍",
      bikeNote: "沿江西路设有非机动车道，骑行友好",
      tags: ["24h室外", "推荐夜刷", "骑楼避雨", "平地友好"],
      estMins: 14,
      color: "#2563EB",
      portals: [
        { name: "南方大厦", wgs: [23.111324, 113.248006], gcj: [23.108636, 113.253329] },
        { name: "广州市登记保护文物单位-嘉南堂", wgs: [23.111240, 113.249080], gcj: [23.108552, 113.254403] },
        { name: "北平旅店旧址", wgs: [23.111599, 113.250345], gcj: [23.108911, 113.255668] },
        { name: "广州金融街", wgs: [23.111884, 113.251298], gcj: [23.109196, 113.256621] },
        { name: "愛群大酒店", wgs: [23.112044, 113.251543], gcj: [23.109356, 113.256866] },
        { name: "東亞酒店舊址", wgs: [23.113320, 113.253273], gcj: [23.110633, 113.258597] }
      ]
    },
    "23": {
      id: "23",
      name: "白天鹅宾馆",
      officialName: "MD 2026: 广州，白天鹅宾馆",
      category: "现代风尚",
      district: "荔湾区",
      address: "荔湾区 · 沙面南街 1 号（白鹅潭边）",
      metro: "1/6号线 黄沙站 F口（≈140m 至沙面桥，过桥步行约 600m）",
      nightOk: true,
      hours: "沙面岛及故乡水中庭 24 小时开放，夜景很美",
      bikeNote: "🚫 沙面全岛禁骑禁停共享单车，请停在六二三路或黄沙地铁站",
      tags: ["24h室外", "推荐夜刷", "禁骑区", "平地友好"],
      estMins: 16,
      color: "#059669",
      portals: [
        { name: "荔湾西关景区全景导览", wgs: [23.111810, 113.235432], gcj: [23.109126, 113.240758] },
        { name: "沙面导览", wgs: [23.110861, 113.235769], gcj: [23.108177, 113.241094] },
        { name: "东江纵队北撤谈判旧址", wgs: [23.109995, 113.236331], gcj: [23.107310, 113.241656] },
        { name: "沙面", wgs: [23.110086, 113.237697], gcj: [23.107400, 113.243022] },
        { name: "白天鹅门口狮", wgs: [23.109088, 113.237654], gcj: [23.106402, 113.242978] },
        { name: "白天鹅宾馆", wgs: [23.108464, 113.237483], gcj: [23.105778, 113.242807] }
      ]
    },
    "24": {
      id: "24",
      name: "广州火车站",
      officialName: "MD 2026: 广州，广州火车站",
      category: "现代风尚",
      district: "越秀区",
      address: "越秀区 · 环市西路 159 号",
      metro: "2/5号线 广州火车站 D1口（≈370m，约 7 分钟步行）",
      nightOk: true,
      hours: "站前广场 24 小时开放（平地无障碍）",
      bikeNote: "站前广场内禁骑，单车可停环市西路或地铁口旁",
      tags: ["24h室外", "平地友好"],
      estMins: 18,
      color: "#475569",
      portals: [
        { name: "省汽車客運站", wgs: [23.150665, 113.247871], gcj: [23.147993, 113.253196] },
        { name: "省站大笨钟", wgs: [23.150686, 113.248085], gcj: [23.148014, 113.253410] },
        { name: "Guangzhou Railway Station 广州火车站广场", wgs: [23.151125, 113.252278], gcj: [23.148453, 113.257604] },
        { name: "广东艺术中心石头", wgs: [23.147950, 113.252054], gcj: [23.145277, 113.257380] },
        { name: "先贤清真寺", wgs: [23.148468, 113.255509], gcj: [23.145796, 113.260835] },
        { name: "廣州蘭圃", wgs: [23.148318, 113.255894], gcj: [23.145646, 113.261221] }
      ]
    }
  },

  ROUTES: {
    night6_owcs: {
      id: "night6_owcs",
      tabLabel: "🌙 夜刷低保 6 任务 + OWCS 决赛",
      shortTitle: "推荐主方案 · 零折返夜刷拿牌 + 2号线直达看比赛",
      summary: {
        duration: "夜刷约 2 小时 + 决赛观赛 7.5 小时",
        distance: "MD 步行约 5.3 km · 全程轨道贯穿 2 号线",
        transitMix: "地铁 2/3 号线 + 步行 + 返程高德打车",
        hotelTip: "强推住 2 号线「公园前 / 海珠广场」"
      },
      description: "最稳、体能消耗最小的周末方案：周日凌晨 00:00–02:15 步行连刷官方「千年城脉线」6 个 24 小时室外任务直接拿下 MD 牌子，步行回酒店睡到 10:00 后，乘地铁 2 号线向北 6 站直达白云公园站寄存行李，轻松赶上 11:30–12:00 OWCS 总决赛日入场。",
      steps: [
        {
          refType: "venue",
          refId: "airport_t2",
          timeWindow: "周五晚 / 周六凌晨",
          actionHint: "落地白云机场进城",
          transferToNext: {
            primaryMode: "metro",
            modeBadges: ["metro", "taxi"],
            metroLines: ["3", "2"],
            distance: "约 32 km",
            duration: "地铁约 55 分钟 / 夜班打车约 45 分钟",
            cost: "地铁 ¥7 / 打车约 ¥100–130",
            title: "白云机场 → 公园前 / 海珠广场酒店",
            detail: "【若 23:15 前到 T2】机场北站乘 3 号线北延段（约 25 分钟）→ 嘉禾望岗站同站换乘 2 号线向南直达公园前/海珠广场（约 30 分钟）。【若周五 23:15 后或落地 T3】直接网约车/出租车走机场高速进城。",
            altOption: "T3 航站楼暂无直达地铁，深夜或拖大件行李建议直接打车；白天可乘广东城际或 3 号线高增接驳。",
            warning: "⚠️ 3号线机场北末班车 23:15（机场南 23:00），赶不上末班勿等，直接打车！",
            waypoints: ["hub_jiahe"],
            metroRoute: {
              board: "airportnorth",
              transfers: ["jiahewanggang"],
              alight: "gongyuanqian",
              segments: [
                { line: "3", from: "airportnorth", to: "jiahewanggang", stops: 4 },
                { line: "2", from: "jiahewanggang", to: "gongyuanqian", stops: 8 }
              ]
            },
            navModes: ["bus", "car"]
          }
        },
        {
          refType: "venue",
          refId: "hotel_hub",
          timeWindow: "周六白天（可选） / 周日 00:00 出发",
          actionHint: "入住休整 · 步行起刷（周六可乘 2→8 号线去 PENTA Coffee 领周边 & 沙园 IFS）",
          transferToNext: {
            primaryMode: "walk",
            modeBadges: ["walk"],
            metroLines: [],
            distance: "约 300–600 m",
            duration: "5–8 分钟",
            cost: "免费",
            title: "酒店步行至「06 广州解放纪念像/海珠广场」",
            detail: "周日 00:00 轻装出发（确认游戏内 MD 任务已上线并计入 12/6 当日）。从公园前/海珠广场酒店步行至海珠广场西侧起点 Portal「蔬菜水果」。",
            altOption: "若周六白天想去 PENTA Coffee 签到/刷 IFS：公园前站 1/2号线→昌岗站换 8号线→沙园站（约 22 分钟，¥3）。",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission",
          refId: "06",
          timeWindow: "周日 00:05 – 00:20",
          actionHint: "第 1 个任务 · 夜刷起点（全平地、夜间亮灯）",
          transferToNext: {
            primaryMode: "walk",
            modeBadges: ["walk", "bike"],
            metroLines: [],
            distance: "约 350 m",
            duration: "步行 5 分钟",
            cost: "免费",
            title: "沿江边步行东行至「05 天字码头」",
            detail: "从任务 06 尾点「肇庆会馆遗址」出来，沿沿江中路江边步道向东步行约 350 m 即达「中国人民银行旧址」开始天字码头。",
            altOption: "沿江中路人行道宽敞，也可扫共享单车 2 分钟骑过去。",
            navModes: ["walk", "ride"]
          }
        },
        {
          refType: "mission",
          refId: "05",
          timeWindow: "周日 00:25 – 00:45",
          actionHint: "第 2 个任务 · 珠江夜游码头北上进入北京路南段",
          transferToNext: {
            primaryMode: "walk",
            modeBadges: ["walk"],
            metroLines: [],
            distance: "约 450 m",
            duration: "步行 6–7 分钟",
            cost: "免费",
            title: "太平沙牌坊 → 北行步行至「02 大佛寺」",
            detail: "完成任务 05 尾点「太平沙牌坊」后，继续沿北京路南段向北穿过文明路/大南路，至惠福东路转入「廖承志举办新闻界招待会旧址」。",
            warning: "🚫 惠福东路与北京路为核心禁停/禁骑区，此段务必步行！",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission",
          refId: "02",
          timeWindow: "周日 00:52 – 01:10",
          actionHint: "第 3 个任务 · 惠福东路骑楼下无惧小雨，夜刷超快",
          transferToNext: {
            primaryMode: "walk",
            modeBadges: ["walk"],
            metroLines: [],
            distance: "约 160 m",
            duration: "步行 2 分钟",
            cost: "免费",
            title: "大佛寺殿堂 → 转出步行街「03 北京路古道遗址」",
            detail: "从大佛寺北侧步行 160 m 穿过西湖路即接上北京路步行街中段「北京路步行街」起点，无缝连刷。",
            warning: "🚫 北京路步行街全天禁骑，全程步行仅几百米。",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission",
          refId: "03",
          timeWindow: "周日 01:12 – 01:30",
          actionHint: "第 4 个任务 · 沿中轴线北行，凌晨零游客干扰",
          transferToNext: {
            primaryMode: "walk",
            modeBadges: ["walk"],
            metroLines: [],
            distance: "约 230 m",
            duration: "步行 3 分钟",
            cost: "免费",
            title: "北京路北端 → 东转中山四路「01 南越王宫」",
            detail: "从任务 03 尾点「越秀区全域旅游导览图（北京路）」右转进入中山四路，东行约 230 m 即达「南越王宫博物馆」外围点。",
            altOption: "如体力下降可在此停在中山五/四路扫单车，但 230m 步行更快。",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission",
          refId: "01",
          timeWindow: "周日 01:33 – 01:55",
          actionHint: "第 5 个任务 · 全程中山四路人行道外围点，24h 可 Hack",
          transferToNext: {
            primaryMode: "walk",
            modeBadges: ["walk", "bike"],
            metroLines: [],
            distance: "约 220 m",
            duration: "步行 3 分钟",
            cost: "免费",
            title: "农讲所旁 → 东行进入「07 广东贡院明远楼旧址」",
            detail: "从任务 01 尾点「Peasant Movement Institute」过德政北/越秀中路路口仅 220 m 即达「东平大押」。注意：07 号任务 6 个点都在省图围墙外/周边街道，夜间无需进图书馆大院。",
            warning: "🎉 完成任务 07 即达 6/24 任务，Mission Day 奖牌到手！回公园前/海珠广场酒店（约 1 km 骑车 5 分钟或步行 15 分钟）睡个好觉。",
            navModes: ["walk", "ride"]
          }
        },
        {
          refType: "mission",
          refId: "07",
          timeWindow: "周日 01:58 – 02:20（MD 达标！）",
          actionHint: "第 6 个任务 · 6/6 奖牌到手！回酒店休息至上午 10:00",
          transferToNext: {
            primaryMode: "metro",
            modeBadges: ["metro", "walk"],
            metroLines: ["2"],
            distance: "约 7.5 km",
            duration: "地铁约 16 分钟 + 寄存与步行约 12 分钟",
            cost: "地铁 ¥3（+ 寄存费约 ¥10–20）",
            title: "退房带行李 → 地铁 2 号线直达「白云公园站」寄存并进场",
            detail: "周日 10:20 前退房带行李到「公园前站 / 海珠广场站」，乘地铁 2 号线（往嘉禾望岗方向）直达「白云公园站」（公园前上车 6 站约 16 分钟，零换乘）。在站内柜或 C 口旁凯德广场·云尚「途简单」寄存大件行李后，从 C 口出向东步行 400 m（约 7 分钟）到达广州体育馆 1 号馆。",
            warning: "🧳 场馆安检严禁大件行李/瓶装水/长柄伞入内，务必在白云公园站寄存妥当！",
            waypoints: ["metro_baiyunpark"],
            metroRoute: {
              board: "gongyuanqian",
              alight: "baiyunpark_c",
              walkInLabel: "🏨 睡醒退房从公园前酒店进站",
              segments: [
                { line: "2", from: "gongyuanqian", to: "baiyunpark_c", stops: 6 }
              ]
            },
            navModes: ["bus", "car"]
          }
        },
        {
          refType: "venue",
          refId: "owcs_gym",
          timeWindow: "周日 11:30 – 19:45",
          actionHint: "OWCS 2026 总决赛 Day 5 观赛（19:00 Grand Final 开打）",
          transferToNext: {
            primaryMode: "taxi",
            modeBadges: ["taxi", "metro"],
            metroLines: ["2", "3"],
            distance: "约 27 km（至 T2）/ 约 25 km（至 T3）",
            duration: "打车约 35–42 分钟 / 地铁约 45 分钟（需含安检换乘）",
            cost: "网约车约 ¥70–100 / 地铁 ¥6",
            title: "⚠️ 19:45 硬离场红线 → 取行李直奔白云机场赶 22:00 航班",
            detail: "22:00 国内航班通常 21:15 截载值机！19:45 必须起身离场：步行 7 分钟回白云公园站/凯德广场取行李（约 20:00），直接用高德/滴滴叫网约车走白云大道北→机场高速直达 T2 或 T3（约 20:40 抵达，留足 35 分钟安检）。",
            altOption: "【纯地铁方案（仅限 T2 航站楼且轻装）】：20:00 前在白云公园站乘 2号线（4 站至嘉禾望岗，约 10 分钟）→ 换乘 3号线北延段直达机场北站（T2，约 25 分钟），约 20:45 到站。若在 T3 起飞请勿赌地铁，直接打车！",
            warning: "🚨 Grand Final 是 FT4（七局四胜），19:00 开打很可能打到 21:00 后！千万不要等颁奖结束，19:45–20:00 必须在散场潮前先走，否则打不到车会误机！",
            waypoints: ["metro_baiyunpark"],
            metroRoute: {
              board: "baiyunpark_c",
              transfers: ["jiahewanggang"],
              alight: "airportnorth",
              segments: [
                { line: "2", from: "baiyunpark_c", to: "jiahewanggang", stops: 4 },
                { line: "3", from: "jiahewanggang", to: "airportnorth", stops: 4 }
              ]
            },
            navModes: ["car", "bus"]
          }
        },
        {
          refType: "venue",
          refId: "airport_t2",
          timeWindow: "周日 20:40 抵达 → 22:00 起飞",
          actionHint: "值机安检返程（注意核对 T2 或 T3 航站楼）",
          transferToNext: null
        }
      ]
    },

    combo12_owcs: {
      id: "combo12_owcs",
      tabLabel: "⚡ 夜刷 6 + 晨刷 6（12 任务）+ OWCS",
      shortTitle: "进阶高产线 · 周日午夜+早起顺路北上至体育馆（可自由删减至 8–10 个）",
      summary: {
        duration: "夜刷 2h + 睡眠 5.5h + 早刷 2.5h + 观赛",
        distance: "MD 约 14 km（步行+单车+短途地铁）",
        transitMix: "步行 + 共享单车 + 地铁 5/2/1 号线",
        hotelTip: "住公园前站附近；08:00 后顺路北上"
      },
      description: "适合想顺便多拿几个 Mission 凑任务牌/打卡越秀公园的进阶方案：凌晨先刷完夜刷低保 6 个（06 → 05 → 02 → 03 → 01 → 07），回酒店睡到 07:45，08:00 越秀公园已开门后沿 10 → 21 → 20 → 24 一路向北/西刷到广州火车站（或顺带 08 → 09），再乘地铁直奔白云公园站看 OWCS。时间紧可跳过 08、09，24 号后直接 2 号线 4 站到白云公园（10 任务版）。",
      steps: [
        {
          refType: "mission",
          refId: "06",
          timeWindow: "周日 00:00 – 00:15",
          actionHint: "夜刷第 1 站 · 海珠广场",
          transferToNext: {
            primaryMode: "walk",
            modeBadges: ["walk", "bike"],
            metroLines: [],
            distance: "约 350 m",
            duration: "步行 5 分钟",
            cost: "免费",
            title: "沿江中路步行东行至「05 天字码头」",
            detail: "平地沿江步道直达。",
            navModes: ["walk", "ride"]
          }
        },
        {
          refType: "mission",
          refId: "05",
          timeWindow: "周日 00:20 – 00:40",
          actionHint: "夜刷第 2 站 · 天字码头",
          transferToNext: {
            primaryMode: "walk",
            modeBadges: ["walk"],
            metroLines: [],
            distance: "约 450 m",
            duration: "步行 6 分钟",
            cost: "免费",
            title: "北京路南段北行至「02 大佛寺」",
            detail: "惠福东路核心禁停区，步行前往。",
            warning: "🚫 惠福东路/北京路禁骑",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission",
          refId: "02",
          timeWindow: "周日 00:46 – 01:02",
          actionHint: "夜刷第 3 站 · 大佛寺",
          transferToNext: {
            primaryMode: "walk",
            modeBadges: ["walk"],
            metroLines: [],
            distance: "约 160 m",
            duration: "步行 2 分钟",
            cost: "免费",
            title: "出西湖路至「03 北京路古道遗址」",
            detail: "无缝衔接步行街中段。",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission",
          refId: "03",
          timeWindow: "周日 01:04 – 01:20",
          actionHint: "夜刷第 4 站 · 北京路古道",
          transferToNext: {
            primaryMode: "walk",
            modeBadges: ["walk"],
            metroLines: [],
            distance: "约 230 m",
            duration: "步行 3 分钟",
            cost: "免费",
            title: "右转中山四路至「01 南越王宫」",
            detail: "全部外围人行道点位。",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission",
          refId: "01",
          timeWindow: "周日 01:23 – 01:42",
          actionHint: "夜刷第 5 站 · 南越王宫",
          transferToNext: {
            primaryMode: "walk",
            modeBadges: ["walk"],
            metroLines: [],
            distance: "约 220 m",
            duration: "步行 3 分钟",
            cost: "免费",
            title: "过路口至「07 明远楼旧址」",
            detail: "刷完即达 6 个任务保底，回酒店睡到 07:45。",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission",
          refId: "07",
          timeWindow: "周日 01:45 – 02:05（保底完成 · 回酒店睡 5.5h）",
          actionHint: "夜刷第 6 站 · 睡醒退房后于 08:00 带着或寄存好行李转战越秀公园",
          transferToNext: {
            primaryMode: "metro",
            modeBadges: ["metro", "bike"],
            metroLines: ["2"],
            distance: "约 1.8 km",
            duration: "地铁 2 站约 8 分钟（或骑车 8 分钟）",
            cost: "地铁 ¥2 / 单车 ¥1.5",
            title: "08:00 早晨再出发：公园前站 → 2 号线「越秀公园站 B1口」",
            detail: "建议先把大件行李寄存在 2 号线公园前/广州火车站/白云公园站。越秀公园 06:00 已开门，乘 2 号线往嘉禾望岗方向坐 2 站到越秀公园站 B1 口进西门（五羊雕像起点），一路向东刷出东门，免走回头路。",
            warning: "⚠️ 越秀公园内全园禁骑且有山坡石阶，东门出园后再骑车。",
            metroRoute: {
              board: "gongyuanqian",
              alight: "yuexiupark_b1",
              walkInLabel: "🏨 08:00 睡醒从公园前酒店进站",
              segments: [
                { line: "2", from: "gongyuanqian", to: "yuexiupark_b1", stops: 2 }
              ]
            },
            navModes: ["bus", "ride", "car"]
          }
        },
        {
          refType: "mission",
          refId: "10",
          timeWindow: "周日 08:15 – 08:45",
          actionHint: "晨刷第 7 站 · 越秀公园西门进 → 东门出（仅白天可刷）",
          transferToNext: {
            primaryMode: "bike",
            modeBadges: ["bike", "metro"],
            metroLines: ["5"],
            distance: "约 1.6 km",
            duration: "单车骑行 7–9 分钟",
            cost: "¥1.5",
            title: "越秀公园东门 → 沿环市东路骑行至「21 花园酒店」",
            detail: "从任务 10 尾点「越秀公园东门」出园，在环市中/东路扫共享单车一路向东平路骑行约 1.6 km 直达淘金「花园酒店」。",
            altOption: "若从西门进出，可在小北站或火车站转 5 号线到淘金站 A 口。",
            navModes: ["ride", "walk", "bus"]
          }
        },
        {
          refType: "mission",
          refId: "21",
          portalOrder: [2, 0, 1, 3, 4, 5],
          timeWindow: "周日 08:55 – 09:10",
          actionHint: "晨刷第 8 站 · 花园酒店（21.3 入口 → 21.6 出口）",
          transferToNext: {
            primaryMode: "walk",
            modeBadges: ["walk"],
            metroLines: [],
            distance: "约 196 m",
            duration: "步行 3 分钟",
            cost: "免费",
            title: "花园酒店大堂侧 → 步行过街即达「20.6 淘金口袋公园」",
            detail: "由 21.6 出口过环市东路人行横道/地下通道直接接上 20.6 淘金口袋公园。",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission",
          refId: "20",
          portalOrder: [5, 4, 0, 1, 3, 2],
          timeWindow: "周日 09:12 – 09:26",
          actionHint: "晨刷第 9 站 · 白云宾馆（20.6 入口 → 20.3 出口）",
          transferToNext: {
            primaryMode: "metro",
            modeBadges: ["metro"],
            metroLines: ["5"],
            distance: "约 2.8 km",
            duration: "地铁 2 站约 10 分钟（含进出站）",
            cost: "地铁 ¥2",
            title: "淘金站 B口（白云宾馆门口）→ 地铁 5 号线 2 站至「广州火车站 D1口（24.6 兰圃）」",
            detail: "在 20.3 白云宾馆门口淘金站 B 口下地铁，乘 5 号线（往滘口方向）2 站（经小北）到广州火车站，D1 口出先刷 24.6 广州兰圃与先贤清真寺，再向西至火车站广场收尾。",
            metroRoute: {
              board: "taojin_b",
              alight: "gztrain_d1",
              segments: [
                { line: "5", from: "taojin_b", to: "gztrain_d1", stops: 2 }
              ]
            },
            navModes: ["bus", "car"]
          }
        },
        {
          refType: "mission",
          refId: "24",
          portalOrder: [5, 4, 2, 1, 0, 3],
          timeWindow: "周日 09:38 – 10:00",
          actionHint: "晨刷第 10 站 · 广州火车站（24.6 入口 → 24.4 出口；若时间紧可在此 2号线直去体育馆）",
          transferToNext: {
            primaryMode: "bike",
            modeBadges: ["bike", "metro"],
            metroLines: ["2", "1"],
            distance: "约 1.9 km",
            duration: "单车 9 分钟 / 地铁换乘约 16 分钟",
            cost: "单车 ¥1.5 / 地铁 ¥2",
            title: "24.4 广东艺术中心外骑车南下至「08.6 关帝庙巷 / 光孝寺」（时间紧张可跳过 08/09）",
            detail: "从 24.4 广东艺术中心石头沿人民北路向南骑共享单车约 1.9 km（9 分钟）直达 08.6 关帝庙巷（光孝寺北侧），自北向南刷到 08.1 西门口。如已过 10:15，直接从广州火车站乘 2 号线北上 4 站（10 分钟）到白云公园站看 OWCS。",
            navModes: ["ride", "bus"]
          }
        },
        {
          refType: "mission",
          refId: "08",
          portalOrder: [5, 4, 3, 2, 1, 0],
          timeWindow: "周日 10:10 – 10:28",
          actionHint: "晨刷第 11 站 · 光孝寺（08.6 入口 → 08.1 出口）",
          transferToNext: {
            primaryMode: "metro",
            modeBadges: ["metro", "bike"],
            metroLines: ["1"],
            distance: "约 804 m",
            duration: "地铁 1 站或骑车 4 分钟",
            cost: "¥1.5–2",
            title: "08.1 西门瓮城（西门口站 C口）→ 1 号线 1 站 / 骑车至「09.1 陈家祠 E口」",
            detail: "从 08.1 西门瓮城旁的西门口站 C 口乘 1 号线 1 站至陈家祠站 E 口（出站 20m 即 09.1），或沿中山七路向西骑行 804 m（4 分钟）。",
            metroRoute: {
              board: "ximenkou_c",
              alight: "chenjiaci_e",
              segments: [
                { line: "1", from: "ximenkou_c", to: "chenjiaci_e", stops: 1 }
              ]
            },
            navModes: ["ride", "bus", "walk"]
          }
        },
        {
          refType: "mission",
          refId: "09",
          timeWindow: "周日 10:35 – 10:55（12 任务达成！）",
          actionHint: "晨刷第 12 站 · 陈家祠（距开赛还有 1 小时，正好乘地铁赴赛场）",
          transferToNext: {
            primaryMode: "metro",
            modeBadges: ["metro", "taxi"],
            metroLines: ["1", "2"],
            distance: "约 9.5 km",
            duration: "地铁约 28 分钟 / 打车约 25 分钟",
            cost: "地铁 ¥4 / 打车约 ¥28–35",
            title: "陈家祠站 E口 → 1 号线至公园前换 2 号线 →「白云公园站 C口」",
            detail: "从陈家祠站 E 口乘 1 号线往广州东站方向（2 站）到公园前站，站内换乘 2 号线往嘉禾望岗方向（6 站）直达白云公园站 C 口，在站内/凯德云尚取或存行李，步行 400 m 至广州体育馆 1 号馆。",
            warning: "⏰ 约 11:30 抵达赛场，刚好赶上 12:00/12:30 OWCS Day 5 开场！",
            waypoints: ["metro_baiyunpark"],
            metroRoute: {
              board: "chenjiaci_e",
              transfers: ["gongyuanqian"],
              alight: "baiyunpark_c",
              segments: [
                { line: "1", from: "chenjiaci_e", to: "gongyuanqian", stops: 2 },
                { line: "2", from: "gongyuanqian", to: "baiyunpark_c", stops: 6 }
              ]
            },
            navModes: ["bus", "car"]
          }
        },
        {
          refType: "venue",
          refId: "owcs_gym",
          timeWindow: "周日 11:30 – 19:45",
          actionHint: "OWCS 总决赛观赛（记住 19:45 硬离场红线！）",
          transferToNext: {
            primaryMode: "taxi",
            modeBadges: ["taxi", "metro"],
            metroLines: ["2", "3"],
            distance: "约 27 km",
            duration: "打车 35–42 分钟",
            cost: "约 ¥70–100",
            title: "19:45 离场取行李 → 打车直奔白云机场 T2 / T3",
            detail: "务必提前叫车走机场高速，最晚 20:45 前到航站楼安检，确保赶上 22:00 起飞。",
            warning: "🚨 勿等 19:00 Grand Final 打满 7 局结束才走！",
            waypoints: ["metro_baiyunpark"],
            metroRoute: {
              board: "baiyunpark_c",
              transfers: ["jiahewanggang"],
              alight: "airportnorth",
              segments: [
                { line: "2", from: "baiyunpark_c", to: "jiahewanggang", stops: 4 },
                { line: "3", from: "jiahewanggang", to: "airportnorth", stops: 4 }
              ]
            },
            navModes: ["car", "bus"]
          }
        },
        {
          refType: "venue",
          refId: "airport_t2",
          timeWindow: "周日 20:40 抵达 → 22:00 起飞",
          actionHint: "值机安检返程",
          transferToNext: null
        }
      ]
    },

    full24_atlas: {
      id: "full24_atlas",
      tabLabel: "🗺️ 24 任务全城转场图谱（含交通方式）",
      shortTitle: "周六前 18 任务 + 周日 00:00 夜刷最后 6 个开牌（纯步行/单车收尾）",
      summary: {
        duration: "前 18 站约 6–7h（周六白天）+ 最后 6 站约 1.5–2h（周日 00:00 零点开牌）",
        distance: "全线直线 33.3 km（最后 6 站紧靠在一起，任务间合计仅 1.1 km）",
        transitMix: "前 18 站地铁/单车/步行 · 最后 6 站纯步行/共享单车零地铁",
        hotelTip: "最后 6 站紧邻公园前/海珠广场酒店，02:00 前拿牌回酒店睡饱看 OWCS！"
      },
      description: "专门按「周六先刷前 18 个（含海心桥、越秀公园等日间限定点）→ 留最后 6 个紧靠在一起的 24 小时可夜刷任务等周日 00:00 补刷开牌」重新编排：前 18 站（19 → 18 → 17 → 15 → 16 → 14 → 13 → 20 → 21 → 10 → 24 → 08 → 09 → 11 → 23 → 12 → 22 → 04），周日 00:00 零点后纯步行连刷（06 → 05 → 02 → 03 → 01 → 07），6 个任务全在海珠广场—北京路—中山四路步行圈内，刷完直接回公园前/海珠广场酒店睡觉！",
      steps: [
        {
          refType: "mission", refId: "19", portalOrder: [5, 4, 3, 2, 0, 1],
          timeWindow: "周六第 1 站 · 珠影星光城（19.6 进 → 19.2 出）", actionHint: "3/8号线 客村站 D口附近，自南向北刷至丽影广场",
          transferToNext: {
            primaryMode: "metro", modeBadges: ["metro", "bike"], metroLines: ["3"], distance: "约 1.1 km", duration: "地铁 1 站约 6 分钟 / 单车 6 分钟", cost: "¥2 / ¥1.5",
            title: "19.2 丽影广场（客村站 D口）→ 3 号线 1 站 / 骑车至「18.4 广州塔广场（广州塔站 B口）」",
            detail: "从 19.2 丽影广场步行约 80 m 到客村站 D 口，乘 3 号线北行 1 站到广州塔站 B 口出即近 18.4 广州塔广场；亦可沿艺苑路向北骑共享单车约 6 分钟直达。",
            metroRoute: {
              board: "kecun_d",
              alight: "cantontower_b",
              segments: [
                { line: "3", from: "kecun_d", to: "cantontower_b", stops: 1 }
              ]
            },
            warning: "🚫 广州塔观景平台及江边禁停单车，骑车请停在艺苑路/新港中路或广州塔广场外围。", navModes: ["bus", "ride", "walk"]
          }
        },
        {
          refType: "mission", refId: "18", portalOrder: [3, 4, 5, 0, 2, 1],
          timeWindow: "周六第 2 站 · 广州塔（18.4 进 → 18.2 出）", actionHint: "从南侧广州塔广场绕塔一圈收尾于西北侧「18.2 媒体港」",
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk"], metroLines: [], distance: "约 280 m", duration: "步行 4 分钟", cost: "免费（需预约）",
            title: "18.2 媒体港 → 沿阅江西路西行 280m 直上「17.6 海心桥」南端！",
            detail: "做完 18.2 媒体港后无需绕回广州塔北广场，直接沿阅江西路向西步行 280 m（4 分钟）即达海心桥南端入口（17.6 海心桥），过安检上桥一路向北跨江！",
            warning: "⚠️ 海心桥仅 07:00–23:00 开放且周末需「海心桥」官微实名预约，务必安排在周六白天完成！", navModes: ["walk"]
          }
        },
        {
          refType: "mission", refId: "17", portalOrder: [5, 4, 3, 2, 1, 0],
          timeWindow: "周六第 3 站 · 海心桥（⚠️日间限定｜17.6 进 → 17.1 出）", actionHint: "南端上桥跨江过海心沙，北口「17.1 I LOVE GZ」出来",
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk"], metroLines: [], distance: "约 90 m", duration: "步行 1–2 分钟", cost: "免费",
            title: "17.1 I LOVE GZ → 过临江大道斑马线 90m 即达「15.6 花城广场石碑」",
            detail: "出 17.1 海心沙北口直接向北穿过斑马线 90 m 即进入花城广场南端「15.6 The Stone of Huacheng Square」，全程零绕行。",
            warning: "🚫 花城广场与海心沙核心区全天禁骑。", navModes: ["walk"]
          }
        },
        {
          refType: "mission", refId: "15", portalOrder: [5, 4, 0, 1, 3, 2],
          timeWindow: "周六第 4 站 · 广州大剧院（15.6 进 → 15.3 出）", actionHint: "由南向北经大剧院至北侧「15.3 广州少年宫」",
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk"], metroLines: [], distance: "约 135 m", duration: "步行 2 分钟", cost: "免费",
            title: "15.3 广州少年宫 → 向东横穿花城广场绿地 135m 至「16.3 亚运投影」",
            detail: "从大剧院北侧少年宫向东穿过花城广场中轴步桥，仅 135 m（2 分钟）即达「16.3 亚运投影」。",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission", refId: "16", portalOrder: [2, 1, 0, 3, 4, 5],
          timeWindow: "周六第 5 站 · 广州图书馆（16.3 进 → 16.6 出）", actionHint: "从图书馆西侧广场一路向北收尾于「16.6 K11」",
          transferToNext: {
            primaryMode: "metro", modeBadges: ["metro", "bike"], metroLines: ["APM"], distance: "约 1.4 km", duration: "APM 线 3 站约 9 分钟 / 单车 8 分钟", cost: "¥2 / ¥1.5",
            title: "16.6 K11（花城大道站 B口）→ APM 北行 3 站 / 骑车至「14.1 天河南商业街（天河南站 A口）」",
            detail: "在 K11 西侧步行约 170 m 至 APM 花城大道站 B 口，乘 APM 线（往林和西方向）3 站至天河南站 A 口出站步行约 60 m 即达「14.1 天河南商业街」；或到珠江东路/华夏路外扫单车沿体育西路向北骑 8 分钟。",
            metroRoute: {
              board: "huachengave_b",
              alight: "tianhenan_a",
              segments: [
                { line: "APM", from: "huachengave_b", to: "tianhenan_a", stops: 3 }
              ]
            },
            altOption: "APM 线独立计费 ¥2，刷羊城通/乘车码即可。", navModes: ["bus", "ride"]
          }
        },
        {
          refType: "mission", refId: "14", portalOrder: [0, 1, 2, 3, 4, 5],
          timeWindow: "周六第 6 站 · 天环 Parc Central（14.1 进 → 14.6 出）", actionHint: "自南向北穿过天环地面公园至「14.6 正佳广场」",
          transferToNext: {
            primaryMode: "metro", modeBadges: ["metro", "bike"], metroLines: ["APM", "3"], distance: "约 950 m", duration: "APM 2 站约 6 分钟 / 单车 6 分钟", cost: "¥2 / ¥1.5",
            title: "14.6 正佳广场（体育中心南站 A口）→ APM 2 站至「林和西站 D口（13.1 拥抱世界）」",
            detail: "从正佳西侧步行约 290 m 至 APM 体育中心南站 A 口，乘 APM 线 2 站到林和西站 D 口出向北步行约 250 m 即达 13.1；或沿体育东路/天河北路骑共享单车向北约 950 m（6 分钟）。",
            metroRoute: {
              board: "tiyuzhongxinnan_a",
              alight: "linhexi_d",
              segments: [
                { line: "APM", from: "tiyuzhongxinnan_a", to: "linhexi_d", stops: 2 }
              ]
            },
            navModes: ["bus", "ride"]
          }
        },
        {
          refType: "mission", refId: "13", portalOrder: [0, 1, 2, 3, 4, 5],
          timeWindow: "周六第 7 站 · 中信大厦（13.1 进 → 13.6 出）", actionHint: "天河北路一路向北收尾于「13.6 体院浮雕」",
          transferToNext: {
            primaryMode: "metro", modeBadges: ["metro", "taxi"], metroLines: ["3", "5"], distance: "约 3.8 km", duration: "地铁约 18 分钟 / 打车约 11 分钟", cost: "地铁 ¥3 / 打车约 ¥16",
            title: "13.6 体院浮雕（林和西站 D口）→ 3号线 2站换 5号线 5站 →「淘金站 B口（20.6）」",
            detail: "从 13.6 步行约 360 m 至林和西站 D 口，乘 3 号线南行 2 站（经体育西路）到珠江新城站，站内换乘 5 号线（往滘口方向）5 站至淘金站 B 口出向东步行约 180 m 即达「20.6 淘金口袋公园」。",
            metroRoute: {
              board: "linhexi_d",
              transfers: ["zhujiangnewtown"],
              alight: "taojin_b",
              segments: [
                { line: "3", from: "linhexi_d", to: "zhujiangnewtown", stops: 2 },
                { line: "5", from: "zhujiangnewtown", to: "taojin_b", stops: 5 }
              ]
            },
            altOption: "不想折腾换乘，从林和西路直接打车走广园快速/环市东路仅约 11 分钟（¥16）。", navModes: ["bus", "car"]
          }
        },
        {
          refType: "mission", refId: "20", portalOrder: [5, 4, 0, 1, 2, 3],
          timeWindow: "周六第 8 站 · 白云宾馆（20.6 进 → 20.4 出）", actionHint: "由东向西顺环市东路刷至「20.4 环市东广场」",
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk"], metroLines: [], distance: "约 80 m", duration: "步行 1–2 分钟", cost: "免费",
            title: "20.4 环市东广场 → 过环市东路人行横道/地下通道 80m 即达「21.5 花园酒店喷泉」",
            detail: "过街即到对面花园酒店门前喷泉，步行仅 80 米。",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission", refId: "21", portalOrder: [4, 5, 3, 1, 0, 2],
          timeWindow: "周六第 9 站 · 花园酒店（21.5 进 → 21.3 出）", actionHint: "绕花园酒店前广场收尾于西北侧「21.3 大飙客」",
          transferToNext: {
            primaryMode: "bike", modeBadges: ["bike", "metro"], metroLines: ["5"], distance: "约 1.4 km", duration: "单车 7 分钟 / 5号线 1 站+步行 7 分钟", cost: "¥1.5 / ¥2",
            title: "21.3 大飙客 → 环市中路西骑 1.4 km / 5号线「淘金 B口 → 小北 A口」至「10.6 越秀公园东门」",
            detail: "沿环市中路非机动车道向西骑共享单车约 7 分钟直达「10.6 越秀公园东门」；也可从淘金站 B 口乘 5 号线 1 站至小北站 A 口出站向西步行约 520 m 入东门。",
            metroRoute: {
              board: "taojin_b",
              alight: "xiaobei_a",
              segments: [
                { line: "5", from: "taojin_b", to: "xiaobei_a", stops: 1 }
              ]
            },
            warning: "⚠️ 越秀公园 06:00–22:00 开放且园内严禁骑行，单车停在东门外再入园！", navModes: ["ride", "bus"]
          }
        },
        {
          refType: "mission", refId: "10", portalOrder: [5, 4, 3, 2, 1, 0],
          timeWindow: "周六第 10 站 · 广州古城墙（⚠️日间限定｜10.6 进 → 10.1 出）", actionHint: "东门进一路沿着古城墙向西刷下五羊雕像出西门",
          transferToNext: {
            primaryMode: "metro", modeBadges: ["metro", "bike"], metroLines: ["2"], distance: "约 977 m", duration: "单车 5 分钟 / 2 号线 1 站 5 分钟", cost: "¥1.5 / ¥2",
            title: "10.1 五羊雕像（越秀公园站 B1口）→ 2 号线 1 站 / 骑车至「24.6 广州兰圃（广州火车站 D1口）」",
            detail: "出越秀公园西门沿解放北路向北骑车 5 分钟（977 m）直达「24.6 广州兰圃」；也可进越秀公园站 B1 口乘 2 号线 1 站至广州火车站 D1 口。",
            metroRoute: {
              board: "yuexiupark_b1",
              alight: "gztrain_d1",
              segments: [
                { line: "2", from: "yuexiupark_b1", to: "gztrain_d1", stops: 1 }
              ]
            },
            navModes: ["ride", "bus"]
          }
        },
        {
          refType: "mission", refId: "24", portalOrder: [5, 4, 2, 1, 0, 3],
          timeWindow: "周六第 11 站 · 广州火车站（24.6 进 → 24.4 出）", actionHint: "从兰圃经火车站广场绕至南侧「24.4 广东艺术中心石头」",
          transferToNext: {
            primaryMode: "bike", modeBadges: ["bike", "metro"], metroLines: ["2", "1"], distance: "约 1.9 km", duration: "单车 9 分钟 / 地铁约 16 分钟", cost: "¥1.5 / ¥3",
            title: "24.4 广东艺术中心 → 沿人民北路南骑 1.9 km / 地铁至「08.6 关帝庙巷（光孝寺）」",
            detail: "从 24.4 沿人民北路向南骑共享单车约 9 分钟直达 08.6 关帝庙巷；如乘地铁可从广州火车站 D1 口乘 2 号线 3 站到公园前换 1 号线 1 站至西门口站 C 口。",
            metroRoute: {
              board: "gztrain_d1",
              transfers: ["gongyuanqian"],
              alight: "ximenkou_c",
              segments: [
                { line: "2", from: "gztrain_d1", to: "gongyuanqian", stops: 3 },
                { line: "1", from: "gongyuanqian", to: "ximenkou_c", stops: 1 }
              ]
            },
            navModes: ["ride", "bus"]
          }
        },
        {
          refType: "mission", refId: "08", portalOrder: [5, 4, 3, 2, 1, 0],
          timeWindow: "周六第 12 站 · 光孝寺（08.6 进 → 08.1 出）", actionHint: "自北向南穿过祝寿巷收尾于「08.1 西门瓮城遗址（西门口 C口）」",
          transferToNext: {
            primaryMode: "metro", modeBadges: ["metro", "bike"], metroLines: ["1"], distance: "约 804 m", duration: "1 号线 1 站 5 分钟 / 单车 4 分钟", cost: "¥2 / ¥1.5",
            title: "08.1 西门瓮城（西门口站 C口）→ 1 号线 1 站 / 骑车至「09.1 陈家祠 E口」",
            detail: "从 08.1 旁的西门口站 C 口乘 1 号线 1 站至陈家祠站 E 口（出站 15 m 即 09.1）；或沿中山七路向西骑单车 4 分钟直达。",
            metroRoute: {
              board: "ximenkou_c",
              alight: "chenjiaci_e",
              segments: [
                { line: "1", from: "ximenkou_c", to: "chenjiaci_e", stops: 1 }
              ]
            },
            navModes: ["bus", "ride", "walk"]
          }
        },
        {
          refType: "mission", refId: "09", portalOrder: [0, 1, 2, 4, 5, 3],
          timeWindow: "周六第 13 站 · 陈家祠（09.1 进 → 09.4 出）", actionHint: "经陈氏书院与动感小西关收尾于西侧「09.4 荔湾体育馆」",
          transferToNext: {
            primaryMode: "bike", modeBadges: ["bike", "metro"], metroLines: ["1"], distance: "约 1.5 km", duration: "单车 7 分钟 / 1 号线 1 站+步行 12 分钟", cost: "¥1.5 / ¥2",
            title: "09.4 荔湾体育馆 → 康王中路骑车南下 / 1 号线「陈家祠 E口 → 长寿路 D2口」至「11.6 永庆坊」",
            detail: "从荔湾体育馆外沿康王中路向南骑共享单车约 7 分钟直达恩宁路外「11.6 永庆坊导览图」；若乘地铁可乘 1 号线南行 1 站到长寿路站 D2 口步行前往。",
            metroRoute: {
              board: "chenjiaci_e",
              alight: "changshoulu_d2",
              segments: [
                { line: "1", from: "chenjiaci_e", to: "changshoulu_d2", stops: 1 }
              ]
            },
            warning: "🚫 永庆坊街区内禁骑，单车请停在恩宁路两侧。", navModes: ["ride", "bus"]
          }
        },
        {
          refType: "mission", refId: "11", portalOrder: [5, 4, 3, 2, 0, 1],
          timeWindow: "周六第 14 站 · 永庆坊（11.6 进 → 11.2 出）", actionHint: "自西向东穿过永庆大街与粤剧博物馆收尾于「11.2 詹天佑故居」",
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk"], metroLines: [], distance: "约 448 m", duration: "步行 6 分钟", cost: "免费",
            title: "11.2 詹天佑故居 → 过黄沙大道天桥南行 448m 至「23.1 沙面北桥（白天鹅宾馆）」",
            detail: "出恩宁路向南经黄沙大道人行天桥（或黄沙地铁站地下通道）过桥即到沙面岛北口「23.1 荔湾西关景区全景导览」。",
            warning: "🚫 沙面全岛严禁骑行或停放共享单车，此段纯步行。", navModes: ["walk"]
          }
        },
        {
          refType: "mission", refId: "23", portalOrder: [0, 1, 2, 5, 4, 3],
          timeWindow: "周六第 15 站 · 白天鹅宾馆（23.1 进 → 23.4 出）", actionHint: "先下白鹅潭「23.6 白天鹅宾馆」再绕东至「23.4 沙面」",
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk"], metroLines: [], distance: "约 199 m", duration: "步行 3 分钟", cost: "免费",
            title: "23.4 沙面 → 沿沙面岛主街东行 199m 无缝衔接「12.1 友好园 @Shamian」",
            detail: "顺沙面岛向东步行仅 199 m（3 分钟）即接上十三行博物馆组，免除进出沙面折返！",
            warning: "🚫 沙面与文化公园全园禁骑，纯步行最快。", navModes: ["walk"]
          }
        },
        {
          refType: "mission", refId: "12", portalOrder: [0, 1, 2, 3, 4, 5],
          timeWindow: "周六第 16 站 · 广州十三行博物馆（12.1 进 → 12.6 出）", actionHint: "自西向东穿过文化公园收尾于东门「12.6 十三行科技文化中心浮雕」",
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk"], metroLines: [], distance: "约 151 m", duration: "步行 2 分钟", cost: "免费",
            title: "12.6 十三行浮雕 → 过人民桥下东行 151m 即达「22.1 南方大厦」",
            detail: "沿西堤二马路向东穿过人民桥下仅 151 m（2 分钟）即达「22.1 南方大厦」。",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission", refId: "22", portalOrder: [0, 1, 2, 3, 4, 5],
          timeWindow: "周六第 17 站 · 爱群大厦（22.1 进 → 22.6 出）", actionHint: "沿沿江西路骑楼街向东一路刷至「22.6 东亚酒店旧址」",
          transferToNext: {
            primaryMode: "bike", modeBadges: ["bike", "walk"], metroLines: [], distance: "约 1.1 km", duration: "单车 5 分钟 / 步行 13 分钟", cost: "¥1.5 / 免费",
            title: "22.6 东亚酒店旧址 → 沿解放南路/人民南路北上 1.1 km 至「04.1 五仙古观」",
            detail: "从爱群大厦东侧北上长堤大马路→解放南路或人民南路骑共享单车约 5 分钟（步行 13 分钟）直达惠福西路「04.1 五仙古观」。",
            navModes: ["ride", "walk"]
          }
        },
        {
          refType: "mission", refId: "04", portalOrder: [0, 1, 2, 3, 4, 5],
          timeWindow: "周六第 18 站 · 五仙古观（04.1 进 → 04.6 出 · 周六收工！）", actionHint: "自西向东收尾于「04.6 惠福路口袋公园」（紧邻公园前/海珠广场酒店区，可先休息或吃宵夜等周日 00:00！）",
          nightCutoff: true,
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk", "bike"], metroLines: [], distance: "约 647 m", duration: "步行 8 分钟 / 单车 3 分钟", cost: "免费",
            title: "🌙 周日 00:00 零点开牌启动：04.6 / 酒店 → 步行至「06.1 海珠广场」",
            detail: "周六完成前 18 个后务必停下，等周日 00:00 确认 Scanner 进入 12/6 活动窗，再从海珠广场/公园前酒店（或 04.6 惠福路口袋公园向南步行 647 m）起刷最后 6 个！以下 6 个全部 24h 室外可刷且总间距仅 1.1 km，纯步行/单车无需坐地铁。",
            warning: "⏰ 注意卡点：最后 6 个任务必须在周日 00:00 后 Hack，才能点亮 12/6 Mission Day 奖牌！", navModes: ["walk", "ride"]
          }
        },
        {
          refType: "mission", refId: "06", portalOrder: [0, 1, 2, 3, 4, 5], nightBatch: true,
          timeWindow: "周日 00:00 夜刷第 1/6 · 海珠广场（06.1 进 → 06.6 出）", actionHint: "24h 室外平地亮灯 · 西向东穿过海珠广场",
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk", "bike"], metroLines: [], distance: "约 190 m", duration: "步行 3 分钟", cost: "免费",
            title: "06.6 肇庆会馆遗址 → 沿江中路东行 190m 即达「05.1 中国人民银行旧址」",
            detail: "沿着珠江边平地步道向东步行仅 190 m（3 分钟）即达天字码头起点。",
            navModes: ["walk", "ride"]
          }
        },
        {
          refType: "mission", refId: "05", portalOrder: [0, 1, 2, 3, 4, 5], nightBatch: true,
          timeWindow: "周日 00:20 夜刷第 2/6 · 天字码头（05.1 进 → 05.6 出）", actionHint: "24h 室外平地 · 沿北京南路北上至「05.6 太平沙牌坊」",
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk"], metroLines: [], distance: "约 387 m", duration: "步行 5 分钟", cost: "免费",
            title: "05.6 太平沙牌坊 → 北京路南段北行 387m 至「02.1 廖承志旧址」",
            detail: "沿北京路南段向北穿过万福路/文明路步行 5 分钟即转入惠福东路大佛寺。",
            warning: "🚫 惠福东路与北京路属禁骑/禁停核心区，纯步行更顺。", navModes: ["walk"]
          }
        },
        {
          refType: "mission", refId: "02", portalOrder: [0, 1, 2, 3, 4, 5], nightBatch: true,
          timeWindow: "周日 00:40 夜刷第 3/6 · 大佛寺（02.1 进 → 02.6 出）", actionHint: "24h 室外骑楼 · 绕寺外街道至北侧「02.6 大佛寺殿堂」",
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk"], metroLines: [], distance: "约 151 m", duration: "步行 2 分钟", cost: "免费",
            title: "02.6 大佛寺殿堂 → 转出西湖路 151m 即达「03.1 北京路步行街」",
            detail: "仅 151 m 步行 2 分钟即无缝切入北京路步行街中段，凌晨零游客干扰。",
            warning: "🚫 北京路步行街禁骑。", navModes: ["walk"]
          }
        },
        {
          refType: "mission", refId: "03", portalOrder: [0, 1, 2, 3, 4, 5], nightBatch: true,
          timeWindow: "周日 01:00 夜刷第 4/6 · 北京路古道遗址（03.1 进 → 03.6 出）", actionHint: "24h 室外步行街 · 自南向北刷至「03.6 北京路北端」",
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk"], metroLines: [], distance: "约 201 m", duration: "步行 3 分钟", cost: "免费",
            title: "03.6 北京路北端 → 右转中山四路东行 201m 至「01.1 南越王宫博物馆」",
            detail: "右转进入中山四路平地人行道仅走 201 m（3 分钟）即开始南越王宫外围点。",
            navModes: ["walk"]
          }
        },
        {
          refType: "mission", refId: "01", portalOrder: [0, 1, 2, 3, 4, 5], nightBatch: true,
          timeWindow: "周日 01:20 夜刷第 5/6 · 南越王博物院（01.1 进 → 01.6 出）", actionHint: "24h 室外街道点 · 沿中山四路东行至「01.6 农讲所」",
          transferToNext: {
            primaryMode: "walk", modeBadges: ["walk", "bike"], metroLines: [], distance: "约 208 m", duration: "步行 3 分钟", cost: "免费",
            title: "01.6 农讲所 → 过越秀中路路口东行 208m 至「07.1 东平大押」",
            detail: "穿过德政北/越秀中路路口仅 208 m 即进入最后一个任务（全部外围街道点，夜间无需进图书馆院内）。",
            navModes: ["walk", "ride"]
          }
        },
        {
          refType: "mission", refId: "07", portalOrder: [0, 1, 2, 3, 4, 5], nightBatch: true,
          timeWindow: "周日 01:45 夜刷第 6/6 · 广东贡院明远楼旧址（24/24 全制霸 + 开牌！）", actionHint: "🎉 6/6 开牌 & 24/24 制霸双达成！步行/骑车回公园前/海珠广场酒店睡饱，上午 2 号线 6 站直达 OWCS 赛场！",
          transferToNext: null
        }
      ]
    },

    weekend_timeline: {
      id: "weekend_timeline",
      tabLabel: "📅 周五晚→周日22:00 完整时刻表与避坑",
      shortTitle: "航班 × OWCS × MD 协同时间轴 & 2026 广州出行 5 大避坑",
      summary: {
        duration: "12.04 晚抵穗 → 12.06 22:00 返程",
        distance: "不走回头路 · 时间零冲突",
        transitMix: "机场 3号线/高德打车 + 城内 2号线贯通",
        hotelTip: "住「公园前 / 海珠广场」完美卡位"
      },
      description: "专门针对「周五晚/周六凌晨落地白云机场 → 周日看 OWCS 最后一天 + 刷完 MD → 周日 22:00 飞机起飞」设计的时间管理与避坑手册。",
      steps: [],
      timeline: [
        {
          phase: "DAY 1 · 周五晚 / 周六凌晨",
          title: "落地白云机场 → 2 号线核心区入住",
          badge: "进城转场",
          items: [
            { time: "落地前", text: "确认落地航站楼是 T2 还是 T3（2026 年起原 T1 大批航司已转至 T3；T1 本身自 2026 年 5 月起已进行功能调整）。" },
            { time: "23:15 前（T2）", text: "可乘地铁 3 号线北延段（机场北站末班 23:15）→ 嘉禾望岗换乘 2 号线直达「公园前 / 海珠广场」酒店（全程约 55 分钟，¥7）。" },
            { time: "23:15 后或落地 T3", text: "T3 暂无直达地铁，深夜落地直接高德/滴滴叫车走机场高速进城，约 45 分钟、¥100–130 直达酒店门口。" }
          ]
        },
        {
          phase: "DAY 2 · 周六下午（12月5日 15:00 开始）",
          title: "海珠区沙园 IFS × PENTA Coffee 签到领 MD 周边",
          badge: "IFS / 领周边",
          items: [
            { time: "14:00 – 15:00", text: "乘地铁 2 号线（海珠广场/公园前）→ 昌岗换 8 号线 → 沙园站（约 22 分钟），步行进 T.I.T 文创园 PENTA Coffee（14:00 起可领第一批 MD 周边；15:00 IFS 正式开始，找现场工作人员签到并填写表单，可能提前开放签到）。" },
            { time: "15:00 – 17:00", text: "⚠️ 新规必做：在活动时间内 Hack 集合 Portal「TiT 555人文创新宣传」或任一解密 Portal 获得 IFS Media 才能计数！16:00 组织合照（视现场调整），期间可顺便刷 6 任务 1.3 km 纪念任务「shayuan-memory」。" },
            { time: "17:00 – 18:30", text: "17:00 补仓 Portal「花城往事」激活（90 分钟内首次 Hack 获额外奖励）。结束前确认 AP 增量 ≥ 10,000 并自行提交数据签退。" },
            { time: "22:00 前", text: "回老城区吃晚饭/宵夜，小睡蓄力准备周日 00:00 夜刷 MD。" }
          ]
        },
        {
          phase: "DAY 3 · 周日凌晨（12月6日 00:00 – 02:20）",
          title: "夜刷「千年城脉线」6 任务直接拿 MD 奖牌",
          badge: "MD 拿牌",
          items: [
            { time: "00:00 出发", text: "在 Scanner 确认 MD 任务已激活且处于 12/6 活动日内，从酒店步行至 06 海珠广场开刷。" },
            { time: "00:05 – 02:20", text: "步行串联 06 海珠广场 → 05 天字码头 → 02 大佛寺 → 03 北京路古道 → 01 南越王宫 → 07 明远楼旧址。全部为 24 小时室外平地街道点，全程 5.3 km，凌晨零人流秒刷。" },
            { time: "02:20 – 10:00", text: "确认 Scanner 完成 6 个官方任务后，步行/骑车回酒店美美睡 7.5 小时！" }
          ]
        },
        {
          phase: "DAY 3 · 周日上午（12月6日 10:20 – 11:30）",
          title: "退房北上 · 白云公园站寄存行李 → 步行入场 OWCS",
          badge: "赴赛场",
          items: [
            { time: "10:20", text: "退房携带全部行李，从公园前/海珠广场乘地铁 2 号线（往嘉禾望岗方向）6 站直达「白云公园站」（约 16 分钟，¥3，零换乘）。" },
            { time: "10:45", text: "在白云公园站内智能柜或 C 口旁凯德广场·云尚通过「途简单」等小程序寄存行李箱，只带随身小包、充电宝、身份证。" },
            { time: "11:00 – 11:30", text: "从白云公园站 C 口向东步行约 400 米（7–10 分钟）抵达广州体育馆 1 号馆检票入场（12:00/12:30 开赛）。" }
          ]
        },
        {
          phase: "DAY 3 · 周日晚间（12月6日 19:00 – 22:00）",
          title: "⚠️ 19:45 硬离场红线 → 取箱直奔白云机场赶 22:00 航班",
          badge: "赶机红线",
          items: [
            { time: "19:00", text: "OWCS 压轴 Grand Final（FT4 七局四胜）开打，通常要打到 20:30–21:00 甚至更晚，绝对赶不上全场结束再走。" },
            { time: "19:45（红线）", text: "最晚 19:45 必须起身离场！抢在散场人潮前步行 7 分钟回白云公园站/凯德广场取回行李箱。" },
            { time: "20:00 – 20:40", text: "高德/滴滴叫车走机场高速直奔白云机场 T2 或 T3（约 35–40 分钟，¥70–100）；若飞 T2 且只背小包，也可 2 号线 4 站到嘉禾望岗换 3 号线至机场北（约 40 分钟）。" },
            { time: "21:15 前", text: "完成托运/值机与安检，从容登上 22:00 返程航班。" }
          ]
        }
      ],
      pitfalls: [
        {
          icon: "🚨",
          level: "danger",
          title: "1. OWCS 总决赛 19:00 开打 vs 22:00 飞机（最致命冲突）",
          body: "12月6日 Day 5 中午 12:00/12:30 开赛，压轴 Grand Final（BO7 / FT4）19:00 才开始，极可能持续到 20:30–21:00。22:00 起飞的国内航班约 21:15 截载，因此 **19:45 必须果断离场**（看前面半场+开局即可），千万不要等闭幕式散场堵车！"
        },
        {
          icon: "✈️",
          level: "warning",
          title: "2. 2026 年白云机场 T2 与 T3 轨道交通完全不同",
          body: "2026年5月原 T1 大批航司转场至 **T3 航站楼**：若你是 **T2 航站楼**，地铁 3 号线「机场北站」直达；若你是 **T3 航站楼**，只有「广东城际（白云机场东站）」直达，地铁 3 号线需在高增站下车转接驳大巴（+15分钟）。周日晚赶飞机如果飞 T3，请务必直接从白云公园打车走机场高速！"
        },
        {
          icon: "🧳",
          level: "warning",
          title: "3. 广州体育馆 1 号馆无官方大件行李寄存",
          body: "大型电竞/演唱会期间，广州体育馆安检严禁携带行李箱、瓶装水、长柄伞入场，且馆内通常没有大件行李寄存区。强烈建议提前在「途简单」小程序预约 **2号线白云公园站 / 凯德广场·云尚** 寄存点，或者使用地铁站内智能柜。"
        },
        {
          icon: "🌙",
          level: "info",
          title: "4. 夜刷 MD 避开 2 个夜间关闭任务 + 确认日历窗口",
          body: "24 个官方任务中，**22 个**可 24 小时夜刷，唯独 **「10 广州古城墙（越秀公园）」06:00–22:00 开放** 和 **「17 海心桥」07:00–23:00 开放且周末需官微实名预约** 夜间绝对进不去！此外周六晚请勿提前在 23:59 前 Hack 完最后一个点，留到 12/6 00:00 后结算最稳妥。"
        },
        {
          icon: "🚲",
          level: "info",
          title: "5. 共享单车「禁骑 / 禁停区」注意电子围栏扣费",
          body: "广州老城区与中轴线对共享单车电子围栏管理极严：**北京路步行街、惠福东路、沙面全岛、花城广场、海心沙、广州塔平台、越秀公园内** 均禁止骑行或停放（强行锁车会收 ¥5–20 调度费）。以上区域请纯步行或停在周边主干道（中山四/五路、六二三路）。"
        }
      ]
    }
  }
};

sgs.GeneralSetting('caocao', {
    title: '魏武帝',
    id: 'WEI001',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '霸业未成，未成啊……',
    skills: {
        ['caocao.jianxiong']: {
            name: '奸雄',
            desc: '当你受到伤害后，你可以获得造成此伤害的牌。',
            desc2: '当你受到伤害后，你可获得是此伤害的渠道的牌对应的所有实体牌。',
            audios: [
                {
                    url: 'generals/caocao/jianxiong1',
                    lang: '宁教我负天下人，休教天下人负我！',
                },
                {
                    url: 'generals/caocao/jianxiong2',
                    lang: '吾好梦中杀人！',
                },
            ],
        },
        ['~caocao.hujia']: {
            name: '护驾',
            desc: '主公技，当你需要使用或打出【闪】时，你可以令其他魏势力角色选择是否替你使用或打出【闪】（视为由你使用或打出）。',
            desc2:
                '主公技，当你并非因响应于需要使用或打出【闪】时❶{发动的技能或执行的技能的延时效果}而需要使用或打出【闪】时❶，你可获得1枚“护”并选择所有其他魏势力角色▶这些角色各选择是否打出【闪】。\n' +
                '◆若你是在需要使用【闪】时❶发动〖护驾〗且：有魏势力角色打出【闪】来进行响应，即在开始打岀流程的同时终止这些角色响应〖护驾〗的流程，所有角色直到此【闪】的打出流程结束之前不能发动任何技能且不能执行任何技能的延时类效果且此【闪】视为其未打出过，{在此打出流程结束之前若其以此法打出的【闪】：有对应的实体牌，不会插入默认的系统将此实体牌置入弃牌堆的移动事件，而是在之后进行的预打出流程中将此实体牌作为你以此法使用的【闪】对应的实体牌；无对应的实体牌，在之后进行的预打出流程中你以此法使用的【闪】无对应的实体牌}；没有魏势力角色打出【闪】来进行响应，终止此【闪】的使用流程，视为你未使用过此【闪】，你能继续使用【闪】来进行响应。',
            audios: [
                {
                    url: 'generals/caocao/hujia1',
                    lang: '来人，护驾！',
                },
                {
                    url: 'generals/caocao/hujia2',
                    lang: '魏将何在？',
                },
            ],
        },
    },
});

sgs.GeneralSetting('simayi', {
    title: '狼顾之鬼',
    id: 'WEI002',
    designer: 'KayaK',
    cv: '未知',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/simayi/simayi/image',
    death_url: 'generals/simayi/simayi/death',
    death_audio: '难道真是…天命难违…',
    skills: {
        ['simayi.fankui']: {
            name: '反馈',
            desc: '当你受到伤害后，你可以获得伤害来源的一张牌。',
            desc2: '当你受到伤害后，你可获得来源的一张牌。',
            audios: [
                {
                    url: 'generals/simayi/simayi/fankui1',
                    lang: '出来混，早晚要还的！',
                },
                {
                    url: 'generals/simayi/simayi/fankui2',
                    lang: '下次注意点！',
                },
            ],
        },
        ['simayi.guicai']: {
            name: '鬼才',
            desc: '当一名角色的判定牌生效前，你可以打出一张手牌代替之。',
            desc2:
                '当判定结果确定前，你可打出对应的实体牌是你的一张牌且与此牌牌名相同的手牌▶系统将此牌作为判定牌，将原判定牌置入弃牌堆。\n' +
                '◆你发动〖鬼才〗开始的打出流程结束之前，不会插入默认的系统将此判定牌置入弃牌堆的移动事件。',
            audios: [
                {
                    url: 'generals/simayi/simayi/guicai1',
                    lang: '天命？哈哈哈哈哈哈哈哈！',
                },
                {
                    url: 'generals/simayi/simayi/guicai2',
                    lang: '吾乃天命之子！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xiahoudun', {
    title: '独眼的罗刹',
    id: 'WEI003',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '两…两边都看不见了……',
    skills: {
        ['xiahoudun.ganglie']: {
            name: '刚烈',
            desc: '当你受到伤害后，你可以进行判定，若结果不为红桃，伤害来源选择一项：\n1.弃置两张手牌；\n2.受到1点伤害。',
            desc2: '当你受到伤害后，你可判定▶若结果不为红桃，来源选择：1.弃置两张手牌；2.受到你造成的1点普通伤害。',
            audios: [
                {
                    url: 'generals/xiahoudun/ganglie1',
                    lang: '鼠辈，竟敢伤我！',
                },
                {
                    url: 'generals/xiahoudun/ganglie2',
                    lang: '以彼之道，还施彼身！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhangliao', {
    title: '前将军',
    id: 'WEI004',
    designer: 'KayaK',
    cv: '万小鳖',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhangliao/zhangliao/image',
    death_url: 'generals/zhangliao/zhangliao/death',
    death_audio: '真没想到…………',
    skills: {
        ['zhangliao.tuxi']: {
            name: '突袭',
            desc: '摸牌阶段，你可以改为获得至多两名其他角色的各一张手牌。',
            desc2: '摸牌阶段开始时❷，你可令额定摸牌数改为0并选择至多两名有手牌的其他角色▶你获得这些角色的各一张手牌。',
            audios: [
                {
                    url: 'generals/zhangliao/zhangliao/tuxi1',
                    lang: '哼，没想到吧。',
                },
                {
                    url: 'generals/zhangliao/zhangliao/tuxi2',
                    lang: '拿来吧！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xuchu', {
    title: '虎痴',
    id: 'WEI005',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '冷，好冷啊…………',
    skills: {
        ['xuchu.luoyi']: {
            name: '裸衣',
            desc: '摸牌阶段，你可以少摸一张牌，然后你本回合使用【杀】或【决斗】造成的伤害+1。',
            desc2: '摸牌阶段，你可令额定摸牌数-1▶（→）当你于此回合内因执行【杀】或【决斗】的效果而对一名角色造成伤害时❶[2]，若使用者为你，你令伤害值+1。',
            audios: [
                {
                    url: 'generals/xuchu/luoyi1',
                    lang: '脱！',
                },
                {
                    url: 'generals/xuchu/luoyi2',
                    lang: '谁来与我大战三百回合！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('guojia', {
    title: '早终的先知',
    id: 'WEI006',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/guojia/guojia/image',
    death_audio: '咳，咳……',
    skills: {
        ['guojia.tiandu']: {
            name: '天妒',
            desc: '当你的判定牌生效后，你可以获得此牌。',
            desc2: '当你的判定结果确定后❷，你可获得判定牌。',
            audios: [
                {
                    url: 'generals/guojia/tiandu1',
                    lang: '就这样吧。',
                },
                {
                    url: 'generals/guojia/tiandu2',
                    lang: '哦？',
                },
            ],
        },
        ['guojia.yiji']: {
            name: '遗计',
            desc: '当你受到1点伤害后，你可以观看牌堆顶的两张牌，然后将这些牌交给任意角色。',
            desc2: '当你受到1点伤害后，你可将牌堆顶的两张牌扣置入处理区（对你可见）▶你选择：1.将其中的一张交给一名其他角色，将另一张交给一名角色；2.将这两张牌交给一名角色。',
            audios: [
                {
                    url: 'generals/guojia/yiji1',
                    lang: '也好。',
                },
                {
                    url: 'generals/guojia/yiji2',
                    lang: '罢了。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhenji', {
    title: '薄幸的美人',
    id: 'WEI007',
    designer: 'KayaK',
    cv: '林簌',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhenji/zhenji/image',
    death_audio: '悼良会之永绝兮，哀一逝而异乡。',
    skills: {
        ['zhenji.luoshen']: {
            name: '洛神',
            desc: '准备阶段，你可以进行判定，当黑色判定牌生效后，你获得之并可以重复此流程。',
            desc2:
                '准备阶段开始时，你可判定▶（→）当判定结果确定后❶，若结果为黑色，你获得判定牌。若结果为黑色，你可重复此流程。\n' +
                '◆此流程即"你判定。若结果为黑色，你可重复此流程"。在此流程中的判定流程结束之前，若结果为黑色，不会插入默认的系统将此判定牌置入弃牌堆的移动事件。',
            audios: [
                {
                    url: 'generals/zhenji/luoshen1',
                    lang: '髣髴兮若轻云之蔽月。',
                },
                {
                    url: 'generals/zhenji/luoshen2',
                    lang: '飘飖兮若流风之回雪。',
                },
            ],
        },
        ['zhenji.qingguo']: {
            name: '倾国',
            desc: '你可以将一张黑色手牌当【闪】使用或打出。',
            desc2: '当你需要使用/打出【闪】时❸，你可使用/打出对应的实体牌为你的一张黑色手牌的【闪】。',
            audios: [
                {
                    url: 'generals/zhenji/qingguo1',
                    lang: '凌波微步，罗袜生尘。',
                },
                {
                    url: 'generals/zhenji/qingguo2',
                    lang: '体迅飞凫，飘忽若神。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('liubei', {
    title: '乱世的枭雄',
    id: 'SHU001',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/liubei/liubei/image',
    death_url: 'generals/liubei/liubei/death',
    death_audio: '这就是桃园么……',
    skills: {
        ['liubei.rende']: {
            name: '仁德',
            desc: '出牌阶段，你可以将任意张手牌交给其他角色，每阶段你以此法给出第二张牌时，你回复1点体力。',
            desc2: '出牌阶段，你可将至少一张手牌交给一名角色▶若你于此阶段内因执行此技能的消耗而交给其他角色的手牌数大于1，且于此次发动此技能之前于此阶段内因执行此技能的消耗而交给其他角色的手牌数小于2，你回复1点体力。',
            audios: [
                {
                    url: 'generals/liubei/liubei/rende1',
                    lang: '以德服人。',
                },
                {
                    url: 'generals/liubei/liubei/rende2',
                    lang: '惟贤惟德，能服于人。',
                },
            ],
        },
        ['~liubei.jijiang']: {
            name: '激将',
            desc: '主公技，当你需要使用或打出【杀】时，你可以令其他蜀势力角色选择是否替你使用或打出【杀】（视为由你使用或打出）。',
            desc2:
                '主公技，当你并非因响应于需要使用或打出【杀】时❶{发动的技能或执行的技能的延时效果}而需要使用或打出【杀】时❶，你可获得1枚“激”并选择所有其他蜀势力角色▶这些角色各选择是否打出【杀】。\n' +
                '◆若你是在需要使用【杀】时❶发动〖激将〗且：有蜀势力角色打出【杀】来进行响应，即在开始打出流程的同时终止这些角色响应〖激将〗的流程，所有角色于此【杀】的打出流程期间不能发动任何技能且不能执行任何技能的延时类效果且此【杀】视为其未打出过，{在此打出流程结束之前若其以此法打出的【杀】：有对应的实体牌，不会插入默认的系统将此实体牌置入弃牌堆的移动事件，而是在之后进行的预使用流程中将此实体牌作为你以此法使用的【杀】对应的实体牌；无对应的实体牌，在之后进行的预使用流程中你以此法使用的【杀】无对应的实体牌}；没有蜀势力角色打出【杀】来进行响应，终止此【杀】的使用流程，视为你未使用过此【杀】，你能继续使用【杀】来进行响应。',
            audios: [
                {
                    url: 'generals/liubei/liubei/jijiang1',
                    lang: '尔等敢应战否？',
                },
                {
                    url: 'generals/liubei/liubei/jijiang2',
                    lang: '蜀将何在？',
                },
            ],
        },
    },
});

sgs.GeneralSetting('guanyu', {
    title: '美髯公',
    id: 'SHU002',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '什么？此地名叫麦城？',
    skills: {
        ['guanyu.wusheng']: {
            name: '武圣',
            desc: '你可以将一张红色牌当【杀】使用或打出。',
            desc2: '当你需要使用/打出普【杀】时❸，你可使用/打出对应的实体牌为你的一张红色牌的普【杀】。',
            audios: [
                {
                    url: 'generals/guanyu/wusheng1',
                    lang: '关羽在此，尔等受死！',
                },
                {
                    url: 'generals/guanyu/wusheng2',
                    lang: '看尔乃插标卖首！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhangfei', {
    title: '万夫不当',
    id: 'SHU003',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '实在是杀不动了……',
    skills: {
        ['zhangfei.paoxiao']: {
            name: '咆哮',
            desc: '锁定技，你使用【杀】无次数限制。',
            desc2: '锁定技，你使用【杀】无次数的限制。',
            audios: [
                {
                    url: 'generals/zhangfei/paoxiao1',
                    lang: '啊~~~',
                },
                {
                    url: 'generals/zhangfei/paoxiao2',
                    lang: '燕人张飞在此！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhugeliang', {
    title: '迟暮的丞相',
    id: 'SHU004',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhugeliang/zhugeliang/image',
    death_audio: '将星陨落，天命难违……',
    skills: {
        ['zhugeliang.guanxing']: {
            name: '观星',
            desc: '准备阶段，你可以观看牌堆顶的X张牌（X为全场角色数且最多为5），然后将这些牌以任意顺序放置于牌堆顶或牌堆底。',
            desc2: '准备阶段开始时，你可将牌堆顶的X张牌（X=min{角色数,5}）扣置入处理区（对你可见）▶你将其中任意数量的牌置于牌堆顶，将其余的牌置于牌堆底。',
            audios: [
                {
                    url: 'generals/zhugeliang/guanxing1',
                    lang: '观今夜天象，知天下大事。',
                },
                {
                    url: 'generals/zhugeliang/guanxing2',
                    lang: '知天易，逆天难。',
                },
            ],
        },
        ['zhugeliang.kongcheng']: {
            name: '空城',
            desc: '锁定技，若你没有手牌，你不能成为【杀】或【决斗】的目标。',
            desc2: '锁定技，若你没有手牌，你不是【杀】或【决斗】的合法目标。',
            audios: [
                {
                    url: 'generals/zhugeliang/kongcheng1',
                    lang: '（抚琴声）',
                },
                {
                    url: 'generals/zhugeliang/kongcheng2',
                    lang: '（抚琴声）',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhaoyun', {
    title: '少年将军',
    id: 'SHU005',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '这，就是失败的滋味吗？',
    skills: {
        ['zhaoyun.longdan']: {
            name: '龙胆',
            desc: '你可以将【杀】当【闪】、【闪】当【杀】使用或打出。',
            desc2: '①当你需要使用/打出普【杀】时❸，你可使用/打出对应的实体牌为你的一张【闪】的普【杀】。②当你需要使用/打出【闪】时❸，你可使用/打出对应的实体牌为你的一张【杀】的【闪】。',
            audios: [
                {
                    url: 'generals/zhaoyun/longdan1',
                    lang: '能进能退，乃真正法器！',
                },
                {
                    url: 'generals/zhaoyun/longdan2',
                    lang: '吾乃常山赵子龙也！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('machao', {
    title: '一骑当千',
    id: 'SHU006',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/machao/machao/image',
    death_url: 'generals/machao/machao/death',
    death_audio: '（马蹄声）',
    skills: {
        ['machao.mashu']: {
            name: '马术',
            desc: '锁定技，你计算与其他角色的距离-1。',
            desc2: '锁定技，你至其他角色的距离-1。',
            audios: [],
        },
        ['machao.tieqi']: {
            name: '铁骑',
            desc: '当你使用【杀】指定一名角色为目标后，你可以进行判定，若结果为红色，其不能使用【闪】响应此【杀】。',
            desc2: '当【杀】指定目标后，若使用者为你，你可判定▶若结果为红色，此【杀】于对此目标进行的使用结算中不是此目标对应的角色使用【闪】的合法目标。',
            audios: [
                {
                    url: 'generals/machao/machao/tieqi1',
                    lang: '（马蹄声）',
                },
                {
                    url: 'generals/machao/machao/tieqi2',
                    lang: '全军突击！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('huangyueying', {
    title: '归隐的杰女',
    id: 'SHU007',
    designer: 'KayaK',
    cv: '林簌',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/huangyueying/huangyueying/image',
    death_audio: '亮……',
    skills: {
        ['huangyueying.jizhi']: {
            name: '集智',
            desc: '当你使用一张普通锦囊牌时，你可以摸一张牌。',
            desc2: '当普通锦囊牌被使用时，若使用者为你，你可摸一张牌。',
            audios: [
                {
                    url: 'generals/huangyueying/jizhi1',
                    lang: '哼哼~',
                },
                {
                    url: 'generals/huangyueying/jizhi2',
                    lang: '哼。',
                },
            ],
        },
        ['huangyueying.qicai']: {
            name: '奇才',
            desc: '锁定技，你使用锦囊牌无距离限制。',
            desc2: '锁定技，你使用锦囊牌无距离关系的限制。',
            audios: [],
        },
    },
});

sgs.GeneralSetting('sunquan', {
    title: '年轻的贤君',
    id: 'WU001',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '父亲，大哥，仲谋愧矣……',
    skills: {
        ['sunquan.zhiheng']: {
            name: '制衡',
            desc: '出牌阶段限一次，你可以弃置任意张牌，然后摸等量的牌。',
            desc2: '出牌阶段限一次，你可弃置至少一张牌▶你摸等量的牌。',
            audios: [
                {
                    url: 'generals/sunquan/zhiheng1',
                    lang: '容我三思。',
                },
                {
                    url: 'generals/sunquan/zhiheng2',
                    lang: '且慢。',
                },
            ],
        },
        ['~sunquan.jiuyuan']: {
            name: '救援',
            desc: '主公技，锁定技，其他吴势力角色对你使用【桃】回复的体力+1。',
            desc2: '主公技，锁定技，其他吴势力角色使用的【桃】于对对应的角色为你的目标的使用结算中的回复值基数+1。',
            audios: [
                {
                    url: 'generals/sunquan/jiuyuan1',
                    lang: '好舒服啊！',
                },
                {
                    url: 'generals/sunquan/jiuyuan2',
                    lang: '有汝辅佐，甚好。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ganning', {
    title: '锦帆游侠',
    id: 'WU002',
    designer: 'KayaK',
    cv: '未知',
    painter: 'KayaK',
    script: '归零',
    death_audio: '二十年后，又是一条好汉！',
    skills: {
        ['ganning.qixi']: {
            name: '奇袭',
            desc: '你可以将一张黑色牌当【过河拆桥】使用。',
            desc2: '当你需要使用【过河拆桥】时❸，你可使用对应的实体牌为你的一张黑色牌的【过河拆桥】。',
            audios: [
                {
                    url: 'generals/ganning/qixi1',
                    lang: '接招吧！',
                },
                {
                    url: 'generals/ganning/qixi2',
                    lang: '你的牌太多了！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('lvmeng', {
    title: '白衣渡江',
    id: 'WU003',
    designer: 'KayaK',
    cv: '彭博',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/lvmeng/lvmeng/image',
    death_url: 'generals/lvmeng/lvmeng/death',
    death_audio: '呃，被看穿了吗……',
    skills: {
        ['lvmeng.keji']: {
            name: '克己',
            desc: '若你未于出牌阶段内使用或打出过【杀】，你可以跳过弃牌阶段。',
            desc2: '弃牌阶段开始前，若你未执行过出牌阶段或于出牌阶段内未使用或打出过【杀】，你可跳过此阶段。',
            audios: [
                {
                    url: 'generals/lvmeng/lvmeng/keji1',
                    lang: '不是不报，时候未到！	',
                },
                {
                    url: 'generals/lvmeng/lvmeng/keji2',
                    lang: '留得青山在，不怕没柴烧！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('huanggai', {
    title: '轻身为国',
    id: 'WU004',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/huanggai/huanggai/image',
    death_url: 'generals/huanggai/huanggai/death',
    death_audio: '失血……过多了……',
    skills: {
        ['huanggai.kurou']: {
            name: '苦肉',
            desc: '出牌阶段，你可以失去1点体力，然后摸两张牌。',
            desc2: '出牌阶段，你可失去1点体力▶你摸两张牌。',
            audios: [
                {
                    url: 'generals/huanggai/huanggai/kurou1',
                    lang: '赴汤蹈火，在所不辞！',
                },
                {
                    url: 'generals/huanggai/huanggai/kurou2',
                    lang: '请鞭笞我吧，公瑾！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhouyu', {
    title: '大都督',
    id: 'WU005',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhouyu/zhouyu/image',
    death_url: 'generals/zhouyu/zhouyu/death',
    death_audio: '既生瑜，何生……',
    skills: {
        ['zhouyu.yingzi']: {
            name: '英姿',
            desc: '摸牌阶段，你可以多摸一张牌。',
            desc2: '摸牌阶段，你可令额定摸牌数+1。',
            audios: [
                {
                    url: 'generals/zhouyu/zhouyu/yingzi1',
                    lang: '哈哈哈哈！',
                },
                {
                    url: 'generals/zhouyu/zhouyu/yingzi2',
                    lang: '汝等看好了！',
                },
            ],
        },
        ['zhouyu.fanjian']: {
            name: '反间',
            desc: '出牌阶段限一次，你可以令一名其他角色猜一种花色，然后获得你的一张手牌并展示之，若猜错花色，你对其造成1点伤害。',
            desc2: '出牌阶段限一次，若你有手牌，你可令一名其他角色选择一种花色▶其展示你的一张手牌，获得此牌并记录此牌的游戏牌ID。若为此ID的牌不是其选择的花色，你对其造成1点普通伤害。',
            audios: [
                {
                    url: 'generals/zhouyu/zhouyu/fanjian1',
                    lang: '挣扎吧，在血和暗的深渊里！',
                },
                {
                    url: 'generals/zhouyu/zhouyu/fanjian2',
                    lang: '抉择吧，在苦与痛的地狱中！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('daqiao', {
    title: '矜持之花',
    id: 'WU006',
    designer: 'KayaK',
    cv: '林簌',
    painter: 'KayaK',
    script: '归零',
    death_audio: '伯符，我去了……',
    skills: {
        ['daqiao.guose']: {
            name: '国色',
            desc: '你可以将一张方块牌当【乐不思蜀】使用。',
            desc2: '当你需要使用【乐不思蜀】时❸，你可使用对应的实体牌为你的一张方块牌的【乐不思蜀】。',
            audios: [
                {
                    url: 'generals/daqiao/guose1',
                    lang: '请休息吧。',
                },
                {
                    url: 'generals/daqiao/guose2',
                    lang: '你累了。',
                },
            ],
        },
        ['daqiao.liuli']: {
            name: '流离',
            desc: '当你成为【杀】的目标时，你可以弃置一张牌并将此【杀】转移给你攻击范围内的一名其他角色。',
            desc2: '当你成为【杀】的目标时，你可弃置一张牌并选择你的攻击范围内的一名是此【杀】的合法目标且与此牌的目标列表中的所有目标均无对应关系的角色（距离关系限制规则对此次合法性检测不产生影响）▶此【杀】转移给该角色。',
            audios: [
                {
                    url: 'generals/daqiao/liuli1',
                    lang: '交给你了。',
                },
                {
                    url: 'generals/daqiao/liuli2',
                    lang: '你来嘛~',
                },
            ],
        },
    },
});

sgs.GeneralSetting('luxun', {
    title: '儒生雄才',
    id: 'WU007',
    designer: 'KayaK',
    cv: '阿杰',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/luxun/luxun/image',
    death_url: 'generals/luxun/luxun/death',
    death_audio: '我还是太年轻了……',
    skills: {
        ['luxun.qianxun']: {
            name: '谦逊',
            desc: '锁定技，你不能成为【顺手牵羊】和【乐不思蜀】的目标。',
            desc2: '锁定技，你不是【顺手牵羊】或【乐不思蜀】的合法目标。',
            audios: [],
        },
        ['luxun.lianying']: {
            name: '连营',
            desc: '当你失去手牌后，若你没有手牌，你可以摸一张牌。',
            desc2: '当你失去手牌后❷，若你没有手牌，你可摸一张牌。',
            audios: [
                {
                    url: 'generals/luxun/luxun/lianying1',
                    lang: '牌不是万能的，但是没有牌是万万不能的。',
                },
                {
                    url: 'generals/luxun/luxun/lianying2',
                    lang: '旧的不去，新的不来。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('sunshangxiang', {
    title: '弓腰姬',
    id: 'WU008',
    designer: 'KayaK',
    cv: '林簌',
    painter: 'KayaK',
    script: '归零',
    death_audio: '不！还不可以死……',
    skills: {
        ['sunshangxiang.jieyin']: {
            name: '结姻',
            desc: '出牌阶段限一次，你可以弃置两张手牌，令你和一名已受伤的男性角色各回复1点体力。',
            desc2: '出牌阶段限一次，你可弃置两张手牌并选择一名已受伤的其他男性角色▶你与其各回复1点体力。',
            audios: [
                {
                    url: 'generals/sunshangxiang/jieyin1',
                    lang: '夫君，身体要紧。',
                },
                {
                    url: 'generals/sunshangxiang/jieyin2',
                    lang: '他好，我也好。',
                },
            ],
        },
        ['sunshangxiang.xiaoji']: {
            name: '枭姬',
            desc: '当你失去装备区里的一张牌后，你可以摸两张牌。',
            desc2: '你失去装备区里的一张牌后❷，你可摸两张牌。',
            audios: [
                {
                    url: 'generals/sunshangxiang/xiaoji1',
                    lang: '哼！',
                },
                {
                    url: 'generals/sunshangxiang/xiaoji2',
                    lang: '看我的厉害！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('huatuo', {
    title: '神医',
    id: 'QUN001',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/huatuo/huatuo/image',
    death_url: 'generals/huatuo/huatuo/death',
    death_audio: '医者不能自医啊……',
    skills: {
        ['huatuo.jijiu']: {
            name: '急救',
            desc: '你的回合外，你可以将一张红色牌当【桃】使用。',
            desc2: '当你于回合外需要使用【桃】时❸，你可使用对应的实体牌为你的一张红色牌的【桃】。',
            audios: [
                {
                    url: 'generals/huatuo/huatuo/jijiu1',
                    lang: '别紧张，有老夫呢～',
                },
                {
                    url: 'generals/huatuo/huatuo/jijiu2',
                    lang: '救人一命，胜造七级浮屠。',
                },
            ],
        },
        ['huatuo.qingnang']: {
            name: '青囊',
            desc: '出牌阶段限一次，你可以弃置一张手牌，然后令一名角色回复1点体力。',
            desc2: '出牌阶段限一次，你可弃置一张手牌并选择一名已受伤的角色▶其回复1点体力。',
            audios: [
                {
                    url: 'generals/huatuo/huatuo/qingnang1',
                    lang: '越老越要补啊～',
                },
                {
                    url: 'generals/huatuo/huatuo/qingnang2',
                    lang: '早睡早起，方能养生。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('lvbu', {
    title: '武的化身',
    id: 'QUN002',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/lvbu/lvbu/image',
    death_audio: '不可能！',
    skills: {
        ['lvbu.wushuang']: {
            name: '无双',
            desc: '锁定技，你使用的【杀】需两张【闪】才能抵消；\n与你进行【决斗】的角色每次需打出两张【杀】。',
            desc2: '①锁定技，当【杀】指定目标后，若使用者为你，你将此目标对应的角色抵消此【杀】的方式改为依次使用两张【闪】。②锁定技，当【决斗】指定目标后，若使用者为你，你将此【决斗】的作用效果改为{由目标对应的角色开始，其与你以"其，其，你，其，其，你……"的顺序依次打出【杀】，直到其与你中的一名角色未打出【杀】。未打出【杀】的角色受到其与你中的另一名角色造成的1点普通伤害}。③锁定技，当你成为【决斗】的目标后，若此【决斗】的作用效果：未受到过〖无双②〗的影响，你将此【决斗】的作用效果改为{由目标对应的角色开始，其与你以"其，你，你，其，你，你……"的顺序依次打出【杀】，直到其与你中的一名角色未打出【杀】。未打出【杀】的角色受到其与你中的另一名角色造成的1点普通伤害}；受到过〖无双②〗的影响，你将此【决斗】的作用效果改为{由目标对应的角色开始，其与你以"其，其，你，你，其，其，你，你……"的顺序依次打出【杀】，直到其与你中的一名角色未打出【杀】。未打出【杀】的角色受到其与你中的另一名角色造成的1点普通伤害}。',
            audios: [
                {
                    url: 'generals/lvbu/wushuang1',
                    lang: '谁能挡我！',
                },
                {
                    url: 'generals/lvbu/wushuang2',
                    lang: '神挡杀神，佛挡杀佛！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('diaochan', {
    title: '绝世的舞姬',
    id: 'QUN003',
    designer: 'KayaK',
    cv: '林簌',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/diaochan/diaochan/image',
    death_audio: '父亲大人，对不起……',
    skills: {
        ['diaochan.lijian']: {
            name: '离间',
            desc: '出牌阶段限一次，你可以弃置一张牌并选择两名其他男性角色，然后令其中一名男性角色视为对另一名男性角色使用一张【决斗】。',
            desc2: '出牌阶段限一次，你可弃置一张牌并选择一名能使用无对应的实体牌的【决斗】的其他男性角色A和一名是A使用无对应的实体牌的【决斗】的合法目标的其他男性角色B▶A对B使用无对应的实体牌的【决斗】。',
            audios: [
                {
                    url: 'generals/diaochan/lijian1',
                    lang: '嗯呵呵~~呵呵~~',
                },
                {
                    url: 'generals/diaochan/lijian2',
                    lang: '夫君，你要替妾身做主啊……',
                },
            ],
        },
        ['diaochan.biyue']: {
            name: '闭月',
            desc: '结束阶段，你可以摸一张牌。',
            desc2: '结束阶段开始时，你可摸一张牌。',
            audios: [
                {
                    url: 'generals/diaochan/biyue1',
                    lang: '失礼了~',
                },
                {
                    url: 'generals/diaochan/biyue2',
                    lang: '羡慕吧~',
                },
            ],
        },
    },
});

sgs.GeneralSetting('huaxiong', {
    title: '飞扬跋扈',
    id: 'QUN019',
    designer: 'KayaK',
    cv: '徐少杰',
    painter: '地狱许',
    script: '归零',
    death_audio: '这，怎么可能……',
    skills: {
        ['huaxiong.yaowu']: {
            name: '耀武',
            desc: '锁定技，当你受到红色【杀】造成的伤害时[2]，伤害来源回复1点体力或摸一张牌。',
            desc2: '锁定技，当你受到伤害时❷，若渠道为红色【杀】，你令来源选择：1.回复1点体力；2.摸一张牌。',
            audios: [
                {
                    url: 'generals/huaxiong/yaowu1',
                    lang: '大人有大量，不和你计较！',
                },
                {
                    url: 'generals/huaxiong/yaowu2',
                    lang: '哼，先让你尝点甜头！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('yuanshu', {
    title: '野心渐增',
    id: 'QUN021',
    designer: 'KayaK',
    cv: '彭博',
    painter: 'LiuHeng',
    script: '归零',
    image_url: 'generals/yuanshu/yuanshu/image',
    death_url: 'generals/yuanshu/yuanshu/death',
    death_audio: '把玉玺，还给我……',
    skills: {
        ['yuanshu.wangzun']: {
            name: '妄尊',
            desc: '主公的准备阶段，你可以摸一张牌，然后主公本回合手牌上限-1。',
            desc2: '身份为主公的角色的准备阶段开始时，你可摸一张牌▶若其手牌上限大于0，其手牌上限于此回合内-1。',
            audios: [
                {
                    url: 'generals/yuanshu/yuanshu/wangzun1',
                    lang: '归顺于我，封爵赏地。',
                },
                {
                    url: 'generals/yuanshu/yuanshu/wangzun2',
                    lang: '真命天子，八方拜服。',
                },
            ],
        },
        ['yuanshu.tongji']: {
            name: '同疾',
            desc: '锁定技，若你的手牌数大于体力值，攻击范围含有你的角色使用【杀】只能以你为目标。',
            desc2: '锁定技，若你的手牌数大于你的体力值，除你外的角色不是攻击范围内有你的角色使用【杀】的合法目标。',
            audios: [
                {
                    url: 'generals/yuanshu/yuanshu/tongji1',
                    lang: '你，你这是反啦。	',
                },
                {
                    url: 'generals/yuanshu/yuanshu/tongji2',
                    lang: '弑君之罪，当诛九族！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('gongsunzan', {
    title: '白马将军',
    id: 'QUN026/SP003',
    designer: 'KayaK',
    cv: '远骨',
    painter: 'Vincent',
    script: '归零',
    death_audio: '我军将败，我已无颜苟活于世。',
    skills: {
        ['gongsunzan.yicong']: {
            name: '义从',
            desc: '锁定技，若你的体力值大于2，你计算与其他角色的距离-1；若你的体力值不大于2，其他角色计算与你的距离+1。',
            desc2: '锁定技，若你的体力值：大于2，你至其他角色的距离-1；小于3，其他角色至你的距离+1。',
            audios: [
                {
                    url: 'generals/gongsunzan/yicong1',
                    lang: '众将听令，排好阵势，御敌！',
                },
                {
                    url: 'generals/gongsunzan/yicong2',
                    lang: '冲啊！！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('yangxiu', {
    title: '恃才放旷',
    id: 'WEI042/SP001',
    designer: 'KayaK',
    cv: '彭尧',
    painter: '张可',
    script: '归零',
    death_audio: '我固自以死之晚也……',
    skills: {
        ['yangxiu.danlao']: {
            name: '啖酪',
            desc: '当你成为锦囊牌的目标后，若你不是此牌的唯一目标，你可以摸一张牌，然后此牌对你无效。',
            desc2: '当你成为锦囊牌的目标后，若目标对应的角色数大于1，你可摸一张牌并选择为目标的你▶此牌对此目标无效。',
            audios: [
                {
                    url: 'generals/yangxiu/danlao1',
                    lang: '来来，一人一口！',
                },
                {
                    url: 'generals/yangxiu/danlao2',
                    lang: '我喜欢！',
                },
            ],
        },
        ['yangxiu.jilei']: {
            name: '鸡肋',
            desc: '当你受到伤害后，你可以声明一种牌的类别，本回合伤害来源不能使用、打出或弃置你声明的此类手牌。',
            desc2: '当你受到伤害后，若此伤害有来源，你可选择一种牌的类别▶来源于当前回合内使用或打出的为此类别的牌对应的所有实体牌不能均是其手牌区内的牌，且于当前回合内不能弃置其为此类别的手牌。',
            audios: [
                {
                    url: 'generals/yangxiu/jilei1',
                    lang: '食之无肉，弃之有味。',
                },
                {
                    url: 'generals/yangxiu/jilei2',
                    lang: '曹公之意，我已了然！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('yiji', {
    title: '礼仁同渡',
    id: 'SHU051',
    designer: 'KayaK',
    cv: '小思无邪强',
    painter: 'alien',
    script: '归零',
    death_audio: '未能，救得刘公脱险……',
    skills: {
        ['yiji.jijie']: {
            name: '机捷',
            desc: '出牌阶段限一次，你可以观看牌堆底的一张牌，然后将之交给一名角色。',
            desc2: '出牌阶段限一次，你可观看牌堆底的一张牌▶你将此牌交给一名角色。',
            audios: [
                {
                    url: 'generals/yiji/jijie1',
                    lang: '一拜一起，未足为劳。',
                },
                {
                    url: 'generals/yiji/jijie2',
                    lang: '识言观行，方能雍容风议。',
                },
            ],
        },
        ['yiji.jiyuan']: {
            name: '急援',
            desc: '当一名角色进入濒死状态或你交给一名其他角色牌时，你可以令该角色摸一张牌。',
            desc2: '①当一名角色进入濒死状态时，你可令其摸一张牌。②当一名其他角色因你交给而得到牌后❷，你可令其摸一张牌。',
            audios: [
                {
                    url: 'generals/yiji/jiyuan1',
                    lang: '公若辞，必遭蔡瑁之害矣。',
                },
                {
                    url: 'generals/yiji/jiyuan2',
                    lang: '形势危急，还请速行。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xiahouyuan', {
    title: '疾行的猎豹',
    id: 'WEI008',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '竟然比我还…快……',
    skills: {
        ['xiahouyuan.shensu']: {
            name: '神速',
            desc: '你可以做出如下选择：\n1.跳过判定阶段和摸牌阶段。\n2.跳过出牌阶段并弃置一张装备牌。\n你每选择一项，便视为你使用一张无距离限制的【杀】。',
            desc2: '①判定阶段开始前，你可跳过此阶段和摸牌阶段并选择是你使用无对应的实体牌的普【杀】的合法目标的一名角色▶你对其使用无对应的实体牌的普【杀】。②出牌阶段开始前，若你未跳过过此阶段，你可弃置一张装备牌并选择是你使用无对应的实体牌的普【杀】的合法目标的一名角色▶你对其使用无对应的实体牌的普【杀】，跳过此阶段。',
            audios: [
                {
                    url: 'generals/xiahouyuan/shensu1',
                    lang: '吾善于千里袭人！',
                },
                {
                    url: 'generals/xiahouyuan/shensu2',
                    lang: '取汝首级犹如探囊取物！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('caoren', {
    title: '大将军',
    id: 'WEI011',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/caoren/caoren/image',
    death_url: 'generals/caoren/caoren/death',
    death_audio: '实在是守不住了。',
    skills: {
        ['caoren.jushou']: {
            name: '据守',
            desc: '结束阶段，你可以摸三张牌，然后翻面。',
            desc2: '结束阶段开始时，你可摸三张牌▶你翻面。',
            audios: [
                {
                    url: 'generals/caoren/caoren/jushou1',
                    lang: '我先休息一会！',
                },
                {
                    url: 'generals/caoren/caoren/jushou2',
                    lang: '尽管来吧！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('weiyan', {
    title: '嗜血的独狼',
    id: 'SHU009',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'SoniaTang',
    script: '归零',
    image_url: 'generals/weiyan/weiyan/image',
    death_url: 'generals/weiyan/weiyan/death',
    death_audio: '谁敢杀我？呃啊啊啊啊',
    skills: {
        ['weiyan.kuanggu']: {
            name: '狂骨',
            desc: '锁定技，当你对距离小于2的一名角色造成1点伤害后，你回复1点体力。',
            desc2: '锁定技，当你对一名角色造成1点伤害后，若你至其的距离于其因受到此伤害而扣减体力前小于2，你回复1点体力。',
            audios: [
                {
                    url: 'generals/weiyan/weiyan/kuanggu1',
                    lang: '真是美味啊！',
                },
                {
                    url: 'generals/weiyan/weiyan/kuanggu2',
                    lang: '我会怕你吗？',
                },
            ],
        },
    },
});

sgs.GeneralSetting('huangzhong', {
    title: '老当益壮',
    id: 'SHU008',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '不得不服老了……',
    skills: {
        ['huangzhong.liegong']: {
            name: '烈弓',
            desc: '当你于出牌阶段内使用【杀】指定一个目标后，若该角色的手牌数：大于等于你的体力值，或小于等于你的攻击范围，你可以令其不能使用【闪】响应此【杀】。',
            desc2: '当【杀】于出牌阶段内指定目标后，若此目标对应的角色的手牌数不小于你的体力值或不大于你的攻击范围，且使用者为你，你可令此【杀】于对此目标进行的使用结算中不是其使用【闪】的合法目标。',
            audios: [
                {
                    url: 'generals/huangzhong/liegong1',
                    lang: '百步穿杨！',
                },
                {
                    url: 'generals/huangzhong/liegong2',
                    lang: '中！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xiaoqiao', {
    title: '矫情之花',
    id: 'WU011',
    designer: 'KayaK',
    cv: '未知',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/xiaoqiao/xiaoqiao/image',
    death_audio: '公瑾，我先走一步……',
    skills: {
        ['xiaoqiao.tianxiang']: {
            name: '天香',
            desc: '当你受到伤害时，你可以弃置一张红桃手牌并选择一名其他角色。若如此做，你将此伤害转移给其，然后其摸X张牌（X为其已损失的体力值）。',
            desc2: '当你受到伤害时❷，你可弃置一张红桃手牌并选择一名其他角色▶你将此伤害转移给该角色。其摸X张牌（X为其已损失的体力值）。',
            audios: [
                {
                    url: 'generals/xiaoqiao/tianxiang1',
                    lang: '接着哦~',
                },
                {
                    url: 'generals/xiaoqiao/tianxiang2',
                    lang: '替我挡着。',
                },
            ],
        },
        ['xiaoqiao.hongyan']: {
            name: '红颜',
            desc: '锁定技，你的黑桃牌均视为红桃牌。',
            desc2: '锁定技，你的黑桃牌或你的黑桃判定牌的花色视为红桃。',
            audios: [],
        },
    },
});

sgs.GeneralSetting('zhoutai', {
    title: '历战之躯',
    id: 'WU013',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhoutai/zhoutai/image',
    death_url: 'generals/zhoutai/zhoutai/death',
    death_audio: '已经尽力了……',
    skills: {
        ['zhoutai.buqu']: {
            name: '不屈',
            desc: '当你扣减1点体力时，若你的体力值为0，你可以将牌堆顶的一张牌置于你的武将牌上，称为"创"：\n若此牌的点数与你武将牌上的其他牌均不同，你不会死亡；\n若你的武将牌上有点数相同的牌，你进入濒死状态。',
            desc2: '①当你扣减体力后，若你的体力值不大于X，你可将牌堆顶的(X-Y+1)张牌置于武将牌上（均称为“创”）（X为你此次扣减的体力点数，Y=max{你的体力值,1}）▶若所有“创”点数均不同，你于此次扣减体力后之后不进行濒死流程。\n◆在一个“你处于濒死状态时”的处理过程中，一名角色使用一张牌或一个技能进行响应，若此次使用流程结束之后你的体力值为0且没有点数相同的“创”且没有能继续进行响应的角色，你终止此次濒死结算并存活。\n◆失去〖不屈〗，系统须将此武将牌上的“创”置入弃牌堆，然后若你的体力值小于1，你进行濒死流程。\n②当你回复1点体力后，若“创”数与你的体力之和大于1，你将一张“创”置入弃牌堆。\n◆〖不屈②〗不会无效。',
            audios: [
                {
                    url: 'generals/zhoutai/zhoutai/buqu1',
                    lang: '还不够！',
                },
                {
                    url: 'generals/zhoutai/zhoutai/buqu2',
                    lang: '我绝不会倒下！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhangjiao', {
    title: '天公将军',
    id: 'QUN010',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'LiuHeng',
    script: '归零',
    death_audio: '黄天…也死了……',
    skills: {
        ['zhangjiao.leiji']: {
            name: '雷击',
            desc: '当你使用或打出【闪】时，你可以令一名其他角色进行判定，若结果为黑桃，你对该角色造成2点雷电伤害。',
            desc2: '当【闪】被使用/打出时，若使用/打出者为你，你可令一名其他角色判定。若结果为黑桃，你对其造成2点雷电伤害。',
            audios: [
                {
                    url: 'generals/zhangjiao/leiji1',
                    lang: '雷公助我！',
                },
                {
                    url: 'generals/zhangjiao/leiji2',
                    lang: '以我之真气，合天地之造化。',
                },
            ],
        },
        ['zhangjiao.guidao']: {
            name: '鬼道',
            desc: '当一名角色的判定牌生效前，你可以打出一张黑色牌替换之。',
            desc2:
                '当判定结果确定前，你可打出对应的实体牌是你的一张黑色牌且与此牌牌名相同的牌。系统将此牌作为判定牌。你获得原判定牌。\n' +
                '◆你发动〖鬼道〗开始的打出流程结束之前，不会插入默认的系统将此判定牌置入弃牌堆的移动事件。',
            audios: [
                {
                    url: 'generals/zhangjiao/guidao1',
                    lang: '哼哼哼哼……',
                },
                {
                    url: 'generals/zhangjiao/guidao2',
                    lang: '天下大势，为我所控！',
                },
            ],
        },
        ['~zhangjiao.huangtian']: {
            name: '黄天',
            desc: '主公技，其他群势力角色的出牌阶段限一次，其可以交给你一张【闪】或【闪电】。',
            desc2: '主公技，其他群势力角色的出牌阶段限一次，其可将一张【闪】或【闪电】（正面朝上移动）交给你。',
            audios: [
                {
                    url: 'generals/zhangjiao/huangtian1',
                    lang: '苍天已死，黄天当立！',
                },
                {
                    url: 'generals/zhangjiao/huangtian2',
                    lang: '岁在甲子，天下大吉！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('yuji', {
    title: '太平道人',
    id: 'QUN011',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'LiuHeng',
    script: '归零',
    image_url: 'generals/yuji/yuji/image',
    death_url: 'generals/yuji/yuji/death',
    death_audio: '竟然……被猜到了……',
    skills: {
        ['yuji.guhuo']: {
            name: '蛊惑',
            desc: '你可以扣置一张手牌，将此牌当任意一张基本牌或普通锦囊牌使用或打出且其他角色可以进行质疑。\n若有其他角色质疑则翻开此牌且此牌作废，若为：\n假，质疑者各摸一张牌；\n真，质疑者各失去1点体力，然后若被质疑的牌的花色为红桃，此牌依旧进行结算。\n◆体力值不为0的其他角色依次决定是否质疑。',
            desc2: '①当你需要使用基本牌/普通锦囊牌时❸，你可使用对应的实体牌为你的一张手牌的此基本牌/普通锦囊牌▶所有体力值大于0的其他角色可质疑。若：没有角色质疑，你亮出此牌对应的实体牌；有角色质疑，{你亮出此牌对应的实体牌。若此牌对应的实体牌的牌名与此牌：{不同，所有质疑的角色各摸一张牌；相同，所有质疑的角色各失去1点体力}。若此牌对应的实体牌的牌名与此牌不同或此牌对应的实体牌不为红桃，你终止此牌的使用流程}。\n◆若你声明使用的是【杀】，你须声明是使用哪种【杀】。\n◆你在因发动〖蛊惑①〗而触发的预使用事件中选择使用的牌的合法目标时，此牌视为没有颜色、花色和点数。之后因你发动〖蛊惑①〗而触发的使用事件开始，你将此牌对应的实体牌改为扣置入处理区（对你可见）。然后体力值不为0的其他角色依次决定是否质疑。你亮出此牌对应的实体牌，若：没有角色质疑，此时你才使用过此牌，之后正常进行此使用流程开始使用预结算；有角色质疑，{若此牌对应的实体牌的牌名与此牌：相同（特别地，若此牌为【杀】，除非两张牌为同一种【杀】结算才走“相同”分支，否则走“不同”分支），所有质疑的角色各失去1点体力；不同，所有质疑的角色各摸一张牌。若：此牌对应的实体牌的牌名与此牌相同且此牌对应的实体牌为红桃（特别地，若此牌为【杀】，除非两张牌为同一种【杀】结算才走“相同”分支，否则走“不同”分支），此时你才使用过此牌，之后正常进行此使用流程开始使用预结算；此牌对应的实体牌的牌名与此牌不同或此牌对应的实体牌不为红桃，终止此牌的使用流程，{若你是：在出牌阶段内的空闲时间点因要使用牌而发动〖蛊惑①〗，视为你未使用过此牌；对某事件进行响应需使用牌，视为你未决定如何进行响应，你能使用为你声明的牌名的牌来进行响应} }。\n②当你需要打出基本牌/普通锦囊牌时❸，你可打出对应的实体牌为你的一张手牌的此基本牌/普通锦囊牌▶所有体力值大于0的其他角色可质疑。若：没有角色质疑，你亮出此牌对应的实体牌；有角色质疑，{你亮出此牌对应的实体牌。若此牌对应的实体牌的牌名与此牌：{不同，所有质疑的角色各摸一张牌；相同，所有质疑的角色各失去1点体力}。若此牌对应的实体牌的牌名与此牌不同或此牌对应的实体牌不为红桃，你终止此牌的打出流程}。\n◆若你声明打出的是【杀】，你须声明是打出哪种【杀】。\n◆你在因发动〖蛊惑②〗而触发的打出事件开始，你将此牌对应的实体牌改为扣置入处理区（对你可见）。然后体力值不为0的其他角色依次决定是否质疑。你亮出此牌对应的实体牌，若：没有角色质疑，此时你才打出过此牌，之后正常进行此打出流程进入“此牌被打出时”；有角色质疑，{若此牌对应的实体牌的牌名与此牌：相同（特别地，若此牌为【杀】，除非两张牌为同一种【杀】结算才走“相同”分支，否则走“不同”分支），所有质疑的角色各失去1点体力；不同，所有质疑的角色各摸一张牌。若：此牌对应的实体牌的牌名与此牌相同且此牌对应的实体牌为红桃（特别地，若此牌为【杀】，除非两张牌为同一种【杀】结算才走“相同”分支，否则走“不同”分支），此时你才打出过此牌，之后正常进行此打出流程进入“此牌被打出时”；此牌对应的实体牌的牌名与此牌不同或此牌对应的实体牌不为红桃，终止此牌的打出流程，视为你没有决定如何进行响应，你能打出为你声明的牌名的牌来进行响应}。',
            audios: [
                {
                    url: 'generals/yuji/yuji/guhuo1',
                    lang: '猜猜看呐~',
                },
                {
                    url: 'generals/yuji/yuji/guhuo2',
                    lang: '你信吗？',
                },
            ],
        },
    },
});

sgs.GeneralSetting('dianwei', {
    title: '古之恶来',
    id: 'WEI012',
    designer: 'KayaK',
    cv: '彭尧',
    painter: '小冷',
    script: '归零',
    death_audio: '主公！快走……',
    skills: {
        ['dianwei.qiangxi']: {
            name: '强袭',
            desc: '出牌阶段限一次，你可以失去1点体力或弃置一张武器牌，并对你攻击范围内的一名其他角色造成1点伤害。',
            desc2: '出牌阶段限一次，你可选择你的攻击范围内的一名角色并选择：{1.失去1点体力；2.弃置一张武器牌}▶若你：存活，你对其造成1点普通伤害；已死亡，其受到1点无来源的普通伤害。',
            audios: [
                {
                    url: 'generals/dianwei/qiangxi1',
                    lang: '吃我一戟！',
                },
                {
                    url: 'generals/dianwei/qiangxi2',
                    lang: '看我三步之内取你小命！',
                },
            ],
        },
    },
});
sgs.GeneralSetting('xunyu', {
    title: '王佐之才',
    id: 'WEI013',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'LiuHeng',
    script: '归零',
    death_audio: '主公要臣死，臣不得不死。',
    skills: {
        ['xunyu.quhu']: {
            name: '驱虎',
            desc: '出牌阶段限一次，你可以与一名体力值大于你的角色拼点：\n若你赢，该角色对其攻击范围内你选择的一名角色造成1点伤害；\n若你没赢，该角色对你造成1点伤害。',
            desc2: '出牌阶段限一次，你可与一名体力值大于你的角色拼点▶若你：赢，其对其攻击范围内你选择的一名角色造成1点普通伤害；未赢，其对你造成1点普通伤害。',
            audios: [
                {
                    url: 'generals/xunyu/quhu1',
                    lang: '此乃驱虎吞狼之计。',
                },
                {
                    url: 'generals/xunyu/quhu2',
                    lang: '借你之手，与他一搏吧。',
                },
            ],
        },
        ['xunyu.jieming']: {
            name: '节命',
            desc: '当你受到1点伤害后，你可以令一名角色将手牌摸至X张（X为其体力上限且最多为5）。',
            desc2: '当你受到1点伤害后，你可令一名角色将其手牌补至X张（X=min{其体力上限,5}）。',
            audios: [
                {
                    url: 'generals/xunyu/jieming1',
                    lang: '秉忠贞之志，守谦退之节。',
                },
                {
                    url: 'generals/xunyu/jieming2',
                    lang: '我，永不背弃。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('pangtong', {
    title: '凤雏',
    id: 'SHU010',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '看来，我命中注定将丧命于此。',
    skills: {
        ['pangtong.lianhuan']: {
            name: '连环',
            desc: '你可以将一张梅花手牌当【铁索连环】使用或重铸。',
            desc2: '①当你需要使用【铁索连环】时❸，你可使用对应的实体牌为你的一张梅花手牌的【铁索连环】。②出牌阶段，你可重铸你的一张梅花手牌。',
            audios: [
                {
                    url: 'generals/pangtong/lianhuan1',
                    lang: '伤一敌可连其百。',
                },
                {
                    url: 'generals/pangtong/lianhuan2',
                    lang: '统统连起来吧。',
                },
            ],
        },
        ['pangtong.niepan']: {
            name: '涅槃',
            desc: '限定技，当你处于濒死状态时，你可以弃置所有牌，然后复原你的武将牌，摸三张牌，将体力回复至3点。',
            desc2: '限定技，当你处于濒死状态时，你可获得1枚"涅"▶你弃置你的区域里的所有牌，复原，摸三张牌，将体力回复至3点。',
            audios: [
                {
                    url: 'generals/pangtong/niepan1',
                    lang: '凤雏岂能消亡？',
                },
                {
                    url: 'generals/pangtong/niepan2',
                    lang: '浴火重生！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wolong', {
    title: '卧龙',
    id: 'SHU011',
    designer: 'KayaK',
    cv: '彭尧',
    painter: '北',
    script: '归零',
    image_url: 'generals/wolong/wolong/image',
    death_audio: '我的计谋竟被……',
    skills: {
        ['wolong.bazhen']: {
            name: '八阵',
            desc: '锁定技，若你的装备区里没有防具牌，你视为装备着【八卦阵】。',
            desc2: '锁定技，若你的防具区不处于封印状态且你的防具区里没有牌，你视为装备着【八卦阵】。',
            audios: [
                {
                    url: 'generals/wolong/bazhen1',
                    lang: '你可识得此阵？',
                },
                {
                    url: 'generals/wolong/bazhen2',
                    lang: '太极生两仪，两仪生四象，四象生八卦。',
                },
            ],
        },
        ['wolong.huoji']: {
            name: '火计',
            desc: '你可以将一张红色手牌当【火攻】使用。',
            desc2: '当你需要使用【火攻】时❸，你可使用对应的实体牌为你的一张红色手牌的【火攻】。',
            audios: [
                {
                    url: 'generals/wolong/huoji1',
                    lang: '此火可助我军大获全胜。',
                },
                {
                    url: 'generals/wolong/huoji2',
                    lang: '燃烧吧。',
                },
            ],
        },
        ['wolong.kanpo']: {
            name: '看破',
            desc: '你可以将一张黑色手牌当【无懈可击】使用。',
            desc2: '当你需要使用普【无懈可击】时❸，你可使用对应的实体牌为你的一张黑色手牌的普【无懈可击】。',
            audios: [
                {
                    url: 'generals/wolong/kanpo1',
                    lang: '雕虫小技。',
                },
                {
                    url: 'generals/wolong/kanpo2',
                    lang: '你的计谋被识破啦。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('taishici', {
    title: '笃烈之士',
    id: 'WU012',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'Tuu.',
    script: '归零',
    death_audio: '大丈夫当带三尺之剑，立不世之功……',
    skills: {
        ['taishici.tianyi']: {
            name: '天义',
            desc: '出牌阶段限一次，你可以与一名角色拼点：\n若你赢，本回合你可以多使用一张【杀】、使用【杀】无距离限制且可以多选择一个目标；\n若你没赢，本回合你不能使用【杀】。',
            desc2: '出牌阶段限一次，你可与一名角色拼点▶若你：赢，你于此阶段内{使用【杀】的次数上限和额定目标数上限均+1且使用【杀】无距离关系的限制}；未赢，你于此阶段内不能使用【杀】。',
            audios: [
                {
                    url: 'generals/taishici/tianyi1',
                    lang: '我当要替天行道。',
                },
                {
                    url: 'generals/taishici/tianyi2',
                    lang: '请助我一臂之力！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('yuanshao', {
    title: '高贵的名门',
    id: 'QUN004',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'SoniaTang',
    script: '归零',
    image_url: 'generals/yuanshao/yuanshao/image',
    death_audio: '老天不助我袁家啊！',
    skills: {
        ['yuanshao.luanji']: {
            name: '乱击',
            desc: '你可以将两张花色相同的手牌当【万箭齐发】使用。',
            desc2: '当你需要使用【万箭齐发】时❸，你可使用对应的实体牌为你的两张花色相同的手牌的【万箭齐发】。',
            audios: [
                {
                    url: 'generals/yuanshao/luanji1',
                    lang: '弓箭手，准备放箭！',
                },
                {
                    url: 'generals/yuanshao/luanji2',
                    lang: '全都去死吧！',
                },
            ],
        },
        ['~yuanshao.xueyi']: {
            name: '血裔',
            desc: '主公技，锁定技，你的手牌上限+2X（X为其他群势力角色数）。',
            desc2: '主公技，锁定技，你的手牌上限+2X（X为其他群势力角色数）。',
            audios: [],
        },
    },
});

sgs.GeneralSetting('yanliangwenchou', {
    title: '虎狼兄弟',
    id: 'QUN005',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_self_url: 'generals/yanliangwenchou/image',
    death_audio: '这红脸长须大将是……',
    skills: {
        ['yanliangwenchou.shuangxiong']: {
            name: '双雄',
            desc: '摸牌阶段，你可以改为进行判定，你获得生效后的判定牌，然后本回合你可以将与判定结果颜色不同的一张手牌当【决斗】使用。',
            desc2: '摸牌阶段开始时，你可令额定摸牌数改为0。你判定。当判定结果确定后，你获得判定牌。当你于此回合内需要使用【决斗】时，你可使用对应的实体牌为你的与此结果颜色不同的一张手牌。',
            audios: [
                {
                    url: 'generals/yanliangwenchou/shuangxiong1',
                    lang: '吾乃河北上将颜良（文丑）是也！',
                },
                {
                    url: 'generals/yanliangwenchou/shuangxiong2',
                    lang: '快来与我等决一死战！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('pangde', {
    title: '人马一体',
    id: 'QUN008',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'LiuHeng',
    image_url: 'generals/pangde/pangde/image',
    death_url: 'generals/pangde/pangde/death',
    script: '归零',
    death_audio: '四面都是水，我命休矣……',
    skills: {
        ['pangde.mashu']: {
            name: '马术',
            desc: '锁定技，你计算与其他角色的距离-1。',
            desc2: '锁定技，你至其他角色的距离-1。',
            audios: [],
        },
        ['pangde.mengjin']: {
            name: '猛进',
            desc: '当你使用的【杀】被【闪】响应后，你可以弃置该角色的一张牌。',
            desc2: '当你使用的【杀】被一名角色使用的【闪】抵消后，你可弃置其一张牌。',
            audios: [
                {
                    url: 'generals/pangde/pangde/mengjin1',
                    lang: '你？可敢挡我！',
                },
                {
                    url: 'generals/pangde/pangde/mengjin2',
                    lang: '我要杀你们个片甲不留。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('caopi', {
    title: '霸业的继承者',
    id: 'WEI014',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'SoniaTang',
    script: '归零',
    image_url: 'generals/caopi/caopi/image',
    death_audio: '子建，子建……',
    skills: {
        ['caopi.xingshang']: {
            name: '行殇',
            desc: '当其他角色死亡时，你可以获得其所有的牌。',
            desc2: '当其他角色死亡时，你可获得其所有牌。',
            audios: [
                {
                    url: 'generals/caopi/xingshang1',
                    lang: '来，管杀还管埋！',
                },
                {
                    url: 'generals/caopi/xingshang2',
                    lang: '我的是我的，你的，还是我的！',
                },
            ],
        },
        ['caopi.fangzhu']: {
            name: '放逐',
            desc: '当你受到伤害后，你可以令一名其他角色翻面并摸X张牌（X为你已损失的体力值）。',
            desc2: '当你受到伤害后，你可令一名其他角色翻面▶其摸X张牌（X为你已损失的体力值）。',
            audios: [
                {
                    url: 'generals/caopi/fangzhu1',
                    lang: '给我翻过来！',
                },
                {
                    url: 'generals/caopi/fangzhu2',
                    lang: '死罪可免，活罪难赦！',
                },
            ],
        },
        ['~caopi.songwei']: {
            name: '颂威',
            desc: '主公技，其他魏势力角色的黑色判定牌生效后，其可以令你摸一张牌。',
            desc2: '主公技，当其他魏势力角色的判定结果确定后❷，若为黑色，你令其选择：1.可令你摸一张牌；2.弃1枚“威”。',
            audios: [
                {
                    url: 'generals/caopi/songwei1',
                    lang: '千秋万载，一统江山！',
                },
                {
                    url: 'generals/caopi/songwei2',
                    lang: '仙福永享，寿与天齐！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xuhuang', {
    title: '周亚夫之风',
    id: 'WEI010',
    designer: 'KayaK',
    cv: '彭博',
    painter: 'Tuu.',
    script: '归零',
    death_audio: '一顿不吃饿得慌……',
    skills: {
        ['xuhuang.duanliang']: {
            name: '断粮',
            desc: '你可以将一张黑色非锦囊牌当【兵粮寸断】使用；你可以对距离为2的角色使用【兵粮寸断】。',
            desc2: '①当你需要使用【兵粮寸断】时❸，你可使用对应的实体牌为你的一张不为锦囊牌的黑色牌的【兵粮寸断】。\n②你使用【兵粮寸断】的距离关系限制规则改为“距离小于3”。',
            audios: [
                {
                    url: 'generals/xuhuang/duanliang1',
                    lang: '截其源，断其粮，贼可擒也。',
                },
                {
                    url: 'generals/xuhuang/duanliang2',
                    lang: '人是铁，饭是钢。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('menghuo', {
    title: '南蛮王',
    id: 'SHU014',
    designer: 'KayaK',
    cv: '彭博',
    painter: '废柴男',
    script: '归零',
    death_audio: '七纵之恩，来世再报了。',
    skills: {
        ['menghuo.huoshou']: {
            name: '祸首',
            desc: '锁定技，【南蛮入侵】对你无效；\n当其他角色使用【南蛮入侵】指定目标后，你代替其成为此牌造成的伤害的来源。',
            desc2: '①锁定技，当【南蛮入侵】对目标的使用结算开始时，若此目标对应的角色为你，你令此【南蛮入侵】对此目标无效。②锁定技，当【南蛮入侵】指定第一个目标后，若使用者不为你，你代替其成为渠道为此牌的伤害的来源。',
            audios: [
                {
                    url: 'generals/menghuo/huoshou1',
                    lang: '背黑锅我来，送死？你去！',
                },
                {
                    url: 'generals/menghuo/huoshou2',
                    lang: '统统算我的！',
                },
            ],
        },
        ['menghuo.zaiqi']: {
            name: '再起',
            desc: '摸牌阶段，你可以改为亮出牌堆顶的X张牌（X为你已损失的体力值），然后回复等同于其中红桃牌数量的体力，并获得其余的牌。',
            desc2: '摸牌阶段开始时❷，若你已受伤，你可令额定摸牌数改为0▶你亮出牌堆顶的X张牌（X为你已损失的体力值），回复等同于其中红桃牌数的体力，将这些红桃牌置入弃牌堆，获得其余的牌。',
            audios: [
                {
                    url: 'generals/menghuo/zaiqi1',
                    lang: '丞相助我！！',
                },
                {
                    url: 'generals/menghuo/zaiqi2',
                    lang: '起！！！！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhurong', {
    title: '野性的女王',
    id: 'SHU015',
    designer: 'KayaK',
    cv: '未知',
    painter: '废柴男',
    script: '归零',
    death_audio: '大王，我……先走一步了……',
    skills: {
        ['zhurong.juxiang']: {
            name: '巨象',
            desc: '锁定技，【南蛮入侵】对你无效；\n当其他角色使用的【南蛮入侵】结算结束后，你获得之。',
            desc2: '①锁定技，当【南蛮入侵】对目标的使用结算开始时，若此目标对应的角色为你，你令此【南蛮入侵】对此目标无效。②锁定技，当【南蛮入侵】使用结算结束后❸，若使用者不为你，你获得此【南蛮入侵】对应的所有实体牌。',
            audios: [
                {
                    url: 'generals/zhurong/juxiang1',
                    lang: '大王，看我的！',
                },
                {
                    url: 'generals/zhurong/juxiang2',
                    lang: '小小把戏。',
                },
            ],
        },
        ['zhurong.lieren']: {
            name: '烈刃',
            desc: '当你使用【杀】对目标角色造成伤害后，你可以与其拼点：\n若你赢，你获得其一张牌。',
            desc2: '当你因执行你使用的【杀】的效果而对一名角色造成伤害后，你可与其拼点▶若你赢，你获得其一张牌。',
            audios: [
                {
                    url: 'generals/zhurong/lieren1',
                    lang: '尝尝我飞刀的厉害！！',
                },
                {
                    url: 'generals/zhurong/lieren2',
                    lang: '亮兵器吧。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('sunjian', {
    title: '武烈帝',
    id: 'WU009',
    designer: 'KayaK',
    cv: '彭博',
    painter: 'LiuHeng',
    script: '归零',
    death_audio: '有埋伏！呃……啊！！',
    skills: {
        ['sunjian.yinghun']: {
            name: '英魂',
            desc: '准备阶段，若你已受伤，你可以选择一名其他角色并选择一项：\n1.令其摸X张牌，然后弃置一张牌；\n2.令其摸一张牌，然后弃置X张牌。（X为你已损失的体力值）',
            desc2: '准备阶段开始时，若你已受伤，你可选择：1.{令一名其他角色获得1枚"魂"▶其摸X张牌，弃置一张牌}；2.{令一名其他角色获得1枚"魂"▶其摸一张牌，弃置X张牌}。（X为你已损失的体力值）',
            audios: [
                {
                    url: 'generals/sunjian/yinghun1',
                    lang: '以吾魂魄，保佑吾儿之基业。',
                },
                {
                    url: 'generals/sunjian/yinghun2',
                    lang: '不诛此贼三族，则吾死不瞑目！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('lusu', {
    title: '独断的外交家',
    id: 'WU014',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'LiuHeng',
    script: '归零',
    death_audio: '此联盟已破，吴蜀休矣……',
    skills: {
        ['lusu.haoshi']: {
            name: '好施',
            desc: '摸牌阶段，你可以多摸两张牌，然后若你的手牌数大于5，则你将一半（向下取整）的手牌交给手牌最少的一名其他角色。',
            desc2: '摸牌阶段，你可令额定摸牌数+2▶（→）摸牌阶段结束时，若你的手牌数大于5，你将一半的手牌交给除你外手牌数最小的一名角色。',
            audios: [
                {
                    url: 'generals/lusu/haoshi1',
                    lang: '拿去拿去，莫跟哥哥客气。',
                },
                {
                    url: 'generals/lusu/haoshi2',
                    lang: '来来来，见面分一半。',
                },
            ],
        },
        ['lusu.dimeng']: {
            name: '缔盟',
            desc: '出牌阶段限一次，你可以选择两名其他角色并弃置X张牌（X为这两名角色手牌数的差），然后令这两名角色交换手牌。',
            desc2: '①出牌阶段限一次，你可令两名均有手牌且手牌数相等的其他角色交换手牌▶〖缔盟②〗于此阶段内无效。②出牌阶段限一次，你可选择两名手牌数不等的其他角色并弃置X张牌（X为这两名角色的手牌数之差）▶这两名角色交换手牌。〖缔盟①〗于此阶段内无效。',
            audios: [
                {
                    url: 'generals/lusu/dimeng1',
                    lang: '以和为贵，以和为贵。',
                },
                {
                    url: 'generals/lusu/dimeng2',
                    lang: '合纵连横，方能以弱胜强。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('dongzhuo', {
    title: '魔王',
    id: 'QUN006',
    designer: 'KayaK',
    cv: '彭博',
    painter: '小冷',
    script: '归零',
    image_url: 'generals/dongzhuo/dongzhuo/image',
    death_url: 'generals/dongzhuo/dongzhuo/death',
    death_audio: '汉室衰落，非我一人之罪……',
    skills: {
        ['dongzhuo.jiuchi']: {
            name: '酒池',
            desc: '你可以将一张黑桃手牌当【酒】使用。',
            desc2: '当你需要使用【酒】时❸，你可使用对应的实体牌为你的一张黑桃手牌的【酒】。',
            audios: [
                {
                    url: 'generals/dongzhuo/dongzhuo/jiuchi1',
                    lang: '再来……一壶……',
                },
                {
                    url: 'generals/dongzhuo/dongzhuo/jiuchi2',
                    lang: '好酒！好酒！',
                },
            ],
        },
        ['dongzhuo.roulin']: {
            name: '肉林',
            desc: '锁定技，你对女性角色使用【杀】，或女性角色对你使用【杀】均需两张【闪】才能抵消。',
            desc2: '①锁定技，当【杀】指定目标后，若使用者为你且此目标对应的角色为女性，你将其抵消此【杀】的方式改为依次使用两张【闪】。\n②锁定技，当你成为【杀】的目标后，若使用者为为女性，你将其抵消此【杀】的方式改为依次使用两张【闪】。',
            audios: [
                {
                    url: 'generals/dongzhuo/dongzhuo/roulin1',
                    lang: '美人儿，来，香一个~~',
                },
                {
                    url: 'generals/dongzhuo/dongzhuo/roulin2',
                    lang: '食色，性也~~',
                },
            ],
        },
        ['dongzhuo.benghuai']: {
            name: '崩坏',
            desc: '锁定技，结束阶段，若你不是全场体力值最低的角色，你选择一项：\n1.失去1点体力；\n2.减1点体力上限。',
            desc2: '锁定技，结束阶段开始时，若你不是体力值最小的角色，你选择：\n1.失去1点体力；\n2.减1点体力上限。',
            audios: [
                {
                    url: 'generals/dongzhuo/benghuai1',
                    lang: '哎！我是不是该减肥了？',
                },
                {
                    url: 'generals/dongzhuo/benghuai2',
                    lang: '呃……',
                },
            ],
        },
        ['~dongzhuo.baonue']: {
            name: '暴虐',
            desc: '主公技，当其他群势力角色造成伤害后，其可以进行判定，若结果为黑桃，你回复1点体力。',
            desc2: '主公技，当其他角色造成伤害后，若其为群势力角色，你令其选择：1.可判定▶若结果为黑桃，你回复1点体力；2.弃1枚“虐”▶你获得1枚“凌”。',
            audios: [
                {
                    url: 'generals/dongzhuo/dongzhuo/baonue1',
                    lang: '顺我者昌，逆我者亡！',
                },
                {
                    url: 'generals/dongzhuo/dongzhuo/baonue2',
                    lang: '哈哈哈哈哈哈哈……',
                },
            ],
        },
    },
});

sgs.GeneralSetting('jiaxu', {
    title: '冷酷的毒士',
    id: 'QUN007',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/jiaxu/jiaxu/image',
    death_audio: '我的时辰也到了……',
    skills: {
        ['jiaxu.wansha']: {
            name: '完杀',
            desc: '锁定技，你的回合内，只有你和处于濒死状态的角色才能使用【桃】。',
            desc2: '锁定技，当一名角色于你的回合内进入濒死状态后，你令除其外的其他角色于此濒死结算结束之前不能使用【桃】。',
            audios: [
                {
                    url: 'generals/jiaxu/wansha1',
                    lang: '神仙难救，神仙难救啊。',
                },
                {
                    url: 'generals/jiaxu/wansha2',
                    lang: '我要你三更死，谁敢留你到五更！',
                },
            ],
        },
        ['jiaxu.luanwu']: {
            name: '乱武',
            desc: '限定技，出牌阶段，你可以令所有其他角色依次选择一项：\n1.对距离最近的另一名角色使用一张【杀】；\n2.失去1点体力。',
            desc2: '限定技，出牌阶段，你可获得1枚"乱武"并选择所有其他角色。这些角色各需对包括距离最小的另一名角色在内的角色使用【杀】，否则失去1点体力。',
            audios: [
                {
                    url: 'generals/jiaxu/luanwu1',
                    lang: '哭喊吧，哀求吧，挣扎吧，然后，死吧！',
                },
                {
                    url: 'generals/jiaxu/luanwu2',
                    lang: '嘿嘿嘿，坐山观虎斗。',
                },
            ],
        },
        ['jiaxu.weimu']: {
            name: '帷幕',
            desc: '锁定技，你不能成为黑色锦囊牌的目标。',
            desc2: '锁定技，你不是黑色锦囊牌的合法目标。',
            audios: [
                {
                    url: 'generals/jiaxu/weimu1',
                    lang: '此计伤不到我。',
                },
                {
                    url: 'generals/jiaxu/weimu2',
                    lang: '你奈我何！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhanghe', {
    title: '料敌机先',
    id: 'WEI009',
    designer: 'KayaK',
    cv: '彭尧',
    painter: '张帅',
    script: '归零',
    death_audio: '呃，膝盖中箭了……',
    skills: {
        ['zhanghe.qiaobian']: {
            name: '巧变',
            desc: '你可以弃置一张手牌并跳过一个阶段：\n若跳过摸牌阶段，你可以获得至多两名角色的各一张手牌；\n若跳过出牌阶段，你可以移动场上的一张牌。',
            desc2: '①判定阶段开始前或弃牌阶段开始前，若你未跳过过此阶段，你可弃置一张手牌▶你跳过此阶段。②摸牌阶段开始前，若你未跳过过此阶段，你可弃置一张手牌▶你跳过此阶段，可选择至多两名有手牌的其他角色，获得这些角色的各一张手牌。③出牌阶段开始前，若你未跳过过此阶段，你可弃置一张手牌▶你跳过此阶段，可将一名角色的判定/装备区里的一张牌置入另一名角色的判定/装备区。',
            audios: [
                {
                    url: 'generals/zhanghe/qiaobian1',
                    lang: '兵无常势，水无常形。',
                },
                {
                    url: 'generals/zhanghe/qiaobian2',
                    lang: '用兵之道，变化万千。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('dengai', {
    title: '矫然的壮士',
    id: 'WEI015',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/dengai/dengai/image',
    death_url: 'generals/dengai/dengai/death',
    death_audio: '吾破蜀克敌，竟葬于奸贼之手……',
    skills: {
        ['dengai.tuntian']: {
            name: '屯田',
            desc: '当你于回合外失去牌后，你可以进行判定，若结果不为红桃，你将此判定牌置于你的武将牌上，称为“田”。你计算与其他角色的距离-X（X为“田”的数量）。',
            desc2: '①当你于回合外失去牌后❷，你可判定▶若结果不为红桃，你可将弃牌堆里的此判定牌置于武将牌上（称为“田”）。②你至其他角色的距离-X（X 为“田”数）。',
            audios: [
                {
                    url: 'generals/dengai/dengai/tuntian1',
                    lang: '锄禾日当午，汗滴禾下土。',
                },
                {
                    url: 'generals/dengai/dengai/tuntian2',
                    lang: '休养生息，备战待敌。',
                },
            ],
        },

        ['dengai.zaoxian']: {
            name: '凿险',
            desc: '觉醒技，准备阶段，若“田”的数量大于2，你减1点体力上限，然后获得“急袭”。',
            desc2: '觉醒技，准备阶段开始时，若“田”数大于2，你减1点体力上限▶你获得〖急袭〗。',
            audios: [
                {
                    url: 'generals/dengai/dengai/zaoxian1',
                    lang: '开辟险路，奇袭敌军。',
                },
                {
                    url: 'generals/dengai/dengai/zaoxian2',
                    lang: '屯田日久，当建奇功。',
                },
            ],
        },
        ['dengai.jixi']: {
            name: '急袭',
            desc: '你可以将一张“田”当【顺手牵羊】使用。',
            desc2: '当你需要使用【顺手牵羊】时❸，你可使用对应的实体牌为一张“田”的【顺手牵羊】。\n◆此实体牌不会作为〖屯田②〗中的“田”令你至其他角色的距离-1。',
            audios: [
                {
                    url: 'generals/dengai/dengai/jixi1',
                    lang: '攻其无备，出其不意！',
                },
                {
                    url: 'generals/dengai/dengai/jixi2',
                    lang: '偷渡阴平，直取蜀汉！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('liushan', {
    title: '无为的真命主',
    id: 'SHU013',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'LiuHeng',
    script: '归零',
    death_audio: '别打脸，我投降还不行吗？',
    skills: {
        ['liushan.xiangle']: {
            name: '享乐',
            desc: '锁定技，当你成为一名角色使用【杀】的目标后，除非该角色弃置一张基本牌，否则此【杀】对你无效。',
            desc2: '锁定技，当你成为【杀】的目标后，你令使用者选择：1.弃置一张基本牌；2.此【杀】对此目标无效。',
            audios: [
                {
                    url: 'generals/liushan/xiangle1',
                    lang: '嗯，打打杀杀，真没意思。',
                },
                {
                    url: 'generals/liushan/xiangle2',
                    lang: '我爸爸是刘备！',
                },
            ],
        },
        ['liushan.fangquan']: {
            name: '放权',
            desc: '你可以跳过出牌阶段，然后此回合结束时，你可以弃置一张手牌并令一名其他角色获得一个额外的回合。',
            desc2: '出牌阶段开始前，你可跳过此阶段▶（→）此回合结束前❶，你可弃置一张手牌并选择一名其他角色▷其获得一个额外回合。',
            audios: [
                {
                    url: 'generals/liushan/fangquan1',
                    lang: '诶，这可如何是好啊？',
                },
                {
                    url: 'generals/liushan/fangquan2',
                    lang: '嘿，你办事，我放心。',
                },
            ],
        },
        ['~liushan.ruoyu']: {
            name: '若愚',
            desc: '主公技，觉醒技，准备阶段，若你是体力值最小的角色，你加1点体力上限并回复1点体力，然后获得“激将”。',
            desc2: '主公技，觉醒技，准备阶段开始时，若你是体力值最小的角色，你加1点体力上限▶你回复1点体力，获得〖激将〗。',
            audios: [
                {
                    url: 'generals/liushan/ruoyu1',
                    lang: '不装疯卖傻，岂能安然无恙？',
                },
                {
                    url: 'generals/liushan/ruoyu2',
                    lang: '世人皆错看我，唉！',
                },
            ],
        },
        ['~liushan.jijiang']: {
            name: '激将',
            desc: '主公技，当你需要使用或打出【杀】时，你可以令其他蜀势力角色选择是否替你使用或打出【杀】（视为由你使用或打出）。',
            desc2:
                '主公技，当你并非因响应于需要使用或打出【杀】时❶{发动的技能或执行的技能的延时效果}而需要使用或打出【杀】时❶，你可获得1枚“激”并选择所有其他蜀势力角色▶这些角色各选择是否打出【杀】。\n' +
                '◆若你是在需要使用【杀】时❶发动〖激将〗且：有蜀势力角色打出【杀】来进行响应，即在开始打出流程的同时终止这些角色响应〖激将〗的流程，所有角色于此【杀】的打出流程期间不能发动任何技能且不能执行任何技能的延时类效果且此【杀】视为其未打出过，{在此打出流程结束之前若其以此法打出的【杀】：有对应的实体牌，不会插入默认的系统将此实体牌置入弃牌堆的移动事件，而是在之后进行的预使用流程中将此实体牌作为你以此法使用的【杀】对应的实体牌；无对应的实体牌，在之后进行的预使用流程中你以此法使用的【杀】无对应的实体牌}；没有蜀势力角色打出【杀】来进行响应，终止此【杀】的使用流程，视为你未使用过此【杀】，你能继续使用【杀】来进行响应。',
            audios: [
                {
                    url: 'generals/liushan/jijiang1',
                    lang: '匡扶汉室，谁敢出战！',
                },
                {
                    url: 'generals/liushan/jijiang2',
                    lang: '我蜀汉岂无人乎？',
                },
            ],
        },
    },
});

sgs.GeneralSetting('jiangwei', {
    title: '龙的衣钵',
    id: 'SHU012',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/jiangwei/jiangwei/image',
    death_url: 'generals/jiangwei/jiangwei/death',
    death_audio: '我计不成，乃天命也……',

    skills: {
        ['jiangwei.tiaoxin']: {
            name: '挑衅',
            desc: '出牌阶段限一次，你可以令一名攻击范围内含你的其他角色选择一项：\n1.对你使用一张【杀】；\n2.令你弃置其一张牌。',
            desc2: '出牌阶段限一次，你可获得1枚“挑”并选择攻击范围内有你的一名角色▶其需对包括你在内的角色使用【杀】，否则你弃置其一张牌。',
            audios: [
                {
                    url: 'generals/jiangwei/jiangwei/tiaoxin1',
                    lang: '汝等小儿，可敢杀我？',
                },
                {
                    url: 'generals/jiangwei/jiangwei/tiaoxin2',
                    lang: '贼将早降，可免一死。',
                },
            ],
        },
        ['jiangwei.zhiji']: {
            name: '遗志',
            desc: '觉醒技，准备阶段，若你没有手牌，你回复1点体力或摸两张牌，减1点体力上限，然后获得〖观星〗。',
            desc2: '觉醒技，准备阶段开始时，若你没有手牌，你选择：{1.回复1点体力；2.摸两张牌}▶你减1点体力上限，获得〖观星〗。',
            audios: [
                {
                    url: 'generals/jiangwei/jiangwei/zhiji1',
                    lang: '丞相厚恩，维万死不能相报。',
                },
                {
                    url: 'generals/jiangwei/jiangwei/zhiji2',
                    lang: '先帝之志，丞相之托，不可忘也！',
                },
            ],
        },
        ['jiangwei.guanxing']: {
            name: '观星',
            desc: '准备阶段，你可以观看牌堆顶的X张牌（X为全场角色数且最多为5），然后将这些牌以任意顺序放置于牌堆顶或牌堆底。',
            desc2: '准备阶段开始时，你可将牌堆顶的X张牌（X=min{角色数,5}）扣置入处理区（对你可见）▶你将其中任意数量的牌置于牌堆顶，将其余的牌置于牌堆底。',
            audios: [
                {
                    url: 'generals/jiangwei/jiangwei/guanxing1',
                    lang: '继丞相之遗志，讨篡汉之逆贼！',
                },
                {
                    url: 'generals/jiangwei/jiangwei/guanxing2',
                    lang: '克复中原，指日可待！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('sunce', {
    title: '江东的小霸王',
    id: 'WU010',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    image_url: 'generals/sunce/sunce/image',
    script: '归零',
    death_audio: '内事不决问张昭，外事不决问周瑜……',

    skills: {
        ['sunce.jiang']: {
            name: '激昂',
            desc: '当你使用【决斗】或红色【杀】指定目标后，或成为【决斗】或红色【杀】的目标后，你可以摸一张牌。',
            desc2: '①当【决斗】或红色【杀】指定第一个目标后，若使用者为你，你可摸一张牌。②当你成为 【决斗】或红色【杀】的目标后，你可摸一张牌。',
            audios: [
                {
                    url: 'generals/sunce/jiang1',
                    lang: '江东子弟，何惧于天下！',
                },
                {
                    url: 'generals/sunce/jiang2',
                    lang: '吾乃江东小霸王孙伯符！',
                },
            ],
        },
        ['sunce.hunzi']: {
            name: '魂姿',
            desc: '觉醒技，准备阶段，若你的体力值为1，你减1点体力上限，然后获得“英姿”和“英魂”。',
            desc2: '觉醒技，准备阶段开始时，若你的体力值为1，你减1点体力上限▶你获得〖英姿〗和〖英魂〗。',
            audios: [
                {
                    url: 'generals/sunce/hunzi1',
                    lang: '父亲在上，魂佑江东；公瑾在旁，智定天下！',
                },
                {
                    url: 'generals/sunce/hunzi2',
                    lang: '愿承父志，与公瑾共谋天下。',
                },
            ],
        },
        ['sunce.yingzi']: {
            name: '英姿',
            desc: '摸牌阶段，你可以多摸一张牌。',
            desc2: '摸牌阶段，你可令额定摸牌数+1。',
            audios: [
                {
                    url: 'generals/sunce/yingzi1',
                    lang: '尔等看好了！',
                },
                {
                    url: 'generals/sunce/yingzi2',
                    lang: '公瑾，助我决一死战。',
                },
            ],
        },
        ['sunce.yinghun']: {
            name: '英魂',
            desc: '准备阶段，若你已受伤，你可以选择一名其他角色并选择一项：1.令其摸X张牌，然后弃置一张牌；2.令其摸一张牌，然后弃置X张牌。（X为你已损失的体力值）',
            desc2: '准备阶段开始时，若你已受伤，你可选择：1.{令一名其他角色获得1枚“魂”▶其摸X张牌，弃置一张牌}；2.{令一名其他角色获得1枚“魂”▶其摸一张牌，弃置X张牌}。（X为你已损失的体力值）',
            audios: [
                {
                    url: 'generals/sunce/yinghun1',
                    lang: '父亲，助我背水一战。',
                },
                {
                    url: 'generals/sunce/yinghun2',
                    lang: '孙氏英烈，庇佑江东！',
                },
            ],
        },
        ['~sunce.zhiba']: {
            name: '制霸',
            desc: '主公技，其他吴势力角色的出牌阶段限一次，其可以与你拼点（若你已觉醒，你可以拒绝此拼点），若其没赢，你可以获得拼点的两张牌。',
            desc2: '主公技，其他吴势力角色的出牌阶段限一次，若你有手牌且：发动过〖魂姿〗，{其可令你选择：1.其与你拼点▶若其未赢，你可获得弃牌堆里的所有此次拼点的牌；2.其获得1枚“制”▶其弃1枚“制”}；未发动过〖魂姿〗，其可与你拼点▶若其未赢，你可获得弃牌堆里的所有此次拼点的牌。',
            audios: [
                {
                    url: 'generals/sunce/zhiba1',
                    lang: '我若怕你，非孙伯符也！',
                },
                {
                    url: 'generals/sunce/zhiba2',
                    lang: '是友是敌，一探便知。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhangzhaozhanghong', {
    title: '经天纬地',
    id: 'WU015',
    designer: 'KayaK',
    cv: '彭尧',
    painter: '废柴男',
    script: '归零',
    death_audio: '竭力尽智，死而无憾……',
    image_self_url: 'generals/zhangzhaozhanghong/image',
    skills: {
        ['zhangzhaozhanghong.zhijian']: {
            name: '直谏',
            desc: '出牌阶段，你可以将手牌中的一张装备牌置于其他角色的装备区里，然后摸一张牌。',
            desc2: '出牌阶段，你可将手牌区里的一张装备牌置入一名其他角色的装备区▶你摸一张牌。',
            audios: [
                {
                    url: 'generals/zhangzhaozhanghong/zhijian1',
                    lang: '请恕老臣直言。',
                },
                {
                    url: 'generals/zhangzhaozhanghong/zhijian2',
                    lang: '为臣者，当冒死以谏！',
                },
            ],
        },
        ['zhangzhaozhanghong.guzheng']: {
            name: '固政',
            desc: '其他角色的弃牌阶段结束时，你可以将此阶段中的一张弃牌返还给该角色，然后你获得其余的弃牌。',
            desc2: '其他角色的弃牌阶段结束时，你可将弃牌堆里的一张曾是其于此阶段内弃置过的其手牌的牌交给该角色▶你可获得弃牌堆里的所有曾是于此阶段内因弃置而移至弃牌堆的牌的牌。',
            audios: [
                {
                    url: 'generals/zhangzhaozhanghong/guzheng1',
                    lang: '今当稳固内政，以御外患！',
                },
                {
                    url: 'generals/zhangzhaozhanghong/guzheng2',
                    lang: '固国安邦，须当如是！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zuoci', {
    title: '谜之仙人',
    id: 'QUN009',
    designer: 'KayaK',
    cv: '彭尧',
    painter: '废柴男',
    script: '归零',
    image_url: 'generals/zuoci/zuoci/image',
    death_audio: '腾云跨风，飞升太虚……',
    skills: {
        ['zuoci.huashen']: {
            name: '化身',
            desc: '游戏开始时，你获得两张武将牌作为“化身”牌，然后亮出其中一张，你获得亮出“化身”牌的一个技能，且性别和势力视为与之相同；回合开始或结束时，你可以更改亮出的“化身”牌。',
            desc2: '①游戏的第一个回合开始后❸，你随机将武将牌堆里的两张牌扣置于武将牌上（均称为“化身牌”）▶你将一张“化身牌”翻转至正面朝上并选择此牌未带有“限定技”、“主公技”、“使命技”或“隐匿技”标签的一个技能，你获得此技能并将你的性别和势力改为与此“化身牌”上的武将相同。\n②回合开始后❾或回合结束前❶，你可将一张正面朝上的“化身牌”A翻转至背面朝上▶你将一张“化身牌”B翻转至正面朝上并选择未带有“限定技”、“主公技”、“使命技”或“隐匿技”标签的一个技能。若此次：\n1、是你于本局游戏内第一次发动〖化身②〗，且A与B为同一张“化身牌”，且你以此法选择的技能与发动〖化身①〗获得的技能不同，你进行“化身”。\n2、是你于本局游戏内第一次发动〖化身②〗，且A与B不为同一张“化身牌”，你进行“化身”。\n3、不是你于本局游戏内第一次发动〖化身②〗，且A与B为同一张“化身牌”，且你以此法选择的技能与你上一次因发动〖化身②〗而获得的技能不同，你进行“化身”。\n4、不是你于本局游戏内第一次发动〖化身②〗，且A与B不为同一张“化身牌”，你进行“化身”。\n◆进行“化身”即你依次进行下列操作：\n（1）失去你上一次以此法获得的技能并将你的性别改为你武将牌的性别并将你的势力改为你武将牌上标识的势力。\n（2）获得你此次以此法选择的技能并将你的性别改为此“化身牌”的性别并将你的势力改为此“化身牌”上标识的势力中的一个。\n◆你失去〖化身〗或你死亡，系统须将你的武将牌上的“化身牌”置入武将牌堆，然后你将你的性别改为你武将牌的性别并将你的势力改为你武将牌上标识的势力。',
            audios: [
                {
                    url: 'generals/zuoci/huashen1',
                    lang: '万物苍生，幻化由心。',
                },
                {
                    url: 'generals/zuoci/huashen2',
                    lang: '哼，肉眼凡胎，岂能窥视仙人变幻？',
                },
            ],
        },
        ['zuoci.xinsheng']: {
            name: '新生',
            desc: '当你受到1点伤害后，你可以获得一张新的“化身”牌。',
            desc2: '当你受到1点伤害后，你可随机将武将牌堆里的一张牌扣置于武将牌上（称为“化身牌”）。',
            audios: [
                {
                    url: 'generals/zuoci/xinsheng1',
                    lang: '幻幻无穷，生生不息。',
                },
                {
                    url: 'generals/zuoci/xinsheng2',
                    lang: '吐故纳新，师法天地。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('caiwenji', {
    title: '异乡的孤女',
    id: 'QUN012',
    designer: 'KayaK',
    cv: '未知',
    painter: 'SoniaTang',
    script: '归零',
    death_audio: '人生几何时，怀忧终年岁。',
    skills: {
        ['caiwenji.beige']: {
            name: '悲歌',
            desc: '当一名角色受到【杀】造成的伤害后，你可以弃置一张牌，然后令其进行判定，若结果为：\n红桃，其回复1点体力；\n方块，其摸两张牌；\n梅花，伤害来源弃置两张牌；\n黑桃，伤害来源翻面。',
            desc2: '当一名角色受到渠道为【杀】的伤害后，若其存活，你可弃置一张牌。其判定。若结果为：红桃，其回复1点体力；方块，其摸两张牌；梅花，来源弃置两张牌；黑桃，来源翻面。',
            audios: [
                {
                    url: 'generals/caiwenji/beige1',
                    lang: '制兹八拍兮拟排忧，何知曲成兮心转愁。',
                },
                {
                    url: 'generals/caiwenji/beige2',
                    lang: '悲歌可以当泣，远望可以当归。',
                },
            ],
        },
        ['caiwenji.duanchang']: {
            name: '断肠',
            desc: '锁定技，当你死亡时，杀死你的角色失去所有武将技能。',
            desc2: '锁定技，当你死亡时，若杀死你的角色不为你，你令其失去所有武将技能。',
            audios: [
                {
                    url: 'generals/caiwenji/duanchang1',
                    lang: '日东月西兮徒相忘，不得相随兮空断肠。',
                },
                {
                    url: 'generals/caiwenji/duanchang2',
                    lang: '流落异乡愁断肠。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('yujin', {
    title: '魏武之刚',
    id: 'WEI024/YJ010',
    designer: '许坦（城管无畏）',
    cv: '未知',
    painter: 'Yi章',
    script: '归零',
    image_url: 'generals/yujin/yujin/image',
    death_audio: '我，无颜面对丞相了……',
    skills: {
        ['yujin.yizhong']: {
            name: '毅重',
            desc: '锁定技，若你的装备区里没有防具牌，黑色【杀】对你无效。',
            desc2: '锁定技，当黑色【杀】对目标的使用结算开始时，若此目标对应的角色为你且你的装备区里没有防具牌，你令此【杀】对此目标无效。',
            audios: [
                {
                    url: 'generals/yujin/yujin/yizhong1',
                    lang: '不先为备，何以待敌？',
                },
                {
                    url: 'generals/yujin/yujin/yizhong2',
                    lang: '稳重行军，百战不殆！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhonghui', {
    title: '',
    id: '',
    designer: '韩旭',
    cv: '',
    painter: '雪君S',
    script: '归零',
    image_url: 'generals/zhonghui/zhonghui/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('fazheng', {
    title: '',
    id: '',
    designer: '仲达与孔明',
    cv: '',
    painter: '雷没才',
    script: '归零',
    image_url: 'generals/fazheng/fazheng/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('zhangchunhua', {
    title: '冷血皇后',
    id: 'WEI027/YJ011',
    designer: 'JZHIEI',
    cv: '未知',
    painter: '樱花闪乱',
    script: '归零',
    death_audio: '怎能如此对我……',
    skills: {
        ['zhangchunhua.jueqing']: {
            name: '绝情',
            desc: '锁定技，你即将造成的伤害视为失去体力。',
            desc2: '锁定技，当你对一名角色造成的伤害结算开始前，你终止此伤害流程▶其失去X点体力（X为伤害值）。',
            audios: [
                {
                    url: 'generals/zhangchunhua/jueqing1',
                    lang: '你的死活，与我何干？',
                },
                {
                    url: 'generals/zhangchunhua/jueqing2',
                    lang: '无来无去，不悔不怨。',
                },
            ],
        },
        ['zhangchunhua.shangshi']: {
            name: '伤逝',
            desc: '当你的手牌数小于X时，你可以将手牌摸至X张（X为你已损失的体力值）。',
            desc2: '当你得到牌后❷、失去手牌后❷、扣减体力后、回复体力后、减体力上限后或加体力上限后[1]，若你的手牌数小于X，你可将你的手牌补至X张。（X为你已损失的体力值）',
            audios: [
                {
                    url: 'generals/zhangchunhua/shangshi1',
                    lang: '无情者伤人，有情者自伤。',
                },
                {
                    url: 'generals/zhangchunhua/shangshi2',
                    lang: '自损八百，可伤敌一千。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('masu', {
    title: '',
    id: '',
    designer: '点点',
    cv: '',
    painter: '张帅',
    script: '归零',
    image_url: 'generals/masu/masu/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('yj.xushu', {
    title: '',
    id: '',
    designer: 'KayaK',
    cv: '',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/xushu/jiang.xushu/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('lingtong', {
    title: '豪情烈胆',
    id: 'WU021/YJ005',
    designer: 'ShadowLee',
    cv: '未知',
    painter: '绵Myan',
    script: '归零',
    image_url: 'generals/lingtong/lingtong/image',
    death_url: 'generals/lingtong/lingtong/death',
    death_audio: '大丈夫不惧死亡……',
    skills: {
        ['lingtong.xuanfeng']: {
            name: '旋风',
            desc: '当你于弃牌阶段弃置过至少两张牌，或当你失去装备区里的牌后，若没有角色处于濒死状态，你可以弃置至多两名其他角色的共计两张牌。',
            desc2: '①弃牌阶段结束时，若你于此阶段内弃置过你的至少两张手牌，你可弃置一名其他角色的一张牌▶你可弃置一名其他角色的一张牌。②当你失去装备区里的牌后❷，你可弃置一名其他角色的一张牌▶你可弃置一名其他角色的一张牌。',
            audios: [
                {
                    url: 'generals/lingtong/lingtong/xuanfeng1',
                    lang: '伤敌于千里之外！',
                },
                {
                    url: 'generals/lingtong/lingtong/xuanfeng2',
                    lang: '索命于须臾之间！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xusheng', {
    title: '',
    id: '',
    designer: 'KayaK',
    cv: '',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/xusheng/xusheng/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('wuguotai', {
    title: '',
    id: '',
    designer: 'KayaK',
    cv: '',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/wuguotai/wuguotai/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('chengong', {
    title: '刚直壮烈',
    id: 'QUN028/YJ002',
    designer: 'Kaycent',
    cv: '未知',
    painter: '黑月乱',
    script: '归零',
    death_audio: '请出就戮！',
    skills: {
        ['chengong.mingce']: {
            name: '明策',
            desc: '出牌阶段限一次，你可以将一张装备牌或【杀】交给一名其他角色，然后其选择一项：1.视为对其攻击范围内你选择的另一名角色使用一张【杀】；2.摸一张牌。',
            desc2: '出牌阶段限一次，你可选择：1.将一张装备牌或【杀】（正面朝上移动）交给一名其他角色A并选择其攻击范围内的是其使用无对应实体牌的普【杀】的合法目标的一名角色▶A需对B使用无对应实体牌的普【杀】，否则A摸一张牌；2.将一张装备牌或【杀】（正面朝上移动）交给一名攻击范围内没有是其使用无对应实体牌的普【杀】的合法目标的角色的其他角色▶其摸一张牌。',
            audios: [
                {
                    url: 'generals/chengong/mingce1',
                    lang: '如此，一击可擒也。',
                },
                {
                    url: 'generals/chengong/mingce2',
                    lang: '如此，霸业可图也。',
                },
            ],
        },
        ['chengong.zhichi']: {
            name: '智迟',
            desc: '锁定技，当你于回合外受到伤害后，本回合内普通锦囊牌和【杀】对你无效。',
            desc2: '锁定技，当你于回合外受到伤害后，你获得1枚“迟”▶（→）当【杀】或普通锦囊牌于当前回合内对目标的使用结算开始时，若此目标对应的角色为你，你令此牌对此目标无效。',
            audios: [
                {
                    url: 'generals/chengong/zhichi1',
                    lang: '如今之计，唯有退守，再做决断。',
                },
                { url: 'generals/chengong/zhichi2', lang: '若吾早知如此。' },
            ],
        },
    },
});

sgs.GeneralSetting('xunyou', {
    title: '曹魏的谋主',
    id: 'WEI020/YJ111',
    designer: '淬毒',
    cv: '未知',
    painter: '魔鬼鱼',
    script: '归零',
    image_url: 'generals/xunyou/xunyou/image',
    death_audio: '主公，臣下……先行告退……',
    skills: {
        ['xunyou.qice']: {
            name: '奇策',
            desc: '出牌阶段限一次，你可以将所有手牌当任意一张普通锦囊牌使用。',
            desc2: '当你于出牌阶段内需要使用使用时机为出牌阶段内的空闲时间点的普通锦囊牌时❸，若你于此阶段内发动过此技能的次数小于1，你可使用对应的实体牌为你的所有手牌的此普通锦囊牌。',
            audios: [
                {
                    url: 'generals/xunyou/qice1',
                    lang: '奇策在此，谁与争锋？',
                },
                {
                    url: 'generals/xunyou/qice2',
                    lang: '倾力为国，算无遗策。',
                },
            ],
        },
        ['xunyou.zhiyu']: {
            name: '智愚',
            desc: '当你受到伤害后，你可以摸一张牌，然后展示所有手牌，若颜色均相同，伤害来源弃置一张手牌。',
            desc2: '当你受到伤害后，你可以摸一张牌▶你展示所有手牌。若你以此法展示的这些牌颜色均相同，来源弃置一张手牌。',
            audios: [
                {
                    url: 'generals/xunyou/zhiyu1',
                    lang: '大勇若怯，大智如愚。',
                },
                {
                    url: 'generals/xunyou/zhiyu2',
                    lang: '愚者既出，智者何存？',
                },
            ],
        },
    },
});

sgs.GeneralSetting('madai', {
    title: '',
    id: '',
    designer: '凌天翼',
    cv: '',
    painter: '大佬荣',
    script: '归零',
    image_url: 'generals/madai/madai/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('handang', {
    title: '石城侯',
    id: 'WU028/YJ105',
    designer: 'ByArt',
    cv: '肿圆',
    painter: 'DH',
    script: '归零',
    death_audio: '今后，只能靠你了……',
    skills: {
        ['handang.gongqi']: {
            name: '弓骑',
            desc: '出牌阶段限一次，你可以弃置一张牌，令你本回合的攻击范围无限。若弃置的牌为装备牌，你可以弃置一名其他角色的一张牌。',
            desc2: '出牌阶段限一次，你可弃置一张牌▶你的攻击范围于此回合内无限。若你以此法弃置的牌为装备牌，你可弃置一名其他角色的一张牌。',
            audios: [
                {
                    url: 'generals/handang/gongqi1',
                    lang: '吃我一箭！',
                },
                {
                    url: 'generals/handang/gongqi2',
                    lang: '鼠辈，哪里走！',
                },
            ],
        },
        ['handang.jiefan']: {
            name: '解烦',
            desc: '限定技，出牌阶段，你可以选择一名角色，然后令攻击范围内含有该角色的所有角色各选择一项：1.弃置一张武器牌；2.令其摸一张牌。',
            desc2: '限定技，出牌阶段，你可选择一名角色▶攻击范围内含有该角色的所有角色各选择：①弃置一张武器牌；②摸1张牌。',
            audios: [
                {
                    url: 'generals/handang/jiefan1',
                    lang: '退后，这里交给我！',
                },
                {
                    url: 'generals/handang/jiefan2',
                    lang: '休想乘人之危！',
                },
            ],
        },
    },
});


sgs.GeneralSetting('bulianshi', {
    title: '无冕之后',
    id: 'WU026/YJ101',
    designer: '秋山辽君&傅轶钧',
    cv: '凌寒君',
    painter: '勺子妞',
    script: '归零',
    death_audio: '江之永矣，不可方思。',
    skills: {
        ['bulianshi.anxu']: {
            name: '安恤',
            desc: '出牌阶段限一次，你可以选择两名手牌数不同的其他角色，令其中手牌少的角色获得手牌多的角色一张手牌并展示之，若此牌不为黑桃，你摸一张牌。',
            desc2: '出牌阶段限一次，你可选择两名手牌数不同的其他角色并令其中手牌少的角色A正面朝上获得手牌多的角色的一张手牌▶此牌的维系区域为A的手牌区。若此牌在A的手牌区里不为黑桃，你摸一张牌。',
            audios: [
                {
                    url: 'generals/bulianshi/anxu1',
                    lang: '和鸾雝雝，万福攸同。',
                },
                {
                    url: 'generals/bulianshi/anxu2',
                    lang: '君子乐胥，万邦之屏。',
                },
            ],
        },
        ['bulianshi.zhuiyi']: {
            name: '追忆',
            desc: '当你死亡时，你可以令一名其他角色（杀死你的角色除外）摸三张牌并回复1点体力。',
            desc2: '当你死亡时，你可令一名不为杀死你的角色的其他角色摸三张牌▶其回复1点体力。',
            audios: [
                {
                    url: 'generals/bulianshi/zhuiyi1',
                    lang: '妾心所系，如月之恒。',
                },
                {
                    url: 'generals/bulianshi/zhuiyi2',
                    lang: '终其永怀，恋心殷殷。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('yj.huaxiong', {
    title: '',
    id: '',
    designer: 'KayaK',
    cv: '',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/huaxiong/jiang.huaxiong/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('manchong', {
    title: '政法兵谋',
    id: 'WEI033/YJ208',
    designer: 'Virgopaladin(罗森)',
    cv: '刘以嘉',
    painter: 'Aimer彩三（暴力色彩）',
    script: '归零',
    death_audio: '援军，为何迟迟未到……',
    skills: {
        ['manchong.junxing']: {
            name: '峻刑',
            desc: '出牌阶段限一次，你可以弃置任意张手牌并令一名其他角色选择一项：1.弃置与你弃置的牌类别均不同的一张手牌；2.翻面，然后摸等量的牌。',
            desc2: '出牌阶段限一次，你可弃置至少一张手牌并选择一名其他角色▶其选择：1.弃置与你弃置的牌类别均不同的一张手牌；2.翻面，摸等量的牌。',
            audios: [
                {
                    url: 'generals/manchong/junxing1',
                    lang: '你招，还是不招？',
                },
                {
                    url: 'generals/manchong/junxing2',
                    lang: '严刑峻法，以破奸宄之胆！',
                },
            ],
        },
        ['manchong.yuce']: {
            name: '御策',
            desc: '当你受到伤害后，你可以展示一张手牌，然后除非伤害来源弃置与你展示的牌类别不同的一张手牌，否则你回复1点体力。',
            desc2: '当你受到伤害后，你可展示一张手牌▶来源需弃置与此牌类别不同的一张手牌，否则你回复1点体力。',
            audios: [
                {
                    url: 'generals/manchong/yuce1',
                    lang: '以缓制急，不战屈兵。',
                },
                {
                    url: 'generals/manchong/yuce2',
                    lang: '御敌之策，成竹在胸。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('liufeng', {
    title: '骑虎之殇',
    id: 'SHU030/YJ207',
    designer: '香蒲神殇（神壕）',
    cv: '清水浊流',
    painter: 'Thinking',
    script: '归零',
    death_audio: '父亲，为什么……',
    skills: {
        ['liufeng.xiansi']: {
            name: '陷嗣',
            desc: '准备阶段，你可以将至多两名角色的各一张牌置于武将牌上，称为“逆”；\n当一名角色需要对你使用【杀】时，其可以移去两张“逆”，视为对你使用一张【杀】。',
            desc2: '①准备阶段开始时，你可获得1枚“陷”并选择至多两名有牌的角色▶你将这些角色的各一张牌置于武将牌上（均称为“逆”）。\n②当一名角色需要对你使用【杀】时❷，其可将两张“逆”置入弃牌堆▶其对包括你在内的角色使用无对应实体牌的普【杀】。',
            audios: [
                {
                    url: 'generals/liufeng/xiansi1',
                    lang: '袭人于不意，溃敌于无形。',
                },
                {
                    url: 'generals/liufeng/xiansi2',
                    lang: '破敌军阵，父亲定会刮目相看。',
                },
                {
                    url: 'generals/liufeng/xiansi3',
                    lang: '我有何罪！', //丢逆杀
                },
                {
                    url: 'generals/liufeng/xiansi4',
                    lang: '此乃孟达之计，非我所愿。', //丢逆杀
                },
            ],
        },
    },
});

sgs.GeneralSetting('guanping', {
    title: '忠臣孝子',
    id: 'SHU028/YJ208',
    designer: '昂翼天使',
    cv: '绯川陵彦',
    painter: '樱花闪乱',
    script: '归零',
    death_audio: '父亲快走！孩儿断后……',
    skills: {
        ['guanping.longyin']: {
            name: '龙吟',
            desc: '当一名角色于其出牌阶段内使用【杀】时，你可以弃置一张牌，令此【杀】不计入次数，然后若此【杀】为红色，你摸一张牌。',
            desc2: '当【杀】于一名角色的出牌阶段内被使用时，若使用者为该角色，你可弃置一张牌▶此【杀】不计入限制的次数。若此【杀】为红色，你摸一张牌。',
            audios: [
                {
                    url: 'generals/guanping/longyin1',
                    lang: '虎啸既响，龙吟当附！',
                },
                {
                    url: 'generals/guanping/longyin2',
                    lang: '破阵杀敌，愿献犬马之劳！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhangsong', {
    title: '怀璧待凤仪',
    id: 'SHU032/YJ309',
    designer: '冷王无双（铁血冥剑）',
    cv: '未知',
    painter: '尼乐小丑',
    script: '归零',
    death_audio: '皇叔不听吾谏言，悔时晚矣！',
    skills: {
        ['zhangsong.qiangzhi']: {
            name: '强识',
            desc: '出牌阶段开始时，你可以展示一名其他角色的一张手牌，然后本回合当你使用与展示的牌类别相同的牌时，你可以摸一张牌。',
            desc2: '出牌阶段开始时，你可展示一名其他角色的一张手牌▶（→）当与此牌类别相同的牌于此阶段内被使用时，若使用者为你，你可摸一张牌。',
            audios: [
                {
                    url: 'generals/zhangsong/qiangzhi1',
                    lang: '容我过目，即刻咏来。', //展示牌
                },
                {
                    url: 'generals/zhangsong/qiangzhi2',
                    lang: '文书强识，才可博于运筹。', //摸牌
                },
            ],
        },
        ['zhangsong.xiantu']: {
            name: '献图',
            desc: '其他角色的出牌阶段开始时，你可以摸两张牌，然后将两张牌交给其。\n此阶段结束时，若其于此阶段内未杀死过角色，你失去1点体力。',
            desc2: '其他角色的出牌阶段开始时，若其存活，你可摸两张牌▶你将两张牌交给该角色→此阶段结束时，若其于此阶段内未杀死过角色，你失去1点体力。',
            audios: [
                {
                    url: 'generals/zhangsong/xiantu1',
                    lang: '将军莫虑，且看此图。', //交给牌
                },
                {
                    url: 'generals/zhangsong/xiantu2',
                    lang: '吾以诚心相献，君何踌躇不前？', //失去体力
                },
            ],
        },
    },
});

sgs.GeneralSetting('jushou', {
    title: '监军谋国',
    id: 'SHU032/YJ309',
    designer: '精精神神（梦三）',
    cv: '马洋',
    painter: '酱油之神',
    script: '归零',
    death_audio: '智士凋亡，河北哀矣……',
    skills: {
        ['jushou.jianying']: {
            name: '渐营',
            desc: '当你于出牌阶段内使用牌时，若此牌与你于此阶段内使用的上一张牌点数或花色相同，你可以摸一张牌。',
            desc2: '当牌于你的出牌阶段内被使用时，若使用者为你且此牌与你于此阶段内使用的上一张牌点数或花色相同，你可摸一张牌。',
            audios: [
                {
                    url: 'generals/jushou/jianying1',
                    lang: '事需缓图，欲速不达也。',
                },
                {
                    url: 'generals/jushou/jianying2',
                    lang: '由缓至急，循循而进。	',
                },
            ],
        },
        ['jushou.shibei']: {
            name: '矢北',
            desc: '锁定技，当你受到伤害后，若：\n是你本回合第一次受到伤害，你回复1点体力；\n不是你本回合第一次受到伤害，你失去1点体力。',
            desc2: '锁定技，当你受到伤害后，若你于受到此伤害之前于当前回合内：未受到过伤害，你回复1点体力；受到过伤害，你失去1点体力。',
            audios: [
                {
                    url: 'generals/jushou/shibei1',
                    lang: '命系袁氏，一心向北。',
                },
                {
                    url: 'generals/jushou/shibei2',
                    lang: '矢志于北，尽忠于国！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('caorui', {
    title: '天姿的明君',
    id: 'WEI037/YJ401',
    designer: 'Ptolemy_M7',
    cv: '花少关',
    painter: 'Thinking',
    script: '归零',
    death_audio: '悔不该，耽于逸乐止于今日……',
    skills: {
        ['caorui.huituo']: {
            name: '恢拓',
            desc: '当你受到伤害后，你可以令一名角色进行判定，若结果为：\n红色，其回复1点体力；\n黑色，其摸X张牌（X为伤害值）。',
            desc2: '当你受到伤害后，你可令一名角色判定▶若结果为：红色，其回复1点体力；黑色，其摸X张牌（X为伤害值）。',
            audios: [
                {
                    url: 'generals/caorui/huituo1',
                    lang: '富我大魏，扬我国威！',
                },
                {
                    url: 'generals/caorui/huituo2',
                    lang: '大展宏图，就在今日！	',
                },
            ],
        },
        ['caorui.mingjian']: {
            name: '明鉴',
            desc: '出牌阶段限一次，你可以将所有手牌交给一名其他角色，然后其下回合的手牌上限+1、使用【杀】的次数上限+1。',
            desc2: '出牌阶段限一次，你可将所有手牌交给一名角色▶其获得1枚“鉴”。有“鉴”的角色于其回合内{手牌上限+X且使用【杀】的次数上限+X（X为其“鉴”数）}→一名角色的回合结束前❺，若其有“鉴”，其弃其所有“鉴”。',
            audios: [
                {
                    url: 'generals/caorui/mingjian1',
                    lang: '孰忠孰奸，朕尚能明辨！',
                },
                {
                    url: 'generals/caorui/mingjian2',
                    lang: '你我推心置腹，岂能相负？',
                },
            ],
        },
        ['~caorui.xingshuai']: {
            name: '兴衰',
            desc: '主公技，限定技，当你进入濒死状态时，你可以令其他魏势力角色依次选择是否令你回复1点体力。\n选择是的角色在此次濒死结算结束后受到1点无来源的伤害。',
            desc2: '主公技，限定技，当你进入濒死状态时，你可获得1枚“兴”▶所有其他魏势力角色各选择是否令你回复1点体力→当此濒死结算结束后，你令所有选择“是”的角色各受到1点无来源的普通伤害。',
            audios: [
                {
                    url: 'generals/caorui/xingshuai1',
                    lang: '聚群臣而嘉勋，隆天子之气运！',
                },
                {
                    url: 'generals/caorui/xingshuai2',
                    lang: '百年兴衰皆由人，不由天！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('sundeng', {
    title: '才高德茂',
    id: 'WU039',
    designer: '过客',
    cv: '未知',
    painter: 'DH',
    script: '归零',
    death_audio: '愿陛下留意英才，臣虽死犹生。',
    skills: {
        ['sundeng.kuangbi']: {
            name: '匡弼',
            desc: '出牌阶段限一次，你可以令一名有牌的其他角色将其至多三张牌置于你的武将牌上。若如此做，你的下回合开始时，你获得武将牌上的所有牌，然后其摸等量的牌。',
            desc2: '出牌阶段限一次，你可令一名有牌的其他角色选择其至多三张牌▶你将其以此法选择的所有手牌扣置于武将牌上（均称为“弼”且对你不可见）→你的下回合准备阶段开始时，你获得所有“弼”。其摸X张牌（X为你以此法获得的“弼”数）。',
            audios: [
                {
                    url: 'generals/sundeng/kuangbi1',
                    lang: '匡仁助己，辅政弼贤。',
                },
                {
                    url: 'generals/sundeng/kuangbi2',
                    lang: '兴隆大化，佐理时务。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('qinmi', {
    title: '彻天之舌',
    id: 'SHU065/YC104',
    designer: '凌天翼',
    cv: 'REAL-Jason（曹真）',
    painter: 'Thinking',
    script: '归零',
    death_audio: '我竟然，也百口莫辩了……',
    skills: {
        ['qinmi.jianzheng']: {
            name: '谏征',
            desc: '当其他角色使用【杀】指定除你外的角色为目标时，若你在其攻击范围内，你可以将一张手牌置于牌堆顶，取消所有目标，然后若此【杀】不为黑色，你成为目标。',
            desc2: '当【杀】指定第一个目标时，若你在使用者的攻击范围内且你不是此【杀】的目标对应的角色，你可将一张手牌（正面朝上移动）置于牌堆顶▶若此【杀】：为黑色，取消所有目标；不为黑色，{你成为此【杀】的目标（无距离关系的限制）▷你取消其他所有目标}。',
            audios: [
                {
                    url: 'generals/qinmi/jianzheng1',
                    lang: '且慢，此仗打不得！',
                },
                {
                    url: 'generals/qinmi/jianzheng2',
                    lang: '天时不当，必难取胜！	',
                },
            ],
        },
        ['qinmi.zhuandui']: {
            name: '专对',
            desc: '当你使用【杀】指定目标后，你可以与其拼点：\n若你赢，其不能响应此【杀】。\n当你成为【杀】的目标后，你可以与其拼点：若你赢，此【杀】对你无效。',
            desc2: '①当【杀】指定目标后，若使用者为你，你可与此目标对应的角色拼点▶若你赢，此【杀】于对此目标进行的使用结算中不是其使用【闪】的合法目标。\n②当你成为【杀】的目标后，你可与使用者拼点▶若你赢，此牌对此目标无效。',
            audios: [
                {
                    url: 'generals/qinmi/zhuandui1',
                    lang: '黄口小儿，也敢来班门弄斧？',
                },
                {
                    url: 'generals/qinmi/zhuandui2',
                    lang: '你已无话可说了吧！',
                },
            ],
        },
        ['qinmi.tianbian']: {
            name: '天辩',
            desc: '当你拼点时，你可以改为用牌堆顶的一张牌进行拼点。\n当你拼点的牌亮出后，若此牌花色为红桃，则点数视为K。',
            desc2: '①你选择拼点牌的范围为你手牌区里或牌堆顶的一张牌。\n②当你拼点的牌亮出后，若为红桃，你令此牌的点数于此次拼点结算结束之前视为K。',
            audios: [
                {
                    url: 'generals/qinmi/tianbian1',
                    lang: '当今天子为刘，天亦姓刘！',
                },
                {
                    url: 'generals/qinmi/tianbian2',
                    lang: '阁下知其然，而未知其所以然。',
                },
            ],
        },
    },
});



sgs.GeneralSetting('re.zhuhuan', {
    title: '中州拒天人',
    id: 'WU034/YJ311',
    designer: '淬毒',
    prefix: '新',
    cv: '王嘉鑫',
    painter: 'XXX-王翰',
    script: '归零',
    death_audio: '我不要…死在病榻之上…',
    skills: {
        ['re.zhuhuan.fenli']: {
            name: '奋励',
            desc: '若你的手牌数为全场最多，你可以跳过摸牌阶段；\n若你的体力值为全场最多，你可以跳过出牌阶段；\n若你的装备区里有牌且数量为全场最多，你可以跳过弃牌阶段。',
            desc2: '①摸牌阶段开始前，若你是手牌数最大的角色，你可跳过此阶段。\n②出牌阶段开始前，若你是体力值最大的角色，你可跳过此阶段。\n③弃牌阶段开始前，若你的装备区里有牌且你是装备区里的牌数最大的角色，你可跳过此阶段。',
            audios: [
                {
                    url: 'generals/zhuhuan/fenli1',
                    lang: '以逸待劳，坐收渔利。',
                },
                {
                    url: 'generals/zhuhuan/fenli2',
                    lang: '以主制客，占尽优势。	',
                },
            ],
        },
        ['re.zhuhuan.pingkou']: {
            name: '平寇',
            desc: '回合结束时，你可以对至多X名其他角色各造成1点伤害（X为你本回合跳过的阶段数）。',
            desc2: '回合结束前❶，你可获得1枚“平”并选择至多X名其他角色（X为你于此回合内跳过过的阶段数）▶你对这些角色各造成1点普通伤害。',
            audios: [
                {
                    url: 'generals/zhuhuan/pingkou1',
                    lang: '对敌人仁慈，就是对自己残忍。',
                },
                {
                    url: 'generals/zhuhuan/pingkou2',
                    lang: '反守为攻，直捣黄龙！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wangji', {
    title: '经行合一',
    id: 'WEI053/SP041',
    designer: '韩旭',
    cv: '马洋',
    painter: '雪君S',
    script: '归零',
    death_audio: '天下之势，必归大魏。可恨，未能得见哪……',
    skills: {
        ['wangji.qizhi']: {
            name: '奇制',
            desc: '当你于回合内使用基本牌或锦囊牌指定目标后，你可以弃置不是此牌目标的一名角色一张牌，然后该角色摸一张牌。',
            desc2: '当基本牌或锦囊牌于你的回合内指定第一个目标后，若使用者为你，你可获得1枚“诡”并选择除此牌的目标对应的角色外的一名有牌的角色▶你弃置其一张牌▷其摸一张牌。',
            audios: [
                {
                    url: 'generals/wangji/qizhi1',
                    lang: '声东击西，敌寇一网成擒。',
                },
                {
                    url: 'generals/wangji/qizhi2',
                    lang: '吾意不在此地，已遣别部出发。',
                },
            ],
        },
        ['wangji.jinqu']: {
            name: '进趋',
            desc: '结束阶段，你可以摸两张牌，然后将手牌弃置至X张（X为你于此回合内发动过“奇制”的次数）。',
            desc2: '结束阶段开始时，你可摸两张牌▶你将手牌弃置至X张（X为你于此回合内发动过〖奇制〗的次数）。',
            audios: [
                {
                    url: 'generals/wangji/jinqu1',
                    lang: '建上昶水城，以逼夏口。',
                },
                {
                    url: 'generals/wangji/jinqu2',
                    lang: '通川聚粮，伐吴之业，当步步为营。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wangping', {
    title: '兵谋以致用',
    id: 'SHU023',
    designer: '韩旭',
    cv: '马洋',
    painter: 'YanBai',
    image_url: 'generals/wangping/wangping/image',
    death_url: 'generals/wangping/wangping/death',
    script: '归零',
    death_audio: '无当飞军，也有困于山林之时。',
    skills: {
        ['wangping.feijun']: {
            name: '飞军',
            desc: '出牌阶段限一次，你可以弃置一张牌，然后选择一项：\n1.令一名手牌数大于你的角色交给你一张牌；\n2.令一名装备区里牌数大于你的角色弃置装备区里的一张牌。',
            desc2: '出牌阶段限一次，你可弃置一张牌▶你选择：1.选择手牌数大于你的一名角色，令其将一张牌交给你；2.选择装备区里的牌数大于你的一名角色，令其弃置其装备区里的一张牌。',
            audios: [
                {
                    url: 'generals/wangping/wangping/feijun1',
                    lang: '无当飞军，伐叛乱，镇蛮夷！',
                },
                {
                    url: 'generals/wangping/wangping/feijun2',
                    lang: '山地崎岖，也挡不住飞军破势！',
                },
            ],
        },
        ['wangping.binglue']: {
            name: '兵略',
            desc: '锁定技，当你发动“飞军”时，若目标与你之前指定的目标均不相同，你摸两张牌。',
            desc2: '当一名角色因执行你发动的〖飞军〗的效果而失去牌后❷，若你因执行发动此次〖飞军〗的效果而选择的角色之前未因你执行〖飞军〗的效果而被选择过，你摸两张牌。',
            audios: [
                {
                    url: 'generals/wangping/wangping/binglue1',
                    lang: '奇略兵速，敌未能料之。',
                },
                {
                    url: 'generals/wangping/wangping/binglue2',
                    lang: '兵略者，明战胜攻取之数，形机之势，诈谲之变。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('haozhao', {
    title: '扣弦的豪将',
    id: 'WEI067',
    designer: '韩旭',
    cv: '王教授就是王宇航',
    painter: '秋呆呆',
    script: '归零',
    death_audio: '镇守陈仓，也有一失……',
    skills: {
        ['haozhao.zhengu']: {
            name: '镇骨',
            desc: '结束阶段，你可以选择一名其他角色，你的回合结束时和该角色的下个回合结束时，其将手牌摸至或弃置至与你手牌数相同（至多摸至五张）。',
            desc2: '结束阶段开始时，你可获得1枚“骨”并选择一名其他角色▶若其手牌数：小于min{X,5}，其将手牌补至min{X,5}张；大于X，其将手牌弃置至X张→其下回合结束前❶，若其手牌数：小于min{X,5}，其将手牌补至min{X,5}张；大于X，其将手牌弃置至X张（X为你的手牌数）。',
            audios: [
                {
                    url: 'generals/haozhao/zhengu1',
                    lang: '镇守城池，必以骨相拼！',
                },
                {
                    url: 'generals/haozhao/zhengu2',
                    lang: '孔明计虽百算，却难敌吾镇骨千具！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhugezhan', {
    title: '临难死义',
    id: 'SHU068',
    designer: 'Loun老萌',
    cv: '爱恰饭的漠桀',
    painter: 'zoo',
    script: '归零',
    death_audio: '临难而死义，无愧先父。',
    skills: {
        ['zhugezhan.zuilun']: {
            name: '罪论',
            desc: '结束阶段，你可以观看牌堆顶三张牌，你每满足以下一项便获得其中的一张，然后将其余牌以任意顺序置于牌堆顶：\n1.本回合造成过伤害；\n2.本回合未弃置过牌；\n3.手牌数为全场最少。\n若均不满足，你与一名其他角色各失去1点体力。',
            desc2: '结束阶段开始时，你可将牌堆顶的三张牌扣置入处理区（对你可见）▶若你于此回合内未造成过伤害，你获得1枚“罪”。若你于此回合内弃置过你的牌，你获得1枚“罪”。若你不是手牌数最小的角色，你获得1枚“罪”。若你：有“罪”，{你将这些牌中的X张置于牌堆顶（X为你的“罪”数），获得剩余的牌，弃所有“罪”。若你以此法弃的“罪”数为3，你选择一名其他角色并失去1点体力。其失去1点体力}；没有“罪”，你获得这些牌。',
            audios: [
                {
                    url: 'generals/zhugezhan/zuilun1',
                    lang: '吾有三罪，未能除黄皓、制伯约、守国土。',
                },
                {
                    url: 'generals/zhugezhan/zuilun2',
                    lang: '数罪当论，吾愧对先帝恩惠。',
                },
            ],
        },
        ['zhugezhan.fuyin']: {
            name: '父荫',
            desc: '锁定技，当你每回合第一次成为【杀】或【决斗】的目标后，若你的手牌数不大于使用者，此牌对你无效。',
            desc2: '锁定技，当你于当前回合内第一次成为{【杀】或【决斗】}的目标后，若你的手牌数不大于使用者的手牌数，你令此牌对你无效。',
            audios: [
                {
                    url: 'generals/zhugezhan/fuyin1',
                    lang: '得父荫庇，平步青云。',
                },
                {
                    url: 'generals/zhugezhan/fuyin2',
                    lang: '吾自幼心怀父诫，方不愧父亲荫庇。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('god.guanyu', {
    title: '',
    id: '',
    designer: 'KayaK',
    cv: '',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/guanyu/god.guanyu/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('god.lvmeng', {
    title: '',
    id: '',
    designer: 'KayaK',
    cv: '',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/lvmeng/god.lvmeng/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('god.zhouyu', {
    title: '',
    id: '',
    designer: 'KayaK',
    cv: '',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhouyu/god.zhouyu/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('god.zhugeliang', {
    title: '',
    id: '',
    designer: 'KayaK',
    cv: '',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhugeliang/god.zhugeliang/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('god.lvbu', {
    title: '',
    id: '',
    designer: 'KayaK',
    cv: '',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/lvbu/god.lvbu/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('god.caocao', {
    title: '',
    id: '',
    designer: 'KayaK',
    cv: '',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/caocao/god.caocao/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('god.simayi', {
    title: '',
    id: '',
    designer: 'KayaK',
    cv: '',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/simayi/god.simayi/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('god.zhaoyun', {
    title: '',
    id: '',
    designer: 'KayaK',
    cv: '',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhaoyun/god.zhaoyun/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('god.god_diaochan', {
    title: '欲界非天',
    prefix: '神',
    id: 'LE013',
    designer: 'KayaK',
    cv: '桃妮儿',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/diaochan/god.diaochan/image',
    death_url: 'generals/diaochan/god.diaochan/death',
    death_audio: '也许，你们日后的所闻所望，都是我某天的所叹所想……',
    skills: {
        ['god.god_diaochan.meihun']: {
            name: '魅魂',
            desc: '结束阶段或当你成为【杀】的目标后，你可以令一名其他角色交给你一张你声明的花色的牌，若其没有，则你观看其手牌，然后弃置其中一张牌。',
            desc2: '结束阶段开始时或你成为【杀】的目标后，你可选择一名有牌的其他角色并选择一种花色▶若其：有此花色的牌，其交给你一张此花色的牌；没有此花色的牌，你观看其手牌并弃置其中的一张。',
            audios: [
                {
                    url: 'generals/diaochan/god.diaochan/meihun1',
                    lang: '将军还记得那晚的话么？弄疼人家，要赔不是哦~', //成为杀目标
                },
                {
                    url: 'generals/diaochan/god.diaochan/meihun2',
                    lang: '让我看看，将军这次会为我心软，还是耳根子软~', //成为杀目标
                },
                {
                    url: 'generals/diaochan/god.diaochan/meihun3',
                    lang: '眼前皆是身外物，将军所在，即吾心归处。', //结束阶段
                },
                {
                    url: 'generals/diaochan/god.diaochan/meihun4',
                    lang: '既然你说我是魔鬼中的天使，那我就再任性一次。', //结束阶段
                },
            ],
        },
        ['god.god_diaochan.huoxin']: {
            name: '惑心',
            desc: '出牌阶段限一次，你可以展示两张花色相同的手牌并分别交给两名其他角色，然后令这两名角色拼点，没赢的角色获得1个“魅惑”标记。拥有2个或更多“魅惑”的角色回合即将开始时，该角色移去其所有“魅惑”，此回合改为由你操控。',
            desc2: '①出牌阶段限一次，你可选择一名其他角色A和一名是A拼点的合法目标的其他角色并展示两张花色相同的手牌▶你将其中的一张交给A，将另一张交给B。A与B拼点。拼点未赢的角色获得1枚“魅惑”。\n②一名其他角色的回合开始后❼，若其“魅惑”数大于1，其弃所有“魅惑”▶操控其的玩家于此回合内或游戏结束的条件被满足前改为操控你的玩家。',
            audios: [
                {
                    url: 'generals/diaochan/god.diaochan/huoxin1',
                    lang: '今天下大乱，就不能摒弃儿女私情，挺身而出吗？！',
                },
                {
                    url: 'generals/diaochan/god.diaochan/huoxin2',
                    lang: '谁怜九州难救天下人，我有一心只付将军身。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('god.liubei', {
    title: '誓守桃园义',
    id: 'LE009',
    designer: '逍遥鱼叔',
    cv: '杨祖淏',
    painter: 'zoo',
    script: '归零',
    image_url: 'generals/liubei/god.liubei/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('god.luxun', {
    title: '红莲业火',
    id: 'LE010',
    designer: '逍遥鱼叔',
    cv: 'LXH（凌晨）',
    painter: 'Thinking',
    script: '归零',
    image_url: 'generals/luxun/god.luxun/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('god.zhangliao', {
    title: '雁门之刑天',
    id: 'LE011',
    designer: '荼蘼',
    cv: '金垚',
    painter: 'Town',
    script: '归零',
    image_url: 'generals/zhangliao/god.zhangliao/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('god.ganning', {
    title: '江表之力牧',
    id: 'LE012',
    designer: '韩旭',
    cv: '拜跃',
    painter: 'depp',
    script: '归零',
    image_url: 'generals/ganning/god.ganning/image',
    death_audio: '',
    skills: {
        ['']: {
            name: '',
            desc: '',
            desc2: '',
            audios: [],
        },
    },
});

export {};

sgs.GeneralSetting('1v1.caocao', {
    title: '魏武帝',
    id: 'WEI001',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '霸业未成，未成啊……',
    skills: {
        ['1v1.caocao.jianxiong']: {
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
    },
});
sgs.GeneralSetting('1v1.simayi', {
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
        ['1v1.simayi.fankui']: {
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
        ['1v1.simayi.guicai']: {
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

sgs.GeneralSetting('1v1.xiahoudun', {
    title: '独眼的罗刹',
    id: 'WEI003',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '两…两边都看不见了……',
    skills: {
        ['1v1.xiahoudun.ganglie']: {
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

sgs.GeneralSetting('1v1.zhangliao', {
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
        ['1v1.zhangliao.tuxi']: {
            name: '突袭',
            desc: '摸牌阶段，若你的手牌数小于对手的手牌数，你可以少摸一张牌，然后获得对手的一张手牌。',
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

sgs.GeneralSetting('1v1.xuchu', {
    title: '虎痴',
    id: 'WEI005',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '冷，好冷啊…………',
    skills: {
        ['1v1.xuchu.luoyi']: {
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
        ['1v1.xuchu.xiechan']: {
            name: '挟缠',
            desc: '限定技，出牌阶段，你可与对手拼点。若你赢，你视为对其使用一张【决斗】，若你没赢，其视为对你使用一张【决斗】。',
            desc2: '限定技，出牌阶段，你可与对手拼点▶若你：赢，你对其使用无对应实体牌的【决斗】；没赢，其对你使用无对应实体牌的【决斗】。',
            audios: [
                {
                    url: 'generals/xuchu/xiechan1',
                    lang: '休走！你我今日定要分个胜负！',
                },
                {
                    url: 'generals/xuchu/xiechan2',
                    lang: '不是你死，便是我亡！',
                },
            ],
        },        
    },
});

sgs.GeneralSetting('1v1.guojia', {
    title: '早终的先知',
    id: 'WEI006',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/guojia/guojia/image',
    death_audio: '咳，咳……',
    skills: {
        ['1v1.guojia.tiandu']: {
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
        ['1v1.guojia.yiji']: {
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

sgs.GeneralSetting('1v1.zhenji', {
    title: '薄幸的美人',
    id: 'WEI007',
    designer: 'KayaK',
    cv: '林簌',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhenji/zhenji/image',
    death_audio: '悼良会之永绝兮，哀一逝而异乡。',
    skills: {
        ['1v1.zhenji.luoshen']: {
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
        ['1v1.zhenji.qingguo']: {
            name: '倾国',
            desc: '你可以将一张装备区里的牌当【闪】使用或打出。',
            desc2: '当你需要使用/打出【闪】时❸，你可使用/打出对应的实体牌为你的装备区里的一张牌的【闪】。',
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

sgs.GeneralSetting('1v1.xiahouyuan', {
    title: '疾行的猎豹',
    id: 'WEI008',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '竟然比我还…快……',
    skills: {
        ['1v1.xiahouyuan.shensu']: {
            name: '神速',
            desc: '你可以做出如下选择：\n1.跳过判定阶段和摸牌阶段。\n2.跳过出牌阶段并弃置一张装备牌。\n你每选择一项，便视为你使用一张【杀】。',
            desc2: '①判定阶段开始前，若对手是你使用无对应的实体牌的普【杀】的合法目标，你可跳过此阶段和摸牌阶段▶你使用无对应的实体牌的普【杀】。②出牌阶段开始前，若你未跳过过此阶段且对手是你使用无对应的实体牌的普【杀】的合法目标，你可弃置一张装备牌▶你使用无对应的实体牌的普【杀】，跳过此阶段。',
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
        ['1v1.xiahouyuan.suzi']: {
            name: '肃姿',
            desc: '当对手死亡时，你可以获得其所有牌。',
            desc2: '当对手死亡时，你可获得其所有牌。',
            audios: [
                {
                    url: 'generals/xiahouyuan/suzi1',
                    lang: '此战大捷，诸将皆有封赏！',
                },
                {
                    url: 'generals/xiahouyuan/suzi2',
                    lang: '斩获颇丰，理应三军共庆之！',
                },
            ],
        },

    },
});

sgs.GeneralSetting('1v1.caoren', {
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
        ['1v1.caoren.jushou']: {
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

sgs.GeneralSetting('1v1.dianwei', {
    title: '古之恶来',
    id: 'WEI012',
    designer: 'KayaK',
    cv: '彭尧',
    painter: '小冷',
    script: '归零',
    death_audio: '主公！快走……',
    skills: {
        ['1v1.dianwei.qiangxi']: {
            name: '强袭',
            desc: '出牌阶段限一次，你可以失去1点体力或弃置一张武器牌，然后对对手造成1点伤害。',
            desc2: '出牌阶段限一次，你可选择：{1.失去1点体力；2.弃置一张武器牌}▶你对对手造成1点普通伤害。',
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

sgs.GeneralSetting('1v1.xuhuang', {
    title: '周亚夫之风',
    id: 'WEI010',
    designer: 'KayaK',
    cv: '彭博',
    painter: 'Tuu.',
    script: '归零',
    death_audio: '一顿不吃饿得慌……',
    skills: {
        ['1v1.xuhuang.duanliang']: {
            name: '断粮',
            desc: '出牌阶段，若你使用牌指定过对手为目标后，你可以将一张黑色基本牌或黑色装备牌当【兵粮寸断】使用。',
            desc2: '当你需要使用【兵粮寸断】时❸，若你于此回合内对对手使用过牌，你可使用对应的实体牌为你的一张不为锦囊牌的黑色牌的【兵粮寸断】。',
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

sgs.GeneralSetting('1v1.niujin', {
    title: '独进的兵胆',
    id: 'WEI025',
    designer: '韩旭',
    cv: '王教授就是王宇航',
    painter: '青骑士',
    script: '归零',
    death_audio: '这包围圈太厚，老牛，尽力了……',
    skills: {
        ['1v1.niujin.cuorui']: {
            name: '挫锐',
            desc: '锁定技，你的起始手牌数改为X+2（X为你备选区里武将牌的数量）；\n你跳过登场后的第一个判定阶段。',
            desc2: '①锁定技，当你登场时，你摸(X-2)张牌（X为你的备用武将牌数）\n②锁定技，限定技，判定阶段开始前，若你未跳过此阶段，你跳过此阶段。',
            audios: [
                {
                    url: 'generals/niujin/cuorui1',
                    lang: '区区乌合之众，如何困得住我？！',
                },
                {
                    url: 'generals/niujin/cuorui2',
                    lang: '今日就让你见识见识老牛的厉害！',
                },
            ],
        },
        ['1v1.niujin.liewei']: {
            name: '裂围',
            desc: '当你杀死对手时，你可以摸三张牌。',
            desc2: '当对手因被你杀死而死亡后，你可摸三张牌。',
            audios: [
                {
                    url: 'generals/niujin/liewei1',
                    lang: '敌阵已乱，速速突围！',
                },
                {
                    url: 'generals/niujin/liewei2',
                    lang: '杀你，如同捻死一只蚂蚁！',
                },
            ],
        },

    },
});

sgs.GeneralSetting('1v1.liubei', {
    title: '乱世的枭雄',
    id: 'SHU001',
    designer: 'KayaK',
    cv: '彭博',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/liubei/liubei/image',
    death_url: 'generals/liubei/1v1.liubei/death',
    death_audio: '民心所向，为何还会输给你……',
    skills: {
        ['1v1.liubei.renwang']: {
            name: '仁望',
            desc: '当对手于其出牌阶段内对你使用【杀】或普通锦囊牌时，若你不是此阶段第一次成为上述牌的目标，你可以弃置其一张牌。',
            desc2: '当【杀】或普通锦囊牌于对手的出牌阶段内被使用时，若使用者为对手，且目标对应的角色中有你且此牌不是其于此阶段内使用的第一张{目标中有你且为{【杀】或普通锦囊牌} }的牌，你可弃置其一张牌。',
            audios: [
                {
                    url: 'generals/liubei/liubei/renwang1',
                    lang: '仁德之世，岂能毁于你手？',
                },
                {
                    url: 'generals/liubei/liubei/renwang2',
                    lang: '民心，就是最好的武器！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('1v1.guanyu', {
    title: '美髯公',
    id: 'SHU002',
    designer: 'KayaK',
    cv: '彭尧&彭博',
    painter: 'KayaK',
    script: '归零',
    death_audio: '什么？此地名叫麦城？',
    skills: {
        ['1v1.guanyu.wusheng']: {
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
        ['1v1.guanyu.huwei']: {
            name: '虎威',
            desc: '当你登场时，你可以视为对对手使用一张【水淹七军】。',
            desc2: '当你登场时，你可使用无对应的实体牌的【水淹七军】。',
            audios: [
                {
                    url: 'generals/guanyu/huwei1',
                    lang: '来人，引水对敌！',
                },
                {
                    url: 'generals/guanyu/huwei2',
                    lang: '传令，发动水计！',
                },
            ],
        },        
    },
});

sgs.GeneralSetting('1v1.zhangfei', {
    title: '万夫不当',
    id: 'SHU003',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '实在是杀不动了……',
    skills: {
        ['1v1.zhangfei.paoxiao']: {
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

sgs.GeneralSetting('1v1.zhugeliang', {
    title: '迟暮的丞相',
    id: 'SHU004',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhugeliang/zhugeliang/image',
    death_audio: '将星陨落，天命难违……',
    skills: {
        ['1v1.zhugeliang.guanxing']: {
            name: '观星',
            desc: '准备阶段，你可以观看牌堆顶的两张牌，然后将这些牌以任意顺序置于牌堆顶或牌堆底。',
            desc2: '准备阶段开始时，你可将牌堆顶的两张牌扣置入处理区（对你可见）▶你将其中任意数量的牌置于牌堆顶，将其余的牌置于牌堆底。',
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
        ['1v1.zhugeliang.kongcheng']: {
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

sgs.GeneralSetting('1v1.zhaoyun', {
    title: '少年将军',
    id: 'SHU005',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '这，就是失败的滋味吗？',
    skills: {
        ['1v1.zhaoyun.longdan']: {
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

sgs.GeneralSetting('1v1.machao', {
    title: '一骑当千',
    id: 'SHU006',
    designer: 'KayaK',
    cv: '彭博',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/machao/machao/image',
    death_url: 'generals/machao/machao/death',
    death_audio: '（马蹄声）',
    skills: {
        ['1v1.machao.xiaoxi']: {
            name: '骁袭',
            desc: '当你登场时，你可以视为对对手使用一张【杀】。',
            desc2: '当【杀】指定目标后，若使用者为你，你可判定▶若结果为红色，此【杀】不是对手使用【闪】的合法目标。',
            audios: [
                {
                    url: 'generals/machao/machao/xiaoxi1',
                    lang: '快马突袭！',
                },
                {
                    url: 'generals/machao/machao/xiaoxi2',
                    lang: '突入敌阵！',
                },
            ],
        },
        ['1v1.machao.tieqi']: {
            name: '铁骑',
            desc: '当你使用【杀】指定对手为目标后，你可以进行判定，若结果为红色，其不能使用【闪】响应此【杀】。',
            desc2: '当【杀】指定目标后，若使用者为你，你可判定▶若结果为红色，此【杀】不是对手使用【闪】的合法目标。',
            audios: [
                {
                    url: 'generals/machao/machao/tieqi3',
                    lang: '金戈铁马，势不可挡！',
                },
                {
                    url: 'generals/machao/machao/tieqi4',
                    lang: '这一击，叫你避无可避！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('1v1.huangyueying', {
    title: '归隐的杰女',
    id: 'SHU007',
    designer: 'KayaK&韩旭',
    cv: '林簌',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/huangyueying/huangyueying/image',
    death_audio: '亮……',
    skills: {
        ['1v1.huangyueying.jizhi']: {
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
        ['1v1.huangyueying.cangji']: {
            name: '藏机',
            desc: '当你死亡时，你可以将你装备区里的所有牌移出游戏，若如此做，当你的下一名角色登场时，你将这些牌置于你的装备区里。',
            desc2: '当你死亡时，你可将装备区里的所有牌置入府库（均称为“机”）▶（→）当你的操控者操控的下一名角色登场时，其将所有“机”置入其的装备区。',
            audios: [
                {
                    url: 'generals/huangyueying/cangji1',
                    lang: '机关之巧，足可为后世所用。',
                },
                {
                    url: 'generals/huangyueying/cangji2',
                    lang: '暗藏机括，使敌措手不及。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('1v1.weiyan', {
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
        ['1v1.weiyan.kuanggu']: {
            name: '狂骨',
            desc: '当你造成伤害后，若你已受伤，你可以进行判定，若结果为黑色，你回复1点体力。',
            desc2: '当你造成伤害后，若你已受伤，你可判定▶若结果为黑色，你回复1点体力。',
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

sgs.GeneralSetting('1v1.huangzhong', {
    title: '老当益壮',
    id: 'SHU008',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '不得不服老了……',
    skills: {
        ['1v1.huangzhong.liegong']: {
            name: '烈弓',
            desc: '当你于出牌阶段内使用【杀】指定对手为目标后，若其手牌数不小于你的体力值，你可以令其不能使用【闪】响应此【杀】。',
            desc2: '当【杀】于出牌阶段内指定目标后，若使用者为你且对手的手牌数不小于你的体力值，你可令此【杀】不是其使用【闪】的合法目标。',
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

sgs.GeneralSetting('1v1.menghuo', {
    title: '南蛮王',
    id: 'SHU014',
    designer: 'KayaK',
    cv: '彭博',
    painter: '废柴男',
    script: '归零',
    death_audio: '七纵之恩，来世再报了。',
    skills: {
        ['1v1.menghuo.manyi']: {
            name: '蛮裔',
            desc: '当你登场时，你可以视为使用一张【南蛮入侵】；【南蛮入侵】对你无效。',
            desc2: '①当你登场时，你可使用无对应的实体牌的【南蛮入侵】。②当【南蛮入侵】对目标的使用结算开始时，若此目标对应的角色为你，你令此【南蛮入侵】对此目标无效。',
            audios: [
                {
                    url: 'generals/menghuo/manyi1',
                    lang: '巨象阵迎敌！',
                },
                {
                    url: 'generals/menghuo/manyi2',
                    lang: '子弟兵们，跟我上！',
                },
            ],
        },
        ['1v1.menghuo.zaiqi']: {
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

sgs.GeneralSetting('1v1.zhurong', {
    title: '野性的女王',
    id: 'SHU015',
    designer: 'KayaK',
    cv: '未知',
    painter: '废柴男',
    script: '归零',
    death_audio: '大王，我……先走一步了……',
    skills: {
        ['1v1.zhurong.manyi']: {
            name: '蛮裔',
            desc: '当你登场时，你可以视为使用一张【南蛮入侵】；【南蛮入侵】对你无效。',
            desc2: '①当你登场时，你可使用无对应的实体牌的【南蛮入侵】。②当【南蛮入侵】对目标的使用结算开始时，若此目标对应的角色为你，你令此【南蛮入侵】对此目标无效。',
            audios: [
                {
                    url: 'generals/zhurong/manyi1',
                    lang: '南中沃土，岂能尔等放肆。',
                },
                {
                    url: 'generals/zhurong/manyi2',
                    lang: '南中的安宁，有本夫人亲自守护。',
                },
            ],
        },
        ['1v1.zhurong.lieren']: {
            name: '烈刃',
            desc: '当你使用【杀】对对手造成伤害后，你可以与其拼点，若你赢，你获得其一张牌。',
            desc2: '当你因执行你【杀】的效果而对对手造成伤害后，你可与其拼点▶若你赢，你获得其一张牌。',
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

sgs.GeneralSetting('1v1.jiangwei', {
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
        ['1v1.jiangwei.tiaoxin']: {
            name: '挑衅',
            desc: '出牌阶段限一次，你可以令对手选择一项：\n1.对你使用一张【杀】；\n2.你弃置其一张牌。',
            desc2: '出牌阶段限一次，你可获得1枚“挑”并选择对手▶其需对你使用【杀】，否则你弃置其一张牌。',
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
    },
});

sgs.GeneralSetting('1v1.xiangchong', {
    title: '镇军之岳',
    id: 'SHU025',
    designer: '韩旭',
    cv: '未知',
    painter: 'JUJU',
    script: '归零',
    death_audio: '宠愧负丞相表书之恩……',
    skills: {
        ['1v1.xiangchong.changjun']: {
            name: '畅军',
            desc: '出牌阶段开始时，你可以将至多X张手牌置于武将牌上（X为你的登场角色序数），称为“军”。若如此做，直到你的下回合开始，你可以将一张与“军”花色相同的牌当【杀】或【闪】使用或打出。准备阶段开始时，你获得所有“军”。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xiangchong/guying1',
                    lang: '孤石逆潮，暂挽大浪将倾。',
                },
                {
                    url: 'generals/xiangchong/guying2',
                    lang: '深垒为营，何惧江东宵小。',
                },
            ],
        },
        ['1v1.xiangchong.aibing']: {
            name: '哀兵',
            desc: '当你死亡时，你可以令你的下一名登场角色于其获得起始手牌后，视为对对手使用一张【杀】。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xiangchong/muzhen1',
                    lang: '既为袍泽，当全手足之恩。',
                },
                {
                    url: 'generals/xiangchong/muzhen2',
                    lang: '统御兵马，调和众心，诸君当同仇敌忾。',
                },
            ],
        },
    },
});



sgs.GeneralSetting('1v1.sunquan', {
    title: '年轻的贤君',
    id: 'WU001',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    death_audio: '父亲，大哥，仲谋愧矣……',
    skills: {
        ['1v1.sunquan.zhiheng']: {
            name: '制衡',
            desc: '出牌阶段限一次，你可以弃置至多两张牌，然后摸等量的牌。',
            desc2: '出牌阶段限一次，你可弃置至多两张牌▶你摸等量的牌。',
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
    },
});

sgs.GeneralSetting('1v1.ganning', {
    title: '锦帆游侠',
    id: 'WU002',
    designer: 'KayaK',
    cv: '未知',
    painter: 'KayaK',
    script: '归零',
    death_audio: '二十年后，又是一条好汉！',
    skills: {
        ['1v1.ganning.qixi']: {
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



sgs.GeneralSetting('1v1.lvmeng', {
    title: '白衣渡江',
    id: 'WU003',
    designer: 'KayaK',
    cv: '彭博',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/lvmeng/lvmeng/image',
    death_audio: '种下恶因，必有恶果。',
    skills: {
        ['1v1.lvmeng.shenju']: {
            name: '慎拒',
            desc: '锁定技，你的手牌上限+X（X为对手的体力值）。',
            desc2: '锁定技，你的手牌上限+X（X为对手的体力值）。',
            audios: [
                {
                    url: 'generals/lvmeng/keji1',
                    lang: '谨慎为妙。',
                },
                {
                    url: 'generals/lvmeng/keji2',
                    lang: '时机未到。',
                },
            ],
        },
        ['1v1.lvmeng.botu']: {
            name: '博图',
            desc: '回合结束后，若你于出牌阶段内使用过四种花色的牌，则你可以获得一个额外的回合。',
            desc2: '回合结束前❶，若你于出牌阶段内使用过四种花色的牌，你可获得一个额外回合。',
            audios: [
                {
                    url: 'generals/lvmeng/mouduan1',
                    lang: '今日起兵，渡江攻敌！',
                },
                {
                    url: 'generals/lvmeng/mouduan2',
                    lang: '时机已到，全军出击！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('1v1.huanggai', {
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
        ['1v1.huanggai.kurou']: {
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

sgs.GeneralSetting('1v1.zhouyu', {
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
        ['1v1.zhouyu.yingzi']: {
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
        ['1v1.zhouyu.fanjian']: {
            name: '反间',
            desc: '出牌阶段限一次，你可以令对手猜一种花色，然后获得你的一张手牌并展示之，若猜错花色，你对其造成1点伤害。',
            desc2: '出牌阶段限一次，若你有手牌，你可令对手选择一种花色▶其展示你的一张手牌，获得此牌并记录此牌的游戏牌ID。若为此ID的牌不是其选择的花色，你对其造成1点普通伤害。',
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

sgs.GeneralSetting('1v1.daqiao', {
    title: '矜持之花',
    id: 'WU006',
    designer: 'KayaK',
    cv: '林簌',
    painter: 'KayaK',
    script: '归零',
    death_audio: '伯符，我去了……',
    skills: {
        ['1v1.daqiao.guose']: {
            name: '国色',
            desc: '你可以将一张方块牌当【乐不思蜀】使用。',
            desc2: '当你需要使用【乐不思蜀】时❸，你可使用对应的实体牌为你的一张方块牌的【乐不思蜀】。',
            audios: [
                {
                    url: 'generals/daqiao/guose3',
                    lang: '请休息吧。',
                },
                {
                    url: 'generals/daqiao/guose4',
                    lang: '你累了。',
                },
            ],
        },
        ['1v1.daqiao.wanrong']: {
            name: '婉容',
            desc: '当你成为【杀】的目标后，你可以摸一张牌。',
            desc2: '当你成为【杀】的目标后，你可摸一张牌。',
            audios: [
                {
                    url: 'generals/daqiao/wanrong1',
                    lang: '无礼之徒，速速退下。',
                },
                {
                    url: 'generals/daqiao/wanrong2',
                    lang: '狂蜂浪蝶，休想得逞！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('1v1.luxun', {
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
        ['1v1.luxun.qianxun']: {
            name: '谦逊',
            desc: '锁定技，你不能成为【顺手牵羊】和【乐不思蜀】的目标。',
            desc2: '锁定技，你不是【顺手牵羊】或【乐不思蜀】的合法目标。',
            audios: [],
        },
        ['1v1.luxun.lianying']: {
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

sgs.GeneralSetting('1v1.sunshangxiang', {
    title: '弓腰姬',
    id: 'WU008',
    designer: '韩旭&KayaK',
    cv: '饭仔',
    painter: 'KayaK',
    script: '归零',
    death_url: 'generals/sunshangxiang/1v1.sunshangxiang/death',
    death_audio: '就这样结束了吗……',
    skills: {
        ['1v1.sunshangxiang.yinli']: {
            name: '姻礼',
            desc: '当对手于其回合内将其装备牌置入弃牌堆时，你可以获得之。',
            desc2: '当对手的装备牌于其回合内移至弃牌堆后❷，你可获得这些牌。',
            audios: [
                {
                    url: 'generals/sunshangxiang/yinli1',
                    lang: '这份大礼我收下啦！',
                },
                {
                    url: 'generals/sunshangxiang/yinli2',
                    lang: '小女子谢过将军，呵呵呵~',
                },
            ],
        },
        ['1v1.sunshangxiang.xiaoji']: {
            name: '枭姬',
            desc: '当你失去装备区里的一张牌时，你可以选择一项：1.摸两张牌；2.回复1点体力。',
            desc2: '当你失去装备区里的一张牌后❷，你可选择：1.摸两张牌；2.回复1点体力。',
            audios: [
                {
                    url: 'generals/sunshangxiang/xiaoji3',
                    lang: '你可要看好了！',
                },
                {
                    url: 'generals/sunshangxiang/xiaoji4',
                    lang: '谁说女子不如男！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('1v1.xiaoqiao', {
    title: '矫情之花',
    id: 'WU011',
    designer: 'KayaK',
    cv: '未知',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/xiaoqiao/xiaoqiao/image',
    death_audio: '公瑾，我先走一步……',
    skills: {
        ['1v1.xiaoqiao.tianxiang']: {
            name: '天香',
            desc: '当你受到伤害时，你可以弃置一张红桃手牌，将此伤害转移给对手，然后其摸X张牌（X为其已损失的体力值）。',
            desc2: '当你受到伤害时❷，你可弃置一张红桃手牌▶你将此伤害转移给对手。其摸X张牌（X为其已损失的体力值）。',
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
        ['1v1.xiaoqiao.hongyan']: {
            name: '红颜',
            desc: '锁定技，你的黑桃牌均视为红桃牌。',
            desc2: '锁定技，你的黑桃牌或你的黑桃判定牌的花色视为红桃。',
            audios: [],
        },
    },
});

sgs.GeneralSetting('1v1.zhoutai', {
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
        ['1v1.zhoutai.buqu']: {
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

sgs.GeneralSetting('1v1.sunjian', {
    title: '武烈帝',
    id: 'WU009',
    designer: 'KayaK',
    cv: '彭博',
    painter: 'LiuHeng',
    script: '归零',
    death_audio: '有埋伏！呃……啊！！',
    skills: {
        ['1v1.sunjian.yinghun']: {
            name: '英魂',
            desc: '准备阶段，若你已受伤，你可以选择一项：令对手摸X张牌，然后弃一张牌；或令对手摸一张牌，然后弃X张牌（X为你已损失的体力值）。',
            desc2: '准备阶段开始时，若你已受伤，你可选择：1.{令对手获得1枚“魂”▶其摸X张牌，弃置一张牌}；2.{令对手获得1枚“魂”▶其摸一张牌，弃置X张牌}。（X为你已损失的体力值）',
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

sgs.GeneralSetting('1v1.sunyi', {
    title: '虓风快意',
    id: 'WU025',
    designer: '韩旭',
    cv: '刘圣博',
    painter: '君恒文化',
    script: '归零',
    death_audio: '功业未成而身先死，惜哉，惜哉……',
    skills: {
        ['1v1.sunyi.guolie']: {
            name: '果烈',
            desc: '当你使用【杀】被对手的【闪】抵消时，你可以展示牌堆顶的一张牌，若你可以使用此牌则使用之，若你不可使用此牌则将其中的【杀】收入手牌，其余置入弃牌堆。',
            desc2: '',
            audios: [
                {
                    url: 'generals/sunyi/yingzi1',
                    lang: '骁悍果烈，威震江东！',
                },
                {
                    url: 'generals/sunyi/jiqiao1',
                    lang: '为将者，当躬冒矢石！',
                },
            ],
        },
        ['1v1.sunyi.hunbi']: {
            name: '魂弼',
            desc: '当你死亡时，若对手流放区未饱和，则你可以令你的下一名登场角色于其获得起始手牌后选择一项：\n1.视为对对手使用一张【决斗】；\n2.摸一张牌；\n3.你对对手执行至多两次流放。',
            desc2: '',
            audios: [
                {
                    url: 'generals/sunyi/hunzi1',
                    lang: '身临绝境，亦当心怀壮志！',
                },
                {
                    url: 'generals/sunyi/hunzi2',
                    lang: '危难之时，自当振奋以对！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('1v1.huatuo', {
    title: '神医',
    id: 'QUN001',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/huatuo/huatuo/image',
    death_url: 'generals/huatuo/1v1.huatuo/death',
    death_audio: '老了~果然不中用啦……',
    skills: {
        ['1v1.huatuo.jijiu']: {
            name: '急救',
            desc: '你的回合外，你可以将一张红色牌当【桃】使用。',
            desc2: '当你于回合外需要使用【桃】时❸，你可使用对应的实体牌为你的一张红色牌的【桃】。',
            audios: [
                {
                    url: 'generals/huatuo/1v1.huatuo/jijiu1',
                    lang: '药到~病除！',
                },
                {
                    url: 'generals/huatuo/1v1.huatuo/jijiu2',
                    lang: '医者~父母心。',
                },
            ],
        },
        ['1v1.huatuo.puji']: {
            name: '普济',
            desc: '出牌阶段限一次，你可以弃置你与对手各一张牌，然后被弃置黑桃牌的角色各摸一张牌。',
            desc2: '出牌阶段限一次，若对手有牌，你可弃置一张牌▶你弃置对手的一张牌。若你以此法被弃置的牌为黑桃，你摸一张牌。若对手以此法被弃置的牌为黑桃，对手摸一张牌。',
            audios: [
                {
                    url: 'generals/huatuo/1v1.huatuo/puji1',
                    lang: '悬壶济世，普度众生。',
                },
                {
                    url: 'generals/huatuo/1v1.huatuo/puji2',
                    lang: '驱病除魔，妙手回春！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('1v1.lvbu', {
    title: '武的化身',
    id: 'QUN002',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/lvbu/lvbu/image',
    death_audio: '不可能！',
    skills: {
        ['1v1.lvbu.wushuang']: {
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

sgs.GeneralSetting('1v1.diaochan', {
    title: '绝世的舞姬',
    id: 'QUN003',
    designer: 'KayaK',
    cv: '林簌',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/diaochan/diaochan/image',
    death_url: 'generals/diaochan/1v1.diaochan/death',
    death_audio: '注定是红颜薄命吗……',
    skills: {
        ['1v1.diaochan.pianyi']: {
            name: '翩仪',
            desc: '锁定技，当你于对手的回合内登场时，对手结束此回合。',
            desc2: '锁定技，当你于对手的回合内登场时，你结束此回合。',
            audios: [
                {
                    url: 'generals/diaochan/pianyi1',
                    lang: '不能动了吧~',
                },
                {
                    url: 'generals/diaochan/pianyi2',
                    lang: '将军，看呆了么~',
                },
            ],
        },
        ['1v1.diaochan.biyue']: {
            name: '闭月',
            desc: '结束阶段，你可以摸一张牌。',
            desc2: '结束阶段开始时，你可摸一张牌。',
            audios: [
                {
                    url: 'generals/diaochan/biyue3',
                    lang: '喜欢吗？你没有哦。',
                },
                {
                    url: 'generals/diaochan/biyue4',
                    lang: '小女子这厢谢过了~',
                },
            ],
        },
    },
});

sgs.GeneralSetting('1v1.zhangjiao', {
    title: '天公将军',
    id: 'QUN010',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'LiuHeng',
    script: '归零',
    death_audio: '黄天…也死了……',
    skills: {
        ['1v1.zhangjiao.leiji']: {
            name: '雷击',
            desc: '当你使用或打出【闪】时，你可以令对手进行判定，若结果为黑桃，你对该角色造成2点雷电伤害。',
            desc2: '当【闪】被使用/打出时，若使用/打出者为你，你可令对手判定。若结果为黑桃，你对其造成2点雷电伤害。',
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
        ['1v1.zhangjiao.guidao']: {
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
    },
});

sgs.GeneralSetting('1v1.yanliangwenchou', {
    title: '虎狼兄弟',
    id: 'QUN005',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_self_url: 'generals/yanliangwenchou/image',
    death_audio: '这红脸长须大将是……',
    skills: {
        ['1v1.yanliangwenchou.shuangxiong']: {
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

sgs.GeneralSetting('1v1.pangde', {
    title: '人马一体',
    id: 'QUN008',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'LiuHeng',
    image_url: 'generals/pangde/pangde/image',
    death_url: 'generals/pangde/1v1.pangde/death',
    script: '归零',
    death_audio: '身受国恩，义在效死……',
    skills: {
        ['1v1.pangde.xiaoxi']: {
            name: '骁袭',
            desc: '当你登场时，你可以视为对对手使用一张【杀】。',
            desc2: '当你登场时，你可使用无对应的实体牌的普【杀】。',
            audios: [
                {
                    url: 'generals/pangde/1v1.pangde/xiaoxi1',
                    lang: '先吃我一刀！',
                },
                {
                    url: 'generals/pangde/1v1.pangde/xiaoxi2',
                    lang: '先下手为强！',
                },
            ],
        },
        ['1v1.pangde.mengjin']: {
            name: '猛进',
            desc: '当你使用的【杀】被对手使用的【闪】抵消后，你可以弃置其一张牌。',
            desc2: '当你使用的【杀】被对手使用的【闪】抵消后，你可弃置其一张牌。',
            audios: [
                {
                    url: 'generals/pangde/1v1.pangde/mengjin1',
                    lang: '杀到你丢盔弃甲！',
                },
                {
                    url: 'generals/pangde/1v1.pangde/mengjin2',
                    lang: '休想全身而退！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('1v1.hejin', {
    title: '色厉内荏',
    id: 'QUN025',
    designer: '韩旭',
    cv: '未知',
    painter: 'G.G.G.',
    script: '归零',
    death_audio: '不能遗祸世间。',
    skills: {
        ['1v1.hejin.mouzhu']: {
            name: '谋诛',
            desc: '出牌阶段限一次，你可以令对手交给你一张手牌，然后若其手牌数小于你，其视为使用一张【杀】或【决斗】。',
            desc2: '出牌阶段限一次，你可令对手将一张手牌交给你▶若其手牌数小于你，其选择：1.使用无对应的实体牌的普【杀】；2.使用无对应实体牌的【决斗】。',
            audios: [
                {
                    url: 'generals/hejin/mouzhu1',
                    lang: '宦官专权，今必诛之。',
                },
                {
                    url: 'generals/hejin/mouzhu2',
                    lang: '汝等罪大恶极，快快伏法。',
                },
            ],
        },
        ['1v1.hejin.yanhuo']: {
            name: '延祸',
            desc: '当你死亡时，你可以依次弃置对手的X张牌（X为你的牌数）。',
            desc2: '当你死亡时，你可依次弃置对手的X张牌（X为你的牌数）。',
            audios: [
                {
                    url: 'generals/hejin/yanhuo1',
                    lang: '你很快就笑不出来了……',
                },
                {
                    url: 'generals/hejin/yanhuo2',
                    lang: '乱世，才刚刚开始……',
                },
            ],
        },
    },
});

sgs.GeneralSetting('1v1.hansui', {
    title: '蹯踞西疆',
    id: 'QUN027',
    designer: '韩旭',
    cv: '未知',
    painter: '木美人',
    script: '归零',
    death_audio: '马侄儿为何……啊！',
    skills: {
        ['1v1.hansui.xiaoxi']: {
            name: '骁袭',
            desc: '当你登场时，你可以视为对对手使用一张【杀】。',
            desc2: '当你登场时，你可使用无对应实体牌的普【杀】。',
            audios: [
                {
                    url: 'generals/hansui/xiaoxi1',
                    lang: '打你个措手不及！',
                },
                {
                    url: 'generals/hansui/xiaoxi2',
                    lang: '两军交战，勇者为胜！',
                },
            ],
        },
        ['1v1.hansui.niluan']: {
            name: '逆乱',
            desc: '对手的结束阶段，若其体力值大于你，或其于此回合内使用过【杀】，你可以将一张黑色牌当【杀】使用。',
            desc2: '对手的结束阶段开始时，若其体力值大于你或其于此回合内使用过【杀】，你可使用对应的实体牌为你的一张黑色牌的普【杀】。',
            audios: [
                {
                    url: 'generals/hansui/niluan1',
                    lang: '如果不能功成名就，那就干脆为祸一方！',
                },
                {
                    url: 'generals/hansui/niluan2',
                    lang: '哈哈哈哈哈，天下之事皆无常！',
                },
            ],
        },
    },
});

export {};

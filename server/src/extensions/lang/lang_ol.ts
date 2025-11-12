sgs.GeneralSetting('olex.xusheng', {
    title: '江东的铁壁',
    id: 'WU020',
    prefix: '界',
    designer: 'Loun老萌',
    cv: '金垚',
    painter: '铁杵文化',
    script: '归零',
    image_url: 'generals/xusheng/olex.xusheng/image',
    death_url: 'generals/xusheng/olex.xusheng/death',
    death_audio: '盛只恨，不能再为主公，破敌致胜了……',
    skills: {
        ['olex.xusheng.pojun']: {
            name: '破军',
            desc: '当你使用【杀】指定一个目标后，你可以将其至多X张牌扣置于该角色的武将牌旁（X为其体力值），若如此做，当前回合结束后，该角色获得这些牌。当你使用【杀】对手牌数与装备数均小于等于你的角色造成伤害时，此伤害+1。',
            desc2: '①当【杀】指定目标后，若使用者为你，你可将此目标对应的角色的至多X张牌扣置于其武将牌旁（均称为“军”）（X为其体力值）▶（→）此回合结束前❶，该角色获得其武将牌旁的所有“军”。\n②当你对一名角色造成渠道为【杀】的伤害时❶，若你的手牌数和装备区里的牌数均不小于该角色，你令伤害值+1。',
            audios: [
                {
                    url: 'generals/xusheng/olex.xusheng/pojun1',
                    lang: '犯大吴疆土者，盛必击而破之！',
                },
                {
                    url: 'generals/xusheng/olex.xusheng/pojun2',
                    lang: '若敢来犯，必叫你大败而归！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('tianchou', {
    title: '善刀而藏',
    id: 'QUN194',
    designer: '扬林',
    cv: '未知',
    painter: '君恒文化',
    script: '归零',
    death_audio: '吾罪大矣，何堪封侯之荣？',

    skills: {
        ['tianchou.shandao']: {
            name: '善刀',
            desc: '出牌阶段限一次，你可以将任意名角色的各一张牌置于牌堆顶，视为对这些角色使用一张【五谷丰登】，然后视为对除这些角色外的其他角色使用一张【万箭齐发】。',
            desc2: '出牌阶段限一次，你可选择至少一名角色并获得1枚“刀”▶你将这些角色的各一张牌置于牌堆顶，使用无对应的实体牌的【五谷丰登】，再使用无对应的实体牌的【万箭齐发】▶除你以此法选择的角色外的角色不是此【五谷丰登】的合法目标，你以此法选择的角色不是此【万箭齐发】的合法目标。',
            audios: [
                {
                    url: 'generals/tianchou/shandao1',
                    lang: '君子藏器，待天时而动。',
                },
                {
                    url: 'generals/tianchou/shandao2',
                    lang: '善刀而藏之，可解充栋之牛。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('luzhi_wei', {
    title: '夷夏慕德',
    id: 'WEI069',
    designer: '世外高V狼',
    cv: '大白siro',
    painter: '秋呆呆',
    script: '归零',
    death_audio: '年迈力微，是该告老还乡了。',

    skills: {
        ['luzhi_wei.qingzhong']: {
            name: '清忠',
            desc: '出牌阶段开始时，你可以摸两张牌，然后本阶段结束时，你与一名手牌数最少的其他角色交换手牌。',
            desc2: '出牌阶段开始时，你可摸两张牌▶本阶段结束时，你选择一名手牌数最少的其他角色并与之交换手牌。',
            audios: [
                {
                    url: 'generals/luzhi_wei/qingzhong1',
                    lang: '执政为民，当尽我所能。',
                },
                {
                    url: 'generals/luzhi_wei/qingzhong2',
                    lang: '吾自幼流离失所，更能体恤百姓之苦。',
                },
            ],
        },
        ['luzhi_wei.weijing']: {
            name: '卫境',
            desc: '每轮限一次，你可以视为使用一张【杀】或【闪】。',
            desc2: '每轮限一次，你可视为使用一张【杀】或【闪】。',
            audios: [
                {
                    url: 'generals/luzhi_wei/weijing1',
                    lang: '战事兴起，最苦的，仍是百姓。',
                },
                {
                    url: 'generals/luzhi_wei/weijing2',
                    lang: '国乃大家，保大家才有小家。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ol.lingcao', {
    version: 'OL',
    title: '激流勇进',
    id: 'WU061',
    designer: '韩旭',
    cv: '刘以嘉',
    painter: '樱花闪乱',
    script: '归零',
    death_audio: '啊，此箭何来……',

    skills: {
        ['ol.lingcao.dujin']: {
            name: '独进',
            desc: '摸牌阶段，你可以多摸X+1张牌（X为你装备区里牌数的一半且向上取整）。',
            desc2: '摸牌阶段，你可令额定摸牌数+X（X=[(你装备区里牌数+1)/2]+1）。',
            audios: [
                {
                    url: 'generals/lingcao/dujin1',
                    lang: '带兵十万，不如老夫多甲一件！',
                },
                {
                    url: 'generals/lingcao/dujin2',
                    lang: '轻舟独进，破敌先锋！',
                },
            ],
        },
    },
});

export {};

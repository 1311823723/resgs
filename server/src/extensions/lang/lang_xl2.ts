sgs.GeneralSetting('xl.caoang', {
    title: '孝战生死',
    id: 'WEI049',
    designer: '梦魇狂朝',
    cv: '未知',
    painter: 'Zero',
    script: '归零',
    rs: '典韦',
    death_audio: '父亲，安全就好……',
    image_url: 'generals/xl/xl.caoang/image',
    death_url: 'generals/xl/xl.caoang/death',
    skills: {
        ['xl.caoang.xiaolian']: {
            name: '孝廉',
            desc: '当你首次明置此武将牌时，你可以移动场上两张装备牌；\n当你移除此武将牌时，与你势力相同的角色各摸一张牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/caoang/kangkai1',
                    lang: '典将军，比比看谁杀敌更多！',
                },
                {
                    url: 'generals/xl/xl.caoang/xiaolian2',
                    lang: '尔等叛贼，来一个，我杀一个！',
                },
            ],
        },
        ['xl.caoang.kangkai']: {
            name: '慷忾',
            desc: '当一名与你势力相同的角色成为【杀】的目标后，你可以移除此武将牌。若如此做，你可令一名角色获得技能“飞影”。然后若非你获得“飞影”，该角色回复1点体力并重置武将牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.caoang/kangkai1',
                    lang: '父亲上马，孩儿随后便来。',
                },
                {
                    url: 'generals/caoang/kangkai2',
                    lang: '父亲快走，有我殿后！',
                },
            ],
        },
        ['xl.caoang.feiying']: {
            name: '飞影',
            desc: '锁定技，其他角色计算与你的距离+1。',
            desc2: '锁定技，其他角色至你的距离+1。',
            audios: [],
        },
    },
});

sgs.GeneralSetting('xl.zhangchunhua', {
    title: '冷血皇后',
    id: 'WEI027',
    designer: '小狼甫心',
    cv: '未知',
    painter: '木美人',
    script: '归零',
    rs: '司马懿',
    death_audio: '怎能如此对我！',
    image_url: 'generals/xl/xl.zhangchunhua/image',
    skills: {
        ['xl.zhangchunhua.guojue']: {
            name: '果决',
            desc: '当你首次明置此武将牌后，对一名其他角色造成1点伤害。当你令其他角色进入濒死状态时，你可弃置其一张牌。',
            desc2: '',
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
        ['xl.zhangchunhua.shangshi']: {
            name: '伤逝',
            desc: '当你受到伤害后，你可以弃置一张牌，或将X张手牌交给一名其他角色，然后你摸X张牌（X为你已损失体力值）。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.zhangchunhua/shangshi1',
                    lang: '无情者伤人，有情者自伤。',
                },
                {
                    url: 'generals/xl/xl.zhangchunhua/shangshi2',
                    lang: '自损八百，可伤敌一千。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('xl.xushu', {
    title: '化剑为犁',
    id: 'SHU017',
    designer: '梦魇狂朝&Loun老萌',
    cv: '一木',
    painter: 'Zero',
    script: '归零',
    rs: '卧龙·诸葛亮 赵云 石韬',
    death_audio: '愿诸公善事使君，勿效庶之无始终……',
    image_url: 'generals/xl/xl.xushu/image',
    death_url: 'generals/xl/xl.xushu/death',
    skills: {
        ['xl.xushu.zhuhai']: {
            name: '诛害',
            desc: '其他角色的结束阶段，若该角色于此回合内造成过伤害，你可以对其使用一张无距离限制的【杀】。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.xushu/zhuhai1',
                    lang: '仗剑行天下，除恶当此时！',
                },
                {
                    url: 'generals/xl/xl.xushu/zhuhai2',
                    lang: '广元，速与某诛杀此贼！',
                },
            ],
        },
        ['xl.xushu.pozhen']: {
            name: '破阵',
            desc: '限定技，其他角色的回合开始时，你可以令其于本回合内不能使用或打出手牌；若其处于队列或围攻关系中，你可以依次弃置此队列或参与围攻关系的角色的一张牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.xushu/pozhen1',
                    lang: '子龙将军自入生门，此阵必破！',
                },
                {
                    url: 'generals/xl/xl.xushu/pozhen2',
                    lang: '汝阵虽妙，吾必破之。',
                },
            ],
        },
        ['xl.xushu.jiancai']: {
            name: '荐才',
            desc: '副将技，此武将牌上单独的阴阳鱼个数-1。与你势力相同的角色即将受到伤害而进入濒死状态时，你可以令此伤害-1，若如此做，你须变更副将；与你势力相同的角色变更副将时可额外获得两张备选武将牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.xushu/jiancai1',
                    lang: '老母手书来唤，庶不容不去。',
                },
                {
                    url: 'generals/xl/xl.xushu/jiancai2',
                    lang: '卧龙绝代奇才，使君何不求之？',
                },
            ],
        },
    },
});


sgs.GeneralSetting('xl.shitao', {
    title: '同进共退',
    id: 'SHU901',
    designer: '梦魇狂朝',
    cv: '水仓玉',
    painter: '凝聚永恒',
    script: '归零',
    rs: '徐庶 卧龙·诸葛亮',
    death_audio: '与子同仇，与子偕作，与子偕行！',
    image_url: 'generals/xl/xl.shitao/image',
    death_url: 'generals/xl/xl.shitao/death',
    skills: {
        ['xl.shitao.jiange']: {
            name: '剑歌',
            desc: '你可以将一张非基本牌当作【杀】使用或打出。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.shitao/jiange1',
                    lang: '剑者，决也，断也。',
                },
                {
                    url: 'generals/xl/xl.shitao/jiange2',
                    lang: '吾志不好千里才，唯愿斩尽百里凶！',
                },
            ],
        },
        ['xl.shitao.qianxue']: {
            name: '潜学',
            desc: '主将技，此武将牌上单独的阴阳鱼个数-1。\n一名角色的回合结束时，若你于此回合内每有一个区域失去过所有牌，你可以从弃牌堆中获得一张本回合内进入弃牌堆的牌（须优先选择非基本牌）。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.shitao/qianxue1',
                    lang: '今日所学未酣，当再破一卷！',
                },
                {
                    url: 'generals/xl/xl.shitao/qianxue2',
                    lang: '元直，这一篇何解？',
                },
            ],
        },
        ['xl.shitao.zhuhu']: {
            name: '逐鹄',
            desc: '锁定技，与你势力相同的角色变更副将或死亡后，若此牌为：\n主将，你交换主副将，然后变更副将；\n副将，你重置武将牌，然后变更副将。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.shitao/zhuhu1',
                    lang: '元直既去，某且告辞。',
                },
                {
                    url: 'generals/xl/xl.shitao/zhuhu2',
                    lang: '丧乱既平，既安且宁。虽有兄弟，不如友生？',
                },
            ],
        },
    },
});


sgs.GeneralSetting('xl.guyong', {
    title: '辞顺执正',
    id: 'WU032',
    designer: '锦帆游侠_甘',
    cv: '贾志超',
    painter: '张帅',
    script: '归零',
    rs: '',
    death_audio: '病躯渐重，国事难安……',
    image_url: 'generals/xl/xl.guyong/image',
    skills: {
        ['xl.guyong.lifu']: {
            name: '礼辅',
            desc: '出牌阶段限一次，你可令一名其他角色弃置两张牌，然后你观看牌堆顶的两张牌并交给其。',
            desc2: '',
            audios: [
                {
                    url: 'generals/guyong/shenxing1',
                    lang: '此须斟酌一二。',
                },
                {
                    url: 'generals/guyong/shenxing2',
                    lang: '审时度势，乃容万变。',
                },
            ],
        },
        ['xl.guyong.yanzhong']: {
            name: '言中',
            desc: '结束阶段，你可以声明一个花色并弃置一名其他角色的一张手牌：\n红桃，你回复1点体力；方片，你摸一张牌并重置武将牌；\n黑桃，其失去1点体力；梅花，其交给你一张牌；\n若不同，你须弃一张牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/guyong/bingyi1',
                    lang: '诸君看仔细了。',
                },
                {
                    url: 'generals/guyong/bingyi2',
                    lang: '公正无私，秉持如一。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xl.chengpu', {
    title: '虎首',
    id: 'WU027',
    designer: '梦魇狂朝',
    cv: '天舞延云',
    painter: 'zoo',
    script: '归零',
    rs: '周瑜',
    death_audio: '汝等叛逆之贼，安敢索命于我！啊……',
    image_url: 'generals/xl/xl.chengpu/image',
    death_url: 'generals/xl/xl.chengpu/death',
    skills: {
        ['xl.chengpu.huxun']: {
            name: '虎勋',
            desc: '一名角色的回合结束时，若你在本回合内令其他角色进入过濒死状态，你可以选择一项：\n1.加1点体力上限并回复1点体力（若你体力上限为场上唯一最高则不可选择此项）；\n2.移动场上的一张牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.chengpu/huxun1',
                    lang: '某必报三世之恩遇，誓保孙氏之基业！',
                },
                {
                    url: 'generals/xl/xl.chengpu/huxun2',
                    lang: '满腔热血，洒遍了六郡之土！',
                },
            ],
        },
        ['xl.chengpu.yuancong']: {
            name: '元从',
            desc: '与你势力相同的其他角色出牌阶段结束时，若其此阶段未造成过伤害，其可以交给你一张牌，然后你可以使用一张牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.chengpu/yuancong1',
                    lang: '取我长矛，老夫今日再奋身一战！',
                },
                {
                    url: 'generals/xl/xl.chengpu/yuancong2',
                    lang: '若无诸君勠力，某安得尺寸之功？',
                },
            ],
        },
    },
});


sgs.GeneralSetting('xl.liru', {
    title: '魔仕',
    id: 'QUN032',
    designer: '淬毒&梦魇狂朝',
    cv: '未知',
    painter: '天空之城',
    script: '归零',
    rs: '董卓',
    death_audio: '如遇明主，大业必成……',
    image_url: 'generals/xl/xl.liru/image',
    skills: {
        ['xl.liru.juece']: {
            name: '绝策',
            desc: '结束阶段，你可以对一名没有手牌的其他角色造成1点伤害。',
            desc2: '',
            audios: [
                {
                    url: 'generals/liru/juece1',
                    lang: '哼！你走投无路了。',
                },
                {
                    url: 'generals/liru/juece2',
                    lang: '无用之人，死！',
                },
            ],
        },
        ['xl.liru.mieji']: {
            name: '灭计',
            desc: '出牌阶段限一次，你可以将一张黑色锦囊牌置于牌堆顶，然后令一名其他角色执行一次"军令"，若其不执行，则你可以弃置其至多两张牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/liru/mieji1',
                    lang: '你能逃得出我的手掌心吗？',
                },
                {
                    url: 'generals/liru/mieji2',
                    lang: '宁错杀，毋放过。',
                },
            ],
        },
        ['xl.liru.fencheng']: {
            name: '焚城',
            desc: '限定技，出牌阶段，你可以令所有其他角色依次选择一项：\n1.弃置至少X张牌（X为发动此技能时该角色的上家以此法弃置牌的数量+1）；\n2.受到你造成的1点火焰伤害。',
            desc2: '',
            audios: [
                {
                    url: 'generals/liru/fencheng1',
                    lang: '让这一切都灰飞烟灭吧！哼哼哼哼……',
                },
                {
                    url: 'generals/liru/fencheng2',
                    lang: '我得不到的，你们也别想得到！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xl.gongsunzan', {
    title: '白马将军',
    id: 'QUN026',
    designer: '梦魇狂朝',
    cv: 'Voice达',
    painter: 'XXX-狗爷',
    script: '归零',
    rs: '',
    death_audio: '皇图霸业梦，付之一炬中……',
    image_url: 'generals/xl/xl.gongsunzan/image',
    death_url: 'generals/xl/xl.gongsunzan/death',
    skills: {
        ['xl.gongsunzan.qushi']: {
            name: '驱矢',
            desc: '锁定技，出牌阶段你可使用【杀】的次数+X，你使用【杀】可以多选择X个目标（X为本阶段你使用过且被抵消过的【杀】的张数）。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.gongsunzan/qushi1',
                    lang: '以轻骑游勇，突袭敌军后援。',
                },
                {
                    url: 'generals/xl/xl.gongsunzan/qushi2',
                    lang: '轻车锐骑，急断敌后！',
                },
            ],
        },
        ['xl.gongsunzan.yanxing']: {
            name: '雁行',
            desc: '阵法技，每有一名与你处于同一队列的其他角色，你所在队列的角色计算与其以外的角色的距离时便-1。',
            desc2: '',
            audios: [],
        },
        ['xl.gongsunzan.yicong']: {
            name: '义从',
            desc: '主将技，此武将牌上单独的阴阳鱼个数-1。当与你势力相同的其他角色使用【杀】结算完成后，若此牌被抵消过，其可以将此【杀】交给你。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.gongsunzan/yicong1',
                    lang: '众甲纵列，有进无退。',
                },
                {
                    url: 'generals/xl/xl.gongsunzan/yicong2',
                    lang: '秣马厉兵，枕戈待战。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('xl.shibao', {
    title: '娇容无双',
    id: 'JIN020',
    designer: '梦魇狂朝',
    cv: '苏子墨',
    painter: '君临天下',
    script: '归零',
    rs: '司马师 陈骞',
    death_audio: '此生得遇司马氏，我死无憾矣……',
    image_url: 'generals/xl/xl.shibao/image',
    death_url: 'generals/xl/xl.shibao/death',
    skills: {
        ['xl.shibao.yuanliang']: {
            name: '远量',
            desc: '当你摸牌时，你可以令摸牌数+1，并移存此次摸牌的其中一张。\n出牌阶段限一次，当你使用基本牌或普通锦囊牌选择一名其他角色为唯一目标时，你可以弃置后备区里的一张点数相同的牌，令此牌造成的伤害值+1，或令此牌描述中除目标数外的一个数值+1。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.shibao/yuanliang1',
                    lang: '出身寒门，亦有凌空远志。',
                },
                {
                    url: 'generals/xl/xl.shibao/yuanliang2',
                    lang: '巢中幼雏，定有冲天之时。',
                },
            ],
        },
        ['xl.shibao.zaoshi']: {
            name: '造势',
            desc: '当你首次明置此武将牌时，若你不为野心家势力，你可以选择一个势力。本局游戏中，当此势力满足大势力条件时，你将你的势力改为唯一的大势力。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.shibao/zaoshi1',
                    lang: '大魏历数已终，陛下逊位，后世必称其明。',
                },
                {
                    url: 'generals/xl/xl.shibao/zaoshi2',
                    lang: '愿陛下礼行禅让，以成唐虞之美。',
                },
            ],
        },
    },
});



sgs.GeneralSetting('wars.zhugejin', {
    title: '联盟的维系者',
    id: 'WU018',
    designer: '韩旭&梦魇狂朝',
    cv: '刘以嘉',
    painter: 'G.G.G.',
    script: '归零',
    rs: '孙权',
    death_audio: '君臣不相负，来世复君臣。',
    skills: {
        ['wars.zhugejin.huanshi']: {
            name: '缓释',
            desc: '当一名与你势力相同的角色的判定牌生效前，你可以打出一张牌代替之。',
            desc2: '',
            audios: [
                {
                    url: 'generals/zhugejin/huanshi1',
                    lang: '缓乐之危及，释兵之困顿。',
                },
                {
                    url: 'generals/zhugejin/huanshi2',
                    lang: '尽死生之力，保友邦之安。',
                },
            ],
        },
        ['wars.zhugejin.hongyuan']: {
            name: '弘援',
            desc: '当你因合纵而摸牌时，你可以改为令一名与你势力相同的其他角色摸牌；\n出牌阶段限一次，你可以令一张没有“合纵”标记的手牌于此阶段内视为拥有“合纵”标记。',
            desc2: '',
            audios: [
                {
                    url: 'generals/zhugejin/hongyuan1',
                    lang: '诸将莫慌，粮草已到。',
                },
                {
                    url: 'generals/zhugejin/hongyuan2',
                    lang: '自舍其身，施于天下。',
                },
            ],
        },
        ['wars.zhugejin.mingzhe']: {
            name: '明哲',
            desc: '当你于回合外使用或打出一张红色手牌，或你于回合外失去装备区的红色牌时，你摸一张牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/zhugejin/mingzhe1',
                    lang: '明以洞察，哲以保身。',
                },
                {
                    url: 'generals/zhugejin/mingzhe2',
                    lang: '塞翁失马，焉知非福。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xl.simayou', {
    title: '兰烧以薰',
    id: 'JIN027',
    designer: '千幻',
    cv: '风落江南',
    painter: '未知',
    script: '归零',
    rs: '',
    death_audio: '母亲，孩儿来见您了……',
    image_url: 'generals/xl/xl.simayou/image',
    death_url: 'generals/xl/xl.simayou/death',
    skills: {
        ['xl.simayou.wanhun']: {
            name: '惋魂',
            desc: '与你势力相同的角色的出牌阶段结束时，若其手牌数小于体力值，你可以令其摸一张牌，然后你可以令其与你中的一至两名角色变更副将。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.simayou/wanhun1',
                    lang: '吾租秩足以自供，勿多费国帑。',
                },
                {
                    url: 'generals/xl/xl.simayou/wanhun2',
                    lang: '晋业初创，当以仁道抚宁内外。',
                },
                {
                    url: 'generals/xl/xl.simayou/wanhun3',
                    lang: '愿陛下亲贤远佞，以国事为重.',
                },
            ],
        },
        ['xl.simayou.cangfeng']: {
            name: '藏锋',
            desc: '主将技，出牌阶段，你可以明置此武将牌。\n当你明置此武将时，你可以令一名其他角色失去1点体力，然后该角色可以令你执行一次"军令"，若你不执行，你须移除副将。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.simayou/cangfeng1',
                    lang: '陛下，莫听谄媚小人之言啊。',
                },
                {
                    url: 'generals/xl/xl.simayou/cangfeng2',
                    lang: '上命切切若此，臣不便再留……',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xl.simayou', {
    title: '兰烧以薰',
    id: 'JIN027',
    designer: '千幻',
    cv: '风落江南',
    painter: '未知',
    script: '归零',
    rs: '',
    death_audio: '母亲，孩儿来见您了……',
    image_url: 'generals/xl/xl.simayou/image',
    death_url: 'generals/xl/xl.simayou/death',
    skills: {
        ['xl.simayou.wanhun']: {
            name: '惋魂',
            desc: '与你势力相同的角色的出牌阶段结束时，若其手牌数小于体力值，你可以令其摸一张牌，然后你可以令其与你中的一至两名角色变更副将。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.simayou/wanhun1',
                    lang: '吾租秩足以自供，勿多费国帑。',
                },
                {
                    url: 'generals/xl/xl.simayou/wanhun2',
                    lang: '晋业初创，当以仁道抚宁内外。',
                },
                {
                    url: 'generals/xl/xl.simayou/wanhun3',
                    lang: '愿陛下亲贤远佞，以国事为重.',
                },
            ],
        },
        ['xl.simayou.cangfeng']: {
            name: '藏锋',
            desc: '主将技，出牌阶段，你可以明置此武将牌。\n当你明置此武将时，你可以令一名其他角色失去1点体力，然后该角色可以令你执行一次"军令"，若你不执行，你须移除副将。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.simayou/cangfeng1',
                    lang: '陛下，莫听谄媚小人之言啊。',
                },
                {
                    url: 'generals/xl/xl.simayou/cangfeng2',
                    lang: '上命切切若此，臣不便再留……',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xl.wangyi', {
    title: '奇计九策',
    id: 'WEI030',
    designer: '韩旭&梦魇狂朝',
    cv: '林簌',
    painter: 'Yi章',
    script: '归零',
    rs: '赵昂',
    death_audio: '忠义已尽，死又何妨？',
    image_url: 'generals/xl/xl.wangyi/image',
    skills: {
        ['xl.wangyi.zhenlie']: {
            name: '贞烈',
            desc: '当你成为其他角色使用的【杀】或普通锦囊牌的目标时，你可以失去1点体力，取消之，然后你弃置其一张牌。',
            audios: [
                { url: 'generals/wangyi/zhenlie1', lang: '我，绝不屈服！' },
                { url: 'generals/wangyi/zhenlie2', lang: '休要小看妇人志气！' },
            ],
        },
        ['xl.wangyi.miji']: {
            name: '秘计',
            desc: '每轮限一次，其他角色的准备阶段，若你已受伤且其没有妙计，你可以对其献策。此回合的出牌阶段其须选择一项：\n1.令一名其与你以外的角色执行妙计\n2.弃置此妙计，亮出牌堆里一张锦囊牌并获得之。',
            audios: [
                { url: 'generals/wangyi/miji1', lang: '我将尽我所能！' },
                {
                    url: 'generals/wangyi/miji2',
                    lang: '奇谋，只在绝境中诞生！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xl.guanyinping', {
    title: '将门虎女',
    id: 'SHU039',
    designer: '梦魇狂朝',
    cv: '诸葛小叶',
    painter: '未知',
    script: '归零',
    rs: '李遗',
    death_audio: '同为大汉百姓，吾等当一以视之。',
    image_url: 'generals/xl/xl.guanyinping/image',
    death_url: 'generals/xl/xl.guanyinping/death',

    skills: {
        ['xl.guanyinping.guoshou']: {
            name: '帼首',
            desc: '每轮限一次，其他角色的准备阶段，你可以弃置一张牌（若其为女性则无需弃牌），获得其区域里的一张牌（若其为女性则改为其交给你），然后对其献策。\n其出牌阶段须选择：\n1.令一名与你势力不同的角色执行妙计\n2.弃置此妙计，本阶段使用【杀】无距离限制且可额外使用一张【杀】',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.guanyinping/guoshou1',
                    lang: '凡我姐妹，当共执干戈。',
                },
                {
                    url: 'generals/xl/xl.guanyinping/guoshou2',
                    lang: '红妆非弱质，巾帼亦英雄。',
                },
            ],
        },
        ['xl.guanyinping.jiaohua']: {
            name: '教化',
            desc: '主将技，此武将牌上单独的阴阳鱼个数-1。\n与你势力相同的角色摸牌阶段摸牌时，若其手牌数最少，你可以改为令其亮出牌堆里三张不同类型的牌并获得之。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.guanyinping/jiaohua1',
                    lang: '尔等蛮众，既归王化，当以礼待之。',
                },
                {
                    url: 'generals/xl/xl.guanyinping/jiaohua2',
                    lang: '今设庠序，授耕织，此大汉之仁也。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xl.chengong', {
    title: '刚直壮烈',
    id: 'QUN028',
    designer: 'Kaycent&梦魇狂朝',
    cv: '未知',
    painter: '猎枭',
    script: '归零',
    rs: '',
    death_audio: '一步迟，步步迟啊。',
    image_url: 'generals/xl/xl.chengong/image',
    death_url: 'generals/chengong/tenex.chengong/death',
    skills: {
        ['xl.chengong.mingce']: {
            name: '明策',
            desc: '出牌阶段限一次，你可弃一张【杀】或武器牌，对一名没有妙计的其他角色献策并指定另一名角色。\n下一名角色的回合开始时，被献策角色须选择一项：\n1.令你指定的角色执行妙计；\n2.弃置此妙计，摸两张牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/chengong/tenex.chengong/mingce1',
                    lang: '阁下若纳此谋，则大业可成也！',
                },
                {
                    url: 'generals/chengong/tenex.chengong/mingce2',
                    lang: '形势如此，将军可按计行事。',
                },
            ],
        },
        ['xl.chengong.zhichi']: {
            name: '智迟',
            desc: '锁定技，当你于回合外受到伤害后，本回合内普通锦囊牌和【杀】对你无效。',
            desc2: '',
            audios: [
                {
                    url: 'generals/chengong/tenex.chengong/zhichi1',
                    lang: '不若先行退避，再做打算。',
                },
                {
                    url: 'generals/chengong/tenex.chengong/zhichi2',
                    lang: '敌势汹汹，不宜与其交锋。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xl.jiachong', {
    title: '权奸',
    id: 'JIN013',
    designer: 'Loun老萌',
    cv: '凉辰',
    painter: '铁杵文化',
    script: '归零',
    rs: '司马昭 荀勖',
    death_audio: '未曾惧斧刃病痛，只恐史笔如刀啊……',
    image_url: 'generals/xl/xl.jiachong/image',
    death_url: 'generals/xl/xl.jiachong/death',
    skills: {
        ['xl.jiachong.nimou']: {
            name: '逆谋',
            desc: '出牌阶段限一次，你可以弃置一张本阶段使用过类型的牌，对一名没有妙计的其他角色献策。\n其下个回合开始时须选择一名其他势力的角色并选择一项：\n1.令该角色执行妙计；\n2.弃置此妙计，对该角色造成1点伤害。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.jiachong/nimou1',
                    lang: '为迎日升，无妨一助月落。',//基本牌发动
                },
                {
                    url: 'generals/xl/xl.jiachong/nimou2',
                    lang: '神器更易，早是平常之事，稍划即成。',//锦囊牌发动
                },
                {
                    url: 'generals/xl/xl.jiachong/nimou3',
                    lang: '备置甲具，以图秘事。',//装备牌发动
                },
                {
                    url: 'generals/xl/xl.jiachong/nimou4',
                    lang: '欲报公恩，正在今日，无须犹疑！',//选择使用妙计发动
                },
                {
                    url: 'generals/xl/xl.jiachong/nimou5',
                    lang: '汝等不为，更有人为，何必徒失性命？',//选择弃置妙计发动
                },
            ],
        },
        ['xl.jiachong.chanyu']: {
            name: '谄谀',
            desc: '每轮限一次，其他角色的准备阶段，你可获得其一张牌并展示，然后其于本回合内使用与此牌颜色相同的牌时，其须摸一张牌。当其本回合以此法摸第X张牌后，其受到1点伤害并结束当前阶段（X为场上势力数）。',
            desc2: '',
            audios: [
                {
                    url: 'generals/xl/xl.jiachong/chanyu1',
                    lang: '吾等同朝侍上，自当勠力共进。',//获得牌
                },
                {
                    url: 'generals/xl/xl.jiachong/chanyu2',
                    lang: '荐才举能，素为吾忠上之行也。',//获得牌
                },
                {
                    url: 'generals/xl/xl.jiachong/chanyu3',
                    lang: '圣朝以法行治，岂容汝屡次卖弄？',//打伤害结束阶段
                },
                {
                    url: 'generals/xl/xl.jiachong/chanyu4',
                    lang: '君独断专行，恐不合为臣之道啊。',//打伤害结束阶段
                },
            ],
        },
    },
});


export {};

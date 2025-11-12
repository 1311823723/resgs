sgs.GeneralSetting('chenshi', {
    title: '裨将可期',
    id: 'SHU117',
    designer: '绯瞳',
    cv: '未知',
    painter: '游漫美绘',
    script: '归零',
    death_audio: '丞相，丞相！是魏延指使我的！',
    skills: {
        ['chenshi.qingbei']: {
            name: '擎北',
            desc: '每轮开始时，你可以选择任意种花色令你本轮不能使用。当你使用一张手牌后，你摸X张牌（X为本轮〖擎北〗选择的花色数）。',
            desc2: '①一轮的第一个回合开始后❹，你可选择至少一种花色▶你于此轮内使用的对应的实体牌数为1的牌对应的实体牌不能是你以此法选择的花色的牌。\n②当牌使用结算结束后❸，若使用者为你且此牌对应的实体牌（曾）为你的一张手牌，你摸X张牌（X为你于此轮内因执行发动〖擎北①〗而选择的花色数）。',
            audios: [
                {
                    url: 'generals/chenshi/qingbei1',
                    lang: '待追上那司马懿，定教他没好果子吃！',
                },
                {
                    url: 'generals/chenshi/qingbei2',
                    lang: '身若不周，吾一人可作擎北之柱。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('wumiao.huangfusong', {
    title: '襄武翼汉',
    id: 'QUN054',
    prefix: '武',
    designer: '韩旭',
    cv: '杨祖淏',
    painter: '菲菲公主',
    script: '归零',
    image_url: 'generals/huangfusong/wumiao.huangfusong/image',
    death_url: 'generals/huangfusong/wumiao.huangfusong/death',
    death_audio: '心不忘忠，何为不安?',
    skills: {
        ['wumiao.huangfusong.chaozhen']: {
            name: '朝镇',
            desc: '准备阶段或当你进入濒死状态时，你可以从场上或牌堆中获得一张点数最小的牌。若你获得的是A，你回复1点体力且此技能本回合失效。',
            desc2: '',
            audios: [
                {
                    url: 'generals/huangfusong/wumiao.huangfusong/chaozhen1',
                    lang: '九州欲靖，未央待明，今甲光向日之时。',
                },
                {
                    url: 'generals/huangfusong/wumiao.huangfusong/chaozhen2',
                    lang: '身阻狂澜，手扶广厦，老臣此心如铁。',
                },
            ],
        },
        ['wumiao.huangfusong.lianjie']: {
            name: '连捷',
            desc: '当你使用手牌指定目标后，若此牌点数小于等于你其他手牌，则你可以将一名角色手牌中点数最小的一张牌放置于牌堆底（每回合每名角色限放置一次）。若如此做，你将手牌摸至体力上限，以此法摸的牌本回合无距离和次数限制。',
            desc2: '',
            audios: [
                {
                    url: 'generals/huangfusong/wumiao.huangfusong/lianjie1',
                    lang: '才战凉州罢，挥帜复河湟。',
                },
                {
                    url: 'generals/huangfusong/wumiao.huangfusong/lianjie2',
                    lang: '犯大汉天威者，虽远必诛!',
                },
            ],
        },
        ['wumiao.huangfusong.jiangxian']: {
            name: '将贤',
            desc: '限定技，出牌阶段，你可以令本回合使用因“连捷”摸的牌造成伤害时，此伤害+X（X为你本回合造成伤害的次数且至多为5）。若如此做，回合结束后失去“连捷”或“朝镇”。',
            desc2: '',
            audios: [
                {
                    url: 'generals/huangfusong/wumiao.huangfusong/jiangxian1',
                    lang: '将军生白发，兀自横刀，立马啸西风。',
                },
                {
                    url: 'generals/huangfusong/wumiao.huangfusong/jiangxian2',
                    lang: '兴戈止战，愿天下再无烽火。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wumiao.guanyu', {
    title: '义武千秋',
    id: 'SHU002',
    prefix: '武',
    designer: '韩旭',
    cv: '扬羽Miro',
    painter: '黠荧岛_小董',
    script: '归零',
    image_url: 'generals/guanyu/wumiao.guanyu/image',
    death_url: 'generals/guanyu/wumiao.guanyu/death',
    death_audio: '寻了兄长三弟一辈子，今日，便等兄弟来寻了。',
    skills: {
        ['wumiao.guanyu.juewu']: {
            name: '绝武',
            desc: '你点数为2的牌可当任意伤害牌或【<a href="出牌阶段，对至多两名两名角色使用，你对第一个目标角色造成1点雷电伤害并令其弃置一张牌，你对第二个目标角色造成1点雷电伤害并令其摸一张牌。"><b>水淹七军</b></a>】使用（每种牌名每回合限一次）。\n你从其他角色处获得的牌在你的手牌中时均视为点数2。',
            desc2: '①出牌阶段，你可使用对应的实体牌为你的一张点数为2且你于此回合内未以此法使用过的【杀】、伤害锦囊牌或【水淹七军】。\n◆若你因执行〖绝武①〗的效果而使用【杀】，你须声明是使用哪种【杀】且此【杀】计入限制的次数。你因执行〖绝武〗的效果而使用【杀】受到次数的限制。\n②你得到的其他角色区域里的牌的点数于你的手牌区里视为2。',
            audios: [
                {
                    url: 'generals/guanyu/wumiao.guanyu/juewu1',
                    lang: '可惜我这青龙偃月刀，竟要斩你这鼠辈！',
                },
                {
                    url: 'generals/guanyu/wumiao.guanyu/juewu2',
                    lang: '我自山峰而下，犹未见来人。',
                },
            ],
        },
        ['wumiao.guanyu.wuyou']: {
            name: '武佑',
            desc: '每名角色的出牌阶段限一次，其可以交给你一张手牌，然后你可以从五个随机非装备牌名中选择一个并交给其一张手牌。\n此牌视为你选择牌名的牌且无距离和次数限制。',
            desc2: '①出牌阶段限一次，你可选择一张手牌A▶系统随机选择五个各不相同且不为装备牌的牌名。你观看系统以此法选择的牌名并可选择这些牌名中的一个（特别地，若这些牌名中有【杀】，你观看随机一种【杀】）▷{牌A的牌名于你的手牌区里视为你以此法选择的牌名（特别地，若此牌名为【杀】，牌A为你以此法观看的种类）。你使用对应的实体牌为牌A的牌无距离关系的限制且无次数的限制。你使用的对应的实体牌为牌A的【杀】不计入限制的次数}。\n②一名其他角色的出牌阶段限一次，其可交给你一张手牌▶你可选择一张手牌A▷{系统随机选择五个各不相同且不为装备牌的牌名。你观看系统以此法选择的牌名并可选择这些牌名中的一个（特别地，若这些牌名中有【杀】，你观看随机一种【杀】）▷{你将牌A交给其。牌A的牌名于其手牌区里视为你以此法选择的牌名（特别地，若此牌名为【杀】，牌A为你以此法观看的种类）。其使用对应的实体牌为牌A的牌无距离关系的限制且无次数的限制。其使用的对应的实体牌为牌A的【杀】不计入限制的次数}。',
            audios: [
                {
                    url: 'generals/guanyu/wumiao.guanyu/wuyou1',
                    lang: '人惧则威，人信则义。',
                },
                {
                    url: 'generals/guanyu/wumiao.guanyu/wuyou2',
                    lang: '尚义之人，天必予惠。',
                },
            ],
        },
        ['wumiao.guanyu.yixian']: {
            name: '义贤',
            desc: '限定技，出牌阶段，你可以选择一项：\n1.获得场上所有装备牌；\n2.获得弃牌堆中所有装备牌。\n然后你可令被你获得牌的角色摸X张牌（X为该角色因此被你获得的牌数）并回复1点体力。',
            desc2: '限定技，出牌阶段，你可选择：1.{获得所有角色的装备区里的牌▶所有以此法失去装备区里的牌角色各{获得1枚“义”。你可令其摸X张牌（X为你以此法得到其牌的牌数）▷其回复1点体力} }；2.获得弃牌堆里的所有装备牌▶你获得1枚“义”。',
            audios: [
                {
                    url: 'generals/guanyu/wumiao.guanyu/yixian1',
                    lang: '春秋一万八千字，其以义为先。',
                },
                {
                    url: 'generals/guanyu/wumiao.guanyu/yixian2',
                    lang: '义驱千里长路，风起桃园芳菲。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('wumiao.zhugeliang', {
    title: '忠武良弼',
    id: 'SHU004',
    prefix: '武',
    designer: '韩旭',
    cv: '马洋',
    painter: '梦回唐朝',
    script: '归零',
    image_url: 'generals/zhugeliang/wumiao.zhugeliang/image',
    death_url: 'generals/zhugeliang/wumiao.zhugeliang/death',
    death_audio: '天下事，了犹未了，终以不了了之。',
    skills: {
        ['wumiao.zhugeliang.jincui']: {
            name: '尽瘁',
            desc: '锁定技，游戏开始时，你将手牌摸至7张。准备阶段，你的体力值调整为与牌堆中点数为7的游戏牌数量相等（至少为1），然后你观看牌堆顶X张牌，将这些牌以任意顺序放回牌堆顶或牌堆底（X为你的体力值）。',
            desc2: '①锁定技，游戏的第一个回合开始后❸，你将手牌补至七张。②锁定技，准备阶段开始时，你获得1枚“瘁”▶你将体力改为X（X=mid{牌堆里点数为7的牌数,你的体力上限,1}），你将牌堆顶的Y张牌扣置入处理区（对你可见）（Y为你的体力值），将其中任意数量的牌置于牌堆顶，将其余的牌置于牌堆底。',
            audios: [
                {
                    url: 'generals/zhugeliang/wumiao.zhugeliang/jincui1',
                    lang: '情寄三顾之恩，亮必继之以死。',
                },
                {
                    url: 'generals/zhugeliang/wumiao.zhugeliang/jincui2',
                    lang: '身负六尺之孤，臣当鞠躬尽瘁。',
                },
            ],
        },
        ['wumiao.zhugeliang.qingshi']: {
            name: '情势',
            desc: '当你于出牌阶段内使用一张牌时（每种牌名每回合限一次），若手牌中有同名牌，你可以选择一项：\n1.令此牌对其中一个目标造成的伤害值+1；\n2.令任意名其他角色各摸一张牌；\n3.摸三张牌，然后此技能本回合失效。',
            desc2: '当牌于出牌阶段内被使用时，若使用者为你且你于此回合内未于与此牌牌名相同的牌被使用时发动过此技能且你有与此牌牌名相同的手牌，你可选择：1.选择一个目标对应的角色并获得1枚“势”▶（→）当你因执行此牌的效果而对其造成伤害时❶，你令伤害值+1；2.选择至少一名其他角色并获得1枚“势”▶你令这些角色各摸一张牌；3.摸三张牌▶你的〖情势〗于此回合内无效。',
            audios: [
                {
                    url: 'generals/zhugeliang/wumiao.zhugeliang/qingshi1',
                    lang: '兵者，行霸道之势，彰王道之实。',
                },
                {
                    url: 'generals/zhugeliang/wumiao.zhugeliang/qingshi2',
                    lang: '将为军魂，可因势而袭，其有战无类。',
                },
            ],
        },
        ['wumiao.zhugeliang.zhizhe']: {
            name: '智哲',
            desc: '限定技，出牌阶段，你可以“复制”一张手牌，此牌因你使用或打出进入弃牌堆时，改为将此牌收回手牌且本回合不能再使用或打出。',
            desc2: '①限定技，出牌阶段，你可选择一张于此局游戏内未因执行与此技能同名的技能的消耗而被选择过的手牌▶你获得一张除游戏牌ID外所有信息均与此牌相同的牌（衍生牌）（称为“智哲”）。“智哲”的维系区域为你的手牌区与处理区。\n②当牌使用结算结束后❸，或牌打出结算结束后，若此牌对应的实体牌中有“智哲”，你获得此“智哲”▶你于此回合内使用或打出的牌对应的所有实体牌均不能是“智哲”。',
            audios: [
                {
                    url: 'generals/zhugeliang/wumiao.zhugeliang/zhizhe1',
                    lang: '轻舟载浊酒，此去，我欲借箭十万。',
                },
                {
                    url: 'generals/zhugeliang/wumiao.zhugeliang/zhizhe2',
                    lang: '主公有多大胆略，亮便有多少谋略。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('wumiao.luxun', {
    title: '释武怀儒',
    id: 'WU007',
    prefix: '武',
    designer: '韩旭',
    cv: 'LXH(凌晨)',
    painter: '小新',
    script: '归零',
    image_url: 'generals/luxun/wumiao.luxun/image',
    death_url: 'generals/luxun/wumiao.luxun/death',
    death_audio: '此生清白，不为浊泥所染。',
    skills: {
        ['wumiao.luxun.xiongmu']: {
            name: '雄幕',
            desc: '每轮开始时，你可以将手牌摸至体力上限，然后将任意张牌洗入牌堆，从牌堆或弃牌堆中获得等量的点数为8的牌（这些牌本轮不计入你的手牌上限）。\n当你每回合第一次受到伤害时，若你的手牌数不大于体力值，此伤害-1。',
            desc2: '①一轮的第一个回合开始后❹，你可将手牌补至X张（X为你的体力上限）▶你可将至少一张牌随机置入牌堆▷你随机获得牌堆或弃牌堆里的等量的点数为8的牌（于此轮内均不计入手牌上限）。②当你受到伤害时❸，若你于当前回合内发动过此技能的次数小于1且你于当前回合内未受到过伤害且你的手牌数不大于你的体力值，你令伤害值-1。',
            audios: [
                {
                    url: 'generals/luxun/wumiao.luxun/xiongmu1',
                    lang: '明公彀中藏龙卧虎，放之海内皆可称贤。',
                },
                {
                    url: 'generals/luxun/wumiao.luxun/xiongmu2',
                    lang: '步步为营者，定无后顾之虞。',
                },
            ],
        },
        ['wumiao.luxun.zhangcai']: {
            name: '彰才',
            desc: '当你使用或打出点数为8的牌时，你可以摸X张牌（X为你的手牌中点数为8的牌数且至少为1）。',
            desc2: '当牌被使用/打出时，若使用/打出者为你且此牌的点数为8，你可摸X张牌（X=max{你的点数为8的手牌数,1}）。',
            audios: [
                {
                    url: 'generals/luxun/wumiao.luxun/zhangcai1',
                    lang: '今提墨笔绘乾坤，湖海添色山永春。',
                },
                {
                    url: 'generals/luxun/wumiao.luxun/zhangcai2',
                    lang: '手提玉剑斥千军，昔日锦鲤化金龙。',
                },
            ],
        },
        ['wumiao.luxun.ruxian']: {
            name: '儒贤',
            desc: '限定技，出牌阶段，你可以令“彰才”改为所有点数均可触发摸牌直到你的下回合开始。',
            desc2: '限定技，出牌阶段，你可获得1枚“贤”▶你的〖彰才〗于你的下回合开始之前改为{ 当牌被使用/打出时，若使用/打出者为你，你可摸X张牌（X=max{你的点数与此牌相同的手牌数,1}） }。',
            audios: [
                {
                    url: 'generals/luxun/wumiao.luxun/ruxian1',
                    lang: '儒道尚仁而有礼，贤者知命而独悟。',
                },
                {
                    url: 'generals/luxun/wumiao.luxun/ruxian2',
                    lang: '儒门有言，仁为己任，此生不负孔孟之礼。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wumiao.lukang', {
    title: '桢武熙朝',
    id: 'WU019',
    prefix: '武',
    designer: '韩旭',
    cv: '戴超行',
    painter: '未知',
    script: '归零',
    image_url: 'generals/lukang/wumiao.lukang/image',
    death_url: 'generals/lukang/wumiao.lukang/death',
    death_audio: '父亲，吾已尽力了……',
    skills: {
        ['wumiao.lukang.shenduan']: {
            name: '审断',
            desc: '当你拼点时，你可以弃置一张牌，然后用牌堆中点数最大的牌拼点。\n当一名角色拼点后，你与本次用K拼点的角色各摸一张牌堆中点数最小的牌，赢的角色将其拼点牌置于牌堆底。',
            desc2: '',
            audios: [
                {
                    url: 'generals/lukang/wumiao.lukang/shenduan1',
                    lang: '思胜先虑败，欲攻先筑围。',
                },
                {
                    url: 'generals/lukang/wumiao.lukang/shenduan2',
                    lang: '今，已别无他法，速行勿疑。',
                },
            ],
        },
        ['wumiao.lukang.kegou']: {
            name: '克构',
            desc: '出牌阶段限一次或你于回合外使用或打出过牌的回合结束时，你可以与一名其他角色拼点。\n若你赢，你获得牌堆中X个点数最小的牌各一张(X为拼点牌点数的差值且最多为3)；\n若你没赢，其视为对你使用一张【杀】，你可以继续拼点并重复上述效果。',
            desc2: '',
            audios: [
                {
                    url: 'generals/lukang/wumiao.lukang/kegou1',
                    lang: '将抱必死之心，则麾下虎贲无往而不利。',
                },
                {
                    url: 'generals/lukang/wumiao.lukang/kegou2',
                    lang: '卫我大吴之战，就在今日得胜！',
                },
            ],
        },
        ['wumiao.lukang.dixian']: {
            name: '砥贤',
            desc: '限定技，出牌阶段，你可以选择一个点数。\n若牌堆中所有的牌均大于等于此点数，你摸此点数张牌，且本局游戏你使用小于等于此点数的牌无距离和次数限制。\n若牌堆中有牌小于此点数，你获得所有牌堆和弃牌堆中点数为K的牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/lukang/wumiao.lukang/dixian1',
                    lang: '绝境奋勇，以三尺之命，铸破军之势。',
                },
                {
                    url: 'generals/lukang/wumiao.lukang/dixian2',
                    lang: '山穷水尽，幸继父之智，得良计不穷。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('tenmou.dengai', {
    title: '奇峰厄川',
    id: 'WEI015',
    prefix: '谋',
    designer: '未知',
    cv: '未知',
    painter: '黯荧岛工作室',
    script: '归零',
    image_url: 'generals/dengai/tenmou.dengai/image',
    death_url: 'generals/dengai/tenmou.dengai/death',
    death_audio: '此处，名三造亭。',
    skills: {
        ['tenmou.dengai.zhouxi']: {
            name: '骤袭',
            desc: '出牌阶段限一次，你可以弃置所有当前不能指定其他角色为目标的手牌，然后依次选择弃牌数项：\n1.本回合与其他角色的距离-X；\n2.视为对至多X名角色使用一张【顺手牵羊】；\n3.视为对至多X名角色使用一张【杀】（X为此选项被选择的次序）。\n若你执行了所有选项，此技能视为未发动过。',
            desc2: '',
            audios: [
                {
                    url: 'generals/dengai/tenmou.dengai/zhouxi1',
                    lang: '不战胜，毋宁死。',
                },
                {
                    url: 'generals/dengai/tenmou.dengai/zhouxi2',
                    lang: '疾风卷赤帜，山雨摧危楼。',
                },
            ],
        },
        ['tenmou.dengai.shijin']: {
            name: '恃矜',
            desc: '当你使用或打出点数为8的牌时，你可以摸X张牌（X为你的手牌中点数为8的牌数且至少为1）。',
            desc2: '',
            audios: [
                {
                    url: 'generals/dengai/tenmou.dengai/shijin1',
                    lang: '哈哈哈哈，灭国擒主之功，古来几人？',
                },
                {
                    url: 'generals/dengai/tenmou.dengai/shijin2',
                    lang: '天下鼎立久矣，今吾折其一足！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xing.caoren', {
    title: '伏波四方',
    id: 'WEI011',
    prefix: '星',
    designer: '未知',
    cv: '王教授就是王宇航',
    painter: '君恒文化',
    script: '归零',
    image_url: 'generals/caoren/xing.caoren/image',
    death_url: 'generals/caoren/xing.caoren/death',
    death_audio: '濡须之败，此生之耻。',
    skills: {
        ['xing.caoren.sujun']: {
            name: '肃军',
            desc: '当你使用牌时，若你手牌中基本牌与非基本牌的数量相等，你可以摸两张牌。',
            desc2: '当牌被使用时，若使用者为你且你手牌区里的基本牌数等于不为基本牌的牌数，你可摸两张牌。',
            audios: [
                {
                    url: 'generals/caoren/xing.caoren/sujun1',
                    lang: '将为军魂，需以身作则。',
                },
                {
                    url: 'generals/caoren/xing.caoren/sujun2',
                    lang: '整肃三军，可育虎贲。',
                },
            ],
        },
        ['xing.caoren.lifeng']: {
            name: '砺锋',
            desc: '你可以将一张本回合所有角色均未使用过的颜色的手牌当不计入次数的【杀】或【无懈可击】使用。',
            desc2: '当你需要使用【杀】/【无懈可击】时❸，你可使用对应的实体牌为你的一张不为{于此回合内被使用过的所有牌的颜色}的手牌的普【杀】/普【无懈可击】。\n◆你因执行〖砺锋〗的效果而使用的【杀】不计入限制的次数。',
            audios: [
                {
                    url: 'generals/caoren/xing.caoren/lifeng1',
                    lang: '锋出百砺，健卒亦如是。',
                },
                {
                    url: 'generals/caoren/xing.caoren/lifeng2',
                    lang: '强军者，必校之以三九，练之三伏。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('sunchen', {
    title: '凶竖盈溢',
    id: 'WU122',
    designer: '朔方的雪',
    cv: '云中亭曲',
    painter: '君恒文化',
    script: '归零',
    death_audio: '臣家火起，请离席救之。',
    skills: {
        ['sunchen.zigu']: {
            name: '自固',
            desc: '出牌阶段限一次，你可以弃置一张牌，然后获得场上一张装备牌。若你未因此获得其他角色的牌，你摸一张牌。',
            desc2: '出牌阶段限一次，你可弃置一张牌并选择一名角色▶你获得其装备区里的一张牌。若你此次未以此法得到其他角色的牌，你摸一张牌。',
            audios: [
                {
                    url: 'generals/sunchen/zigu1',
                    lang: '卿有成材良木，可妆吾家江山。',
                },
                {
                    url: 'generals/sunchen/zigu2',
                    lang: '吾好锦衣玉食，卿家可愿割爱否？',
                },
            ],
        },
        ['sunchen.zuowei']: {
            name: '作威',
            desc: '当你于回合内使用牌时，若你的手牌数：\n大于X，你可以令此牌不能被响应；\n等于X，你可以对一名其他角色造成1点伤害；\n小于X，你可以摸两张牌，然后本回合此选项失效（X为你装备区里牌的数量且至少为1）。',
            desc2: '当牌于回合内被使用时，若使用者为你且你的手牌数：大于X，你可令所有角色均不能响应此牌；等于X，你可选择一名其他角色并对其造成1点普通伤害；小于X且你于此回合内未因执行此技能的效果而得到过牌，你可摸两张牌。（X=max{你装备区里的牌数,1}）',
            audios: [
                {
                    url: 'generals/sunchen/zuowei1',
                    lang: '不顺我意者，当填在野之壑。',
                },
                {
                    url: 'generals/sunchen/zuowei2',
                    lang: '吾令不从者，当膏霜锋之锷。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('xizhicai', {
    title: '负俗的夭才',
    id: 'WEI055',
    designer: '荼蘼',
    cv: 'REAL-Jason(曹真）',
    painter: '眉毛子',
    script: '归零',
    death_audio: '臣家火起，请离席救之。',
    skills: {
        ['xizhicai.tiandu']: {
            name: '天妒',
            desc: '当你的判定牌生效后，你可以获得此牌。',
            desc2: '当你进行的判定结果确定后❷，你可获得判定牌。',
            audios: [
                {
                    url: 'generals/xizhicai/tiandu1',
                    lang: '既是如此……',
                },
                {
                    url: 'generals/xizhicai/tiandu2',
                    lang: '天意不可逆。',
                },
            ],
        },
        ['xizhicai.xianfu']: {
            name: '先辅',
            desc: '锁定技，游戏开始时，你选择一名其他角色，当其受到伤害后，若其存活，你受到等量的无来源普通伤害，当其回复体力后，你回复等量的体力。',
            desc2: '锁定技，游戏的第一个回合开始后❸，你令一名其他角色（对所有其他角色均不可见）获得1枚“弼”▶（→）当其受到伤害后，若其存活，你受到X点无来源的普通伤害（X为其此次受到的伤害的伤害值）；当其回复体力后，你回复Y点体力（Y为其此次回复的体力点数）。',
            audios: [
                {
                    url: 'generals/xizhicai/xianfu1',
                    lang: '辅佐明君，从一而终。',
                },
                {
                    url: 'generals/xizhicai/xianfu2',
                    lang: '吾于此生，竭尽所能。',
                },
                {
                    url: 'generals/xizhicai/xianfu3',
                    lang: '春蚕至死，蜡炬成灰。',
                },
                {
                    url: 'generals/xizhicai/xianfu4',
                    lang: '愿为主公，尽我所能。',
                },
                {
                    url: 'generals/xizhicai/xianfu5',
                    lang: '赠人玫瑰，手有余香。	',
                },
                {
                    url: 'generals/xizhicai/xianfu6',
                    lang: '主公之幸，我之幸也。',
                },
            ],
        },
        ['xizhicai.chouce']: {
            name: '筹策',
            desc: '当你受到1点伤害后，你可以判定，若结果为：黑色，你弃置一名角色区域里的一张牌；红色，你选择一名角色，其摸一张牌，若其是〖先辅〗选择的角色，改为其摸两张牌。',
            desc2: '当你受到1点伤害后，你可判定▶若结果为：黑色，你弃置一名角色的区域里的一张牌；红色，{你选择：1.令一名没有“弼”的角色摸一张牌；2. 令一名有“弼”的角色摸两张牌}。',
            audios: [
                {
                    url: 'generals/xizhicai/chouce1',
                    lang: '一筹一划，一策一略。',
                },
                {
                    url: 'generals/xizhicai/chouce2',
                    lang: '主公之忧，吾之所思也。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('shamoke', {
    title: '五溪蛮王',
    id: 'SHU020',
    designer: '韩旭',
    cv: '冷泉夜月',
    painter: '张帅',
    script: '归零',
    image_url: 'generals/shamoke/shamoke/image',
    death_url: 'generals/shamoke/shamoke/death',
    death_audio: '啊，我竟然会……',
    skills: {
        ['shamoke.jili']: {
            name: '蒺藜',
            desc: '当你于一回合内使用或打出第X张牌时，你可以摸X张牌。(X为你的攻击范围)',
            desc2: '当牌被使用/打出时，若使用/打出者为你且你于当前回合内使用与打出过的牌数之和为X，你可摸X张牌（X为你的攻击范围）。',
            audios: [
                {
                    url: 'generals/shamoke/shamoke/jili1',
                    lang: '我乃五溪蛮王，威震数郡！',
                },
                {
                    url: 'generals/shamoke/shamoke/jili2',
                    lang: '善使双弓，好不威风！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('mateng', {
    title: '驰骋西陲',
    id: 'QUN013',
    designer: '淬毒',
    cv: '龚韶华',
    painter: '君恒文化',
    script: '归零',
    image_url: 'generals/mateng/mateng/image',
    death_audio: '儿子，为爹报仇啊……',
    skills: {
        ['mateng.mashu']: {
            name: '马术',
            desc: '锁定技，你计算与其他角色的距离-1。',
            desc2: '锁定技，你至其他角色的距离-1。',
            audios: [],
        },
        ['mateng.xiongyi']: {
            name: '雄异',
            desc: '限定技，出牌阶段，你可以与一名其他角色各摸三张牌，然后若你的体力值全场唯一最小，你回复1点体力。当你进入濒死状态被救回后，此技能视为未发动过，且删除“回复体力”的效果。',
            desc2: '',
            audios: [
                {
                    url: 'generals/mateng/xiongyi1',
                    lang: '弟兄们，我们的机会来啦！',
                },
                {
                    url: 'generals/mateng/xiongyi2',
                    lang: '此时不战，更待何时！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('tianfeng', {
    title: '河北瑰杰',
    id: 'QUN016',
    designer: '淬毒',
    cv: '龚韶华',
    painter: '君恒文化',
    script: '归零',
    image_url: 'generals/tianfeng/tianfeng/image',
    death_audio: '不纳吾言而反诛吾心，奈何奈何……',
    skills: {
        ['tianfeng.sijian']: {
            name: '死谏',
            desc: '当你失去最后的手牌时，你可以弃置一名其他角色的一张牌。',
            desc2: '当你失去手牌后❷，若你没有手牌，你可弃置一名其他角色的一张牌。',
            audios: [
                {
                    url: 'generals/tianfeng/sijian1',
                    lang: '忠言逆耳啊！！',
                },
                {
                    url: 'generals/tianfeng/sijian2',
                    lang: '且听我最后一言！',
                },
            ],
        },
        ['tianfeng.suishi']: {
            name: '随势',
            desc: '锁定技，当其他角色进入濒死状态时，若伤害来源与你势力相同，你摸一张牌；\n当其他角色死亡时，若其与你势力相同，你弃置至少一张手牌。',
            desc2: '①锁定技，当其他角色因受到伤害而进入濒死状态时，若来源与你势力相同，你摸一张牌。②锁定技，当其他角色死亡时，若其与你势力相同，你弃置至少一张手牌。',
            audios: [
                {
                    url: 'generals/tianfeng/suishi1',
                    lang: '一损俱损……',
                },
                {
                    url: 'generals/tianfeng/suishi2',
                    lang: '一荣俱荣！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('panfeng', {
    title: '联军上将',
    id: 'QUN017',
    designer: '韩旭',
    cv: '龚韶华',
    painter: '游歌',
    script: '归零',
    image_url: 'generals/panfeng/panfeng/image',
    death_url: 'generals/panfeng/panfeng/death',
    death_audio: '来者……可是魔将……',
    skills: {
        ['panfeng.kuangfu']: {
            name: '狂斧',
            desc: '出牌阶段限一次，你可以弃置场上的一张装备牌，视为使用一张【杀】（此【杀】无距离和次数限制）。若你弃置的不是你的牌且此【杀】未造成伤害，你弃置两张手牌；若弃置的是你的牌且此【杀】造成伤害，你摸两张牌。',
            desc2: '出牌阶段限一次，你可弃置你/一名其他角色装备区里的一张牌并选择一名是你使用无对应的实体牌的普【杀】的合法目标的角色▶你对其使用无对应的实体牌的普【杀】→当此【杀】的使用结算结束后❷，若此【杀】造成过伤害/未造成过伤害，你摸两张牌/弃置两张手牌。',
            audios: [
                {
                    url: 'generals/panfeng/panfeng/kuangfu1',
                    lang: '你可接得住我一斧？',
                },
                {
                    url: 'generals/panfeng/panfeng/kuangfu2',
                    lang: '大斧到处，片甲不留！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('caoang', {
    title: '取义成仁',
    id: 'WEI049',
    designer: '韩旭',
    cv: '未知',
    painter: 'Zero',
    script: '归零',
    death_audio: '典将军，还是你赢了……',
    skills: {
        ['caoang.kangkai']: {
            name: '慷忾',
            desc: '当一名角色成为【杀】的目标后，若你与其的距离为1以内，你可以摸一张牌，然后交给其一张牌并展示之。若此牌为装备牌，其可以使用之。',
            desc2: '当一名角色成为【杀】的目标后，若你与其的距离为1以内，你可以摸一张牌▶交给其一张牌并展示之。若此牌为装备牌，其可立即使用该牌当一名角色成为【杀】的目标后，若你至此目标对应的角色的距离小于2，你可摸一张牌▶若该角色不为你，你展示一张牌，将你以此法展示的牌交给其。其可使用对应的实体牌为你以此法交给其的牌且与你以此法交给其的牌牌名相同的装备牌。',
            audios: [
                {
                    url: 'generals/caoang/kangkai1',
                    lang: '典将军，比比看谁杀敌更多！',
                },
                {
                    url: 'generals/caoang/kangkai2',
                    lang: '父亲快走，有我殿后！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('dongyun', {
    title: '骨鲠良相',
    id: 'SHU048',
    designer: '未知',
    cv: '小思无邪强',
    painter: '玖等仁品',
    script: '归零',
    death_audio: '大汉，要亡于宦官之手了。',

    skills: {
        ['dongyun.bingzheng']: {
            name: '秉正',
            desc: '出牌阶段结束时，你可以令手牌数不等于体力值的一名角色弃置一张手牌或摸一张牌。然后若其手牌数等于体力值，你摸一张牌，且可以交给其一张牌。',
            desc2: '出牌阶段结束时，你可选择：{1.令一名手牌数不等于体力值的角色弃置一张手牌；2.令一名手牌数不等于体力值的角色摸一张牌}▶若其手牌数等于其体力值：{你摸一张牌，可将一张牌交给该角色}。',
            audios: [
                {
                    url: 'generals/dongyun/bingzheng1',
                    lang: '自古，就是邪不胜正！',
                },
                {
                    url: 'generals/dongyun/bingzheng2',
                    lang: '主公面前，岂容小人搬弄是非！',
                },
            ],
        },
        ['dongyun.sheyan']: {
            name: '舍宴',
            desc: '当你成为不为【借刀杀人】的普通锦囊牌的目标时，你可以为此牌增加或减少一个目标（目标数至少为1且以此法增加的目标无距离限制）。',
            desc2: '当你成为不为【借刀杀人】的普通锦囊牌的目标时，若此牌的目标数：为1，你可令一名角色也成为此牌的目标（无距离关系的限制）；大于1，你可选择：{1.令一名角色也成为此牌的目标（无距离关系的限制）；2.取消一个目标}。\n◆若此牌为牌面信息中的“使用目标”为“你”的牌，你因选择第一项而进行的合法性检测的规则中，由此牌的牌面信息中的“使用目标”产生的规则改为“其他角色”。',
            audios: [
                {
                    url: 'generals/dongyun/sheyan1',
                    lang: '还是改日吧。',
                },
                {
                    url: 'generals/dongyun/sheyan2',
                    lang: '公事繁忙，宴席不去也罢。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('mizhu', {
    title: '挥金追义',
    id: 'SHU046',
    designer: '千幻',
    cv: '钟健_JJ',
    painter: '瞎子Ghe',
    script: '归零',
    death_audio: '劣弟背主，我之罪也。',

    skills: {
        ['mizhu.ziyuan']: {
            name: '资援',
            desc: '出牌阶段限一次，你可以将任意张点数之和为13的手牌交给一名其他角色，然后该角色回复1点体力。',
            desc2: '出牌阶段限一次，你可将至少一张点数之和为13的手牌交给一名角色▶其回复1点体力。',
            audios: [
                {
                    url: 'generals/mizhu/ziyuan1',
                    lang: '区区薄礼，万望使君笑纳。',
                },
                {
                    url: 'generals/mizhu/ziyuan2',
                    lang: '雪中送炭，以解君愁。',
                },
            ],
        },
        ['mizhu.jugu']: {
            name: '巨贾',
            desc: '锁定技，你的手牌上限+X；游戏开始时，你摸X张牌（X为你的体力上限）。',
            desc2: '①锁定技，游戏的第一个回合开始后❸，你摸X张牌（X为你的体力上限）。\n②锁定技，你的手牌上限+X（X为你的体力上限）。',
            audios: [
                {
                    url: 'generals/mizhu/jugu1',
                    lang: '君子爱财，取之有道。',
                },
                {
                    url: 'generals/mizhu/jugu2',
                    lang: '钱？要多少有多少。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wz.mizhu', {
    title: '挥金追义',
    id: 'SHU046',
    designer: '千幻',
    prefix: '竞',
    cv: '钟健_JJ',
    painter: '瞎子Ghe',
    script: '归零',
    death_audio: '劣弟背主，我之罪也。',

    skills: {
        ['wz.mizhu.ziyuan']: {
            name: '资援',
            desc: '出牌阶段限一次，你可以展示任意张点数之和为13的手牌并交给一名其他角色，令其回复1点体力。',
            desc2: '出牌阶段限一次，你可将至少一张点数之和为13的手牌交给一名角色▶其回复1点体力。',
            audios: [
                {
                    url: 'generals/mizhu/ziyuan1',
                    lang: '区区薄礼，万望使君笑纳。',
                },
                {
                    url: 'generals/mizhu/ziyuan2',
                    lang: '雪中送炭，以解君愁。',
                },
            ],
        },
        ['wz.mizhu.jugu']: {
            name: '巨贾',
            desc: '锁定技，你的手牌上限+X；游戏开始时，你摸X张牌（X为你的体力上限）。',
            desc2: '①锁定技，游戏的第一个回合开始后❸，你摸X张牌（X为你的体力上限）。\n②锁定技，你的手牌上限+X（X为你的体力上限）。',
            audios: [
                {
                    url: 'generals/mizhu/jugu1',
                    lang: '君子爱财，取之有道。',
                },
                {
                    url: 'generals/mizhu/jugu2',
                    lang: '钱？要多少有多少。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('maliang', {
    title: '白眉智士',
    id: 'SHU043',
    designer: '韩旭',
    cv: '马洋',
    painter: 'LiuHeng',
    script: '归零',
    death_audio: '我的使命完成了吗……',

    skills: {
        ['maliang.zishu']: {
            name: '自书',
            desc: '锁定技，其他角色的回合结束后，你将本回合获得的牌置入弃牌堆；当你于回合内不因此技能获得牌时，你摸一张牌。',
            desc2: '①锁定技，其他角色的回合结束前❶，你将手牌区里所有的你于此回合内得到过的牌置入弃牌堆。②锁定技，当你于回合内并非因你发动此技能而得到牌后❷，你摸一张牌。',
            audios: [
                {
                    url: 'generals/maliang/zishu1',
                    lang: '慢着，让我来！',
                },
                {
                    url: 'generals/maliang/zishu2',
                    lang: '身外之物，不要也罢！',
                },
            ],
        },
        ['maliang.yingyuan']: {
            name: '应援',
            desc: '当你于回合内使用的基本牌或普通锦囊牌结算结束后，你可以将之交给一名其他角色（每种牌名每回合限一次）。',
            desc2: '当基本牌或普通锦囊牌于你的回合内使用结算结束后❸，若使用者为你且你于此回合内未发动过此技能将与此牌牌名相同的牌对应的所有实体牌交给过其他角色，你可将此牌对应的所有实体牌交给一名其他角色。',
            audios: [
                {
                    url: 'generals/maliang/yingyuan1',
                    lang: '好牌只用一次怎么够？',
                },
                {
                    url: 'generals/maliang/yingyuan2',
                    lang: '接好嘞！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wz.maliang', {
    title: '白眉智士',
    id: 'SHU043',
    designer: '韩旭',
    prefix: '竞',
    cv: '马洋',
    painter: 'LiuHeng',
    script: '归零',
    death_audio: '我的使命完成了吗……',

    skills: {
        ['wz.maliang.zishu']: {
            name: '自书',
            desc: '锁定技，当你于回合内非因此法而获得牌后，你摸一张牌；其他角色的结束阶段，你将手牌中本回合获得的所有牌置入弃牌堆。',
            desc2: '①锁定技，其他角色的回合结束前❶，你将手牌区里所有的你于此回合内得到过的牌置入弃牌堆。②锁定技，当你于回合内并非因你发动此技能而得到牌后❷，你摸一张牌。',
            audios: [
                {
                    url: 'generals/maliang/zishu1',
                    lang: '慢着，让我来！',
                },
                {
                    url: 'generals/maliang/zishu2',
                    lang: '身外之物，不要也罢！',
                },
            ],
        },
        ['wz.maliang.yingyuan']: {
            name: '应援',
            desc: '当你于回合内使用的基本牌或普通锦囊牌结算结束后，你可以将之交给一名其他角色（每种类别每回合限一次）。',
            desc2: '当基本牌或普通锦囊牌于你的回合内使用结算结束后❸，若使用者为你且你于此回合内未发动过此技能将与此牌类别相同的牌对应的所有实体牌交给过其他角色，你可将此牌对应的所有实体牌交给一名其他角色。',
            audios: [
                {
                    url: 'generals/maliang/yingyuan1',
                    lang: '好牌只用一次怎么够？',
                },
                {
                    url: 'generals/maliang/yingyuan2',
                    lang: '接好嘞！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('sp.pangtong', {
    title: '南州士冠',
    id: 'WU051',
    designer: 'Loun老萌',
    prefix: 'SP',
    cv: 'Aaron_Bo',
    painter: '兴游',
    script: '归零',
    image_url: 'generals/pangtong/sp.pangtong/image',
    death_url: 'generals/pangtong/sp.pangtong/death',
    death_audio: '我终究……不得东吴赏识。',

    skills: {
        ['sp.pangtong.guolun']: {
            name: '过论',
            desc: '出牌阶段限一次，你可以展示一名其他角色的一张手牌。若如此做，你可以展示一张牌交换之，然后令展示牌点数较小的角色摸一张牌。',
            desc2: '出牌阶段限一次，你可展示一名其他角色的一张手牌A▶你可展示一张牌B。若A的点数：小于B的点数，{你与其交换这两张牌。其摸一张牌}；大于B的点数，{你与其交换这两张牌。你摸一张牌}；等于B的点数，你与其交换这两张牌。',
            audios: [
                {
                    url: 'generals/pangtong/sp.pangtong/guolun1',
                    lang: '品过是非，讨评好坏。',
                },
                {
                    url: 'generals/pangtong/sp.pangtong/guolun2',
                    lang: '若有天下太平时，必讨四海之内才。',
                },
            ],
        },
        ['sp.pangtong.songsang']: {
            name: '送丧',
            desc: '限定技，当其他角色死亡时，若你已受伤，你可以回复1点体力；若你未受伤，你可以加1点体力上限。若如此做，你获得〖展骥〗。',
            desc2: '限定技，当其他角色死亡时，若你：{已受伤，你可回复1点体力；未受伤，你可加1点体力上限}▶你获得〖展骥〗。',
            audios: [
                {
                    url: 'generals/pangtong/sp.pangtong/songsang1',
                    lang: '送丧至东吴，使命已完。',
                },
                {
                    url: 'generals/pangtong/sp.pangtong/songsang2',
                    lang: '送丧虽至，吾与孝则得相交。',
                },
            ],
        },
        ['sp.pangtong.zhanji']: {
            name: '展骥',
            desc: '锁定技，当你于出牌阶段内不因此技能而摸牌后，你摸一张牌。',
            desc2: '锁定技，当你于出牌阶段内因摸牌且并非因发动此技能而得到牌后❷，你摸一张牌。',
            audios: [
                {
                    url: 'generals/pangtong/sp.pangtong/zhanji1',
                    lang: '功曹之恩，吾必有展骥之机。',
                },
                {
                    url: 'generals/pangtong/sp.pangtong/zhanji2',
                    lang: '公瑾安全至吴，心安之。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhoufang', {
    title: '下发载义',
    id: 'WU053',
    designer: '千幻&半缘修道',
    cv: '贾志超',
    painter: '黑白画谱',
    script: '归零',
    death_audio: '功亏一篑，功亏一篑啊。',

    skills: {
        ['zhoufang.duanfa']: {
            name: '断发',
            desc: '出牌阶段，你可以弃置任意张黑色牌，然后摸等量的牌（你每阶段以此法弃置的牌数之和不能大于体力上限）。',
            desc2: '出牌阶段，你可弃置至多X张牌（X=你的体力上限-你于此阶段内以此法弃置过的牌数）▶你摸等量的牌。',
            audios: [
                {
                    url: 'generals/zhoufang/duanfa1',
                    lang: '身体发肤，受之父母。',
                },
                {
                    url: 'generals/zhoufang/duanfa2',
                    lang: '今断发以明志，尚不可证吾之心意？',
                },
            ],
        },
        ['zhoufang.youdi']: {
            name: '诱敌',
            desc: '结束阶段，你可以令一名其他角色弃置你一张手牌，若弃置的牌不为黑色，你摸一张牌；若为【杀】，你获得其一张牌。',
            desc2: '结束阶段开始时，你可令一名其他角色弃置你的一张手牌▶若其以此法弃置的牌不为黑色，你摸一张牌。若其以此法弃置的牌不为【杀】，你获得其一张牌。',
            audios: [
                {
                    url: 'generals/zhoufang/youdi1',
                    lang: '东吴已容不下我，愿降以保周全。',
                },
                {
                    url: 'generals/zhoufang/youdi2',
                    lang: '笺书七条，足以表我归降之心。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('fuwan', {
    title: '沉毅的国丈',
    id: 'QUN039',
    designer: '嘉言懿行',
    cv: '未知',
    painter: '游漫美绘',
    script: '归零',
    death_audio: '后会有期……',

    skills: {
        ['fuwan.moukui']: {
            name: '谋溃',
            desc: '当你使用【杀】指定目标后，你可以选择一项：\n1.摸一张牌；\n2.弃置其中一名目标角色的一张牌。\n背水：若此【杀】被无效或抵消时，该角色弃置你一张牌。',
            desc2: '当【杀】指定第一个目标后，若使用者为你，你可选择：1.摸一张牌▶你获得1枚“谋溃”；2.弃置其中一个目标对应的角色的一张牌▶你获得1枚“谋溃”；3.摸一张牌▶{你弃置其中一个目标对应的角色的一张牌→当此【杀】被其使用的【闪】抵消后，或当对其无效的【杀】对其使用结算结束时[4]，你令其弃置你的一张牌}。',
            audios: [
                {
                    url: 'generals/fuwan/moukui1',
                    lang: '你的死期到了。',
                },
                {
                    url: 'generals/fuwan/moukui2',
                    lang: '同归于尽吧。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('liuxie', {
    title: '受困天子',
    id: 'QUN040',
    designer: '韩旭',
    cv: '未知',
    painter: 'LiuHeng',
    script: '归零',
    death_audio: '为什么，不把复兴汉室的权力交给我……',

    skills: {
        ['liuxie.tianming']: {
            name: '天命',
            desc: '当你成为【杀】的目标后，你可以弃置两张牌（不足则全弃，无牌则不弃）并摸两张牌，然后若全场体力值唯一最大的角色不为你，其也可以如此做。',
            desc2: '当你成为【杀】的目标后，若你能弃置的牌数：{大于0，你可弃置X张牌（X=min{你能弃置的牌数,2}）▶你摸两张牌；为0，你可摸两张牌▶你获得1枚“命”}。若体力值最大的角色仅有一名且不为你且其能弃置的牌数：大于0，其可弃置Y张牌（Y=min{其能弃置的牌数,2}）▷其摸两张牌；为0，其可摸两张牌。',
            audios: [
                {
                    url: 'generals/liuxie/tianming1',
                    lang: '朕乃大汉皇帝，天命之子！',
                },
                {
                    url: 'generals/liuxie/tianming2',
                    lang: '皇汉国祚，千年不息！',
                },
            ],
        },
        ['liuxie.mizhao']: {
            name: '密诏',
            desc: '出牌阶段限一次，你可以将所有手牌交给一名其他角色，然后令其与你选择的另一名其他角色拼点，拼点赢的角色视为对拼点没赢的角色使用一张【杀】。',
            desc2: '出牌阶段限一次，你可将所有手牌交给一名角色▶其与你选择的除其外的一名其他角色拼点。拼点赢的角色对拼点未赢的角色使用无对应的实体牌的普【杀】。',
            audios: [
                {
                    url: 'generals/liuxie/mizhao1',
                    lang: '爱卿世受皇恩，堪此重任。',
                },
                {
                    url: 'generals/liuxie/mizhao2',
                    lang: '此诏事关重大，切记小心行事。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('liuqi', {
    title: '居外而安',
    id: 'QUN072',
    designer: '千幻',
    cv: '戴超行',
    painter: 'NOVART',
    script: '归零',
    death_audio: '父亲，孩儿来见你了。',

    skills: {
        ['liuqi.wenji']: {
            name: '问计',
            desc: '出牌阶段开始时，你可以令一名其他角色交给你一张牌，你本回合使用与此牌同名的牌不能被其他角色响应。',
            desc2: '出牌阶段开始时，你可令一名其他角色选择其一张牌▶系统记录此牌的原始牌名。其将此牌（正面朝上移动）交给你→当牌于此回合内被使用时，若使用者为你且与系统以此法记录的牌名相同，你令其他角色不能响应此牌。',
            audios: [
                {
                    url: 'generals/liuqi/wenji1',
                    lang: '言出子口，入于吾耳，可以言未？',
                },
                {
                    url: 'generals/liuqi/wenji2',
                    lang: '还望先生救我。',
                },
            ],
        },
        ['liuqi.tunjiang']: {
            name: '屯江',
            desc: '结束阶段，若你未跳过出牌阶段，且你于出牌阶段内未使用牌指定过其他角色为目标，你可以摸X张牌（X为全场势力数）。',
            desc2: '结束阶段开始时，若你执行过出牌阶段且你于出牌阶段内未对其他角色使用过牌，你可摸X张牌（X为势力数）。',
            audios: [
                {
                    url: 'generals/liuqi/tunjiang1',
                    lang: '江夏冲要之地，孩儿愿往守之。',
                },
                {
                    url: 'generals/liuqi/tunjiang2',
                    lang: '皇叔勿惊，吾与关将军已到。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('sp.machao', {
    title: '西凉的猛狮',
    id: 'QUN042',
    designer: '凌天翼',
    prefix: 'SP',
    cv: '未知',
    painter: '天空之城',
    script: '归零',
    image_url: 'generals/machao/sp.machao/image',
    death_url: 'generals/machao/sp.machao/death',
    death_audio: '西凉，回不去了。',

    skills: {
        ['sp.machao.zhuiji']: {
            name: '追击',
            desc: '锁定技，你与体力值不大于你的其他角色的距离视为1；当你使用【杀】指定距离1的角色为目标后，其选择一项：1.弃置一张牌；2.重铸其装备区里的所有牌。',
            desc2: '①锁定技，你至体力值不大于你的角色的距离视为1。②锁定技，当【杀】指定目标后，若使用者为你且你至此目标对应的角色的距离为1，你获得1枚“追”▶你令其选择：1.弃置一张牌；2.重铸其装备区里的所有牌。',
            audios: [ ],
        },
        ['sp.machao.shichou']: {
            name: '誓仇',
            desc: '你使用【杀】可以增加X个目标（X为你已损失的体力值+1）。',
            desc2: '当【杀】选择目标后，若使用者为你，你可令至多(X+1)名角色也成为此【杀】的目标（X为你已损失的体力值）。',
            audios: [
                {
                    url: 'generals/machao/sp.machao/shichou1',
                    lang: '灭族之恨，不共戴天！',
                },
                {
                    url: 'generals/machao/sp.machao/shichou2',
                    lang: '休想跑！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('spsunce', {
    title: '壮武命世',
    id: 'QUN183',
    designer: '韩旭',
    prefix: 'SP',
    cv: '花少关',
    painter: '君恒文化',
    script: '归零',
    death_audio: '身受百创，力难从心。',

    skills: {
        ['spsunce.liantao']: {
            name: '连讨',
            desc: '出牌阶段开始时，你可以令一名其他角色选择一种颜色，然后你展示所有手牌并依次将此颜色的手牌当【决斗】对其使用，直到有一方进入濒死状态，然后你摸X张牌（X为你此法造成的伤害值）。若该角色未因此受到伤害，你摸一张牌，本回合手牌上限+1且不能使用【杀】。',
            desc2: '出牌阶段开始时，若你有手牌，你可选择一名其他角色并获得1枚“讨”▶若其是你使用【决斗】的合法目标，你令其选择一种颜色▷你展示所有手牌。你对其使用对应的实体牌为你的一张为此颜色的手牌的【决斗】▷若你与其均未因受到渠道为此【决斗】的伤害而进入过濒死状态，你重复此流程。你摸X张牌（X为其受到的渠道为你发动此次〖连讨〗的效果而使用的【决斗】的伤害值之和）。若其未受到过渠道为你发动此次〖连讨〗的效果而使用的【决斗】的伤害或你未因执行发动此次〖连讨〗的效果而使用【决斗】，你摸一张牌▷{你于此回合内不能使用【杀】，你的手牌上限于此回合内+1}。',
            audios: [
                {
                    url: 'generals/spsunce/liantao1',
                    lang: '沙场百战疾，争衡天下间。',
                },
                {
                    url: 'generals/spsunce/liantao2',
                    lang: '征战无休，决胜千里。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('sp.zhaoyun', {
    title: '白马先锋',
    id: 'QUN043',
    designer: 'KayaK&丹尼',
    prefix: 'SP',
    cv: '花少关',
    painter: 'Vincent',
    script: '归零',
    image_url: 'generals/zhaoyun/sp.zhaoyun/image',
    death_audio: '这，就是失败的滋味吗？',

    skills: {
        ['sp.zhaoyun.longdan']: {
            name: '龙胆',
            desc: '你可以将一张【杀】当【闪】使用或打出；你可以将一张【闪】当【杀】使用或打出。',
            desc2: '①当你需要使用/打出普通【杀】时，你可以将一张【闪】当【杀】使用/打出；②当你需要使用/打出【闪】时，你可以将一张【杀】当【闪】使用/打出。',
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
        ['sp.zhaoyun.chongzhen']: {
            name: '冲阵',
            desc: '当你使用“龙胆”转化的【杀】时，你可以获得目标角色的一张手牌；当你使用或打出“龙胆”转化的牌响应其他角色时，你可以获得其一张手牌。',
            desc2: '①当你使用〖龙胆①〗转化的【杀】时，你可以获得此【杀】的第一个目标的一张手牌；②当你使用〖龙胆②〗转化的【闪】响应他人时，你可以获得该角色的一张手牌；③当你打出〖龙胆〗转化的【杀】或【闪】响应其他牌或技能时，你可以获得使用者或该技能拥有者的一张手牌。',
            audios: [
                {
                    url: 'generals/zhaoyun/sp.zhaoyun/chongzhen1',
                    lang: '陷阵杀敌，一马当先！',
                },
                {
                    url: 'generals/zhaoyun/sp.zhaoyun/chongzhen2',
                    lang: '贼将休走！可敢与我一战？',
                },
            ],
        },
    },
});

sgs.GeneralSetting('jianggan', {
    title: '锋镝悬信',
    id: 'WEI075',
    designer: '韩旭',
    cv: '未知',
    painter: 'biou09',
    script: '归零',
    death_audio: '丞相，再给我一次机会啊！',

    skills: {
        ['jianggan.weicheng']: {
            name: '伪诚',
            desc: '当你交给其他角色手牌，或你的手牌被其他角色获得后，若你的手牌数小于体力值，你可以摸一张牌。',
            desc2: '当其他角色因获得或你交给其牌后，若你的手牌数小于体力值，你可摸一张牌。',
            audios: [
                {
                    url: 'generals/jianggan/weicheng1',
                    lang: '略施谋略，敌军便信以为真。',
                },
                {
                    url: 'generals/jianggan/weicheng2',
                    lang: '吾只观雅规，而非说客。',
                },
            ],
        },
        ['jianggan.daoshu']: {
            name: '盗书',
            desc: '出牌阶段限一次，你可以选择一名其他角色并选择一种花色，然后获得其一张手牌。若此牌与你选择的花色相同，你对其造成1点伤害且此技能视为未发动过；不同，你交给其一张其他花色的手牌（若没有须展示所有手牌）。',
            desc2: '出牌阶段限一次，你可选择一名有手牌的其他角色并选择一种花色▶你获得其一张手牌。若该牌与你选择的花色相同，你对其造成1点普通伤害，并重置〖盗书〗使用次数；若不同，若你有其他花色手牌，可交给其一张不同花色手牌；若没有，则展示所有手牌。',
            audios: [
                {
                    url: 'generals/jianggan/daoshu1',
                    lang: '得此文书，丞相定可高枕无忧。',
                },
                {
                    url: 'generals/jianggan/daoshu2',
                    lang: '让我看看，这是什么机密。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('zhugeke', {
    title: '兴家赤族',
    id: 'WU042',
    designer: '韩旭',
    cv: 'Aaron_Bo',
    painter: 'LiuHeng',
    script: '归零',
    death_audio: '重权震主，是我疏忽了。',

    skills: {
        ['zhugeke.aocai']: {
            name: '傲才',
            desc: '当你于回合外需要使用或打出一张基本牌时，你可以观看牌堆顶的两张牌（若你没有手牌，改为四张），并可以使用或打出其中的此牌。',
            desc2: '当你于回合外需要使用/打出基本牌时❷，你可观看牌堆顶的X张牌并可使用/打出对应的实体牌为其中的与此基本牌牌名相同的一张牌且与此基本牌牌名相同的牌（X=min{牌堆与弃牌堆的牌数之和,3-sgn(你的手牌数-0.5)}）。\n◆当你于回合外需要使用基本牌时❷，你发动〖傲才〗的同时须声明你于此时机能使用的所有牌的牌名，同时提前如于使用流程中的“声明使用牌时”般选择你分别使用为这些牌名的牌的合法目标的交集，同时观看牌堆顶的X张牌，若其中有牌名为这些牌名中的一个的牌，你可使用对应的实体牌为此牌且与此牌牌名相同的牌。特别地，若此实体牌为【杀】，你以此法使用的为同一种【杀】。\n◆当你于回合外需要打出【杀】时❷，你发动〖傲才〗观看牌堆顼的X张牌，若其中有【杀】，你可打出对应的实体牌为此【杀】且与此【杀】为同一种【杀】的【杀】。',
            audios: [
                {
                    url: 'generals/zhugeke/aocai1',
                    lang: '哼，易如反掌。',
                },
                {
                    url: 'generals/zhugeke/aocai2',
                    lang: '吾主圣明，泽被臣属。',
                },
            ],
        },
        ['zhugeke.duwu']: {
            name: '黩武',
            desc: '出牌阶段，你可以选择你攻击范围内的一名其他角色并弃置X张牌（X为该角色的体力值），然后对其造成1点伤害。当其因受到此伤害而进入的濒死结算结束后，若其存活，你失去1点体力且此技能失效直到回合结束。',
            desc2: '出牌阶段，你可选择你的攻击范围内的一名角色并弃置X张牌（X为其体力值）▶你对其造成1点普通伤害→当其濒死结算结束后，若其是因受到此伤害而进入的濒死状态且其存活，你失去1点体力，此技能于此回合内无效。',
            audios: [
                {
                    url: 'generals/zhugeke/duwu1',
                    lang: '破曹大功，正在今朝！',
                },
                {
                    url: 'generals/zhugeke/duwu2',
                    lang: '全力攻城，言退者斩！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('yanrou', {
    title: '冠玉啸北',
    id: 'WEI088',
    designer: 'Loun老萌',
    cv: 'Voice达',
    painter: '凝聚永恒',
    script: '归零',
    death_audio: '寒风折戍矛，铁衣裹枯骨。',

    skills: {
        ['yanrou.choutao']: {
            name: '仇讨',
            desc: '当你使用【杀】指定目标后/成为【杀】的目标后，你可以弃置此【杀】的使用者一张牌，然后目标角色/你不能使用【闪】抵消此【杀】。若你是此【杀】的使用者，则此【杀】不计入次数限制。',
            desc2: '①当【杀】指定第一个目标后，若此【杀】的使用者为你，你可弃置一张牌▶你令此【杀】不是【闪】的合法目标。此【杀】不计入限制的次数。\n②当你成为【杀】的目标后，你可弃置使用者的一张牌▶你令此【杀】于对此目标进行的使用结算中不是其使用【闪】的合法目标。',
            audios: [
                {
                    url: 'generals/yanrou/choutao1',
                    lang: '大恨深仇，此剑讨之！',
                },
                {
                    url: 'generals/yanrou/choutao2',
                    lang: '是非恩怨，此役决之！',
                },
            ],
        },
        ['yanrou.xiangshu']: {
            name: '襄戍',
            desc: '限定技，结束阶段，若你本回合造成过伤害，你可以令一名已受伤角色回复X点体力并摸X张牌（X为你本回合造成过的伤害值且至多为5）。',
            desc2: '①当你造成伤害后，你获得X枚“戍”。\n◆〖襄戍①〗不会无效。\n②限定技，结束阶段开始时，若你有本回合获得的“戍”，你可获得1枚“襄”并选择一名已受伤的角色▶其回复X点体力，摸X张牌（X=min{你于本回合内获得的“戍”数,5}）。',
            audios: [
                {
                    url: 'generals/yanrou/xiangshu1',
                    lang: '得道多襄，为公是瞻！',
                },
                {
                    url: 'generals/yanrou/xiangshu2',
                    lang: '愿为中原，永戍北疆！',
                },
            ],
        },
    },
});

export {};

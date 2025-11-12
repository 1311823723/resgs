sgs.GeneralSetting('3v3.caocao', {
    title: '魏武大帝',
    id: 'WEI001',
    designer: '游卡石榴',
    cv: '马洋',
    painter: '鬼画府',
    script: '归零',
    image_url: 'generals/caocao/mou.caocao/image',
    death_url: 'generals/caocao/mou.caocao/death',
    death_audio: '狐死归首丘，故乡安可忘……',
    skills: {
        ['3v3.caocao.shuzhi']: {
            name: '述志',
            desc: '游戏开始前，你选择获得“奸雄”或“清正”。',
            desc2: '游戏的第一个回合开始后❸，你获得〖奸雄〗/〖清正〗。',
            audios: [
                {
                    url: 'generals/caocao/mou.caocao/shuzhi1',
                    lang: '以某观之，今天下英雄，唯使君与操耳！',
                },
                {
                    url: 'generals/caocao/mou.caocao/shuzhi2',
                    lang: '唯以雄霸之志，方能清平乱世。',
                },
            ],
        },
        ['3v3.caocao.jianxiong']: {
            name: '奸雄',
            desc: '当你受到伤害后，你可以获得对你造成伤害的牌并摸一张牌。',
            desc2: '当你受到伤害后，你可获得1枚“奸”▶你获得是此伤害的渠道的牌对应的所有实体牌，摸一张牌。',
            audios: [
                {
                    url: 'generals/caocao/mou.caocao/jianxiong1',
                    lang: '古今英雄盛世，尽赴沧海东流。',
                },
                {
                    url: 'generals/caocao/mou.caocao/jianxiong2',
                    lang: '骖六龙行御九州，行四海路下八邦！',
                },
            ],
        },
        ['3v3.caocao.qingzheng']: {
            name: '清正',
            desc: '出牌阶段开始时，你可以弃置手牌中一种花色的所有牌，然后观看一名其他角色的手牌并弃置其中一种花色的所有牌，\n若弃置该角色的牌少于弃置你的牌，你对其造成1点伤害。',
            desc2: '出牌阶段开始时，你可展示所有手牌并选择你的手牌中包含的一种花色并弃置所有为此花色的手牌并选择一名有手牌的其他角色▶你展示其手牌并弃置其中一种花色的所有牌。若你以此法弃置其牌数小于你因此次执行此技能的消耗而弃置的牌数，你对其造成1点普通伤害。',
            audios: [
                {
                    url: 'generals/caocao/mou.caocao/qingzheng1',
                    lang: '立威行严法，肃佞正国纲！',
                },
                {
                    url: 'generals/caocao/mou.caocao/qingzheng2',
                    lang: '悬杖分五色，治法扬清名。',
                },
            ],
        },
        ['3v3.caocao.hujia']: {
            name: '护驾',
            desc: '主帅技，当你需要使用或打出【闪】时，你可以令其他己方前锋选择是否打出一张【闪】（视为由你使用或打出）。',
            desc2: '主帅技，当你并非因响应于需要使用或打出【闪】时❶{发动的技能或执行的技能的延时效果}而需要使用或打出【闪】时❶，你可获得1枚“护”并选择所有其他前锋角色▶这些角色各选择是否打出【闪】。\n◆若你是在需要使用【闪】时❶发动〖护驾〗且：有前锋角色打出【闪】来进行响应，即在开始打岀流程的同时终止这些角色响应〖护驾〗的流程，所有角色直到此【闪】的打出流程结束之前不能发动任何技能且不能执行任何技能的延时类效果且此【闪】视为其未打出过，{在此打出流程结束之前若其以此法打出的【闪】：有对应的实体牌，不会插入默认的系统将此实体牌置入弃牌堆的移动事件，而是在之后进行的预打出流程中将此实体牌作为你以此法使用的【闪】对应的实体牌；无对应的实体牌，在之后进行的预打出流程中你以此法使用的【闪】无对应的实体牌}；没有前锋角色打出【闪】来进行响应，终止此【闪】的使用流程，视为你未使用过此【闪】，你能继续使用【闪】来进行响应。\n◆若你是在需要打出【闪】时❶发动〖护驾〗且：有前锋力角色打出【闪】来进行响应，即在开始打岀流程的同时终止这些角色响应〖护驾〗的流程，所有角色直到此【闪】的打出流程结束之前不能发动任何技能且不能执行任何技能的延时类效果且此【闪】视为其未打出过，{在此打出流程结束之前若其以此法打出的【闪】：有对应的实体牌，不会插入默认的系统将此实体牌置入弃牌堆的移动事件，而是在之后进行的预打出流程中将此实体牌作为你以此法打出的【闪】对应的实体牌；无对应的实体牌，在之后进行的预打出流程中你以此法打出的【闪】无对应的实体牌}；没有前锋角色打出【闪】来进行响应，终止此【闪】的打出流程，视为你未打出过此【闪】，你能继续打出【闪】来进行响应。',
            audios: [
                {
                    url: 'generals/caocao/mou.caocao/hujia1',
                    lang: '虎贲三千，堪当敌万余！',
                },
                {
                    url: 'generals/caocao/mou.caocao/hujia2',
                    lang: '壮士八百，足护卫吾身！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.simayi', {
    title: '狼顾之鬼',
    id: 'WEI002',
    designer: 'KayaK&游卡石榴',
    cv: '龚韶华',
    painter: '木美人',
    script: '归零',
    death_audio: '我的气数就到这里了么……',
    skills: {
        ['3v3.simayi.fankui']: {
            name: '反馈',
            desc: '当你受到1点伤害后，你可以获得一名角色区域里的一张牌。',
            desc2: '当你受到1点伤害后，你可获得一名角色区域里的一张牌。',
            audios: [
                {
                    url: 'generals/simayi/fankui1',
                    lang: '哼！正中下怀！',
                },
                {
                    url: 'generals/simayi/fankui2',
                    lang: '哼！自作孽不可活！',
                },
            ],
        },
        ['3v3.simayi.guicai']: {
            name: '鬼才',
            desc: '当一名角色的判定牌生效前，你可以打出一张牌代替之。',
            desc2:
                '当判定结果确定前，你可打出对应的实体牌是你的一张牌且与此牌牌名相同的牌▶系统将此牌作为判定牌，将原判定牌置入弃牌堆。\n' +
                '◆你发动〖鬼才〗开始的打出流程结束之前，不会插入默认的系统将此判定牌置入弃牌堆的移动事件。',
            audios: [
                {
                    url: 'generals/simayi/guicai1',
                    lang: '才通天地，逆天改命！',
                },
                {
                    url: 'generals/simayi/guicai2',
                    lang: '天命难违？哈哈哈哈哈哈！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.xiahoudun', {
    title: '独眼的罗刹',
    id: 'WEI003',
    designer: 'KayaK&游卡石榴',
    cv: '金垚',
    painter: 'DH',
    script: '归零',
    image_url: 'generals/xiahoudun/ex.xiahoudun/image',
    death_url: 'generals/xiahoudun/ex.xiahoudun/death',
    death_audio: '诸多败绩，有负丞相重托。',
    skills: {
        ['3v3.xiahoudun.ganglie']: {
            name: '刚烈',
            desc: '当你受到1点伤害后，你可以选择一名敌方角色并进行判定，若结果为：\n红色，你对其造成1点伤害；\n黑色，你弃置其一张牌。',
            desc2: '当你受到1点伤害后，你可选择一名对方角色并判定▶若结果为：红色，你对其造成1点普通伤害；黑色，你弃置其的一张牌。',
            audios: [
                {
                    url: 'generals/xiahoudun/ex.xiahoudun/ganglie1',
                    lang: '哪个敢动我！',
                },
                {
                    url: 'generals/xiahoudun/ex.xiahoudun/ganglie2',
                    lang: '伤我者，十倍奉还！',
                },
            ],
        },
        ['3v3.xiahoudun.qingjian']: {
            name: '清俭',
            desc: '每轮限一次，当你在摸牌阶段外获得牌后，你可以将至多两张牌置于武将牌上。\n回合结束时，若你武将牌上有“清俭”牌，你将这些牌交给一名己方角色或弃置。',
            desc2: '①当你于摸牌阶段外得到牌后❷，[若你于当前轮次内发动过此技能的次数小于1，你可将至多两张手牌扣置于武将牌上（均称为“财”）。\n②一名角色的回合结束前❶，你将所有“财”交给己方角色或弃置。',
            audios: [
                {
                    url: 'generals/xiahoudun/ex.xiahoudun/qingjian1',
                    lang: '福生于清俭，德生于卑退。',
                },
                {
                    url: 'generals/xiahoudun/ex.xiahoudun/qingjian2',
                    lang: '钱财乃身外之物。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.zhangliao', {
    title: '前将军',
    id: 'WEI004',
    designer: 'KayaK&游卡石榴',
    cv: '万小鳖',
    painter: '张帅',
    script: '归零',
    death_audio: '被敌人占了先机，呃啊…………',
    skills: {
        ['3v3.zhangliao.tuxi']: {
            name: '突袭',
            desc: '摸牌阶段结束时，你可以弃置至多两张手牌，选择等量名其他角色，获得其各一张手牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/zhangliao/tuxi1',
                    lang: '快马突袭，占尽先机。',
                },
                {
                    url: 'generals/zhangliao/tuxi2',
                    lang: '马似飞影，枪如霹雳。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('3v3.zhenji', {
    title: '薄幸的美人',
    id: 'WEI007',
    designer: 'KayaK',
    cv: '林簌',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhenji/zhenji/image',
    death_audio: '悼良会之永绝兮，哀一逝而异乡。',
    skills: {
        ['3v3.zhenji.luoshen']: {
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
        ['3v3.zhenji.qingguo']: {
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
        ['3v3.zhenji.jueshi']: {
            name: '绝世',
            desc: '前锋技，你可以获得“洛神”判定生效的红色牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/zhenji/jueshi1',
                    lang: '还真是个不懂风月情趣的人。',
                },
                {
                    url: 'generals/zhenji/jueshi2',
                    lang: '就让落英随风飘起来吧。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.wenpin', {
    title: '坚城宿将',
    id: 'WEI019',
    designer: '韩旭',
    cv: '孟祥龙',
    painter: '木美人',
    script: '归零',
    image_url: 'generals/wenpin/3v3.wenpin/image',
    death_audio: '终于……也守不住了……',
    skills: {
        ['3v3.wenpin.zhenwei']: {
            name: '镇卫',
            desc: '锁定技，敌方角色计算与己方角色的距离+1。',
            desc2: '锁定技，对方角色至己方角色的距离+1。',
            audios: [
                {
                    url: 'generals/wenpin/zhenwei1',
                    lang: '再敢来犯，仍叫你无功而返！',
                },
                {
                    url: 'generals/wenpin/zhenwei2',
                    lang: '江夏防线，固若金汤！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.liubei', {
    title: '乱世的枭雄',
    id: 'SHU001',
    designer: 'KayaK&游卡石榴',
    cv: '彭博',
    painter: '木美人',
    script: '归零',
    death_audio: '汉室未兴，祖宗未耀，朕实不忍此时西去……',
    skills: {
        ['3v3.liubei.rende']: {
            name: '仁德',
            desc: '出牌阶段每名角色限一次，你可以将任意张手牌交给一名其他角色，\n当你以此法给出第二张牌时，你可以视为使用一张基本牌。',
            desc2:
                '出牌阶段，你可将至少一张手牌交给一名角色▶你于此阶段内不能再次对这些角色发动此技能。若你于此阶段内因执行此技能的消耗而交给其他角色的手牌数大于1且于此次发动此技能之前于此阶段内因执行此技能的消耗而交给其他角色的手牌数小于2，你可使用无对应的实体牌的基本牌。\n' +
                '◆若你因执行〖仁德〗的效果而使用【杀】，你须声明是使用哪种【杀】，且你因使用此【杀】而进行的合法性检测的规则中，由此牌的牌面信息中的"使用目标"产生的规则改为"你的攻击范围内的其他角色"且此【杀】计入限制的次数。',
            audios: [
                {
                    url: 'generals/liubei/rende1',
                    lang: '施仁布泽，乃我大汉立国之本！',
                },
                {
                    url: 'generals/liubei/rende2',
                    lang: '同心同德，救困扶危！',
                },
            ],
        },
        ['3v3.liubei.jijiang']: {
            name: '激将',
            desc: '主帅技，出牌阶段限一次，你可以选择一名敌方角色，令你的前锋选择是否打出一张【杀】，来视为你使用一张无距离限制的普通【杀】。',
            desc2:
                '',
            audios: [
                {
                    url: 'generals/liubei/jijiang1',
                    lang: '哪位将军替我拿下此贼？',
                },
                {
                    url: 'generals/liubei/jijiang2',
                    lang: '欺我军无人乎？',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.guanyu', {
    title: '美髯公',
    id: 'SHU002',
    designer: '韩旭',
    cv: '彭博',
    painter: 'KayaK',
    script: '归零',
    death_url: 'generals/guanyu/3v3.guanyu/death',
    death_audio: '什么？此地叫麦城？！',
    skills: {
        ['3v3.guanyu.wusheng']: {
            name: '武圣',
            desc: '你可以将一张红色牌当【杀】使用或打出；你使用方块【杀】无距离限制。',
            desc2: '①当你需要使用/打出普【杀】时❸，你可使用/打出对应的实体牌为你的一张红色牌的普【杀】。②你使用对应的实体牌为一张方块牌的【杀】无距离关系的限制。',
            audios: [
                {
                    url: 'generals/guanyu/3v3.guanyu/wusheng1',
                    lang: '习武之人，手底见真章。',
                },
                {
                    url: 'generals/guanyu/3v3.guanyu/wusheng2',
                    lang: '观尔乃插标卖首！',
                },
                {
                    url: 'generals/guanyu/3v3.guanyu/wusheng3',
                    lang: '关羽在此，尔等受死！',
                },
            ],
        },
        ['3v3.guanyu.zhongyi']: {
            name: '忠义',
            desc: '限定技，出牌阶段，你可以在每名己方角色武将上各放置一张牌，然后摸等量张牌。\n武将牌上有“忠义”牌的角色使用【杀】无视目标防具，且下一次【杀】造成的伤害+1。\n此【杀】结算完毕后，将“忠义”牌置于弃牌堆。',
            desc2: '',
            audios: [
                {
                    url: 'generals/guanyu/3v3.guanyu/zhongyi1',
                    lang: '忠义是为将之本。',
                },
                {
                    url: 'generals/guanyu/3v3.guanyu/zhongyi2',
                    lang: '为国尽忠，天经地义。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.zhangfei', {
    title: '万夫不当',
    id: 'SHU003',
    designer: '游卡石榴',
    cv: '阎仞霆',
    painter: '宋其金',
    script: '归零',
    image_url: 'generals/zhangfei/ex.zhangfei/image',
    death_url: 'generals/zhangfei/ex.zhangfei/death',
    death_audio: '桃园一拜，此生无憾！',
    skills: {
        ['3v3.zhangfei.paoxiao']: {
            name: '咆哮',
            desc: '锁定技，出牌阶段，你可以多使用一张【杀】。\n每回合你使用第二张【杀】时，摸一张牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/zhangfei/ex.zhangfei/paoxiao1',
                    lang: '喝啊~',
                },
                {
                    url: 'generals/zhangfei/ex.zhangfei/paoxiao2',
                    lang: '今，必斩汝马下！',
                },
            ],
        },
        ['3v3.zhangfei.dahe']: {
            name: '大喝',
            desc: '前锋技，锁定技，与你相邻的敌方角色准备阶段，你弃置其装备区里的一张牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/zhangfei/ex.zhangfei/tishen1',
                    lang: '欺我无谋？定要汝等血偿！',
                },
                {
                    url: 'generals/zhangfei/ex.zhangfei/tishen2',
                    lang: '谁，还敢过来一战？！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.zhugeliang', {
    title: '迟暮的丞相',
    id: 'SHU004',
    designer: 'KayaK',
    cv: '彭尧',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhugeliang/zhugeliang/image',
    death_audio: '将星陨落，天命难违……',
    skills: {
        ['3v3.zhugeliang.guanxing']: {
            name: '观星',
            desc: '准备阶段，你可以观看牌堆顶的五张牌，然后将这些牌以任意顺序放置于牌堆顶或牌堆底。',
            desc2: '准备阶段开始时，你可将牌堆顶的五张牌扣置入处理区（对你可见）▶你将其中任意数量的牌置于牌堆顶，将其余的牌置于牌堆底。',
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
        ['3v3.zhugeliang.kongcheng']: {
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

sgs.GeneralSetting('3v3.machao', {
    title: '一骑当千',
    id: 'SHU006',
    designer: 'KayaK',
    cv: '彭博',
    painter: 'KayaK&木美人&张帅',
    script: '归零',
    death_audio: '请将我葬在西凉……',
    skills: {
        ['3v3.machao.mashu']: {
            name: '马术',
            desc: '锁定技，你计算与其他角色的距离-1。',
            desc2: '锁定技，你至其他角色的距离-1。',
            audios: [            ],
        },
        ['3v3.machao.tieqi']: {
            name: '铁骑',
            desc: '当你使用【杀】指定一名角色为目标后，你可以令其本回合所有非锁定技失效，然后你进行判定，除非其弃置与结果花色相同的一张牌，否则不能使用【闪】响应此【杀】。',
            desc2: '当【杀】指定目标后，若使用者为你，你可获得1枚“蹂”▶你令此目标对应的角色的所有未带有“锁定技”标签的武将技能于当前回合内无效，判定。其选择：1.弃置与结果花色相同的一张牌；2.令此【杀】于对此目标进行的使用结算中不是其使用【闪】的合法目标。',
            audios: [
                {
                    url: 'generals/machao/tieqi1',
                    lang: '敌人阵型已乱，随我杀~~~',
                },
                {
                    url: 'generals/machao/tieqi2',
                    lang: '目标敌阵，全军突击！',
                },
            ],
        },
        ['3v3.machao.jinzi']: {
            name: '锦姿',
            desc: '若你没有防具牌，你视为装备【白银狮子】。\n每轮限一次，你可以将一张武器牌当无次数限制且不计入次数限制的普通【杀】使用。',
            desc2: '①若你的防具区不处于封印状态且你的防具区里没有牌，你视为装备着【白银狮子】。②当你需要使用【杀】/【闪】时❷，若你于此轮内发动过此技能的次数小于1，你可使用对应的实体牌为你的一张武器牌的无次数限制的普【杀】。',
            audios: [
                {
                    url: 'generals/machao/jinzi1',
                    lang: '整装列队，趁势破敌！',
                },
                {
                    url: 'generals/machao/jinzi2',
                    lang: '马蹄声~',
                },
            ],
        },        
    },
});

sgs.GeneralSetting('3v3.jiangwei', {
    title: '龙的衣钵',
    id: 'SHU012',
    designer: 'KayaK',
    cv: '绯川陵彦',
    painter: '石蝉',
    script: '归零',
    image_url: 'generals/jiangwei/ex.jiangwei/image',
    death_url: 'generals/jiangwei/ex.jiangwei/death',
    death_audio: '可惜大计未成，吾已身陨……',

    skills: {
        ['3v3.jiangwei.tiaoxin']: {
            name: '挑衅',
            desc: '出牌阶段限一次，你可以选择一名其他角色，然后除非其对你使用一张【杀】，否则你弃置其一张牌。',
            desc2: '出牌阶段限一次，你可获得1枚“挑”并选择一名其他角色▶其需对包括你在内的角色使用【杀】，否则你弃置其一张牌。',
            audios: [
                {
                    url: 'generals/jiangwei/ex.jiangwei/tiaoxin1',
                    lang: '黄口竖子，何必上阵送命？',
                },
                {
                    url: 'generals/jiangwei/ex.jiangwei/tiaoxin2',
                    lang: '汝如欲大败而归，则可进军一战！',
                },
            ],
        },
        ['3v3.jiangwei.zhiji']: {
            name: '遗志',
            desc: '觉醒技，准备阶段或结束阶段，若你没有手牌，你回复1点体力或摸两张牌，减1点体力上限，然后获得“观星”。',
            desc2: '觉醒技，准备阶段开始时，或结束阶段开始时，若你没有手牌，你选择：{1.回复1点体力；2.摸两张牌}▶你减1点体力上限，获得〖观星〗。',
            audios: [
                {
                    url: 'generals/jiangwei/ex.jiangwei/zhiji1',
                    lang: '维定当奋身以复汉室。',
                },
                {
                    url: 'generals/jiangwei/ex.jiangwei/zhiji2',
                    lang: '丞相之志，维必竭力而为。',
                },
            ],
        },
        ['3v3.jiangwei.guanxing']: {
            name: '观星',
            desc: '准备阶段，你可以观看牌堆顶的五张牌，然后将这些牌以任意顺序置于牌堆顶或牌堆底。',
            desc2: '准备阶段开始时，你可将牌堆顶的五张牌扣置入处理区（对你可见）▶你将其中任意数量的牌置于牌堆顶，将其余的牌置于牌堆底',
            audios: [
                {
                    url: 'generals/jiangwei/ex.jiangwei/guanxing1',
                    lang: '知天易则观之，逆天难亦行之。',
                },
                {
                    url: 'generals/jiangwei/ex.jiangwei/guanxing2',
                    lang: '欲尽人事，亦先听天命。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.fazheng', {
    title: '蜀汉的辅翼',
    id: 'SHU024',
    designer: '韩旭',
    cv: '彭博',
    painter: 'L',
    script: '归零',
    image_url: 'generals/fazheng/ex.fazheng/image',
    death_url: 'generals/fazheng/ex.fazheng/death',
    death_audio: '汉室复兴，我，是看不到了……',
    skills: {
        ['3v3.fazheng.enyuan']: {
            name: '恩怨',
            desc: '当你获得一名其他角色至少两张牌后，你可以令其摸一张牌；\n当你受到1点伤害后，你可以令伤害来源选择一项：\n1.交给你一张手牌；\n2.失去1点体力。',
            desc2: '①当你得到一名其他角色的牌后❷，若这些牌数大于1，你可令其摸一张牌。\n②当你受到1点伤害后，你可令来源选择：1.将一张手牌交给你；2.失去1点体力。',
            audios: [
                {
                    url: 'generals/fazheng/ex.fazheng/enyuan1',
                    lang: '报之以李，还之以桃。', //获得牌
                },
                {
                    url: 'generals/fazheng/ex.fazheng/enyuan2',
                    lang: '伤我，休想全身而退！', //卖血
                },
            ],
        },
        ['3v3.fazheng.xuanhuo']: {
            name: '眩惑',
            desc: '摸牌阶段，你可以改为令一名其他角色摸两张牌，然后除非该角色对其攻击范围内你选择的另一名角色使用一张【杀】，否则你观看其手牌并选择获得其两张牌。',
            desc2: '摸牌阶段开始时❷，你可令额定摸牌数改为0并选择一名其他角色▶你令其摸两张牌。若其攻击范围内：有其使用【杀】的合法目标，其需对包括其攻击范围内你选择的其使用【杀】的一个合法目标在内的角色使用【杀】，否则你获得其两张牌；没有其使用【杀】的合法目标，你观看其手牌并获得其两张牌。',
            audios: [
                {
                    url: 'generals/fazheng/ex.fazheng/xuanhuo1',
                    lang: '收人钱财，替人消灾。',
                },
                {
                    url: 'generals/fazheng/ex.fazheng/xuanhuo2',
                    lang: '哼，叫你十倍奉还！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.huangquan', {
    title: '道绝殊途',
    id: 'SHU052',
    designer: '荼蘼',
    cv: '杨祖淏',
    painter: '兴游',
    script: '归零',
    death_audio: '魏王厚待于我，降魏又有何错？',
    skills: {
        ['3v3.huangquan.choujin']: {
            name: '筹进',
            desc: '游戏开始前，你令一名敌方角色获得“筹进”标记。\n每回合限两次，己方角色对拥有“筹进”标记的角色造成伤害后摸一张牌。',
            desc2:
                '锁定技，游戏的第一个回合开始后，你令一名对方角色获得1枚“虎”▶当一名己方角色A对有“虎”的角色造成伤害后，若所有己方角色于此回合内以此法得到的牌数之和小于2，你令A摸1张牌。',
            audios: [
                {
                    url: 'generals/huangquan/choujin1',
                    lang: '就用你，给我军祭旗！',
                },
                {
                    url: 'generals/huangquan/choujin2',
                    lang: '预则立，不预则废！',
                },
            ],
        },
        ['3v3.huangquan.zhongjian']: {
            name: '忠谏',
            desc: '出牌阶段限一次，你可以交给一名己方其他角色一张牌，然后摸一张牌。',
            desc2: '出牌阶段限一次，你可交给一名己方角色一张牌▶你摸一张牌。',
            audios: [
                {
                    url: 'generals/huangquan/zhongjian1',
                    lang: '锦上添花，不如雪中送炭。',
                },
                {
                    url: 'generals/huangquan/zhongjian2',
                    lang: '密计交于将军，可解燃眉之困。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.huoyi', {
    title: '威屏信壑',
    id: 'SHU096',
    designer: '游卡石榴',
    cv: '凉辰',
    painter: 'biou09',
    script: '归零',
    image_url: 'generals/huoyi/3v3.huoyi/image',
    death_url: 'generals/huoyi/3v3.huoyi/death',
    death_audio: '城墙虽坚…终有倾颓之日…',
    skills: {
        ['3v3.huoyi.canpi']: {
            name: '参毗',
            desc: '前锋技，结束阶段或己方主帅进入濒死状态时，你可以弃置两张牌或失去1点体力，并选择一项令己方主帅执行：\n1.回复1体力并复原武将牌；\n2.摸两张牌。',
            desc2:
                '',
            audios: [
                {
                    url: 'generals/huoyi/3v3.huoyi/canpi1',
                    lang: '先父毗守葭萌，臣今参护陛下，皆为一念之忠！',
                },
                {
                    url: 'generals/huoyi/3v3.huoyi/canpi2',
                    lang: '社稷之重，系于陛下一身，请务必保重！',
                },
            ],
        },
        ['3v3.huoyi.weidou']: {
            name: '偎斗',
            desc: '锁定技，当你成为敌方角色【杀】的目标后，若其体力值不小于你，其需弃置一张基本牌，否则此【杀】对你无效。',
            desc2:
                '',
            audios: [
                {
                    url: 'generals/huoyi/3v3.huoyi/weidou1',
                    lang: '偎势而守，不战而屈人之兵，善之善者也。',
                },
                {
                    url: 'generals/huoyi/3v3.huoyi/weidou2',
                    lang: '霍家善守，偎坚城以斗。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('3v3.sunquan', {
    title: '年轻的贤君',
    id: 'WU001',
    designer: 'KayaK&游卡石榴',
    cv: '马洋',
    painter: '凝聚永恒',
    script: '归零',
    image_url: 'generals/sunquan/ex.sunquan/image',
    death_url: 'generals/sunquan/ex.sunquan/death',
    death_audio: '锦绣江东，岂能失于我手……',
    skills: {
        ['3v3.sunquan.zhiheng']: {
            name: '制衡',
            desc: '出牌阶段限一次，你可以弃置任意张牌，然后摸等量的牌。\n若己方有角色阵亡且你弃置了全部的手牌，额外摸X张牌。（X为己方阵营阵亡武将数）',
            desc2: '',
            audios: [
                {
                    url: 'generals/sunquan/ex.sunquan/zhiheng1',
                    lang: '不急不躁，稳谋应对。',
                },
                {
                    url: 'generals/sunquan/ex.sunquan/zhiheng2',
                    lang: '制衡互牵，大局可安。',
                },
            ],
        },
        ['3v3.sunquan.jiuyuan']: {
            name: '救援',
            desc: '主帅技，当其他己方前锋对其使用【桃】时，若该角色体力值大于你，其可以改为令你回复1点体力，然后其摸一张牌。',
            desc2: '主公技，当【桃】指定一名己方前锋角色为目标时，若使用者为该角色且其体力值大于你的体力值且你已受伤且你是与此牌的目标列表中的所有目标均无对应关系的角色，你令其选择：1.可将此【桃】转移给你▶（→）当此【桃】使用结算结束后❷，其摸一张牌；2.弃1枚“救”▶你获得1枚“援”。',
            audios: [
                {
                    url: 'generals/sunquan/ex.sunquan/jiuyuan1',
                    lang: '你们真是朕的得力干将。',
                },
                {
                    url: 'generals/sunquan/ex.sunquan/jiuyuan2',
                    lang: '有爱卿在，朕无烦忧。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('3v3.zhouyu', {
    title: '大都督',
    id: 'WU005',
    designer: 'KayaK&游卡石榴',
    cv: '刘以嘉',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhouyu/ex.zhouyu/image',
    death_audio: '既生瑜，何生亮。既生瑜，何生亮！',
    skills: {
        ['3v3.zhouyu.yingzi']: {
            name: '英姿',
            desc: '锁定技，摸牌阶段，你多摸一张牌；\n你的手牌上限+X（X为你的体力上限）。',
            desc2: '①锁定技，摸牌阶段，你令额定摸牌数+1。②锁定技，你的手牌上限+X（X为你的体力上限）。',
            audios: [
                {
                    url: 'generals/zhouyu/yingzi1',
                    lang: '伯符，且看我这一手！',
                },
                {
                    url: 'generals/zhouyu/yingzi2',
                    lang: '哈哈哈哈哈哈哈哈！',
                },
            ],
        },
        ['3v3.zhouyu.fanjian']: {
            name: '反间',
            desc: '出牌阶段限一次，你可以展示一张手牌，将其交给一名敌方角色并令其本回合非锁定技失效，然后其选择一项：\n1.展示所有手牌，并弃置与其花色相同的所有牌（至少两张）；\n2.失去1点体力。',
            desc2: '',
            audios: [
                {
                    url: 'generals/zhouyu/fanjian1',
                    lang: '抉择吧，在这苦与痛的地狱中！',
                },
                {
                    url: 'generals/zhouyu/fanjian2',
                    lang: '与我为敌，就当这般生不如死！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.sunce', {
    title: '江东的小霸王',
    id: 'WU010',
    designer: 'KayaK',
    cv: 'Voice达',
    painter: '凝聚永恒',
    image_url: 'generals/sunce/ex.sunce/image',
    script: '归零',
    death_audio: '内事不决问张昭，外事不决问周瑜……',

    skills: {
        ['3v3.sunce.jiang']: {
            name: '激昂',
            desc: '当你使用【决斗】或红色【杀】指定目标后，或成为【决斗】或红色【杀】的目标后，你可以摸一张牌。',
            desc2: '①当【决斗】或红色【杀】指定第一个目标后，若使用者为你，你可摸一张牌。②当你成为 【决斗】或红色【杀】的目标后，你可摸一张牌。',
            audios: [
                {
                    url: 'generals/sunce/ex.sunce/jiang1',
                    lang: '我会把胜利带回江东。',
                },
                {
                    url: 'generals/sunce/ex.sunce/jiang2',
                    lang: '天下英雄，谁能与我一战？',
                },
            ],
        },
        ['3v3.sunce.hunzi']: {
            name: '魂姿',
            desc: '觉醒技，准备阶段，若你的体力值不大于2，你减1点体力上限，然后获得“英姿”和“英魂”。',
            desc2: '觉醒技，准备阶段开始时，若你的体力值小于3，你减1点体力上限▶你获得〖英姿〗和〖英魂〗。',
            audios: [
                {
                    url: 'generals/sunce/ex.sunce/hunzi1',
                    lang: '小霸王之名响彻天下，何人不知？',
                },
                {
                    url: 'generals/sunce/ex.sunce/hunzi2',
                    lang: '江东已平，中原动荡，直取许昌。',
                },
            ],
        },
        ['3v3.sunce.yingzi']: {
            name: '英姿',
            desc: '锁定技，摸牌阶段，你多摸一张牌；\n你的手牌上限+X（X为你的体力上限）。',
            desc2: '①锁定技，摸牌阶段，你令额定摸牌数+1。\n②锁定技，你的手牌上限+X（X为你的体力上限）。',
            audios: [
                {
                    url: 'generals/sunce/ex.sunce/yingzi1',
                    lang: '有公瑾助我，可平天下。',
                },
                {
                    url: 'generals/sunce/ex.sunce/yingzi2',
                    lang: '所到之处，战无不胜。',
                },
            ],
        },
        ['3v3.sunce.yinghun']: {
            name: '英魂',
            desc: '准备阶段，若你已受伤，你可以选择一名其他角色并选择一项：\n1.令其摸X张牌，然后弃置一张牌；\n2.令其摸一张牌，然后弃置X张牌。（X为你已损失的体力值）',
            desc2: '准备阶段开始时，若你已受伤，你可选择：1.{令一名其他角色获得1枚“魂”▶其摸X张牌，弃置一张牌}；2.{令一名其他角色获得1枚“魂”▶其摸一张牌，弃置X张牌}。（X为你已损失的体力值）',
            audios: [
                {
                    url: 'generals/sunce/ex.sunce/yinghun1',
                    lang: '武烈之魂，助我扬名。',
                },
                {
                    url: 'generals/sunce/ex.sunce/yinghun2',
                    lang: '江东之主，众望所归。',
                },
            ],
        },
        ['3v3.sunce.zhiba']: {
            name: '制霸',
            desc: '主帅技，其他己方前锋的出牌阶段限一次，该角色可以与你拼点，若其没赢，你可以获得拼点的两张牌。',
            desc2: '主帅技，其他己方前锋角色的出牌阶段限一次，若你有手牌，其可与你拼点▶若其未赢，你可获得弃牌堆里的所有此次拼点的牌。',
            audios: [
                {
                    url: 'generals/sunce/ex.sunce/zhiba1',
                    lang: '我的霸业才刚刚开始。',
                },
                {
                    url: 'generals/sunce/ex.sunce/zhiba2',
                    lang: '汝是战是降，我皆奉陪。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.guyong', {
    title: '庙堂的玉磬',
    id: 'WU032',
    designer: '睿笛终落',
    cv: '贾志超',
    painter: '大佬荣',
    script: '归零',
    death_audio: '病躯渐重，国事难安……',
    skills: {
        ['3v3.guyong.shenxing']: {
            name: '慎行',
            desc: '出牌阶段，你可以弃置两张牌，然后摸一张牌。',
            desc2: '出牌阶段，你可弃置两张牌▶你摸一张牌。',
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
        ['3v3.guyong.bingyi']: {
            name: '秉壹',
            desc: '结束阶段，你可以展示所有手牌，若其中红色/黑色更多，你选择至多等量名角色并观看牌堆顶/牌堆底等量张牌，然后将这些牌分配给这些角色各一张。',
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

sgs.GeneralSetting('3v3.lusu', {
    title: '兴吴之邓禹',
    id: 'WU014',
    designer: '游卡石榴',
    cv: '刘照坤Jock',
    painter: '漫想族',
    script: '归零',
    image_url: 'generals/lusu/god.lusu/image',
    death_url: 'generals/lusu/god.lusu/death',
    death_audio: '常计小利，何成大局……',
    skills: {
        ['3v3.lusu.tamo']: {
            name: '榻谟',
            desc: '游戏开始前，你选择一种交替行动顺序，本局游戏按照你选择的交替行动顺序进行。',
            desc2: '',
            audios: [
                {
                    url: 'generals/lusu/god.lusu/tamo1',
                    lang: '天下分崩，乱之已极，肃竭浅智，窃为君计。',
                },
                {
                    url: 'generals/lusu/god.lusu/tamo2',
                    lang: '天下易主，已为大势，君当据此，以待其时。',
                },
            ],
        },
        ['3v3.lusu.dingzhou']: {
            name: '定州',
            desc: '出牌阶段限一次，你可以交给一名角色两张手牌，然后获得其区域里的一张牌。',
            desc2: '',
            audios: [
                {
                    url: 'generals/lusu/god.lusu/dingzhou1',
                    lang: '今肃亲往，主公何愁不定！',
                },
                {
                    url: 'generals/lusu/god.lusu/dingzhou2',
                    lang: '肃之所至，万事皆平！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.xusheng', {
    title: '江东的铁壁',
    id: 'WU020',
    designer: '淬毒',
    cv: '九命黑猫',
    painter: 'XXX-狗爷（天信）',
    script: '归零',    
    death_audio: '可怜一身胆略，皆随一抔黄土……',
    skills: {
        ['3v3.xusheng.yicheng']: {
            name: '疑城',
            desc: '当己方角色成为敌方角色【杀】的目标后，你可以令其摸一张牌，然后弃置一张手牌，若弃置的为装备牌，改为使用之。',
            desc2: '当己方角色成为【杀】的目标后，你可令其摸一张牌▶其选择：1.弃置一张不为装备牌的手牌；2.使用对应的实体牌均为手牌的装备牌。',
            audios: [
                {
                    url: 'generals/xusheng/yicheng1',
                    lang: '不怕死，就尽管放马过来！',
                },
                {
                    url: 'generals/xusheng/yicheng2',
                    lang: '待末将布下疑城，以退曹贼。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.zhugejin', {
    title: '联盟的维系者',
    id: 'WU018',
    designer: '韩旭',
    cv: '刘以嘉',
    painter: 'LiuHeng',
    script: '归零',
    image_url: 'generals/zhugejin/3v3.zhugejin/image',
    death_audio: '君臣不相负，来世复君臣。',
    skills: {
        ['3v3.zhugejin.huanshi']: {
            name: '缓释',
            desc: '当己方角色的判定牌生效前，你可以打出一张牌代替之。',
            desc2: '当己方角色的判定结果确定前，你可打出对应的实体牌是你的一张牌且与此牌牌名相同的牌▶系统将此牌作为判定牌，将原判定牌置入弃牌堆。\n◆此牌的打出流程中的所有时机均不会生成且此牌视为你未打出过，且你发动〖缓释〗开始的打出流程结束之前，不会插入默认的系统将此实体牌置入弃牌堆的移动事件。',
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
        ['3v3.zhugejin.hongyuan']: {
            name: '弘援',
            desc: '摸牌阶段，你可以少摸一张牌，然后令其他己方角色各摸一张牌。',
            desc2: '摸牌阶段，你可令额定摸牌数-1▶（→）摸牌阶段结束时，你令所有其他已方角色各摸一张牌。',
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
        ['3v3.zhugejin.mingzhe']: {
            name: '明哲',
            desc: '当你于回合外使用或打出红色牌时，或于回合外因弃置而失去一张红色牌后，你可以摸一张牌。',
            desc2: '①当红色牌于你的回合外被使用/打出时，若使用/打出者为你，你可摸一张牌。\n②当你于回合外因弃置而失去一张红色牌后❷，你可摸一张牌。\n③当你于回合外因{因发动时机为“判定结果确定前”的技能或执行技能的时机为“判定结果确定前”的效果而打出牌}而失去一张红色牌后❷，你可摸一张牌。',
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

sgs.GeneralSetting('3v3.lvbu', {
    title: '武的化身',
    id: 'QUN002',
    designer: '游卡石榴',
    cv: '徐少杰',
    painter: '未知',
    script: '归零',
    image_url: 'generals/lvbu/lvbu/image',
    death_url: 'generals/lvbu/3v3.lvbu/death',
    death_audio: '不可能！',
    skills: {
        ['3v3.lvbu.zhanshen']: {
            name: '战神',
            desc: '锁定技，准备阶段，你选择一项未获得的效果获得直到本局结束：\n1.摸牌阶段，多摸一张牌；\n2.使用【杀】造成的伤害+1；\n3.使用【杀】可以额外选择一个目标。',
            desc2: '锁定技，准备阶段开始时，你获得1枚“战神”▶你选择你于此局游戏内未以此法选择过的一个选项：1.（→）摸牌阶段，你令额定摸牌数+1；2.（→）你因执行【杀】的效果对一名角色造成伤害时❶，你令伤害值+1；3.你使用【杀】的额定目标数上限+1。',
            audios: [
                {
                    url: 'generals/lvbu/3v3.lvbu/zhanshen1',
                    lang: '战神既出，谁与争锋。',
                },
                {
                    url: 'generals/lvbu/3v3.lvbu/zhanshen2',
                    lang: '战神降世，神威再临。',
                },
            ],
        },
        ['3v3.lvbu.xiaoxiong']: {
            name: '虓雄',
            desc: '前锋技，“战神”增加第四个效果：“出牌阶段，你可以多使用一张【杀】”。',
            desc2: '',
            audios: [],
        },
    },
});

sgs.GeneralSetting('3v3.kongrong', {
    title: '凛然重义',
    id: 'QUN014',
    designer: '游卡石榴',
    cv: '未知',
    painter: '苍月白龙',
    script: '归零',
    death_audio: '覆巢之下，岂有完卵……',
    skills: {
        ['3v3.kongrong.mingshi']: {
            name: '名士',
            desc: '锁定技，己方其他角色对你造成伤害时，你可以弃置一张牌防止之。\n敌方角色对你造成伤害时，若其手牌数不小于你，伤害-1。',
            desc2: '',
            audios: [
                {
                    url: 'generals/kongrong/mingshi1',
                    lang: '孔门之后，忠孝为先。',
                },
                {
                    url: 'generals/kongrong/mingshi2',
                    lang: '名士之风，仁义高洁。',
                },
            ],
        },
        ['3v3.kongrong.lirang']: {
            name: '礼让',
            desc: '当你的牌因弃置而置入弃牌堆时，你可以将其中的任意张牌交给己方角色。',
            desc2: '当你的牌因弃置而移至弃牌堆后❷，你可将其中的至少一张牌交给己方角色。',
            audios: [
                {
                    url: 'generals/kongrong/lirang1',
                    lang: '夫礼先王以承天之道，以治人之情。',
                },
                {
                    url: 'generals/kongrong/lirang2',
                    lang: '谦者，德之柄也，让者，礼之主也。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('3v3.fuwan', {
    title: '沉毅的国丈',
    id: 'QUN039',
    designer: '嘉言懿行',
    cv: '未知',
    painter: '游漫美绘',
    script: '归零',
    death_audio: '后会有期……',
    skills: {
        ['3v3.fuwan.moukui']: {
            name: '谋溃',
            desc: '每回合限一次，当你使用【杀】指定目标后，你可以选择一项：\n1.摸一张牌；\n2.弃置其中一名目标角色的一张牌。\n背水：若此【杀】被无效或抵消时，该角色弃置你一张牌。',
            desc2: '当【杀】指定第一个目标后，若使用者为你且你于当前回合内未发动过此技能，你可选择：1.摸一张牌▶你获得1枚“谋溃”；2.弃置其中一个目标对应的角色的一张牌▶你获得1枚“谋溃”；3.摸一张牌▶{你弃置其中一个目标对应的角色的一张牌→当此【杀】被其使用的【闪】抵消后，或当对其无效的【杀】对其使用结算结束时[4]，你令其弃置你的一张牌}。',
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

sgs.GeneralSetting('3v3.mateng', {
    title: '驰骋西陲',
    id: 'QUN013',
    designer: '淬毒',
    cv: '龚韶华',
    painter: '君恒文化',
    script: '归零',
    image_url: 'generals/mateng/mateng/image',
    death_audio: '儿子，为爹报仇啊……',
    skills: {
        ['3v3.mateng.mashu']: {
            name: '马术',
            desc: '锁定技，你计算与其他角色的距离-1。',
            desc2: '锁定技，你至其他角色的距离-1。',
            audios: [],
        },
        ['3v3.mateng.xiongyi']: {
            name: '雄异',
            desc: '限定技，出牌阶段限一次，你可以令所有己方角色各摸一张牌，若有己方角色体力值为全场最低，你可以令其中一名角色回复一点体力。\n当你首次进入濒死状态时，此技能视为未发动过，且摸牌数+1。',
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
        ['3v3.mateng.luannian']: {
            name: '乱年',
            desc: '主帅技，当一名己方前锋阵亡后，此技能视为未发动过，且摸牌数+1。',
            desc2: '',
            audios: [ ],
        },
    },
});


export {};
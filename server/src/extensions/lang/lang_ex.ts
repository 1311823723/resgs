sgs.GeneralSetting('ex.caocao', {
    title: '魏武帝',
    id: 'WEI001',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '龚韶华',
    painter: '青骑士',
    script: '归零',
    image_url: 'generals/caocao/ex.caocao/image',
    death_url: 'generals/caocao/ex.caocao/death',
    death_audio: '华佗何在……',
    skills: {
        ['ex.caocao.jianxiong']: {
            name: '奸雄',
            desc: '当你受到伤害后，你可以摸一张牌并获得造成此伤害的牌。',
            desc2: '当你受到伤害后，你可获得1枚“奸”▶你获得是此伤害的渠道的牌对应的所有实体牌，摸一张牌。',
            audios: [
                {
                    url: 'generals/caocao/ex.caocao/jianxiong1',
                    lang: '燕雀安知鸿鹄之志。',
                },
                {
                    url: 'generals/caocao/ex.caocao/jianxiong2',
                    lang: '夫英雄者，胸怀大志，腹有良谋。',
                },
            ],
        },
        ['~ex.caocao.hujia']: {
            name: '护驾',
            desc: '主公技，当你需要使用或打出【闪】时，你可以令其他魏势力角色选择是否替你使用或打出【闪】（视为由你使用或打出）。',
            desc2:
                '主公技，当你并非因响应于需要使用或打出【闪】时❶{发动的技能或执行的技能的延时效果}而需要使用或打出【闪】时❶，你可获得1枚“护”并选择所有其他魏势力角色▶这些角色各选择是否打出【闪】。\n' +
                '◆若你是在需要使用【闪】时❶发动〖护驾〗且：有魏势力角色打出【闪】来进行响应，即在开始打岀流程的同时终止这些角色响应〖护驾〗的流程，所有角色直到此【闪】的打出流程结束之前不能发动任何技能且不能执行任何技能的延时类效果且此【闪】视为其未打出过，{在此打出流程结束之前若其以此法打出的【闪】：有对应的实体牌，不会插入默认的系统将此实体牌置入弃牌堆的移动事件，而是在之后进行的预打出流程中将此实体牌作为你以此法使用的【闪】对应的实体牌；无对应的实体牌，在之后进行的预打出流程中你以此法使用的【闪】无对应的实体牌}；没有魏势力角色打出【闪】来进行响应，终止此【闪】的使用流程，视为你未使用过此【闪】，你能继续使用【闪】来进行响应。',
            audios: [
                {
                    url: 'generals/caocao/ex.caocao/hujia1',
                    lang: '护卫何在！',
                },
                {
                    url: 'generals/caocao/ex.caocao/hujia2',
                    lang: '大胆逆贼！谁可擒之？',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.simayi', {
    title: '狼顾之鬼',
    id: 'WEI002',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '龚韶华',
    painter: '木美人',
    script: '归零',
    death_audio: '我的气数就到这里了么……',
    skills: {
        ['ex.simayi.fankui']: {
            name: '反馈',
            desc: '当你受到1点伤害后，你可以获得伤害来源的一张牌。',
            desc2: '当你受到1点伤害后，你可获得来源的一张牌。',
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
        ['ex.simayi.guicai']: {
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

sgs.GeneralSetting('wz.simayi', {
    title: '狼顾之鬼',
    id: 'WEI002',
    designer: 'KayaK&韩旭',
    prefix: '竞',
    cv: '龚韶华',
    painter: '木美人',
    script: '归零',
    death_audio: '我的气数就到这里了么……',
    skills: {
        ['wz.simayi.fankui']: {
            name: '反馈',
            desc: '当你受到1点伤害后，你可以选择一名角色并选择一项：\n1.观看其手牌并获得其中一张；\n2.获得其装备区或判定区里的一张牌。',
            desc2: '',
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
        ['wz.simayi.guicai']: {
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

sgs.GeneralSetting('ex.zhangliao', {
    title: '前将军',
    id: 'WEI004',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '万小鳖',
    painter: '张帅',
    script: '归零',
    death_audio: '被敌人占了先机，呃啊…………',
    skills: {
        ['ex.zhangliao.tuxi']: {
            name: '突袭',
            desc: '摸牌阶段，你可以少摸任意张牌，然后获得等量名其他角色的各一张手牌。',
            desc2: '摸牌阶段，你可令额定摸牌数-X并选择等量的有手牌的其他角色（X∈[1,你发动此技能前的额定摸牌数终值]）▶你获得这些角色的各一张手牌。',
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

sgs.GeneralSetting('ex.xuchu', {
    title: '虎痴',
    id: 'WEI005',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '未知',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/xuchu/ex.xuchu/image',
    death_url: 'generals/xuchu/ex.xuchu/death',
    death_audio: '丞相，末将尽力了！',
    skills: {
        ['ex.xuchu.luoyi']: {
            name: '裸衣',
            desc: '摸牌阶段开始时，你亮出牌堆顶的三张牌，然后若其中有基本牌、武器牌或【决斗】，你可以获得其中的基本牌、武器牌或【决斗】。\n若如此做，你放弃摸牌，且直到你的下个回合开始，你为伤害来源的【杀】或【决斗】造成的伤害+1。',
            desc2: '摸牌阶段开始时❷，你亮出牌堆顶的三张牌▶若其中有基本牌、武器牌或【决斗】，你可获得其中的基本牌，武器牌和【决斗】▷{你令额定摸牌数改为0→当你于你的下个回合开始之前因执行【杀】或【决斗】的效果而对一名角色造成伤害时❶，你令伤害值+1}。',
            audios: [
                {
                    url: 'generals/xuchu/ex.xuchu/luoyi1',
                    lang: '废话少说，放马过来吧！',
                },
                {
                    url: 'generals/xuchu/ex.xuchu/luoyi2',
                    lang: '过来打一架，对，就是你！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.guojia', {
    title: '早终的先知',
    id: 'WEI006',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '花少关',
    painter: '木美人',
    script: '归零',
    image_url: 'generals/guojia/ex.guojia/image',
    death_url: 'generals/guojia/ex.guojia/death',
    death_audio: '咳，咳……',
    skills: {
        ['ex.guojia.tiandu']: {
            name: '天妒',
            desc: '当你的判定牌生效后，你可以获得此牌。',
            desc2: '当你的判定结果确定后❷，你可获得判定牌。',
            audios: [
                {
                    url: 'generals/guojia/ex.guojia/tiandu1',
                    lang: '那，就这样吧。	',
                },
                {
                    url: 'generals/guojia/ex.guojia/tiandu2',
                    lang: '天意如此么。',
                },
            ],
        },
        ['ex.guojia.yiji']: {
            name: '遗计',
            desc: '当你受到1点伤害后，你可以摸两张牌，然后你可以将至多两张手牌交给一至两名其他角色。',
            desc2: '当你受到1点伤害后，你可摸两张牌▶你可将至多两张手牌交给其他角色。',
            audios: [
                {
                    url: 'generals/guojia/ex.guojia/yiji1',
                    lang: '锦囊妙策，终定社稷。',
                },
                {
                    url: 'generals/guojia/ex.guojia/yiji2',
                    lang: '依此计行，辽东可定。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.zhenji', {
    title: '薄幸的美人',
    id: 'WEI007',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '诺语兰',
    painter: 'Town',
    script: '归零',
    image_url: 'generals/zhenji/ex.zhenji/image',
    death_url: 'generals/zhenji/ex.zhenji/death',
    death_audio: '出亦复何苦，入亦复何愁。',
    skills: {
        ['ex.zhenji.luoshen']: {
            name: '洛神',
            desc: '准备阶段，你可以进行判定，当黑色判定牌生效后，你获得之并可以重复此流程。你以此法获得的牌本回合不计入手牌上限。',
            desc2: '准备阶段开始时，你可判定▶（→）当判定结果确定后❶，若结果为黑色，你获得判定牌（于此回合内称为“秘”）。若结果为黑色，你可重复此流程。你将你弃牌阶段的弃牌规则改为：若你的不为“秘”的手牌数大于你的手牌上限，你弃置X张不为“秘”的手牌（X为你的不为“秘”的手牌数与你的手牌上限之差）。\n◆此流程即“你判定→当判定结果确定后❶，若结果为黑色，你获得判定牌。若结果为黑色，你可重复此流程”。',
            audios: [
                {
                    url: 'generals/zhenji/ex.zhenji/luoshen1',
                    lang: '屏翳收风，川后静波。',
                },
                {
                    url: 'generals/zhenji/ex.zhenji/luoshen2',
                    lang: '冯夷鸣鼓，女娲清歌。',
                },
            ],
        },
        ['ex.zhenji.qingguo']: {
            name: '倾国',
            desc: '你可以将一张黑色手牌当【闪】使用或打出。',
            desc2: '当你需要使用/打出【闪】时❸，你可使用/打出对应的实体牌为你的一张黑色手牌的【闪】。',
            audios: [
                {
                    url: 'generals/zhenji/ex.zhenji/qingguo1',
                    lang: '肩若削成，腰如约素。',
                },
                {
                    url: 'generals/zhenji/ex.zhenji/qingguo2',
                    lang: '延颈秀项，皓质呈露。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wz.zhenji', {
    title: '薄幸的美人',
    id: 'WEI007',
    designer: 'KayaK&韩旭',
    prefix: '竞',
    cv: '诺语兰',
    painter: 'Town',
    script: '归零',
    image_url: 'generals/zhenji/ex.zhenji/image',
    death_url: 'generals/zhenji/ex.zhenji/death',
    death_audio: '出亦复何苦，入亦复何愁。',
    skills: {
        ['wz.zhenji.luoshen']: {
            name: '洛神',
            desc: '准备阶段，你可以进行判定，若结果为黑色，你获得此判定牌且本回合的手牌上限+1，然后你可以重复此流程。',
            desc2: '',
            audios: [
                {
                    url: 'generals/zhenji/ex.zhenji/luoshen1',
                    lang: '屏翳收风，川后静波。',
                },
                {
                    url: 'generals/zhenji/ex.zhenji/luoshen2',
                    lang: '冯夷鸣鼓，女娲清歌。',
                },
            ],
        },
        ['wz.zhenji.qingguo']: {
            name: '倾国',
            desc: '你可以将一张黑色手牌当【闪】使用或打出。',
            desc2: '当你需要使用/打出【闪】时❸，你可使用/打出对应的实体牌为你的一张黑色手牌的【闪】。',
            audios: [
                {
                    url: 'generals/zhenji/ex.zhenji/qingguo1',
                    lang: '肩若削成，腰如约素。',
                },
                {
                    url: 'generals/zhenji/ex.zhenji/qingguo2',
                    lang: '延颈秀项，皓质呈露。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('lidian', {
    title: '深明大义',
    id: 'WEI017',
    designer: 'KayaK',
    cv: '未知',
    painter: '张帅',
    script: '归零',    
    death_audio: '报国杀敌，虽死犹荣……',
    skills: {
        ['lidian.xunxun']: {
            name: '恂恂',
            desc: '摸牌阶段开始时，你可以观看牌堆顶的四张牌，然后将其中的两张牌置于牌堆顶，将其余的牌置于牌堆底。',
            desc2: '摸牌阶段开始时❷，你可将牌堆顶的四张牌扣置入处理区（对你可见）▶你将其中两张牌置于牌堆顶，将其余的牌置于牌堆底。',
            audios: [
                {
                    url: 'generals/lidian/xunxun1',
                    lang: '众将死战，非吾之功。',
                },
                {
                    url: 'generals/lidian/xunxun2',
                    lang: '爱兵如子，胜乃可全。',
                },
            ],
        },
        ['lidian.wangxi']: {
            name: '忘隙',
            desc: '当你对其他角色造成1点伤害后，或受到其他角色造成的1点伤害后，你可以与该角色各摸一张牌。',
            desc2: '当你对其他角色造成1点伤害后，或受到其他角色造成的1点伤害后，若其存活，你可令你与其各摸一张牌。',
            audios: [
                {
                    url: 'generals/lidian/wangxi1',
                    lang: '大丈夫何拘小节。',
                },
                {
                    url: 'generals/lidian/wangxi2',
                    lang: '前尘往事，莫再提起。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.liubei', {
    title: '乱世的枭雄',
    id: 'SHU001',
    designer: 'KayaK',
    prefix: '界',
    cv: '彭博',
    painter: '木美人',
    script: '归零',
    death_audio: '汉室未兴，祖宗未耀，朕实不忍此时西去……',
    skills: {
        ['ex.liubei.rende']: {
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
        ['~ex.liubei.jijiang']: {
            name: '激将',
            desc: '主公技，当你需要使用或打出【杀】时，你可以令其他蜀势力角色选择是否替你使用或打出【杀】（视为由你使用或打出）。',
            desc2:
                '主公技，当你并非因响应于需要使用或打出【杀】时❶{发动的技能或执行的技能的延时效果}而需要使用或打出【杀】时❶，你可获得1枚“激”并选择所有其他蜀势力角色▶这些角色各选择是否打出【杀】。\n' +
                '◆若你是在需要使用【杀】时❶发动〖激将〗且：有蜀势力角色打出【杀】来进行响应，即在开始打出流程的同时终止这些角色响应〖激将〗的流程，所有角色于此【杀】的打出流程期间不能发动任何技能且不能执行任何技能的延时类效果且此【杀】视为其未打出过，{在此打出流程结束之前若其以此法打出的【杀】：有对应的实体牌，不会插入默认的系统将此实体牌置入弃牌堆的移动事件，而是在之后进行的预使用流程中将此实体牌作为你以此法使用的【杀】对应的实体牌；无对应的实体牌，在之后进行的预使用流程中你以此法使用的【杀】无对应的实体牌}；没有蜀势力角色打出【杀】来进行响应，终止此【杀】的使用流程，视为你未使用过此【杀】，你能继续使用【杀】来进行响应。',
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

sgs.GeneralSetting('ex.guanyu', {
    title: '美髯公',
    id: 'SHU002',
    designer: 'KayaK',
    prefix: '界',
    cv: '彭博',
    painter: '俊西Junc',
    script: '归零',
    image_url: 'generals/guanyu/ex.guanyu/image',
    death_url: 'generals/guanyu/ex.guanyu/death',
    death_audio: '桃园一拜，恩义长在。',
    skills: {
        ['ex.guanyu.wusheng']: {
            name: '武圣',
            desc: '你可以将一张红色牌当【杀】使用或打出；\n你使用方块【杀】无距离限制。',
            desc2: '①当你需要使用/打出普【杀】时❸，你可使用/打出对应的实体牌为你的一张红色牌的普【杀】。\n②你使用对应的实体牌为一张方块牌的【杀】无距离关系的限制。',
            audios: [
                {
                    url: 'generals/guanyu/ex.guanyu/wusheng1',
                    lang: '刀锋所向，战无不克。',
                },
                {
                    url: 'generals/guanyu/ex.guanyu/wusheng2',
                    lang: '逆贼，哪里走？！',
                },
            ],
        },
        ['ex.guanyu.yijue']: {
            name: '义绝',
            desc: '出牌阶段限一次，你可以弃置一张牌，然后令一名其他角色展示一张手牌，若此牌为：\n黑色，直到回合结束，其不能使用或打出手牌且所有非锁定技失效，你对其使用红桃【杀】造成的伤害+1；\n红色，你获得之，然后你可以令其回复1点体力。',
            desc2: '出牌阶段限一次，你可弃置一张牌并选择一名有手牌的其他角色▶其展示一张手牌。若其以此法展示的牌为：\n黑色，其于此回合内使用或打出的牌对应的所有实体牌不能均是其手牌区里的牌，且其所有未带有“锁定技”标签的武将技能于此回合内无效→当你于此回合内因执行红桃【杀】的效果而对其造成伤害时❶，若使用者为你，你令伤害值+1；\n红色，你获得此牌，可令其回复1点体力。',
            audios: [
                {
                    url: 'generals/guanyu/ex.guanyu/yijue1',
                    lang: '恩已断，义当绝！',
                },
                {
                    url: 'generals/guanyu/ex.guanyu/yijue2',
                    lang: '关某向来恩怨分明。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('olex.zhangfei', {
    title: '万夫不当',
    id: 'SHU003',
    designer: 'KayaK',
    prefix: '界',
    cv: '阎仞霆',
    painter: '宋其金',
    script: '归零',
    image_url: 'generals/zhangfei/ex.zhangfei/image',
    death_url: 'generals/zhangfei/ex.zhangfei/death',
    death_audio: '桃园一拜，此生无憾！',
    skills: {
        ['olex.zhangfei.paoxiao']: {
            name: '咆哮',
            desc: '锁定技，你使用【杀】无次数限制；\n若你使用的【杀】被【闪】抵消，你本回合下一次造成【杀】的伤害时，此伤害+1。',
            desc2: '锁定技，你使用【杀】无次数的限制。',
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
        ['olex.zhangfei.tishen']: {
            name: '替身',
            desc: '限定技，准备阶段，你可以将体力回复至上限，然后摸X张牌（X为你本次回复的体力值）。',
            desc2: '锁定技，你使用【杀】无次数的限制。',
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

sgs.GeneralSetting('ex.zhugeliang', {
    title: '迟暮的丞相',
    id: 'SHU004',
    designer: 'KayaK',
    prefix: '界',
    cv: '马洋',
    painter: 'Thinking',
    script: '归零',
    image_url: 'generals/zhugeliang/ex.zhugeliang/image',
    death_url: 'generals/zhugeliang/ex.zhugeliang/death',
    death_audio: '穷尽毕生，有憾无悔。……',
    skills: {
        ['ex.zhugeliang.guanxing']: {
            name: '观星',
            desc: '准备阶段，你可以观看牌堆顶的五张牌（若存活角色数小于4则改为三张），然后将这些牌以任意顺序置于牌堆顶或牌堆底。\n若你将这些牌均置于牌堆底，则结束阶段你可以再发动一次“观星”。',
            desc2: '①准备阶段开始时，你可将牌堆顶的（4+sgn(X-3.5)[1]）张牌扣置入处理区（对你可见）▶你将其中任意数量的牌置于牌堆顶，获得Y枚“观”（Y为你以此法置于牌堆顶的牌数），将其余的牌置于牌堆底→结束阶段开始时，若你没有“观”，你可将牌堆顶的（4+sgn(X-3.5)）张牌扣置入处理区（对你可见）▷你将其中任意数量的牌置于牌堆顶，将其余的牌置于牌堆底。（X为角色数）\n②回合结束前❹，你弃所有“观”。\n◆〖观星②〗不会无效。',
            audios: [
                {
                    url: 'generals/zhugeliang/ex.zhugeliang/guanxing1',
                    lang: '天星之变，吾窥探一二。',
                },
                {
                    url: 'generals/zhugeliang/ex.zhugeliang/guanxing2',
                    lang: '星途莫测，细细推敲。',
                },
            ],
        },
        ['ex.zhugeliang.kongcheng']: {
            name: '空城',
            desc: '锁定技，若你没有手牌，你不能成为【杀】或【决斗】的目标。',
            desc2: '锁定技，若你没有手牌，你不是【杀】或【决斗】的合法目标。',
            audios: [
                {
                    url: 'generals/zhugeliang/ex.zhugeliang/kongcheng1',
                    lang: '淡然相对，转危为安。',
                },
                {
                    url: 'generals/zhugeliang/ex.zhugeliang/kongcheng2',
                    lang: '绝处逢生，此招慎用。',
                },
            ],
        },
    },
});


sgs.GeneralSetting('ex.machao', {
    title: '一骑当千',
    id: 'SHU006',
    designer: 'KayaK',
    prefix: '界',
    cv: '彭博',
    painter: 'KayaK&木美人&张帅',
    script: '归零',
    death_audio: '请将我葬在西凉……',
    skills: {
        ['ex.machao.mashu']: {
            name: '马术',
            desc: '锁定技，你计算与其他角色的距离-1。',
            desc2: '锁定技，你至其他角色的距离-1。',
            audios: [            ],
        },
        ['ex.machao.tieqi']: {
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
    },
});


sgs.GeneralSetting('ex.huangyueying', {
    title: '归隐的杰女',
    id: 'SHU007',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '水原',
    painter: 'Ask',
    script: '归零',
    image_url: 'generals/huangyueying/ex.huangyueying/image',
    death_url: 'generals/huangyueying/ex.huangyueying/death',
    death_audio: '我的面容，有吓到你吗……',
    skills: {
        ['ex.huangyueying.jizhi']: {
            name: '集智',
            desc: '当你使用非转化的普通锦囊牌时，你可以摸一张牌。若此牌为基本牌，你可以弃置此牌，然后本回合手牌上限+1。',
            desc2: '当非转化的普通锦囊牌A被使用时，若使用者为你，你可摸一张牌B▶若牌B在你的手牌区里为基本牌，你可弃置牌B▷你的手牌上限于此回合内+1。',
            audios: [
                {
                    url: 'generals/huangyueying/ex.huangyueying/jizhi1',
                    lang: '得上通，智集心。',
                },
                {
                    url: 'generals/huangyueying/ex.huangyueying/jizhi2',
                    lang: '集万千才智，致巧趣鲜用。',
                },
            ],
        },
        ['ex.huangyueying.qicai']: {
            name: '奇才',
            desc: '锁定技，你使用锦囊牌无距离限制；\n其他角色不能弃置你装备区里的宝物牌和防具牌。',
            desc2: '①锁定技，你使用锦囊牌无距离关系的限制。\n②锁定技，当有牌因其他角色的弃置而移动前❷，若其中有你的装备区里的防具牌或宝物牌，你取消你的装备区里的防具牌和宝物牌的此次移动。',
            audios: [],
        },
    },
});

sgs.GeneralSetting('wz.huangyueying', {
    title: '归隐的杰女',
    id: 'SHU007',
    designer: 'KayaK&韩旭',
    prefix: '竞',
    cv: '水原',
    painter: 'Ask',
    script: '归零',
    image_url: 'generals/huangyueying/ex.huangyueying/image',
    death_url: 'generals/huangyueying/ex.huangyueying/death',
    death_audio: '我的面容，有吓到你吗……',
    skills: {
        ['wz.huangyueying.jizhi']: {
            name: '集智',
            desc: '当你使用一张非转化锦囊牌时，你可以摸一张牌且本回合的手牌上限+1。',
            desc2: '当非转化的锦囊牌A被使用时，若使用者为你，你可摸一张牌▶你的手牌上限于此回合内+1。',
            audios: [
                {
                    url: 'generals/huangyueying/ex.huangyueying/jizhi1',
                    lang: '得上通，智集心。',
                },
                {
                    url: 'generals/huangyueying/ex.huangyueying/jizhi2',
                    lang: '集万千才智，致巧趣鲜用。',
                },
            ],
        },
        ['wz.huangyueying.qicai']: {
            name: '奇才',
            desc: '锁定技，你使用锦囊牌无距离限制；\n其他角色不能弃置你装备区里的宝物牌和防具牌。',
            desc2: '①锁定技，你使用锦囊牌无距离关系的限制。\n②锁定技，当有牌因其他角色的弃置而移动前❷，若其中有你的装备区里的防具牌或宝物牌，你取消你的装备区里的防具牌和宝物牌的此次移动。',
            audios: [],
        },
    },
});

sgs.GeneralSetting('ex.sunquan', {
    title: '年轻的贤君',
    id: 'WU001',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '马洋',
    painter: '凝聚永恒',
    script: '归零',
    image_url: 'generals/sunquan/ex.sunquan/image',
    death_url: 'generals/sunquan/ex.sunquan/death',
    death_audio: '锦绣江东，岂能失于我手……',
    skills: {
        ['ex.sunquan.zhiheng']: {
            name: '制衡',
            desc: '出牌阶段限一次，你可以弃置任意张牌，然后摸等量的牌。\n若你以此法弃置了所有手牌，你多摸一张牌。',
            desc2: '出牌阶段限一次，你可弃置至少一张牌▶若你以此法弃置的牌中：包括所有手牌，你摸X+1张牌；未包括所有手牌或没有手牌，你摸X张牌。（X为你以此法弃置的牌数）',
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
        ['~ex.sunquan.jiuyuan']: {
            name: '救援',
            desc: '主公技，当其他吴势力角色对其使用【桃】时，若其体力值大于你，其可以改为令你回复1点体力，然后其摸一张牌。',
            desc2: '主公技，当【桃】指定一名吴势力角色为目标时，若使用者为该角色且其体力值大于你的体力值且你已受伤且你是与此牌的目标列表中的所有目标均无对应关系的角色，你令其选择：1.可将此【桃】转移给你▶（→）当此【桃】使用结算结束后❷，其摸一张牌；2.弃1枚“救”▶你获得1枚“援”。',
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

sgs.GeneralSetting('ex.ganning', {
    title: '锦帆游侠',
    id: 'WU002',
    designer: 'KayaK',
    prefix: '界',
    cv: '未知',
    painter: '巴萨小马',
    script: '归零',
    image_url: 'generals/ganning/ex.ganning/image',
    death_url: 'generals/ganning/ex.ganning/death',
    death_audio: '别管我，继续杀。',
    skills: {
        ['ex.ganning.qixi']: {
            name: '奇袭',
            desc: '你可以将一张黑色牌当【过河拆桥】使用。',
            desc2: '当你需要使用【过河拆桥】时❸，你可使用对应的实体牌为你的一张黑色牌的【过河拆桥】。',
            audios: [
                {
                    url: 'generals/ganning/ex.ganning/qixi1',
                    lang: '弟兄们，准备动手！',
                },
                {
                    url: 'generals/ganning/ex.ganning/qixi2',
                    lang: '你用不了这么多了！',
                },
            ],
        },
        ['ex.ganning.fenwei']: {
            name: '奋威',
            desc: '限定技，当一张锦囊牌指定多个目标后，你可以令此牌对其中任意个目标无效。',
            desc2: '限定技，当锦囊牌指定第一个目标后，若目标对应的角色数大于1，你可获得1枚“奋”并选择其中的至少一个目标▶此牌对你以此法选择的这些目标均无效。',
            audios: [
                {
                    url: 'generals/ganning/ex.ganning/fenwei1',
                    lang: '哼！敢欺我东吴无人！',
                },
                {
                    url: 'generals/ganning/ex.ganning/fenwei2',
                    lang: '奋勇当先，威名远扬！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wz.ganning', {
    title: '锦帆游侠',
    id: 'WU002',
    designer: 'KayaK&游卡石榴',
    prefix: '竞',
    cv: '未知',
    painter: '巴萨小马',
    script: '归零',
    image_url: 'generals/ganning/ex.ganning/image',
    death_url: 'generals/ganning/ex.ganning/death',
    death_audio: '别管我，继续杀。',
    skills: {
        ['wz.ganning.qixi']: {
            name: '奇袭',
            desc: '你可以将一张黑色牌当【过河拆桥】使用。',
            desc2: '当你需要使用【过河拆桥】时❸，你可使用对应的实体牌为你的一张黑色牌的【过河拆桥】。',
            audios: [
                {
                    url: 'generals/ganning/ex.ganning/qixi1',
                    lang: '弟兄们，准备动手！',
                },
                {
                    url: 'generals/ganning/ex.ganning/qixi2',
                    lang: '你用不了这么多了！',
                },
            ],
        },
        ['wz.ganning.fenwei']: {
            name: '奋威',
            desc: '每轮限一次，当目标数大于1的锦囊牌指定目标后，你可以令此牌对其中任意个目标无效。',
            desc2: '每轮限一次，当锦囊牌指定第一个目标后，若目标对应的角色数大于1，你可获得1枚“奋”并选择其中的至少一个目标▶此牌对你以此法选择的这些目标均无效。',
            audios: [
                {
                    url: 'generals/ganning/ex.ganning/fenwei1',
                    lang: '哼！敢欺我东吴无人！',
                },
                {
                    url: 'generals/ganning/ex.ganning/fenwei2',
                    lang: '奋勇当先，威名远扬！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.huanggai', {
    title: '轻身为国',
    id: 'WU004',
    designer: 'KayaK',
    prefix: '界',
    cv: '徐少杰',
    painter: 'G.G.G.',
    script: '归零',
    death_audio: '盖，有负公瑾重托……',
    skills: {
        ['ex.huanggai.kurou']: {
            name: '苦肉',
            desc: '出牌阶段限一次，你可以弃置一张牌，然后失去1点体力。',
            desc2: '出牌阶段限一次，你可弃置一张牌▶你失去1点体力。',
            audios: [
                {
                    url: 'generals/huanggai/kurou1',
                    lang: '我这把老骨头不算什么。',
                },
                {
                    url: 'generals/huanggai/kurou2',
                    lang: '为成大义，死不足惜！',
                },
            ],
        },
        ['ex.huanggai.zhaxiang']: {
            name: '诈降',
            desc: '锁定技，当你失去1点体力后，你摸三张牌，然后若此时为你的出牌阶段内，则此阶段你使用【杀】的次数上限+1、使用红色【杀】无距离限制且不能被【闪】响应。',
            desc2: '锁定技，当你失去1点体力后，你摸三张牌▶若此时在你的出牌阶段内，你于此阶段内{使用红色【杀】无距离关系的限制且你使用的红色【杀】不是【闪】的合法目标}，且你使用【杀】的次数上限于此阶段内+1。',
            audios: [
                {
                    url: 'generals/huanggai/zhaxiang1',
                    lang: '铁索连舟而行，东吴水师可破！',
                },
                {
                    url: 'generals/huanggai/zhaxiang2',
                    lang: '两军阵前，不斩降将！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.zhouyu', {
    title: '大都督',
    id: 'WU005',
    designer: 'KayaK',
    prefix: '界',
    cv: '刘以嘉',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhouyu/ex.zhouyu/image',
    death_audio: '既生瑜，何生亮。既生瑜，何生亮！',
    skills: {
        ['ex.zhouyu.yingzi']: {
            name: '英姿',
            desc: '锁定技，摸牌阶段，你多摸一张牌；\n你的手牌上限与你的体力上限相等。',
            desc2: '①锁定技，摸牌阶段，你令额定摸牌数+1。②锁定技，你的手牌上限为X（X为你的体力上限）。',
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
        ['ex.zhouyu.fanjian']: {
            name: '反间',
            desc: '出牌阶段限一次，你可以展示一张手牌并交给一名其他角色，令其选择一项：1.展示所有手牌，然后弃置与此牌花色相同的所有牌；2.失去1点体力。',
            desc2: '出牌阶段限一次，你可展示一张手牌▶你将此牌交给一名角色。其选择：1.展示所有手牌，弃置与你以此法展示的牌花色相同的所有牌；2.失去1点体力。',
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

sgs.GeneralSetting('wz.zhouyu', {
    title: '大都督',
    id: 'WU005',
    designer: 'KayaK',
    prefix: '竞',
    cv: '刘以嘉',
    painter: 'KayaK',
    script: '归零',
    image_url: 'generals/zhouyu/ex.zhouyu/image',
    death_audio: '既生瑜，何生亮。既生瑜，何生亮！',
    skills: {
        ['wz.zhouyu.yingzi']: {
            name: '英姿',
            desc: '锁定技，摸牌阶段，你多摸一张牌；\n你的手牌上限与你的体力上限相等。',
            desc2: '①锁定技，摸牌阶段，你令额定摸牌数+1。②锁定技，你的手牌上限为X（X为你的体力上限）。',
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
        ['wz.zhouyu.fanjian']: {
            name: '反间',
            desc: '出牌阶段限一次，你可以展示一张手牌，将其交给一名角色并令其本回合非锁定技失效，然后其选择一项：\n1.展示所有手牌，并弃置与其颜色相同的所有牌（至少两张）；\n2.失去1点体力。',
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

sgs.GeneralSetting('ex.daqiao', {
    title: '矜持之花',
    id: 'WU006',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '未知',
    painter: 'DH',
    script: '归零',
    image_url: 'generals/daqiao/ex.daqiao/image',
    death_url: 'generals/daqiao/ex.daqiao/death',
    death_audio: '伯符，再也没人能欺负我了……',
    skills: {
        ['ex.daqiao.guose']: {
            name: '国色',
            desc: '出牌阶段限一次，你可以选择一项：\n1.将一张方块牌当【乐不思蜀】使用；\n2.弃置一张方块牌并弃置场上的一张【乐不思蜀】。选择完成后，你摸一张牌。',
            desc2: '出牌阶段限一次，你可选择：1.使用对应的实体牌为你的一张方块牌的【乐不思蜀】▶你摸一张牌；2.弃置一张方块牌并选择一名判定区里有【乐不思蜀】对应的实体牌的角色▶你弃置其判定区里的【乐不思蜀】对应的实体牌，摸一张牌。',
            audios: [
                {
                    url: 'generals/daqiao/ex.daqiao/guose1',
                    lang: '旅途劳顿，请下马休整吧~',
                },
                {
                    url: 'generals/daqiao/ex.daqiao/guose2',
                    lang: '还没到休息的时候！',
                },
            ],
        },
        ['ex.daqiao.liuli']: {
            name: '流离',
            desc: '当你成为【杀】的目标时，你可以弃置一张牌并将此【杀】转移给你攻击范围内的一名其他角色。',
            desc2: '当你成为【杀】的目标时，你可弃置一张牌并选择你的攻击范围内的一名是此【杀】的合法目标且与此牌的目标列表中的所有目标均无对应关系的角色（距离关系限制规则对此次合法性检测不产生影响）▶此【杀】转移给该角色。',
            audios: [
                {
                    url: 'generals/daqiao/ex.daqiao/liuli1',
                    lang: '帮帮人家嘛~',
                },
                {
                    url: 'generals/daqiao/ex.daqiao/liuli2',
                    lang: '伯符不在身边，我要自己保重！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.luxun', {
    title: '儒生雄才',
    id: 'WU007',
    designer: '韩旭',
    prefix: '界',
    cv: '刘以嘉',
    painter: 'depp',
    script: '归零',
    image_url: 'generals/luxun/ex.luxun/image',
    death_url: 'generals/luxun/ex.luxun/death',
    death_audio: '我的未竟之业……',
    skills: {
        ['ex.luxun.qianxun']: {
            name: '谦逊',
            desc: '当一张延时锦囊牌或其他角色使用的普通锦囊牌对你生效时，若你是此牌唯一目标，你可以将所有手牌扣置于武将牌上，然后此回合结束时，你获得这些牌。',
            desc2: '①当普通锦囊牌对你生效时，若使用者不为你且此牌的目标对应的角色数为1，你可将所有手牌扣置于武将牌上（均称为“节”）▶（→）当前回合结束前❶，你获得所有“节”。\n②当延时锦囊牌对你生效时，你可将所有手牌扣置于武将牌上（均称为“节”）▶（→）当前回合结束前❶，你获得所有“节”。',
            audios: [
                {
                    url: 'generals/luxun/ex.luxun/qianxun1',
                    lang: '谦谦君子，温润如玉。',
                },
                {
                    url: 'generals/luxun/ex.luxun/qianxun2',
                    lang: '满招损，谦受益。',
                },
            ],
        },
        ['ex.luxun.lianying']: {
            name: '连营',
            desc: '当你失去手牌后，若你没有手牌，你可以令至多X名角色各摸一张牌（X为你此次失去的手牌数）。',
            desc2: '当你失去手牌后❷，若你没有手牌，你可获得1枚“联营”并选择至多X名角色▶这些角色各摸一张牌（X为你此次失去的手牌数）。',
            audios: [
                {
                    url: 'generals/luxun/ex.luxun/lianying1',
                    lang: '生生不息，源源不绝。',
                },
                {
                    url: 'generals/luxun/ex.luxun/lianying2',
                    lang: '失之淡然，得之坦然。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.sunshangxiang', {
    title: '弓腰姬',
    id: 'WU008',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '蟲蟲鸭',
    painter: 'Thinking',
    script: '归零',
    image_url: 'generals/sunshangxiang/ex.sunshangxiang/image',
    death_url: 'generals/sunshangxiang/ex.sunshangxiang/death',
    death_audio: '哎呀，这次弓箭射歪了……',
    skills: {
        ['ex.sunshangxiang.jieyin']: {
            name: '结姻',
            desc: '出牌阶段限一次，你可以选择一名其他[1]男性角色并弃置一张手牌或将一张装备牌置入其装备区。\n然后你与其体力值较高的角色摸一张牌，体力值较低的角色回复1点体力。',
            desc2: '出牌阶段限一次，你可选择一名其他[2]男性角色并选择：{1.弃置一张手牌；2.将一张装备牌置入其装备区}▶若其体力值：小于你，{你摸一张牌，其回复1点体力}；大于你，{其摸一张牌，你回复1点体力}。',
            audios: [
                {
                    url: 'generals/sunshangxiang/ex.sunshangxiang/jieyin1',
                    lang: '得遇夫君，妾身福分。',
                },
                {
                    url: 'generals/sunshangxiang/ex.sunshangxiang/jieyin2',
                    lang: '随夫嫁娶，宜室宜家。',
                },
            ],
        },
        ['ex.sunshangxiang.xiaoji']: {
            name: '枭姬',
            desc: '当你失去装备区里的一张牌后，你可以摸两张牌。',
            desc2: '你失去装备区里的一张牌后❷，你可摸两张牌。',
            audios: [
                {
                    url: 'generals/sunshangxiang/ex.sunshangxiang/xiaoji1',
                    lang: '剑利弓急，你可打不过我的。',
                },
                {
                    url: 'generals/sunshangxiang/ex.sunshangxiang/xiaoji2',
                    lang: '我会的武器，可多着呢。',
                },
            ],
        },
    },
});
sgs.GeneralSetting('ex.huatuo', {
    title: '神医',
    id: 'QUN001',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '彭博',
    painter: '琛·美弟奇',
    script: '归零',
    death_audio: '生老病死，命不可违……',
    skills: {
        ['ex.huatuo.jijiu']: {
            name: '急救',
            desc: '你的回合外，你可以将一张红色牌当【桃】使用。',
            desc2: '当你于回合外需要使用【桃】时❸，你可使用对应的实体牌为你的一张红色牌的【桃】。',
            audios: [
                {
                    url: 'generals/huatuo/jijiu1',
                    lang: '救死扶伤，悬壶济世。',
                },
                {
                    url: 'generals/huatuo/jijiu2',
                    lang: '妙手仁心，药到病除。',
                },
            ],
        },
        ['ex.huatuo.qingnang']: {
            name: '青囊',
            desc: '出牌阶段限一次，你可以弃置一张手牌，然后令一名角色回复1点体力。若弃置的牌为红色，你可以再次发动此技能（不能选择本回合选择过的角色）。',
            desc2: '出牌阶段限一次，你可弃置一张手牌并选择一名已受伤且你于此回合内未以此法选择过的角色▶其回复1点体力。若你以此法弃置的牌为红色，你令此技能于此阶段内的发动次数上限+1。',
            audios: [
                {
                    url: 'generals/huatuo/qingnang1',
                    lang: '舒活筋络，方解病痛之苦。',
                },
                {
                    url: 'generals/huatuo/qingnang2',
                    lang: '悬丝诊脉，顽疾可医。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.lvbu', {
    title: '武的化身',
    id: 'QUN002',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '徐少杰',
    painter: '张帅',
    script: '归零',
    image_url: 'generals/lvbu/ex.lvbu/image',
    death_url: 'generals/lvbu/ex.lvbu/death',
    death_audio: '我竟然输了…不可能！',
    skills: {
        ['ex.lvbu.wushuang']: {
            name: '无双',
            desc: '锁定技，你使用的【杀】需两张【闪】才能抵消；\n与你进行【决斗】的角色每次需打出两张【杀】。',
            desc2: '①锁定技，当【杀】指定目标后，若使用者为你，你将此目标对应的角色抵消此【杀】的方式改为依次使用两张【闪】。②锁定技，当【决斗】指定目标后，若使用者为你，你将此【决斗】的作用效果改为{由目标对应的角色开始，其与你以"其，其，你，其，其，你……"的顺序依次打出【杀】，直到其与你中的一名角色未打出【杀】。未打出【杀】的角色受到其与你中的另一名角色造成的1点普通伤害}。③锁定技，当你成为【决斗】的目标后，若此【决斗】的作用效果：未受到过〖无双②〗的影响，你将此【决斗】的作用效果改为{由目标对应的角色开始，其与你以"其，你，你，其，你，你……"的顺序依次打出【杀】，直到其与你中的一名角色未打出【杀】。未打出【杀】的角色受到其与你中的另一名角色造成的1点普通伤害}；受到过〖无双②〗的影响，你将此【决斗】的作用效果改为{由目标对应的角色开始，其与你以"其，其，你，你，其，其，你，你……"的顺序依次打出【杀】，直到其与你中的一名角色未打出【杀】。未打出【杀】的角色受到其与你中的另一名角色造成的1点普通伤害}。',
            audios: [
                {
                    url: 'generals/lvbu/ex.lvbu/wushuang1',
                    lang: '还有哪个敢挑战我？',
                },
                {
                    url: 'generals/lvbu/ex.lvbu/wushuang2',
                    lang: '三个齐上，也不是我的对手！',
                },
            ],
        },
        ['ex.lvbu.liyu']: {
            name: '利驭',
            desc: '当你使用【杀】对一名其他角色造成伤害后，你可以获得其区域里的一张牌，然后若获得的牌：\n不为装备牌，其摸一张牌；\n为装备牌，你视为对其选择的另一名角色使用一张【决斗】。',
            desc2: '当你对一名其他角色A造成渠道为【杀】的伤害后，你可（正面朝上移动）获得A区域里的一张牌▶若你以此法获得的牌以此法进入过你的手牌区且在你的手牌区里会是：不为装备牌的牌，A摸一张牌；装备牌，{A选择除A外的一名是你使用无对应的实体牌的【决斗】的合法目标的角♯♯。你对B使用无对应的实体牌的【决斗】}。',
            audios: [
                {
                    url: 'generals/lvbu/ex.lvbu/liyu1',
                    lang: '大丈夫，相时而动。',
                },
                {
                    url: 'generals/lvbu/ex.lvbu/liyu2',
                    lang: '人不为己，天诛地灭。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.diaochan', {
    title: '绝世的舞姬',
    id: 'QUN003',
    designer: 'KayaK',
    prefix: '界',
    cv: '蟲蟲鸭',
    painter: '木美人',
    script: '归零',
    image_url: 'generals/diaochan/ex.diaochan/image',
    death_url: 'generals/diaochan/ex.diaochan/death',
    death_audio: '我的任务，终于完成了……',
    skills: {
        ['ex.diaochan.lijian']: {
            name: '离间',
            desc: '出牌阶段限一次，你可以弃置一张牌并选择两名其他男性角色，然后令其中一名男性角色视为对另一名男性角色使用一张【决斗】。',
            desc2: '出牌阶段限一次，你可弃置一张牌并选择一名能使用无对应的实体牌的【决斗】的其他男性角色A和一名是A使用无对应的实体牌的【决斗】的合法目标的其他男性角色B▶A对B使用无对应的实体牌的【决斗】。',
            audios: [
                {
                    url: 'generals/diaochan/ex.diaochan/lijian1',
                    lang: '赢家，才能得到我。',
                },
                {
                    url: 'generals/diaochan/ex.diaochan/lijian2',
                    lang: '这场比赛，将军可要赢哦~',
                },
            ],
        },
        ['ex.diaochan.biyue']: {
            name: '闭月',
            desc: '结束阶段，你可以摸一张牌，若你没有手牌，改为摸两张牌。',
            desc2: '结束阶段开始时，若你：有手牌，你可摸一张牌；没有手牌，你可摸两张牌。',
            audios: [
                {
                    url: 'generals/diaochan/ex.diaochan/biyue1',
                    lang: '水映月明，芙蓉照倩影。',
                },
                {
                    url: 'generals/diaochan/ex.diaochan/biyue2',
                    lang: '梦蝶幻月，如沫虚妄。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('olex.xiahouyuan', {
    version: 'OL',
    title: '疾行的猎豹',
    id: 'WEI008',
    designer: 'KayaK&韩旭',
    prefix: '界',
    cv: '马小凯',
    painter: '李秀森',
    script: '归零',
    image_url: 'generals/xiahouyuan/olex.xiahouyuan/image',
    death_url: 'generals/xiahouyuan/olex.xiahouyuan/death',
    death_audio: '我的速度，还是不够……',
    skills: {
        ['olex.xiahouyuan.shensu']: {
            name: '神速',
            desc: '你可以做出如下选择：\n1.跳过判定阶段和摸牌阶段；\n2.跳过出牌阶段并弃置一张装备牌；\n3.跳过弃牌阶段并翻面。\n你每选择一项，便视为你使用一张无距离限制的【杀】。',
            desc2: '①判定阶段开始前，你可跳过此阶段和摸牌阶段并选择是你使用无对应的实体牌的普【杀】的合法目标的一名角色▶你对其使用无对应的实体牌的普【杀】。②出牌阶段开始前，若你未跳过过此阶段，你可弃置一张装备牌并选择是你使用无对应的实体牌的普【杀】的合法目标的一名角色▶你对其使用无对应的实体牌的普【杀】，跳过此阶段。③弃牌阶段开始前，若你未跳过过此阶段，你可翻面并选择是你使用无对应的实体牌的普【杀】的合法目标的一名角色▶你对其使用无对应的实体牌的普【杀】，跳过此阶段。',
            audios: [
                {
                    url: 'generals/xiahouyuan/olex.xiahouyuan/shensu1',
                    lang: '奔轶绝尘，不留踪影。',
                },
                {
                    url: 'generals/xiahouyuan/olex.xiahouyuan/shensu2',
                    lang: '健步如飞，破敌不备。',
                },
            ],
        },
        ['olex.xiahouyuan.shebian']: {
            name: '设变',
            desc: '当你翻面时，你可以移动场上的一张装备牌。',
            desc2: '当你翻面后，你可将一名角色的装备区里的一张牌置入另一名角色的装备区。',
            audios: [
                {
                    url: 'generals/xiahouyuan/olex.xiahouyuan/shebian1',
                    lang: '设变力战，虏敌千万。',
                },
                {
                    url: 'generals/xiahouyuan/olex.xiahouyuan/shebian2',
                    lang: '随机应变，临机设变。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.weiyan', {
    version: '手杀',
    title: '嗜血的独狼',
    id: 'SHU009',
    designer: '桃花僧',
    prefix: '界',
    cv: '拜跃',
    painter: '瞌瞌一休',
    script: '归零',
    death_audio: '奸贼……害我……',
    skills: {
        ['ex.weiyan.kuanggu']: {
            name: '狂骨',
            desc: '当你对距离为1的一名角色造成1点伤害后，你可以回复1点体力或摸一张牌。',
            desc2: '当你对一名角色造成1点伤害后，若你至其的距离于其因受到此伤害而扣减体力前小于2，你可选择：1.回复1点体力；2.摸一张牌。',
            audios: [
                {
                    url: 'generals/weiyan/kuanggu1',
                    lang: '哈哈哈哈哈哈，赢你还不容易！',
                },
                {
                    url: 'generals/weiyan/kuanggu2',
                    lang: '哼！也不看看我是何人！',
                },
            ],
        },
        ['ex.weiyan.qimou']: {
            name: '奇谋',
            desc: '限定技，出牌阶段，你可以失去任意点体力，然后你于此阶段内计算与其他角色的距离-X，且你可以多使用X张【杀】（X为你以此法失去的体力值）。',
            desc2: '限定技，出牌阶段，你可失去至少1点体力▶你至其他角色的距离于此阶段内-X且你于此阶段[3]内使用【杀】的次数上限+X（X为你以此法失去的体力数）。',
            audios: [
                {
                    url: 'generals/weiyan/qimou1',
                    lang: '成王败寇，怎可有勇无谋？	',
                },
                {
                    url: 'generals/weiyan/qimou2',
                    lang: '且不要因为暂时的得失而胆怯。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.huangzhong', {
    version: '手杀',
    title: '老当益壮',
    id: 'SHU008',
    designer: '凌天翼',
    prefix: '界',
    cv: '未知',
    painter: '玖等仁品',
    script: '归零',
    image_url: 'generals/huangzhong/ex.huangzhong/image',
    death_url: 'generals/huangzhong/ex.huangzhong/death',
    death_audio: '把我的弓，拿来，呃……',
    skills: {
        ['ex.huangzhong.liegong']: {
            name: '烈弓',
            desc: '你使用【杀】可以选择距离不大于此【杀】点数的角色为目标。\n当你使用【杀】指定一名角色为目标后，你可以根据下列条件执行相应的效果：\n1.其手牌数不大于你的手牌数，其不能使用【闪】响应此【杀】；\n2.其体力值不小于你的体力值，此【杀】伤害+1。',
            desc2: '①你使用的对应实体牌数为1的【杀】的使用目标改为“你的攻击范围内的一名其他角色或你距离不大于X的一名其他角色（X为此【杀】的点数）”。\n②当【杀】指定目标后，若使用者为你且此目标对应的角色的手牌数：不大于你的手牌数且其体力值小于你的体力值，你可令此【杀】于对此目标进行的使用结算中不是其使用【闪】的合法目标；大于你的手牌数且其体力值不小于你的体力值，你可令此【杀】于对此目标进行的使用结算中的伤害值基数+1；不大于你的手牌数且其体力值不小于你的体力值，你可令此【杀】于对此目标进行的使用结算中的伤害值基数+1且不是其使用【闪】的合法目标。',
            audios: [
                {
                    url: 'generals/huangzhong/ex.huangzhong/liegong1',
                    lang: '弓不离手，自有转机。	',
                },
                {
                    url: 'generals/huangzhong/ex.huangzhong/liegong2',
                    lang: '箭阵开道，所向无敌。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.xunyu', {
    version: '手杀',
    title: '王佐之才',
    id: 'WEI013',
    designer: 'KayaK&Loun老萌',
    prefix: '界',
    cv: '杨祖淏',
    painter: '青岛磐蒲',
    script: '归零',
    image_url: 'generals/xunyu/ex.xunyu/image',
    death_url: 'generals/xunyu/ex.xunyu/death',
    death_audio: '命不由人，徒叹奈何……',
    skills: {
        ['ex.xunyu.quhu']: {
            name: '驱虎',
            desc: '出牌阶段限一次，你可以与一名体力值大于你的角色拼点：\n若你赢，该角色对其攻击范围内你选择的一名角色造成1点伤害；\n若你没赢，该角色对你造成1点伤害。',
            desc2: '出牌阶段限一次，你可与一名体力值大于你的角色拼点▶若你：赢，其对其攻击范围内你选择的一名角色造成1点普通伤害；未赢，其对你造成1点普通伤害。',
            audios: [
                {
                    url: 'generals/xunyu/ex.xunyu/quhu1',
                    lang: '驱虎伤敌，保我无虞。',
                },
                {
                    url: 'generals/xunyu/ex.xunyu/quhu2',
                    lang: '无需费我一兵一卒。',
                },
            ],
        },
        ['ex.xunyu.jieming']: {
            name: '节命',
            desc: '当你受到1点伤害后，你可以令一名角色摸两张牌，然后若其手牌数小于其体力上限，你摸一张牌。',
            desc2: '当你受到1点伤害后，你可令一名角色摸两张牌▶若其手牌数小于其体力上限，你摸一张牌。',
            audios: [
                {
                    url: 'generals/xunyu/ex.xunyu/jieming1',
                    lang: '因势利导，是为良计。',
                },
                {
                    url: 'generals/xunyu/ex.xunyu/jieming2',
                    lang: '杀身成仁，不负皇恩。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wz.zhurong', {
    title: '野性的女王',
    id: 'SHU015',
    designer: 'KayaK&Loun老萌',
    prefix: '竞',
    cv: '水原',
    painter: '刘小狼Syaoran',
    script: '归零',
    image_url: 'generals/zhurong/mou.zhurong/image',
    death_url: 'generals/zhurong/mou.zhurong/death',
    death_audio: '大王……这诸葛亮果然厉害……',
    skills: {
        ['wz.zhurong.juxiang']: {
            name: '巨象',
            desc: '锁定技，【南蛮入侵】对你无效；\n当其他角色使用的【南蛮入侵】结算结束后，你获得之。',
            desc2: '①锁定技，当【南蛮入侵】对目标的使用结算开始时，若此目标对应的角色为你，你令此【南蛮入侵】对此目标无效。②锁定技，当【南蛮入侵】使用结算结束后❸，若使用者不为你，你获得此【南蛮入侵】对应的所有实体牌。',
            audios: [
                {
                    url: 'generals/zhurong/mou.zhurong/juxiang1',
                    lang: '哼！何须我亲自出马！',
                },
                {
                    url: 'generals/zhurong/mou.zhurong/juxiang2',
                    lang: '都给我留下吧！',
                },
            ],
        },
        ['wz.zhurong.lieren']: {
            name: '烈刃',
            desc: '当你使用【杀】指定唯一目标后，你可以与其拼点，若你赢，结算完成后，你可以对其以外的一名其他角色造成1点伤害。',
            desc2: '当你使用【杀】指定目标后，若目标对应的角色数为1，你可与其拼点▶若你赢，你获得1枚“烈刃”→此【杀】使用结算结束后❷，你可对除其外的一名其他角色造成1点普通伤害。',
            audios: [
                {
                    url: 'generals/zhurong/mou.zhurong/lieren1',
                    lang: '哼！可知本夫人厉害！',
                },
                {
                    url: 'generals/zhurong/mou.zhurong/lieren2',
                    lang: '我的飞刀，谁敢小瞧！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('olex.sunjian', {
    version: 'OL',
    title: '武烈帝',
    id: 'WU009',
    designer: 'KayaK&张浩',
    prefix: '界',
    cv: '王教授就是王宇航',
    painter: '匠人绘',
    script: '归零',
    image_url: 'generals/sunjian/olex.sunjian/image',
    death_url: 'generals/sunjian/olex.sunjian/death',
    death_audio: '袁术之辈，不可共谋！',
    skills: {
        ['olex.sunjian.yinghun']: {
            name: '英魂',
            desc: '准备阶段，若你已受伤，你可以选择一名其他角色并选择一项：\n1.令其摸X张牌，然后弃置一张牌；\n2.令其摸一张牌，然后弃置X张牌。（X为你已损失的体力值）',
            desc2: '准备阶段开始时，若你已受伤，你可选择：1.{令一名其他角色获得1枚"魂"▶其摸X张牌，弃置一张牌}；2.{令一名其他角色获得1枚"魂"▶其摸一张牌，弃置X张牌}。（X为你已损失的体力值）',
            audios: [
                {
                    url: 'generals/sunjian/olex.sunjian/yinghun1',
                    lang: '提刀奔走，灭敌不休。',
                },
                {
                    url: 'generals/sunjian/olex.sunjian/yinghun2',
                    lang: '贼寇草莽，我且出战。',
                },
            ],
        },
        ['olex.sunjian.wulie']: {
            name: '武烈',
            desc: '限定技，结束阶段，你可以失去任意点体力，令等量名其他角色各获得“烈”；\n有“烈”的角色受到伤害时，弃其“烈”并防止此伤害。',
            desc2: '限定技，结束阶段开始时，你可失去至少1点体力并选择等量的其他角色▶你令这些角色各获得1枚“烈”→当一名角色受到伤害时❷，若其有“烈”，其弃所有“烈”▷其防止此伤害。',
            audios: [
                {
                    url: 'generals/sunjian/olex.sunjian/wulie1',
                    lang: '孙武之后，英烈勇战。',
                },
                {
                    url: 'generals/sunjian/olex.sunjian/wulie2',
                    lang: '兴义之中，忠烈之名。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('olex.jiaxu', {
    version: 'OL',
    title: '冷酷的毒士',
    id: 'QUN007',
    designer: 'KayaK',
    prefix: '界',
    cv: '马洋',
    painter: '游漫美绘',
    script: '归零',
    image_url: 'generals/jiaxu/olex.jiaxu/image',
    death_url: 'generals/jiaxu/olex.jiaxu/death',
    death_audio: '此劫……我已有所算……',
    skills: {
        ['olex.jiaxu.wansha']: {
            name: '完杀',
            desc: '锁定技，不处于濒死状态的其他角色于你回合内不能使用【桃】；\n一名角色于你回合内进入濒死状态时，你与其以外的所有角色非锁定技失效直到结算完成。',
            desc2: '锁定技，若有角色正在进行濒死流程且当前回合角色为你[1]，除进行濒死流程的角色外的所有其他角色均不能使用【桃】且所有未带有“锁定技”标签的武将技能无效。',
            audios: [
                {
                    url: 'generals/jiaxu/olex.jiaxu/wansha1',
                    lang: '斩草务尽，以绝后患。',
                },
                {
                    url: 'generals/jiaxu/olex.jiaxu/wansha2',
                    lang: '有谁敢试试？',
                },
            ],
        },
        ['olex.jiaxu.luanwu']: {
            name: '乱武',
            desc: '限定技，出牌阶段，你可以令所有其他角色依次选择一项：\n1.对距离最近的另一名角色使用一张【杀】；\n2.失去1点体力。\n结算完成后，你可以视为使用一张无距离次数限制的【杀】。',
            desc2: '限定技，出牌阶段，你可获得1枚“乱武”并选择所有其他角色▶这些角色各需对包括距离最小的另一名角色在内的角色使用【杀】，否则失去1点体力。你可使用无对应的实体牌的普【杀】。',
            audios: [
                {
                    url: 'generals/jiaxu/olex.jiaxu/luanwu1',
                    lang: '一切，都在我的掌控中。',
                },
                {
                    url: 'generals/jiaxu/olex.jiaxu/luanwu2',
                    lang: '这乱世还不够乱！',
                },
            ],
        },
        ['olex.jiaxu.weimu']: {
            name: '帷幕',
            desc: '锁定技，你不能成为黑色锦囊牌的目标；\n当你于回合内受到伤害时，你防止此伤害并摸X张牌（X为此伤害值的两倍）。',
            desc2: '①锁定技，你不是黑色锦囊牌的合法目标。\n②锁定技，当你于回合内受到伤害时❸，你摸2X张牌（X为伤害值）▶你防止此伤害。',
            audios: [
                {
                    url: 'generals/jiaxu/olex.jiaxu/weimu1',
                    lang: '此伤与我无关。',
                },
                {
                    url: 'generals/jiaxu/olex.jiaxu/weimu2',
                    lang: '还是另寻他法吧。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.dengai', {
    version: '手杀',
    title: '矫然的壮士',
    id: 'WEI015',
    designer: 'KayaK&Loun老萌',
    prefix: '界',
    cv: '贾志超',
    painter: '凝聚永恒',
    script: '归零',
    image_url: 'generals/dengai/ex.dengai/image',
    death_url: 'generals/dengai/ex.dengai/death',
    death_audio: '一片忠心，换来这般田地……',
    skills: {
        ['ex.dengai.tuntian']: {
            name: '屯田',
            desc: '当你于回合外失去牌后，你可以进行判定，若结果为红桃，则你获得此判定牌；否则你将此判定牌置于你的武将牌上，称为“田”。\n你计算与其他角色的距离-X（X为“田”的数量）。',
            desc2: '①当你于回合外失去牌后❷，你可判定▶（→）当判定结果确定后❶，若结果：为红桃，你获得判定牌；不为红桃，你将此判定牌置于武将牌上（称为“田”）。②你至其他角色的距离-X（X 为“田”数）。',
            audios: [
                {
                    url: 'generals/dengai/ex.dengai/tuntian1',
                    lang: '休养生息，是为以备不虞。',
                },
                {
                    url: 'generals/dengai/ex.dengai/tuntian2',
                    lang: '战损难免，应以军务减之。',
                },
            ],
        },

        ['ex.dengai.zaoxian']: {
            name: '凿险',
            desc: '觉醒技，准备阶段，若“田”的数量大于2，你减1点体力上限，然后获得“急袭”。',
            desc2: '觉醒技，准备阶段开始时，若“田”数大于2，你减1点体力上限▶你获得〖急袭〗。',
            audios: [
                {
                    url: 'generals/dengai/ex.dengai/zaoxian1',
                    lang: '用兵以险，则战之以胜！',
                },
                {
                    url: 'generals/dengai/ex.dengai/zaoxian2',
                    lang: '已至马阁山，宜速进军破蜀！',
                },
            ],
        },
        ['ex.dengai.jixi']: {
            name: '急袭',
            desc: '你可以将一张“田”当【顺手牵羊】使用。',
            desc2: '当你需要使用【顺手牵羊】时❸，你可使用对应的实体牌为一张“田”的【顺手牵羊】。\n◆此实体牌不会作为〖屯田②〗中的“田”令你至其他角色的距离-1。',
            audios: [
                {
                    url: 'generals/dengai/ex.dengai/jixi1',
                    lang: '攻敌之不备，斩将夺辎！',
                },
                {
                    url: 'generals/dengai/ex.dengai/jixi2',
                    lang: '奇兵正攻，敌何能为？',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.liushan', {
    version: '手杀',
    title: '无为的真命主',
    id: 'SHU013',
    designer: 'KayaK',
    prefix: '界',
    cv: '小思无邪强',
    painter: '绘聚艺堂',
    script: '归零',
    image_url: 'generals/liushan/ex.liushan/image',
    death_url: 'generals/liushan/ex.liushan/death',
    death_audio: '实在有愧父皇与相父啊……',
    skills: {
        ['ex.liushan.xiangle']: {
            name: '享乐',
            desc: '锁定技，当你成为一名角色使用【杀】的目标后，除非该角色弃置一张基本牌，否则此【杀】对你无效。',
            desc2: '锁定技，当你成为【杀】的目标后，你令使用者选择：1.弃置一张基本牌；2.此【杀】对此目标无效。',
            audios: [
                {
                    url: 'generals/liushan/ex.liushan/xiangle1',
                    lang: '天府之国，自然民安国泰。',
                },
                {
                    url: 'generals/liushan/ex.liushan/xiangle2',
                    lang: '战事扰乱民生，不如作罢。',
                },
            ],
        },
        ['ex.liushan.fangquan']: {
            name: '放权',
            desc: '你可以跳过出牌阶段，令你本回合的手牌上限等于体力上限。若如此做，本回合结束时，你可以弃置一张手牌，令一名其他角色执行一个额外的回合。',
            desc2: '出牌阶段开始前，你可跳过此阶段▶你本回合的手牌上限为X（X为你的体力上限）▷（→）此回合结束前❶，你可弃置一张手牌并选择一名其他角色▷其获得一个额外回合。',
            audios: [
                {
                    url: 'generals/liushan/ex.liushan/fangquan1',
                    lang: '爱卿自行定夺便是。',
                },
                {
                    url: 'generals/liushan/ex.liushan/fangquan2',
                    lang: '北伐事重，相父全权处理即可。',
                },
            ],
        },
        ['~ex.liushan.ruoyu']: {
            name: '若愚',
            desc: '主公技，觉醒技，准备阶段，若你是体力值最小的角色，你加1点体力上限并回复1点体力，然后获得“激将”。',
            desc2: '主公技，觉醒技，准备阶段开始时，若你是体力值最小的角色，你加1点体力上限▶你回复1点体力，获得〖激将〗。',
            audios: [
                {
                    url: 'generals/liushan/ex.liushan/ruoyu1',
                    lang: '唯有自认庸主之名，方能保蜀地官民无虞啊。',
                },
                {
                    url: 'generals/liushan/ex.liushan/ruoyu2',
                    lang: '既无争雄天下之才，只好做守成之主。',
                },
            ],
        },
        ['~ex.liushan.jijiang']: {
            name: '激将',
            desc: '主公技，当你需要使用或打出【杀】时，你可以令其他蜀势力角色选择是否替你使用或打出【杀】（视为由你使用或打出）。',
            desc2:
                '主公技，当你并非因响应于需要使用或打出【杀】时❶{发动的技能或执行的技能的延时效果}而需要使用或打出【杀】时❶，你可获得1枚“激”并选择所有其他蜀势力角色▶这些角色各选择是否打出【杀】。\n' +
                '◆若你是在需要使用【杀】时❶发动〖激将〗且：有蜀势力角色打出【杀】来进行响应，即在开始打出流程的同时终止这些角色响应〖激将〗的流程，所有角色于此【杀】的打出流程期间不能发动任何技能且不能执行任何技能的延时类效果且此【杀】视为其未打出过，{在此打出流程结束之前若其以此法打出的【杀】：有对应的实体牌，不会插入默认的系统将此实体牌置入弃牌堆的移动事件，而是在之后进行的预使用流程中将此实体牌作为你以此法使用的【杀】对应的实体牌；无对应的实体牌，在之后进行的预使用流程中你以此法使用的【杀】无对应的实体牌}；没有蜀势力角色打出【杀】来进行响应，终止此【杀】的使用流程，视为你未使用过此【杀】，你能继续使用【杀】来进行响应。',
            audios: [
                {
                    url: 'generals/liushan/ex.liushan/jijiang1',
                    lang: '还望诸卿勠力同心，以保国祚。',
                },
                {
                    url: 'generals/liushan/ex.liushan/jijiang2',
                    lang: '哪位爱卿愿意报效国家？',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.jiangwei', {
    version: '手杀',
    title: '龙的衣钵',
    id: 'SHU012',
    designer: 'KayaK',
    prefix: '界',
    cv: '绯川陵彦',
    painter: '石蝉',
    script: '归零',
    image_url: 'generals/jiangwei/ex.jiangwei/image',
    death_url: 'generals/jiangwei/ex.jiangwei/death',
    death_audio: '可惜大计未成，吾已身陨……',

    skills: {
        ['ex.jiangwei.tiaoxin']: {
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
        ['ex.jiangwei.zhiji']: {
            name: '遗志',
            desc: '觉醒技，准备阶段，若你没有手牌，你回复1点体力或摸两张牌，减1点体力上限，然后获得“观星”。',
            desc2: '觉醒技，准备阶段开始时，若你没有手牌，你选择：{1.回复1点体力；2.摸两张牌}▶你减1点体力上限，获得〖观星〗。',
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
        ['ex.jiangwei.guanxing']: {
            name: '观星',
            desc: '准备阶段，你可以观看牌堆顶的五张牌（若存活角色数小于4则改为三张），然后将这些牌以任意顺序置于牌堆顶或牌堆底。\n若你将这些牌均置于牌堆底，则结束阶段你可以再发动一次“观星”。',
            desc2: '①准备阶段开始时，你可将牌堆顶的（4+sgn(X-3.5)）张牌扣置入处理区（对你可见）▶你将其中任意数量的牌置于牌堆顶，获得Y枚“观”（Y为你以此法置于牌堆顶的牌数），将其余的牌置于牌堆底→结束阶段开始时，若你没有“观”，你可将牌堆顶的（4+sgn(X-3.5)）张牌扣置入处理区（对你可见）▷你将其中任意数量的牌置于牌堆顶，将其余的牌置于牌堆底。（X为角色数）\n②回合结束前❹，你弃所有“观”。\n◆〖观星②〗不会无效。',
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

sgs.GeneralSetting('ex.sunce', {
    version: '手杀',
    title: '江东的小霸王',
    id: 'WU010',
    designer: 'KayaK',
    prefix: '界',
    cv: 'Voice达',
    painter: '凝聚永恒',
    image_url: 'generals/sunce/ex.sunce/image',
    script: '归零',
    death_audio: '内事不决问张昭，外事不决问周瑜……',

    skills: {
        ['ex.sunce.jiang']: {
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
        ['ex.sunce.hunzi']: {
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
        ['ex.sunce.yingzi']: {
            name: '英姿',
            desc: '锁定技，摸牌阶段，你多摸一张牌；\n你的手牌上限与你的体力上限相等。',
            desc2: '①锁定技，摸牌阶段，你令额定摸牌数+1。\n②锁定技，你的手牌上限为X（X为你的体力上限）。',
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
        ['ex.sunce.yinghun']: {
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
        ['~ex.sunce.zhiba']: {
            name: '制霸',
            desc: '主公技，其他吴势力角色的出牌阶段限一次，其可以与你拼点（若你已觉醒，你可以拒绝此拼点），若其没赢，你可以获得拼点的两张牌。',
            desc2: '主公技，其他吴势力角色的出牌阶段限一次，若你有手牌且：发动过〖魂姿〗，{其可令你选择：1.其与你拼点▶若其未赢，你可获得弃牌堆里的所有此次拼点的牌；2.其获得1枚“制”▶其弃1枚“制”}；未发动过〖魂姿〗，其可与你拼点▶若其未赢，你可获得弃牌堆里的所有此次拼点的牌。',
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
sgs.GeneralSetting('ex.fazheng', {
    version: '手杀',
    title: '蜀汉的辅翼',
    id: 'SHU024',
    designer: '韩旭',
    prefix: '界',
    cv: '彭博',
    painter: 'L',
    script: '归零',
    image_url: 'generals/fazheng/ex.fazheng/image',
    death_url: 'generals/fazheng/ex.fazheng/death',
    death_audio: '汉室复兴，我，是看不到了……',
    skills: {
        ['ex.fazheng.enyuan']: {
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
        ['ex.fazheng.xuanhuo']: {
            name: '眩惑',
            desc: '摸牌阶段，你可以改为令一名其他角色摸两张牌，然后除非该角色对其攻击范围内你选择的另一名角色使用一张【杀】，否则你获得其两张牌。',
            desc2: '摸牌阶段开始时❷，你可令额定摸牌数改为0并选择一名其他角色▶你令其摸两张牌。若其攻击范围内：有其使用【杀】的合法目标，其需对包括其攻击范围内你选择的其使用【杀】的一个合法目标在内的角色使用【杀】，否则你获得其两张牌；没有其使用【杀】的合法目标，你获得其两张牌。',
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

sgs.GeneralSetting('olex.fazheng', {
    version: 'OL',
    title: '蜀汉的辅翼',
    id: 'SHU024',
    designer: '韩旭',
    prefix: '界',
    cv: '马洋',
    painter: '佚名',
    script: '归零',
    image_url: 'generals/fazheng/olex.fazheng/image',
    death_url: 'generals/fazheng/olex.fazheng/death',
    death_audio: '孝直不忠，不能佑主公复汉室了……',
    skills: {
        ['olex.fazheng.enyuan']: {
            name: '恩怨',
            desc: '当你获得一名其他角色至少两张牌后，你可以令其摸一张牌；\n当你受到1点伤害后，你可以令伤害来源选择一项：\n1.交给你一张红色手牌；\n2.失去1点体力。',
            desc2: '①当你得到一名其他角色的牌后❷，若这些牌数大于1，你可令其摸一张牌。\n②当你受到1点伤害后，你可令来源选择：1.将一张红色手牌交给你；2.失去1点体力。',
            audios: [
                {
                    url: 'generals/fazheng/olex.fazheng/enyuan1',
                    lang: '恩重如山，必报之以雷霆之势！', //获得牌
                },
                {
                    url: 'generals/fazheng/olex.fazheng/enyuan2',
                    lang: '怨深似海，必还之以烈火之怒！', //卖血
                },
            ],
        },
        ['olex.fazheng.xuanhuo']: {
            name: '眩惑',
            desc: '摸牌阶段结束时，你可以交给一名其他角色两张牌，然后该角色选择一项：\n1.对你选择的另一名角色使用一张【杀】；\n2.令你观看其手牌并获得其两张牌。',
            desc2: '摸牌阶段结束时，你可将两张牌交给一名其他角色A并选择一名{是A使用【杀】的合法目标}的其他角♯♯（距离关系限制规则对此次合法性检测不产生影响）▶A需对包括B在内的角色使用【杀】（无距离关系的限制），否则你{观看其手牌，获得其两张牌}。',
            audios: [
                {
                    url: 'generals/fazheng/olex.fazheng/xuanhuo1',
                    lang: '眩惑之术，非为迷惑，乃为明辨贤愚。',
                },
                {
                    url: 'generals/fazheng/olex.fazheng/xuanhuo2',
                    lang: '以眩惑试人心，以真情待贤才，方能得天下。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wz.lingtong', {
    title: '豪情烈胆',
    id: 'WU021',
    designer: '韩旭',
    prefix: '竞',
    cv: '清水浊流',
    painter: '聚一工作室',
    script: '归零',
    image_url: 'generals/lingtong/tenex.lingtong/image',
    death_url: 'generals/lingtong/tenex.lingtong/death',
    death_audio: '泉下弟兄，统来也……',
    skills: {
        ['wz.lingtong.xuanfeng']: {
            name: '旋风',
            desc: '当你于弃牌阶段弃置过至少两张牌，或当你失去装备区里的牌后，若没有角色处于濒死状态，你可以弃置至多两名其他角色的共计两张牌。',
            desc2: '①弃牌阶段结束时，若你于此阶段内弃置过你的至少两张手牌，你可弃置一名其他角色的一张牌▶你可弃置一名其他角色的一张牌。②当你失去装备区里的牌后❷，你可弃置一名其他角色的一张牌▶你可弃置一名其他角色的一张牌。',
            audios: [
                {
                    url: 'generals/lingtong/tenex.lingtong/xuanfeng1',
                    lang: '风动扬帆起，枪出敌军溃！	',
                },
                {
                    url: 'generals/lingtong/tenex.lingtong/xuanfeng2',
                    lang: '御风而动，敌军四散！',
                },
            ],
        },
        ['wz.lingtong.yongjin']: {
            name: '勇进',
            desc: '限定技，出牌阶段，你可以移动场上的至多三张装备牌（每张牌限一次）。',
            desc2: '限定技，出牌阶段，你可将一名角色的装备区里的一张牌置入另一名角色的装备区▶你可将一名角色的装备区里的一张牌置入另一名角色的装备区▷你可将一名角色的装备区里的一张牌置入另一名角色的装备区。',
            audios: [
                {
                    url: 'generals/lingtong/tenex.lingtong/yongjin1',
                    lang: '鏖兵卫主，勇足以却敌！',
                },
                {
                    url: 'generals/lingtong/tenex.lingtong/yongjin2',
                    lang: '勇不可荡，进则无退。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('tenex.lingtong', {
    version: '新杀',
    title: '豪情烈胆',
    id: 'WU021',
    designer: '韩旭',
    prefix: '界',
    cv: '清水浊流',
    painter: '聚一工作室',
    script: '归零',
    image_url: 'generals/lingtong/tenex.lingtong/image',
    death_url: 'generals/lingtong/tenex.lingtong/death',
    death_audio: '泉下弟兄，统来也……',
    skills: {
        ['tenex.lingtong.xuanfeng']: {
            name: '旋风',
            desc: '当你于弃牌阶段弃置过至少两张牌，或当你失去装备区里的牌后，若没有角色处于濒死状态，你可以弃置至多两名其他角色的共计两张牌。\n然后若此时为你的回合内，你可以对其中一名角色造成1点伤害。',
            desc2: '①弃牌阶段结束时，若你于此阶段内弃置过你的至少两张手牌且没有角色正在进行濒死流程，你可弃置一名其他角色的一张牌并令其获得1枚“风”▶你可弃置一名其他角色的一张牌并令其获得1枚“风”。你可对一名有“风”的角色造成1点普通伤害。所有有“风”的角色弃所有“风”。\n②当你失去装备区里的牌后❷，若没有角色正在进行濒死流程，你可弃置一名其他角色的一张牌并令其获得1枚“略n”▶你可弃置一名其他角色的一张牌并令其获得1枚“略n”。若此时处于你的回合内，你可对一名有“略n”的角色造成1点普通伤害。所有有“略n”的角色弃所有“略n”。（n为你发动过此技能的次数）',
            audios: [
                {
                    url: 'generals/lingtong/tenex.lingtong/xuanfeng1',
                    lang: '风动扬帆起，枪出敌军溃！	',
                },
                {
                    url: 'generals/lingtong/tenex.lingtong/xuanfeng2',
                    lang: '御风而动，敌军四散！',
                },
            ],
        },
        ['tenex.lingtong.yongjin']: {
            name: '勇进',
            desc: '限定技，出牌阶段，你可以移动场上的至多三张装备牌（每张牌限一次）。',
            desc2: '限定技，出牌阶段，你可将一名角色的装备区里的一张牌置入另一名角色的装备区▶你可将一名角色的装备区里的一张牌置入另一名角色的装备区▷你可将一名角色的装备区里的一张牌置入另一名角色的装备区。',
            audios: [
                {
                    url: 'generals/lingtong/tenex.lingtong/yongjin1',
                    lang: '鏖兵卫主，勇足以却敌！',
                },
                {
                    url: 'generals/lingtong/tenex.lingtong/yongjin2',
                    lang: '勇不可荡，进则无退。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('tenex.chengong', {
    version: '新杀',
    title: '刚直壮烈',
    id: 'QUN028/YJ002',
    designer: 'Kaycent&韩旭',
    prefix: '界',
    cv: '未知',
    painter: '游歌',
    script: '归零',
    death_audio: '一步迟，步步迟啊。',
    image_url: 'generals/chengong/tenex.chengong/image',
    death_url: 'generals/chengong/tenex.chengong/death',
    skills: {
        ['tenex.chengong.mingce']: {
            name: '明策',
            desc: '出牌阶段限一次，你可以将一张装备牌或【杀】交给一名其他角色，然后其选择一项：\n1.视为对你选择的另一名角色使用一张【杀】，此【杀】造成伤害后，你与其各摸一张牌；\n2.你与其各摸一张牌。',
            desc2: '出牌阶段限一次，你可将一张装备牌或【杀】（正面朝上移动）交给一名其他角色A并选择是其使用无对应的实体牌的普【杀】的合法目标的一名角♯♯▶A需对B使用无对应的实体牌的普【杀】，否则你与A各摸一张牌→当其因执行此【杀】的效果而造成伤害后，你与其各摸一张牌。',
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
        ['tenex.chengong.zhichi']: {
            name: '智迟',
            desc: '锁定技，当你于回合外受到伤害后，本回合内普通锦囊牌和【杀】对你无效。',
            desc2: '锁定技，当你于回合外受到伤害后，你获得1枚“迟”▶（→）当【杀】或普通锦囊牌于当前回合内对目标的使用结算开始时，若此目标对应的角色为你，你令此牌对此目标无效。',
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

sgs.GeneralSetting('ex.wangyi', {
    version: '手杀',
    title: '决意的巾帼',
    id: 'WEI030/YJ110',
    designer: '韩旭',
    prefix: '界',
    cv: '周佶',
    painter: '团扇子大人',
    script: '归零',
    image_url: 'generals/wangyi/ex.wangyi/image',
    death_url: 'generals/wangyi/ex.wangyi/death',
    death_audio: '月儿，不要责怪你爹爹！',
    skills: {
        ['ex.wangyi.zhenlie']: {
            name: '贞烈',
            desc: '当你成为其他角色使用【杀】或普通锦囊牌的目标后，你可以失去1点体力令此牌对你无效，然后你弃置其一张牌。',
            desc2: '当你成为【杀】或普通锦囊牌的目标后，若使用者不为你，你可失去1点体力▶此牌对此目标无效。你弃置其一张牌。',
            audios: [
                {
                    url: 'generals/wangyi/ex.wangyi/zhenlie1',
                    lang: '虽是妇人，亦当奋身一搏！',
                },
                {
                    url: 'generals/wangyi/ex.wangyi/zhenlie2',
                    lang: '为雪前耻，不惜吾身！',
                },
            ],
        },
        ['ex.wangyi.miji']: {
            name: '秘计',
            desc: '结束阶段，你可以摸X张牌（X为你已损失的体力值），然后可以将等量的手牌交给其他角色。',
            desc2: '结束阶段开始时，若你已受伤，你可摸X张牌（X为你已损失的体力值）▶你可将等量的手牌交给其他角色。',
            audios: [
                {
                    url: 'generals/wangyi/ex.wangyi/miji1',
                    lang: '此计，可歼敌精锐！',
                },
                {
                    url: 'generals/wangyi/ex.wangyi/miji2',
                    lang: '此举，可破敌之围！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.bulianshi', {
    version: '手杀',
    title: '无冕之后',
    id: 'WU026/YJ101',
    designer: '秋山辽君&傅轶钧',
    prefix: '界',
    cv: '水原',
    painter: '凡果',
    script: '归零',
    image_url: 'generals/bulianshi/ex.bulianshi/image',
    death_url: 'generals/bulianshi/ex.bulianshi/death',
    death_audio: '今生先君逝，来世……再侍君……',
    skills: {
        ['ex.bulianshi.anxu']: {
            name: '安恤',
            desc: '出牌阶段限一次，你可以令一名其他角色获得另一名其他角色的一张牌。若其获得的不是来自装备区里的牌，你摸一张牌。当其以此法获得牌后，你可以令两者手牌较少的角色摸一张牌。',
            desc2: '出牌阶段限一次，你可选择一名其他角色A和另一名有牌的其他角♯♯并令A选择：{1.获得B的装备区里的一张牌▶你获得1枚“安”；2.获得B的一张手牌▶你摸一张牌}。若A的手牌数大于/小于B，你可令B/A摸一张牌。',
            audios: [
                {
                    url: 'generals/bulianshi/ex.bulianshi/anxu1',
                    lang: '贤淑重礼，育人育己。',
                },
                {
                    url: 'generals/bulianshi/ex.bulianshi/anxu2',
                    lang: '雨露均沾，后宫不乱。',
                },
            ],
        },
        ['ex.bulianshi.zhuiyi']: {
            name: '追忆',
            desc: '当你死亡时，你可以令一名其他角色（杀死你的角色除外）摸三张牌并回复1点体力。',
            desc2: '当你死亡时，你可令一名不为杀死你的角色的其他角色摸三张牌▶其回复1点体力。',
            audios: [
                {
                    url: 'generals/bulianshi/ex.bulianshi/zhuiyi1',
                    lang: '化作桃园只为君。',
                },
                {
                    url: 'generals/bulianshi/ex.bulianshi/zhuiyi2',
                    lang: '魂若有灵，当助夫君。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.manchong', {
    version: '手杀',
    title: '政法兵谋',
    id: 'WEI033/YJ208',
    designer: 'Virgopaladin(罗森)',
    prefix: '界',
    cv: '贾志超',
    painter: 'YanBai',
    script: '归零',
    image_url: 'generals/manchong/ex.manchong/image',
    death_url: 'generals/manchong/ex.manchong/death',
    death_audio: '宠一生为公，无愧忠俭之节……',
    skills: {
        ['ex.manchong.junxing']: {
            name: '峻刑',
            desc: '出牌阶段限一次，你可以弃置任意张手牌并令一名其他角色选择一项：1.弃置等量的牌并失去1点体力；2.翻面，然后摸等量的牌。',
            desc2: '出牌阶段限一次，你可弃置至少一张手牌并选择一名其他角色▶其选择：1.弃置等量的牌▷其失去1点体力；2.翻面，摸等量的牌。',
            audios: [
                {
                    url: 'generals/manchong/ex.manchong/junxing1',
                    lang: '严法尚公，岂因贵贱而异施？',
                },
                {
                    url: 'generals/manchong/ex.manchong/junxing2',
                    lang: '情理可容之事，法未必能容！',
                },
            ],
        },
        ['ex.manchong.yuce']: {
            name: '御策',
            desc: '当你受到伤害后，你可以展示一张手牌，然后除非伤害来源弃置与你展示的牌类别不同的一张手牌，否则你回复1点体力。',
            desc2: '当你受到伤害后，你可展示一张手牌▶来源需弃置与此牌类别不同的一张手牌，否则你回复1点体力。',
            audios: [
                {
                    url: 'generals/manchong/ex.manchong/yuce1',
                    lang: '骄之以利，示之以慑。',
                },
                {
                    url: 'generals/manchong/ex.manchong/yuce2',
                    lang: '虽举得于外，则福生于内矣。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('tenex.guanping', {
    version: '新杀',
    title: '忠臣孝子',
    id: 'SHU028/YJ208',
    designer: '昂翼天使',
    prefix: '界',
    cv: '清水浊流',
    painter: '君恒文化',
    script: '归零',
    image_url: 'generals/guanping/tenex.guanping/image',
    death_url: 'generals/guanping/tenex.guanping/death',
    death_audio: '黄泉路远，儿愿为父亲牵马执鞭……',
    skills: {
        ['tenex.guanping.longyin']: {
            name: '龙吟',
            desc: '当一名角色于其出牌阶段内使用【杀】时，你可以弃置一张牌，令此【杀】不计入次数，然后若此【杀】：为红色，你摸一张牌；与你弃置的牌点数相同，“竭忠”视为未发动过。',
            desc2: '当【杀】于一名角色的出牌阶段内被使用时，若使用者为该角色，你可弃置一张牌▶此【杀】不计入限制的次数。若此【杀】为红色，你摸一张牌。若你以此法弃置的牌的点数与此【杀】相同，你将{于此局游戏内发动过〖竭忠〗的次数}的信息改为0。',
            audios: [
                {
                    url: 'generals/guanping/tenex.guanping/longyin1',
                    lang: '风云将起，龙虎齐鸣！',
                },
                {
                    url: 'generals/guanping/tenex.guanping/longyin2',
                    lang: '武圣龙威，破敌无惧！',
                },
            ],
        },
        ['tenex.guanping.jiezhong']: {
            name: '竭忠',
            desc: '限定技，出牌阶段开始时，你可以将手牌摸至体力上限。',
            desc2: '限定技，出牌阶段开始时，若你的手牌数小于你的体力上限，你可将手牌补至X张（X为你的体力上限）。',
            audios: [
                {
                    url: 'generals/guanping/tenex.guanping/jiezhong1',
                    lang: '犯我疆土者，竭忠尽节以灭之。',
                },
                {
                    url: 'generals/guanping/tenex.guanping/jiezhong2',
                    lang: '竭力尽能以立功于国，忠心不二。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.yufan', {
    version: '手杀',
    title: '狂直之士',
    id: 'WU030/YJ210',
    prefix: '界',
    designer: '幻岛',
    cv: '李杨',
    painter: 'YanBai',
    script: '归零',
    image_url: 'generals/yufan/ex.yufan/image',
    death_url: 'generals/yufan/ex.yufan/death',
    death_audio: '唉，主公不能容我啊！',
    skills: {
        ['ex.yufan.zongxuan']: {
            name: '纵玄',
            desc: '当你的牌因弃置而置入弃牌堆后，你可以将其中任意张牌置于牌堆顶；出牌阶段限一次，你可以摸一张牌，然后将一张牌置于牌堆顶。',
            desc2: '①当你的牌因弃置而移至弃牌堆后❷，你可将其中至少一张牌置于牌堆顶。②出牌阶段限一次，你可摸一张牌▶你将一张牌置于牌堆顶。',
            audios: [
                {
                    url: 'generals/yufan/ex.yufan/zongxuan1',
                    lang: '凡夫俗子，怎识得卦象玄妙。',
                },
                {
                    url: 'generals/yufan/ex.yufan/zongxuan2',
                    lang: '微妙玄通，深不可识。',
                },
            ],
        },
        ['ex.yufan.zhiyan']: {
            name: '直言',
            desc: '结束阶段，你可以令一名角色摸一张牌并展示之，若此牌为装备牌，其使用此牌，然后其回复1点体力。',
            desc2: '结束阶段开始时，你可令一名角色摸一张牌▶其展示此牌。若此牌为装备牌，其使用对应的实体牌为此牌且与此牌牌名相同的牌▷其回复1点体力。',
            audios: [
                {
                    url: 'generals/yufan/ex.yufan/zhiyan1',
                    lang: '失忠与信，何以事君！',
                },
                {
                    url: 'generals/yufan/ex.yufan/zhiyan2',
                    lang: '恕臣耿直，犯言谏正！',
                },
            ],
        },
    },
});


export {};

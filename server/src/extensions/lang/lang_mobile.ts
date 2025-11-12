sgs.GeneralSetting('shichangshi', {
    title: '祸乱朝纲',
    id: 'QUN000',
    designer: '官方',
    cv: '官方',
    painter: '鱼仔',
    script: '归零',
    death_audio: '无',
    skills: {
        ['shichangshi.danggu']: {
            name: '党锢',
            desc: '锁定技，当你选择此武将牌后，你不能再选择其他武将牌；\n游戏开始时，你获得十张“常侍”牌并进行“结党”。\n当你复活后，你进行“结党”并摸一张牌。\n（结党：亮出一张“常侍”牌，再从另外四张“常侍”牌选择一张并亮出，将你的主将和副将变更为你亮出的“常侍”牌。）',
            desc2: '①锁定技，游戏的第一个回合开始后❸，你将十张“常侍牌”扣置于你的武将牌上▶你随机将一张“常侍牌”翻转至正面朝上（称为“党”），将姓名改为此“常侍牌”的姓名，随机观看四张背面朝上的“常侍牌”并将这些“常侍牌”中的一张翻转至正面朝上（称为“党”）。\n◆〖党锢①〗不会无效。\n②锁定技，你重新加入游戏的回合的回合开始后❷，你随机将一张“常侍牌”翻转至正面朝上（称为“党”）▶你将姓名改为此“常侍牌”的姓名，随机观看X张背面朝上的“常侍牌”并将这些“常侍牌”中的一张翻转至正面朝上（称为“党”）（X=min{背面朝上的“常侍牌”数,4}），摸一张牌。\n◆〖党锢②〗不会无效。\n③锁定技，你拥有所有“党”上的武将技能。\n◆十张“常侍牌”姓名各不相同，各有一个武将技能，均随机记录了除其外且各不相同的一张“常侍牌”（除{毕岚与韩悝}和{段珪与郭胜}外，不会有互相记录了对方的两张“常侍牌”），没有其他信息。各“常侍牌”的姓名与技能如下：张让-〖滔乱〗；赵忠-〖鸱咽〗；孙璋-〖自谋〗；毕岚-〖庀材〗；夏恽-〖谣诼〗；韩悝-〖宵赂〗；栗嵩-〖窥机〗；段珪-〖叱吓〗；郭胜-〖逆取〗；高望-〖妙语〗。\n◆若你的“常侍牌”数大于2，你不能因执行〖党锢①〗或〖党锢②〗的效果而将记录了你的一张“党”的“常侍牌”翻转至正面朝上。\n◆你失去〖党锢〗，系统须令你的武将牌上的“常侍牌”消失，然后你将你的姓名改为你武将牌的姓名。\n◆若你死亡，你将你的姓名改为你武将牌的姓名。',
            audios: [],
        },
        ['shichangshi.mowang']: {
            name: '殁亡',
            desc: '锁定技，当你死亡时，若有未亮出的“常侍”牌，你进行一轮休整；\n回合结束时，你死亡。',
            desc2: '①锁定技，你死亡时，若你拥有〖党锢〗且有背面朝上的“常侍牌”且你的体力上限大于0，你获得1枚“殁”。\n◆若你于你的死亡事件中发动过〖殁亡①〗，你于下一轮的{若你存活则应为你的下家的角色}进行额定的回合之前重新加入游戏，体力上限改为你此次死亡时的体力上限，体力值改为X（X为你的体力上限）。\n◆若你为反贼或内奸，于你重新加入游戏之前进行的不为主公的其他角色的死亡事件中，不会进行胜负的判断。于你重新加入游戏之前进行的其他角色的死亡事件中若进行胜负判断，你于胜负判断中视为存活。\n◆若一名角色拥有〖党锢〗和〖殁亡〗且其〖殁亡〗有效且其武将牌上有背面朝上的“党”且其体力上限大于0，其死亡事件中不会将其身份牌翻转至正面朝上，且不会进行胜负的判断，且因其于死亡事件中离场而由系统同时处理的牌和标记改为以下内容：｛a、弃置其装备区和手牌区里的所有牌并将其判定区里的所有牌置入弃牌堆；b、将除背面朝上的“常侍牌”外其武将牌上和武将牌旁的所有牌置入弃牌堆；c、弃其所有标记｝，且其武将牌不会被置入武将牌堆，且杀死其的角色不会执行奖惩。\n②锁定技，回合结束前❶，你死亡。',
        },
    },
});

sgs.GeneralSetting('cs_zhangrang', {
    id: 'QUN000',
    title: '祸乱朝纲',
    designer: '官方',
    painter: '凡果',
    cv: '官方',
    script: '归零',
    image_url: 'generals/shichangshi/zhangrang',
    death_audio: '无',
    skills: {
        ['cs_zhangrang.taoluan']: {
            name: '滔乱',
            desc: '出牌阶段限一次，你可以将一张牌当任意基本牌或普通锦囊牌使用。',
            desc2: '当你于出牌阶段内需要使用基本牌/普通锦囊牌时❸，若你于此阶段内未发动过此技能，你可使用对应的实体牌为你的一张牌的此基本牌/普通锦囊牌。\n◆若你声明使用的是【杀】，你须声明是使用哪种【杀】。',
            audios: [
                {
                    url: 'generals/shichangshi/taoluan1',
                    lang: '罗绮朱紫，皆若吾等手中傀儡。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('cs_zhaozhong', {
    id: 'QUN000',
    title: '祸乱朝纲',
    designer: '官方',
    painter: '凡果',
    cv: '官方',
    script: '归零',
    image_url: 'generals/shichangshi/zhaozhong',
    death_audio: '无',
    skills: {
        ['cs_zhaozhong.chiye']: {
            name: '鸱咽',
            desc: '当你使用【杀】指定一名角色为目标后，你可以将其至多一张牌扣置于其的武将牌旁，如若此做，此回合结束时其获得这些牌。当你使用【杀】对一名角色造成伤害时，若其手牌数和装备区里的牌数均不大于你，此伤害+1。',
            desc2: '①当【杀】指定目标后，若使用者为你，你可将此目标对应的角色的一张牌扣置于其武将牌旁（称为“咽”）▶（→）此回合结束前❶，该角色获得其武将牌旁的所有“咽”。②当你因执行你使用的【杀】的效果而对一名角色造成伤害时❶，若你的手牌数和装备区里的牌数均不小于该角色，你令伤害值+1。',
            audios: [
                {
                    url: 'generals/shichangshi/chiye1',
                    lang: '逆臣乱党，都要受这啄心之刑！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('cs_sunzhang', {
    id: 'QUN000',
    title: '祸乱朝纲',
    designer: '官方',
    painter: '鬼画府',
    cv: '官方',
    script: '归零',
    image_url: 'generals/shichangshi/sunzhang',
    death_audio: '无',
    skills: {
        ['cs_sunzhang.zimou']: {
            name: '自谋',
            desc: '锁定技，当你于出牌阶段内使用第二/四/六张牌时，你从牌堆中获得一张【酒】/【杀】/【决斗】',
            desc2: '锁定技，当牌于出牌阶段内被使用时，若使用者为你，且你于此阶段内使用过二/四/六张牌，你获得牌堆里的一张【酒】/【杀】/【决斗】。',
            audios: [
                {
                    url: 'generals/shichangshi/zimou1',
                    lang: '在宫里当差，还不是为这利字！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('cs_bilan', {
    id: 'QUN000',
    title: '祸乱朝纲',
    designer: '官方',
    painter: '鬼画府',
    cv: '官方',
    image_url: 'generals/shichangshi/bilan',
    death_audio: '无',
    skills: {
        ['cs_bilan.picai']: {
            name: '庀材',
            desc: '出牌阶段限一次，你可以进行判定，若判定结果与以此法进行判定的判定结果花色均不同，你可以重复此流程。然后你可以将所有生效的判定牌交给一名角色。',
            desc2: '出牌阶段限一次，你可判定▶若结果与你于此阶段内因执行此技能的消耗和效果而进行的判定的结果的花色均不同或你于此阶段内未因执行此技能的消耗或效果而判定过，你可重复此流程。你将所有的判定牌交给一名角色。\n◆此流程即“你判定。若结果与你于此阶段内因执行此技能的消耗和效果而进行的判定的结果的花色均不同，你可重复此流程”。在此流程中的判定流程结束之前，不会插入默认的系统将此判定牌置入弃牌堆的移动事件。',
            audios: [
                {
                    url: 'generals/shichangshi/picai1',
                    lang: '修得广厦千万，可庇汉室不倾！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('cs_xiayun', {
    id: 'QUN000',
    title: '祸乱朝纲',
    designer: '官方',
    painter: '铁杵文化',
    cv: '桑毓泽',
    script: '归零',
    image_url: 'generals/shichangshi/xiayun',
    death_audio: '无',
    skills: {
        ['cs_xiayun.yaozhuo']: {
            name: '谣诼',
            desc: '出牌阶段限一次，你可以与一名其他角色拼点，若你：赢，其跳过其下个摸牌阶段；没赢，你弃置两张牌。',
            desc2: '出牌阶段限一次，你可与一名体力值不大于你的角色拼点▶若你：赢，其跳过下个摸牌阶段；未赢，你弃置两张牌。',
            audios: [
                {
                    url: 'generals/shichangshi/yaozhuo1',
                    lang: '上蔽天听，下诓朝野！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('cs_hankui', {
    id: 'QUN000',
    title: '祸乱朝纲',
    designer: '官方',
    painter: '鬼画府',
    cv: '桑毓泽',
    script: '归零',
    image_url: 'generals/shichangshi/hankui',
    death_audio: '无',
    skills: {
        ['cs_hankui.xiaolu']: {
            name: '宵赂',
            desc: '出牌阶段限一次，你可以摸两张牌，然后选择一项：1.弃置两张手牌；2.将两张手牌交给一名其他角色。',
            desc2: '出牌阶段限一次，你可摸两张牌▶你选择：1.弃置两张手牌；2.将两张手牌交给一名其他角色。',
            audios: [
                {
                    url: 'generals/shichangshi/xiaolu1',
                    lang: '咱家上下打点，自是要费些银子！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('cs_lisong', {
    id: 'QUN000',
    title: '祸乱朝纲',
    designer: '官方',
    painter: '铁杵文化',
    cv: '官方',
    script: '归零',
    image_url: 'generals/shichangshi/lisong',
    death_audio: '无',
    skills: {
        ['cs_lisong.kuiji']: {
            name: '窥机',
            desc: '出牌阶段限一次，你可以观看一名其他角色的手牌，然后可以从你与其的手牌中弃置四张花色均不同的牌。',
            desc2: '出牌阶段限一次，你可观看一名其他角色的手牌▶你可选择你的手牌区与其手牌区里的合计四张花色均不同的牌，弃置这些牌。',
            audios: [
                {
                    url: 'generals/shichangshi/kuiji1',
                    lang: '同道者为忠，殊途者为奸！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('cs_duangui', {
    id: 'QUN000',
    title: '祸乱朝纲',
    designer: '官方',
    painter: '鬼画府',
    cv: '官方',
    script: '归零',
    image_url: 'generals/shichangshi/duangui',
    death_audio: '无',
    skills: {
        ['cs_duangui.chixia']: {
            name: '叱吓',
            desc: '当你使用【杀】指定唯一目标后，你可以亮出牌堆顶的两张牌，然后每有一张牌与此【杀】的花色相同，你令此【杀】伤害+1，且其不能使用你本次亮出牌的花色的牌响应此【杀】。',
            desc2: '当【杀】指定目标后，若使用者为你且目标对应的角色数为1，你可亮出牌堆顶的两张牌▶你令此【杀】的伤害值基数+X且于对此目标进行的使用结算中不是其使用的花色与以此法亮出的牌的花色中的一个相同的【闪】的合法目标（X为这些牌中与此【杀】花色相同的牌数）。',
            audios: [
                {
                    url: 'generals/shichangshi/chixia1',
                    lang: '想见圣上？哼哼，你怕是没这个福分了！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('cs_guosheng', {
    id: 'QUN000',
    title: '祸乱朝纲',
    designer: '官方',
    painter: '鬼画府',
    cv: '官方',
    script: '归零',
    image_url: 'generals/shichangshi/guosheng',
    death_audio: '无',
    skills: {
        ['cs_guosheng.niqu']: {
            name: '逆取',
            desc: '出牌阶段限一次，你可以对一名角色造成1点火焰伤害。',
            desc2: '出牌阶段限一次，你可对一名角色造成1点火焰伤害。',
            audios: [
                {
                    url: 'generals/shichangshi/niqu1',
                    lang: '离心离德，为吾等所不容！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('cs_gaowang', {
    id: 'QUN000',
    title: '祸乱朝纲',
    designer: '官方',
    painter: '鬼画府',
    cv: '官方',
    script: '归零',
    image_url: 'generals/shichangshi/gaowang',
    death_audio: '无',
    skills: {
        ['cs_gaowang.miaoyu']: {
            name: '妙语',
            desc: '你可以将至多两张同花色的牌按以下规则使用或打出：红桃当【桃】；方块当火【杀】；梅花当【闪】；黑桃当【无懈可击】。若你以此法转化了两张：红色牌，此牌回复值或伤害值+1；黑色牌，你弃置当前回合角色一张牌。',
            desc2: '①当你需要使用【桃】时❸，你可选择：1.使用对应的实体牌为你的一张红桃牌的【桃】；2.使用对应的实体牌为你的两张红桃牌的【桃】。\n◆你选择2使用的【桃】的回复基数+1。②当你需要使用/打出火【杀】时❸，你可选择：1.使用/打出对应的实体牌为你的一张方块牌的火【杀】；2.使用/打出对应的实体牌为你的两张方块牌的火【杀】。\n◆你选择2使用的火【杀】的伤害基数+1。\n③当你需要使用/打出【闪】时❸，你可选择：1.使用/打出对应的实体牌为你的一张梅花牌的【闪】▶你获得1枚“语”；2.使用/打出对应的实体牌为你的两张梅花牌的【闪】▶你弃置当前回合角色的一张牌。\n④当你需要使用普【无懈可击】时❸，你可选择：1.使用对应的实体牌为你的一张黑桃牌的【无懈可击】▶你获得1枚“语”；2.使用对应的实体牌为你的两张黑桃牌的普【无懈可击】▶你弃置当前回合角色的一张牌。',
            audios: [
                {
                    url: 'generals/shichangshi/miaoyu1',
                    lang: '小伤无碍，安心修养便可。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('caomao', {
    id: 'WEI101',
    title: '向死存魏',
    designer: '官方',
    painter: '铁杵文化',
    cv: '张愚舟舟（张坤）',
    script: '归零',
    death_audio: '纵不成身死，朕亦为太祖子孙，大魏君王……',
    image_url: 'generals/caomao/image',
    skills: {
        ['caomao.qianlong']: {
            name: '潜龙',
            desc: '持恒技，游戏开始时，你获得20点道心值。\n当你受到1点伤害后，获得10点道心值；\n当你造成1点伤害后，获得15点道心值；\n当你获得牌时，获得5点道心值。\n你根据道心值视为拥有以下技能：\n25点及以上，“清正”；\n50点及以上，“酒诗”；\n75点及以上，“放逐”；\n99点，“决进”。\n你的道心值上限为99。',
            desc2: '①持恒技，游戏的第一个回合开始后❸，你获得20枚“道心”。\n②持恒技，当你受到1点伤害后，若你的“道心”数小于，你获得10枚“道心”。\n③持恒技，当你造成1点伤害后，若你的“道心”数小于99，你获得15枚“道心”。\n④持恒技，当你得到牌后❷，或当牌移至你的装备区后❷，若你的“道心”数小于99，你获得5枚“道心”。\n⑤持恒技，若你的“道心”数不小于25/50/75/99，你拥有〖秘·清正〗/〖秘·酒诗〗/〖秘·放逐〗/〖决进〗。',
            audios: [
                {
                    url: 'generals/caomao/qianlong1',
                    lang: '朕为天子，岂忍威权日去！',
                },
                {
                    url: 'generals/caomao/qianlong2',
                    lang: '朕行之决矣！正使死又何惧？',
                },
                {
                    url: 'generals/caomao/qianlong3',
                    lang: '权臣震主，竟视天子于无物！',
                },
                {
                    url: 'generals/caomao/qianlong4',
                    lang: '假以时日，必讨司马一族！',
                },
                {
                    url: 'generals/caomao/qianlong5',
                    lang: '若安司马于外，或则皇权可收！',
                },
                {
                    url: 'generals/caomao/qianlong6',
                    lang: '暗蓄忠君之士，以待破局之机！',
                },
            ],
        },
        ['~caomao.weitong']: {
            name: '卫统',
            desc: '主公技，持恒技，游戏开始时，若场上有其他魏势力角色且你拥有“潜龙”，你因“潜龙”于游戏开始时获得的道心值改为60点。',
            desc2: '主公技，持恒技，若有其他魏势力角色，你的〖潜龙①〗改为{ 持恒技，游戏的第一个回合开始后❸，你获得60枚“道心” }。',
            audios: [
                {
                    url: 'generals/caomao/weitong1',
                    lang: '手无实权难卫统，朦胧成睡，睡去还惊。',
                },
            ],
        },
        ['caomao.qingzheng']: {
            name: '清正',
            desc: '持恒技，出牌阶段开始时，你可以弃置手牌中一种花色的所有牌，然后观看一名有手牌的其他角色的手牌，弃置其中一种花色的所有牌，若其被弃置的牌数小于你弃置的牌数，你对其造成1点伤害。',
            desc2: '持恒技，出牌阶段开始时，你可展示所有手牌并选择你的手牌中包含的一种花色并弃置所有为这些花色的手牌并选择一名有手牌的其他角色▶你观看其手牌并弃置其中一种花色的所有牌。若你以此法弃置其牌数小于你因此次执行此技能的消耗而弃置的牌数，你对其造成1点普通伤害。',
            audios: [
                {
                    url: 'generals/caomao/qingzheng1',
                    lang: '朕虽不德，昧于大道，思与宇内共臻兹路。',
                },
                {
                    url: 'generals/caomao/qingzheng2',
                    lang: '愿遵前人教诲，为一国明帝贤君。',
                },
            ],
        },
        ['caomao.jiushi']: {
            name: '酒诗',
            desc: '持恒技，当你需要使用【酒】时，若你的武将牌正面朝上，你可以翻面，视为使用一张【酒】；当你受到伤害后，若你的武将牌背面朝上且你未因受到此伤害而发动过“酒诗”，你可以翻面；当你翻面时，你随机获得牌堆中的一张锦囊牌。',
            desc2: '①持恒技，当你需要使用【酒】时❷，若你的武将牌正面朝上，你可翻面▶你使用无对应的实体牌的【酒】。\n②持恒技，当你受到伤害后，若你的武将牌背面朝上且{未因受到此伤害而进入过濒死状态或于因受到此伤害而产生的濒死事件中未发动过〖秘·酒诗①〗}，你可翻面。\n③持恒技，当你翻面后，你获得额外牌堆[9]里的一张锦囊牌。',
            audios: [
                {
                    url: 'generals/caomao/jiushi1',
                    lang: '心愤无所表，下笔即成篇。',
                },
                {
                    url: 'generals/caomao/jiushi2',
                    lang: '弃忧但求醉，醒后寻复来。',
                },
            ],
        },
        ['caomao.fangzhu']: {
            name: '放逐',
            desc: '持恒技，出牌阶段限一次，你可以选择一名其他角色，其直到下回合结束不能使用非锦囊手牌，或其武将技能失效（不能选择上个回合选过的目标）。',
            desc2: '持恒技，出牌阶段限一次，你可选择一名不为{你上一个出牌阶段因执行此技能的消耗而选择的角色}的角色并选择：1.获得1枚“潜”▶其于其下个回合结束之前{ {使用的不为锦囊牌的牌对应的所有实体牌均不能是其手牌}且{使用的牌对应的所有实体牌均不能是其不为锦囊牌的手牌} }；2.获得1枚“潜”▶其武将技能于其下个回合结束之前无效。',
            audios: [
                {
                    url: 'generals/caomao/fangzhu1',
                    lang: '卿当竭命纳忠，何为此逾矩之举！',
                },
                {
                    url: 'generals/caomao/fangzhu2',
                    lang: '朕继文帝风流，亦当效其权略！',
                },
            ],
        },
        ['caomao.juejin']: {
            name: '决进',
            desc: '持恒技，限定技，出牌阶段，你可以令所有角色依次将体力调整至1点并获得护甲，然后场上进入“向死存魏”状态（移除所有【闪】、【桃】、【酒】，并禁止再使用）。',
            desc2: '持恒技，限定技，出牌阶段，你可获得1枚“向死存魏”▶所有角色各{获得1枚“向死存魏”▷若其体力：大于1，{其扣减X点体力（X为其体力-1）。若其为/不为你，其加(Y+2)点/Y点护甲[7]（Y为其以此法扣减的体力）}；不大于1，其将体力回复至1点}。若【闪】、【桃】或【酒】于此局游戏内的移动事件中的目标区域为弃牌堆，系统将这些【闪】、【桃】或【酒】的目标区域改为府库。所有角色于此局游戏内使用或打出的牌对应的所有实体牌均不能是原始牌名为【闪】、【桃】或【酒】的牌→一名角色的出牌阶段，其可重铸一张【闪】、【桃】或【酒】。\n◆一名角色于因执行〖决进〗的效果而产生的扣减体力事件中一次性扣减的体力即为X（X为其体力-1），除此之外的流程与在失去体力事件中产生的扣减体力事件的结算流程相同。',
            audios: [
                {
                    url: 'generals/caomao/juejin1',
                    lang: '朕宁拼一死，逆贼安敢一战！',
                },
                {
                    url: 'generals/caomao/juejin2',
                    lang: '朕安可坐受废辱，今日当与卿自出讨之！',
                },
            ],
        },
    },
    skins: [
        {
            name: '经典形象·动态',
            dynamic: {
                BeiJing: {
                    url: 'animation/generlas/caomao/state2_beijing/BeiJing.json',
                    pos: { x: 39, y: 81 },
                    size: { w: 2140, h: 1014 },
                    anchor: { x: 0.5, y: 0.5 },
                    scale: { x: 0.25, y: 0.25 },
                    skinName: 'default',
                    aniName: 'BeiJing',
                },
                XingXiang: {
                    url: 'animation/generlas/caomao/state2_skin/XingXiang.json',
                    pos: { x: 39, y: 81 },
                    size: { w: 2203, h: 1404 },
                    anchor: { x: 0.5, y: 0.5 },
                    scale: { x: 0.25, y: 0.25 },
                    skinName: 'default',
                    aniName: 'DaiJi',
                },
            },
        },
    ],
});

sgs.GeneralSetting('luotong', {
    title: '力政人臣',
    id: 'WU094',
    designer: '新老哥',
    cv: '新白张小虾',
    painter: '鬼画府',
    script: '归零',
    death_audio: '臣统之大愿，足矣死而不朽矣……',
    skills: {
        ['luotong.qinzheng']: {
            name: '勤政',
            desc: '锁定技，当你使用或打出牌时，根据X的值（X为你本局游戏使用或打出的牌数），你随机获得牌堆中一张对应的牌：\n3的倍数，【杀】或【闪】；\n5的倍数，【桃】或【酒】；\n8的倍数，【无中生有】或【决斗】。',
            desc2: '锁定技，当牌被使用/打出时，若使用/打出者为你，你获得1枚“政”▶若mod(X,3)=0，你获得牌堆里的一张{【杀】或【闪】}。若mod(X,5)=0，你获得牌堆里的一张{【桃】或【酒】}。若mod(X,8)=0，你获得牌堆里的一张{【无中生有】或【决斗】}。（X为“政”数）',
            audios: [
                {
                    url: 'generals/luotong/qinzheng1',
                    lang: '夫国之有民，犹水之有舟，停则以安，扰则以危。',
                },
                {
                    url: 'generals/luotong/qinzheng2',
                    lang: '治疾及其未笃，除患贵其未深。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wz.wenyang', {
    title: '独骑破军',
    id: 'WU074',
    designer: '未知',
    prefix: '竞',
    cv: '张愚舟舟',
    painter: '鬼画符',
    script: '归零',
    image_url: 'generals/wenyang/wenyang/image',
    death_audio: '半生功业，而见疑于一家之言，岂能无怨……',
    skills: {
        ['wz.wenyang.quedi']: {
            name: '却敌',
            desc: '每回合限一次，当你使用【杀】或【决斗】指定唯一目标后，你可以选择一项：\n1.获得其一张手牌；\n2.弃置一张基本牌，然后此【杀】或【决斗】伤害+1；\n背水：减1点体力上限。',
            desc2: '当【杀】或【决斗】指定目标后，若使用者为你且目标对应的角色数为1且你于当前回合内发动过此技能的次数小于1，你可选择：1.获得其一张手牌▶你获得1枚“膂”；2.弃置一张基本牌▶你令此牌的伤害值基数+1；3.减1点体力上限▶{你获得其一张手牌。你可弃置一张基本牌▷你令此牌的伤害值基数+1}。',
            audios: [
                {
                    url: 'generals/wenyang/quedi1',
                    lang: '力摧敌阵，如视天光破云！',
                },
                {
                    url: 'generals/wenyang/quedi2',
                    lang: '让尔等有命追，无命回！',
                },
            ],
        },
        ['wz.wenyang.choujue']: {
            name: '仇决',
            desc: '锁定技，当你杀死其他角色后，你加1点体力上限，摸两张牌，然后本回合可以多发动一次“却敌”。',
            desc2: '锁定技，当一名角色死亡后，若杀死其的角色为你，你加1点体力上限▶你摸两张牌。〖却敌〗于此回合内的发动次数上限+1。',
            audios: [
                {
                    url: 'generals/wenyang/choujue1',
                    lang: '血海深仇，便在今日来报！',
                },
                {
                    url: 'generals/wenyang/choujue2',
                    lang: '取汝之头，以祭先父！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wenyang', {
    title: '独骑破军',
    id: 'WEI&WU074',
    designer: '未知',
    cv: '张愚舟舟',
    painter: '鬼画符',
    script: '归零',
    image_url: 'generals/wenyang/wenyang/image',
    death_audio: '半生功业，而见疑于一家之言，岂能无怨……',
    skills: {
        ['wenyang.quedi']: {
            name: '却敌',
            desc: '每回合限一次，当你使用【杀】或【决斗】指定唯一目标后，你可以选择一项：\n1.获得其一张手牌；\n2.弃置一张基本牌，然后此【杀】或【决斗】伤害+1；\n背水：减1点体力上限。',
            desc2: '当【杀】或【决斗】指定目标后，若使用者为你且目标对应的角色数为1且你于当前回合内发动过此技能的次数小于1，你可选择：1.获得其一张手牌▶你获得1枚“膂”；2.弃置一张基本牌▶你令此牌的伤害值基数+1；3.减1点体力上限▶{你获得其一张手牌。你可弃置一张基本牌▷你令此牌的伤害值基数+1}。',
            audios: [
                {
                    url: 'generals/wenyang/quedi1',
                    lang: '力摧敌阵，如视天光破云！',
                },
                {
                    url: 'generals/wenyang/quedi2',
                    lang: '让尔等有命追，无命回！',
                },
            ],
        },
        ['wenyang.choujue']: {
            name: '仇决',
            desc: '锁定技，当你杀死其他角色后，你加1点体力上限，摸两张牌，然后本回合可以多发动一次“却敌”。',
            desc2: '锁定技，当一名角色死亡后，若杀死其的角色为你，你加1点体力上限▶你摸两张牌。〖却敌〗于此回合内的发动次数上限+1。',
            audios: [
                {
                    url: 'generals/wenyang/choujue1',
                    lang: '血海深仇，便在今日来报！',
                },
                {
                    url: 'generals/wenyang/choujue2',
                    lang: '取汝之头，以祭先父！',
                },
            ],
        },
        ['wenyang.zhuifeng']: {
            name: '椎锋',
            desc: '魏势力技，出牌阶段限两次，你可以失去1点体力，然后视为使用一张【决斗】。\n当你受到此【决斗】的伤害时，你防止此伤害，此技能于此阶段内无效。',
            desc2: '魏势力技，当你于出牌阶段内需要使用【决斗】时❷，若你于当前回合内发动过此技能的次数小于2，你可失去1点体力▶你使用无对应的实体牌的【决斗】→当你受到渠道为此【决斗】的伤害时❸，你防止此伤害，此技能于此阶段内无效。',
            audios: [
                {
                    url: 'generals/wenyang/duanqiu1',
                    lang: '率军冲锋，不惧刀枪所阻！',
                },
                {
                    url: 'generals/wenyang/duanqiu2',
                    lang: '登峰履刃，何妨马革裹尸。',
                },
            ],
        },
        ['wenyang.chongjian']: {
            name: '冲坚',
            desc: '吴势力技，你可以将一张装备牌当【酒】或无距离限制且无视防具的任意一种【杀】使用。\n当你使用此【杀】造成伤害后，你获得目标角色装备区里的X张牌（X为此【杀】对其造成的伤害值）。',
            desc2: '①吴势力技，当你需要使用【杀】时❸，你可使用对应的实体牌为你的一张装备牌的【杀】▶你使用此牌无距离关系的限制。此牌的使用结算结束之前，若一名角色在此牌的目标列表里有对应的目标，你无视其防具。系统继续进行此牌的使用流程→当你对一名角色造成渠道为此【杀】的伤害后，你获得其装备区里的X张牌（X为伤害值）。\n◆若你因执行〖冲坚①〗的消耗而使用【杀】，你需声明是使用哪种【杀】。\n②吴势力技，当你需要使用【酒】时❸，你可使用对应的实体牌为你的一张装备牌的【酒】。',
            audios: [
                {
                    url: 'generals/wenyang/choujue1',
                    lang: '尔等良将，于我不堪一击！',
                },
                {
                    url: 'generals/wenyang/choujue2',
                    lang: '此等残兵，破之何其易也！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('jiangqin', {
    title: '折节尚义',
    id: 'WU017',
    designer: 'Loun老萌',
    cv: '马洋',
    painter: '铁杵文化',
    script: '归零',
    image_url: 'generals/jiangqin/jiangqin/image',
    death_url: 'generals/jiangqin/jiangqin/death',
    death_audio: '奋敌护主，成吾忠名……',

    skills: {
        ['jiangqin.jianyi']: {
            name: '俭衣',
            desc: '锁定技，其他角色的回合结束时，若本回合有防具牌被弃置，且此牌仍在弃牌堆中，你选择一张获得之。',
            desc2: '锁定技，一名其他角色的回合结束前❶，若弃牌堆里有于此回合内因弃置而移至弃牌堆的防具牌，你获得这些牌中的一张。',
            audios: [
                {
                    url: 'generals/jiangqin/jiangqin/jianyi1',
                    lang: '今虽富贵，亦不可浪费。',
                },
                {
                    url: 'generals/jiangqin/jiangqin/jianyi2',
                    lang: '缩衣克俭，才是兴家之道。',
                },
            ],
        },
        ['jiangqin.shangyi']: {
            name: '尚义',
            desc: '出牌阶段限一次，你可以弃置一张牌并选择一名有手牌的其他角色，令其观看你的手牌，然后你观看其手牌并获得其中一张。',
            desc2: '出牌阶段限一次，你可弃置一张牌并选择一名有手牌的其他角色▶其观看你的手牌。你观看其手牌并获得其中的一张牌。',
            audios: [
                {
                    url: 'generals/jiangqin/jiangqin/shangyi1',
                    lang: '国士，当以义为先！',
                },
                {
                    url: 'generals/jiangqin/jiangqin/shangyi2',
                    lang: '豪侠尚义，何拘俗礼！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('gaolan', {
    title: '绝击坚营',
    id: 'QUN079',
    designer: '步穗',
    cv: '不配音的小夏',
    painter: '兴游',
    script: '归零',
    death_audio: '满腹忠肝，难抵一句谮言……哎！',

    skills: {
        ['gaolan.jungong']: {
            name: '峻攻',
            desc: '出牌阶段，你可以弃置X张牌或失去X点体力，视为使用一张无距离与次数限制的【杀】（X为你本阶段此前发动过此技能的次数+1），然后当此【杀】造成伤害后，此技能本回合失效。',
            desc2: '出牌阶段，你可弃置X张牌或失去X点体力▶视为使用一张无距离与次数限制的【杀】（X=本阶段此前发动次数+1）▶当此【杀】造成伤害后，本技能本回合失效。',
            audios: [
                {
                    url: 'generals/gaolan/jungong1',
                    lang: '曹军营守，不能野战，此乃攻敌之机！',
                },
                {
                    url: 'generals/gaolan/jungong2',
                    lang: '若此营攻之不下，览何颜面见袁公！',
                },
            ],
        },
        ['gaolan.dengli']: {
            name: '等力',
            desc: '当你使用【杀】指定一名角色为目标后，或当你成为其他角色使用【杀】的目标后，若你与其体力值相等，你可以摸一张牌。',
            desc2: '当你使用【杀】指定目标后，或成为其他角色使用【杀】的目标后，若你与其体力值相等，你可摸一张牌。',
            audios: [
                {
                    url: 'generals/gaolan/dengli1',
                    lang: '纵尔勇冠天下，吾亦不退半分！',
                },
                {
                    url: 'generals/gaolan/dengli2',
                    lang: '虚名何足夸口，败吾休得再提！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('cuiyan', {
    title: '伯夷之风',
    id: 'WEI021A',
    designer: '未知',
    cv: '爱恰饭的漠桀',
    painter: '匠人绘',
    script: '归零',
    death_audio: '生当如君子，死当追竹德……',
    skills: {
        ['cuiyan.yajun']: {
            name: '雅俊',
            desc: '摸牌阶段，你多摸一张牌。\n出牌阶段开始时，你可以用本回合获得的一张牌与一名其他角色进行拼点：\n若你赢，你可以将其中一张拼点牌置于牌堆顶；\n若你没赢，你本回合手牌上限-1。',
            desc2: '①摸牌阶段，你令额定摸牌数+1。②出牌阶段开始时，若你有你于此回合内得到的手牌，你可与一名其他角色拼点▶你此次选择拼点牌的范围为你手牌区里的一张于此回合内得到的牌→拼点结果确定后，若你：赢，你将此次的拼点牌中的一张置于牌堆顶；没赢且你于此回合内未获得过“望”，你获得1枚“望”▷你的手牌上限于此回合内-1。',
            audios: [
                {
                    url: 'generals/cuiyan/yajun1',
                    lang: '君子如珩，缨绂有容！',
                },
                {
                    url: 'generals/cuiyan/yajun2',
                    lang: '仁声未闻，岂可先计甲兵！',
                },
            ],
        },
        ['cuiyan.zundi']: {
            name: '尊嫡',
            desc: '出牌阶段限一次，你可以弃置一张手牌并选择一名角色，然后你进行判定：\n黑色，其摸三张牌；\n红色，其可以移动场上一张牌。',
            desc2: '出牌阶段限一次，你可弃置一张手牌并选择一名角色▶你判定。若结果为：黑色，其摸三张牌；红色，其可将一名角色的判定区/装备区里的一张牌置入另一名角色的判定区/装备区。',
            audios: [
                {
                    url: 'generals/cuiyan/zundi1',
                    lang: '盖闻春秋之义，立子自当立长。',
                },
                {
                    url: 'generals/cuiyan/zundi2',
                    lang: '五官将才德兼备，是以宜承正统。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('shi.taishici', {
    title: '志踏天阶',
    id: 'WU012',
    prefix: '势',
    designer: '未知',
    cv: '翔宇_hxy',
    painter: '铁杵文化',
    script: '归零',
    image_url: 'generals/taishici/shi.taishici/image',
    death_url: 'generals/taishici/shi.taishici/death',
    death_audio: '身证大义，魂念江东……',
    skills: {
        ['shi.taishici.hanzhan']: {
            name: '酣战',
            desc: '出牌阶段限一次，你可以选择一名其他角色，你与其各将手牌摸至X张（X为各自的体力上限，各至多摸三张），然后你视为对其使用一张【决斗】。',
            desc2: '出牌阶段限一次，你可选择一名其他角色并获得1枚“酣”▶你摸X张牌（X=min{你的体力上限-你的手牌数,3}），令其摸Y张牌（Y=min{其体力上限-其手牌数,3}），对其使用无对应的实体牌的【决斗】。',
            audios: [
                {
                    url: 'generals/taishici/shi.taishici/hanzhan1',
                    lang: '君壮情烈胆，某必当奉陪！',
                },
                {
                    url: 'generals/taishici/shi.taishici/hanzhan2',
                    lang: '哼！你我再斗一番，方知孰为霸王！',
                },
            ],
        },
        ['shi.taishici.zhanlie']: {
            name: '战烈',
            desc: '每回合开始时，你记录X（X为你的攻击范围）。\n当每回合前X张【杀】进入弃牌堆时，若此牌在弃牌堆中，你获得1枚“烈”（“烈”的数量至多为6）。\n出牌阶段结束时，你可以弃所有“烈”，视为使用一张【杀】（无次数限制，有距离限制）并选择至多Y项（Y为你本次弃的“烈”数的三分之一，向下取整）：\n1.此【杀】目标+1；\n2.此【杀】伤害基数+1；\n3.此【杀】需额外弃置一张牌方可响应；\n4.此【杀】结算结束后你摸两张牌。',
            desc2: '①一名角色的回合开始后❾，你获得1枚“战烈”并为此“战烈”记录你的攻击范围。\n②当包括【杀】在内的牌移至弃牌堆后❷，若此牌在弃牌堆里，你获得X枚“烈”（X=min{这些牌中【杀】的数量,你本回合获得的“战烈”所记录的数字-你本回合以此法获得的“烈”数,6-你的“烈”数}）。\n③出牌阶段结束时，你可弃所有“烈”▶若你因执行此技能的消耗而弃的“烈”数大于2，你选择你未因执行发动此次〖战烈③〗的效果而选择过的一个选项：1.获得1枚“战1”；2.获得1枚“战2”；3.获得1枚“战3”；4.获得1枚“战4”。若你因执行此技能的消耗而弃的“烈”数为6，你重复此流程。你使用无对应的实体牌且额定目标数+X（X=min{你以此法获得的“战1”数,1}）且伤害基数+Y（Y=min{你以此法获得的“战2”数,1}）的普【杀】→当此【杀】指定目标后，若你有以此法获得的“战3”，你将此目标对应的角色抵消此【杀】的方式改为{弃置一张牌▷使用一张【闪】}；此【杀】结算结束后❸，你摸2Z张牌（Z=min{你以此法获得的“战4”数,1}）。\n◆“此流程”即“你选择你未因执行发动此次〖战烈③〗的效果而选择过的一个选项：1.获得1枚‘战1’；2.获得1枚‘战2’；3.获得1枚‘战3’；4.获得1枚‘战4’。”',
            audios: [
                {
                    url: 'generals/taishici/shi.taishici/zhanlie1',
                    lang: '哼，汝还能战否？',
                },
                {
                    url: 'generals/taishici/shi.taishici/zhanlie2',
                    lang: '君头已在此，还不授首来降！',
                },
                {
                    url: 'generals/taishici/shi.taishici/zhanlie3',
                    lang: '且看此箭之下，焉有偷生之人？',
                },
            ],
        },
        ['shi.taishici.zhenfeng']: {
            name: '振锋',
            desc: '限定技，出牌阶段，你可以选择一项：\n1.回复2点体力；\n2.分别修改〖酣战〗与〖战烈〗中的X为体力值、已损失的体力值、存活角色数中的一项（拥有对应技能方可选择此项）。',
            desc2: '限定技，出牌阶段，若你：没有〖酣战〗且没有〖战烈〗，你可回复2点体力▶你获得1枚“振锋”；有〖酣战〗或有〖战烈〗，你可选择：{1.回复2点体力▶你获得1枚“振锋”；2.获得1枚“振锋”▶你选择：{1.将〖酣战〗修改为{出牌阶段限一次，你可选择一名其他角色并获得1枚“酣”▶你摸X张牌（X=min{你的体力值-你的手牌数,3}），令其摸Y张牌（Y=min{其体力值-其手牌数,3}），对其使用无对应的实体牌的【决斗】。}；2.将〖酣战〗修改为{出牌阶段限一次，你可选择一名其他角色并获得1枚“酣”▶你摸X张牌（X=min{你已损失的体力值-你的手牌数,3}），令其摸Y张牌（Y=min{其已损失的体力值-其手牌数,3}），对其使用无对应的实体牌的【决斗】。}；3.将〖酣战〗修改为{出牌阶段限一次，你可选择一名其他角色并获得1枚“酣”▶你{与其各摸X张牌（X=min{存活角色数-你的手牌数,3}），对其使用无对应的实体牌的【决斗】}。}}，选择：{1.将〖战烈①〗修改为{一名角色的回合开始后❾，你获得1枚“战烈”并为此“战烈”记录你的体力值。}；2.将〖战烈①〗修改为{一名角色的回合开始后❾，你获得1枚“战烈”并为此“战烈”记录你已损失的体力值。}；3.将〖战烈①〗修改为{一名角色的回合开始后❾，你获得1枚“战烈”并为此“战烈”记录角色数。}}}。',
            audios: [
                {
                    url: 'generals/taishici/shi.taishici/zhenfeng1',
                    lang: '前番未见高下，此番定决生死！',
                },
                {
                    url: 'generals/taishici/shi.taishici/zhenfeng2',
                    lang: '天道择义而襄，英雄待机而胜！',
                },
                {
                    url: 'generals/taishici/shi.taishici/zhenfeng3',
                    lang: '待吾重振兵马，胜负犹未可知！',
                },
                {
                    url: 'generals/taishici/shi.taishici/zhenfeng4',
                    lang: '有胆气者，随某前去一战！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('shi.weiyan', {
    title: '矜忠跨万山',
    id: 'SHU009',
    prefix: '势',
    designer: '官方',
    cv: '未知',
    painter: '佚名',
    script: '归零',
    image_url: 'generals/weiyan/shi.weiyan/image',
    death_url: 'generals/weiyan/shi.weiyan/death',
    death_audio: '志为大汉献身，纵死又有何恨？',
    skills: {
        ['shi.weiyan.zhuangshi']: {
            name: '壮誓',
            desc: '出牌阶段开始时，你可以执行任意项：\n1.弃置任意张手牌，然后你此阶段使用的前等量张牌无距离限制且不能被响应；\n2.失去任意点体力，然后你此阶段使用的前等量张牌不计入次数。',
            desc2: '出牌阶段开始时，你{选择X∈[0,Y]并可弃置至少一张手牌}（Y为你的体力值）▶你失去X点体力。你于此阶段内使用前Z张牌无距离关系的限制且所有角色不能响应你于此阶段内使用的前Z张牌（Z为你以此法弃置的牌数）。你于此阶段内使用的前X张牌不计入限制的次数。',
            audios: [
                {
                    url: 'generals/weiyan/shi.weiyan/zhuangshi1',
                    lang: '若魏寇将十万之众，延当为主公尽歼。',
                },
                {
                    url: 'generals/weiyan/shi.weiyan/zhuangshi2',
                    lang: '纵曹贼举天下进犯，延亦可勠力拒退。',
                },
            ],
        },
        ['shi.weiyan.yinzhan']: {
            name: '饮战',
            desc: '锁定技，当你使用【杀】对一名角色造成伤害时，若你的：\n体力值小于等于其，此【杀】对其造成的伤害+1；\n手牌数小于等于其，此【杀】结算后，你弃置其一张牌。\n乘势：你回复1点体力并获得其弃置的牌。',
            desc2: '锁定技，当你对一名角色造成渠道为使用者为你的【杀】的伤害时❶，若：你的体力值不大于其体力值且你的手牌数大于其手牌数，你令伤害值+1▶你获得1枚“战”；你的体力值大于其体力值且你的手牌数不大于其手牌数，你获得1枚“战”▶（→）此【杀】使用结算结束后❸，你弃置其一张牌；你的体力值不大于其体力值且你的手牌数不大于其手牌数，你令伤害值+1▶（→）此【杀】使用结算结束后❸，你回复1点体力，弃置其一张牌，获得其被以此法弃置的牌。',
            audios: [
                {
                    url: 'generals/weiyan/shi.weiyan/yinzhan1',
                    lang: '征战沙场，实乃平生快事。',
                },
                {
                    url: 'generals/weiyan/shi.weiyan/yinzhan2',
                    lang: '为主破敌，如鱼得水。',
                },
                {
                    url: 'generals/weiyan/shi.weiyan/yinzhan3',
                    lang: '魏文长在此，尔辈何敢乃尔！',
                }, // 乘势念
            ],
        },
        ['shi.weiyan.zhongao']: {
            name: '忠傲',
            desc: '使命技，游戏开始时获得"狂骨"。\n成功：当你杀死一名角色后，你为“狂骨”增加选项“背水：弃置一张牌，然后你此阶段使用【杀】的次数上限+1。\n然后若你此阶段使用的牌数小于：因“壮誓”弃置的牌数，你摸一张牌；\n因“壮誓”失去的体力值，你回复1点体力（未受伤则改为摸一张牌）。\n失败：当你进入濒死状态时，或你选择不执行“壮誓”时，你失去“壮誓”并获得“困奋”。',
            desc2: '①使命技，游戏的第一个回合开始后❸，你获得〖狂骨〗。\n②使命技，当一名角色死亡后，若杀死其的角色为你，你获得1枚“傲”▶你将你的〖狂骨〗改为{ 当你对一名角色造成伤害后，若你至其的距离于其因受到此伤害而扣减体力前小于2，你可选择：1.回复1点体力▶你获得1枚“狂”；2.摸一张牌▶你获得1枚“狂”；3.获得1枚“狂”▶{你回复1点体力，摸一张牌，弃置一张牌。你使用【杀】的次数上限于此阶段内+1} }。若你于此阶段内使用过的牌数小于你于此阶段内因执行〖壮誓〗的消耗而弃置的牌数，你摸一张牌。若你于此阶段内使用过的牌数小于你于此阶段内因执行〖壮誓〗的效果而失去的体力且你：已受伤，你回复1点体力；未受伤，你摸一张牌。你的〖忠傲〗于此局游戏内无效。\n③使命技，当你进入濒死状态时，你获得1枚“忠”▶你失去〖壮誓〗，获得〖困奋〗，回复2点体力，摸两张牌。你的〖忠傲〗于此局游戏内无效。\n④使命技，你发动〖壮誓〗的结算结束后[8]，若你未因执行此次发动〖壮誓〗的消耗而弃置过手牌且未因执行此次发动〖壮誓〗的效果而失去体力，你获得1枚“忠”▶你失去〖壮誓〗，获得〖困奋〗，回复2点体力，摸两张牌。你的〖忠傲〗于此局游戏内无效。',
            audios: [
                {
                    url: 'generals/weiyan/shi.weiyan/zhongao1',
                    lang: '主公有延助力，何忧汉室难兴！',
                }, // 游戏开始获得狂骨
                {
                    url: 'generals/weiyan/shi.weiyan/zhongao2',
                    lang: '此身搏杀不懈，只为成主公之业！',
                }, // 使命成功
                {
                    url: 'generals/weiyan/shi.weiyan/zhongao3',
                    lang: '此番斩将得胜，只是连捷之始！',
                }, // 使命成功
                {
                    url: 'generals/weiyan/shi.weiyan/zhongao4',
                    lang: '吾身无需担忧，诸位还当奋进。',
                }, // 使命失败
                {
                    url: 'generals/weiyan/shi.weiyan/zhongao5',
                    lang: '一时得失何须挂怀，自有再建功业之机！',
                }, // 使命失败
            ],
        },
        ['shi.weiyan.kuanggu']: {
            name: '狂骨',
            desc: '当你对距离小于2的一名角色造成伤害后，你可以选择一项：1.回复1点体力；2.摸一张牌。',
            desc2: '当你对一名角色造成伤害后，若你至其的距离于其因受到此伤害而扣减体力前小于2，你可选择：1.回复1点体力；2.摸一张牌。',
            audios: [
                {
                    url: 'generals/weiyan/shi.weiyan/kuanggu1',
                    lang: '曹贼吴犬，我有何惧哉？',
                },
                {
                    url: 'generals/weiyan/shi.weiyan/kuanggu2',
                    lang: '我尚未全力一搏，又试问谁能阻挡？',
                },
                {
                    url: 'generals/weiyan/shi.weiyan/kuanggu3',
                    lang: '可还有强敌，能让我浅尝一败？',
                }, // 背水
                {
                    url: 'generals/weiyan/shi.weiyan/kuanggu4',
                    lang: '贼寇尚未尽戮，我岂会还营？',
                }, // 背水
            ],
        },
        ['shi.weiyan.kunfen']: {
            name: '困奋',
            desc: '锁定技，结束阶段，你失去1点体力，然后摸两张牌。',
            desc2: '锁定技，结束阶段开始时，你失去1点体力▶你摸两张牌。',
            audios: [
                {
                    url: 'generals/weiyan/shi.weiyan/kunfen1',
                    lang: '前路既艰，更须倍道而行！',
                },
                {
                    url: 'generals/weiyan/shi.weiyan/kunfen2',
                    lang: '身承主公深信，岂可为小挫所扰。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('shi.guoyuan', {
    title: '清介有守',
    id: 'WEIXXX',
    designer: '未知',
    cv: '未知',
    painter: '未知',
    script: '归零',
    death_audio: '吾一生清俭，死亦当薄葬……',
    skills: {
        ['shi.guoyuan.qingdao']: {
            name: '清蹈',
            desc: '当其他角色对你使用的伤害类牌结算结束后，若你因/未因此牌受到伤害，你可以选择一项：\n1.从牌堆或弃牌堆中获得一张【闪】/【杀】；\n2.弃置一名角色区域内的一张牌/使用一张手牌（无距离限制）。',
            desc2: '',
            audios: [
                {
                    url: 'generals/guoyuan/qingdao1',
                    lang: '上不欺君，下不虐民，此为官之道也。',
                },
                {
                    url: 'generals/guoyuan/qingdao2',
                    lang: '为官之法，惟有三事，曰清、曰慎、曰勤。',
                },
            ],
        },
        ['shi.guoyuan.xiugeng']: {
            name: '修耕',
            desc: '回合开始时，你可以记录至多两名角色的手牌数。若如此做，这些角色的下个摸牌阶段开始时，若其手牌数不大于/不小于记录值，其摸两张牌/手牌上限+1。',
            desc2: '',
            audios: [
                {
                    url: 'generals/guoyuan/xiugeng1',
                    lang: '既受此托，安可负曹公之任。',
                },
                {
                    url: 'generals/guoyuan/xiugeng2',
                    lang: '相土处民，计民置吏，方可成屯田之功。',
                },
                {
                    url: 'generals/guoyuan/xiugeng3',
                    lang: '百姓竞劝乐业，实是人间乐土。', // 摸牌
                },
                {
                    url: 'generals/guoyuan/xiugeng4',
                    lang: '所幸风调雨顺，岁岁仓廪丰实。', // 加手牌上限
                },
            ],
        },
        ['shi.guoyuan.chenshe']: {
            name: '陈赦',
            desc: '当一名其他角色进入濒死状态时，你可以依次弃置你、其、伤害来源的各一张牌，若这些角色均因此被弃置了牌且这些牌的花色均相同，其将体力回复至体力上限，然后你失去此技能。',
            desc2: '',
            audios: [
                {
                    url: 'generals/guoyuan/chenshe1',
                    lang: '此等余党，非为首恶，请曹公免于行刑。',
                },
                {
                    url: 'generals/guoyuan/chenshe2',
                    lang: '田银、苏伯既破，余党复何虑哉。',
                },
                {
                    url: 'generals/guoyuan/chenshe3',
                    lang: '今者千人得生，全赖曹公恩德。', // 回复体力
                },
            ],
        },
    },
});

sgs.GeneralSetting('ex.jushou', {
    title: '监军谋国',
    id: 'QUN034',
    designer: '精精神神',
    prefix: '界',
    cv: '马洋',
    painter: '鬼画府',
    script: '归零',
    death_audio: '授，无愧主公之恩。……',
    skills: {
        ['ex.jushou.jianying']: {
            name: '渐营',
            desc: '当你于出牌阶段内使用牌时，若此牌与你于此阶段内使用的上一张牌点数或花色相同，你可以摸一张牌。\n出牌阶段限一次，你可以将一张牌当任意一种基本牌使用，若你于此阶段内使用的上一张牌有花色，则此牌花色视为你本回合使用的上一张牌的花色。',
            desc2: '①当牌于你的出牌阶段内被使用时，若使用者为你且此牌与你于此阶段内使用的上一张牌点数或花色相同，你可摸一张牌。\n②出牌阶段限一次，你可使用对应的实体牌为你的一张手牌的一张基本牌。\n◆若你于此阶段内使用的上一张牌有花色，你于因执行〖渐营②〗的效果而使用的牌的预使用事件中将此牌的花色确定为你于此阶段内使用的上一张牌的花色。\n◆若你因执行〖渐营②〗的效果而使用【杀】，你需声明是使用哪种【杀】。\n◆若你因执行〖渐营②〗的效果而使用【杀】或【酒】（使用方法①），此牌计入限制的次数。你因执行〖渐营②〗的效果而使用【杀】或【酒】（使用方法①）受到次数的限制。',
            audios: [
                {
                    url: 'generals/jushou/ex.jushou/jianying1',
                    lang: '良谋百出，渐定决战胜势！',
                },
                {
                    url: 'generals/jushou/ex.jushou/jianying2',
                    lang: '佳策数成，破敌垂手可得！',
                },
            ],
        },
        ['ex.jushou.shibei']: {
            name: '矢北',
            desc: '锁定技，当你受到伤害后，若：\n是你本回合第一次受到伤害，你回复1点体力；\n不是你本回合第一次受到伤害，你失去1点体力。',
            desc2: '锁定技，当牌被使用/打出时，若使用/打出者为你，你获得1枚“政”▶若mod(X,3)=0，你获得牌堆里的一张{【杀】或【闪】}。若mod(X,5)=0，你获得牌堆里的一张{【桃】或【酒】}。若mod(X,8)=0，你获得牌堆里的一张{【无中生有】或【决斗】}。（X为“政”数）',
            audios: [
                {
                    url: 'generals/jushou/ex.jushou/shibei1',
                    lang: '只有杀身士，绝无降曹夫！',
                },
                {
                    url: 'generals/jushou/ex.jushou/shibei2',
                    lang: '心向袁氏，绝无背离可言！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('sp.xuhuang', {
    title: '沉详性严',
    id: 'QUN162',
    designer: '未知',
    prefix: '星',
    cv: '杨祖淏',
    painter: '王强',
    script: '归零',
    image_url: 'generals/xuhuang/sp.xuhuang/image',
    death_url: 'generals/xuhuang/sp.xuhuang/death',
    death_audio: '哎！明主未遇，大功未成。',

    skills: {
        ['sp.xuhuang.zhiyan']: {
            name: '治严',
            desc: '出牌阶段各限一次，你可以选择一项：\n1.将手牌摸至体力上限，然后你此阶段内不能对其他角色使用牌；\n2.将X张手牌交给一名其他角色（X为你的手牌数减体力值）。',
            desc2: '出牌阶段，你可选择你于此阶段内未以此法选择过的一个选项：①若你的手牌数小于X，你将手牌补至X张（X为你的体力上限），且你此阶段内不能对其他角色使用牌；②若你的手牌数大于你的体力值，你将Y张牌交给一名其他角色（Y为手牌数与体力值之差），然后你获得1枚“严”。',
            audios: [
                {
                    url: 'generals/xuhuang/sp.xuhuang/zhiyan1',
                    lang: '治军严谨，方得精锐之师。',
                },
                {
                    url: 'generals/xuhuang/sp.xuhuang/zhiyan2',
                    lang: '精兵当严于律己，束身自修。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('liuzan', {
    title: '啸天亢声',
    id: 'WU062',
    designer: '未知',
    cv: '未知',
    painter: 'NOVART',
    script: '归零',
    death_audio: '今病困若此，固命也。',

    skills: {
        ['liuzan.fenyin']: {
            name: '奋音',
            desc: '当你于回合内使用牌时，若此牌与你本回合使用的上一张牌颜色不同，你可以摸一张牌。',
            desc2: '当牌于你的回合内被使用时，若使用者为你且此牌与你于此回合内使用的上一张牌颜色不同，你可摸一张牌。',
            audios: [
                {
                    url: 'generals/liuzan/fenyin1',
                    lang: '披发亢歌，至死不休！',
                },
                {
                    url: 'generals/liuzan/fenyin2',
                    lang: '力不竭，战不止！',
                },
            ],
        },
    },
});

sgs.GeneralSetting('lingcao', {
    title: '激流勇进',
    id: 'WU061',
    designer: '韩旭',
    cv: '刘以嘉',
    painter: '樱花闪乱',
    script: '归零',
    death_audio: '啊，此箭何来……',

    skills: {
        ['lingcao.dujin']: {
            name: '独进',
            desc: '摸牌阶段，你可以多摸X+1张牌（X为你装备区里牌数的一半且向下取整）。',
            desc2: '摸牌阶段，你可令额定摸牌数+X（X=你装备区里牌数的一半+1）。',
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

sgs.GeneralSetting('sunru', {
    title: '出水青莲',
    id: 'WU060',
    designer: '韩旭',
    cv: '凌寒君',
    painter: '撒呀酱',
    script: '归零',
    death_audio: '佑我江东，虽死无怨。',

    skills: {
        ['sunru.yingjian']: {
            name: '影箭',
            desc: '准备阶段，你可以视为使用一张无距离限制的【杀】。',
            desc2: '准备阶段开始时，你可使用无对应的实体牌的普【杀】。',
            audios: [
                {
                    url: 'generals/sunru/yingjian1',
                    lang: '翩翩逸云端，仿若桃花仙。',
                },
                {
                    url: 'generals/sunru/yingjian2',
                    lang: '没牌，又有何不可能的？',
                },
            ],
        },
        ['sunru.shixin']: {
            name: '释衅',
            desc: '锁定技，防止你受到的所有火焰伤害。',
            desc2: '锁定技，当你受到火焰伤害时❸，你防止此伤害。',
            audios: [
                {
                    url: 'generals/sunru/shixin1',
                    lang: '释怀之戾气，化君之不悦。',
                },
                {
                    url: 'generals/sunru/shixin2',
                    lang: '星星之火，安能伤我？',
                },
            ],
        },
    },
});

sgs.GeneralSetting('wz.pangdegong', {
    title: '德懿举世',
    id: 'QUN061',
    designer: 'Loun老萌',
    prefix: '竞',
    cv: '未知',
    painter: 'Town',
    script: '归零',
    death_audio: '吾知人而不自知，何等荒唐。',

    skills: {
        ['wz.pangdegong.yinshi']: {
            name: '隐世',
            desc: '锁定技，你跳过判定阶段。',
            desc2: '锁定技，判定阶段开始前，你跳过此阶段。',
            audios: [],
        },
        ['wz.pangdegong.pingcai']: {
            name: '评才',
            desc: '出牌阶段限一次，你可以展示一张手牌，若此牌花色为：\n方块，你对一名角色造成1点火焰伤害；\n梅花，你令至多三名角色横置；\n黑桃，你移动场上的一张装备牌；\n红桃，你令一名角色摸一张牌并回复1点体力。',
            desc2: '出牌阶段限一次，你可展示一张手牌▶若此牌为：方块，你对一名角色造成1点火焰伤害；梅花，你横置至多三名角色；黑桃，你将一名角色的装备区里的一张牌置入另一名角色的装备区；红桃，你令一名角色摸一张牌，令其回复1点体力。',
            audios: [
                {
                    url: 'generals/pangdegong/pingcai1',
                    lang: '吾有众好友，分为卧龙、凤雏、水镜、元直。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('lifeng', {
    title: '继父尽事',
    id: 'SHU060',
    designer: '官方',
    cv: '未知',
    painter: 'NOVART',
    script: '归零',
    death_audio: '吾，有负丞相重托。',

    skills: {
        ['lifeng.tunchu']: {
            name: '屯储',
            desc: '摸牌阶段，若你没有“粮”，你可以多摸两张牌，然后可以将任意张手牌置于你的武将牌上，称为“粮”；\n若你的武将牌上有“粮”，你不能使用【杀】。',
            desc2: '①摸牌阶段，若你没有“粮”，可令额定摸牌数+2▶摸牌阶段结束时，可将至少一张手牌置于武将牌上（称为“粮”）。②若你有“粮”，你不能使用【杀】。',
            audios: [
                {
                    url: 'generals/lifeng/tunchu1',
                    lang: '屯粮事大，暂不与尔等计较。',
                },
                {
                    url: 'generals/lifeng/tunchu2',
                    lang: '屯粮待战，莫动刀枪。',
                },
            ],
        },
        ['lifeng.shuliang']: {
            name: '输粮',
            desc: '一名角色的结束阶段，若其手牌数小于体力值，你可以移去一张“粮”，然后其摸两张牌。',
            desc2: '一名角色的结束阶段开始时，若其手牌数小于体力值，你可将一张“粮”置入弃牌堆▶其摸两张牌。',
            audios: [
                {
                    url: 'generals/lifeng/shuliang1',
                    lang: '将军驰劳，酒肉慰劳。',
                },
                {
                    url: 'generals/lifeng/shuliang2',
                    lang: '将军，牌来了。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('maojie', {
    title: '清公素履',
    id: 'WEI021B',
    designer: '未知',
    cv: '葫芦啊Flew',
    painter: '君恒文化',
    script: '归零',
    death_audio: '废立大事，公不可不慎……',

    skills: {
        ['maojie.bingqing']: {
            name: '秉清',
            desc: '当你于出牌阶段内使用牌时，若此牌与你此阶段之前使用过的牌花色均不相同，则记录此牌花色。\n根据记录的花色数，你可以于此牌结算结束后执行对应效果：\n两种，令一名角色摸两张牌；\n三种，弃置一名角色区域内的一张牌；\n四种，对一名其他角色造成1点伤害。',
            desc2: '当牌于出牌阶段内使用结算结束后❸，若使用者为你且你于阶段内使用过的与此花色相同的牌数于此牌被使用时为1且你于此阶段内使用过的牌的花色数于此牌被使用时为：2，你可令一名角色摸两张牌；3，你可弃置一名角色区域里的一张牌；4，你可对一名角色造成1点普通伤害。',
            audios: [
                {
                    url: 'generals/maojie/bingqing1',
                    lang: '常怀圣言，以是自励。',
                },
                {
                    url: 'generals/maojie/bingqing2',
                    lang: '身受贵宠，不忘初心。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('qiaozhou', {
    title: '观星知命',
    id: 'SHU083',
    designer: '未知',
    cv: '-安志-',
    painter: '鬼画府',
    script: '归零',
    death_audio: '老夫死不足惜，但求蜀地百姓无虞！',

    skills: {
        ['qiaozhou.zhiming']: {
            name: '知命',
            desc: '准备阶段与弃牌阶段结束时，你摸一张牌，然后可以将一张牌置于牌堆顶。',
            desc2: '准备阶段开始时，或弃牌阶段结束时，你摸一张牌▶你可将一张牌置于牌堆顶。',
            audios: [
                {
                    url: 'generals/qiaozhou/zhiming1',
                    lang: '天定人命，仅可一窥。',
                },
                {
                    url: 'generals/qiaozhou/zhiming2',
                    lang: '知命而行，尽诸人事。',
                },
            ],
        },
        ['qiaozhou.xingbu']: {
            name: '星卜',
            desc: '结束阶段，你可以亮出牌堆顶的三张牌，然后你可以根据其中红色牌数令一名其他角于其下个回合获得以下效果：\n3，出牌阶段使用【杀】的次数+1，摸牌阶段多摸两张牌；\n2，出牌阶段使用【杀】的次数-1并跳过弃牌阶段；\n不大于1，准备阶段弃置一张手牌。',
            desc2: '结束阶段开始时，你可亮出牌堆顶的三张牌▶你可选择一名其他角色。若这些牌中的红色牌数为：3，{其获得1枚“五星连珠”。其使用【杀】的次数上限于其下个回合内+1→其下个回合的摸牌阶段，其令额定摸牌数+2；其下个回合的弃牌阶段开始前，其跳过此阶段}；2，{其获得1枚“白虹贯日”→当牌于其下个回合的出牌阶段内使用结算结束后❸，若使用者为其且其于此阶段内使用结算结束的牌数为1，其可弃置一张牌▷其摸两张牌}；小于2，{其获得1枚“荧惑守心”。其使用【杀】的次数上限于其下个回合内-1}。',
            audios: [
                {
                    url: 'generals/qiaozhou/xingbu1',
                    lang: '天现祥瑞，此乃大吉之兆。',
                },
                {
                    url: 'generals/qiaozhou/xingbu2',
                    lang: '天象显异，北伐万不可期。',
                },
            ],
        },
    },
});

sgs.GeneralSetting('zhangyi', {
    title: '亢锐怀忠',
    id: 'SHU054',
    designer: 'Loun老萌',
    cv: '王教授就是王宇航',
    painter: '王强',
    script: '归零',
    death_audio: '唯愿百姓，不受此乱所害，哎……',

    skills: {
        ['zhangyi.zhiyi']: {
            name: '执义',
            desc: '锁定技，一名角色的结束阶段，若你本回合使用或打出过基本牌，你选择一项：\n1.视为使用任意一张你本回合使用或打出过的基本牌；\n2.摸一张牌。',
            desc2: '锁定技，一名角色的结束阶段开始时，若你于本回合内使用或打出过基本牌，你选择：1.使用无对应实体牌的一张牌名与你于此回合内使用或打出过的一张基本牌相同的牌；2.摸一张牌。\n◆若你因执行〖执义〗的效果而使用【杀】，你须声明是使用哪种【杀】且须声明与你于此回合内使用或打出过的一张【杀】相同的种类，且你因使用此【杀】而进行的合法性检测规则中，由此牌的“使用目标”产生的规则改为“你的攻击范围内的其他角色”。',
            audios: [
                {
                    url: 'generals/zhangyi/zhiyi1',
                    lang: '岂可擅退而误国家之功？',
                },
                {
                    url: 'generals/zhangyi/zhiyi2',
                    lang: '统摄不懈，只为破敌！',
                },
            ],
        },
    },
});


export {};

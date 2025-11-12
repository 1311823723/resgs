import { GameCard } from '../../../../core/card/card';
import { CardSuit } from '../../../../core/card/card.types';
import { CustomString } from '../../../../core/custom/custom.type';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { NeedPlayCardData } from '../../../../core/event/types/event.play';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { NeedUseCardData } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const caocao = sgs.General({
    name: '3v3.caocao',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
    lord: true,
});

export const shuzhi = sgs.Skill({
    name: '3v3.caocao.shuzhi',
});

shuzhi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.GameStartReady,
        can_trigger(room, player, data) {
            return this.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const options = [
                        '3v3.caocao.jianxiong',
                        '3v3.caocao.qingzheng',
                    ];
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: `述志，请选择一个技能获得`,
                            thinkPrompt: `述志`,
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const { from } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = room.getResult(req, 'option').result.at(0) as string;
            return result;
        },
        async cost(room, data, context) {
            const { from } = context;
            const choose = context.choose;
            if (choose) {
                return await room.addSkill(choose, from, {
                    showui: 'default',
                    source: this.name,
                });
            }
        },
    })
);

export const jianxiong = sgs.copySkillWith('ex.caocao.jianxiong', {
    name: '3v3.caocao.jianxiong',
});

export const qingzheng = sgs.copySkillWith('caomao.qingzheng', {
    name: '3v3.caocao.qingzheng',
});

export const hujia = sgs.Skill({
    name: '3v3.caocao.hujia',
});

hujia.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.ZhuShuai],
        trigger: EventTriggers.NeedUseCard1,
        forced: 'cost',
        auto_log: 1,
        can_trigger(room, player, data: NeedUseCardData) {
            if (
                this.isOwner(player) &&
                data.from === player &&
                data.has('shan')
            ) {
                return player.getSelfCampPlayers().length > 1;
            }
        },
        async effect(room, data: NeedUseCardData, context) {
            const { from } = context;
            const players = from.getSelfCampPlayers().filter((v) => v !== from);
            if (players.length) {
                for (const player of players) {
                    const play = await room.needPlayCard({
                        from: player,
                        cards: ['shan'],
                        source: data,
                        reason: this.name,
                        notMoveHandle: true,
                        reqOptions: {
                            canCancle: true,
                            prompt: `@hujia`,
                            thinkPrompt: `@@hujia`,
                        },
                    });
                    if (play) {
                        const shan = room.createVirtualCardByData(
                            play.card.vdata
                        );
                        shan.custom.method = 1;
                        const use = await room.preUseCard(
                            Object.assign(
                                {
                                    from,
                                    card: shan,
                                },
                                data.copy()
                            )
                        );
                        if (use !== false) {
                            data.used = use as any;
                            break;
                        }
                    }
                }
            }
        },
    })
);

hujia.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.ZhuShuai],
        trigger: EventTriggers.NeedPlayCard1,
        forced: 'cost',
        auto_log: 1,
        can_trigger(room, player, data: NeedPlayCardData) {
            if (
                this.isOwner(player) &&
                data.from === player &&
                data.has('shan')
            ) {
                return player.getSelfCampPlayers().length > 1;
            }
        },
        async effect(room, data: NeedPlayCardData, context) {
            const { from } = context;
            const players = from.getSelfCampPlayers().filter((v) => v !== from);
            if (players.length) {
                for (const player of players) {
                    const play = await room.needPlayCard({
                        from: player,
                        cards: ['shan'],
                        source: data,
                        reason: this.name,
                        notMoveHandle: true,
                        reqOptions: {
                            canCancle: true,
                            prompt: `@hujia`,
                            thinkPrompt: `@@hujia`,
                        },
                    });
                    if (play) {
                        const shan = room.createVirtualCardByData(
                            play.card.vdata
                        );
                        data.played = (await room.prePlayCard(
                            Object.assign(
                                {
                                    from,
                                    card: shan,
                                },
                                data.copy()
                            )
                        )) as any;
                        break;
                    }
                }
            }
        },
    })
);

caocao.addSkill(shuzhi);
caocao.addSkill(jianxiong, true);
caocao.addSkill(qingzheng, true);
caocao.addSkill(hujia);

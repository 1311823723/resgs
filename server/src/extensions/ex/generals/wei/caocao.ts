import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { NeedPlayCardData } from '../../../../core/event/types/event.play';
import { NeedUseCardData } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const caocao = sgs.General({
    name: 'ex.caocao',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
    lord: true,
});

export const jianxiong = sgs.Skill({
    name: 'ex.caocao.jianxiong',
});

jianxiong.addEffect(
    sgs.TriggerEffect({
        trigger: EventTriggers.InflictDamaged,
        forced: 'cost',
        auto_log: 1,
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.DamageEvent) &&
                player === data.to
            );
        },
        async effect(room, data: DamageEvent, context) {
            const { from } = context;
            await room.obtainCards({
                player: from,
                cards: data.channel?.subcards,
                source: data,
                reason: this.name,
            });
            await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const hujia = sgs.Skill({
    name: '~ex.caocao.hujia',
});

hujia.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lord],
        trigger: EventTriggers.NeedUseCard1,
        forced: 'cost',
        auto_log: 1,
        can_trigger(room, player, data: NeedUseCardData) {
            if (
                this.isOwner(player) &&
                data.from === player &&
                data.has('shan')
            ) {
                return (
                    room.playerAlives.filter(
                        (v) => v !== player && v.kingdom === 'wei'
                    ).length > 0
                );
            }
        },
        async effect(room, data: NeedUseCardData, context) {
            const { from } = context;
            const players = room.playerAlives.filter(
                (v) => v !== from && v.kingdom === 'wei'
            );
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
        tag: [SkillTag.Lord],
        trigger: EventTriggers.NeedPlayCard1,
        forced: 'cost',
        auto_log: 1,
        can_trigger(room, player, data: NeedPlayCardData) {
            if (
                this.isOwner(player) &&
                data.from === player &&
                data.has('shan')
            ) {
                return (
                    room.playerAlives.filter(
                        (v) => v !== player && v.kingdom === 'wei'
                    ).length > 0
                );
            }
        },
        async effect(room, data: NeedPlayCardData, context) {
            const { from } = context;
            const players = room.playerAlives.filter(
                (v) => v !== from && v.kingdom === 'wei'
            );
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

caocao.addSkill(jianxiong);
caocao.addSkill(hujia);

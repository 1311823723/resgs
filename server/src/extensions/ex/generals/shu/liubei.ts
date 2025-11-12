import { VirtualCardData, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { NeedPlayCardData } from '../../../../core/event/types/event.play';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import {
    NeedUseCardData,
    PreUseCardData,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const liubei = sgs.General({
    name: 'ex.liubei',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
    lord: true,
});

export const rende = sgs.Skill({
    name: 'ex.liubei.rende',
});

rende.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.PlayPhaseProceeding,
        getSelectors(room, context) {
            const skill = this;
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: [1, -1],
                                selectable: from.getHandCards(),
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        item !== from &&
                                        !item.hasMark(skill.name)
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `仁德，你可以将任意张牌交给一名其他角色`,
                        },
                    };
                },
                viewuse: () => {
                    const from = context.from;
                    let vcards: VirtualCardData[] = [];
                    room.cardNamesToType.get(CardType.Basic).forEach((v) => {
                        vcards.push(...room.createVData({ name: v }));
                    });
                    vcards.forEach((v) => {
                        v.custom.method = 1;
                        v.custom.canuse = from.canUseCard(
                            v,
                            undefined,
                            this.name,
                            { excluesToCard: true }
                        );
                    });
                    return {
                        selectors: {
                            card: room.createChooseVCard({
                                step: 1,
                                count: 1,
                                selectable: vcards,
                                filter(item, selected) {
                                    return item.custom.canuse;
                                },
                                onChange(type, item) {
                                    if (type === 'add') {
                                        this._use_or_play_vcard =
                                            room.createVirtualCardByData(
                                                item,
                                                false
                                            );
                                    }
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `仁德，你可以视为使用一张基本牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        context(room, player, data) {
            return {
                maxTimes: -1,
            };
        },
        async cost(room, data, context) {
            const {
                from,
                cards,
                targets: [target],
            } = context;
            return await room.giveCards({
                from,
                to: target,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const give = context.cost as MoveCardEvent;
            target.setMark(this.name, true);
            const count = this.getData<number>(this.name) ?? 0;
            const newcount = count + give.getMoveCount();
            this.setData(this.name, newcount);
            if (newcount >= 2 && count < 2) {
                const use = await room.preUseCard({
                    from,
                    can_use_cards: room.cardNames
                        .filter(
                            (v) => sgs.utils.getCardType(v) === CardType.Basic
                        )
                        .map((v) => {
                            return {
                                name: v,
                            };
                        }),
                    cardSelector: {
                        selectorId: this.getSelectorName('viewuse'),
                        context,
                    },
                    source: data,
                    reason: this.name,
                });
                if (use && use.card.name === 'sha') {
                    from.increaseMark('__sha_times', 1);
                }
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                priority: 'after',
                async on_exec(room, data: TurnEvent) {
                    if (this.isOwner(data.player)) {
                        this.removeData(this.name);
                        room.players.forEach((v) => v.removeMark(this.name));
                    }
                },
            },
        ],
    })
);

export const jijiang = sgs.Skill({ name: '~ex.liubei.jijiang' });

jijiang.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lord],
        trigger: EventTriggers.NeedUseCard2,
        auto_log: 1,
        auto_directline: 1,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const sha = room.createVirtualCardByNone(
                        'sha',
                        undefined,
                        false
                    );
                    sha.custom.method = 1;
                    return {
                        selectors: {
                            card: room.createChooseVCard({
                                step: 1,
                                count: 1,
                                selectable: [sha.vdata],
                                onChange(type, item) {
                                    if (type === 'add') {
                                        this._use_or_play_vcard =
                                            room.createVirtualCardByData(
                                                item,
                                                false
                                            );
                                    }
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '激将：请选择此【杀】的目标（由其他蜀势力角色代替你出杀）',
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            if (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedUseCardData) &&
                data.from === player &&
                data.has('sha')
            ) {
                return (
                    room.playerAlives.filter(
                        (v) => v !== player && v.kingdom === 'shu'
                    ).length > 0
                );
            }
        },
        async effect(room, data: PreUseCardData, context) {
            const { from } = context;
            room.deleteVirtualCard(data.card);
            data.used.card = undefined;
            const players = room.playerAlives.filter(
                (v) => v !== from && v.kingdom === 'shu'
            );
            if (players.length) {
                for (const player of players) {
                    const play = await room.needPlayCard({
                        from: player,
                        cards: ['sha'],
                        source: data,
                        reason: this.name,
                        notMoveHandle: true,
                        reqOptions: {
                            canCancle: true,
                            prompt: `@jijiang`,
                            thinkPrompt: `@@jijiang`,
                        },
                    });
                    if (play) {
                        data.used.card = room.createVirtualCardByData(
                            play.card.vdata
                        );
                        break;
                    }
                }
            }
            if (!data.used.card) {
                data.cancel = true;
            }
        },
    })
);

jijiang.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lord],
        trigger: EventTriggers.NeedPlayCard1,
        forced: 'cost',
        auto_log: 1,
        can_trigger(room, player, data: NeedPlayCardData) {
            if (
                this.isOwner(player) &&
                data.from === player &&
                data.has('sha')
            ) {
                return (
                    room.playerAlives.filter(
                        (v) => v !== player && v.kingdom === 'shu'
                    ).length > 0
                );
            }
        },
        async effect(room, data: NeedPlayCardData, context) {
            const { from } = context;
            const players = room.playerAlives.filter(
                (v) => v !== from && v.kingdom === 'shu'
            );
            if (players.length) {
                for (const player of players) {
                    const play = await room.needPlayCard({
                        from: player,
                        cards: ['sha'],
                        source: data,
                        reason: this.name,
                        notMoveHandle: true,
                        reqOptions: {
                            canCancle: true,
                            prompt: `@jijiang`,
                            thinkPrompt: `@@jijiang`,
                        },
                    });
                    if (play) {
                        const sha = room.createVirtualCardByData(
                            play.card.vdata
                        );
                        data.played = (await room.prePlayCard(
                            Object.assign(
                                {
                                    from,
                                    card: sha,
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

liubei.addSkill(rende);
liubei.addSkill(jijiang);

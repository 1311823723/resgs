import { CardSubType, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const handang = sgs.General({
    name: 'handang',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const gongqi = sgs.Skill({
    name: 'handang.gongqi',
});

gongqi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `弓骑：你可以弃置一张牌，令自己本回合攻击范围无限`,
                            thinkPrompt: `弓骑`,
                        },
                    };
                },
                choose1: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '弓骑：你可以选择一名角色弃置其区域里的一张牌',
                            thinkPrompt: '弓骑',
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '弓骑',
                                    timebar: room.responseTime,
                                    prompt: '弓骑，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '弓骑',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const cost = context.cost as MoveCardEvent;
            const card = cost.getCard((v) => true);
            await room.addEffect('gongqi.delay', from);
            if (card && card.type === CardType.Equip) {
                const req_target = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose1'),
                        context,
                    },
                });
                const target = room.getResultPlayers(req_target).at(0);
                if (target) {
                    context.targets = [target];
                    room.directLine(from, context.targets);
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose'),
                            context,
                        },
                    });
                    const cards = room.getResultCards(req);
                    await room.dropCards({
                        player: target,
                        cards,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

export const gongqi_delay = sgs.StateEffect({
    name: 'gongqi.delay',
    mark: ['mark.gongqi'],
    [StateEffectType.Range_Fixed](from) {
        if (this.isOwner(from)) {
            return Infinity;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
    ],
});

export const jiefan = sgs.Skill({
    name: 'handang.jiefan',
});

jiefan.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '解烦：你可以选择一名角色，令所有攻击范围内包含该角色的角色进行选择弃置武器牌或令他摸一张牌',
                            thinkPrompt: '解烦',
                        },
                    };
                },
                choose: () => {
                    const from = room.getPlayer(context.current);
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return item.subtype === CardSubType.Weapon;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `解烦：你需要弃置一张武器牌，或点击取消令${target.gameName}摸一张牌`,
                            thinkPrompt: '解烦',
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;

            const players = room.playerAlives.filter((v) => v.rangeOf(target));
            room.sortResponse(players);

            for (const player of players) {
                context.current = player.playerId;
                const req = await room.doRequest({
                    player,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const card = room.getResultCards(req).at(0);
                if (card) {
                    await room.dropCards({
                        player,
                        cards: [card],
                        source: data,
                        reason: this.name,
                    });
                } else {
                    await room.drawCards({
                        player: target,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

handang.addSkill(gongqi);
handang.addSkill(jiefan);

sgs.loadTranslation({
    ['mark.gongqi']: '弓骑',
});

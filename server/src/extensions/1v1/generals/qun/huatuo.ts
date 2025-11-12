import { CardColor, CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { NeedUseCardData } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { PriorityType } from '../../../../core/skill/skill.types';

export const huatuo = sgs.General({
    name: '1v1.huatuo',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

export const jijiu = sgs.Skill({
    name: '1v1.huatuo.jijiu',
});

jijiu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const use_tao = context.canuses.find(
                        (v) => v.name === 'tao'
                    );
                    const tao = room.createVirtualCardByNone(
                        'tao',
                        undefined,
                        false
                    );
                    tao.custom.method = use_tao.method ?? 1;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return item.color === CardColor.Red;
                                },
                                onChange(type, item) {
                                    if (type === 'add') tao.addSubCard(item);
                                    if (type === 'remove') tao.delSubCard(item);
                                    tao.set();
                                    this._use_or_play_vcard = tao;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '急救：你可以将一张红色牌当【桃】使用',
                        },
                    };
                },
            };
        },
        context(room, player, data: NeedUseCardData) {
            return {
                canuses: data.cards,
            };
        },
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                !player.inturn &&
                data.is(sgs.DataType.NeedUseCardData) &&
                data.from === player &&
                data.has('tao', 0)
            );
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

export const puji = sgs.Skill({
    name: '1v1.huatuo.puji',
});

puji.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                room.playerAlives.every((v) =>
                    v.hasCanDropCards('he', player, 1, this.name)
                )
            );
        },
        context(room, player, data) {
            return {
                targets: room.playerAlives.filter((v) =>
                    v.hasCanDropCards('he', player, 1, this.name)
                ),
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `普济：你可以弃置你与对手的各一张牌，被弃置黑桃牌的角色摸一张牌`,
                    });
                },
                choose: () => {
                    const from = context.from;
                    const target = room.getPlayer(context.target);
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: target.getSelfCards(),
                                selecte_type: 'rows',
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '普济',
                                    timebar: room.responseTime,
                                    prompt: '普济：请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            thinkPrompt: '普济',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            return true;
        },
        async effect(room, data, context) {
            const { from, targets } = context;
            const draws: GamePlayer[] = [];
            while (targets.length > 0) {
                const to = targets.shift();
                context.target = to.playerId;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                const drop = await room.dropCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
                if (drop && cards.find((v) => v.suit === CardSuit.Spade)) {
                    draws.push(to);
                }
            }
            while (draws.length > 0) {
                await room.drawCards({
                    player: draws.shift(),
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

huatuo.addSkill(jijiu);
huatuo.addSkill(puji);

import { CardSuit, CardPut } from '../../../../core/card/card.types';
import { CustomString } from '../../../../core/custom/custom.type';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const zhouyu = sgs.General({
    name: '1v1.zhouyu',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const yingzi = sgs.Skill({
    name: '1v1.zhouyu.yingzi',
});

yingzi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.DrawPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data: PhaseEvent, context) {
            data.ratedDrawnum++;
            return true;
        },
    })
);

export const fanjian = sgs.Skill({
    name: '1v1.zhouyu.fanjian',
});

fanjian.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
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
                            player: room.createChoosePlayer({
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
                            prompt: '反间：请选择一名其他角色',
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose: () => {
                    const target = context.targets.at(0);
                    const from = context.from;
                    const hands = from.getHandCards();
                    const options = [
                        CardSuit.Spade,
                        CardSuit.Heart,
                        CardSuit.Club,
                        CardSuit.Diamond,
                    ].map((v) => {
                        return `suit${v}`;
                    });
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                            card: room.createChooseCard({
                                step: 2,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: hands,
                                data_rows: from.getCardsToArea('h'),
                                windowOptions: {
                                    title: '反间',
                                    timebar: room.responseTime,
                                    prompt: '反间：请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '反间：请猜测一个花色',
                            thinkPrompt: this.name,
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
            const req = await room.doRequest({
                player: target,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = room.getResult(req, 'option').result as string[];
            const card = room.getResultCards(req).at(0);
            if (result.length && card) {
                await room.obtainCards({
                    player: target,
                    cards: [card],
                    movetype: CardPut.Up,
                    source: data,
                    reason: this.name,
                });
                if (`suit${card.suit}` !== result.at(0)) {
                    await room.damage({
                        from,
                        to: target,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

zhouyu.addSkill(yingzi);
zhouyu.addSkill(fanjian);

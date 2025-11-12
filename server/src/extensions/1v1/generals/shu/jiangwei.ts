import { GameCard } from '../../../../core/card/card';
import { CardColor, CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import {
    WindowItemDatas,
    MoveCardReason,
} from '../../../../core/room/room.types';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const jiangwei = sgs.General({
    name: '1v1.jiangwei',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const tiaoxin = sgs.Skill({
    name: '1v1.jiangwei.tiaoxin',
});

tiaoxin.addEffect(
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
                                    return item.rangeOf(from);
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `挑衅：你可以选择一名攻击范围内含有你的角色，令其选择是否对你使用【杀】`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                target_limit: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                filter(item, selected) {
                                    return selected.length === 0
                                        ? item === from
                                        : true;
                                },
                            }),
                        },
                    };
                },
                choose_card: () => {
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
                                    title: '挑衅',
                                    timebar: room.responseTime,
                                    prompt: '挑衅：请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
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
            const use = await room.needUseCard({
                from: target,
                cards: [{ name: 'sha' }],
                targetSelector: {
                    selectorId: this.getSelectorName('target_limit'),
                    context,
                },
                reqOptions: {
                    canCancle: true,
                    prompt: `@tiaoxin`,
                    thinkPrompt: this.name,
                },
                source: data,
                reason: this.name,
            });
            if (!use) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_card'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                await room.dropCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

jiangwei.addSkill(tiaoxin);

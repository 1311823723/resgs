import { GameCard } from '../../../../core/card/card';
import { CustomString } from '../../../../core/custom/custom.type';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { PlayCardEvent } from '../../../../core/event/types/event.play';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType } from '../../../../core/skill/skill.types';

export const simayi = sgs.General({
    name: 'wz.simayi',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Male,
});

export const fankui = sgs.Skill({
    name: 'wz.simayi.fankui',
});

fankui.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.InflictDamaged,
        auto_directline: 1,
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.DamageEvent) &&
                player === data.to
            );
        },
        context(room, player, data: DamageEvent) {
            return {
                maxTimes: data.number,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item.hasCardsInArea(true);
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '反馈：你可以选择一名角色观看其手牌并获得其区域里的一张牌',
                            thinkPrompt: '反馈',
                        },
                    };
                },
                choose_option: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    const options = ['handArea', 'equipArea', 'judgeArea'];
                    if (target.getHandCards().length === 0) {
                        options[0] = '!' + options[0];
                    }
                    if (target.getEquipCards().length === 0) {
                        options[1] = '!' + options[1];
                    }
                    if (target.getJudgeCards().length === 0) {
                        options[2] = '!' + options[2];
                    }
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
                            prompt: `反馈：你要获得${target.gameName}哪个区域的牌`,
                            thinkPrompt: `反馈`,
                        },
                    };
                },
                choose: () => {
                    const target = context.targets.at(0);
                    const pos = context.pos ?? 'h';
                    let selectable: GameCard[],
                        data_rows: {
                            title: CustomString;
                            cards: GameCard[];
                        }[];
                    if (pos === 'h') {
                        selectable = target.getHandCards();
                        data_rows = target.getCardsToArea('h');
                    }
                    if (pos === 'e') {
                        selectable = target.getEquipCards();
                        data_rows = target.getCardsToArea('e');
                    }
                    if (pos === 'j') {
                        selectable = target.getJudgeCards();
                        data_rows = target.getCardsToArea('j');
                    }
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable,
                                data_rows,
                                windowOptions: {
                                    title: '反馈',
                                    timebar: room.responseTime,
                                    prompt: `反馈：请选择一张牌`,
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            thinkPrompt: '反馈',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const area = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose_option'),
                    context,
                },
            });
            const result = room.getResult(area, 'option').result as string[];
            if (result.includes('handArea')) {
                sgs.DataType.WatchHandData.temp(from, target.getHandCards());
                context.pos = 'h';
            }
            if (result.includes('equipArea')) {
                context.pos = 'e';
            }
            if (result.includes('judgeArea')) {
                context.pos = 'j';
            }
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            sgs.DataType.WatchHandData.temp_end(from, target.getHandCards());
            const cards = room.getResultCards(req);
            return await room.obtainCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const guicai = sgs.Skill({
    name: 'wz.simayi.guicai',
});

guicai.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.JudgeResult1,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const skill = this;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return from.canPlayCard(
                                        room.createVirtualCardByOne(
                                            item,
                                            false
                                        ),
                                        skill.name
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `鬼才：你可以打出一张牌代替判定牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.JudgeEvent) &&
                player.hasCardsInArea()
            );
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            const play = room.createVirtualCardByOne(cards.at(0));
            return await room.playcard({
                from,
                card: play,
                source: data,
                reason: this.name,
                notMoveHandle: true,
                skill: this,
            });
        },
        async effect(room, data: JudgeEvent, context) {
            const play = context.cost as PlayCardEvent;
            if (play.card.subcards.length === 0) return;
            await data.setCard(play.card.subcards[0]);
        },
    })
);

simayi.addSkill(fankui);
simayi.addSkill(guicai);

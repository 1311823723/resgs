import { CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DieEvent } from '../../../../core/event/types/event.die';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag } from '../../../../core/skill/skill.types';

export const wenyang = sgs.General({
    name: 'wz.wenyang',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const quedi = sgs.Skill({
    name: 'wz.wenyang.quedi',
});

quedi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                (player.getMark<number>('wz.quedi.times') ?? 0) > 0 &&
                data.from === player &&
                data.card &&
                (data.card.name === 'sha' || data.card.name === 'juedou') &&
                data.targetCount === 1
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.current.target],
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    const options = ['quedi.obtain', 'quedi.drop', 'beishui'];
                    if (!target.hasHandCards()) {
                        options[0] = '!' + options[0];
                    }
                    if (
                        from
                            .getHandCards()
                            .filter((v) =>
                                from.canDropCard(v, 'wz.wenyang.quedi')
                            ).length === 0
                    ) {
                        options[1] = '!' + options[1];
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
                            canCancle: true,
                            showMainButtons: false,
                            prompt: `却敌：你可以选择一项`,
                            thinkPrompt: `却敌`,
                        },
                    };
                },
                choose_obtain: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getHandCards(),
                                data_rows: target.getCardsToArea('h'),
                                windowOptions: {
                                    title: '却敌',
                                    timebar: room.responseTime,
                                    prompt: '却敌，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '却敌',
                        },
                    };
                },
                choose_drop: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getHandCards(),
                                filter(item, selected) {
                                    return item.type === CardType.Basic;
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `却敌：请弃置一张基本牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async effect(room, data: UseCardEvent, context) {
            const { from } = context;
            const result = context.req_result.results.option.result as string[];
            from.reduceMark('wz.quedi.times');
            if (result.includes('beishui') || result.includes('quedi.obtain')) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_obtain'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                await room.obtainCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
            if (
                (result.includes('beishui') || result.includes('quedi.drop')) &&
                from
                    .getHandCards()
                    .filter((v) => from.canDropCard(v, this.name)).length > 0
            ) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_drop'),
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
                data.baseDamage++;
            }
            if (result.includes('beishui')) {
                await room.changeMaxHp({
                    player: from,
                    number: -1,
                    source: data,
                    reason: this.name,
                });
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.onObtain,
                async on_exec(room, data) {
                    this.player?.setMark('wz.quedi.times', 1);
                },
            },
            {
                trigger: EventTriggers.TurnEnded,
                async on_exec(room, data) {
                    this.player?.setMark('wz.quedi.times', 1);
                },
            },
        ],
    })
);

export const choujue = sgs.Skill({
    name: 'wz.wenyang.choujue',
});

choujue.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.Deathed,
        can_trigger(room, player, data: DieEvent) {
            return (
                this.isOwner(player) &&
                data.player !== player &&
                data.killer === player
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.changeMaxHp({
                player: from,
                number: 1,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.drawCards({
                player: from,
                count: 2,
                source: data,
                reason: this.name,
            });
            if (from.hasMark('wz.quedi.times')) {
                from.increaseMark('wz.quedi.times');
            }
        },
    })
);

wenyang.addSkill(quedi);
wenyang.addSkill(choujue);

sgs.loadTranslation({
    ['quedi.obtain']: '获得其手牌',
    ['quedi.drop']: '弃基本牌令伤害+1',
});

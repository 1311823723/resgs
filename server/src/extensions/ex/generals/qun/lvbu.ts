import { CardPut, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag } from '../../../../core/skill/skill.types';

export const lvbu = sgs.General({
    name: 'ex.lvbu',
    kingdom: 'qun',
    hp: 5,
    gender: Gender.Male,
});

export const wushuang = sgs.Skill({
    name: 'ex.lvbu.wushuang',
});

wushuang.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                player === data.from &&
                data.card &&
                (data.card.name === 'sha' || data.card.name === 'juedou')
            );
        },
        async cost(room, data: UseCardEvent, context) {
            data.current.wushuang.push(context.from);
            return true;
        },
    })
);

wushuang.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.BecomeTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                player === data.current.target &&
                data.card &&
                data.card.name === 'juedou'
            );
        },
        async cost(room, data: UseCardEvent, context) {
            data.current.wushuang.push(context.from);
            return true;
        },
    })
);

export const liyu = sgs.Skill({
    name: 'ex.lvbu.liyu',
});

liyu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.CauseDamaged,
        can_trigger(room, player, data: DamageEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.channel &&
                data.channel.name === 'sha' &&
                data.from !== data.to &&
                data.to.hasCardsInArea(true)
            );
        },
        context(room, player, data: DamageEvent) {
            return {
                targets: [data.to],
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const count = context.count;
                    const target = context.targets.at(0);

                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count,
                                selecte_type: 'rows',
                                selectable: target.getAreaCards(),
                                data_rows: target.getCardsToArea('hej'),
                                windowOptions: {
                                    title: '利驭',
                                    timebar: room.responseTime,
                                    prompt: '利驭：请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: '',
                            thinkPrompt: '利驭',
                        },
                    };
                },
                choose_juedou: () => {
                    const skill = this;
                    const from = context.from;
                    const target = context.targets.at(0);
                    const juedou = room.createVirtualCardByNone(
                        'juedou',
                        undefined,
                        false
                    );
                    juedou.custom.method = 1;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        item !== from &&
                                        item !== target &&
                                        from.canUseCard(
                                            juedou,
                                            [item],
                                            skill.name
                                        )
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: `利驭：请选择一名角色令${from.gameName}视为对其使用【决斗】`,
                            thinkPrompt: '利驭',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            return await room.obtainCards({
                player: from,
                cards,
                movetype: CardPut.Up,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const move = context.cost as MoveCardEvent;
            const card = move.getCards((v) => true).at(0);
            if (card) {
                if (card.type === CardType.Equip) {
                    if (
                        room.playerAlives.filter(
                            (v) =>
                                v !== target &&
                                from.canUseCard(
                                    { name: 'juedou' },
                                    [v],
                                    this.name
                                )
                        ).length > 0
                    ) {
                        const req = await room.doRequest({
                            player: target,
                            get_selectors: {
                                selectorId:
                                    this.getSelectorName('choose_juedou'),
                                context,
                            },
                        });
                        const to = room.getResultPlayers(req).at(0);
                        if (to) {
                            const juedou =
                                room.createVirtualCardByNone('juedou');
                            juedou.custom.method = 1;
                            await room.usecard({
                                from,
                                targets: [to],
                                card: juedou,
                                source: data,
                                reason: this.name,
                            });
                        }
                    }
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

lvbu.addSkill(wushuang);
lvbu.addSkill(liyu);

import { CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType } from '../../../../core/skill/skill.types';

export const sunshangxiang = sgs.General({
    name: '1v1.sunshangxiang',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Female,
});

export const yinli = sgs.Skill({
    name: '1v1.sunshangxiang.yinli',
});

yinli.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                !player.inturn &&
                data.has_filter(
                    (v, c) =>
                        v.fromArea?.player !== player &&
                        v.toArea === room.discardArea &&
                        c.type === CardType.Equip &&
                        c.area === room.discardArea
                )
            );
        },
        async cost(room, data: MoveCardEvent, context) {
            const { from } = context;
            const cards = data.getCards(
                (v, c) =>
                    v.fromArea?.player !== from &&
                    v.toArea === room.discardArea &&
                    c.type === CardType.Equip &&
                    c.area === room.discardArea
            );
            return await room.obtainCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const xiaoji = sgs.Skill({
    name: '1v1.sunshangxiang.xiaoji',
});

xiaoji.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return this.isOwner(player) && data.has_lose(player, 'e');
        },
        context(room, player, data: MoveCardEvent) {
            return {
                maxTimes: data.getCards(
                    (d, v) =>
                        d.fromArea === this.player.equipArea &&
                        v.type === CardType.Equip
                ).length,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const options = ['xiaoji.draw', 'xiaoji.recover'];
                    const draw = room.createEventData(
                        sgs.DataType.DrawCardsData,
                        {
                            player: from,
                            count: 2,
                            reason: this.name,
                            source: undefined,
                        }
                    );
                    if (!draw.check()) options[0] = '!' + options[0];
                    const recover = room.createEventData(
                        sgs.DataType.RecoverHpEvent,
                        {
                            player: from,
                            number: 1,
                            reason: this.name,
                            source: undefined,
                        }
                    );
                    if (!recover.check()) options[1] = '!' + options[1];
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
                            prompt: `枭姬，你可以选择一项`,
                            thinkPrompt: `枭姬`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const result = context.req_result.results.option.result as string[];
            if (result.includes('xiaoji.draw')) {
                return await room.drawCards({
                    player: from,
                    count: 2,
                    source: data,
                    reason: this.name,
                });
            }
            if (result.includes('xiaoji.recover')) {
                return await room.recoverhp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

sunshangxiang.addSkill(yinli);
sunshangxiang.addSkill(xiaoji);

sgs.loadTranslation({
    ['xiaoji.draw']: '摸两张牌',
    ['xiaoji.recover']: '回复1点体力',
});

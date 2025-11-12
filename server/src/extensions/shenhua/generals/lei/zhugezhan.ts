import { AreaType } from '../../../../core/area/area.type';
import { GameCard } from '../../../../core/card/card';
import { CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import {
    MoveCardReason,
    WindowItemDatas,
} from '../../../../core/room/room.types';
import { SkillTag } from '../../../../core/skill/skill.types';

export const zhugezhan = sgs.General({
    name: 'zhugezhan',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const zuilun = sgs.Skill({
    name: 'zhugezhan.zuilun',
});

zuilun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                choose: () => {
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
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `罪论：请选择一名其他角色，你与其各失去1点体力`,
                            thinkPrompt: '罪论',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const count = 3;
            const cards = await room.getNCards(count);
            await room.puto({
                player: from,
                cards,
                toArea: room.processingArea,
                animation: false,
                puttype: CardPut.Down,
                cardVisibles: [from],
                source: data,
                reason: this.name,
            });
            return cards;
        },
        async effect(room, data, context) {
            const { from } = context;
            const cards = context.cost as GameCard[];
            const datas: WindowItemDatas = { type: 'items', datas: [] };
            datas.datas.push({ title: 'cards_top', items: [] });
            datas.datas.push({ title: 'xunde.gain', items: [] });
            cards.forEach((v) => {
                datas.datas[0].items.push({
                    title: 'cards_top',
                    card: v.id,
                });
            });
            let x = 0;
            //造成过伤害
            if (
                room.hasHistorys(
                    sgs.DataType.DamageEvent,
                    (v) => v.from === from,
                    room.currentTurn
                )
            ) {
                x++;
            }
            //未弃置过牌
            if (
                !room.hasHistorys(
                    sgs.DataType.MoveCardEvent,
                    (v) =>
                        v.has_filter(
                            (d, c) =>
                                d.player === from &&
                                d.reason === MoveCardReason.DisCard &&
                                (d.fromArea.type === AreaType.Hand ||
                                    d.fromArea.type === AreaType.Equip) &&
                                d.fromArea.player === from
                        ),
                    room.currentTurn
                )
            ) {
                x++;
            }
            //手牌数全场最少
            if (
                from.getHandCards().length ===
                Math.min(
                    ...room.playerAlives.map((v) => v.getHandCards().length)
                )
            ) {
                x++;
            }
            for (let i = 0; i < x; i++) {
                datas.datas[1].items.push({
                    title: 'xunde.gain',
                    card: undefined,
                });
            }
            const req = await room.sortCards(
                from,
                cards,
                [
                    {
                        title: 'cards_top',
                        max: cards.length,
                    },
                    {
                        title: 'xunde.gain',
                        max: x,
                        condition: x,
                    },
                ],
                {
                    canCancle: false,
                    showMainButtons: false,
                    prompt: this.name,
                    thinkPrompt: this.name,
                }
            );
            const result = req.result.sort_result;
            const result_gain = result[1].items;
            await room.obtainCards({
                player: from,
                cards: result_gain,
                source: data,
                reason: this.name,
            });
            await room.moveCards({
                move_datas: [
                    {
                        cards: result[0].items,
                        toArea: room.drawArea,
                        reason: MoveCardReason.PutTo,
                        animation: false,
                        puttype: CardPut.Down,
                    },
                ],
                source: data,
                reason: this.name,
            });
            room.drawArea.remove(result[0].items);
            room.drawArea.add(result[0].items.reverse(), 'top');
            if (x === 0) {
                const lose_req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const target = room.getResultPlayers(lose_req).at(0);
                await room.losehp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
                if (target) {
                    room.directLine(from, [target]);
                    await room.losehp({
                        player: target,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

export const fuyin = sgs.Skill({
    name: 'zhugezhan.fuyin',
});

fuyin.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.BecomeTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.current?.target === player &&
                data.card &&
                (data.card.name === 'sha' || data.card.name === 'juedou') &&
                data.from &&
                data.from.getHandCards().length >=
                    player.getHandCards().length &&
                !room.hasHistorys(
                    sgs.DataType.UseCardEvent,
                    (v) =>
                        v !== data &&
                        v.card &&
                        (v.card.name === 'sha' || v.card.name === 'juedou') &&
                        v.targets.includes(player),
                    room.currentTurn
                )
            );
        },
        async cost(room, data: UseCardEvent, context) {
            await data.invalidCurrent();
            return true;
        },
    })
);

zhugezhan.addSkill(zuilun);
zhugezhan.addSkill(fuyin);

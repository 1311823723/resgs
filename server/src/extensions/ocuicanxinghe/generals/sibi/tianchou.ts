import { CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';

export const tianchou = sgs.General({
    name: 'tianchou',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
});

export const shandao = sgs.Skill({
    name: 'tianchou.shandao',
});

shandao.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const count = context.count;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: [1, -1],
                                filter(item, selected) {
                                    return item.hasCardsInArea();
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `善刀，你可以选择任意名角色，将这些角色各一张牌置于牌堆顶`,
                            thinkPrompt: `善刀`,
                        },
                    };
                },
                choose: () => {
                    const target = room.getPlayer(context.player);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '善刀',
                                    timebar: room.responseTime,
                                    prompt: `善刀：请选择一张牌`,
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            thinkPrompt: `善刀`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async effect(room, data, context) {
            const { from, targets } = context;
            const wugu_targets = targets.slice();
            while (targets.length > 0) {
                const to = targets.shift();
                context.player = to.playerId;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                await room.moveCards({
                    move_datas: [
                        {
                            cards,
                            toArea: room.drawArea,
                            reason: MoveCardReason.PutTo,
                            animation: false,
                            puttype: CardPut.Down,
                        },
                    ],
                    source: data,
                    reason: this.name,
                });
                room.drawArea.remove(cards);
                room.drawArea.add(cards.reverse(), 'top');
            }
            await room.preUseCard({
                from,
                card: room.createVirtualCardByNone('wugufengdeng'),
                targets: wugu_targets.slice(),
                source: data,
                reason: this.name,
            });
            const players = room.playerAlives.filter(
                (v) => v !== from && !wugu_targets.includes(v)
            );
            await room.preUseCard({
                from,
                card: room.createVirtualCardByNone('wanjianqifa'),
                targets: players,
                source: data,
                reason: this.name,
            });
        },
    })
);

tianchou.addSkill(shandao);

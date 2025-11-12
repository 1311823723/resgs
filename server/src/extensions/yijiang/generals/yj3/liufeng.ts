import { CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { NeedUseCardData } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';

export const liufeng = sgs.General({
    name: 'liufeng',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const xiansi = sgs.Skill({
    name: 'liufeng.xiansi',
    global(room, to) {
        return to !== this.player;
    },
});

xiansi.addEffect(
    sgs.TriggerEffect({
        audio: [`liufeng/xiansi1`, `liufeng/xiansi2`],
        auto_log: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        auto_directline: 1,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: [1, 2],
                                filter(item, selected) {
                                    return (
                                        item !== from && item.hasCardsInArea()
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `陷嗣，你可以选择至多2名其他角色，将他们的各一张牌置于你的武将牌上`,
                            thinkPrompt: `陷嗣`,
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
                                    title: '陷嗣',
                                    timebar: room.responseTime,
                                    prompt: `陷嗣：请选择一张牌`,
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            thinkPrompt: `陷嗣`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data: PhaseEvent, context) {
            const { targets } = context;
            return targets.length > 0;
        },
        async effect(room, data, context) {
            const { from, targets } = context;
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
                await room.puto({
                    player: from,
                    cards,
                    toArea: from.upArea,
                    puttype: CardPut.Up,
                    source: data,
                    reason: this.name,
                });
                cards.forEach((v) => v.setMark('mark.xiansi.ni', true));
                from.setMark('mark.xiansi.ni', true, {
                    visible: true,
                    source: this.name,
                    type: 'cards',
                    areaId: from.upArea.areaId,
                });
            }
        },
    })
);

xiansi.addEffect(
    sgs.TriggerEffect({
        audio: [`liufeng/xiansi3`, `liufeng/xiansi4`],
        auto_log: 1,
        trigger: EventTriggers.NeedUseCard2,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const self = context.targets.at(0);
                    const from = context.from;
                    const sha = room.createVirtualCardByNone(
                        'sha',
                        undefined,
                        false
                    );
                    sha.custom.method = 1;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 2,
                                selectable:
                                    self.getUpOrSideCards('mark.xiansi.ni'),
                                filter(item, selected) {
                                    return true;
                                },
                                onChange(type, item) {
                                    this._use_or_play_vcard = sha;
                                },
                            }),
                            target: room.createChoosePlayer({
                                canConfirm: (selected) => {
                                    return selected.includes(self);
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `陷嗣：你可以将两张“逆”置入弃牌堆，视为使用一张【杀】（目标必须包含${self.gameName}）`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: NeedUseCardData) {
            return (
                !this.isOwner(player) && data.from === player && data.has('sha')
            );
        },
        context(room, player, data) {
            return {
                targets: [this.player],
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            const putto = await room.puto({
                player: from,
                cards,
                toArea: room.discardArea,
                source: data,
                reason: this.name,
            });
            if (this.player.hasUpOrSideCards('mark.xiansi.ni')) {
                from.refreshMark = 'mark.xiansi.ni';
            } else {
                from.removeMark('mark.xiansi.ni');
            }
            return putto;
        },
    })
);

liufeng.addSkill(xiansi);

sgs.loadTranslation({
    ['mark.xiansi.ni']: '逆',
});

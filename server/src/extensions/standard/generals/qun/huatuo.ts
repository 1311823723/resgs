import { CardColor, CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { NeedUseCardData } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { PriorityType } from '../../../../core/skill/skill.types';

export const huatuo = sgs.General({
    name: 'huatuo',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

export const jijiu = sgs.Skill({
    name: 'huatuo.jijiu',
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

export const qingnang = sgs.Skill({
    name: 'huatuo.qingnang',
});

qingnang.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        priorityType: PriorityType.General,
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
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getHandCards(),
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return item.losshp > 0;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `青囊：你可以弃置一张手牌，令一名角色回复1点体力`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            await room.recoverhp({
                player: target,
                source: data,
                reason: this.name,
            });
        },
    })
);

huatuo.addSkill(jijiu);
huatuo.addSkill(qingnang);

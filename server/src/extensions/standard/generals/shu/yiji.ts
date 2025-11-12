import { AreaType } from '../../../../core/area/area.type';
import { GameCard } from '../../../../core/card/card';
import { CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DyingEvent } from '../../../../core/event/types/event.die';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import {
    MoveCardReason,
    WindowItemDatas,
} from '../../../../core/room/room.types';
import {
    SkillTag,
    PriorityType,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const yiji = sgs.General({
    name: 'yiji',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const jijie = sgs.Skill({
    name: 'yiji.jijie',
});

jijie.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `机捷：你可以观看牌堆底的一张牌并交给一名角色`,
                    });
                },
                choose: () => {
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `机捷：请选择一名角色将牌交给他`,
                            thinkPrompt: '机捷',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const cards = await room.drawArea.get(
                1,
                sgs.DataType.GameCard,
                'bottom'
            );
            await room.puto({
                player: from,
                cards,
                toArea: room.processingArea,
                animation: true,
                puttype: CardPut.Down,
                cardVisibles: [from],
                moveVisibles: [from],
                source: data,
                reason: this.name,
            });
            return cards;
        },
        async effect(room, data, context) {
            const { from } = context;
            const cards = context.cost as GameCard[];
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const target = room.getResultPlayers(req).at(0);
            if (target) {
                room.directLine(from, [target]);
                await room.giveCards({
                    from,
                    to: target,
                    cards,
                    source: data,
                    reason: this.name,
                });
            } else {
                await room.puto({
                    player: from,
                    cards,
                    toArea: room.discardArea,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const jiyuan = sgs.Skill({
    name: 'yiji.jiyuan',
});

jiyuan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.EntryDying,
        can_trigger(room, player, data: DyingEvent) {
            return this.isOwner(player) && data.player;
        },
        context(room, player, data: DyingEvent) {
            return {
                targets: [data.player],
            };
        },
        async cost(room, data, context) {
            const {
                targets: [target],
            } = context;
            return await room.drawCards({
                player: target,
                source: data,
                reason: this.name,
            });
        },
    })
);

jiyuan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                !this.isOwner(player) &&
                data.has_filter(
                    (d, c) =>
                        d.player === this.player &&
                        d.toArea.type === AreaType.Hand &&
                        d.toArea.player === player &&
                        d.reason === MoveCardReason.Give
                )
            );
        },
        context(room, player, data: DyingEvent) {
            return {
                from: this.player,
                targets: [player],
            };
        },
        async cost(room, data, context) {
            const {
                targets: [target],
            } = context;
            return await room.drawCards({
                player: target,
                source: data,
                reason: this.name,
            });
        },
    })
);

yiji.addSkill(jijie);
yiji.addSkill(jiyuan);

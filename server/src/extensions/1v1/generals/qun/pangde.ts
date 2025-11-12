import { CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { TurnEvent } from '../../../../core/event/types/event.turn';
import {
    PreUseCardData,
    UseCardEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const pangde = sgs.General({
    name: '1v1.pangde',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
});
export const mengjin = sgs.Skill({
    name: '1v1.pangde.mengjin',
});

mengjin.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.BeOffset,
        can_trigger(room, player, data: UseCardEvent) {
            if (this.isOwner(player)) {
                const { from, current, card } = data;
                return (
                    card.name === 'sha' &&
                    player === from &&
                    current.target.hasCanDropCards('he', player, 1, this.name)
                );
            }
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.current.target],
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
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
                                    title: '猛进',
                                    timebar: room.responseTime,
                                    prompt: '猛进：请选择一张牌',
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
            context.cards = cards;
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const xiaoxi = sgs.Skill({
    name: '1v1.pangde.xiaoxi',
});

xiaoxi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.OnStaged,
        can_trigger(room, player, data: TurnEvent) {
            return (
                this.isOwner(player) &&
                this.skill &&
                this.skill.sourceGeneral &&
                data.stage_generals.includes(this.skill.sourceGeneral)
            );
        },
        async choose(room, data, context) {
            const { from } = context;
            return await room.preUseCard({
                from,
                card: room.createVirtualCardByNone('sha'),
                source: data,
                reason: this.name,
                reqOptions: {
                    canCancle: true,
                    prompt: `@xiaoxi`,
                    thinkPrompt: this.name,
                },
                useNow: false,
            });
        },
        async cost(room, data, context) {
            const use = context.choose as PreUseCardData;
            return await use.handleUse();
        },
    })
);

pangde.addSkill(mengjin);
pangde.addSkill(xiaoxi);

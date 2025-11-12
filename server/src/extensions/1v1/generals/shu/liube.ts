import { CardSubType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';

export const liubei = sgs.General({
    name: '1v1.liubei',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const renwang = sgs.Skill({
    name: '1v1.liubei.renwang',
});

renwang.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.CardBeUse,
        can_trigger(room, player, data: UseCardEvent) {
            if (
                this.isOwner(player) &&
                data.from !== player &&
                data.card &&
                (data.card.name === 'sha' ||
                    data.card.subtype === CardSubType.InstantScroll) &&
                data.targets.includes(player)
            ) {
                const phase = room.getCurrentPhase();
                if (phase && phase.isOwner(data.from, Phase.Play)) {
                    return (
                        room.hasHistorys(
                            sgs.DataType.UseCardEvent,
                            (v) =>
                                v !== data &&
                                v.from === data.from &&
                                v.card &&
                                (v.card.name === 'sha' ||
                                    v.card.subtype ===
                                        CardSubType.InstantScroll) &&
                                v.targets.includes(player),
                            phase
                        ) &&
                        data.from.hasCanDropCards('he', player, 1, this.name)
                    );
                }
            }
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
                                    title: '仁望',
                                    timebar: room.responseTime,
                                    prompt: '仁望，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '仁望',
                        },
                    };
                },
            };
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.from],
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
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

liubei.addSkill(renwang);

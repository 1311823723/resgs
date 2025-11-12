import { CardPut, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';

export const caoang = sgs.General({
    name: 'caoang',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const kangkai = sgs.Skill({
    name: 'caoang.kangkai',
});

kangkai.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.BecomeTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card &&
                data.card.name === 'sha' &&
                data.current?.target &&
                player.distanceTo(data.current.target) <= 1
            );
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
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `慷忾：请选择一张牌展示并交给${target.gameName}`,
                            thinkPrompt: '慷忾',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            if (from !== target) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                await room.giveCards({
                    from,
                    to: target,
                    cards,
                    movetype: CardPut.Up,
                    source: data,
                    reason: this.name,
                });
                const card = cards.at(0);
                if (card && card.type === CardType.Equip) {
                    await room.chooseYesOrNo(
                        target,
                        {
                            prompt: '@kangkai',
                            thinkPrompt: this.name,
                        },
                        async () => {
                            await room.preUseCard({
                                from: target,
                                card: room.createVirtualCardByOne(card),
                                source: data,
                                reason: this.name,
                            });
                        }
                    );
                }
            }
        },
    })
);

caoang.addSkill(kangkai);

sgs.loadTranslation({
    ['@kangkai']: '是否使用此装备牌',
});

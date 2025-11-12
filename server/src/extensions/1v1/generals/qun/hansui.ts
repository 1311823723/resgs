import { CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { PreUseCardData } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';

export const hansui = sgs.General({
    name: '1v1.hansui',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
});

export const xiaoxi = sgs.Skill({
    name: '1v1.hansui.xiaoxi',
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

export const niluan = sgs.Skill({
    name: '1v1.hansui.niluan',
});

niluan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                !data.isOwner(player) &&
                (data.executor.hp > player.hp ||
                    room.hasHistorys(
                        sgs.DataType.UseCardEvent,
                        (v) =>
                            v.from === data.executor &&
                            v.card &&
                            v.card.name === 'sha' &&
                            v.targets.includes(player),
                        room.currentTurn
                    ))
            );
        },
        getSelectors(room, context) {
            return {
                card_limit: () => {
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
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return item.color === CardColor.Black;
                                },
                                onChange(type, item) {
                                    if (type === 'add') sha.addSubCard(item);
                                    if (type === 'remove') sha.delSubCard(item);
                                    sha.set({ attr: [] });
                                    this._use_or_play_vcard = sha;
                                },
                            }),
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const { from } = context;
            return await room.preUseCard({
                from,
                can_use_cards: [{ name: 'sha' }],
                source: data,
                reason: this.name,
                cardSelector: {
                    selectorId: this.getSelectorName('card_limit'),
                    context,
                },
                reqOptions: {
                    canCancle: true,
                    prompt: `@niluan`,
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

hansui.addSkill(niluan);
hansui.addSkill(xiaoxi);

sgs.loadTranslation({
    ['@niluan']: '你可以将一张黑色牌当【杀】使用',
});

import { CardSuit, VirtualCardData } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType } from '../../../../core/skill/skill.types';

export const daqiao = sgs.General({
    name: '1v1.daqiao',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Female,
});

export const guose = sgs.Skill({
    name: '1v1.daqiao.guose',
});

guose.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const le = room.createVirtualCardByNone(
                        'lebusishu',
                        undefined,
                        false
                    );
                    le.custom.method = 1;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return item.suit === CardSuit.Diamond;
                                },
                                onChange(type, item) {
                                    if (type === 'add') le.addSubCard(item);
                                    if (type === 'remove') le.delSubCard(item);
                                    le.set();
                                    this._use_or_play_vcard = le;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '国色，你可以将一张方片牌当【乐不思蜀】使用',
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            if (this.isOwner(player) && data.is(sgs.DataType.NeedUseCardData)) {
                return data.from === player && data.has('lebusishu');
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

export const wanrong = sgs.Skill({
    name: '1v1.daqiao.wanrong',
});

wanrong.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.BecomeTarget,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.current.target === player &&
                data.card.name === 'sha'
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
        },
    })
);

daqiao.addSkill(guose);
daqiao.addSkill(wanrong);

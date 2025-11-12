import { CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { TurnEvent } from '../../../../core/event/types/event.turn';
import { PreUseCardData } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GameRoom } from '../../../../core/room/room';
import {
    TriggerEffectContext,
    PriorityType,
} from '../../../../core/skill/skill.types';

export const guanyu = sgs.General({
    name: '1v1.guanyu',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});
export const wusheng = sgs.Skill({
    name: '1v1.guanyu.wusheng',
});

function wusheng_choose(room: GameRoom, context: TriggerEffectContext) {
    const from = context.from;
    const sha = room.createVirtualCardByNone('sha', undefined, false);
    sha.custom.method = 1;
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
                    if (type === 'add') sha.addSubCard(item);
                    if (type === 'remove') sha.delSubCard(item);
                    sha.set({ attr: [] });
                    this._use_or_play_vcard = sha;
                },
            }),
        },
        options: {
            canCancle: true,
            showMainButtons: true,
            prompt: '武圣：你可以将一张红色牌当【杀】',
        },
    };
}

wusheng.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return wusheng_choose(room, context);
                },
            };
        },
        can_trigger(room, player, data) {
            if (this.isOwner(player) && data.is(sgs.DataType.NeedUseCardData)) {
                return data.from === player && data.has('sha');
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

wusheng.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedPlayCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return wusheng_choose(room, context);
                },
            };
        },
        can_trigger(room, player, data) {
            if (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedPlayCardData)
            ) {
                return data.from === player && data.has('sha');
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

export const huwei = sgs.Skill({
    name: '1v1.guanyu.huwei',
});

huwei.addEffect(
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
                card: room.createVirtualCardByNone('shuiyanqijun_1v1'),
                source: data,
                reason: this.name,
                reqOptions: {
                    canCancle: true,
                    prompt: `@huwei`,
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

guanyu.addSkill(wusheng);
guanyu.addSkill(huwei);

sgs.loadTranslation({
    ['@huwei']: '虎威：你可以视为使用一张【水淹七军】',
});

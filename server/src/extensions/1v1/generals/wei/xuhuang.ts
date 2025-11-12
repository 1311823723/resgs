import { CardColor, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import {
    PriorityType,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const xuhuang = sgs.General({
    name: '1v1.xuhuang',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});
export const duanliang = sgs.Skill({
    name: '1v1.xuhuang.duanliang',
});

duanliang.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const bing = room.createVirtualCardByNone(
                        'bingliangcunduan',
                        undefined,
                        false
                    );
                    bing.custom.method = 1;
                    bing.custom.skipDistances = true;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return (
                                        item.color === CardColor.Black &&
                                        (item.type === CardType.Basic ||
                                            item.type === CardType.Equip)
                                    );
                                },
                                onChange(type, item) {
                                    if (type === 'add') bing.addSubCard(item);
                                    if (type === 'remove')
                                        bing.delSubCard(item);
                                    bing.set();
                                    this._use_or_play_vcard = bing;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '断粮：你可以将一张黑色基本牌或装备牌当【兵粮寸断】使用',
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            if (this.isOwner(player) && data.is(sgs.DataType.NeedUseCardData)) {
                if (data.from === player && data.has('bingliangcunduan')) {
                    return room.hasHistorys(
                        sgs.DataType.UseCardEvent,
                        (v) =>
                            v.from === player &&
                            v.targets.includes(
                                room.players.find((p) => p !== player)
                            ),
                        room.getCurrentPhase()
                    );
                }
            }
        },
    })
);

xuhuang.addSkill(duanliang);

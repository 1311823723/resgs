import { CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PlayCardEvent } from '../../../../core/event/types/event.play';
import { Gender } from '../../../../core/general/general.type';
import { StateEffectType } from '../../../../core/skill/skill.types';

export const yuanshao = sgs.General({
    name: 'yuanshao',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
    lord: true,
});

export const luanji = sgs.Skill({
    name: 'yuanshao.luanji',
});

luanji.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const wanjianqifa = room.createVirtualCardByNone(
                        'wanjianqifa',
                        undefined,
                        false
                    );
                    wanjianqifa.custom.method = 1;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 2,
                                selectable: from.getHandCards(),
                                filter(item, selected) {
                                    if (selected.length === 0) {
                                        return true;
                                    }
                                    return item.suit === selected[0].suit;
                                },
                                onChange(type, item) {
                                    if (type === 'add')
                                        wanjianqifa.addSubCard(item);
                                    if (type === 'remove')
                                        wanjianqifa.delSubCard(item);
                                    wanjianqifa.set();
                                    this._use_or_play_vcard = wanjianqifa;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `乱击：你可以将两张手牌当【万箭齐发】使用`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedUseCardData) &&
                data.from === player &&
                data.has('wanjianqifa')
            );
        },
    })
);

export const xueyi = sgs.Skill({
    name: '~yuanshao.xueyi',
});

xueyi.addEffect(
    sgs.StateEffect({
        [StateEffectType.MaxHand_Correct](from) {
            if (this.isOwner(from)) {
                return (
                    this.room.playerAlives.filter(
                        (v) => v !== from && v.kingdom === 'qun'
                    ).length * 2
                );
            }
        },
    })
);

yuanshao.addSkill(luanji);
yuanshao.addSkill(xueyi);

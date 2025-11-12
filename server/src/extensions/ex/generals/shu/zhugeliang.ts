import { GameCard } from '../../../../core/card/card';
import { CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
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

export const zhugeliang = sgs.General({
    name: 'ex.zhugeliang',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const kongcheng = sgs.Skill({
    name: 'ex.zhugeliang.kongcheng',
});

kongcheng.addEffect(
    sgs.StateEffect({
        [StateEffectType.Prohibit_UseCard](from, card, target, reason) {
            if (target && target instanceof GamePlayer) {
                return (
                    this.isOwner(target) &&
                    !target.hasHandCards() &&
                    (card.name === 'sha' || card.name === 'juedou')
                );
            }
        },
    })
);

export const guanxing = sgs.Skill({
    name: 'ex.zhugeliang.guanxing',
});

guanxing.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: [
            EventTriggers.ReadyPhaseStarted,
            EventTriggers.EndPhaseStarted,
        ],
        can_trigger(room, player, data: PhaseEvent) {
            if (this.isOwner(player) && data.isOwner(player)) {
                if (
                    data.trigger === EventTriggers.EndPhaseStarted &&
                    !this.skill?.getData('end_trigger')
                ) {
                    return false;
                }
                const guanxing = room.skills.find(
                    (v) =>
                        v !== this.skill &&
                        v.name.includes('guanxing') &&
                        v.sourceGeneral === this.player.head &&
                        v.isOpen()
                );
                return !guanxing;
            }
        },
        async cost(room, data, context) {
            const { from } = context;
            const count = room.aliveCount < 4 ? 3 : 5;
            const cards = await room.getNCards(count);
            await room.puto({
                player: from,
                cards,
                toArea: room.processingArea,
                animation: false,
                puttype: CardPut.Down,
                cardVisibles: [from],
                source: data,
                reason: this.name,
            });
            return cards;
        },
        async effect(room, data, context) {
            const { from } = context;
            const cards = context.cost as GameCard[];
            const datas: WindowItemDatas = { type: 'items', datas: [] };
            datas.datas.push({ title: 'cards_top', items: [] });
            datas.datas.push({ title: 'cards_bottom', items: [] });
            cards.forEach((v) => {
                datas.datas[0].items.push({
                    title: 'cards_top',
                    card: v.id,
                });
                datas.datas[1].items.push({
                    title: 'cards_bottom',
                    card: undefined,
                });
            });
            const req = await room.sortCards(
                from,
                cards,
                [
                    {
                        title: 'cards_top',
                        max: cards.length,
                    },
                    {
                        title: 'cards_bottom',
                        max: cards.length,
                    },
                ],
                {
                    canCancle: false,
                    showMainButtons: false,
                    prompt: this.name,
                    thinkPrompt: this.name,
                }
            );
            const result = req.result.sort_result;
            this.skill?.setData(
                'end_trigger',
                result[1].items.length === cards.length
            );
            await room.moveCards({
                move_datas: [
                    {
                        cards: [...result[0].items, ...result[1].items],
                        toArea: room.drawArea,
                        reason: MoveCardReason.PutTo,
                        animation: false,
                        puttype: CardPut.Down,
                    },
                ],
                source: data,
                reason: this.name,
            });
            room.drawArea.remove(result[0].items);
            room.drawArea.add(result[0].items.reverse(), 'top');
        },
        lifecycle: [
            {
                trigger: EventTriggers.EndPhaseEnd,
                async on_exec(room, data) {
                    this.skill?.setData('end_trigger', false);
                },
            },
        ],
    })
);

zhugeliang.addSkill(kongcheng);
zhugeliang.addSkill(guanxing);

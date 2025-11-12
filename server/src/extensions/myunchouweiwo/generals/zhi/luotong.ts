import { GameCard } from '../../../../core/card/card';
import { EventTriggers } from '../../../../core/event/triggers';
import { PlayCardEvent } from '../../../../core/event/types/event.play';
import { UseEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag } from '../../../../core/skill/skill.types';

export const luotong = sgs.General({
    name: 'luotong',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const qinzheng = sgs.Skill({
    name: 'luotong.qinzheng',
});

qinzheng.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: [EventTriggers.CardBeUse, EventTriggers.CardBePlay],
        can_trigger(room, player, data: UseEvent | PlayCardEvent) {
            return this.isOwner(player) && data.from === player;
        },
        async cost(room, data, context) {
            const { from } = context;
            const mark = from.getMark<number>(this.name) ?? 0;
            from.setMark(this.name, mark + 1, {
                source: this.name,
                visible: true,
            });
            return mark + 1;
        },
        async effect(room, data, context) {
            const { from } = context;
            const count = context.cost as number;
            let cards: GameCard[] = [];
            if (count % 3 === 0) {
                cards.push(
                    ...room.drawArea.get(
                        1,
                        sgs.DataType.GameCard,
                        'top',
                        (v) => v.name === 'sha' || v.name === 'shan'
                    )
                );
            }
            if (count % 5 === 0) {
                cards.push(
                    ...room.drawArea.get(
                        1,
                        sgs.DataType.GameCard,
                        'top',
                        (v) => v.name === 'tao' || v.name === 'jiu'
                    )
                );
            }
            if (count % 8 === 0) {
                cards.push(
                    ...room.drawArea.get(
                        1,
                        sgs.DataType.GameCard,
                        'top',
                        (v) =>
                            v.name === 'wuzhongshengyou' || v.name === 'juedou'
                    )
                );
            }

            await room.obtainCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

luotong.addSkill(qinzheng);

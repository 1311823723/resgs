import { EventTriggers } from '../../../../core/event/triggers';
import { UseEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';

export const liuzan = sgs.General({
    name: 'liuzan',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const fenyin = sgs.Skill({
    name: 'liuzan.fenyin',
});

fenyin.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.CardBeUse,
        can_trigger(room, player, data: UseEvent) {
            if (this.isOwner(player) && data.from === player && data.card) {
                if (player.inturn) {
                    const last = room
                        .getPeriodHistory(room.currentTurn)
                        .findLast((v) => {
                            if (v.data === data) return;
                            const _data = v.data;
                            if (
                                _data.is(sgs.DataType.UseCardEvent) ||
                                _data.is(sgs.DataType.UseCardToCardEvent)
                            ) {
                                return _data.from === player;
                            }
                        })?.data as UseEvent;
                    return (
                        last && last.card && data.card.color !== last.card.color
                    );
                }
            }
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
        },
        lifecycle: [
            {
                trigger: EventTriggers.CardBeUse,
                async on_exec(room, data: UseEvent) {
                    if (data.from === this.player) {
                        if (this.player.inturn) {
                            this.player.setMark(
                                'mark.fenyin',
                                `${sgs.getTranslation(
                                    'color' + data.card.color
                                )}`,
                                {
                                    visible: true,
                                    source: this.name,
                                }
                            );
                        }
                    }
                },
            },
            {
                trigger: [EventTriggers.PlayPhaseEnd, EventTriggers.onLose],
                async on_exec(room, data) {
                    if (this.player) {
                        this.player.removeMark('mark.fenyin');
                    }
                },
            },
        ],
    })
);

liuzan.addSkill(fenyin);

sgs.loadTranslation({
    ['mark.fenyin']: '奋音',
});

import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { UseEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { SkillTag } from '../../../../core/skill/skill.types';

export const jushou = sgs.General({
    name: 'jushou',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

export const jianying = sgs.Skill({
    name: 'jushou.jianying',
});

jianying.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.CardBeUse,
        can_trigger(room, player, data: UseEvent) {
            if (this.isOwner(player) && data.from === player && data.card) {
                const phase = room.getCurrentPhase();
                if (phase.isOwner(player, Phase.Play)) {
                    const last = room.getPeriodHistory(phase).findLast((v) => {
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
                        last &&
                        last.card &&
                        (data.card.suit === last.card.suit ||
                            data.card.number === last.card.number)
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
                        const phase = room.getCurrentPhase();
                        if (phase.isOwner(this.player, Phase.Play)) {
                            this.player.setMark(
                                'mark.jianying',
                                `${sgs.getTranslation(
                                    'img_suit' + data.card.suit
                                )}${data.card.number}`,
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
                        this.player.removeMark('mark.jianying');
                    }
                },
            },
        ],
    })
);

const shibei = sgs.Skill({
    name: 'jushou.shibei',
});

shibei.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.InflictDamaged,
        can_trigger(room, player, data: DamageEvent) {
            return this.isOwner(player) && player === data.to;
        },
        async cost(room, data, context) {
            const { from } = context;
            if (
                room.hasHistorys(
                    sgs.DataType.DamageEvent,
                    (v) => v !== data && v.to === from,
                    room.currentTurn
                )
            ) {
                return await room.losehp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            } else {
                return await room.recoverhp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

jushou.addSkill(jianying);
jushou.addSkill(shibei);

sgs.loadTranslation({
    ['mark.jianying']: '渐营',
});

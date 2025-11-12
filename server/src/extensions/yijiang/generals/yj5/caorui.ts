import { CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { DyingEvent } from '../../../../core/event/types/event.die';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const caorui = sgs.General({
    name: 'caorui',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Male,
    lord: true,
});

export const mingjian = sgs.Skill({
    name: 'caorui.mingjian',
});

mingjian.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.hasHandCards()
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `明鉴：你可以将所有手牌交给一名其他角色，他下个回合可以多使用一张【杀】且手牌上限+1`,
                            thinkPrompt: `明鉴`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            return await room.giveCards({
                from,
                to: target,
                cards: from.getHandCards(),
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                targets: [target],
            } = context;

            await room.addEffect('mingjian.delay', target);
        },
    })
);

export const mingjian_delay = sgs.StateEffect({
    name: 'mingjian.delay',
    mark: ['mark.mingjian'],
    [StateEffectType.MaxHand_Correct](from) {
        if (this.isOwner(from)) {
            return 1;
        }
    },
    [StateEffectType.TargetMod_CorrectTime](from, card, target) {
        if (this.isOwner(from) && card.name === 'sha') {
            return 1;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data: TurnEvent) {
                if (data.player === this.player) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

export const huituo = sgs.Skill({
    name: 'caorui.huituo',
});

huituo.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.InflictDamaged,
        auto_directline: 1,
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.DamageEvent) &&
                player === data.to
            );
        },
        context(room, player, data: DamageEvent) {
            return {
                count: data.number,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const count = context.count;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return true;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `恢拓：你可以选择一名角色判定，红色回复1点体力，黑色摸${count}张牌`,
                            thinkPrompt: '恢拓',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            return await room.judge({
                player: target,
                isSucc(result) {
                    return true;
                },
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: DamageEvent, context) {
            const {
                from,
                targets: [target],
            } = context;
            const judge = context.cost as JudgeEvent;
            if (judge.success && judge.result) {
                if (judge.result.color === CardColor.Red) {
                    await room.recoverhp({
                        player: target,
                        source: data,
                        reason: this.name,
                    });
                }
                if (judge.result.color === CardColor.Black) {
                    await room.drawCards({
                        player: target,
                        count: data.number,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

export const xingshuai = sgs.Skill({
    name: '~caorui.xingshuai',
});

xingshuai.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lord, SkillTag.Limit],
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.EntryDying,
        can_trigger(room, player, data: DyingEvent) {
            return this.isOwner(player) && data.player === player;
        },
        context(room, player, data) {
            return {
                targets: room.playerAlives.filter(
                    (v) => v !== this.player && v.kingdom === 'wei'
                ),
            };
        },
        async effect(room, data, context) {
            const { from, targets } = context;
            const players: GamePlayer[] = [];
            for (const target of targets) {
                if (from.losshp === 0) break;
                await room.chooseYesOrNo(
                    target,
                    {
                        prompt: '@xingshuai',
                        thinkPrompt: this.name,
                    },
                    async () => {
                        players.push(target);
                        await room.recoverhp({
                            player: from,
                            source: data,
                            reason: this.name,
                        });
                    }
                );
            }
            for (const player of players) {
                await room.damage({
                    to: player,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

caorui.addSkill(mingjian);
caorui.addSkill(huituo);
caorui.addSkill(xingshuai);

sgs.loadTranslation({
    ['mark.mingjian']: '明鉴',
    ['@xingshuai']: '是否响应“兴衰”，选择是在结算完成后受到1点无来源的伤害',
});

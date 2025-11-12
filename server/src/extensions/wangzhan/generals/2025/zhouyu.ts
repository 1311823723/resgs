import { CardColor, CardPut } from '../../../../core/card/card.types';
import { CustomString } from '../../../../core/custom/custom.type';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const zhouyu = sgs.General({
    name: 'wz.zhouyu',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const yingzi = sgs.Skill({
    name: 'wz.zhouyu.yingzi',
});

yingzi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.DrawPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data: PhaseEvent, context) {
            data.ratedDrawnum++;
            return true;
        },
    })
);

yingzi.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.MaxHand_Initial](from) {
            if (this.isOwner(from)) {
                return from.maxhp;
            }
        },
    })
);

export const fanjian = sgs.Skill({
    name: 'wz.zhouyu.fanjian',
});

fanjian.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getHandCards(),
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '反间：你可以展示一张牌并交给一名角色',
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose: () => {
                    const options = context.handles;
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '反间：请选择一项',
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
                cards,
            } = context;
            context.color = cards.at(0)?.color;
            return await room.giveCards({
                from,
                to: target,
                cards,
                movetype: CardPut.Up,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            target.setMark('mark.fanjian', true, {
                visible: true,
                source: this.name,
            });
            await room.addEffect('fanjian.delay', from);
            const color = context.color;
            const handles: CustomString[] = [
                {
                    text: `${!target.hasHandCards() ? '!' : ''}yingzi.show`,
                    values: [{ type: 'string', value: `color${color}` }],
                },
                'yingzi.losehp',
            ];
            let not = 0;
            if (
                target
                    .getSelfCards()
                    .filter(
                        (v) =>
                            v.color === color &&
                            target.canDropCard(v, this.name)
                    ).length < 2
            ) {
                handles[0] = '!' + handles[0];
                not++;
            }
            if (target.hp < 1) {
                handles[1] = '!' + handles[1];
                not++;
            }
            if (not === 2) return;
            context.handles = handles;
            const req = await room.doRequest({
                player: target,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = room.getResult(req, 'option').result as string[];
            if (result.includes('yingzi.show')) {
                await room.showCards({
                    player: target,
                    cards: target.getHandCards(),
                    source: data,
                    reason: this.name,
                });
                await room.delay(3);
                const drops = target
                    .getSelfCards()
                    .filter((card) => card.color === color);
                await room.dropCards({
                    player: target,
                    cards: drops,
                    source: data,
                    reason: this.name,
                });
            }
            if (result.includes('yingzi.losehp')) {
                await room.losehp({
                    player: target,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const fanjian_delay = sgs.StateEffect({
    name: 'fanjian.delay',
    [StateEffectType.Skill_Invalidity](effect) {
        return (
            effect.skill &&
            effect.skill.player &&
            !effect.hasTag(SkillTag.Lock) &&
            effect.skill.player.hasMark('mark.fanjian')
        );
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                await this.removeSelf();
                room.players.forEach((v) => v.removeMark('mark.fanjian'));
            },
        },
    ],
});

zhouyu.addSkill(yingzi);
zhouyu.addSkill(fanjian);

sgs.loadTranslation({
    ['mark.fanjian']: '反间',
});

import { CardPut, CardSubType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { SkillTag } from '../../../../core/skill/skill.types';

export const chengong = sgs.General({
    name: 'xl.chengong',
    kingdom: 'qun',
    hp: 1.5,
    gender: Gender.Male,
    isWars: true,
});

export const mingce = sgs.Skill({
    name: 'xl.chengong.mingce',
});

mingce.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        auto_sort: false,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        context(room, player, data) {
            return {
                targets: room.playerAlives.filter((v) => v.miaojis.length > 0),
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const targets = context.targets;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return (
                                        item.name === 'sha' ||
                                        item.subtype === CardSubType.Weapon
                                    );
                                },
                            }),
                            target: room.createChoosePlayer({
                                step: 2,
                                count: 2,
                                filter(item, selected) {
                                    if (selected.length === 0) {
                                        return (
                                            !targets.includes(item) &&
                                            item !== from
                                        );
                                    } else {
                                        return selected[0] !== item;
                                    }
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `明策，你可以一张【杀】或武器牌，并选择一名没有妙计的其他角色，再为其指定一个妙计目标。对其献策`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target, to],
            } = context;
            //献策
            const xiance = await room.xiance({
                sourceFrom: from,
                from: target,
                source: data,
                reason: this.name,
            });
            if (xiance.command) {
                const skill = await room.addSkill('miaoji.mingce', target, {
                    source: this.name,
                    showui: 'default',
                });
                skill.setData('command', xiance.command);
                skill.setData('from', from);
                skill.setData('to', to);
                target.setMark('mark.mingce', xiance.command, {
                    type: 'command',
                    source: this.name,
                    visible: true,
                });
            }
        },
    })
);

export const miaoji_mingce = sgs.Skill({
    name: 'miaoji.mingce',
});
miaoji_mingce.addEffect(
    sgs.TriggerEffect({
        trigger: EventTriggers.TurnStarted,
        can_trigger(room, player, data: TurnEvent) {
            return (
                this.isOwner(player) &&
                this.skill &&
                this.skill.getData('command')
            );
        },
        context(room, player, data) {
            return {
                targets: [this.skill.getData('to')],
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const to = context.targets.at(0);
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `明策：令${to.gameName}执行妙计，或点击取消弃置妙计并摸两张牌`,
                        thinkPrompt: `明策`,
                    });
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const command = this.skill.getData<number>('command');
            this.room.broadcast({
                type: 'MsgPlayCardMoveAni',
                data: [
                    {
                        cards: [command],
                        fromArea: from.handArea.areaId,
                        toArea: room.processingArea.areaId,
                        movetype: CardPut.Up,
                        puttype: CardPut.Up,
                        animation: true,
                        moveVisibles: [],
                        cardVisibles: [],
                        isMove: false,
                        label: {
                            text: '{0}',
                            values: [{ type: 'string', value: this.name }],
                        },
                    },
                ],
            });
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            return req?.result?.cancle ?? true ? true : target;
        },
        async effect(room, data, context) {
            const { from } = context;
            const command = this.skill.getData<number>('command');
            const target = context.cost as GamePlayer | boolean;
            if (typeof target === 'boolean') {
                room.miaojis.push(command);
                lodash.remove(from.miaojis, (v) => v === command);
                this.room.broadcast({
                    type: 'MsgPlayCardMoveAni',
                    data: [
                        {
                            cards: [command],
                            fromArea: from.handArea.areaId,
                            toArea: room.processingArea.areaId,
                            movetype: CardPut.Up,
                            puttype: CardPut.Up,
                            animation: true,
                            moveVisibles: [],
                            cardVisibles: [],
                            isMove: false,
                            label: {
                                text: '{0}',
                                values: [{ type: 'string', value: this.name }],
                            },
                        },
                    ],
                });
                await room.drawCards({
                    player: from,
                    count: 2,
                    source: data,
                    reason: this.name,
                });
            } else {
                room.directLine(from, [target]);
                await room.xiance({
                    from,
                    to: target,
                    command,
                    execute: true,
                    source: data,
                    reason: this.name,
                });
            }
            from.removeMark('mark.mingce');
            await this.skill.removeSelf();
        },
    })
);

export const zhichi = sgs.Skill({
    name: 'xl.chengong.zhichi',
});

zhichi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        trigger: EventTriggers.InflictDamaged,
        auto_log: 1,
        can_trigger(room, player, data: DamageEvent) {
            return this.isOwner(player) && player === data.to;
        },
        async cost(room, data: DamageEvent, context) {
            const { from } = context;
            const effect = room.trigger_effects.find(
                (v) => v.name === 'zhichi.delay' && v.player === from
            );
            if (!effect) {
                await room.addEffect('zhichi.delay', from);
            }
            return true;
        },
    })
);

export const zhichi_delay = sgs.TriggerEffect({
    name: 'zhichi.delay',
    mark: ['mark.zhichi'],
    trigger: EventTriggers.BecomeTarget,
    can_trigger(room, player, data: UseCardEvent) {
        return (
            this.isOwner(player) &&
            data.card &&
            (data.card.name === 'sha' ||
                data.card.subtype === CardSubType.InstantScroll) &&
            data.current.target === player
        );
    },
    async cost(room, data: UseCardEvent, context) {
        return await data.cancleCurrent();
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
    ],
});

chengong.addSkill(mingce);
chengong.addSkill(zhichi);

sgs.loadTranslation({
    ['miaoji.mingce']: '明策',
    ['mark.mingce']: '明策',
    ['mark.zhichi']: '智迟',
});

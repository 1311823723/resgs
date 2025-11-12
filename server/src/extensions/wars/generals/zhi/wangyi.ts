import {
    CardPut,
    CardSubType,
    CardType,
} from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { Phase } from '../../../../core/player/player.types';

export const wangyi = sgs.General({
    name: 'xl.wangyi',
    kingdom: 'wei',
    hp: 1.5,
    gender: Gender.Female,
    isWars: true,
});

export const zhenlie = sgs.Skill({
    name: 'xl.wangyi.zhenlie',
});

zhenlie.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.BecomeTarget,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.from !== player &&
                data.current.target === player &&
                player.hp > 0 &&
                data.card &&
                (data.card.name === 'sha' ||
                    data.card.subtype === CardSubType.InstantScroll)
            );
        },
        getSelectors(room, context) {
            const from = context.from;
            const target = context.targets.at(0);
            return {
                choose: () => {
                    const count = context.count;
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count,
                                selecte_type: 'rows',
                                selectable: target.getAreaCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '贞烈',
                                    timebar: room.responseTime,
                                    prompt: '贞烈，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '贞烈',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.losehp({
                player: from,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: UseCardEvent, context) {
            const { from } = context;
            data.removeTarget(from);
            if (data.from && data.from.alive) {
                context.targets = [data.from];
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                await room.dropCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const miji = sgs.Skill({
    name: 'xl.wangyi.miji',
});

miji.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                !data.isOwner(player) &&
                player.losshp > 0 &&
                data.executor.miaojis.length === 0
            );
        },
        context(room, player, data: PhaseEvent) {
            return {
                targets: [data.executor],
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            this.setInvalids(this.name);
            const xiance = await room.xiance({
                sourceFrom: from,
                from: target,
                source: data,
                reason: this.name,
            });
            if (xiance.command) {
                const skill = await room.addSkill('miaoji.miji', target, {
                    source: this.name,
                    showui: 'default',
                });
                skill.setData('command', xiance.command);
                skill.setData('from', from);
                target.setMark('mark.miji', xiance.command, {
                    type: 'command',
                    source: this.name,
                    visible: true,
                });
            }
            return xiance;
        },
        lifecycle: [
            {
                trigger: EventTriggers.CircleStarted,
                async on_exec(room, data) {
                    this.setInvalids(this.name, false);
                },
            },
        ],
    })
);

export const miaoji_miji = sgs.Skill({
    name: 'miaoji.miji',
});
miaoji_miji.addEffect(
    sgs.TriggerEffect({
        forced: 'cost',
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                this.skill &&
                this.skill.getData('command')
            );
        },
        context(room, player, data) {
            return {
                targets: [this.skill.getData('from')],
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `是否发动技能秘计：令一名角色执行妙计或弃置妙计获得一张锦囊牌`,
                    });
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from && item !== target;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `秘计：请选择一名角色执行妙计，或点击取消弃置妙计`,
                            thinkPrompt: `秘计`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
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
            const target = room.getResultPlayers(req).at(0);
            return target ?? true;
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
                const card =
                    room.drawArea
                        .get(
                            1,
                            sgs.DataType.GameCard,
                            'top',
                            (c) => c.type === CardType.Scroll
                        )
                        .at(0) ??
                    room.discardArea
                        .get(
                            1,
                            sgs.DataType.GameCard,
                            'random',
                            (c) => c.type === CardType.Scroll
                        )
                        .at(0);
                if (card) {
                    await room.obtainCards({
                        player: from,
                        movetype: CardPut.Up,
                        cards: [card],
                        source: data,
                        reason: this.name,
                    });
                }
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
            from.removeMark('mark.miji');
            await this.skill.removeSelf();
        },
    })
);

wangyi.addSkill(zhenlie);
wangyi.addSkill(miji);

sgs.loadTranslation({
    ['miaoji.miji']: '秘计',
    ['mark.miji']: '秘计',
});

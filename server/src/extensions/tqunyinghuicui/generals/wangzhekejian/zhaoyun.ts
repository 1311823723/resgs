import { EventTriggers } from '../../../../core/event/triggers';
import { PlayCardEvent } from '../../../../core/event/types/event.play';
import { UseEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { GameRoom } from '../../../../core/room/room';
import {
    TriggerEffectContext,
    PriorityType,
} from '../../../../core/skill/skill.types';

export const zhaoyun = sgs.General({
    name: 'sp.zhaoyun',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

export const longdan = sgs.Skill({
    name: 'sp.zhaoyun.longdan',
});

function longdan_shan_choose(room: GameRoom, context: TriggerEffectContext) {
    const from = context.from;
    const shan = room.createVirtualCardByNone('shan', undefined, false);
    shan.custom.method = 1;
    return {
        selectors: {
            card: room.createChooseCard({
                step: 1,
                count: 1,
                selectable: from.getHandCards(),
                filter(item, selected) {
                    return item.name === 'sha';
                },
                onChange(type, item) {
                    if (type === 'add') shan.addSubCard(item);
                    if (type === 'remove') shan.delSubCard(item);
                    shan.set();
                    this._use_or_play_vcard = shan;
                },
            }),
        },
        options: {
            canCancle: true,
            showMainButtons: true,
            prompt: '龙胆：你可以将一张【杀】当【闪】',
        },
    };
}

longdan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return longdan_shan_choose(room, context);
                },
            };
        },
        can_trigger(room, player, data) {
            if (this.isOwner(player) && data.is(sgs.DataType.NeedUseCardData)) {
                return data.from === player && data.has('shan');
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

longdan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedPlayCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return longdan_shan_choose(room, context);
                },
            };
        },
        can_trigger(room, player, data) {
            if (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedPlayCardData)
            ) {
                return data.from === player && data.has('shan');
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

function longdan_sha_choose(room: GameRoom, context: TriggerEffectContext) {
    const from = context.from;
    const sha = room.createVirtualCardByNone('sha', undefined, false);
    sha.custom.method = 1;
    return {
        selectors: {
            card: room.createChooseCard({
                step: 1,
                count: 1,
                selectable: from.getHandCards(),
                filter(item, selected) {
                    return item.name === 'shan';
                },
                onChange(type, item) {
                    if (type === 'add') sha.addSubCard(item);
                    if (type === 'remove') sha.delSubCard(item);
                    sha.set({ attr: [] });
                    this._use_or_play_vcard = sha;
                },
            }),
        },
        options: {
            canCancle: true,
            showMainButtons: true,
            prompt: '龙胆：你可以将一张【闪】当【杀】',
        },
    };
}

longdan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return longdan_sha_choose(room, context);
                },
            };
        },
        can_trigger(room, player, data) {
            if (this.isOwner(player) && data.is(sgs.DataType.NeedUseCardData)) {
                return data.from === player && data.has('sha');
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

longdan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedPlayCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return longdan_sha_choose(room, context);
                },
            };
        },
        can_trigger(room, player, data) {
            if (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedPlayCardData)
            ) {
                return data.from === player && data.has('sha');
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

export const chongzhen = sgs.Skill({
    name: 'sp.zhaoyun.chongzhen',
});

chongzhen.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: [EventTriggers.CardBeUse, EventTriggers.CardBePlay],
        can_trigger(room, player, data: UseEvent | PlayCardEvent) {
            if (
                this.isOwner(player) &&
                data.card &&
                data.from === player &&
                data.skill?.skill?.name === 'sp.zhaoyun.longdan'
            ) {
                let target: GamePlayer;
                if (
                    data.is(sgs.DataType.UseCardEvent) &&
                    data.card.name === 'sha' &&
                    data.targetList.length
                ) {
                    target = data.targetList.at(0)?.target;
                }
                if (
                    data.is(sgs.DataType.UseCardToCardEvent) &&
                    data.card.name === 'shan' &&
                    data.targets
                ) {
                    const use = room.getLastOneHistory(
                        sgs.DataType.UseCardEvent,
                        (v) => v.card === data.targets
                    );
                    target = use?.from;
                }
                if (data.is(sgs.DataType.PlayCardEvent)) {
                    if (data.reason === 'nanmanruqin') {
                        const source = data.source;
                        if (
                            source.is(sgs.DataType.UseCardEvent) &&
                            source.card &&
                            source.card.name === 'nanmanruqin'
                        ) {
                            target = source.from;
                        }
                    }
                    if (data.reason === 'wanjianqifa') {
                        const source = data.source;
                        if (
                            source.is(sgs.DataType.UseCardEvent) &&
                            source.card &&
                            source.card.name === 'wanjianqifa'
                        ) {
                            target = source.from;
                        }
                    }
                    if (data.reason === 'juedou') {
                        const source = data.source;
                        if (
                            source.is(sgs.DataType.UseCardEvent) &&
                            source.card &&
                            source.card.name === 'juedou'
                        ) {
                            if (source.from === player) {
                                target = source.current?.target;
                            } else {
                                target = source.from;
                            }
                        }
                    }
                }
                return target && target.hasHandCards();
            }
        },
        context(room, player, data: UseEvent | PlayCardEvent) {
            let target: GamePlayer;
            if (
                data.is(sgs.DataType.UseCardEvent) &&
                data.card.name === 'sha' &&
                data.targetList.length
            ) {
                target = data.targetList.at(0)?.target;
            }
            if (
                data.is(sgs.DataType.UseCardToCardEvent) &&
                data.card.name === 'shan' &&
                data.targets
            ) {
                const use = room.getLastOneHistory(
                    sgs.DataType.UseCardEvent,
                    (v) => v.card === data.targets
                );
                target = use?.from;
            }
            if (data.is(sgs.DataType.PlayCardEvent)) {
                if (data.reason === 'nanmanruqin') {
                    const source = data.source;
                    if (
                        source.is(sgs.DataType.UseCardEvent) &&
                        source.card &&
                        source.card.name === 'nanmanruqin'
                    ) {
                        target = source.from;
                    }
                }
                if (data.reason === 'wanjianqifa') {
                    const source = data.source;
                    if (
                        source.is(sgs.DataType.UseCardEvent) &&
                        source.card &&
                        source.card.name === 'wanjianqifa'
                    ) {
                        target = source.from;
                    }
                }
                if (data.reason === 'juedou') {
                    const source = data.source;
                    if (
                        source.is(sgs.DataType.UseCardEvent) &&
                        source.card &&
                        source.card.name === 'juedou'
                    ) {
                        if (source.from === player) {
                            target = source.current?.target;
                        } else {
                            target = source.from;
                        }
                    }
                }
            }
            return {
                targets: [target],
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getHandCards(),
                                data_rows: target.getCardsToArea('h'),
                                windowOptions: {
                                    title: '冲阵',
                                    timebar: room.responseTime,
                                    prompt: '冲阵，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '冲阵',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            return await room.obtainCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

zhaoyun.addSkill(longdan);
zhaoyun.addSkill(chongzhen);

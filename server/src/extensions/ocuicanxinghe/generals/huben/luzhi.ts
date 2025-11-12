import { VirtualCardData } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { NeedUseCardData } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';

export const luzhi = sgs.General({
    name: 'luzhi_wei',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Male,
});

export const qingzhong = sgs.Skill({
    name: 'luzhi_wei.qingzhong',
});

qingzhong.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.PlayPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data, context) {
            const { from } = context;
            return room.drawCards({
                player: from,
                count: 2,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const effect = await room.addEffect('qingzhong.delay', from);
            effect.setData('data', data);
        },
    })
);

export const qingzhong_delay = sgs.TriggerEffect({
    name: 'qingzhong.delay',
    trigger: EventTriggers.PlayPhaseEnd,
    can_trigger(room, player, data) {
        return this.isOwner(player) && this.getData('data') === data;
    },
    getSelectors(room, context) {
        return {
            choose: () => {
                const from = context.from;
                const targets = context.targets;
                return {
                    selectors: {
                        player: room.createChoosePlayer({
                            step: 2,
                            count: 1,
                            filter(item, selected) {
                                return item !== from && targets.includes(item);
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `清忠：你需要选择一名其他角色与其交换手牌`,
                        thinkPrompt: '清忠',
                    },
                };
            },
        };
    },
    async cost(room, data, context) {
        const { from } = context;

        const min = Math.min(
            ...room.playerAlives.map((v) => v.getHandCards().length)
        );
        const mins = room.playerAlives.filter(
            (v) => v.getHandCards().length === min
        );
        if (mins.length === 1 && mins.includes(from)) {
            await this.removeSelf();
            return;
        } else {
            context.targets = mins;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const target = room.getResultPlayers(req).at(0);
            if (target) {
                await room.swapCards({
                    player: from,
                    cards1: from.getHandCards(),
                    cards2: target.getHandCards(),
                    toArea1: target.handArea,
                    toArea2: from.handArea,
                    source: data,
                    reason: this.name,
                });
            }
            await this.removeSelf();
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.PlayPhaseEnd,
            async on_exec(room, data) {
                if (this.getData('data') === data) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

export const weijing = sgs.Skill({
    name: 'luzhi_wei.weijing',
});

weijing.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const canuse = context.canuses as {
                        name: string;
                        method?: number;
                    }[];
                    const vdatas: VirtualCardData[] = [];
                    if (canuse.find((v) => v.name === 'sha')) {
                        const sha = room.createVirtualCardByNone(
                            'sha',
                            undefined,
                            false
                        );
                        sha.custom.method = 1;
                        vdatas.push(sha.vdata);
                    }
                    if (canuse.find((v) => v.name === 'shan')) {
                        const shan = room.createVirtualCardByNone(
                            'shan',
                            undefined,
                            false
                        );
                        shan.custom.method = 1;
                        vdatas.push(shan.vdata);
                    }
                    return {
                        selectors: {
                            card: room.createChooseVCard({
                                step: 1,
                                count: 1,
                                selectable: vdatas,
                                onChange(type, item) {
                                    if (type === 'add') {
                                        this._use_or_play_vcard =
                                            room.createVirtualCardByData(
                                                item,
                                                false
                                            );
                                    }
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '卫境：你可以视为使用一张【杀】或【闪】',
                        },
                    };
                },
            };
        },
        context(room, player, data: NeedUseCardData) {
            return {
                canuses: data.cards,
            };
        },
        can_trigger(room, player, data: NeedUseCardData) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedUseCardData) &&
                (data.has('sha') || data.has('shan'))
            );
        },
        async cost(room, data, context) {
            this.setInvalids(this.name, true);
            return true;
        },
        lifecycle: [
            {
                trigger: EventTriggers.CircleEnd,
                async on_exec(room, data) {
                    this.setInvalids(this.name, false);
                },
            },
        ],
    })
);

luzhi.addSkill(qingzhong);
luzhi.addSkill(weijing);

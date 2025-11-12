import { CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DieEvent } from '../../../../core/event/types/event.die';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { PreUseCardData } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GameRoom } from '../../../../core/room/room';
import {
    PriorityType,
    TriggerEffectContext,
} from '../../../../core/skill/skill.types';

export const xiangchong = sgs.General({
    name: '1v1.xiangchong',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const changjun = sgs.Skill({
    name: '1v1.xiangchong.changjun',
});

changjun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        context(room, player, data) {
            const generals = room
                .getGenerals(player.getMark<string[]>('1v1_generals') ?? [])
                .filter((v) => v.getMark('1v1.staged'));
            return {
                count: generals.length,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const count = context.count;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: [1, count],
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `畅军，你可以至多${count}张手牌置于武将牌上`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            const put = await room.puto({
                player: from,
                cards,
                toArea: from.upArea,
                source: data,
                puttype: CardPut.Up,
                reason: this.name,
            });
            cards.forEach((v) => v.setMark('mark.xc.jun', true));
            from.setMark('mark.xc.jun', true, {
                visible: true,
                source: this.name,
                type: 'cards',
                areaId: from.upArea.areaId,
            });
            return put;
        },
        async effect(room, data, context) {
            const { from } = context;
            from.setMark('mark.changjun.canuse', true);
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnStarted,
                priority: 'before',
                async on_exec(room, data: TurnEvent) {
                    if (data.player === this.player) {
                        this.player.removeMark('mark.changjun.canuse');
                    }
                },
            },
        ],
    })
);

changjun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.hasUpOrSideCards('mark.xc.jun')
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            const cards = from.getUpOrSideCards('mark.xc.jun');
            from.removeMark('mark.xc.jun');
            return await room.obtainCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

function changjun_shan_choose(room: GameRoom, context: TriggerEffectContext) {
    const from = context.from;
    const shan = room.createVirtualCardByNone('shan', undefined, false);
    shan.custom.method = 1;
    return {
        selectors: {
            card: room.createChooseCard({
                step: 1,
                count: 1,
                selectable: from.getSelfCards(),
                filter(item, selected) {
                    return !!from
                        .getUpOrSideCards('mark.xc.jun')
                        ?.find((v) => v.suit === item.suit);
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
            prompt: '畅军：你可以将一张与“军”花色相同的牌当【闪】',
        },
    };
}

changjun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return changjun_shan_choose(room, context);
                },
            };
        },
        can_trigger(room, player, data) {
            if (this.isOwner(player) && data.is(sgs.DataType.NeedUseCardData)) {
                return (
                    data.from === player &&
                    data.has('shan') &&
                    player.hasMark('mark.changjun.canuse')
                );
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

changjun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedPlayCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return changjun_shan_choose(room, context);
                },
            };
        },
        can_trigger(room, player, data) {
            if (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedPlayCardData)
            ) {
                return (
                    data.from === player &&
                    data.has('shan') &&
                    player.hasMark('mark.changjun.canuse')
                );
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

function changjun_sha_choose(room: GameRoom, context: TriggerEffectContext) {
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
                    return !!from
                        .getUpOrSideCards('mark.xc.jun')
                        ?.find((v) => v.suit === item.suit);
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
            prompt: '畅军：你可以将一张与“军”花色相同的牌当【杀】',
        },
    };
}

changjun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return changjun_sha_choose(room, context);
                },
            };
        },
        can_trigger(room, player, data) {
            if (this.isOwner(player) && data.is(sgs.DataType.NeedUseCardData)) {
                return (
                    data.from === player &&
                    data.has('sha') &&
                    player.hasMark('mark.changjun.canuse')
                );
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

changjun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedPlayCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return changjun_sha_choose(room, context);
                },
            };
        },
        can_trigger(room, player, data) {
            if (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedPlayCardData)
            ) {
                return (
                    data.from === player &&
                    data.has('sha') &&
                    player.hasMark('mark.changjun.canuse')
                );
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

export const aibing = sgs.Skill({
    name: '1v1.xiangchong.aibing',
});

aibing.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.Death,
        can_trigger(room, player, data: DieEvent) {
            return this.isOwner(player) && data.player === player;
        },
        async cost(room, data, context) {
            const { from } = context;
            await room.addEffect('aibing.delay', from);
            return true;
        },
    })
);

export const aibing_delay = sgs.TriggerEffect({
    name: 'aibing.delay',
    trigger: EventTriggers.OnStaged,
    can_trigger(room, player, data: TurnEvent) {
        return this.isOwner(player) && data.player === player;
    },
    async choose(room, data, context) {
        const { from } = context;
        if (from.canUseCard({ name: 'sha' })) {
            return await room.preUseCard({
                from,
                card: room.createVirtualCardByNone('sha'),
                source: data,
                reason: this.name,
                reqOptions: {
                    canCancle: false,
                    prompt: `@aibing`,
                    thinkPrompt: this.name,
                },
                useNow: false,
            });
        }
    },
    async cost(room, data, context) {
        const use = context.choose as PreUseCardData;
        return await use.handleUse();
    },
    lifecycle: [
        {
            trigger: EventTriggers.OnStaged,
            async on_exec(room, data: TurnEvent) {
                if (data.player === this.player) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

xiangchong.addSkill(changjun);
xiangchong.addSkill(aibing);

sgs.loadTranslation({
    ['mark.xc.jun']: '军',
    ['@aibing']: '哀兵：你可以视为使用一张【杀】',
});

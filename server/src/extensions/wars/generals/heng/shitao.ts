import { GameCard } from '../../../../core/card/card';
import { CardColor, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DieEvent } from '../../../../core/event/types/event.die';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { ChangeEvent } from '../../../../core/event/types/event.state';
import { Gender } from '../../../../core/general/general.type';
import { GameRoom } from '../../../../core/room/room';
import {
    TriggerEffectContext,
    PriorityType,
    SkillTag,
} from '../../../../core/skill/skill.types';
import { reduce_yinyangyu } from '../../rules';

export const shitao = sgs.General({
    name: 'xl.shitao',
    kingdom: 'shu',
    hp: 2,
    gender: Gender.Male,
    isWars: true,
});

export const jiange = sgs.Skill({
    name: 'xl.shitao.jiange',
});

function jiange_choose(room: GameRoom, context: TriggerEffectContext) {
    const from = context.from;
    const sha = room.createVirtualCardByNone('sha', undefined, false);
    sha.custom.method = 1;
    return {
        selectors: {
            card: room.createChooseCard({
                step: 1,
                count: 1,
                selectable: from.getSelfCards(),
                filter(item, selected) {
                    return item.type !== CardType.Basic;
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
            prompt: '剑歌：你可以将一张非基本牌当【杀】',
        },
    };
}

jiange.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return jiange_choose(room, context);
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

jiange.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedPlayCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return jiange_choose(room, context);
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

export const qianxue = sgs.Skill({
    name: 'xl.shitao.qianxue',
});

qianxue.addEffect(
    sgs.copy(reduce_yinyangyu, {
        tag: [SkillTag.Head, SkillTag.Secret],
    })
);

qianxue.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Head],
        auto_log: 1,
        trigger: EventTriggers.TurnEnd,
        can_trigger(room, player, data) {
            if (
                this.isOwner(player) &&
                (this.getData<number>(this.name) ?? 0) > 0
            ) {
                const drops = room.getHistorys(
                    sgs.DataType.MoveCardEvent,
                    (v) =>
                        v.filter(
                            (d, c) =>
                                d.toArea === room.discardArea &&
                                c.area === room.discardArea
                        ).length > 0,
                    room.currentTurn
                );
                return drops.length > 0;
            }
        },
        context(room, player, data) {
            const cards: GameCard[] = [];
            room.getPeriodHistory(room.currentTurn).forEach((v) => {
                if (v.data.is(sgs.DataType.MoveCardEvent)) {
                    v.data.move_datas.forEach((d) => {
                        if (d.toArea === room.discardArea) {
                            d.cards.forEach((c) => {
                                if (c.area === room.discardArea) {
                                    cards.push(c);
                                }
                            });
                        }
                    });
                }
            });
            return {
                count: this.getData<number>(this.name) ?? 0,
                cards,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const cards = context.cards;
                    const count = context.count;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: Math.min(cards.length, count),
                                selectable: cards,
                                filter(item, selected) {
                                    if (
                                        cards.find(
                                            (v) =>
                                                v.type !== CardType.Basic &&
                                                !selected.includes(v)
                                        )
                                    ) {
                                        return item.type !== CardType.Basic;
                                    }
                                    return true;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `潜学：你可以获得${count}张本回合进入弃牌堆的牌（优先非基本牌）`,
                            thinkPrompt: `潜学`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.obtainCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        lifecycle: [
            {
                trigger: EventTriggers.MoveCardAfter1,
                priority: 'before',
                async on_exec(room, data: MoveCardEvent) {
                    if (this.player) {
                        data.filter((d, c) => {
                            if (
                                d.fromArea === this.player.handArea &&
                                this.player.handArea.count === 0 &&
                                !this.getData(`${this.name}.hand`)
                            ) {
                                this.setData(`${this.name}.hand`, true);
                                this.setData(
                                    this.name,
                                    (this.getData<number>(this.name) ?? 0) + 1
                                );
                                return true;
                            }
                            if (
                                d.fromArea === this.player.equipArea &&
                                this.player.equipArea.count === 0 &&
                                !this.getData(`${this.name}.equip`)
                            ) {
                                this.setData(`${this.name}.equip`, true);
                                this.setData(
                                    this.name,
                                    (this.getData<number>(this.name) ?? 0) + 1
                                );
                                return true;
                            }
                            if (
                                d.fromArea === this.player.judgeArea &&
                                this.player.judgeArea.count === 0 &&
                                !this.getData(`${this.name}.judge`)
                            ) {
                                this.setData(`${this.name}.judge`, true);
                                this.setData(
                                    this.name,
                                    (this.getData<number>(this.name) ?? 0) + 1
                                );
                                return true;
                            }
                            return false;
                        });
                    }
                },
            },
            {
                trigger: EventTriggers.TurnEnded,
                priority: 'before',
                async on_exec(room, data: MoveCardEvent) {
                    this.removeData(`${this.name}.hand`);
                    this.removeData(`${this.name}.equip`);
                    this.removeData(`${this.name}.judge`);
                    this.removeData(this.name);
                },
            },
        ],
    })
);

export const zhuhu = sgs.Skill({
    name: 'xl.shitao.zhuhu',
});

zhuhu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.StateChanged,
        can_trigger(room, player, data: ChangeEvent) {
            return (
                this.isOwner(player) &&
                this.skill &&
                this.skill.sourceGeneral &&
                data.is(sgs.DataType.ChangeEvent) &&
                data.player &&
                data.is_change_deputy &&
                room.sameAsKingdom(player, data.player)
            );
        },
        async effect(room, data, context) {
            const { from } = context;
            if (this.skill.sourceGeneral === from.head) {
                await room.swapGeneral(
                    [from, from],
                    [from.head, from.deputy],
                    data,
                    this.name
                );
            }
            if (this.skill.sourceGeneral === from.deputy) {
                await room.chain({
                    player: from,
                    to_state: false,
                    source: data,
                    reason: this.name,
                });
            }
            await room.change({
                player: from,
                general: 'deputy',
                source: data,
                reason: this.name,
            });
        },
    })
);

zhuhu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.Deathed,
        can_trigger(room, player, data: DieEvent) {
            return (
                this.isOwner(player) &&
                this.skill &&
                this.skill.sourceGeneral &&
                data.player !== player &&
                room.sameAsKingdom(player, data.player)
            );
        },
        async effect(room, data, context) {
            const { from } = context;
            if (this.skill.sourceGeneral === from.head) {
                const from_general = from.head;
                const target_general = from.deputy;
                await room.swapGeneral(
                    [from, from],
                    [from_general, target_general],
                    data,
                    this.name
                );
            }
            if (this.skill.sourceGeneral === from.deputy) {
                await room.chain({
                    player: from,
                    to_state: false,
                    source: data,
                    reason: this.name,
                });
            }
            await room.change({
                player: from,
                general: 'deputy',
                source: data,
                reason: this.name,
            });
        },
    })
);

shitao.addSkill(jiange);
shitao.addSkill(qianxue);
shitao.addSkill(zhuhu);

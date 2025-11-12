import { CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import {
    NeedUseCardData,
    UseCardEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag } from '../../../../core/skill/skill.types';

export const dongzhuo = sgs.General({
    name: 'dongzhuo',
    kingdom: 'qun',
    hp: 8,
    gender: Gender.Male,
    lord: true,
});

export const jiuchi = sgs.Skill({
    name: 'dongzhuo.jiuchi',
});

jiuchi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const use_jiu = context.canuses.find(
                        (v) => v.name === 'jiu'
                    );
                    const jiu = room.createVirtualCardByNone(
                        'jiu',
                        undefined,
                        false
                    );
                    jiu.custom.method = use_jiu.method ?? 1;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return item.suit === CardSuit.Spade;
                                },
                                onChange(type, item) {
                                    if (type === 'add') jiu.addSubCard(item);
                                    if (type === 'remove') jiu.delSubCard(item);
                                    this._use_or_play_vcard = jiu;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '酒池：你可以将一张黑桃牌当【酒】使用',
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
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedUseCardData) &&
                data.from === player &&
                data.has('jiu', 0)
            );
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

export const roulin = sgs.Skill({
    name: 'dongzhuo.roulin',
});

roulin.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                player === data.from &&
                data.card &&
                data.card.name === 'sha' &&
                data.current.target.gender === Gender.Female
            );
        },
        async cost(room, data: UseCardEvent, context) {
            data.current.wushuang.push(data.from);
            return true;
        },
    })
);

roulin.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.BecomeTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.from &&
                data.from.gender === Gender.Female &&
                data.card &&
                data.card.name === 'sha' &&
                data.current.target === player
            );
        },
        async cost(room, data: UseCardEvent, context) {
            data.current.wushuang.push(data.from);
            return true;
        },
    })
);

export const benghuai = sgs.Skill({
    name: 'dongzhuo.benghuai',
});

benghuai.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                !!room.playerAlives.find(
                    (v) => v !== player && v.inthp < player.inthp
                )
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: context.handles,
                            }),
                        },
                        options: {
                            canCancle: false,
                            prompt: '崩坏：请选择一项',
                            showMainButtons: false,
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const { from } = context;
            const losehp = room.createEventData(sgs.DataType.LoseHpEvent, {
                player: from,
                source: data,
                reason: this.name,
            });
            const reducemax = room.createEventData(
                sgs.DataType.ChangeMaxHpEvent,
                {
                    player: from,
                    number: -1,
                    source: data,
                    reason: this.name,
                }
            );
            const handles: string[] = [];
            handles.push(`${losehp.check() ? '' : '!'}benghuai.losehp`);
            handles.push(`${reducemax.check() ? '' : '!'}benghuai.reduce`);
            context.handles = handles;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = room.getResult(req, 'option').result as string[];
            if (result.includes('benghuai.losehp')) {
                await room.losehp(losehp);
            }
            if (result.includes('benghuai.reduce')) {
                await room.changeMaxHp(reducemax);
            }
        },
    })
);

export const baonue = sgs.Skill({
    name: '~dongzhuo.baonue',
});

baonue.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.CauseDamaged,
        can_trigger(room, player, data: DamageEvent) {
            return (
                this.isOwner(player) &&
                data.from !== player &&
                data.from.kingdom === 'qun'
            );
        },
        async choose(room, data: DamageEvent, context) {
            return await room.chooseYesOrNo(data.from, {
                prompt: '@baonue',
                thinkPrompt: this.name,
            });
        },
        async cost(room, data: DamageEvent, context) {
            return await room.judge({
                player: data.from,
                isSucc(result) {
                    return result.suit === CardSuit.Spade;
                },
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const judge = context.cost as JudgeEvent;
            if (judge.success) {
                await room.recoverhp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

dongzhuo.addSkill(jiuchi);
dongzhuo.addSkill(roulin);
dongzhuo.addSkill(benghuai);
dongzhuo.addSkill(baonue);

sgs.loadTranslation({
    ['@baonue']: '暴虐：是否进行判定',
});

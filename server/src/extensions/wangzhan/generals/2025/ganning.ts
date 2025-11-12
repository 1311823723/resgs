import { CardColor, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType } from '../../../../core/skill/skill.types';

export const ganning = sgs.General({
    name: 'wz.ganning',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const qixi = sgs.Skill({
    name: 'wz.ganning.qixi',
});

qixi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const chai = room.createVirtualCardByNone(
                        'guohechaiqiao',
                        undefined,
                        false
                    );
                    chai.custom.method = 1;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return item.color === CardColor.Black;
                                },
                                onChange(type, item) {
                                    if (type === 'add') chai.addSubCard(item);
                                    if (type === 'remove')
                                        chai.delSubCard(item);
                                    chai.set();
                                    this._use_or_play_vcard = chai;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '奇袭，你可以将一张黑色牌当【过河拆桥】使用',
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            if (this.isOwner(player) && data.is(sgs.DataType.NeedUseCardData)) {
                return data.from === player && data.has('guohechaiqiao');
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

export const fenwei = sgs.Skill({
    name: 'wz.ganning.fenwei',
});

fenwei.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.BecomeTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.isFirstTarget &&
                data.targetCount > 1 &&
                data.card &&
                data.card.type === CardType.Scroll
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: data.targets,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const targets = context.targets;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: [1, -1],
                                selectable: targets,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `奋威：你可以令任意个目标失效`,
                            thinkPrompt: '奋威',
                        },
                    };
                },
            };
        },
        async cost(room, data: UseCardEvent, context) {
            const { from, targets } = context;
            await data.invalidTargets(targets);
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

ganning.addSkill(qixi);
ganning.addSkill(fenwei);

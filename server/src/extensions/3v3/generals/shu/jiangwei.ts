import { GameCard } from '../../../../core/card/card';
import { CardColor, CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import {
    WindowItemDatas,
    MoveCardReason,
} from '../../../../core/room/room.types';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const jiangwei = sgs.General({
    name: '3v3.jiangwei',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const tiaoxin = sgs.copySkillWith('ex.jiangwei.tiaoxin', {
    name: '3v3.jiangwei.tiaoxin',
});

export const zhiji = sgs.Skill({
    name: '3v3.jiangwei.zhiji',
});

zhiji.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Awake],
        auto_log: 1,
        trigger: [
            EventTriggers.ReadyPhaseStarted,
            EventTriggers.EndPhaseStarted,
        ],
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        awakeCondition(room, player, data) {
            return !player.hasHandCards();
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const options = ['awake.draw', 'awake.recover'];
                    const draw = room.createEventData(
                        sgs.DataType.DrawCardsData,
                        {
                            player: from,
                            count: 2,
                            reason: this.name,
                            source: undefined,
                        }
                    );
                    if (!draw.check()) options[0] = '!' + options[0];
                    const recover = room.createEventData(
                        sgs.DataType.RecoverHpEvent,
                        {
                            player: from,
                            number: 1,
                            reason: this.name,
                            source: undefined,
                        }
                    );
                    if (!recover.check()) options[1] = '!' + options[1];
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
                            prompt: `志继，请选择一项`,
                            thinkPrompt: `志继`,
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
            const result = room.getResult(req, 'option').result as string[];
            if (result.includes('awake.draw')) {
                return await room.drawCards({
                    player: from,
                    count: 2,
                    source: data,
                    reason: this.name,
                });
            }
            if (result.includes('awake.recover')) {
                return await room.recoverhp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.changeMaxHp({
                player: from,
                number: -1,
                source: data,
                reason: this.name,
            });
            await room.addSkill('3v3.jiangwei.guanxing', from, {
                source: this.name,
                showui: 'default',
            });
        },
    })
);

export const guanxing = sgs.copySkillWith('3v3.zhugeliang.guanxing', {
    name: '3v3.jiangwei.guanxing',
});

jiangwei.addSkill(tiaoxin);
jiangwei.addSkill(zhiji);
jiangwei.addSkill(guanxing, true);

import { VirtualCardData, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { NeedPlayCardData } from '../../../../core/event/types/event.play';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import {
    NeedUseCardData,
    PreUseCardData,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const liubei = sgs.General({
    name: '3v3.liubei',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
    lord: true,
});

export const rende = sgs.copySkillWith('ex.liubei.rende', {
    name: '3v3.liubei.rende',
});

export const jijiang = sgs.Skill({
    name: '3v3.liubei.jijiang',
});

jijiang.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.ZhuShuai],
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.PlayPhaseProceeding,
        auto_directline: 1,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const sha = room.createVirtualCardByNone(
                        'sha',
                        undefined,
                        false
                    );
                    sha.custom.method = 1;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return from.canUseCard(
                                        sha.vdata,
                                        [item],
                                        '3v3.liubei.jijiang',
                                        {
                                            excluesCardDistanceLimit: true,
                                        },
                                        selected
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '激将，你可以选择一名敌方角色，若你的前锋打出一张杀，则视为你对其视为使用一张【杀】',
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.getSelfCampPlayers().length > 1 &&
                player.canUseCard({ name: 'sha' }, undefined, this.name)
            );
        },
        async effect(room, data, context) {
            const { from, targets } = context;
            const players = from.getSelfCampPlayers().filter((v) => v !== from);
            room.sortResponse(players);
            if (players.length) {
                for (const player of players) {
                    const play = await room.needPlayCard({
                        from: player,
                        cards: ['sha'],
                        source: data,
                        reason: this.name,
                        notMoveHandle: true,
                        reqOptions: {
                            canCancle: true,
                            prompt: `@jijiang`,
                            thinkPrompt: `@@jijiang`,
                        },
                    });
                    if (play) {
                        const sha = room.createVirtualCardByNone('sha');
                        sha.custom.method = 1;
                        await room.usecard({
                            from,
                            targets,
                            card: sha,
                            noPlayDirectLine: true,
                            source: data,
                            reason: this.name,
                        });
                        break;
                    }
                }
            }
        },
    })
);

liubei.addSkill(rende);
liubei.addSkill(jijiang);

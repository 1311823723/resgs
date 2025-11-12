import { GameCard } from '../../../../core/card/card';
import { CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { GameRoom } from '../../../../core/room/room';
import {
    TriggerEffectContext,
    PriorityType,
    SkillTag,
} from '../../../../core/skill/skill.types';

export const zhenji = sgs.General({
    name: '3v3.zhenji',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Female,
});

export const qingguo = sgs.copySkillWith('zhenji.qingguo', {
    name: '3v3.zhenji.qingguo',
});

export const luoshen = sgs.copySkillWith('zhenji.luoshen', {
    name: '3v3.zhenji.luoshen',
});

export const jueshi = sgs.Skill({
    name: '3v3.zhenji.jueshi',
});

jueshi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.QianFeng],
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.JudgeResulted2,
        can_trigger(room, player, data: JudgeEvent) {
            return (
                this.isOwner(player) &&
                data.player === player &&
                data.result?.color === CardColor.Red &&
                data.reason === '3v3.zhenji.luoshen'
            );
        },
        async cost(room, data: JudgeEvent, context) {
            const { from } = context;
            return await room.obtainCards({
                player: from,
                cards: [data.card],
                source: data,
                reason: this.name,
            });
        },
    })
);

zhenji.addSkill(qingguo);
zhenji.addSkill(luoshen);
zhenji.addSkill(jueshi);

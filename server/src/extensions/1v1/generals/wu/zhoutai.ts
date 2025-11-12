import { CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { ReduceHpEvent } from '../../../../core/event/types/event.damage';
import { DieEvent } from '../../../../core/event/types/event.die';
import { RecoverHpEvent } from '../../../../core/event/types/event.hp';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag } from '../../../../core/skill/skill.types';

export const zhoutai = sgs.General({
    name: '1v1.zhoutai',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});
//①当你扣减体力后，若你的体力值不大于X，你可将牌堆顶的(X-Y+1)张牌置于武将牌上（均称为“创”）
// （X为你此次扣减的体力点数，Y=max{你的体力值,1}）▶若所有“创”点数均不同，你于此次扣减体力后之后不进行濒死流程。
// ◆在一个“你处于濒死状态时”的处理过程中，一名角色使用一张牌或一个技能进行响应，
// 若此次使用流程结束之后你的体力值为0且没有点数相同的“创”且没有能继续进行响应的角色，你终止此次濒死结算并存活。
// ◆失去〖不屈〗，系统须将此武将牌上的“创”置入弃牌堆，然后若你的体力值小于1，你进行濒死流程。
// ②当你回复1点体力后，若“创”数与你的体力之和大于1，你将一张“创”置入弃牌堆。
// ◆〖不屈②〗不会无效。

export const buqu = sgs.Skill({
    name: '1v1.zhoutai.buqu',
});

buqu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.ReduceHpAfter,
        can_trigger(room, player, data: ReduceHpEvent) {
            return (
                this.isOwner(player) &&
                data.player === player &&
                player.hp < data.number
            );
        },
        async cost(room, data: ReduceHpEvent, context) {
            const { from } = context;
            const cards = await room.getNCards(
                data.number - Math.max(from.hp, 1) + 1
            );
            await room.showCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
            await room.puto({
                player: from,
                cards,
                toArea: from.upArea,
                source: data,
                movetype: CardPut.Up,
                reason: this.name,
            });
            cards.forEach((v) => v.setMark(this.name, true));
            from.setMark(this.name, true, {
                visible: true,
                source: this.name,
                type: 'cards',
                areaId: from.upArea.areaId,
            });
            return true;
        },
        async effect(room, data, context) {
            const { from } = context;
            const cards = from.getUpOrSideCards(this.name);
            if (
                !cards.find((v1) =>
                    cards.find((v2) => v1 !== v2 && v1.number === v2.number)
                )
            ) {
                data.data.buqu = true;
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.onLose,
                async on_exec(room, data) {
                    const cards = this.player?.getUpOrSideCards(this.name);
                    if (cards) {
                        await room.puto({
                            player: this.player,
                            cards,
                            toArea: room.discardArea,
                            source: data,
                            movetype: CardPut.Up,
                            reason: this.name,
                        });
                        if (this.player.hp < 1) {
                            await this.room.dying({
                                player: this.player,
                                source: data,
                                reason: this.name,
                            });
                        }
                    }
                },
            },
            {
                trigger: EventTriggers.BeforeDeath,
                async on_exec(room, data: DieEvent) {
                    if (
                        data.reason === 'die_dying' &&
                        data.player === this.player &&
                        this.player.hp <= 0
                    ) {
                        const cards = this.player?.getUpOrSideCards(this.name);
                        if (
                            cards &&
                            !cards.find((v1) =>
                                cards.find(
                                    (v2) => v1 !== v2 && v1.number === v2.number
                                )
                            )
                        ) {
                            data.isEnd = true;
                            data.data.buqu = true;
                        }
                    }
                },
            },
        ],
    })
);

buqu.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Eternal],
        auto_log: 1,
        trigger: EventTriggers.RecoverHpAfter,
        can_trigger(room, player, data: RecoverHpEvent) {
            return (
                this.isOwner(player) &&
                data.player === player &&
                player.hasUpOrSideCards(this.name)
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const cards = from.getUpOrSideCards(this.name);
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: cards,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `不屈：请将一张“不屈”牌置入弃牌堆`,
                            thinkPrompt: this.name,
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
            return await room.puto({
                player: from,
                cards,
                toArea: room.discardArea,
                source: data,
                movetype: CardPut.Up,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            from.refreshMark = this.name;
        },
    })
);

zhoutai.addSkill(buqu);

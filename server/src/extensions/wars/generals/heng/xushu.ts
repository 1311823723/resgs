import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { ChangeEvent } from '../../../../core/event/types/event.state';
import { TurnEvent } from '../../../../core/event/types/event.turn';
import { PreUseCardData } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';
import { reduce_yinyangyu } from '../../rules';

export const xushu = sgs.General({
    name: 'xl.xushu',
    kingdom: 'shu',
    hp: 2,
    gender: Gender.Male,
    isWars: true,
});

export const zhuhai = sgs.Skill({
    name: 'xl.xushu.zhuhai',
});

zhuhai.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.TurnEnd,
        can_trigger(room, player, data: TurnEvent) {
            if (this.isOwner(player) && data.player !== player) {
                const damages = room.getHistorys(
                    sgs.DataType.DamageEvent,
                    (v) => v.from === data.player,
                    data
                );
                return damages.length > 0;
            }
        },
        getSelectors(room, context) {
            return {
                target_limit: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                excluesCardDistanceLimit: true,
                                filter(item, selected) {
                                    return selected.length === 0
                                        ? item === target
                                        : true;
                                },
                            }),
                        },
                    };
                },
            };
        },
        context(room, player, data: TurnEvent) {
            return {
                targets: [data.player],
            };
        },
        async choose(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            return await room.needUseCard({
                from,
                cards: [{ name: 'sha' }],
                targetSelector: {
                    selectorId: this.getSelectorName('target_limit'),
                    context,
                },
                reqOptions: {
                    canCancle: true,
                    prompt: {
                        text: `@zhuhai`,
                        values: [{ type: 'player', value: target.playerId }],
                    },
                    thinkPrompt: this.name,
                },
                source: data,
                reason: this.name,
                useNow: false,
            });
        },
        async cost(room, data, context) {
            const use = context.choose as PreUseCardData;
            return await use.handleUse();
        },
    })
);

export const pozhen = sgs.Skill({
    name: 'xl.xushu.pozhen',
});

pozhen.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.TurnStarted,
        can_trigger(room, player, data: TurnEvent) {
            return this.isOwner(player) && data.player !== player;
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const target = room.getPlayer(context.current);
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '破阵',
                                    timebar: room.responseTime,
                                    prompt: '破阵，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '破阵',
                        },
                    };
                },
            };
        },
        context(room, player, data: TurnEvent) {
            return {
                targets: [data.player],
            };
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            await room.addEffect('pozhen.delay', target);
            const players = new Set<GamePlayer>();
            players.add(target);
            //队列
            room.getQueue(target).forEach((v) => players.add(v));
            //围攻
            room.getSiege(target).forEach((v) => {
                if (v.from.includes(target)) {
                    v.from.forEach((p) => players.add(p));
                }
            });
            if (players.size > 1) {
                await room.chooseYesOrNo(
                    from,
                    {
                        prompt: '@pozhen',
                        thinkPrompt: this.name,
                    },
                    async () => {
                        const _players = room.sortResponse([...players]);
                        for (const player of _players) {
                            context.current = player.playerId;
                            if (!player.hasCanDropCards('he', from, 1))
                                continue;
                            const req = await room.doRequest({
                                player: from,
                                get_selectors: {
                                    selectorId: this.getSelectorName('choose'),
                                    context,
                                },
                            });
                            const cards = room.getResultCards(req);
                            await room.dropCards({
                                player: from,
                                cards,
                                source: data,
                                reason: this.name,
                            });
                        }
                    }
                );
            }
        },
    })
);

export const pozhen_delay = sgs.StateEffect({
    name: 'pozhen.delay',
    mark: ['mark.pozhen'],
    [StateEffectType.Prohibit_UseCard](from, card, target, reason) {
        return (
            this.isOwner(from) &&
            card &&
            card.subcards.length &&
            card.subcards.some((v) => v.area === from.handArea)
        );
    },
    [StateEffectType.Prohibit_PlayCard](from, card, reason) {
        return (
            this.isOwner(from) &&
            card &&
            card.subcards.length &&
            card.subcards.some((v) => v.area === from.handArea)
        );
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
    ],
});

export const jiancai = sgs.Skill({
    name: 'xl.xushu.jiancai',
});

jiancai.addEffect(
    sgs.copy(reduce_yinyangyu, {
        tag: [SkillTag.Deputy, SkillTag.Secret],
    })
);

jiancai.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Deputy],
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.InflictDamage3,
        can_trigger(room, player, data: DamageEvent) {
            return (
                this.isOwner(player) &&
                data.to &&
                data.number >= data.to.hp &&
                room.sameAsKingdom(data.to, player)
            );
        },
        async cost(room, data: DamageEvent, context) {
            data.number--;
            return true;
        },
        async effect(room, data: DamageEvent, context) {
            const { from } = context;
            await room.change({
                player: from,
                general: 'deputy',
                source: data,
                reason: this.name,
            });
        },
    })
);

jiancai.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Deputy],
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.StateChange,
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.ChangeEvent) &&
                data.is_change_deputy &&
                room.sameAsKingdom(player, data.player)
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const generals = room.getGenerals(context.generals);
                    return {
                        selectors: {
                            general: room.createChooseGeneral({
                                step: 1,
                                count: 1,
                                selectable: generals,
                                selecte_type: 'win',
                                windowOptions: {
                                    title: '荐才',
                                    timebar: room.responseTime,
                                    prompt: '荐才：请选择一张作为变更的武将牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data: ChangeEvent, context) {
            const generlas = [data.to_general];
            const kindoms = [
                this.player.kingdom,
                this.player.head?.kingdom,
                this.player.deputy?.kingdom,
            ];
            const kindom = kindoms.find(
                (v) => v && v !== 'none' && !v.includes('ye')
            );
            if (kindom) {
                generlas.push(
                    ...this.room.generalArea.get(
                        2,
                        sgs.DataType.General,
                        'random',
                        (v) =>
                            !generlas.includes(v) &&
                            (v.kingdom === kindom || v.kingdom2 === kindom)
                    )
                );
            }
            context.generals = room.getGeneralIds(generlas);
            const req = await room.doRequest({
                player: data.player,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const general = req.result.results.general.result.at(0);
            if (general) {
                data.to_general = general;
            }
            return true;
        },
    })
);

xushu.addSkill(zhuhai);
xushu.addSkill(pozhen);
xushu.addSkill(jiancai);

sgs.loadTranslation({
    ['@zhuhai']: '诛害：你可以对{0}使用一张无距离限制的【杀】',
    ['mark.pozhen']: '破阵',
    ['@pozhen']: '破阵：是否弃置该角色队列和参与围攻关系的角色的各一张牌',
});

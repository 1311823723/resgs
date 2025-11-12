import { CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';

export const xusheng = sgs.General({
    name: 'olex.xusheng',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const pojun = sgs.Skill({
    name: 'olex.xusheng.pojun',
});

pojun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card &&
                data.card.name === 'sha' &&
                data.from === player &&
                data.current &&
                data.current.target
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.current.target],
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: [1, target.hp],
                                selecte_type: 'rows',
                                selectable: target.getAreaCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '破军',
                                    timebar: room.responseTime,
                                    prompt: `破军：请选择至多${target.hp}张牌，扣置于其的武将牌旁`,
                                    buttons: ['confirm'],
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            const puto = await room.puto({
                player: target,
                cards,
                toArea: target.sideArea,
                puttype: CardPut.Down,
                source: data,
                reason: this.name,
            });
            cards.forEach((v) => v.setMark('mark.pojun', true));
            return puto;
        },
        async effect(room, data, context) {
            const {
                targets: [target],
            } = context;
            target.setMark('mark.pojun', true, {
                type: 'cards',
                visible: true,
                areaId: target.sideArea.areaId,
                source: this.name,
            });
            const effect = await room.addEffect(
                'olex.xusheng.pojun.delay',
                target
            );
            effect.setData('data', room.currentTurn);
        },
    })
);

export const pojun_delay = sgs.TriggerEffect({
    name: 'olex.xusheng.pojun.delay',
    trigger: EventTriggers.TurnEnd,
    can_trigger(room, player, data) {
        return (
            this.isOwner(player) &&
            this.getData('data') === data &&
            player.hasUpOrSideCards('mark.pojun')
        );
    },
    async cost(room, data, context) {
        const { from } = context;
        const cards = from.getUpOrSideCards('mark.pojun');
        return await room.obtainCards({
            player: from,
            cards,
            source: data,
            reason: this.name,
        });
    },
    async effect(room, data, context) {
        const { from } = context;
        from.removeMark('mark.pojun');
        await this.removeSelf();
    },
});

pojun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.CauseDamage1,
        can_trigger(room, player, data: DamageEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.reason === 'sha' &&
                data.to &&
                data.to.getHandCards().length <= player.getHandCards().length &&
                data.to.getEquipCards().length <= player.getEquipCards().length
            );
        },
        async cost(room, data: DamageEvent, context) {
            data.number++;
            return true;
        },
    })
);

xusheng.addSkill(pojun);

sgs.loadTranslation({
    ['mark.pojun']: '破军',
});

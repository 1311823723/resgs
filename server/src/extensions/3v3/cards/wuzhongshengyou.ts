import { CardType, CardSubType } from '../../../core/card/card.types';
import { EventTriggers } from '../../../core/event/triggers';
import { UseCardEvent } from '../../../core/event/types/event.use';

export const wuzhongshengyou_3v3 = sgs.CardUse({
    name: 'wuzhongshengyou_3v3',
    method: 1,
    trigger: EventTriggers.PlayPhaseProceeding,
    target(room, from, card) {
        return room.createChoosePlayer({
            count: 1,
            filter(item, selected) {
                return from === item;
            },
            auto: true,
        });
    },
    async effect(room, target, data: UseCardEvent) {
        const { from, current } = data;
        await room.drawCards({
            player: current.target,
            count:
                2 +
                (from.getSelfCampPlayers().length <
                from.getOhterCampPlayers().length
                    ? 1
                    : 0),
            source: data,
            reason: this.name,
        });
    },
});

sgs.setCardData('wuzhongshengyou_3v3', {
    type: CardType.Scroll,
    subtype: CardSubType.InstantScroll,
    length: 4,
    rhyme: 'ou',
    url: 'wuzhongshengyou',
    audio: 'wuzhongshengyou',
});

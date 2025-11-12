import { GameCardData } from './card/card.types';
import { GeneralData } from './general/general.type';

export class Package {
    constructor(
        public readonly name: string,
        public readonly icon_url: string,
        public readonly source: string = ''
    ) {}

    /** 所有游戏牌 */
    public readonly cards: GameCardData[] = [];
    /** 所有武将牌 */
    public readonly generals: GeneralData[] = [];
    /** 主体为其他包的武将牌 */
    public readonly otherGenerals: string[] = [];

    /** 增加游戏牌 */
    addGameCards(cards: GameCardData[]) {
        cards.forEach((v) => {
            v.package = this.name;
            this.cards.push(v);
        });
    }

    /** 增加武将牌 */
    addGenerals(generals: (string | GeneralData)[]) {
        generals.forEach((v) => {
            if (!v) return;
            if (typeof v === 'string') {
                this.generals.push(v as any);
            } else {
                v.package.push(this.name);
                this.generals.push(v);
            }
        });
    }

    addOtherGenerals(generals: string[]) {
        this.otherGenerals.push(...generals);
    }
}

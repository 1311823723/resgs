const { regClass } = Laya;
import { CardSuit, CardColor } from '../core/card/card.types';
import { UICard } from './UICard';
import { UICardsDialogBase } from './UICardsDialog.generated';

@regClass()
export class UICardsDialog extends UICardsDialogBase {
    //游戏牌
    public cards_pkg_name: string[] = [];
    public cards_pkgs_translation: string[] = [];
    public cards_currentValue: string;
    public cards_pool: string[] = [];
    public cards_count = 0;

    public pageMode: 'edit' | 'preview';

    onAwake(): void {
        this.cards_pkgs.on(Laya.Event.CHANGED, this, () => {
            this.cards_selected.selected = this.cards_pool.includes(
                this.cards_pkgs.value
            );
        });
        this.cards_selected.on(Laya.Event.CHANGED, this, () => {
            if (!this.cards_pkgs.value) return;
            if (this.cards_selected.selected) {
                if (!this.cards_pool.includes(this.cards_pkgs.value)) {
                    this.cards_pool.push(this.cards_pkgs.value);
                    const pkg = sgs.getPackage(this.cards_pkgs.value);
                    if (pkg) {
                        this.cards_count += pkg.cards.length;
                    }
                }
            } else {
                if (this.cards_pool.includes(this.cards_pkgs.value)) {
                    lodash.remove(
                        this.cards_pool,
                        (v) => v === this.cards_pkgs.value
                    );
                    const pkg = sgs.getPackage(this.cards_pkgs.value);
                    if (pkg) {
                        this.cards_count -= pkg.cards.length;
                    }
                }
            }
            this.onCardRender();
        });

        this.cards_ispack.on(Laya.Event.CHANGED, this, this.onCardRender);
    }

    init(pkgs: string[], mode: 'edit' | 'preview' = 'edit') {
        this.pageMode = mode;
        this.cards_pool.length = 0;
        this.cards_pkg_name.length = 0;
        this.cards_pkgs_translation.length = 0;
        this.cards_count = 0;
        this.cards_currentValue = '';
        this.cards_selected.visible =
            this.cards_pkgs.visible =
            this.cards_packs.visible =
                mode === 'edit';
        if (mode === 'edit') {
            pkgs.forEach((v) => {
                if (!v) return;
                if (!this.cards_pkg_name.includes(v)) {
                    this.cards_pkg_name.push(v);
                    this.cards_pkgs_translation.push(sgs.getTranslation(v));
                }
            });
            this.cards_pkgs.items = this.cards_pkgs_translation;
            this.cards_pkgs.values = this.cards_pkg_name;
            this.cards_pkgs.title = '请选择扩展包';
            this.onCardRender();
        } else {
            this.cards_pool = pkgs;
            this.onCardRender();
        }
    }

    onCardRender() {
        this.cards.children.forEach((v) => v.destroy());
        this.cards.removeChildren();
        this.cards_count = 0;
        this.cards_pool.forEach((v) => {
            const pkg = sgs.getPackage(v);
            if (!pkg) return;
            this.cards_count += pkg.cards.length;
            if (this.cards_ispack.selected) {
                const ui = UICard.createCard(
                    {
                        id: '',
                        name:
                            pkg.name.substring(0, 4) === 'Wars'
                                ? 'backwars'
                                : 'back',
                        suit: CardSuit.None,
                        color: CardColor.None,
                        number: 0,
                        attr: [],
                        subcards: [],
                        custom: {},
                    },
                    true
                );
                ui.setLabel(`${sgs.getTranslation(v)}\n${pkg.cards.length}张`);
                this.cards.addChild(ui);
            } else {
                pkg.cards.forEach((card) => {
                    const ui = UICard.createCard(
                        {
                            id: '',
                            name: card.name,
                            suit: card.suit,
                            color: sgs.utils.getColorBySuit(card.suit),
                            number: card.number,
                            attr: card.attr.slice(),
                            subcards: [],
                            custom: {},
                        },
                        true
                    );
                    ui.setLabel(sgs.getTranslation(v));
                    this.cards.addChild(ui);
                });
            }
        });
        this.cards_selecteds
            .setVar('count', this.cards_count)
            .setVar('extensions', this.cards_pool.length);
    }
}

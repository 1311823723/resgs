const { regClass } = Laya;
import { S } from '../singleton';
import { KelePanel } from './KelePanel';
import { KeleLayout, PackAction } from '../extensions/diy/packs';
import { UIGeneralAvatar } from './UIGeneralAvatar';
import { UIGeneralsPoolDialogBase } from './UIGeneralsPoolDialog.generated';

@regClass()
export class UIGeneralsPoolDialog extends UIGeneralsPoolDialogBase {
    public generals_pkg_name: string[] = [];
    public generals_pkg_translation: string[] = [];
    public generals_pkg_name2sub: { [key: string]: string[] } = {};
    public generals_currentValue: string;
    public generals_pool: string[] = [];

    public pageMode: 'edit' | 'preview';
    private kelePanel?: KelePanel;

    showKele(layout: KeleLayout, generals: string[], action?: (a: PackAction) => void, refresh = false) {
        if (!this.kelePanel && refresh) return;
        if (!this.kelePanel) {
            this.generals.parent.visible = false;
            this.kelePanel = new KelePanel();
            this.addChild(this.kelePanel);
        }
        this.kelePanel.set(layout, generals, action);
    }

    clearKele() {
        if (!this.kelePanel) return;
        this.kelePanel.dispose();
        this.kelePanel = undefined;
        this.generals.parent.visible = true;
    }

    onDisable() {
        this.clearKele();
    }

    onAwake(): void {
        this.btn_generals_selectedAll.on(Laya.Event.CLICK, () => {
            this.generals.children.forEach((v: UIGeneralAvatar) => {
                if (v instanceof UIGeneralAvatar) {
                    if (!this.generals_pool.includes(v.data_name)) {
                        this.generals_pool.push(v.data_name);
                        v.setEnable(this.generals_pool.includes(v.data_name));
                    }
                }
                this.renderGeneralsPoolCount();
            });
        });
        this.generals_pkgs.on(Laya.Event.CHANGED, this, this.onGeneralRender);
    }

    init(
        packs: string[],
        mode: 'edit' | 'preview' = 'edit',
        generals: string[] = []
    ) {
        this.clearKele();
        this.pageMode = mode;
        this.generals_pool.length = 0;
        this.generals_pkg_name.length = 0;
        this.generals_pkg_translation.length = 0;
        this.generals_pkg_name2sub = {};
        this.generals_currentValue = '';
        this.btn_generals_selectedAll.visible =
            this.generals_packs.visible =
            this.generals_pkgs.visible =
            this.generals_tips.visible =
                mode === 'edit';
        this.generals_pool = generals;
        if (mode === 'edit') {
            packs.forEach((v) => {
                if (!v) return;
                const pkg = v.split('.');
                const name = pkg.length > 1 ? pkg[0] : v;
                if (this.generals_pkg_name.includes(name)) {
                    this.generals_pkg_name2sub[name].push(v);
                } else {
                    this.generals_pkg_name.push(name);
                    this.generals_pkg_translation.push(
                        sgs.getTranslation(name)
                    );
                    this.generals_pkg_name2sub[name] = [v];
                }
            });
            this.generals_pkgs.items = this.generals_pkg_translation;
            this.generals_pkgs.values = this.generals_pkg_name;
            this.generals_pkgs.title = '请选择扩展包';
            this.generals.removeChildren();
        } else {
            this.generals_pkg_name.push('preview');
            this.generals_pkg_translation.push('武将预览');
            this.generals_pkg_name2sub['preview'] = [];
            generals.forEach((v) => {
                const general = sgs.generals.get(v);
                if (!general) return;
                const pkg = general.package?.at(0);
                if (!pkg) return;
                if (this.generals_pkg_name2sub['preview'].includes(pkg)) return;
                this.generals_pkg_name2sub['preview'].push(pkg);
            });
            this.generals_pkgs.items = this.generals_pkg_translation;
            this.generals_pkgs.values = this.generals_pkg_name;
            this.generals_pkgs.value = 'preview';
            this.onGeneralRender();
        }
        this.renderGeneralsPoolCount();
    }

    onGeneralRender() {
        if (this.generals_pkgs.value !== this.generals_currentValue) {
            const value = this.generals_pkgs.value;
            this.generals_currentValue = value;
            this.generals.children.forEach((v) => v.destroy());
            this.generals.removeChildren();
            const pkgs = this.generals_pkg_name2sub[value];
            console.log(pkgs);
            if (pkgs) {
                pkgs.forEach((v) => {
                    const pkg = sgs.getPackage(v);
                    if (!pkg) return;
                    const txt = Laya.Pool.getItemByClass(
                        'ui.general.pack.pool',
                        Laya.GTextField
                    );
                    txt.font = 'resources/font/FZLBGBK.ttf';
                    txt.fontSize = 25;
                    txt.color = '#ffffff';
                    txt.bold = true;
                    txt.ubb = true;
                    txt.text = `${sgs.getTranslation(v)}`;
                    txt.size(1080, 30);
                    txt.offAll(Laya.Event.CLICK);
                    if (this.pageMode === 'edit') {
                        txt.on(Laya.Event.CLICK, () => {
                            let selected = this.generals_pool.includes(
                                pkg.generals.at(0)?.name
                            );
                            pkg.generals.forEach((general) => {
                                if (selected) {
                                    if (
                                        this.generals_pool.includes(
                                            general.name
                                        )
                                    ) {
                                        lodash.remove(
                                            this.generals_pool,
                                            (g) => g === general.name
                                        );
                                    }
                                } else {
                                    if (
                                        !this.generals_pool.includes(
                                            general.name
                                        )
                                    ) {
                                        this.generals_pool.push(general.name);
                                    }
                                }
                            });
                            this.generals.children.forEach(
                                (v: UIGeneralAvatar) => {
                                    if (v instanceof UIGeneralAvatar) {
                                        v.setEnable(
                                            this.generals_pool.includes(
                                                v.data_name
                                            )
                                        );
                                    }
                                }
                            );
                            this.renderGeneralsPoolCount();
                        });
                    }
                    this.generals.addChild(txt);
                    pkg.generals.forEach((general) => {
                        if (
                            this.pageMode === 'preview' &&
                            !this.generals_pool.includes(general.name)
                        ) {
                            return;
                        }
                        const ui = UIGeneralAvatar.create(general);
                        ui.setEnable(this.generals_pool.includes(general.name));
                        this.generals.addChild(ui);
                        ui.selected.visible = this.pageMode === 'edit';
                        ui.bindTapAvatar(() => {
                            S.ui.general_dialog.content.set(general);
                            S.ui.general_dialog.show();
                        });
                        if (this.pageMode === 'edit') {
                            ui.bindTapSelected(() => {
                                if (this.generals_pool.includes(general.name)) {
                                    lodash.remove(
                                        this.generals_pool,
                                        (g) => g === general.name
                                    );
                                } else {
                                    this.generals_pool.push(general.name);
                                }
                                ui.setEnable(
                                    this.generals_pool.includes(general.name)
                                );
                                this.renderGeneralsPoolCount();
                            }, this);
                        }
                    });
                });
            }
        }
    }

    renderGeneralsPoolCount() {
        this.generals_selecteds.setVar('count', this.generals_pool.length);
    }
}

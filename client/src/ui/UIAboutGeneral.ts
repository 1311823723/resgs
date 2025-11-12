const { regClass } = Laya;
import { ServerConfig } from '../config';
import { General } from '../core/general/general';
import { ScenesEnum } from '../enums';
import { S } from '../singleton';
import { UIAboutGeneralBase } from './UIAboutGeneral.generated';
import { UICard } from './UICard';
import { UIInfoItem } from './UIInfoItem';
import { UIOptionButton } from './UIOptionButton';
import { UISkillAudio } from './UISkillAudio';

@regClass()
export class UIAboutGeneral extends UIAboutGeneralBase {
    public pkg_name: string[] = [];
    public pkgs_translation: string[] = [];
    public pkg_name2sub: { [key: string]: string[] } = {};
    public currentValue: string;

    onAwake(): void {
        sgs.packages.forEach((v) => {
            if (v.generals.length && !v.generals.every((g) => g.hidden)) {
                const pkg = v.name.split('.');
                const name = pkg.length > 1 ? pkg[0] : v.name;
                if (this.pkg_name.includes(name)) {
                    this.pkg_name2sub[name].push(v.name);
                } else {
                    this.pkg_name.push(name);
                    this.pkgs_translation.push(sgs.getTranslation(name));
                    this.pkg_name2sub[name] = [v.name];
                }
            }
        });
        this.pkgs.items = this.pkgs_translation;
        this.pkgs.values = this.pkg_name;
        this.pkgs.title = '请选择扩展包';
        this.pkgs.on(Laya.Event.CHANGED, this, this.onRender);

        this.back.on(Laya.Event.CLICK, this, () => {
            S.ui.closeScene(ScenesEnum.AboutGeneral);
        });
    }

    onRender() {
        if (this.pkgs.value !== this.currentValue) {
            const value = this.pkgs.value;
            this.currentValue = value;
            this.generals.children.forEach((v) => v.destroy());
            this.generals.removeChildren();
            const pkgs = this.pkg_name2sub[value];
            if (pkgs) {
                pkgs.forEach((v) => {
                    const pkg = sgs.getPackage(v);
                    if (!pkg) return;
                    const txt = Laya.Pool.getItemByClass(
                        'ui.general.pack',
                        Laya.GTextField
                    );
                    txt.font = 'resources/font/FZLBGBK.ttf';
                    txt.fontSize = 40;
                    txt.color = '#ffffff';
                    txt.bold = true;
                    txt.ubb = true;
                    txt.text = `[img]${ServerConfig.res_url}/image/icon/${
                        pkg.icon_url
                    }.png[/img]${sgs.getTranslation(v)}`;
                    txt.size(1827, 55);
                    this.generals.addChild(txt);
                    pkg.generals.forEach((general) => {
                        const ui = UICard.createGeneral(
                            new General(undefined, general),
                            true
                        );
                        this.generals.addChild(ui);
                        ui.on(Laya.Event.CLICK, () => {
                            this.showInfo(ui.general);
                        });
                    });
                });
            }
        }
    }

    showInfo(general: General) {
        S.ui.general_dialog.content.set(general);
        S.ui.general_dialog.show();
    }
}

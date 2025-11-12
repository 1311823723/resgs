const { regClass } = Laya;
import { ServerConfig } from '../config';
import { General } from '../core/general/general';
import { GeneralData } from '../core/general/general.type';
import { S } from '../singleton';
import { UIGeneralInfoDialogBase } from './UIGeneralInfoDialog.generated';
import { UISkillAudio } from './UISkillAudio';

@regClass()
export class UIGeneralInfoDialog extends UIGeneralInfoDialogBase {
    public general: General | GeneralData;
    public translation_type = 1;

    onAwake(): void {
        this.ttype.on(Laya.Event.CLICK, () => {
            this.translation_type = this.translation_type === 1 ? 2 : 1;
            this.ttype.title =
                this.translation_type === 1 ? '标准描述' : '规则描述';
            this.set(this.general);
        });

        this.set_avatar.on(Laya.Event.CLICK, () => {
            // console.log(this.card.general_image.texture.url);
            S.client.updateAvatar(this.card.general_image.texture.url);
        });
    }

    public set(general: General | GeneralData) {
        if (!general) return;
        this.general = general;
        //武将名
        const prefix = sgs.getTranslation(`@prefix:${general.id}`);
        const prefix_text = prefix.includes('@prefix:') ? '' : prefix;
        const trueName = general.name.split('.').at(-1);
        this.txt
            .setVar('prefix', prefix_text)
            .setVar('name', sgs.getTranslation(trueName));
        this.card.setGeneral(general);
        this.info_list.children.forEach((v) => v.destroy());
        this.info_list.removeChildren();
        this.infos
            .setVar('id', sgs.getTranslation(`@id:${general.id}`) ?? '0')
            .setVar(
                'title',
                sgs.getTranslation(`@title:${general.id}`) ?? '暂无'
            )
            .setVar(
                'designer',
                sgs.getTranslation(`@designer:${general.id}`) ?? '三国杀'
            )
            .setVar(
                'painter',
                sgs.getTranslation(`@painter:${general.id}`) ?? '三国杀'
            )
            .setVar('cv', sgs.getTranslation(`@cv:${general.id}`) ?? '三国杀')
            .setVar(
                'script',
                sgs.getTranslation(`@script:${general.id}`) ?? '归零'
            );
        this.g_enable.visible = !general.enable;
        if (general.isWars) {
            const zlbh = sgs.getTranslation(`@rs:${general.id}`);
            this.g_zhulianbihe.text = `珠联璧合：${
                zlbh === `@rs:${general.id}` ? '无' : zlbh
            }`;
        } else {
            this.g_zhulianbihe.text = '';
        }
        //配音表
        general.skills.forEach((v) => {
            let name = v;
            if (v.at(0) === '#') name = v.slice(1);
            const txt = Laya.Pool.getItemByClass(
                'ui.general.skill.pool',
                Laya.GTextField
            );
            txt.font = 'resources/font/fontawesome-webfont.ttf';
            txt.fontSize = 25;
            txt.color = '#ffffff';
            txt.ubb = true;
            txt.html = true;
            txt.size(500, 30);
            txt.wordWrap = true;
            txt.fitContent = Laya.TextFitContent.Height;
            const skill_name = sgs.getTranslation(name);
            const skill_string =
                this.translation_type === 1
                    ? sgs.getTranslation(`@desc:${name}`)
                    : sgs.getTranslation(`@desc2:${name}`);
            const yansheng = v.at(0) === '#' ? '(衍生技)' : '';
            txt.text = `[b][size=30]${skill_name}[/size][/b]\n${yansheng}${skill_string}`;
            txt.text = sgs.utils.replaceKeywordsWithLinksRegex(txt.text);
            txt.offAll(Laya.Event.LINK);
            txt.on(Laya.Event.LINK, (e: any) => {
                S.ui.showTextPopup(sgs.getConcept(e));
            });
            this.info_list.addChild(txt);
            const audio = sgs.skillAssets[name]?.audios ?? [];
            audio?.forEach((a, i) => {
                const key = `@audio${i}:${name}`;
                const btn = UISkillAudio.create(
                    `${skill_name + i}\n${sgs.getTranslation(key)}`
                );
                this.info_list.addChild(btn);
                btn.on(Laya.Event.CLICK, () => {
                    S.ui.playAudio(`${ServerConfig.res_url}/${a}.mp3`);
                });
            });
        });
        const txt = Laya.Pool.getItemByClass(
            'ui.general.skill.pool',
            Laya.GTextField
        );
        txt.font = 'resources/font/fontawesome-webfont.ttf';
        txt.fontSize = 25;
        txt.color = '#ffffff';
        txt.ubb = true;
        txt.html = true;
        txt.size(500, 30);
        txt.wordWrap = true;
        txt.fitContent = Laya.TextFitContent.Height;
        txt.text = `\n`;
        this.info_list.addChild(txt);
        const btn = UISkillAudio.create(
            `阵亡\n${sgs.getTranslation(`@death:${general.name}`)}`
        );
        this.info_list.addChild(btn);
        const death = sgs.generalAssets[general.name]?.death;
        if (death) {
            btn.on(Laya.Event.CLICK, () => {
                S.ui.playAudio(`${ServerConfig.res_url}/${death}.mp3`);
            });
        }
    }
}

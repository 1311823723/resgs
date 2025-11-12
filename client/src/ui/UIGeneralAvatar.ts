const { regClass } = Laya;
import { ServerConfig } from '../config';
import { EntityTypeEnum } from '../enums';
import { S } from '../singleton';
import { UIGeneralAvatarBase } from './UIGeneralAvatar.generated';

@regClass()
export class UIGeneralAvatar extends UIGeneralAvatarBase {
    private static prefab: Laya.HierarchyResource;

    public static create(data: { name: string }) {
        if (!this.prefab) {
            this.prefab = Laya.loader.getRes('resources/card/generalavatar.lh');
        }
        const node = S.ui.getObjectFromPool(
            EntityTypeEnum.GeneralAvatar,
            () => {
                return this.prefab.create() as UIGeneralAvatar;
            }
        ) as UIGeneralAvatar;
        node.set(data);
        return node;
    }

    public data_name: string;

    public set(data: { name: string }) {
        this.data_name = data.name;
        //武将名
        const prefix = sgs.getTranslation(`@prefix:${data.name}`);
        const prefix_text = prefix.includes('@prefix:') ? '' : prefix;
        const tureName = data.name.split('.').at(-1);
        this.general_name
            .setVar('prefix', prefix_text)
            .setVar('name', sgs.getTranslation(tureName));
        //插画
        let asset = sgs.generalAssets[data.name];
        const url = !!asset
            ? `${asset.image}.png`
            : `generals/shibingn/image.png`;
        this.img.loadImage(`${ServerConfig.res_url}/${url}`);
    }

    public bindTapAvatar(func: Function, caller?: any) {
        this.img.on(Laya.Event.CLICK, caller, func);
    }

    public bindTapSelected(func: Function, caller?: any) {
        this.selected.on(Laya.Event.CLICK, caller, func);
    }

    public setEnable(value: boolean) {
        this.selected.selected = value;
    }

    destroy(): void {
        S.ui.retObjectFromPool(EntityTypeEnum.GeneralAvatar, this);
    }

    onGet() {
        this.img.grayed = false;
        this.dead.visible = false;
        this.selected.visible = false;
        this.img.offAll(Laya.Event.CLICK);
        this.selected.offAll(Laya.Event.CLICK);
    }
}

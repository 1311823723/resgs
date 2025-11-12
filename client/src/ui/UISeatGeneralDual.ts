const { regClass } = Laya;
import { ServerConfig } from '../config';
import { General } from '../core/general/general';
import { UISeatGeneralDualBase } from './UISeatGeneralDual.generated';

@regClass()
export class UISeatGeneralDual extends UISeatGeneralDualBase {
    public setImage(general?: General | string) {
        if (typeof general === 'string') {
            if (general.includes('@dynamic:')) {
                const url = general.slice(9);
                //寻找动态皮肤配置
                let data: (typeof sgs.generalAssets)['']['skins'][0];
                Object.keys(sgs.generalAssets).find((v) => {
                    const _general = sgs.generalAssets[v];
                    if (_general.skins) {
                        data = _general.skins.find(
                            (skin) => skin.url && skin.url === url
                        );
                        return !!data;
                    }
                });
                this.skin_animation.visible = true;
                this.skin_animation.set(data);
            } else {
                this.img.loadImage(`${ServerConfig.res_url}/${general}`);
                this.skin_animation.visible = false;
            }
        } else {
            this.skin_animation.visible = false;
            let url = '';
            if (general) {
                if (general.sourceData.isDualImage) {
                    url = `${ServerConfig.res_url}/${general.getAssetsUrl(
                        'dual_image'
                    )}`;
                    this.img_dual.visible = true;
                    this.img_dual.loadImage(url);
                    return;
                } else {
                    url = `${ServerConfig.res_url}/${general.getAssetsUrl(
                        'image'
                    )}`;
                    this.img_dual.visible = false;
                }
            } else {
                url = `resources/room/texture/game/uknown.png`;
            }
            this.img.loadImage(url);
        }
    }

    /** 设置锁 */
    public setLock(value: boolean) {
        this.lock.visible = value;
    }

    /** 设置潜伏 */
    setQianfu(value: boolean, icon: boolean = true) {
        this.qianfu.visible = value;
        this.qianfu_icon.visible = icon;
    }
}

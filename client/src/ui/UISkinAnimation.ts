const { regClass } = Laya;
import { UISkinAnimationBase } from './UISkinAnimation.generated';

@regClass()
export class UISkinAnimation extends UISkinAnimationBase {
    public set(data: (typeof sgs.generalAssets)['']['skins'][0]) {
        if (!data) return;
        const dynamic = data.dynamic;
        if (!dynamic) return;
        const beijing = this.BeiJing.getComponent(Laya.Spine2DRenderNode);
        const xingxiang = this.XingXiang.getComponent(Laya.Spine2DRenderNode);
        if (
            data.dynamic.BeiJing?.url &&
            beijing.source !== data.dynamic.BeiJing.url
        ) {
            this.BeiJing.pos(
                dynamic?.BeiJing?.pos?.x ?? 0,
                dynamic?.BeiJing?.pos?.y ?? 0
            );
            this.BeiJing.size(
                dynamic?.BeiJing?.size?.w ?? 157,
                dynamic?.BeiJing?.size?.h ?? 181
            );
            this.BeiJing.anchor(
                dynamic?.BeiJing?.anchor?.x ?? 0,
                dynamic?.BeiJing?.anchor?.y ?? 0
            );
            this.BeiJing.scale(
                dynamic?.BeiJing?.scale?.x ?? 1,
                dynamic?.BeiJing?.scale?.y ?? 1
            );
            beijing.source = data.dynamic.BeiJing.url;
            beijing.skinName = dynamic.BeiJing?.skinName ?? 'default';
            beijing.animationName = dynamic.BeiJing?.aniName ?? 'BeiJing';
            beijing.play(dynamic.BeiJing?.aniName ?? 'BeiJing', true);
        }

        if (
            data.dynamic.XingXiang?.url &&
            xingxiang.source !== data.dynamic.XingXiang.url
        ) {
            this.XingXiang.pos(
                dynamic?.XingXiang?.pos?.x ?? 0,
                dynamic?.XingXiang?.pos?.y ?? 0
            );
            this.XingXiang.size(
                dynamic?.XingXiang?.size?.w ?? 157,
                dynamic?.XingXiang?.size?.h ?? 181
            );
            this.XingXiang.anchor(
                dynamic?.XingXiang?.anchor?.x ?? 0,
                dynamic?.XingXiang?.anchor?.y ?? 0
            );
            this.XingXiang.scale(
                dynamic?.XingXiang?.scale?.x ?? 1,
                dynamic?.XingXiang?.scale?.y ?? 1
            );
            xingxiang.source = data.dynamic.XingXiang.url;
            xingxiang.skinName = dynamic.XingXiang?.skinName ?? 'default';
            xingxiang.animationName = dynamic.XingXiang?.aniName ?? 'DaiJi';
            xingxiang.play(dynamic.XingXiang?.aniName ?? 'DaiJi', true);
        }
    }
}

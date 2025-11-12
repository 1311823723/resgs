const { regClass } = Laya;
import { shiweiyanBase } from './shiweiyan.generated';

@regClass()
export class shiweiyan extends shiweiyanBase {
    play(data: any = {}) {
        const state = data.state;
        const aniName = state === 'success' ? 'play2' : 'play1';
        this.getComponent(Laya.Spine2DRenderNode).play(aniName, false, true);
        this.once(Laya.Event.STOPPED, () => {
            this.removeSelf();
        });
    }
}

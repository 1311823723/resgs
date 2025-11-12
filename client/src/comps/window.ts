export class GameWindow<T extends Laya.GWidget> extends Laya.GWindow {
    private static prefab: Laya.HierarchyResource;

    public content: T;

    public constructor(contentPane: T) {
        super();
        this.content = this.contentPane = contentPane;
    }

    protected async onInit() {}

    protected onShown(): void {
        this.pos(960, 540);
        this.size(this.contentPane.width, this.contentPane.height);
        this.setCenter();
        // this.contentPane.scale(0, 0);
        // Laya.Tween.create(this.contentPane)
        //     .go('scaleX', 0, 1)
        //     .go('scaleY', 0, 1)
        //     .duration(600)
        //     .ease(Laya.Ease.expoOut);
    }

    setCenter() {
        this.contentPane.pos(0, 0);
    }

    protected onHide(): void {
        // this.content?.destroy();
    }
}

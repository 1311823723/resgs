// LayaAir 3.3 的 UI2 灰态由独立后处理通道绘制。移除最后一项后，
// 引擎会立刻释放目标纹理，但带遮罩的通道仍可能重放上一帧的命令。
// 只清理受影响通道，不改变原有交互、材质或全局渲染逻辑。
(() => {
  const proto = Laya.PostProcess2D.prototype
  const remove = proto.removeEffect
  proto.removeEffect = function (effect) {
    if (this.effects.length === 1 && this.effects[0] === effect &&
        effect instanceof Laya.GrayscaleEffect2D) {
      this.clearCMD()
      this._context.indirectTarget = this._context.source
      this._context.destination = this._context.source
      remove.call(this, effect)
      // 3.3 在最后一个效果移除时会清空更新标记。重新排队才能让按钮
      // 退出离屏渲染，避免它继续显示已被其他控件复用的纹理。
      this.owner?.setSubpassFlag(Laya.SubPassFlag.PostProcess)
      return
    }
    return remove.call(this, effect)
  }
})()

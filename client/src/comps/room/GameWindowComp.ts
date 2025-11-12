import { GameCard } from '../../core/card/card';
import { CardPut } from '../../core/card/card.types';
import { General } from '../../core/general/general';
import { MsgWindow } from '../../core/message/message.window';
import { UIGameRoom } from '../../ui/UIGameRoom';
import { UIWindow } from '../../ui/UIWindow';
import { GameWindow } from '../window';
import { RoomGameComp } from './RoomGameComp';

const { regClass, property } = Laya;

@regClass()
export class GameWindowComp extends Laya.Script {
    declare owner: UIGameRoom;

    public game: RoomGameComp;

    onAwake(): void {
        this.game = this.owner.getComponent(RoomGameComp);
    }

    public windows: GameWindow<UIWindow>[] = [];

    public serverWindow(_data: MsgWindow) {
        const { options, data, create, close } = _data;
        if (!options?.id) return;
        let window = this.getWindow(options.id)?.content;
        if (close) {
            this.close(window);
            return;
        }
        if (create && !window) {
            window = UIWindow.create(this.game, options);
            window.isActiveClinet = false;
            this.open(window);
        }
        if (window) {
            if (data) {
                if (data.type === 'datas') {
                    window.setDatas(data.cards);
                }
                if (data.type === 'rows') {
                    window.setDatas(data.datas);
                }
                if (data.type === 'items') {
                    window.setItems(data.datas);
                }
                if (data.type === '1v1') {
                    window.set1v1Datas(data);
                }
                if (data.type === '3v3') {
                    window.set3v3Datas(data);
                }
            }
            window.setOptions(options);
        }
    }

    public open(window: UIWindow) {
        if (!window) return;
        // if (window.parent === this.owner.windows) return;
        // this.owner.windows.addChild(window);
        let win = this.windows.find((v) => v.content === window);
        if (!win) {
            win = new GameWindow(window);
            window.win = win;
            win.show();
            this.windows.push(win);
        }
    }

    public close(window: UIWindow) {
        if (!window) return;
        const win = this.windows.find((v) => v.content === window);
        if (win) {
            window.destroy();
            win.hide();
            win.destroy();
        }
        lodash.remove(this.windows, (w) => w.content === window);
    }

    public getWindow(id: number) {
        if (id === undefined) return;
        return this.windows.find((v) => v.content.id === id);
    }

    public showCardsWindow(
        title: string,
        cards: (GameCard | General | number)[]
    ) {
        if (this.windows.find((v) => v.content.txt.text === title)) return;
        const window = UIWindow.create(this.game, {
            title,
            showCloseButton: true,
        });
        window.setDatas(cards);
        this.open(window);
    }

    public showReserveWindow(title: string) {
        if (this.windows.find((v) => v.content.txt.text === title)) return;
        const window = UIWindow.create(this.game, {
            title,
            showCloseButton: true,
        });
        window.setRows(this.game.game.getReserveRowDatas());
        this.open(window);
    }

    onDestroy(): void {
        this.windows.slice().forEach((v) => {
            this.close(v.content);
        });
    }
}

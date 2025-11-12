const { regClass } = Laya;
import { S } from '../singleton';
import { UIEntryBase } from './UIEntry.generated';
import { ScenesEnum } from '../enums';
import { GameRoom } from '../core/room/room';
import { AloneServerRoom } from '../server/server_table';
import { RoomOption } from '../core/types';
import { ServerConfig } from '../config';

@regClass()
export class UIEntry extends UIEntryBase {
    onAwake(): void {
        this.Btn_EntryGame.on(Laya.Event.CLICK, this, this.onEntryClick);
        this.Btn_Lobby.on(Laya.Event.CLICK, this, this.onLobby);

        this.Btn_Lobby.visible = Laya.LayaEnv.isPreview;

        const info = Laya.LocalStorage.getJSON('account_and_password');
        if (info) {
            this.Input_Account.text = info.account;
            this.Input_Password.text = info.password;
        }
    }

    protected async onEntryClick() {
        const username = this.Input_Account.text;
        const password = this.Input_Password.text;
        if (username === '') return S.ui.toast('请输入账号');
        if (password === '') return S.ui.toast('请输入密码');
        // clientConfig.host = this.Input_Server.text;
        S.client.connect();
        if (
            await S.client.login({
                username,
                password,
                core_version: '',
                packages: [],
                client_version: '1.4.2',
            })
        ) {
            if (this.saveinfo.selected) {
                Laya.LocalStorage.setJSON('account_and_password', {
                    account: username,
                    password,
                });
            } else {
                Laya.LocalStorage.removeItem('account_and_password');
            }
            this.onLobby();
        }
    }

    protected async onLobby() {
        if (!this.nobgm.selected) {
            S.ui.playBgm(`${ServerConfig.res_url}/audio/system/lobby.mp3`);
        }
        S.ui.playAudio(`${ServerConfig.res_url}/audio/system/add-player.mp3`);
        S.ui.openScene(ScenesEnum.Lobby);
    }
}

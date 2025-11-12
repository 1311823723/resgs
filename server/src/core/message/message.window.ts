import {
    Window1V1Datas,
    Window3V3Datas,
    WindowDatas,
    WindowItemDatas,
    WindowOptions,
    WindowPageDatas,
    WindowRowDatas,
} from '../room/room.types';

export interface MsgWindow {
    type: 'MsgWindow';
    options: WindowOptions;
    data?:
        | WindowDatas
        | WindowRowDatas
        | WindowPageDatas
        | WindowItemDatas
        | Window1V1Datas
        | Window3V3Datas;
    create?: boolean;
    close?: boolean;
}

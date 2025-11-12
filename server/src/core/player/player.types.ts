export type PlayerId = string;
export type PlayerName = string;

export const enum Phase {
    None = 0,
    Ready,
    Judge,
    Draw,
    Play,
    Drop,
    End,

    JiaoDiZhu = 8,
    ConfirmScore = 9,
    NotScore = 10,
}

export const SameCampConfig = [
    ['zhugong', 'zhongchen'],
    ['fanzei'],
    ['neijian'],
    ['xianshou'],
    ['houshou'],
    ['dizhu'],
    ['nongmin'],
    ['cool_zhushuai', 'cool_qianfeng'],
    ['warm_zhushuai', 'warm_qianfeng'],
];

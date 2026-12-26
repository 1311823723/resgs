import { PlayPhaseResule, type GameRequest } from './core/choose/choose.types';
import type { GamePlayer } from './core/player/player';
import { EventTriggers } from './core/event/triggers';
import type { GameCard } from './core/card/card';

// 只看自己的手牌和已公开身份。未知势力不按潜在武将推断敌友。
export function allies(a: GamePlayer, b: GamePlayer) {
    if (a === b) return true;
    if (a.room.mode.name === 'doudizhu')
        return a.role === 'nongmin' && b.role === a.role;
    return !a.isNoneKingdom() && !a.isYexinjia() && a.kingdom === b.kingdom;
}

function commit(req: GameRequest, useCard = false) {
    req.result = {
        cancle: false,
        results: req.room.toData_SelectorResult(
            req.room.toJson_SelectorResult(req.selectors),
        ),
        sort_result: [],
        playphase:
            useCard && req.options.isPlayPhase
                ? PlayPhaseResule.UseCard
                : PlayPhaseResule.None,
        use_or_play_card: useCard ? req._use_or_play_vcard.vdata : undefined,
    };
    return true;
}

// 主动打出与被动响应都使用 V1 的选择器。距离、次数和禁用目标由规则引擎判定。
function tryCard(req: GameRequest, card: GameCard) {
    const pick = req.selectors.card;
    if (
        pick?.type !== 'card' ||
        pick.count !== 1 ||
        !pick.selectable?.includes(card)
    )
        return false;
    if (!pick.onChange || (pick.filter && !pick.filter.call(req, card, [])))
        return false;
    pick.result = [card];
    pick.onChange.call(req, 'add', card, pick.result);
    if (
        !req._use_or_play_vcard ||
        (pick.canConfirm && !pick.canConfirm.call(req, pick.result))
    )
        return false;
    const target = req.selectors.target;
    if (target) {
        if (target.type !== 'player') return false;
        const selfOrRescue = ['tao', 'jiu', 'wuzhongshengyou'].includes(
            card.name,
        );
        if (target.auto && !selfOrRescue) return false;
        const count = target.count;
        if (Array.isArray(count) ? count[0] > 1 || count[1] === 0 : count !== 1)
            return false;
        const player = req.player;
        const candidates = (target.selectable ?? req.room.playerAlives)
            .filter(
                (p) =>
                    p.alive &&
                    (selfOrRescue
                        ? req.options.isPlayPhase
                            ? p === player
                            : p.indying && allies(player, p)
                        : !allies(player, p)),
            )
            .filter(
                (p) =>
                    !['shunshouqianyang', 'guohechaiqiao'].includes(
                        card.name,
                    ) || p.handArea.count + p.equipArea.count > 0,
            )
            .sort(
                (a, b) =>
                    a.hp - b.hp ||
                    a.handArea.count - b.handArea.count ||
                    a.seat - b.seat,
            );
        const chosen = candidates.find(
            (p) =>
                (!target.filter || target.filter.call(req, p, [])) &&
                (!target.canConfirm || target.canConfirm.call(req, [p])),
        );
        if (!chosen) return false;
        target.result = [chosen];
        target.onChange?.call(req, 'add', chosen, target.result);
    } else if (req.options.isPlayPhase) {
        return false;
    }
    return commit(req, true);
}

function chooseCard(req: GameRequest) {
    const { player, room } = req;
    const ctx = req.get_selectors.context;
    // 特殊技能转换、额外牌区和代打选择继续使用专用规则的默认结果。
    if (
        ctx.card_selector ||
        ctx.skip_card ||
        ctx.target_selector ||
        req.selectors.vcard
    )
        return false;
    const priority: string[] = [];
    if (req.options.isPlayPhase) {
        if (player.losshp > 0) priority.push('tao');
        priority.push(
            'wuzhongshengyou',
            'shunshouqianyang',
            'guohechaiqiao',
            'sha',
        );
    } else {
        const dying = room.playerAlives
            .filter((p) => p.indying > 0 && p.hp <= 0)
            .sort((a, b) => b.indying - a.indying)[0];
        if (dying && allies(player, dying)) {
            if (player === dying) priority.push('jiu');
            priority.push('tao');
        }
        priority.push('shan', 'sha');
    }
    const hand = player.handArea.cards;
    for (const name of priority) {
        const card = hand.find((c) => c.name === name);
        if (!card) continue;
        // 试选失败不能污染后续询问的目标列表。
        const trial: GameRequest = {
            ...req,
            options: { ...req.options },
            selectors: {
                ...req.selectors,
                card: { ...req.selectors.card } as typeof req.selectors.card,
            },
        };
        if (tryCard(trial, card)) {
            req.result = trial.result;
            return true;
        }
    }
    return false;
}

// 练习人机只自动选取无需决定敌我目标、无需弃牌或扣血的常见收益技。
const practiceBenefits = new Set([
    '天机', '明哲', '征南', '横财', '天帝', '神威', '反击', '诗赋', '寻谋',
]);
function chooseKeleSkill(req: GameRequest) {
    const {room, get_selectors: {context, selectorId}} = req;
    const active = selectorId === 'base_selectors.use_card' && req.options.isPlayPhase;
    if (!active && selectorId !== 'base_selectors.use_skill') return false;
    for (const option of context.can_use_skills || []) {
        if (!option.selectorId.startsWith('diy.')) continue;
        const ctx = room.toData_Context(option.context);
        const e = ctx.effect;
        if (!e || e.player !== req.player || !practiceBenefits.has(sgs.getTranslation(e.name))) continue;
        if (active !== e.inTrigger(EventTriggers.PlayPhaseProceeding)) continue;
        const cost = room.getSelectors(option.selectorId, ctx);
        if (Object.keys(cost.selectors || {}).length) continue;
        req.result = {
            cancle: false, results: {}, selected_skill: e.id, sort_result: [],
            playphase: active ? PlayPhaseResule.UseSkill : PlayPhaseResule.None,
        };
        return true;
    }
    return false;
}

export function choosePracticeAction(req: GameRequest): boolean {
    const id = req.get_selectors.selectorId;
    if (req.room.options.settings.datamode === 'wars_kele' && chooseKeleSkill(req)) return true;
    if (id === 'gamerule_open_general.choose') {
        const options = req.selectors.option;
        if (options?.type !== 'option') return false;
        const next = ['openAll', 'openHead', 'openDeputy'].find((k) =>
            options.selectable.includes(k),
        );
        if (!next) return false;
        options.result = [next];
        return commit(req);
    }
    if (id === 'gamerule_ddz_choose_general.score') {
        const pool = req.selectors.general;
        if (pool?.type !== 'general') return false;
        const buttons = pool.windowOptions?.buttons;
        if (!buttons) return false;
        // 机器人只叫最低分，玩家仍有加分机会。
        pool.result = [];
        pool.windowResult = [buttons.includes('100') ? '100' : 'score_not'];
        return commit(req);
    }
    if (id === 'base_selectors.use_card' || id === 'base_selectors.play_card')
        return chooseCard(req);
    return false;
}

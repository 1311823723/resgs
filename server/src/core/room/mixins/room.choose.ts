import { GameCard } from '../../card/card';
import { CardPut, GameCardId, VirtualCardData } from '../../card/card.types';
import { ContextJsonData } from '../../choose/choose.json';
import {
    ChooseData,
    GameRequest,
    PlayPhaseResule,
    RequestOptionData,
} from '../../choose/choose.types';
import {
    ChooseCardData,
    ChooseVCardData,
} from '../../choose/types/choose.card';
import { ChooseCommandData } from '../../choose/types/choose.command';
import { ChooseGeneralData } from '../../choose/types/choose.general';
import { ChooseOptionsData } from '../../choose/types/choose.options';
import { ChoosePlayerData } from '../../choose/types/choose.player';
import { CustomString } from '../../custom/custom.type';
import { GameState } from '../../enums';
import { GamePlayer } from '../../player/player';
import { TriggerEffect } from '../../skill/effect';
import {
    EffectId,
    SkillTag,
    StateEffectType,
    TriggerEffectContext,
    TriggerEffectData,
} from '../../skill/skill.types';
import { GameRoom } from '../room';
import { MoveCardReason, UseCardContext } from '../room.types';

export class RoomChooseMixin {
    public globalLock: boolean = false;

    /** 发起一个询问
     * @returns 返回发起的询问
     */
    public async doRequest(
        this: GameRoom,
        options: Pick<GameRequest, 'player' | 'get_selectors'>
    ) {
        if (!options || !options.player) return;
        const req: GameRequest = Object.assign(
            {},
            {
                id: this.requestids++,
                room: this,
            },
            options
        ) as GameRequest;
        if (this.gameState !== GameState.Gaming) return;
        await new Promise((reslove, reject) => {
            req.resolve = reslove;
            req.complete = false;
            req.timeout = false;
            this.fillRequest(req);
            let maxms = req.options.ms;
            const selectors = Object.assign({}, req.selectors);
            req.result = req.result ?? ({} as any);
            req.result.results = {};
            Object.keys(selectors).forEach((k) => {
                const v = selectors[k];
                // if (!v) {
                //     delete selectors[k];
                //     return;
                // }
                req.result.results[k] = {
                    type: v.type,
                    result: [],
                    windowResult: [],
                };
                // if (
                //     v.type !== 'player' &&
                //     (!v.selectable || v.selectable.length === 0)
                // ) {
                //     delete selectors[k];
                // }
            });
            this.requests.push(req);
            // if (
            //     Object.keys(selectors).length === 0 &&
            //     !req.options.cac &&
            //     !req.options.isPlayPhase
            // ) {
            //     req.result.cancle = true;
            //     reslove(void 0);
            //     return;
            // }
            const { selectorId, context } = req.get_selectors;
            this.broadcast({
                type: 'MsgRequest',
                id: req.id,
                player: req.player.playerId,
                get_selectors: {
                    selectorId,
                    context: this.toJson_Context(context),
                },
            });
            if (
                req.player.controlId &&
                req.player.controlId !== req.player.playerId
            ) {
                const player = this.getPlayer(req.player.controlId);
                if (player) {
                    if (
                        player.hasMark('__offline') ||
                        player.hasMark('__escape') ||
                        player.hasMark('__leave')
                    )
                        maxms = 0.1;
                    else if (player.hasMark('__trustship')) maxms = 1;
                }
            } else {
                if (
                    req.player.hasMark('__offline') ||
                    req.player.hasMark('__escape') ||
                    req.player.hasMark('__leave')
                )
                    maxms = 0.1;
                else if (req.player.hasMark('__trustship')) maxms = 1;
            }
            const bot = this.practice?.seats.has(req.player.controlId || req.player.playerId);
            setTimeout(() => {
                if (!req.complete) {
                    if (bot && this.gameState === GameState.Gaming) {
                        try {
                            if (this.practice.choose(req)) {
                                req.resolve?.(undefined);
                                return;
                            }
                        } catch (error) {
                            console.warn('练习席改用默认选择', selectorId, error);
                        }
                    }
                    this.response({
                        id: req.id,
                        timeout: true,
                        cancle: true,
                        results: {},
                    } as any);
                }
            }, bot ? (req.options.isPlayPhase ? 560 : 320) : (maxms + 1) * 1000);
        }).then(() => {
            req.resolve = undefined;
            req.complete = true;
            this.broadcast({
                type: 'MsgRequest',
                id: req.id,
                complete: true,
            });
            lodash.remove(this.requests, (c) => c === req);
        });
        return req;
    }

    /** 发起一堆询问，并等待所有结果返回
     * @returns 返回发起的所有询问
     */
    public async doRequestAll(
        this: GameRoom,
        options: Pick<GameRequest, 'player' | 'get_selectors'>[]
    ) {
        return await Promise.all(options.map((v) => this.doRequest(v)));
    }

    /** 发起一堆询问，并等待第一个非取消结果返回
     * @returns 返回第一个完成的询问
     */
    public async doRequestRace(
        this: GameRoom,
        options: Pick<GameRequest, 'player' | 'get_selectors'>[]
    ) {
        let result: GameRequest;
        await Promise.all(
            options.map((v) =>
                this.doRequest(v).then((req) => {
                    if (req && !result && !req.result?.cancle) {
                        result = req;
                        this.requests.forEach((r) => {
                            if (!r.complete) {
                                r.resolve(void 0);
                            }
                        });
                    }
                })
            )
        );
        return result;
    }

    /** 询问结果返回 */
    public response(
        this: GameRoom,
        result: {
            id: number;
            timeout: boolean;
            cancle: boolean;
            use_or_play_card: VirtualCardData;
            selected_skill: number;
            playphase: PlayPhaseResule;
            results: ReturnType<
                typeof GameRoom.prototype.toJson_SelectorResult
            >;
            sort_result: {
                title: CustomString;
                items: GameCardId[];
            }[];
        }
    ) {
        const req = this.requests.find((v) => v.id === result.id);
        if (req && !req.complete) {
            req.timeout = result.timeout;
            if (req.timeout) {
                this.defaultRequest(req);
            } else {
                req.result = {
                    cancle: result.cancle,
                    use_or_play_card: result.use_or_play_card,
                    selected_skill: result.selected_skill,
                    playphase: result.playphase,
                    results: this.toData_SelectorResult(result.results),
                    sort_result:
                        result.sort_result?.map((v) => {
                            return {
                                title: v.title,
                                items: this.getCards(v.items),
                            };
                        }) ?? [],
                };
            }
            if (req.resolve) req.resolve(void 0);
        }
    }

    /** 手气卡返回 */
    public async response_luckycard(
        this: GameRoom,
        player: GamePlayer,
        exec: boolean
    ) {
        if (!player) return;
        if (exec) {
            let count =
                player.getData<number>('lucky_card') ??
                this.options.luckyCardCount;
            if (count > 0) {
                count--;
                player.setData('lucky_card', count);
                await this.moveCards({
                    move_datas: [
                        {
                            player,
                            cards: player.getHandCards(),
                            toArea: this.drawArea,
                            reason: MoveCardReason.PutTo,
                            movetype: CardPut.Down,
                            puttype: CardPut.Down,
                            animation: false,
                        },
                    ],
                    source: this.currentTurn,
                    reason: 'luckycard',
                    triggerNot: true,
                });
                this.drawArea.shuffle();
                await this.drawCards({
                    player,
                    count: 4,
                    source: this.currentTurn,
                    reason: 'luckycard',
                    triggerNot: true,
                });
                if (count > 0) {
                    this.broadcast({
                        type: 'MsgLuckyCard',
                        player: player.playerId,
                        times: count,
                    });
                }
            }
        } else {
            player.setData('lucky_card', 0);
        }
    }

    /**
     * 询问玩家发动技能并按照技能的cost进行选择
     * @param player 询问的玩家
     * @param skill 要发动的技能
     */
    public async askForSkillInvoke(
        this: GameRoom,
        player: GamePlayer,
        skills: Map<TriggerEffect, TriggerEffectContext>
    ) {
        const selectors: {
            selectorId: string;
            context: ContextJsonData;
        }[] = [];
        skills.forEach((v, k) => {
            selectors.push({
                selectorId: k.getSelectorName('skill_cost'),
                context: this.toJson_Context(v),
            });
        });
        if (selectors.length === 0) return;
        if (selectors.length === 1) {
            const { selectorId, context } = selectors[0];
            const effect = this.getEffect(context.effect) as TriggerEffect;
            if (effect && effect.data.forced !== 'cost') {
                const e = this.getSelectors(
                    selectorId,
                    this.toData_Context(context)
                );
                if (
                    (effect.isOpen() || effect.hasTag(SkillTag.Secret)) &&
                    (!e || !e.options?.canCancle)
                ) {
                    if (
                        !effect.skill ||
                        effect.skill.options.source !== 'mark.huashen'
                    ) {
                        return effect;
                    }
                }
            }
        }
        return await this.doRequest({
            player,
            get_selectors: {
                selectorId: this.base_selectors.getSelectorName('use_skill'),
                context: {
                    can_use_skills: selectors,
                },
            },
        });
    }

    /** 填充request数据 */
    public fillRequest(this: GameRoom, req: GameRequest) {
        const { selectorId, context } = req.get_selectors;
        context.req = req;
        const sp = selectorId.split('.');
        const name = sp.at(-1) ?? 'choose';
        const selectors = this.getSelectors(selectorId, context);
        if (selectors) {
            req.selectors = selectors.selectors;
            req.options = selectors.options;
        }
        if (!req.selectors) {
            req.selectors = {};
        }
        if (!req.options) {
            req.options = {};
        }
        if (!req.options.ms) {
            req.options.ms = this.responseTime;
        }
        return req;
    }

    /** 获取选择数据 */
    public getSelectors(
        this: GameRoom,
        selectorId: string,
        context: TriggerEffectContext = {}
    ): {
        selectors?: {
            [key: string]: ChooseData;
        };
        options?: RequestOptionData;
    } {
        const sp = selectorId.split('.');
        const name = sp.at(-1) ?? 'choose';
        if (name === 'skill_cost') {
            this.globalLock = true;
        }
        const effectId = selectorId.slice(
            0,
            selectorId.length - name.length - 1
        );
        const effect = sgs.getEffect(effectId) as TriggerEffectData;
        if (effect) {
            const ret = effect.getSelectors
                ?.call(context.effect, this, context)
                ?.[name]?.();
            this.globalLock = false;
            return ret ?? {};
        }
        this.globalLock = false;
        return {};
    }

    /** 默认选择结果 */
    public defaultRequest(this: GameRoom, req: GameRequest) {
        req.result = {} as any;
        if (req.options.canCancle) {
            req.result.cancle = true;
        } else {
            Object.keys(req.selectors)
                .sort((a, b) => {
                    return req.selectors[a]?.step - req.selectors[b]?.step;
                })
                .forEach((v) => {
                    const selector = req.selectors[v];
                    if (selector.type === 'player' && !selector.selectable) {
                        selector.selectable = selector.excluesDeath
                            ? this.players
                            : this.playerAlives;
                    }
                    if (selector.type === 'option') {
                        selector.selectable = selector.selectable.map((v) =>
                            sgs.utils.getString(v)
                        );
                    }
                    if (Array.isArray(selector.count)) {
                        selector.count[0] =
                            selector.count[0] < 0 ? 0 : selector.count[0];
                        selector.count[1] < 0
                            ? selector.selectable.length
                            : selector.count[1];
                    } else {
                        selector.count =
                            selector.count < 0 ? 0 : selector.count;
                    }
                    selector.result = [];
                    selector.windowResult = [];
                    sgs.utils.shuffle(selector.selectable as any);
                    while (true) {
                        const length = selector.result.length;
                        const s_length = selector.selectable.length;
                        for (let i = 0; i < s_length; i++) {
                            const item = selector.selectable[i];
                            if (selector.result.includes(item as any)) continue;
                            if (
                                selector.type === 'option' &&
                                (item as string).at(0) === '!'
                            )
                                continue;
                            if (
                                !(
                                    selector.filter?.call(
                                        req,
                                        item,
                                        selector.result
                                    ) ?? true
                                )
                            )
                                continue;
                            selector.result.push(item as any);
                            (selector.onChange as any)?.call(
                                req,
                                'add',
                                item as any,
                                selector.result
                            );
                            break;
                        }
                        let testCount = false;
                        const count = selector.count;
                        const number = selector.result.length;
                        if (typeof count === 'number') {
                            testCount = number === count;
                        } else if (Array.isArray(count)) {
                            testCount = number == count[1];
                        }
                        if (testCount) break;
                        if (selector.result.length === length) break;
                    }
                });
            req.result.cancle = false;
        }
        req.result = {
            cancle: req.result.cancle,
            use_or_play_card: req._use_or_play_vcard?.vdata,
            selected_skill: undefined, //TODO 如果技能中有必须发动的则返回必须发动的
            playphase: PlayPhaseResule.End,
            results: this.toData_SelectorResult(
                this.toJson_SelectorResult(req.selectors)
            ),
        } as any;
    }

    /** 构建一个选择选项的数据 */
    public createChooseOptions(
        data: Omit<ChooseOptionsData, 'type'>
    ): ChooseOptionsData {
        return Object.assign(data, { type: 'option' }) as ChooseOptionsData;
    }

    /** 构建一个选择玩家的数据 */
    public createChoosePlayer(
        data: Omit<ChoosePlayerData, 'type'>
    ): ChoosePlayerData {
        return Object.assign(data, { type: 'player' }) as ChoosePlayerData;
    }

    /** 构建一个弃牌选择
     * @param player 弃牌的玩家，用于检测哪些牌是该玩家不能弃置的
     * @param data 弃牌选择的数据
     * @param lock 如果可选数量不足，是否可以全部弃置（这种情况下，选择数量的最大要求会被改为可以弃置的牌数）
     */
    public createDropCards(
        player: GamePlayer,
        data: Omit<ChooseCardData, 'type'>,
        lock: boolean = true
    ): ChooseCardData {
        if (lock && !this.globalLock) {
            data.selectable = data.selectable.filter((v) =>
                player.canDropCard(v)
            );
            data.count = data.count ?? 1;
            if (Array.isArray(data.count)) {
                if (data.selectable.length < data.count[0]) {
                    data.count[0] = data.selectable.length;
                }
            } else {
                if (data.selectable.length < data.count) {
                    data.count = data.selectable.length;
                }
            }
        }
        return Object.assign(data, { type: 'card' }) as ChooseCardData;
    }

    /** 构建一个选择牌的数据 */
    public createChooseCard(
        data: Omit<ChooseCardData, 'type'>,
        lock: boolean = true
    ): ChooseCardData {
        data.count = data.count ?? 1;
        if (lock && !this.globalLock) {
            if (Array.isArray(data.count)) {
                if (data.selectable.length < data.count[0]) {
                    data.count[0] = data.selectable.length;
                }
            } else {
                if (data.selectable.length < data.count) {
                    data.count = data.selectable.length;
                }
            }
        }
        return Object.assign(data, { type: 'card' }) as ChooseCardData;
    }

    /** 构建一个选择虚拟牌牌的数据 */
    public createChooseVCard(
        data: Omit<ChooseVCardData, 'type'>
    ): ChooseVCardData {
        return Object.assign(data, { type: 'vcard' }) as ChooseVCardData;
    }

    /** 构建一个选择武将牌牌的数据 */
    public createChooseGeneral(
        data: Omit<ChooseGeneralData, 'type'>
    ): ChooseGeneralData {
        data.count = data.count ?? 1;
        if (Array.isArray(data.count)) {
            if (data.selectable.length < data.count[0]) {
                data.count[0] = data.selectable.length;
            }
        } else {
            if (data.selectable.length < data.count) {
                data.count = data.selectable.length;
            }
        }
        return Object.assign(data, { type: 'general' }) as ChooseGeneralData;
    }

    /** 构建一个选择军令的数据 */
    public createChooseCommand(
        data: Omit<ChooseCommandData, 'type'>
    ): ChooseCommandData {
        return Object.assign(data, { type: 'command' }) as ChooseCommandData;
    }

    /** 构建一个使用牌的选择数据 */
    public createUseCard(this: GameRoom, context: UseCardContext) {
        const room = this;
        const from = context.from;
        const req = context.req as GameRequest;
        if (!from) return { selectors: {}, options: {} };
        if (!context.options) context.options = {};
        let base_prompt = context.options.prompt;
        if (!context.options.prompt && context.can_use_cards?.length > 0) {
            //获取需要使用的第一张牌
            const use = context.can_use_cards.at(0);
            const skill = this.getCardUse(use.name, use.method);
            if (skill) {
                const prompt = skill.prompt.call(
                    skill,
                    room,
                    from,
                    undefined,
                    context
                );
                base_prompt = prompt?.prompt;
                context.options.prompt = prompt?.prompt;
                context.options.thinkPrompt = prompt?.thinkPrompt;
            }
        }
        if (context.can_use_cards.find((v) => v.name === 'wuxiekeji')) {
            (req as any).isWuxie = true;
        }
        const selectors: { [key: string]: ChooseData } = {};
        const can_use_cards = context.can_use_cards ?? [];
        const _card =
            context.card_selector &&
            room.getSelectors(
                context.card_selector.selectorId,
                context.card_selector.context.json
                    ? room.toData_Context(context.card_selector.context)
                    : (context.card_selector.context as any)
            );
        const _card_key =
            _card?.selectors &&
            Object.keys(_card.selectors).find(
                (v) => _card.selectors[v].type === 'card'
            );
        const cardSelector =
            _card_key && (_card.selectors[_card_key] as ChooseCardData);
        if (cardSelector) {
            context.options.prompt = _card.options?.prompt;
        }
        const _vcard =
            context.card_selector &&
            room.getSelectors(
                context.card_selector.selectorId,
                context.card_selector.context.json
                    ? room.toData_Context(context.card_selector.context)
                    : (context.card_selector.context as any)
            );
        const _vcard_key =
            _card?.selectors &&
            Object.keys(_vcard.selectors).find(
                (v) => _vcard.selectors[v].type === 'vcard'
            );
        const vcardSelector =
            _vcard_key && (_card.selectors[_vcard_key] as ChooseCardData);

        const _target =
            context.target_selector &&
            room.getSelectors(
                context.target_selector.selectorId,
                context.target_selector.context.json
                    ? room.toData_Context(context.target_selector.context)
                    : (context.target_selector.context as any)
            );
        const _target_key =
            _target?.selectors &&
            Object.keys(_target.selectors).find(
                (v) => _target.selectors[v].type === 'player'
            );
        const targetSelector =
            _target_key && (_target.selectors[_target_key] as ChoosePlayerData);
        if (context.skip_card) {
            context.skip_card.custom.method =
                context.skip_card.custom.method ?? 1;
            req._use_or_play_vcard = room.createVirtualCardByData(
                context.skip_card,
                true,
                false
            );
            req._carduse_skill = room.getCardUse(req._use_or_play_vcard.vdata);
            if (req._carduse_skill) {
                if (req._carduse_skill.target) {
                    selectors.target = this.createUseCardTtarget(
                        req,
                        context,
                        targetSelector
                    );
                } else {
                    const canuse = from.canUseCard(
                        req._use_or_play_vcard.vdata,
                        undefined,
                        '',
                        targetSelector
                    );
                    if (canuse) {
                        delete selectors.target;
                    }
                }
            }
            if (context.skip_target) {
                delete selectors.target;
            }
            if (selectors.target?.auto) {
                context.options.showMainButtons = false;
            }
            return {
                selectors,
                options: context.options,
            };
        }
        if (!req._use_or_play_vcard) {
            req._use_or_play_vcard = room.createVirtualCardByNone(
                'sha',
                undefined,
                false
            );
            req._use_or_play_vcard.custom.base = true;
        }
        //定义卡牌选择方法
        if ((!cardSelector && !vcardSelector) || cardSelector) {
            const card: ChooseCardData = { type: 'card' };
            card.step = 1;
            card.count = cardSelector?.count ?? 1;
            card.selectable = cardSelector?.selectable ?? from.getHandCards();
            if (
                lodash.isEmpty(
                    lodash.difference(card.selectable, from.getHandCards())
                )
            ) {
                //加入如手牌般使用的卡牌
                const cards = room.cards.filter((v) =>
                    room
                        .getStates(StateEffectType.LikeHandToUse, [from, v])
                        .some((s) => s)
                );
                card.selectable.push(...cards);
            }
            card.filter = function (item, selected) {
                if (cardSelector) {
                    return (
                        cardSelector.filter?.call(this, item, selected) ?? true
                    );
                } else {
                    return !!can_use_cards.find((v) => {
                        const name = v.name;
                        const method = v.method;
                        if (
                            this.player.room.hasMark('wars.aozhan') &&
                            (name === 'sha' || name === 'shan')
                        ) {
                            (this as any)['__aozhan'] = name;
                            return item.name === name || item.name === 'aozhan';
                        }
                        (this as any)['__aozhan'] = undefined;
                        return item.name === name;
                    });
                }
            };
            card.onChange = function (type, item, selected) {
                if (!item) return;
                if (cardSelector) {
                    cardSelector.onChange?.call(this, type, item);
                } else if (!vcardSelector) {
                    this._use_or_play_vcard.clearSubCard();
                    this._use_or_play_vcard.addSubCard(selected);
                    this._use_or_play_vcard.set();
                    let name = item.name;
                    let method = 1;
                    if (name === 'aozhan') {
                        const canuse = can_use_cards.find(
                            (v) => v.name === 'sha' || v.name === 'shan'
                        );
                        name = canuse?.name ?? 'sha';
                        method = canuse?.method ?? 1;
                    } else {
                        method =
                            can_use_cards.find((v) => v.name === name)
                                ?.method ?? 1;
                    }
                    this._use_or_play_vcard.sourceData.name = name;
                    this._use_or_play_vcard.custom.method = method;
                }
                this.options.prompt = base_prompt;
                delete this.selectors.target;
                if (context.skip_target) {
                    return;
                }
                this._carduse_skill = room.getCardUse(
                    this._use_or_play_vcard.vdata
                );
                if (this._carduse_skill) {
                    const newprompt = this._carduse_skill.prompt.call(
                        this._carduse_skill,
                        room,
                        from,
                        this._use_or_play_vcard,
                        context
                    );
                    if (newprompt && this.options.isPlayPhase)
                        this.options.prompt = newprompt?.prompt;
                    if (this._carduse_skill.target) {
                        this.selectors.target = room.createUseCardTtarget(
                            this,
                            context,
                            targetSelector
                        );
                    } else {
                        const canuse = from.canUseCard(
                            this._use_or_play_vcard,
                            undefined,
                            context.reason,
                            targetSelector
                        );
                        if (!canuse) {
                            this.selectors.target = {
                                type: 'player',
                                step: 9,
                                count: 1,
                                filter() {
                                    return false;
                                },
                            };
                            this.selectors.target.result = [];
                        }
                    }
                }
            };
            selectors.card = card;
        }

        if (vcardSelector) {
            vcardSelector.step = 2;
            const origin_onchange = vcardSelector.onChange;
            const origin_canconfirm = vcardSelector.canConfirm;
            vcardSelector.onChange = function (type, item, selected) {
                if (!item) return;
                if (origin_onchange) {
                    origin_onchange?.call(this, type, item);
                }
                this.options.prompt = base_prompt;
                delete this.selectors.target;
                if (context.skip_target) {
                    return;
                }
                this._carduse_skill = room.getCardUse(
                    this._use_or_play_vcard.vdata
                );
                if (this._carduse_skill) {
                    const newprompt = this._carduse_skill.prompt.call(
                        this._carduse_skill,
                        room,
                        from,
                        this._use_or_play_vcard,
                        context
                    );
                    if (newprompt && this.options.isPlayPhase)
                        this.options.prompt = newprompt?.prompt;
                    if (this._carduse_skill.target) {
                        this.selectors.target = room.createUseCardTtarget(
                            this,
                            context,
                            targetSelector
                        );
                    } else {
                        const canuse = from.canUseCard(
                            this._use_or_play_vcard,
                            undefined,
                            context.reason,
                            targetSelector
                        );
                        if (!canuse) {
                            this.selectors.target = {
                                type: 'player',
                                step: 9,
                                count: 1,
                                filter() {
                                    return false;
                                },
                            };
                            this.selectors.target.result = [];
                        }
                    }
                }
            };
            selectors.vcard = vcardSelector;
        }

        return {
            selectors,
            options: context.options ?? {},
        };
    }

    protected createUseCardTtarget(
        this: GameRoom,
        req: GameRequest,
        context: UseCardContext,
        targetSelector?: ChoosePlayerData
    ): ChoosePlayerData {
        const room = this;
        const selector = req._carduse_skill.target.call(
            req._carduse_skill,
            room,
            context.from,
            req._use_or_play_vcard
        );
        const target: ChoosePlayerData = {
            type: 'player',
        };
        target.step = 9;
        target.excluesDeath =
            targetSelector?.excluesDeath ?? selector.excluesDeath ?? true;
        target.count = targetSelector?.count ?? selector.count;
        target.auto = targetSelector?.auto ?? selector?.auto;
        if (targetSelector) {
            target.excluesCardDistanceLimit =
                targetSelector.excluesCardDistanceLimit;
            target.excluesCardLimit = targetSelector.excluesCardLimit;
            target.excluesCardTimesLimit = targetSelector.excluesCardTimesLimit;
            target.excluesToCard = targetSelector.excluesToCard;
        }
        target.canConfirm = function (selected) {
            if (
                targetSelector &&
                !(targetSelector.canConfirm?.call(this, selected) ?? true)
            )
                return false;
            if (!(selector.canConfirm?.call(this, selected) ?? true))
                return false;
            return true;
        };
        target.filter = function (item, selected) {
            return context.from.canUseCard(
                this._use_or_play_vcard,
                [item],
                '',
                targetSelector,
                selected
            );
        };
        target.onChange = function (type, item, selected) {
            selector.onChange?.call(this, type, item, selected);
            targetSelector?.onChange?.call(this, type, item, selected);
        };
        return target;
    }

    /** 构建一个确定/取消询问 */
    public createCac(options: RequestOptionData = {}): {
        selectors?: {
            [key: string]: ChooseData;
        };
        options?: RequestOptionData;
    } {
        options.cac = true;
        options.showMainButtons = true;
        options.canCancle = options.canCancle ?? true;
        return {
            selectors: {},
            options,
        };
    }

    /** 直接发起一个是否询问，若选择是执行一些操作 */
    public async chooseYesOrNo(
        this: GameRoom,
        player: GamePlayer,
        prompt: { prompt?: CustomString; thinkPrompt?: CustomString },
        handle?: () => Promise<void>
    ) {
        const req = await this.doRequest({
            player: player,
            get_selectors: {
                selectorId: this.base_selectors.getSelectorName('yesorno'),
                context: prompt,
            },
        });
        const result = this.getResult(req, 'option').result as string[];
        if (result.includes('yes')) {
            if (handle) await handle();
            return true;
        }
        return false;
    }

    /** 直接发起一个确定/取消询问，若选择是执行一些操作 */
    public async chooseCac(
        this: GameRoom,
        player: GamePlayer,
        prompt: { prompt?: CustomString; thinkPrompt?: CustomString },
        handle?: () => Promise<void>
    ) {
        const req = await this.doRequest({
            player: player,
            get_selectors: {
                selectorId: this.base_selectors.getSelectorName('use_skill'),
                context: {
                    options: {
                        cac: true,
                        showMainButtons: true,
                        canCancle: true,
                        prompt: prompt.prompt ?? '',
                        thinkPrompt: prompt.thinkPrompt ?? '',
                    },
                },
            },
        });
        if (req.result.cancle) {
            return false;
        }
        if (handle) await handle();
        return true;
    }

    /** 通过选择数据名获取选择结果 */
    getResult(this: GameRoom, req: GameRequest, name: string) {
        return (
            req?.result?.results?.[name] ?? {
                type: 'card',
                result: [],
                windowResult: [],
            }
        );
    }

    /** 获取选择结果中所有的游戏牌 */
    getResultCards(this: GameRoom, req: GameRequest) {
        if (!req) {
            return [];
        }
        const cards: GameCard[] = [];
        if (req.result && req.result.results) {
            Object.keys(req.result.results).forEach((k) => {
                const v = req.result.results[k];
                if (v.type === 'card') {
                    cards.push(...v.result.filter((c) => c));
                }
            });
        }
        return cards;
    }

    /** 获取选择结果中所有的角色 */
    getResultPlayers(this: GameRoom, req: GameRequest) {
        if (!req) {
            return [];
        }
        const players: GamePlayer[] = [];
        if (req.result && req.result.results) {
            Object.keys(req.result.results).forEach((k) => {
                const v = req.result.results[k];
                if (v.type === 'player') {
                    players.push(...v.result.filter((c) => c));
                }
            });
        }
        return players;
    }
}

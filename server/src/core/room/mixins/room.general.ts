import { General } from '../../general/general';
import { GeneralId } from '../../general/general.type';
import { GamePlayer } from '../../player/player';
import { GameRoom } from '../room';

export class RoomGeneralMixin {
    /** 获取武将牌 */
    public getGeneral(this: GameRoom, id: GeneralId): General {
        return this.generals.get(id);
    }
    /** 获取一组武将牌 */
    public getGenerals(this: GameRoom, ids: GeneralId[] = []) {
        return ids.map((v) => this.getGeneral(v)).filter((v) => v) ?? [];
    }
    /** 获取一组武将牌的ID */
    public getGeneralIds(this: GameRoom, generals: General[]) {
        return generals?.map((v) => v.id) ?? [];
    }
    /** 从武将牌堆中获得所有指定名字的武将牌 */
    public getGeneralByName(this: GameRoom, name: string): General[] {
        return this.generalArea.generals.filter((v) => v.trueName === name);
    }

    /** 记录武将 */
    public recordGeneral(
        this: GameRoom,
        playerId: string,
        generalId: string,
        records: (
            | 'isOffered'
            | 'isInitialPick'
            | 'isChangePick'
            | 'isRemovals'
            | 'isHead'
            | 'isDeputy'
        )[]
    ) {
        if (!this.generalsRecords[generalId]) {
            this.generalsRecords[generalId] = { generalId, players: [] } as any;
        }
        records.forEach((v) => {
            this.generalsRecords[generalId][v] = true;
        });
        if (!this.generalsRecords[generalId].players.includes(playerId)) {
            this.generalsRecords[generalId].players.push(playerId);
        }
    }

    /** 给所有玩家分配备选武将 */
    public async allocateGenerals(this: GameRoom) {
        const count = this.options.chooseGeneralCount * this.playerCount;
        const names = sgs.utils.shuffle(this.generalNames).slice();
        if (names.length < count) {
            await this.gameOver([], 'InsufficientQuantityGeneral');
            return undefined;
        }
        this.generalArea.shuffle();
        const map = new Map<GamePlayer | 'unUse', string[]>();
        const order = this.players.slice();
        const first = order.findIndex(p => p.playerId === this.draftPriority);
        if (first > 0) order.unshift(...order.splice(first, 1));
        for (const player of order) {
            const selectable: string[] = [];
            for (let a = 0; a < this.options.chooseGeneralCount; a++) {
                if (player.prechooses && player.prechooses.length) {
                    const name = player.prechooses.shift();
                    const index = names.indexOf(name);
                    if (index !== -1) {
                        selectable.push(name);
                        lodash.remove(names, (v) => v === name);
                        continue;
                    }
                }
                const name = names.shift();
                selectable.push(name);
            }
            // 尅乐的双势力牌只能担任副将。五选一对时，纯双势力选项可能没有主将。
            if (this.options.settings.datamode === 'wars_kele' && selectable.length >= 2) {
                const choices = selectable.map(n => this.getGeneralByName(n)[0]);
                const legal = choices.some(a => !a.isDual() &&
                    choices.some(b => a !== b && a.sameAs(b)));
                if (!legal) {
                    const i = names.findIndex(n => {
                        const g = this.getGeneralByName(n)[0];
                        return !g.isDual() && choices.slice(0,-1).some(b=>g.sameAs(b));
                    });
                    if (i < 0) throw Error('尅乐发将缺少合法主将');
                    const last = selectable.length - 1;
                    [selectable[last],names[i]] = [names[i],selectable[last]];
                }
            }
            map.set(
                player,
                selectable.map((v) => {
                    const gs = this.getGeneralByName(v);
                    const id = gs[sgs.utils.randomInt(0, gs.length - 1)].id;
                    this.recordGeneral(player.playerId, id, ['isOffered']);
                    return id;
                })
            );
        }
        map.set('unUse', names);
        return map;
    }
}

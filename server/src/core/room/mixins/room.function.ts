import { GamePlayer } from '../../player/player';
import { GameRoom } from '../room';

export class RoomFunctionMixin {
    public handleSurrender(this: GameRoom, player: GamePlayer) {
        if (!player) return;
        if (!this.checkSurrender(player)) return;
        if (this.surrenders[player.playerId]) return;
        this.surrenders[player.playerId] = true;
        const count = Object.keys(this.surrenders).length;
        if (count === 1) {
            setTimeout(() => {
                this.surrenders = {};
                this.sendMessage(this.players, 'surrender_result', {
                    timeout: true,
                });
            }, 15000);
        }
        //国战
        if (this.mode.name === 'wars') {
            if (this.activeCount === 2) {
                this.sendMessage([player], 'surrender_result', {
                    text: '已投降',
                    start: count === 1,
                });
                const win = this.playerActive.find((v) => v !== player);
                this.gameOver(
                    this.players.filter((v) => this.sameAsKingdom(v, win)),
                    'surrender'
                );
            } else {
                const kingdoms = this.getKingdoms();
                const bigs = kingdoms.map((v) =>
                    this.getPlayerCountByKingdom(v)
                );
                const big = Math.max(...bigs);
                if (big > this.activeCount / 2) {
                    const yexinjia = this.playerActive.filter(
                        (v) =>
                            !player.headOpen &&
                            player.hasHead() &&
                            player.head.isYexinjia() &&
                            this.getPlayerCountByKingdom(v.kingdom) === big
                    ).length;
                    this.playerActive.forEach((v) => {
                        if (
                            this.getPlayerCountByKingdom(v.kingdom) !== big ||
                            (!v.headOpen && v.hasHead() && v.head.isYexinjia())
                        ) {
                            if (this.surrenders[v.playerId]) {
                                this.sendMessage([v], 'surrender_result', {
                                    text: '等待其他玩家投票',
                                    start: count === 1,
                                });
                            } else {
                                this.sendMessage([v], 'surrender_result', {
                                    text: '正在进行投降投票',
                                    start: count === 1,
                                });
                            }
                        }
                    });
                    if (count >= this.activeCount - big + yexinjia) {
                        this.gameOver(
                            this.players.filter(
                                (v) =>
                                    this.getPlayerCountByKingdom(v.kingdom) ===
                                        big && !player.head?.isYexinjia()
                            ),
                            'surrender'
                        );
                    }
                }
            }
        }
        //斗地主
        if (this.mode.name === 'doudizhu') {
            if (player.role === 'dizhu') {
                this.sendMessage([player], 'surrender_result', {
                    text: '已投降',
                    start: count === 1,
                });
                this.gameOver(
                    this.players.filter((v) => v.role === 'nongmin'),
                    'surrender'
                );
            } else if (player.role === 'nongmin') {
                const alive = this.playerActive.filter(
                    (v) => v.role === 'nongmin'
                ).length;
                this.playerActive.forEach((v) => {
                    if (v.role === 'nongmin') {
                        if (this.surrenders[v.playerId]) {
                            this.sendMessage([v], 'surrender_result', {
                                text: '等待其他玩家投票',
                                start: count === 1,
                            });
                        } else {
                            this.sendMessage([v], 'surrender_result', {
                                text: '正在进行投降投票',
                                start: count === 1,
                            });
                        }
                    }
                });
                if (count >= alive) {
                    this.gameOver(
                        this.players.filter((v) => v.role === 'dizhu'),
                        'surrender'
                    );
                }
            }
        }
        //身份
        if (this.mode.name === 'role') {
            if (this.activeCount === 2) {
                this.sendMessage([player], 'surrender_result', {
                    text: '已投降',
                    start: count === 1,
                });
                const win = this.playerActive.find((v) => v !== player);
                if (win.role === 'zhugong' || win.role === 'zhongchen') {
                    this.gameOver(
                        this.players.filter(
                            (v) =>
                                v.role === 'zhugong' || v.role === 'zhongchen'
                        ),
                        'surrender'
                    );
                }
                if (win.role === 'fanzei') {
                    this.gameOver(
                        this.players.filter((v) => v.role === 'fanzei'),
                        'surrender'
                    );
                }
                if (win.role === 'neijian') {
                    this.gameOver([win], 'surrender');
                }
            } else if (
                !this.playerActive.find(
                    (v) => v.role === 'zhongchen' || v.role === 'neijian'
                )
            ) {
                this.sendMessage([player], 'surrender_result', {
                    text: '已投降',
                    start: count === 1,
                });
                this.gameOver(
                    this.players.filter((v) => v.role === 'fanzei'),
                    'surrender'
                );
            } else if (!this.playerActive.find((v) => v.role === 'fanzei')) {
                this.sendMessage([player], 'surrender_result', {
                    text: '已投降',
                    start: count === 1,
                });
                this.gameOver(
                    this.players.filter(
                        (v) => v.role === 'zhugong' || v.role === 'zhongchen'
                    ),
                    'surrender'
                );
            }
        }
        //1v1
        if (this.mode.name === '1v1') {
        }
        //2v2
        if (this.mode.name === '2v2') {
            const alive = this.playerActive.filter(
                (v) => v.role === player.role
            ).length;
            this.playerActive.forEach((v) => {
                if (v.role === player.role) {
                    if (this.surrenders[v.playerId]) {
                        this.sendMessage([v], 'surrender_result', {
                            text: '等待其他玩家投票',
                            start: count === 1,
                        });
                    } else {
                        this.sendMessage([v], 'surrender_result', {
                            text: '正在进行投降投票',
                            start: count === 1,
                        });
                    }
                }
            });
            if (count >= alive) {
                this.gameOver(
                    this.players.filter((v) => v.role !== player.role),
                    'surrender'
                );
            }
        }
    }

    /**
     * 检测一名玩家是否具备投降条件
     * @param this
     * @param player
     */
    public checkSurrender(this: GameRoom, player: GamePlayer) {
        if (!player) return false;
        if (player.death && player.rest === 0) return false;
        //国战
        if (this.mode.name === 'wars') {
            if (this.players.find((v) => v.isNoneKingdom())) return false;
            if (this.activeCount === 2) {
                return player.alive;
            }
            const kingdoms = this.getKingdoms();
            const bigs = kingdoms.map((v) => this.getPlayerCountByKingdom(v));
            const big = Math.max(...bigs);
            if (big > this.activeCount / 2) {
                return (
                    this.getPlayerCountByKingdom(player.kingdom) !== big ||
                    (!player.headOpen &&
                        player.hasHead() &&
                        player.head.isYexinjia())
                );
            }
            return false;
        }
        //斗地主
        if (this.mode.name === 'doudizhu') {
            const startTime = this.startMessage.time;
            const now = Date.now();
            return now - startTime > 1 * 60 * 1000;
        }
        //身份
        if (this.mode.name === 'role') {
            const startTime = this.startMessage.time;
            const now = Date.now();
            if (now - startTime > 3 * 60 * 1000) {
                if (this.aliveCount === 2) {
                    return player.alive;
                }
                if (
                    !this.playerActive.find(
                        (v) => v.role === 'zhongchen' || v.role === 'neijian'
                    )
                ) {
                    return player.role === 'zhugong';
                }
                if (!this.playerActive.find((v) => v.role === 'fanzei')) {
                    return player.role === 'neijian';
                }
            }
            return false;
        }
        //1v1
        if (this.mode.name === '1v1') {
            return false;
        }
        //2v2
        if (this.mode.name === '2v2') {
            const startTime = this.startMessage.time;
            const now = Date.now();
            return now - startTime > 5 * 60 * 1000;
        }
    }
}

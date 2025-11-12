import { CardPut, CardSubType, CardType } from '../../core/card/card.types';
import { General } from '../../core/general/general';
import { UIEquip } from '../../ui/UIEquip';
import { UISeat } from '../../ui/UISeat';
import { PlayerComp } from './PlayerComp';

const { regClass, property } = Laya;

const equipPos = [
    [
        [70, 9],
        [140, 9],
    ],
    [
        [70, 28],
        [140, 28],
    ],
    [
        [70, 47],
        [140, 47],
    ],
    [
        [70, 66],
        [140, 66],
    ],
];

@regClass()
export class SeatComp extends PlayerComp {
    declare owner: UISeat;

    onAwake(): void {
        super.onAwake();

        this.owner.menu.mouseThrough = false;
        this.owner.item.onLongClick(() => {
            this.owner.menu.visible = true;
        });

        this.owner.player_info.on(Laya.Event.CLICK, this, () => {
            this.room.showPlayerInfo(this.player);
            this.hideMenu();
        });
        this.owner.menu_bg.on(Laya.Event.CLICK, this, () => {
            this.hideMenu();
        });

        this.owner.egg.on(Laya.Event.CLICK, this, () => {
            if (this.room.self && !this.room.spectate) {
                this.room.table.sendChat(
                    `@throw:${JSON.stringify({
                        type: 'egg',
                        from: this.room.self.playerId,
                        to: this.player.playerId,
                    })}`
                );
                this.owner.clearTimer(this, this.hideMenu);
                this.owner.timerOnce(1000, this, this.hideMenu);
            }
        });
        this.owner.flower.on(Laya.Event.CLICK, this, () => {
            if (this.room.self && !this.room.spectate) {
                this.room.table.sendChat(
                    `@throw:${JSON.stringify({
                        type: 'flower',
                        from: this.room.self.playerId,
                        to: this.player.playerId,
                    })}`
                );
                this.owner.clearTimer(this, this.hideMenu);
                this.owner.timerOnce(1000, this, this.hideMenu);
            }
        });

        this.owner.handbg.on(Laya.Event.CLICK, () => {
            if (this.player) {
                this.room.window.showCardsWindow(
                    `${this.player.gameName}的手牌`,
                    this.player.handArea.cards
                );
            }
        });

        this.owner.menu_jubao.on(Laya.Event.CLICK, () => {
            if (this.player) {
                this.room.jubao(this.player.username);
            }
        });

        this.owner.menu_pingbi.on(Laya.Event.CLICK, () => {
            if (this.player) {
                this.room.pingbi(this.player.username);
            }
        });

        this.owner.qiehuan.on(Laya.Event.CLICK, () => {
            if (
                this.room.snapshots.length &&
                (this.room.spectate || this.room.table?.owner.video_data)
            ) {
                this.room.switchSelf(this.player.playerId);
            }
        });

        //预创建装备
        this.equips.push(
            [UIEquip.create(undefined), UIEquip.create(undefined)],
            [UIEquip.create(undefined), UIEquip.create(undefined)],
            [UIEquip.create(undefined), UIEquip.create(undefined)],
            [UIEquip.create(undefined), UIEquip.create(undefined)]
        );
        this.equips.forEach((array, index) => {
            array.forEach((equip, index_e) => {
                const pos = equipPos[index][index_e];
                equip.scale(0.63, 0.63);
                equip.pos(pos[0], pos[1]);
                this.owner.equips.addChild(equip);
            });
        });

        this.owner.figure.on(Laya.Event.CLICK, this, () => {
            if (this.player.rolePut === CardPut.Down) {
                this.owner.rolelist.visible = !this.owner.rolelist.visible;
                if (this.owner.rolelist.visible) {
                    for (let i = 0; i < 5; i++) {
                        const role = this.room._roleList[i];
                        const node = (this.owner as any)[
                            `figure_${i}`
                        ] as Laya.GImage;
                        if (role && node) {
                            node.visible = true;
                            node.loadImage(
                                `resources/room/texture/game/figure/${role}.png`
                            );
                        } else {
                            node.visible = false;
                        }
                    }
                }
            }
        });

        for (let i = 0; i < 5; i++) {
            ((this.owner as any)[`figure_${i}`] as Laya.Image).on(
                Laya.Event.CLICK,
                () => {
                    this.owner.figure.loadImage(
                        `resources/room/texture/game/figure/${this.room._roleList[i]}.png`
                    );
                    this.owner.rolelist.visible = false;
                }
            );
        }
    }

    public hideMenu() {
        this.owner.menu.visible = false;
    }
    public set headAsset(value: string) {
        this.player.headAsset = value;
        this._dirtyFlags.head = true;
        this._dirtyFlags.general = true;
        this.playFaceAni('huanfu');
    }
    public set deputyAsset(value: string) {
        this.player.deputyAsset = value;
        this._dirtyFlags.deputy = true;
        this._dirtyFlags.general = true;
        this.playFaceAni('huanfu');
    }
    public get headAsset() {
        return this.player.headAsset;
    }
    public get deputyAsset() {
        return this.player.deputyAsset;
    }

    public renderHead(): void {
        const his_generals =
            this.player.room.getData<Set<General>>('watch_generals');
        const prefix = sgs.getTranslation(`@prefix:${this.head?.id}`);
        const prefix_text = prefix.includes('@prefix:') ? '' : prefix;
        if (this.headOpen || his_generals?.has(this.head)) {
            const img =
                this.headAsset === '' || !this.headAsset
                    ? this.head
                    : this.headAsset;
            this.owner.general_single.setImage(img);
            this.owner.general_head.setImage(img);
            this.owner.general_single.qianfu.visible = !this.headOpen;
            this.owner.general_head.qianfu.visible = !this.headOpen;
            if (this.player.general_mode === 'single') {
                this.owner.name_bg.loadImage(
                    `resources/room/texture/game/name/${this.player.kingdom}.png`
                );
                this.owner.name_icon.loadImage(
                    `resources/card/texture/general/kingdom/${this.player.kingdom}.png`
                );
                this.owner.gname.text = `[color=#f2ff00]${prefix_text}[/color]${this.room.getTranslation(
                    this.head?.trueName
                )}`;
                this.owner.general_head.gname.text = ``;
            } else {
                this.owner.general_head.gname.text = `[color=#f2ff00]${prefix_text}[/color]${this.room.getTranslation(
                    this.head?.trueName
                )}`;
            }
        } else {
            this.owner.general_single.setImage(null);
            this.owner.general_head.setImage(null);
            this.owner.name_bg.loadImage(
                `resources/room/texture/game/name/qun.png`
            );
            this.owner.name_icon.texture = undefined;
            this.owner.gname.text = '主将';
            this.owner.general_head.gname.text = '主将';
            this.owner.general_single.qianfu.visible = false;
            this.owner.general_head.qianfu.visible = false;
        }
    }
    public renderDeputy(): void {
        const his_generals =
            this.player.room.getData<Set<General>>('watch_generals');
        if (this.deputyOpen || his_generals?.has(this.deputy)) {
            this.owner.general_deputy.setImage(
                this.deputyAsset === '' || !this.deputyAsset
                    ? this.deputy
                    : this.deputyAsset
            );
            this.owner.general_deputy.qianfu.visible = !this.deputyOpen;
            const prefix = sgs.getTranslation(`@prefix:${this.deputy?.id}`);
            const prefix_text = prefix.includes('@prefix:') ? '' : prefix;
            this.owner.general_deputy.gname.text = `[color=#f2ff00]${prefix_text}[/color]${this.room.getTranslation(
                this.deputy?.trueName
            )}`;
        } else {
            this.owner.general_deputy.setImage(null);
            this.owner.general_deputy.gname.text = '副将';
            this.owner.general_deputy.qianfu.visible = false;
        }
    }
    protected setSeatSprite(): void {
        this.owner.seat.loadImage(
            `resources/room/texture/game/seat_num/${this.seat}.png`
        );
    }
    public renderKingdom(): void {
        const kingdom = this.player.isYexinjia() ? 'ye' : this.kingdom;
        this.owner.handcard.loadImage(
            `resources/room/texture/game/hand/${
                kingdom === 'none' ? 'qun' : kingdom
            }.png`
        );
        if (this.camp_mode === 'kingdom') {
            if (this.kingdom === 'none') {
                this.owner.kingdom.visible = false;
                this.owner.guozhan_marks.visible = true;
                this.owner.handcard.loadImage(
                    'resources/room/texture/game/hand/qun.png'
                );
            } else {
                this.owner.kingdom.visible = true;
                this.owner.guozhan_marks.visible = false;
                const dashili = this.player.isBigKingdom();
                this.owner.kingdom.loadImage(
                    `resources/room/texture/game/kingdom/${
                        dashili ? 'dashili/' : ''
                    }${kingdom}.png`
                );
            }
        } else {
            this.renderHead();
            this.renderDeputy();
        }
    }
    public setFrame(name: string, visible?: boolean): void {
        if ((this.owner as any)[name]) {
            (this.owner as any)[name].visible = visible;
        }
    }

    public renderEquip(): void {
        const equips = this.player.equipCards.sort(
            (a, b) => a.subtype - b.subtype
        );
        this.clearEquipSlots();
        //武器和防具
        const weapons = equips.filter((v) => v.subtype === CardSubType.Weapon);
        const armors = equips.filter((v) => v.subtype === CardSubType.Armor);
        const weaponCount = weapons.length;
        const armorCount = armors.length;
        // 根据装备数量进行分配
        if (weaponCount === 0 && armorCount === 0) {
            // 已经清空，无需操作
        } else if (weaponCount === 1 && armorCount === 0) {
            this.setEquipSlot(0, 0, weapons[0], 0);
        } else if (armorCount === 1 && weaponCount === 0) {
            this.setEquipSlot(1, 0, armors[0], 0);
        } else if (weaponCount > 1 && armorCount === 0) {
            this.setEquipSlot(0, 0, weapons[0], 0);
            this.setEquipSlot(1, 0, weapons[1], 0);
        } else if (armorCount > 1 && weaponCount === 0) {
            this.setEquipSlot(0, 0, armors[0], 0);
            this.setEquipSlot(1, 0, armors[1], 0);
        } else if (weaponCount > 0 && armorCount > 0) {
            // 两种装备都存在的情况
            if (weaponCount === 1) {
                this.setEquipSlot(0, 0, weapons[0], 0);
            } else if (weaponCount > 1) {
                this.setEquipSlot(0, 0, weapons[0], 1);
                this.setEquipSlot(0, 1, weapons[1], 1);
            }

            if (armorCount === 1) {
                this.setEquipSlot(1, 0, armors[0], 0);
            } else if (armorCount > 1) {
                this.setEquipSlot(1, 0, armors[0], 1);
                this.setEquipSlot(1, 1, armors[1], 1);
            }
        }

        //坐骑和宝物
        const horses = equips.filter((v) => v.isHorse());
        const treasures = equips.filter(
            (v) => v.subtype === CardSubType.Treasure
        );
        const horsesCount = horses.length;
        const treasureCount = treasures.length;
        // 根据装备数量进行分配
        if (horsesCount === 0 && treasureCount === 0) {
            // 已经清空，无需操作
        } else if (horsesCount === 1 && treasureCount === 0) {
            this.setEquipSlot(2, 0, horses[0], 0);
        } else if (treasureCount === 1 && horsesCount === 0) {
            this.setEquipSlot(3, 0, treasures[0], 0);
        } else if (horsesCount > 1 && treasureCount === 0) {
            this.setEquipSlot(2, 0, horses[0], 0);
            this.setEquipSlot(3, 0, horses[1], 0);
        } else if (treasureCount > 1 && horsesCount === 0) {
            this.setEquipSlot(2, 0, treasures[0], 0);
            this.setEquipSlot(3, 0, treasures[1], 0);
        } else if (horsesCount > 0 && treasureCount > 0) {
            // 两种装备都存在的情况
            if (horsesCount === 1) {
                this.setEquipSlot(2, 0, horses[0], 0);
            } else if (horsesCount > 1) {
                this.setEquipSlot(2, 0, horses[0], 1);
                this.setEquipSlot(2, 1, horses[1], 1);
            }

            if (treasureCount === 1) {
                this.setEquipSlot(3, 0, treasures[0], 0);
            } else if (treasureCount > 1) {
                this.setEquipSlot(3, 0, treasures[0], 1);
                this.setEquipSlot(3, 1, treasures[1], 1);
            }
        }
    }
}

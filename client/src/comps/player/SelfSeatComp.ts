import { CardSubType } from '../../core/card/card.types';
import { UIEquip } from '../../ui/UIEquip';
import { UISelfSeat } from '../../ui/UISelfSeat';
import { PlayerComp } from './PlayerComp';

const { regClass, property } = Laya;

export const equipPos = [
    [
        [118, 31],
        [230, 31],
    ],
    [
        [118, 71],
        [230, 71],
    ],
    [
        [118, 110],
        [230, 110],
    ],
    [
        [118, 150],
        [230, 150],
    ],
    [
        [118, 189],
        [230, 189],
    ],
];

@regClass()
export class SelfSeatComp extends PlayerComp {
    declare owner: UISelfSeat;

    public isSelf: boolean = true;

    public tuoguan: boolean = false;

    onAwake(): void {
        super.onAwake();

        this.owner.item.onLongClick(() => {
            this.room.showPlayerInfo(this.player);
        });

        //预创建装备
        this.equips.push(
            [UIEquip.create(undefined), UIEquip.create(undefined)],
            [UIEquip.create(undefined), UIEquip.create(undefined)],
            [UIEquip.create(undefined), UIEquip.create(undefined)],
            [UIEquip.create(undefined), UIEquip.create(undefined)],
            [UIEquip.create(undefined), UIEquip.create(undefined)]
        );
        this.equips.forEach((array, index) => {
            array.forEach((equip, index_e) => {
                const pos = equipPos[index][index_e];
                equip.scale(1, 1);
                equip.pos(pos[0], pos[1]);
                (equip as any)['__sourceX'] = pos[0];
                this.owner.equips.addChild(equip);
                // equip.on(Laya.Event.CLICK, () => {
                //     console.log(array, index, index_e);
                // });
            });
        });
    }

    public set headAsset(value: string) {
        this.player.headAsset = value;
        this._dirtyFlags.head = true;
        this._dirtyFlags.general = true;
        this.playFaceAni('huanfu', {}, this.owner.general_head);
    }
    public set deputyAsset(value: string) {
        this.player.deputyAsset = value;
        this._dirtyFlags.deputy = true;
        this._dirtyFlags.general = true;
        this.playFaceAni('huanfu', {}, this.owner.general_deputy);
    }
    public get headAsset() {
        return this.player.headAsset;
    }
    public get deputyAsset() {
        return this.player.deputyAsset;
    }

    public renderHead(): void {
        this.owner.general_head.setImage(
            this.headAsset === '' || !this.headAsset
                ? this.head
                : this.headAsset
        );
        const prefix = sgs.getTranslation(`@prefix:${this.head?.id}`);
        const prefix_text = prefix.includes('@prefix:') ? '' : prefix;
        this.owner.general_head.gname.text = `[color=#f2ff00]${prefix_text}[/color]${this.room.getTranslation(
            this.head?.trueName
        )}`;
        this.owner.general_head.setQianfu(!this.headOpen, false);
    }
    public renderDeputy(): void {
        this.owner.general_deputy.setImage(
            this.deputyAsset === '' || !this.deputyAsset
                ? this.deputy
                : this.deputyAsset
        );
        const prefix = sgs.getTranslation(`@prefix:${this.deputy?.id}`);
        const prefix_text = prefix.includes('@prefix:') ? '' : prefix;
        this.owner.general_deputy.gname.text = `[color=#f2ff00]${prefix_text}[/color]${this.room.getTranslation(
            this.deputy?.trueName
        )}`;
        this.owner.general_deputy.setQianfu(!this.deputyOpen, false);
    }
    protected setSeatSprite(): void {
        this.owner.seat.loadImage(
            `resources/room/texture/game/seat_num/self/${this.seat}.png`
        );
    }
    public renderKingdom(): void {
        let kingdom = this.kingdom.includes('ye') ? 'ye' : this.kingdom;
        if (kingdom === 'none') {
            const g = this.head?.kingdom ?? this.deputy?.kingdom ?? 'qun';
            if (this.game.kingdomIsGreaterThenHalf(g, true)) {
                kingdom = 'ye';
            } else {
                kingdom = g;
            }
        }
        this.owner.handcard.loadImage(
            `resources/room/texture/game/hand/${kingdom}.png`
        );
        this.owner.general_head.namebg.loadImage(
            `resources/room/texture/game/name/${kingdom}.png`
        );
        this.owner.general_deputy.namebg.loadImage(
            `resources/room/texture/game/name/${kingdom}.png`
        );
        if (this.camp_mode === 'kingdom') {
            const dashili = this.player.isBigKingdom();
            this.owner.kingdom.loadImage(
                `resources/room/texture/game/kingdom/${
                    dashili ? 'dashili/' : ''
                }${kingdom}.png`
            );
            this.owner.general_head.name_icon.loadImage(
                `resources/room/texture/game/selfseat/head.png`
            );
            this.owner.general_deputy.name_icon.loadImage(
                `resources/room/texture/game/selfseat/deputy.png`
            );
        } else {
            this.renderHead();
            this.renderDeputy();
            this.owner.general_head.name_icon.loadImage(
                `resources/card/texture/general/kingdom/${
                    this.head?.kingdom ?? 'qun'
                }.png`
            );
            this.owner.general_deputy.name_icon.loadImage(
                `resources/card/texture/general/kingdom/${
                    this.deputy?.kingdom ?? 'qun'
                }.png`
            );
        }
    }
    public setFrame(name: string, visible?: boolean): void {
        (this.owner.general_head as any)[name].visible = visible;
        (this.owner.general_deputy as any)[name].visible = visible;
    }

    public playFaceAni(ani: string, data?: any, addTo?: any): void {
        if (ani === 'fuhuo' || ani === 'huanfu') {
            const pos = data?.pos;
            if (pos === 'head')
                super.playFaceAni(ani, data, this.owner.general_head);
            if (pos === 'deputy')
                super.playFaceAni(ani, data, this.owner.general_deputy);
            return;
        }
        super.playFaceAni(ani, data, addTo);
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
            this.setEquipSlot(4, 0, treasures[0], 0);
        } else if (horsesCount > 1 && treasureCount === 0) {
            this.setEquipSlot(2, 0, horses[0], 0);
            this.setEquipSlot(3, 0, horses[1], 0);
            this.setEquipSlot(4, 0, horses[2], 0);
        } else if (treasureCount > 1 && horsesCount === 0) {
            this.setEquipSlot(4, 0, treasures[0], 0);
            this.setEquipSlot(3, 0, treasures[1], 0);
            this.setEquipSlot(2, 0, treasures[2], 0);
        } else if (horsesCount > 0 && treasureCount > 0) {
            if (treasureCount >= 2) {
                if (treasureCount === 2) {
                    this.setEquipSlot(3, 0, treasures[0], 0);
                    this.setEquipSlot(4, 0, treasures[1], 0);
                } else if (treasureCount === 3) {
                    this.setEquipSlot(3, 0, treasures[0], 1);
                    this.setEquipSlot(3, 1, treasures[1], 1);
                    this.setEquipSlot(4, 0, treasures[2], 0);
                } else {
                    this.setEquipSlot(3, 0, treasures[0], 1);
                    this.setEquipSlot(3, 1, treasures[1], 1);
                    this.setEquipSlot(4, 0, treasures[2], 1);
                    this.setEquipSlot(4, 1, treasures[3], 1);
                }

                // 坐骑占用槽位 2
                if (horsesCount === 1) {
                    this.setEquipSlot(2, 0, horses[0], 0);
                } else if (horsesCount > 1) {
                    this.setEquipSlot(2, 0, horses[0], 1);
                    this.setEquipSlot(2, 1, horses[1], 1);
                }
            } else if (treasureCount === 1) {
                this.setEquipSlot(4, 0, treasures[0], 0);

                // 坐骑占用槽位 2 3
                if (horsesCount === 1) {
                    this.setEquipSlot(2, 0, horses[0], 0);
                } else if (horsesCount === 2) {
                    this.setEquipSlot(2, 0, horses[0], 0);
                    this.setEquipSlot(3, 0, horses[1], 0);
                } else if (horsesCount === 3) {
                    this.setEquipSlot(2, 0, horses[0], 1);
                    this.setEquipSlot(2, 1, horses[1], 1);
                    this.setEquipSlot(3, 0, horses[2], 0);
                } else {
                    this.setEquipSlot(2, 0, horses[0], 1);
                    this.setEquipSlot(2, 1, horses[1], 1);
                    this.setEquipSlot(3, 0, horses[2], 1);
                    this.setEquipSlot(3, 1, horses[3], 1);
                }
            }
        }
    }
}

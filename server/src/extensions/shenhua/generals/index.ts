import { Gender } from '../../../core/general/general.type';
import { caoren } from './feng/caoren';
import { huangzhong } from './feng/huangzhong';
import { weiyan } from './feng/weiyan';
import { xiahouyuan } from './feng/xiahouyuan';
import { xiaoqiao } from './feng/xiaoqiao';
import { yuji } from './feng/yuji';
import { zhangjiao } from './feng/zhangjiao';
import { zhoutai } from './feng/zhoutai';
import { diaochan } from './god/diaochan';
import { dianwei } from './huo/dianwei';
import { pangde } from './huo/pangde';
import { pangtong } from './huo/pangtong';
import { taishici } from './huo/taishici';
import { wolong } from './huo/wolong';
import { xunyu } from './huo/xunyu';
import { yanliangwenchou } from './huo/yanliangwenchou';
import { yuanshao } from './huo/yuanshao';
import { haozhao } from './lei/haozhao';
import { zhugezhan } from './lei/zhugezhan';
import { caopi } from './lin/caopi';
import { dongzhuo } from './lin/dongzhuo';
import { jiaxu } from './lin/jiaxu';
import { lusu } from './lin/lusu';
import { menghuo } from './lin/menghuo';
import { sunjian } from './lin/sunjian';
import { xuhuang } from './lin/xuhuang';
import { zhurong } from './lin/zhurong';
import { caiwenji } from './shan/caiwenji';
import { dengai } from './shan/dengai';
import { jiangwei } from './shan/jiangwei';
import { liushan } from './shan/liushan';
import { sunce } from './shan/sunce';
import { zhanghe } from './shan/zhanghe';
import { zhangzhaozhanghong } from './shan/zhangzhaozhanghong';
import { zuoci } from './shan/zuoci';
import { wangji } from './yin/wangji';
import { wangping } from './yin/wangping';

export const ShenHua_Feng = sgs.Package('ShenHua.Feng');

ShenHua_Feng.addGenerals([
    xiahouyuan,
    caoren,
    huangzhong,
    weiyan,
    xiaoqiao,
    zhoutai,
    zhangjiao,
    yuji,
]);

export const ShenHua_Huo = sgs.Package('ShenHua.Huo');

ShenHua_Huo.addGenerals([
    dianwei,
    xunyu,
    wolong,
    pangtong,
    taishici,
    pangde,
    yanliangwenchou,
    yuanshao,
]);

export const ShenHua_Lin = sgs.Package('ShenHua.Lin');

ShenHua_Lin.addGenerals([
    xuhuang,
    caopi,
    menghuo,
    zhurong,
    sunjian,
    lusu,
    dongzhuo,
    jiaxu,
]);

export const ShenHua_Shan = sgs.Package('ShenHua.Shan');

ShenHua_Shan.addGenerals([
    zhanghe,
    dengai,
    jiangwei,
    liushan,
    sunce,
    zhangzhaozhanghong,
    zuoci,
    caiwenji,
]);

export const ShenHua_Yin = sgs.Package('XingHuo.Yin');

ShenHua_Yin.addGenerals([
    wangji,
    sgs.General({
        name: 'kuailiangkuaiyue',
        kingdom: 'wei',
        hp: 3,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'yanyan',
        kingdom: 'shu',
        hp: 4,
        gender: Gender.Male,
    }),
    wangping,
    sgs.General({
        name: 'luji',
        kingdom: 'wu',
        hp: 3,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'sunliang',
        kingdom: 'wu',
        hp: 3,
        gender: Gender.Male,
        lord: true,
    }),
    sgs.General({
        name: 'xuyou',
        kingdom: 'qun',
        hp: 3,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'luzhi',
        kingdom: 'qun',
        hp: 3,
        gender: Gender.Male,
    }),
]);

export const ShenHua_Lei = sgs.Package('XingHuo.Lei');

ShenHua_Lei.addGenerals([
    haozhao,
    sgs.General({
        name: 'guanqiujian',
        kingdom: 'wei',
        hp: 4,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'chendao',
        kingdom: 'shu',
        hp: 4,
        gender: Gender.Male,
    }),
    zhugezhan,
    sgs.General({
        name: 'zhoufei',
        kingdom: 'wu',
        hp: 3,
        gender: Gender.Female,
    }),
    sgs.General({
        name: 'lukang',
        kingdom: 'wu',
        hp: 4,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'lei.yuanshu',
        kingdom: 'qun',
        hp: 4,
        gender: Gender.Male,
        lord: true,
    }),
    sgs.General({
        name: 'zhangxiu',
        kingdom: 'qun',
        hp: 4,
        gender: Gender.Male,
    }),
]);

export const ShenHua_Shen = sgs.Package('ShenHua.Shen');

ShenHua_Shen.addGenerals([
    sgs.General({
        name: 'god.guanyu',
        kingdom: 'god',
        hp: 5,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'god.lvmeng',
        kingdom: 'god',
        hp: 3,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'god.zhouyu',
        kingdom: 'god',
        hp: 4,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'god.zhugeliang',
        kingdom: 'god',
        hp: 3,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'god.lvbu',
        kingdom: 'god',
        hp: 5,
        gender: Gender.Female,
    }),
    sgs.General({
        name: 'god.caocao',
        kingdom: 'god',
        hp: 3,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'god.zhaoyun',
        kingdom: 'god',
        hp: 2,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'god.simayi',
        kingdom: 'god',
        hp: 4,
        gender: Gender.Male,
    }),
    diaochan,
]);

export const XingHuo_Shen = sgs.Package('XingHuo.Shen');

XingHuo_Shen.addGenerals([
    sgs.General({
        name: 'god.liubei',
        kingdom: 'god',
        hp: 6,
        gender: Gender.Female,
    }),
    sgs.General({
        name: 'god.luxun',
        kingdom: 'god',
        hp: 4,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'god.zhangliao',
        kingdom: 'god',
        hp: 4,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'god.ganning',
        kingdom: 'god',
        hp: [3, 6],
        gender: Gender.Male,
    }),
]);

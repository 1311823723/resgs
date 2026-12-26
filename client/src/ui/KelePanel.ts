import { S } from '../singleton';
import { KeleLayout, PackAction, activeIds, benchStart, packStart, packs, sameFactions, roomPackLabel, forming } from '../extensions/diy/packs';
import { UIGeneralAvatar } from './UIGeneralAvatar';

const colors: Record<string,string> = {wei:'#2a5b8a', shu:'#a23e2e', wu:'#287452', qun:'#685979'};
const labels: Record<string,string> = {wei:'魏', shu:'蜀', wu:'吴', qun:'群'};
type Tab = 'packs' | 'bench' | 'base';

/** 嵌在将池窗口内。只绘制服务端已确认的本房名单。 */
export class KelePanel extends Laya.Sprite {
    private tab: Tab = 'packs';
    private layout: KeleLayout;
    private base: string[];
    private selected = '';
    private action?: (a: PackAction) => void;

    constructor() {
        super();
        this.name = 'kele_panel';
        this.pos(12, 44).size(1080, 709);
    }

    set(layout: KeleLayout, generals: string[], action?: (a: PackAction) => void) {
        this.layout = layout;
        this.action = action;
        this.base = generals.filter(id => !id.startsWith('diy.'));
        this.selected = '';
        this.drawPage();
    }

    private clearPage() {
        for (const child of this.children.slice()) {
            if (child instanceof UIGeneralAvatar) child.scale(1, 1).pos(0, 0);
            child.destroy();
        }
        this.graphics.clear();
    }

    dispose() {
        this.clearPage();
        this.action = undefined;
        this.destroy();
    }

    private label(str: string, x: number, y: number, w: number, h: number, size=22, color='#fff6dd') {
        const t = new Laya.Text();
        t.text = str;
        t.font = 'Microsoft YaHei';
        t.fontSize = size;
        t.color = color;
        t.align = 'center';
        t.valign = 'middle';
        t.pos(x, y).size(w, h);
        this.addChild(t);
        return t;
    }

    private button(name: string, x: number, y: number, w: number, active: boolean, click?: () => void) {
        const t = this.label(name, x, y, w, 40, 22, active ? '#382411' : '#ffe3a9');
        t.bgColor = active ? '#ead3a1' : '#443729';
        t.borderColor = '#bc9d64';
        if (click) {
            t.mouseEnabled = true;
            t.on(Laya.Event.CLICK, click);
        }
    }

    private detail(id: string) {
        S.ui.general_dialog.content.set(sgs.generals.get(id), roomPackLabel(this.layout, id));
        S.ui.general_dialog.show();
    }

    private avatar(id: string, x: number, y: number, size: number, click?: () => void, dim=false) {
        const g = sgs.generals.get(id);
        const ui = UIGeneralAvatar.create(g);
        this.addChild(ui);
        ui.pos(x,y).scale(size / 100, size / 100);
        ui.img.grayed = dim;
        ui.bindTapAvatar(click ?? (() => this.detail(id)));
        const kingdoms = [g.kingdom].flat();
        kingdoms.forEach((f,i) => {
            const badge = this.label(labels[f], x+1+i*21, y+1, 21, 21, 17, '#ffffff');
            badge.bgColor = colors[f];
            badge.mouseEnabled = false;
        });
    }

    private drawPage() {
        this.clearPage();
        const ids = activeIds(this.layout);
        const n = ids.filter(id => sgs.generals.get(id).kingdom.includes('wei')).length;
        this.graphics.drawRect(0,0,1080,709,'#292722');
        const tabs: [Tab,string][] = [['packs','尅乐七包'],['bench','轮换与筹备'],['base','基础武将']];
        tabs.forEach(([key,text],i) => this.button(text, 10+i*134, 8, 126, this.tab===key, () => {
            this.tab = key;
            this.selected = '';
            this.drawPage();
        }));
        this.label('将池 ' + (this.base.length+ids.length) + ' 张　四方各可搭 ' + (19+n) + ' 张',420,8,455,40,23);
        if (this.action) this.button('恢复默认',905,8,161,false,()=>this.action({kind:'reset'}));
        if (this.tab === 'bench') return this.drawBench();
        if (this.tab === 'base') {
            this.base.forEach((id,i) => this.avatar(id, 13+i%11*96, 60+Math.floor(i/11)*86,82));
            this.label('国战 2019 · 魏蜀吴群各 19 张，不含君主。点击头像查看技能。',0,667,1080,36,20);
            return;
        }
        packs.forEach((p,i) => {
            const y = 58+i*87, enabled = this.layout.enabled[i];
            this.graphics.drawRect(6,y,1068,84,i%2 ? '#36312a' : '#403a31');
            this.label(p.name,7,y+7,173,36,25,enabled?'#ffe1a5':'#beb7a6');
            const group = this.layout.ids.slice(packStart[i],packStart[i]+p.ids.length);
            const dual = group.length === 6;
            this.label(dual ? '双势力 · 各组 1 张' : '单势力 · 各 2 张',7,y+43,173,32,18,'#d3c6ae');
            const stride = 752 / group.length;
            group.forEach((id,j) => this.avatar(id,Math.round(177+(j+0.5)*stride-40),y+2,80,undefined,!enabled));
            this.button(enabled?'已启用':'已停用',941,y+22,119,enabled,this.action ?
                () => this.action({kind:'enable',pack:i,enabled:!enabled}) : undefined);
        });
        this.label(this.action?'点击头像查看技能。点击右侧开关整包启停，进入「轮换与筹备」单独换将。':'点击头像查看技能。只有房主可以在开局前调整将池。',0,670,1080,32,20);
    }

    private drawBench() {
        const ids = this.layout.ids;
        this.label(this.action?'点头像查看技能。点「选择换入」后，选择下方相同势力组合的武将互换。':'轮换席暂不参加发将。房主可以在开局前进行轮换。',0,51,1080,40,22);
        ids.slice(benchStart).forEach((id,i) => {
            const x=262+300*i, y=108;
            const choose = this.action ? () => {this.selected=id;this.drawPage();} : undefined;
            this.graphics.drawRect(x,y,256,94,'#443b30',this.selected===id?'#f7c054':'#827460',2);
            this.avatar(id,x+6,y+6,82);
            const t=this.label(sgs.getTranslation(id),x+90,y+4,163,38,22);
            this.button(this.action?(this.selected===id?'已选择':'选择换入'):'查看详情',x+101,y+45,140,this.selected===id,
                choose ?? (()=>this.detail(id)));
            t.mouseEnabled = !!choose;
            if (choose) t.on(Laya.Event.CLICK,choose);
        });
        if (!this.selected) {
            this.graphics.drawRect(10,256,1060,402,'#383229');
            this.label(forming.name+'　·　筹备中　'+forming.ids.length+' / '+forming.slots.length,0,279,1080,50,30,'#ffe1a5');
            const loans = forming.slots.filter(s=>s.lentTo).map(s=>s.f+'·'+sgs.getTranslation(s.id)+'暂借「'+s.lentTo+'」');
            this.label('点击头像查看技能。'+(loans.length?loans.join('、')+'，其余筹备武将暂不发将。':'筹备中的武将暂不发将。'),0,335,1080,36,22);
            forming.slots.forEach((slot,i)=>{
                const x=26+i*129, y=405;
                if(slot.id) {
                    this.avatar(slot.id,x,y,122);
                    if (slot.lentTo) this.label('借至'+slot.lentTo,x,y+122,122,30,19,'#ead3a1');
                }
                else {
                    this.graphics.drawRect(x,y,122,122,'#292722','#aa926a',2);
                    this.label(slot.f,x,y+14,122,56,36,'#e7cd9c');
                    this.label('待设计',x,y+71,122,35,21,'#d3c6ae');
                }
            });
            const holes = forming.slots.filter(s=>!s.id).map(s=>s.f);
            this.label('还缺 '+[...new Set(holes)].map(f=>f+' '+holes.filter(v=>v===f).length+' 张').join('、'),0,564,1080,44,24,'#ead3a1');
            return;
        }
        const incoming=this.selected;
        const options=activeIds(this.layout).filter(id=>sameFactions(id,incoming));
        this.button('返回筹备包',455,230,170,false,()=>{this.selected='';this.drawPage();});
        this.label(options.length?'选择换出对象　·　'+sgs.getTranslation(incoming)+' 将加入对方所在的包':'没有匹配的位置，请先启用相应扩展包。',0,296,1080,44,23,'#ffe1a5');
        options.forEach((outgoing,i)=>{
            const x=5+i%5*214,y=345+Math.floor(i/5)*172;
            const pack=packs.find((p,j)=>ids.indexOf(outgoing)<packStart[j]+p.ids.length);
            const swap=()=>this.action({kind:'swap',incoming,outgoing});
            this.avatar(outgoing,x+57,y,100,swap);
            this.button(pack.name,x+27,y+108,160,false,swap);
        });
    }
}

// 原创技能与 V1 内置技能使用同一套效果和选择器，声明本身不改变游戏状态。
// 将每名武将的技能定义放在独立模块，在这里导入，然后加入 diySkills。
export type DiySkill = {
    id: `diy.${string}.${string}`;
    name: string;
    desc: string;
    install(skill: ReturnType<typeof sgs.Skill>): void;
};

export const diySkills: readonly DiySkill[] = [];

export function installDiySkills(
    required: Set<string>,
    definitions = diySkills,
) {
    const seen = new Set<string>();
    for (const def of definitions) {
        if (
            !/^diy\.[a-zA-Z0-9_]+\.[a-zA-Z0-9_]+$/.test(def.id) ||
            !def.name.trim() ||
            !def.desc.trim()
        )
            throw Error('自制技能需要独立 ID、名称和说明 ' + def.id);
        if (seen.has(def.id) || sgs.getSkill(def.id))
            throw Error('自制技能 ID 重复 ' + def.id);
        seen.add(def.id);
        if (!required.has(def.id)) continue;
        const skill = sgs.Skill({ name: def.id });
        def.install(skill);
        if (!skill.effects.length) throw Error('自制技能缺少效果 ' + def.id);
        sgs.SkillSetting(skill, { name: def.name, desc: def.desc });
    }
    for (const id of required) {
        const skill = sgs.getSkill(id);
        if (!skill || (id.startsWith('diy.') && !seen.has(id)))
            throw Error('未注册的自制武将技能 ' + id);
    }
}

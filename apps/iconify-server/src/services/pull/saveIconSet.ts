import type { ExtendedIconifyIcon, IconifyInfo, IconifyJSON } from '@iconify/types';
import db from '@/database/prisma';
import { logger } from '@/router/tsrouter';
import { checkSvgIsAnimation } from '@packages/icons/server';

/** Iconify 的 top / left / width / height 会带小数，库里是整数列：和 Prisma 7 一样向零取整 */
const toInt = (value?: number) => (value === undefined ? undefined : Math.trunc(value));

export const saveIconSet = async (data: IconifyJSON, sha: string) => {
  const iconSetInfo = data.info;
  if (!iconSetInfo) {
    logger.error({ msg: '没有 data.info 的 iconSet' });
    return;
  }

  const prefix = data.prefix;
  // 图标 id 只在这里拼：prefix:name
  const iconId = (name: string) => `${prefix}:${name}`;
  // 总数为 0 也算隐藏
  const hidden = Boolean(iconSetInfo.hidden || iconSetInfo.total === 0);

  await db.transaction(async tx => {
    // ========== icon-set 录入 ==========

    const iconSetData = {
      name: iconSetInfo.name,
      sha,
      samples: [] as string[],
      last_modified: data.lastModified ? new Date(data.lastModified * 1e3) : undefined,
      palette: iconSetInfo.palette || false,
      version: iconSetInfo.version,
      hidden,
    };

    await tx.orm.IconSet.upsert({
      conflictOn: ['prefix'],
      create: {
        prefix,
        ...iconSetData,
      },
      update: iconSetData,
    });

    // 这次数据里留下的图标名（含别名）；集合里其余的图标最后要删
    const names = new Set<string>();

    // ========== icon-set 标签：整个换掉 ==========

    await tx.orm.IconSetTagRelationship.where({ icon_set_prefix: prefix }).deleteAll();

    // 隐藏的集合只存集合本身，不存标签和图标
    if (!hidden) {
      const tags = [
        ...(iconSetInfo.category ? [{ name: iconSetInfo.category, type: 'category' as const }] : []),
        // 上游可能给重复的 tag，重复的关系行会撞主键
        ...[...new Set(iconSetInfo.tags ?? [])].map(name => ({ name, type: 'tag' as const })),
      ];

      for (const { name, type } of tags) {
        await tx.orm.IconSetTag.upsert({
          conflictOn: ['name', 'type'],
          create: { name, type },
          update: {},
        });
        await tx.orm.IconSetTagRelationship.create({ icon_set_prefix: prefix, tag_name: name, tag_type: type });
      }

      // ========== icons 录入 ==========

      const icons = Object.entries(data.icons);

      for (const [name, icon] of icons) {
        if (icon.hidden) continue;

        const iconData = {
          prefix,
          body: icon.body,
          pid: null,
          top: toInt(icon.top ?? data.top ?? 0),
          left: toInt(icon.left ?? data.left ?? 0),
          width: toInt(icon.width ?? data.width ?? 16),
          height: toInt(icon.height ?? data.height ?? 16),
          h_flip: icon.hFlip ?? null,
          v_flip: icon.vFlip ?? null,
          animate: checkSvgIsAnimation(icon.body),
        };

        await tx.orm.Icon.upsert({
          conflictOn: ['id'],
          create: {
            id: iconId(name),
            name,
            ...iconData,
          },
          update: iconData,
        });

        names.add(name);
      }

      // ========== 设置 icon-set 的 sample ==========

      await tx.orm.IconSet.where({ prefix }).updateFirst({ samples: setIconSetSample(iconSetInfo, names, icons).map(iconId) });

      // ========== icons 别名录入 ==========

      for (const [name, alias] of Object.entries(data.aliases ?? {})) {
        // 别名和真图标同名时真图标优先，不然同一行会被改成别名、body 就丢了
        if (names.has(name)) continue;

        const parent = data.icons?.[alias.parent];
        // 父项只能是真图标：父项不存在或被隐藏时，这个别名取不到图形
        if (!parent || parent.hidden) continue;

        const aliasData = {
          prefix,
          body: null, // 别名不存 svg，取 pid 指向的父项
          pid: iconId(alias.parent),
          top: toInt(alias.top),
          left: toInt(alias.left),
          width: toInt(alias.width),
          height: toInt(alias.height),
          h_flip: alias.hFlip ?? null,
          v_flip: alias.vFlip ?? null,
          animate: null,
        };

        await tx.orm.Icon.upsert({
          conflictOn: ['id'],
          create: {
            id: iconId(name),
            name,
            ...aliasData,
          },
          update: aliasData,
        });

        names.add(name);
      }
    }

    // ========== 删掉上游已经没有的图标 ==========

    const stale = (await tx.orm.Icon.select('id', 'name').where({ prefix }).all()).filter(icon => !names.has(icon.name));
    for (const { id } of stale) await tx.orm.Icon.where({ id }).deleteAll();
  });
};

/** 优先用上游推荐的图标，不够按上游顺序补，最多 6 个 */
const setIconSetSample = (iconSetInfo: IconifyInfo, names: Set<string>, icons: [string, ExtendedIconifyIcon][]) => {
  const sample = new Set<string>();

  for (const name of [...(iconSetInfo.samples ?? []), ...icons.map(([name]) => name)]) {
    if (!names.has(name)) continue;
    sample.add(name);
    if (sample.size === 6) break;
  }

  return [...sample];
};

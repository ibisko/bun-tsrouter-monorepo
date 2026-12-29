import z from 'zod';
import db from '@/database/prisma';
import { procedure } from '@packages/tsrouter/server';
import { skipTaskTableSchema } from '@packages/utils/server';
import { and, or } from '@prisma/orm-sqlite/orm-client';

const listIconSetsSchema = skipTaskTableSchema.extend({
  kw: z.string().optional(),
  categoryId: z.string().optional(),
  tags: z.array(z.string()).optional(),
  palette: z.boolean().optional(),
});

const listIconSets = procedure.post(listIconSetsSchema, async ({ skip, take, kw, categoryId, tags, palette }) => {
  let iconSets = db.orm.IconSet.where({ hidden: false });

  if (palette !== undefined) {
    iconSets = iconSets.where({ palette });
  }

  if (categoryId) {
    iconSets = iconSets.where(iconSet => iconSet.relationships.some({ tag_name: categoryId, tag_type: 'category' }));
  }

  for (const name of tags ?? []) {
    iconSets = iconSets.where(iconSet => iconSet.relationships.some({ tag_name: name, tag_type: 'tag' }));
  }

  const keyword = kw?.trim();
  if (keyword) {
    const words = keyword.split(/[\s-]+/).filter(Boolean);

    iconSets = iconSets.where(iconSet =>
      or(and(...words.map(word => iconSet.name.like(`%${word}%`))), and(...words.map(word => iconSet.prefix.like(`%${word}%`)))),
    );
  }

  const { total } = await iconSets.aggregate(a => ({ total: a.count() }));
  // select 把字段写全并保持这个顺序：不写的话，返回的字段会按存储列的字母序排
  const rows = await iconSets
    .select('prefix', 'name', 'version', 'palette', 'last_modified', 'sha', 'samples')
    .include('icons', icons => icons.count())
    .include('relationships', relationships => relationships.select('tag_name', 'tag_type').orderBy(rel => rel.tag_name.asc()))
    .orderBy(iconSet => iconSet.prefix.asc()) // 不写的话是入库顺序，每次重新同步都不一样
    .offset(skip)
    .limit(take)
    .all();

  const data = rows.map(({ icons, relationships, ...iconSet }) => ({
    ...iconSet,
    samples: iconSet.samples as string[], // 库里按 Json 存，实际是图标 id 列表；不收敛类型的话 d.mts 会带进一大堆 Prisma 的类型
    _count: { icons },
    tags: relationships.map(({ tag_name, tag_type }) => ({ name: tag_name, type: tag_type })),
  }));

  return {
    skip,
    take,
    data,
    total,
  };
});

const listTags = procedure.get(
  z.object({
    type: z.enum(['tag', 'category']),
  }),
  async ({ type }) => {
    return await db.orm.IconSetTag.select('name', 'type').where({ type }).orderBy(tag => tag.name.asc()).all();
  },
);

export const iconSetRouter = {
  list: listIconSets,
  listTags,
};

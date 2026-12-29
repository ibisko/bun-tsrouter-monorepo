import z from 'zod';
import db from '@/database/prisma';
import type { Models } from '@prisma/generated/contract.d';
import { or } from '@prisma/orm-sqlite/orm-client';
import { procedure } from '@packages/tsrouter/server';
import { skipTaskTableSchema } from '@packages/utils/server';
import { checkSvgIsAnimation } from '@packages/icons/server';

type IconCollection = typeof db.orm.Icon;

/** 列表和详情共用的字段；body 不在里面，列表用不上 */
const listFields = ['id', 'name', 'pid', 'prefix', 'top', 'left', 'width', 'height', 'h_flip', 'v_flip', 'animate'] as const;

/** 列表查询，别名带上它指向的父项（不取父项的 body）；icon 列表优化不要 body */
const listQuery = (icons: IconCollection) => icons.select(...listFields).include('parent', parent => parent.select(...listFields));

/** 比 listQuery 多一个 body，父项的也取 */
const infoQuery = (icons: IconCollection) => icons.select(...listFields, 'body').include('parent', parent => parent.select(...listFields, 'body'));

/** 组装基础返回字段；parent 为别名指向的父项，item 缺省的字段回落取父项值（body 由调用方自行补充） */
function buildIconData(item: IconRecord, parent: IconBase = item) {
  return {
    id: item.id,
    ...(item.pid ? { pid: item.pid } : {}),
    prefix: item.prefix,
    name: item.name,
    top: item.top ?? parent.top!,
    left: item.left ?? parent.left!,
    width: item.width ?? parent.width!,
    height: item.height ?? parent.height!,
    h_flip: item.h_flip ?? parent.h_flip ?? undefined,
    v_flip: item.v_flip ?? parent.v_flip ?? undefined,
    animate: item.animate ?? parent.animate ?? undefined,
  };
}

const searchIconSchema = skipTaskTableSchema.extend({
  kw: z.string(),
  iconSets: z.array(z.string()).optional(),
  categoryId: z.string().nullish(),
  tags: z.array(z.string()).optional(),
  palette: z.boolean().optional(),
});

const listIcons = procedure.post(searchIconSchema, async ({ skip, take, kw, iconSets = [], categoryId, tags = [], palette }) => {
  let icons: IconCollection = db.orm.Icon;

  if (iconSets.length) {
    icons = icons.where(icon => icon.prefix.in(iconSets));
  }

  if (palette !== undefined) {
    icons = icons.where(icon => icon.icon_set.some({ palette }));
  }

  if (categoryId) {
    icons = icons.where(icon => icon.icon_set.some(iconSet => iconSet.relationships.some({ tag_name: categoryId, tag_type: 'category' })));
  }

  for (const name of tags) {
    icons = icons.where(icon => icon.icon_set.some(iconSet => iconSet.relationships.some({ tag_name: name, tag_type: 'tag' })));
  }

  const words = kw
    .trim()
    .split(/[\s-]+/)
    .filter(Boolean);

  for (const word of words) {
    icons = icons.where(icon => or(icon.name.eq(word), icon.name.like(`${word}-%`), icon.name.like(`%-${word}-%`), icon.name.like(`%-${word}`)));
  }

  const { total } = await icons.aggregate(a => ({ total: a.count() }));
  const rows = await listQuery(icons)
    .orderBy(icon => icon.id.asc()) // 不写的话顺序由查询计划决定
    .offset(skip)
    .limit(take)
    .all();

  // 外键保证了有 pid 就有 parent
  const data: Omit<IconInfo, 'body' | 'pid'>[] = rows.map(item => buildIconData(item, item.parent ?? undefined));

  return {
    skip,
    take,
    data,
    total,
  };
});

/** 这里仅从库里查 */
const getIconsInfo = procedure.post(
  z.object({
    icons: z.array(z.string()),
  }),
  async ({ icons }) => {
    const rows = await infoQuery(db.orm.Icon.where(icon => icon.id.in(icons))).all();

    const data: IconInfo[] = rows.map(item => {
      const parent = item.parent ?? undefined;
      const body = (parent ?? item).body!;
      return {
        ...buildIconData(item, parent),
        body,
        animate: checkSvgIsAnimation(body),
      };
    });

    return data;
  },
);

export const iconRouter = {
  list: listIcons,
  getIcons: getIconsInfo,
};

type IconInfo = {
  id: string;
  pid?: string;

  name: string;
  body: string;
  top: number;
  left: number;
  width: number;
  height: number;
  h_flip?: boolean; // 存在的
  v_flip?: boolean; // 存在的
  animate?: boolean; // 是否存在动画

  // 单独拿出来
  prefix: string;
};

type IconBase = Pick<Models.Icon, (typeof listFields)[number]>;

type IconRecord = IconBase & {
  parent: IconBase | null; // include 的类型里带着 null
};

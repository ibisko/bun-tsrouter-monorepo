import { Button, Card, cn } from '@packages/ui';
import { FluentDarkTheme24Filled } from '@packages/icons';
import { themeActions } from '@/stores/theme';
import { useNavigate, useParams } from '@tanstack/react-router';
import { createContext, useContext, useEffect, useRef, type ComponentType, type ReactNode } from 'react';
import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { tsxChildrenExtensions } from '@/components/CodemirrorEditor/tsxExtensions';

export type Section = {
  /** 路由参数，也是这个组件的地址：/button */
  id: string;
  title: string;
  description: ReactNode;
  Demo: ComponentType;
  /** 示例的源码，页面里展示的就是它在跑的那份文件：示例里每个带 title 的 DemoBlock 下面摆它自己那一截。关键代码手写的示例不用传 */
  code?: string;
};

export type SectionGroup = {
  title: string;
  sections: Section[];
};

/** 示例的源码。ComponentSection 传进来之后，里面的 DemoBlock 会把自己那一段代码摆出来 */
const DemoSourceContext = createContext<string | undefined>(undefined);

/** 去掉首尾空行和公共缩进 */
const dedent = (text: string) => {
  const lines = text.replace(/^\n+/, '').replace(/\s+$/, '').split('\n');
  const used = lines.filter(line => line.trim());
  const indent = Math.min(...used.map(line => line.length - line.trimStart().length));
  return lines.map(line => line.slice(indent)).join('\n');
};

/**
 * 从示例的源码里取出 title 那个 DemoBlock 里面的代码
 * 摆的就是文件里写的那几行，和跑着的不会不一致。title 得写成字符串才找得到
 */
const demoBlockCode = (source: string, title: string) => {
  const open = source.indexOf(`<DemoBlock title="${title}"`);
  if (open === -1) return;

  const start = source.indexOf('>', open) + 1;
  // 里面可能还嵌着 DemoBlock，要数到和自己配对的那一个闭合标签
  const tags = /<\/?DemoBlock\b/g;
  tags.lastIndex = start;
  let depth = 1;
  for (let match = tags.exec(source); match; match = tags.exec(source)) {
    depth += match[0] === '</DemoBlock' ? -1 : 1;
    if (depth === 0) return dedent(source.slice(start, match.index));
  }
};

// 示例里用来把多组用法分开摆的小容器
type DemoBlockProps = {
  title?: ReactNode;
  children: ReactNode;
  /** 默认横向排列、自动换行；传 flex-col 或 grid 可以换排布 */
  className?: string;
};

export const DemoBlock = ({ title, children, className }: DemoBlockProps) => {
  // 这一页直接摆代码时，自己那一截跟在示例下面
  const source = useContext(DemoSourceContext);
  const code = source && typeof title === 'string' ? demoBlockCode(source, title) : undefined;

  return (
    <div className={cn('flex flex-wrap gap-3 w-full', className)}>
      {title && <div className="w-full font-medium text-muted-foreground">{title}</div>}
      {children}
      {code && <CodemirrorEditor className="w-full col-span-full overflow-hidden" value={code} extensions={[tsxChildrenExtensions]} />}
    </div>
  );
};

/** 一个组件的一页：标题、说明、示例 */
export const ComponentSection = ({ title, description, Demo, code }: Section) => (
  <section className="flex flex-col gap-3 max-w-3xl">
    {/* wrap-anywhere 是给 TableFetchWaterfallGallery 这种很长的标识符兜底，放不下时才从中间断开 */}
    <div className="min-w-0">
      <h1 className="text-2xl font-black wrap-anywhere">{title}</h1>
      {description && <p className="mt-1 wrap-anywhere text-sm text-muted-foreground">{description}</p>}
    </div>

    <Card>
      <DemoSourceContext value={code}>
        <Demo />
      </DemoSourceContext>
    </Card>
  </section>
);

/**
 * 整个站点的菜单：窄屏是顶部一行可以横向滑动，宽屏是左侧固定导航
 * 点一项就跳到那个组件的地址，高亮跟着路由走
 */
export const ShowcaseNav = ({ groups }: { groups: SectionGroup[] }) => {
  const navigate = useNavigate();
  // 点导航、前进后退、直接输入地址，高亮都按当前路由算
  const activeId = useParams({ strict: false }).sectionId;
  const listRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  // 高亮项变化时让它留在导航的可见范围内：宽屏的列表比一屏高，窄屏的一行也比一屏宽
  // 两个容器都带 relative，下面的 offsetTop / offsetLeft 参照的才是容器自己
  useEffect(() => {
    const selector = `[data-section-id="${activeId}"]`;

    const list = listRef.current;
    const desktopItem = list?.querySelector<HTMLElement>(selector);
    if (
      list &&
      desktopItem &&
      (desktopItem.offsetTop < list.scrollTop || desktopItem.offsetTop + desktopItem.offsetHeight > list.scrollTop + list.clientHeight)
    ) {
      list.scrollTop = desktopItem.offsetTop - list.clientHeight / 2;
    }

    const row = rowRef.current;
    const mobileItem = row?.querySelector<HTMLElement>(selector);
    if (
      row &&
      mobileItem &&
      (mobileItem.offsetLeft < row.scrollLeft || mobileItem.offsetLeft + mobileItem.offsetWidth > row.scrollLeft + row.clientWidth)
    ) {
      row.scrollLeft = mobileItem.offsetLeft - row.clientWidth / 2 + mobileItem.offsetWidth / 2;
    }
  }, [activeId]);

  const navItem = (section: Section) => {
    const active = activeId === section.id;
    return (
      <Button
        key={section.id}
        data-section-id={section.id}
        size="sm"
        variant={active ? 'secondary' : 'ghost'}
        className={cn('shrink-0 justify-start', !active && 'text-muted-foreground')}
        onClick={() => navigate({ to: '/$sectionId', params: { sectionId: section.id } })}>
        {section.title}
      </Button>
    );
  };

  const themeToggle = (
    <Button variant="ghost" size="icon-sm" onClick={themeActions.switchTheme}>
      <FluentDarkTheme24Filled className="size-5" />
    </Button>
  );

  return (
    // nav 自己不占布局位置（contents），里面的两种导航直接参与布局根节点的排列
    <nav className="contents">
      {/* 窄屏：顶部一行，主题切换固定在最右边 */}
      <div className="flex shrink-0 items-center gap-1 border-b px-2 py-2 lg:hidden">
        <div ref={rowRef} className="relative flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {groups.map(group => group.sections.map(navItem))}
        </div>
        {themeToggle}
      </div>

      {/* 宽屏：左侧固定导航，列表自己滚动 */}
      <aside className="hidden w-56 shrink-0 lg:block">
        <div className="flex h-full flex-col border-r">
          <div ref={listRef} className="relative flex-1 overflow-y-auto p-2">
            {groups.map(group => (
              <div key={group.title} className="mb-3 flex flex-col gap-0.5">
                <div className="px-3 py-1 font-bold font-mono">{group.title}</div>
                {group.sections.map(navItem)}
              </div>
            ))}
          </div>
          <div className="border-t p-2">{themeToggle}</div>
        </div>
      </aside>
    </nav>
  );
};

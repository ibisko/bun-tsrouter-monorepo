import type { SectionGroup } from './showcase';
import { AsyncSwitchDemo } from './demos/AsyncSwitchDemo';
import asyncSwitchCode from './demos/AsyncSwitchDemo.tsx?raw';
import { ButtonDemo } from './demos/ButtonDemo';
import buttonCode from './demos/ButtonDemo.tsx?raw';
import { CardDemo } from './demos/CardDemo';
import cardCode from './demos/CardDemo.tsx?raw';
import { CnDemo } from './demos/CnDemo';
import { CodeDemo } from './demos/CodeDemo';
import codeCode from './demos/CodeDemo.tsx?raw';
import { CollapseDemo } from './demos/CollapseDemo';
import collapseCode from './demos/CollapseDemo.tsx?raw';
import { ConfirmDialogDemo } from './demos/ConfirmDialogDemo';
import confirmDialogCode from './demos/ConfirmDialogDemo.tsx?raw';
import { ContextMenuDemo } from './demos/ContextMenuDemo';
import contextMenuCode from './demos/ContextMenuDemo.tsx?raw';
import { DescriptionsDemo } from './demos/DescriptionsDemo';
import descriptionsCode from './demos/DescriptionsDemo.tsx?raw';
import { DialogDemo } from './demos/DialogDemo';
import dialogCode from './demos/DialogDemo.tsx?raw';
import { FormDemo } from './demos/FormDemo';
import { HRDemo } from './demos/HRDemo';
import hrCode from './demos/HRDemo.tsx?raw';
import { IconifyDemo } from './demos/IconifyDemo';
import iconifyCode from './demos/IconifyDemo.tsx?raw';
import { InputDemo } from './demos/InputDemo';
import inputCode from './demos/InputDemo.tsx?raw';
import { InputGroupDemo } from './demos/InputGroupDemo';
import inputGroupCode from './demos/InputGroupDemo.tsx?raw';
import { LoadingDivDemo } from './demos/LoadingDivDemo';
import loadingDivCode from './demos/LoadingDivDemo.tsx?raw';
import { MultiSelectDemo } from './demos/MultiSelectDemo';
import multiSelectCode from './demos/MultiSelectDemo.tsx?raw';
import { PaginationDemo } from './demos/PaginationDemo';
import paginationCode from './demos/PaginationDemo.tsx?raw';
import { PasswordInputDemo } from './demos/PasswordInputDemo';
import passwordInputCode from './demos/PasswordInputDemo.tsx?raw';
import { PopoverDemo } from './demos/PopoverDemo';
import popoverCode from './demos/PopoverDemo.tsx?raw';
import { SelectDemo } from './demos/SelectDemo';
import selectCode from './demos/SelectDemo.tsx?raw';
import { SwitchDemo } from './demos/SwitchDemo';
import switchCode from './demos/SwitchDemo.tsx?raw';
import { SwitchSliderDemo } from './demos/SwitchSliderDemo';
import switchSliderCode from './demos/SwitchSliderDemo.tsx?raw';
import { TableDemo } from './demos/TableDemo';
import tableCode from './demos/TableDemo.tsx?raw';
import { TableFetchWaterfallGalleryDemo } from './demos/TableFetchWaterfallGalleryDemo';
import { TextareaDemo } from './demos/TextareaDemo';
import textareaCode from './demos/TextareaDemo.tsx?raw';
import { TooltipDemo } from './demos/TooltipDemo';
import tooltipCode from './demos/TooltipDemo.tsx?raw';
import { TsRouterConnectionDemo } from './demos/TsRouterConnectionDemo';
import tsRouterConnectionCode from './demos/TsRouterConnectionDemo.tsx?raw';
import { TsRouterBasicDemo } from './demos/TsRouterBasicDemo';
import { TsRouterDownloadDemo } from './demos/TsRouterDownloadDemo';
import { TsRouterLoggerDemo } from './demos/TsRouterLoggerDemo';
import { TsRouterOptionsDemo } from './demos/TsRouterOptionsDemo';
import { TsRouterPostFormDataDemo } from './demos/TsRouterPostFormDataDemo';
import { TsRouterPutFileDemo } from './demos/TsRouterPutFileDemo';
import { TsRouterPutFileXhrDemo } from './demos/TsRouterPutFileXhrDemo';
import { TsRouterSseDemo } from './demos/TsRouterSseDemo';
import { TsRouterWsDemo } from './demos/TsRouterWsDemo';
import { UseContainerFullScreenDemo } from './demos/UseContainerFullScreenDemo';
import { UseDebounceDemo } from './demos/UseDebounceDemo';
import { UseDelayedHoverDemo } from './demos/UseDelayedHoverDemo';
import { UseInitialDemo } from './demos/UseInitialDemo';
import { UseIntersectionObserverDemo } from './demos/UseIntersectionObserverDemo';
import { UseLocalStorageStateDemo } from './demos/UseLocalStorageStateDemo';
import { UseMergedRefsDemo } from './demos/UseMergedRefsDemo';
import { UseRafDemo } from './demos/UseRafDemo';
import { UseReachBottomDemo } from './demos/UseReachBottomDemo';
import { UseResizeObserverDemo } from './demos/UseResizeObserverDemo';
import { UseThrottleDemo } from './demos/UseThrottleDemo';
import { WaterfallGalleryDemo } from './demos/WaterfallGalleryDemo';
import waterfallGalleryCode from './demos/WaterfallGalleryDemo.tsx?raw';

// 每个示例是一个文件：Demo 是实际渲染的组件，code 是同一份文件的源码（?raw），示例里每个带 title 的 DemoBlock 摆的就是它自己写的那几行，和跑着的不会不一致。
// 关键代码不在 JSX 里的示例（Hook、cn 这些）不传 code，代码手写在示例文件里
export const sectionGroups: SectionGroup[] = [
  {
    title: 'TsRouter',
    sections: [
      {
        id: 'tsrouter-basic',
        title: '基本使用',
        description:
          '后端改了接口，前端的类型自动同步。后端定义接口、挂到 Bun.server、导出 AppRouter 类型，构建时生成给前端；前端拿它创建 Api，直接调用，参数和返回值都有类型。需要后端在跑。',
        Demo: TsRouterBasicDemo,
      },
      {
        id: 'tsrouter-sse',
        title: 'sse',
        description:
          '服务端推送：后端用 write 一条条发，前端拿到一个监听函数，每来一条回调一次。参数的类型同样从后端来；event.data 是字符串，要自己 parse。在组件里用 useSse，组件卸载时自动断开。需要后端在跑。',
        Demo: TsRouterSseDemo,
      },
      {
        id: 'tsrouter-post-form-data',
        title: 'postFormData',
        description: '用 FormData 上传：后端收到的就是 FormData，自己取字段，返回值的类型从后端来。需要后端在跑。',
        Demo: TsRouterPostFormDataDemo,
      },
      {
        id: 'tsrouter-put-file',
        title: 'putFile',
        description: '直接上传文件：请求体就是文件本身，文件名走请求头。需要后端在跑。',
        Demo: TsRouterPutFileDemo,
      },
      {
        id: 'tsrouter-put-file-xhr',
        title: 'putFileXhr',
        description: '和 putFile 是同一个接口，只是前端改用 XMLHttpRequest 发，所以有上传进度。需要后端在跑。',
        Demo: TsRouterPutFileXhrDemo,
      },
      {
        id: 'tsrouter-download',
        title: 'download',
        description: '下载文件：返回原始的 Response，body 是文件流，怎么用自己决定。需要后端在跑。',
        Demo: TsRouterDownloadDemo,
      },
      {
        id: 'tsrouter-ws',
        title: 'ws',
        description: 'WebSocket：返回的就是原生 WebSocket，收发都用它自己的 API。需要后端在跑。',
        Demo: TsRouterWsDemo,
      },
      {
        id: 'connection-test',
        title: '连接测试',
        description: '检测前端能不能连上后端：REST、SSE、WebSocket 各连一次，需要后端在跑。tsrouter 其余的测试在 server 的 *.test.ts 里。',
        Demo: TsRouterConnectionDemo,
        code: tsRouterConnectionCode,
      },
      {
        id: 'tsrouter-options',
        title: 'TsRouter 参数配置',
        description:
          'api/index.ts 里 new TsRouter 只用了 baseUrl 和 prefix，这里把其余四个参数逐个过一遍：超时、公共请求头、401 时刷新凭证、出错回调。每个参数下面是关键写法，可以直接试。它们只管 HTTP 请求，WebSocket 用不上。需要后端在跑。',
        Demo: TsRouterOptionsDemo,
      },
      {
        id: 'tsrouter-logger',
        title: '日志',
        description:
          '后端的日志：每个请求自带一个 logger，service 里直接记；请求本身和出错框架已经记好了。点了按钮，去跑着 pnpm run dev 的终端里看。需要后端在跑。',
        Demo: TsRouterLoggerDemo,
      },
    ],
  },
  {
    title: '图标',
    sections: [
      {
        id: 'iconify',
        title: 'Iconify',
        description:
          '图标选择器：搜 iconify 的图标、加进本项目的 packages/icons，代码在 src/components/iconify。搜索和预览走 iconify-server（apps/web/.env 的 VITE_ICONIFY_SERVER_URL），本项目已有的图标和 Add / Rewrite 走 apps/server 的 /api/iconify-local，Add / Rewrite 会直接写 packages/icons/src。两个服务都要在跑。',
        Demo: IconifyDemo,
        code: iconifyCode,
      },
    ],
  },
  {
    title: '数据展示',
    sections: [
      {
        id: 'table',
        title: 'Table',
        description: '表格。columns 描述每一列（tilte 是列名），fixed 加 stickyOffset 可以把列固定在左侧或右侧。',
        Demo: TableDemo,
        code: tableCode,
      },
      {
        id: 'pagination',
        title: 'Pagination',
        description: '上一页 / 下一页分页。用 skip（已经跳过的条数）而不是页码，当前页和总页数组件内部计算。',
        Demo: PaginationDemo,
        code: paginationCode,
      },
      {
        id: 'descriptions',
        title: 'Descriptions',
        description: '键值对列表，data 的每一项是一个 { title, value }，value 可以是 ReactNode。',
        Demo: DescriptionsDemo,
        code: descriptionsCode,
      },
      {
        id: 'waterfall-gallery',
        title: 'WaterfallGallery',
        description: '瀑布流虚拟列表，只渲染可视区域内的项。data 的每一项要有 key（默认是 id），高度由子项自己决定，每项等高时传 itemHeight。',
        Demo: WaterfallGalleryDemo,
        code: waterfallGalleryCode,
      },
      {
        id: 'table-fetch-waterfall-gallery',
        title: 'TableFetchWaterfallGallery',
        description: '带分页请求的瀑布流：api 收到 { skip, take } 并返回 TableResponse，滚到底部自动加载下一页，请求失败时底部出现重试按钮。',
        Demo: TableFetchWaterfallGalleryDemo,
      },
    ],
  },
  {
    title: '基础',
    sections: [
      {
        id: 'button',
        title: 'Button',
        description: '按钮。variant 配颜色，size 配尺寸（含三个只放图标的方形尺寸），link 为 true 时渲染成 a 标签。',
        Demo: ButtonDemo,
        code: buttonCode,
      },
      {
        id: 'card',
        title: 'Card',
        description: '内容卡片：纵向的 flex 容器，自带圆角、边框、阴影和内边距，里面的结构自己排。',
        Demo: CardDemo,
        code: cardCode,
      },
      {
        id: 'hr',
        title: 'HR',
        description: '分割线，传 title 后标题居中盖在线上。',
        Demo: HRDemo,
        code: hrCode,
      },
      {
        id: 'collapse',
        title: 'Collapse',
        description: '用 grid 行高做展开 / 收起动画的容器，默认隐藏。可以用 open 受控，也可以只用 className 交给 CSS 控制。',
        Demo: CollapseDemo,
        code: collapseCode,
      },
      {
        id: 'pre-code',
        title: 'PreCode',
        description: '带语言标签的代码块，不做语法高亮。默认宽度是 w-56，一般用 className 改成 w-full。',
        Demo: CodeDemo,
        code: codeCode,
      },
    ],
  },
  {
    title: '表单',
    sections: [
      {
        id: 'input',
        title: 'Input',
        description: '基础输入框，原生 input 的属性都能传。onEnter 在按下回车时触发，带 aria-invalid 时边框变红。',
        Demo: InputDemo,
        code: inputCode,
      },
      {
        id: 'input-group',
        title: 'InputGroup',
        description: '带 prefixSlot / suffixSlot 的输入框，插槽里可以放图标或文字。',
        Demo: InputGroupDemo,
        code: inputGroupCode,
      },
      {
        id: 'password-input',
        title: 'PasswordInput',
        description: '密码输入框，右侧的小眼睛切换是否明文。type 和 autoComplete 由组件内部决定，不能传。',
        Demo: PasswordInputDemo,
        code: passwordInputCode,
      },
      {
        id: 'textarea',
        title: 'Textarea',
        description:
          '高度跟着内容自动增长的文本域：rows 是初始行数，maxRows 是最多长到几行。高度是跟着 value 算的，要受控使用（传 value）才会增长。输入用 onTextChange 读取，输入法组合结束时才触发。',
        Demo: TextareaDemo,
        code: textareaCode,
      },
      {
        id: 'select',
        title: 'Select',
        description: '单选下拉，options 是 { label, value } 数组，label 可以是 ReactNode。点右侧的 × 清空时 onChange 收到 undefined。',
        Demo: SelectDemo,
        code: selectCode,
      },
      {
        id: 'multi-select',
        title: 'MultiSelect',
        description:
          '多选下拉，选中的项以标签展示，点标签上的 × 可以单个移除。options 可以平铺也可以分组（groupName + children）；分组只是组织数据，列表里不显示组名。',
        Demo: MultiSelectDemo,
        code: multiSelectCode,
      },
      {
        id: 'switch',
        title: 'Switch',
        description: '开关：checked + onCheckedChange 受控，也可以只用 defaultChecked。',
        Demo: SwitchDemo,
        code: switchCode,
      },
      {
        id: 'switch-slider',
        title: 'SwitchSlider',
        description: '滑块式的分段选择器，value 和 onChange 必传，只能受控使用。',
        Demo: SwitchSliderDemo,
        code: switchSliderCode,
      },
      {
        id: 'async-switch',
        title: 'AsyncSwitch',
        description: '异步开关：onCheck 请求期间禁用；它不会自己改 value，请求成功后由调用方更新。',
        Demo: AsyncSwitchDemo,
        code: asyncSwitchCode,
      },
      {
        id: 'form',
        title: 'Form',
        description: '和 react-hook-form 配套的表单项：传 name 和 control，rules 写校验规则，出错时在下方显示错误文案。',
        Demo: FormDemo,
      },
    ],
  },
  {
    title: '浮层',
    sections: [
      {
        id: 'dialog',
        title: 'Dialog',
        description: '对话框。只传 trigger 就能用，点击遮罩关闭；也可以用 open + onChange 受控。',
        Demo: DialogDemo,
        code: dialogCode,
      },
      {
        id: 'confirm-dialog',
        title: 'ConfirmDialog',
        description: '带取消和确认按钮的对话框。onConfirm 返回 Promise，resolve 后自动关闭，reject 时交给 onError 且不关闭。',
        Demo: ConfirmDialogDemo,
        code: confirmDialogCode,
      },
      {
        id: 'popover',
        title: 'Popover',
        description: '点击触发的气泡，side / align / offset 控制位置，showArrow 显示箭头。弹层里可以放能交互的内容。',
        Demo: PopoverDemo,
        code: popoverCode,
      },
      {
        id: 'tooltip',
        title: 'Tooltip',
        description: '悬停提示：side 控制方向，title 是提示文字。children 要是能接收 ref 的元素或组件。',
        Demo: TooltipDemo,
        code: tooltipCode,
      },
      {
        id: 'context-menu',
        title: 'ContextMenu',
        description: '右键菜单，menus 描述菜单项，customMenu 可以追加任意内容。子元素要是一个 DOM 元素。',
        Demo: ContextMenuDemo,
        code: contextMenuCode,
      },
      {
        id: 'loading-div',
        title: 'LoadingDiv',
        description: '加载遮罩：loading 为 true 时显示转圈。遮罩默认是 fixed 定位，用 maskClassName 改成 absolute 就只盖住自己的内容。',
        Demo: LoadingDivDemo,
        code: loadingDivCode,
      },
    ],
  },
  {
    title: 'Hooks',
    sections: [
      {
        id: 'use-debounce',
        title: 'useDebounce',
        description: '防抖：停止调用一段时间后才执行，回调用的是最新一次渲染的闭包。',
        Demo: UseDebounceDemo,
      },
      {
        id: 'use-throttle',
        title: 'useThrottle',
        description: '节流：一段时间内最多执行一次，默认开头和结尾各触发一次。',
        Demo: UseThrottleDemo,
      },
      {
        id: 'use-raf',
        title: 'useRaf',
        description: '把回调合并到下一帧执行，同一帧内调用多次只执行一次。',
        Demo: UseRafDemo,
      },
      {
        id: 'use-intersection-observer',
        title: 'useIntersectionObserver',
        description: '观察元素是否进入视口，返回 ref 和 isIntersecting。',
        Demo: UseIntersectionObserverDemo,
      },
      {
        id: 'use-resize-observer',
        title: 'useResizeObserver',
        description: '监听元素尺寸变化。只在挂载时观察一次，ref 对应的元素在挂载时就要存在。',
        Demo: UseResizeObserverDemo,
      },
      {
        id: 'use-reach-bottom',
        title: 'useReachBottom',
        description: '触底加载：把 reachBottomRef 放在滚动区的末尾，它进入视口时触发 onReachBottom；请求失败后用 retry 重试。',
        Demo: UseReachBottomDemo,
      },
      {
        id: 'use-local-storage-state',
        title: 'useLocalStorageState',
        description: '用法和 useState 一样，值同步存在 localStorage 里，刷新后还在。',
        Demo: UseLocalStorageStateDemo,
      },
      {
        id: 'use-delayed-hover',
        title: 'useDelayedHover',
        description: '延迟关闭的悬停状态：鼠标移出一段时间后才收起，留出把鼠标挪到弹出内容上的时间。',
        Demo: UseDelayedHoverDemo,
      },
      {
        id: 'use-container-full-screen',
        title: 'useContainerFullScreen',
        description: '让指定的容器进入全屏，按 Esc 退出时状态会自动同步。',
        Demo: UseContainerFullScreenDemo,
      },
      {
        id: 'use-merged-refs',
        title: 'useMergedRefs',
        description: '把多个 ref 合并成一个，挂载后同一个 DOM 会分发给它们。',
        Demo: UseMergedRefsDemo,
      },
      {
        id: 'use-initial',
        title: 'useInitial',
        description: '挂载时执行、deps 变化时再执行。回调的返回值会被丢弃，不能像 useEffect 那样返回清理函数。',
        Demo: UseInitialDemo,
      },
    ],
  },
  {
    title: '工具',
    sections: [
      {
        id: 'cn',
        title: 'cn',
        description: 'clsx + tailwind-merge：条件拼接类名，并去掉互相冲突的 Tailwind 类（靠后的生效）。',
        Demo: CnDemo,
      },
    ],
  },
];

/** 所有分区按顺序排平 */
export const flatSections = sectionGroups.flatMap(group => group.sections);

export const findSection = (id: string) => flatSections.find(section => section.id === id);

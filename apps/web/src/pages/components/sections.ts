import type { SectionGroup } from './showcase';
import { AsyncSwitchDemo } from './demos/AsyncSwitchDemo';
import asyncSwitchCode from './demos/AsyncSwitchDemo.tsx?raw';
import { ButtonDemo } from './demos/ButtonDemo';
import buttonCode from './demos/ButtonDemo.tsx?raw';
import { CardDemo } from './demos/CardDemo';
import cardCode from './demos/CardDemo.tsx?raw';
import { CnDemo } from './demos/CnDemo';
import cnCode from './demos/CnDemo.tsx?raw';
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
import formCode from './demos/FormDemo.tsx?raw';
import { HRDemo } from './demos/HRDemo';
import hrCode from './demos/HRDemo.tsx?raw';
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
import tableFetchWaterfallGalleryCode from './demos/TableFetchWaterfallGalleryDemo.tsx?raw';
import { TextareaDemo } from './demos/TextareaDemo';
import textareaCode from './demos/TextareaDemo.tsx?raw';
import { TooltipDemo } from './demos/TooltipDemo';
import tooltipCode from './demos/TooltipDemo.tsx?raw';
import { TsRouterConnectionDemo } from './demos/TsRouterConnectionDemo';
import tsRouterConnectionCode from './demos/TsRouterConnectionDemo.tsx?raw';
import { UseContainerFullScreenDemo } from './demos/UseContainerFullScreenDemo';
import useContainerFullScreenCode from './demos/UseContainerFullScreenDemo.tsx?raw';
import { UseDebounceDemo } from './demos/UseDebounceDemo';
import useDebounceCode from './demos/UseDebounceDemo.tsx?raw';
import { UseDelayedHoverDemo } from './demos/UseDelayedHoverDemo';
import useDelayedHoverCode from './demos/UseDelayedHoverDemo.tsx?raw';
import { UseInitialDemo } from './demos/UseInitialDemo';
import useInitialCode from './demos/UseInitialDemo.tsx?raw';
import { UseIntersectionObserverDemo } from './demos/UseIntersectionObserverDemo';
import useIntersectionObserverCode from './demos/UseIntersectionObserverDemo.tsx?raw';
import { UseLocalStorageStateDemo } from './demos/UseLocalStorageStateDemo';
import useLocalStorageStateCode from './demos/UseLocalStorageStateDemo.tsx?raw';
import { UseMergedRefsDemo } from './demos/UseMergedRefsDemo';
import useMergedRefsCode from './demos/UseMergedRefsDemo.tsx?raw';
import { UseRafDemo } from './demos/UseRafDemo';
import useRafCode from './demos/UseRafDemo.tsx?raw';
import { UseReachBottomDemo } from './demos/UseReachBottomDemo';
import useReachBottomCode from './demos/UseReachBottomDemo.tsx?raw';
import { UseResizeObserverDemo } from './demos/UseResizeObserverDemo';
import useResizeObserverCode from './demos/UseResizeObserverDemo.tsx?raw';
import { UseThrottleDemo } from './demos/UseThrottleDemo';
import useThrottleCode from './demos/UseThrottleDemo.tsx?raw';
import { WaterfallGalleryDemo } from './demos/WaterfallGalleryDemo';
import waterfallGalleryCode from './demos/WaterfallGalleryDemo.tsx?raw';

// 每个示例是一个文件：Demo 是实际渲染的组件，code 是同一份文件的源码（?raw），页面里展示的代码和跑着的代码不会不一致
export const sectionGroups: SectionGroup[] = [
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
        description: '高度跟着内容自动增长的文本域：rows 是初始行数，maxRows 是最多长到几行。高度是跟着 value 算的，要受控使用（传 value）才会增长。输入用 onTextChange 读取，输入法组合结束时才触发。',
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
        description: '多选下拉，选中的项以标签展示，点标签上的 × 可以单个移除。options 可以平铺也可以分组（groupName + children）；分组只是组织数据，列表里不显示组名。',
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
        code: formCode,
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
        description: '瀑布流虚拟列表，只渲染可视区域内的项。data 的每一项要有 key（默认是 id），高度由子项自己决定。',
        Demo: WaterfallGalleryDemo,
        code: waterfallGalleryCode,
      },
      {
        id: 'table-fetch-waterfall-gallery',
        title: 'TableFetchWaterfallGallery',
        description: '带分页请求的瀑布流：api 收到 { skip, take } 并返回 TableResponse，滚到底部自动加载下一页。',
        Demo: TableFetchWaterfallGalleryDemo,
        code: tableFetchWaterfallGalleryCode,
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
    ],
  },
  {
    title: '反馈',
    sections: [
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
        code: useDebounceCode,
      },
      {
        id: 'use-throttle',
        title: 'useThrottle',
        description: '节流：一段时间内最多执行一次，默认开头和结尾各触发一次。',
        Demo: UseThrottleDemo,
        code: useThrottleCode,
      },
      {
        id: 'use-raf',
        title: 'useRaf',
        description: '把回调合并到下一帧执行，同一帧内调用多次只执行一次。',
        Demo: UseRafDemo,
        code: useRafCode,
      },
      {
        id: 'use-intersection-observer',
        title: 'useIntersectionObserver',
        description: '观察元素是否进入视口，返回 ref 和 isIntersecting。',
        Demo: UseIntersectionObserverDemo,
        code: useIntersectionObserverCode,
      },
      {
        id: 'use-resize-observer',
        title: 'useResizeObserver',
        description: '监听元素尺寸变化。只在挂载时观察一次，ref 对应的元素在挂载时就要存在。',
        Demo: UseResizeObserverDemo,
        code: useResizeObserverCode,
      },
      {
        id: 'use-reach-bottom',
        title: 'useReachBottom',
        description: '触底加载：把 reachBottomRef 放在滚动区的末尾，它进入视口时触发 onReachBottom。',
        Demo: UseReachBottomDemo,
        code: useReachBottomCode,
      },
      {
        id: 'use-local-storage-state',
        title: 'useLocalStorageState',
        description: '用法和 useState 一样，值同步存在 localStorage 里，刷新后还在。',
        Demo: UseLocalStorageStateDemo,
        code: useLocalStorageStateCode,
      },
      {
        id: 'use-delayed-hover',
        title: 'useDelayedHover',
        description: '延迟关闭的悬停状态：鼠标移出一段时间后才收起，留出把鼠标挪到弹出内容上的时间。',
        Demo: UseDelayedHoverDemo,
        code: useDelayedHoverCode,
      },
      {
        id: 'use-container-full-screen',
        title: 'useContainerFullScreen',
        description: '让指定的容器进入全屏，按 Esc 退出时状态会自动同步。',
        Demo: UseContainerFullScreenDemo,
        code: useContainerFullScreenCode,
      },
      {
        id: 'use-merged-refs',
        title: 'useMergedRefs',
        description: '把多个 ref 合并成一个，挂载后同一个 DOM 会分发给它们。',
        Demo: UseMergedRefsDemo,
        code: useMergedRefsCode,
      },
      {
        id: 'use-initial',
        title: 'useInitial',
        description: '挂载时执行、deps 变化时再执行。回调的返回值会被丢弃，不能像 useEffect 那样返回清理函数。',
        Demo: UseInitialDemo,
        code: useInitialCode,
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
        code: cnCode,
      },
    ],
  },
  {
    title: 'TsRouter',
    sections: [
      {
        id: 'connection-test',
        title: '连接测试',
        description: '检测前端能不能连上后端：REST、SSE、WebSocket 各连一次，需要后端在跑。tsrouter 其余的测试在 server 的 *.test.ts 里。',
        Demo: TsRouterConnectionDemo,
        code: tsRouterConnectionCode,
      },
    ],
  },
];

/** 所有分区按顺序排平 */
export const flatSections = sectionGroups.flatMap(group => group.sections);

export const findSection = (id: string) => flatSections.find(section => section.id === id);

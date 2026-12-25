import { cn, Dialog } from '@packages/ui';
import { useLayoutEffect, useState } from 'react';
import { IconSvg } from './IconSvg';
import { IconEditor } from './IconEditor';
import { iconifyAction } from './action';

type IconProps = {
  className?: string;
  id?: number;
  fileName?: string;
  /** 列表接口已经带了尺寸时传进来：内容取回来之前先按它占位，格子一挂载就是最终高度 */
  box?: Pick<IconInfoData, 'top' | 'left' | 'width' | 'height' | 'animate'>;
};

type IconInfoData = {
  name: string;
  body: string;
  top: number;
  left: number;
  width: number;
  height: number;
  sign: string;
  animate?: boolean;
  filePath?: string;
  content?: string;
};

export const Icon = ({ className, id, fileName, box, ...props }: IconProps) => {
  const [data, setData] = useState<IconInfoData>();

  const initial = async () => {
    let res;
    if (id) {
      res = await iconifyAction.getIconInfo({ id });
    } else if (fileName) {
      res = await iconifyAction.getIconInfo({ fileName });
    }
    if (!res) return;
    if (!res.body) return;

    const sign = res.prefix === 'CUSTOM' ? res.name : `${res.prefix}:${res.name}`;

    const data: IconInfoData = {
      name: res.name,
      sign: sign,
      body: res.body,
      top: res.top,
      left: res.left,
      width: res.width,
      height: res.height,
      animate: res.animate,
    };

    if ('filePath' in res) {
      data.filePath = res.filePath;
    }
    if ('content' in res) {
      data.content = res.content;
    }

    setData(data);
  };

  useLayoutEffect(() => {
    initial();
  }, []);

  const frame = data ?? (box && { ...box, name: '', sign: '', body: '' });
  if (!frame) return;

  return (
    <Dialog
      trigger={
        <IconSvg
          {...props}
          className={cn('w-full h-full cursor-pointer rounded-md transition hover:bg-accent', !data && 'pointer-events-none', className)}
          body={frame.body}
          top={frame.top}
          left={frame.left}
          width={frame.width}
          height={frame.height}
          animate={frame.animate}
        />
      }
      title={frame.sign}>
      {data && (
        <IconEditor
          name={data.name}
          body={data.body}
          top={data.top}
          left={data.left}
          width={data.width}
          height={data.height}
          sign={data.sign}
          animate={data.animate}
          filePath={data.filePath}
          content={data.content}
        />
      )}
    </Dialog>
  );
};

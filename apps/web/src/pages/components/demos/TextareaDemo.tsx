import { Textarea } from '@packages/ui';
import { useState } from 'react';

export const TextareaDemo = () => {
  const [text, setText] = useState('');
  const [capped, setCapped] = useState('');

  return (
    <div className="flex max-w-xl flex-col gap-4">
      {/* 高度是跟着 value 算的，所以要受控使用：onTextChange 给出来的文字用 value 传回去，才会自动增长。
          输入用 onTextChange 接（不是 onChange），中文输入法组合结束的时候才触发 */}
      <Textarea rows={3} value={text} placeholder="输入多行文字，高度会自动增长" onTextChange={setText} />
      <div className="text-sm text-muted-foreground">已输入 {text.length} 个字符</div>
      {/* maxRows 默认是 8，超过后出现滚动条 */}
      <Textarea rows={2} maxRows={4} value={capped} placeholder="maxRows 为 4：最多长到 4 行" onTextChange={setCapped} />
    </div>
  );
};

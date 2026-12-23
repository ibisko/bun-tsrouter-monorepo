import { CodiconSearchLarge, LucideX } from '@packages/icons';
import { InputGroup } from '@packages/ui';
import { useState } from 'react';

export const InputGroupDemo = () => {
  const [keyword, setKeyword] = useState('');
  const [site, setSite] = useState('');

  return (
    <div className="grid max-w-xl gap-4 sm:grid-cols-2">
      <InputGroup
        value={keyword}
        onChange={event => setKeyword(event.target.value)}
        placeholder="搜索"
        prefixSlot={<CodiconSearchLarge className="ml-2 size-4 shrink-0 text-muted-foreground" />}
        suffixSlot={
          keyword && <LucideX className="mr-2 size-4 cursor-pointer text-muted-foreground hover:text-foreground" onClick={() => setKeyword('')} />
        }
      />
      {/* 插槽里也可以放文字 */}
      <InputGroup
        value={site}
        onChange={event => setSite(event.target.value)}
        placeholder="example"
        prefixSlot={<span className="ml-2 shrink-0 text-sm text-muted-foreground">https://</span>}
        suffixSlot={<span className="mr-2 shrink-0 text-sm text-muted-foreground">.com</span>}
      />
    </div>
  );
};

import { MaterialSymbolsVisibility, MaterialSymbolsVisibilityOff } from '@packages/icons';
import { InputProps } from './BaseInput';
import { useState } from 'react';
import { InputGroup } from './InputGroup';

export type PasswordInputProps = Omit<InputProps, 'type' | 'autoComplete'>;

export const PasswordInput = ({ ...props }: PasswordInputProps) => {
  const [displayPassword, setDisplayPassword] = useState(false);

  return (
    <InputGroup
      {...props}
      type={displayPassword ? 'text' : 'password'}
      autoComplete="new-password"
      suffixSlot={
        <div
          className="flex justify-center items-center p-1 rounded cursor-pointer hover:bg-muted-foreground/40 text-muted-foreground"
          onClick={() => {
            setDisplayPassword(e => !e);
          }}>
          {!displayPassword && <MaterialSymbolsVisibility className="size-4 text-base" />}
          {displayPassword && <MaterialSymbolsVisibilityOff className="size-4 text-base" />}
        </div>
      }
    />
  );
};

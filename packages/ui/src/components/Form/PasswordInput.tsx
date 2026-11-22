import { Control, Controller, FieldValues, RegisterOptions } from 'react-hook-form';
import { PasswordInput, PasswordInputProps } from '../Input';

type FormPasswordInputProps<T extends FieldValues> = PasswordInputProps & {
  name: keyof T;
  control: Control<T, any, T>;
  rules?: Omit<RegisterOptions<T, any>, 'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'>;
};
export const FormPasswordInput = <T extends FieldValues>({ name, control, rules, ...props }: FormPasswordInputProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <>
          <PasswordInput {...props} {...field} />
          <div>{fieldState.error?.message}</div>
        </>
      )}
    />
  );
};

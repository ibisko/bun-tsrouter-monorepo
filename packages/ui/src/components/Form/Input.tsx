import { Control, Controller, FieldValues, RegisterOptions } from 'react-hook-form';
import { Input, InputProps } from '../Input/BaseInput';

type FormInputProps<T extends FieldValues> = InputProps & {
  name: keyof T;
  control: Control<T, any, T>;
  rules?: Omit<RegisterOptions<T, any>, 'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'>;
};

export const FormInput = <T extends FieldValues>({ name, control, rules, ...props }: FormInputProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <>
          <Input {...props} {...field} />
          <div>{fieldState.error?.message}</div>
        </>
      )}
    />
  );
};

import { Control, Controller, FieldValues, RegisterOptions } from 'react-hook-form';
import { Textarea, TextareaProps } from '../Input';

type FormInputProps<T extends FieldValues> = Omit<TextareaProps, 'value' | 'onTextChange'> & {
  name: keyof T;
  control: Control<T, any, T>;
  rules?: Omit<RegisterOptions<T, any>, 'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'>;
};

export const FormTextarea = <T extends FieldValues>({ name, control, rules, ...props }: FormInputProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <>
          <Textarea {...props} {...field} value={field.value ?? ''} onTextChange={val => field.onChange(val)} />
          <div>{fieldState.error?.message}</div>
        </>
      )}
    />
  );
};

import { Control, Controller, FieldValues, RegisterOptions } from 'react-hook-form';
import { Select, SelectProps } from '../Select';

type FromSelectProps<T extends FieldValues> = Omit<SelectProps, 'value' | 'onChange'> & {
  name: keyof T;
  control: Control<T, any, T>;
  rules?: Omit<RegisterOptions<T, any>, 'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'>;
};

export const FromSelect = <T extends FieldValues = {}>({ name, control, rules, ...props }: FromSelectProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <>
          <Select
            {...props}
            {...field}
            value={field.value ?? ''}
            onChange={val => {
              field.onChange(val);
            }}
          />
          <div>{fieldState.error?.message}</div>
        </>
      )}
    />
  );
};

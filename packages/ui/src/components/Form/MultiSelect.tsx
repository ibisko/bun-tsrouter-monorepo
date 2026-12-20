import { Control, Controller, FieldValues, RegisterOptions } from 'react-hook-form';
import { MultiSelect, MultiSelectProps } from '../Select/MultiSelect';

type FromMultiSelectProps<T extends FieldValues> = Omit<MultiSelectProps<any>, 'value' | 'onChange'> & {
  name: keyof T;
  control: Control<T, any, T>;
  rules?: Omit<RegisterOptions<T, any>, 'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'>;
};

export const FromMultiSelect = <T extends FieldValues = {}>({ name, control, rules, ...props }: FromMultiSelectProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <>
          <MultiSelect
            {...props}
            {...field}
            value={field.value ?? []}
            onChange={vals => {
              field.onChange(vals);
            }}
          />
          <div>{fieldState.error?.message}</div>
        </>
      )}
    />
  );
};

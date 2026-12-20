import { FormInput } from './Input';
import { FromMultiSelect } from './MultiSelect';
import { FormPasswordInput } from './PasswordInput';
import { FromSelect } from './Select';
import { FormTextarea } from './Textarea';

export * from './FormErrorMessage';

export const Form = {
  Select: FromSelect,
  MultiSelect: FromMultiSelect,
  Input: FormInput,
  Textarea: FormTextarea,
  PasswordInput: FormPasswordInput,
};

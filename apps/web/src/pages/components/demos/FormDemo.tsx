import { CodemirrorEditor } from '@/components/CodemirrorEditor';
import { javascript } from '@codemirror/lang-javascript';
import { Button, Form, FormErrorMessage, Input } from '@packages/ui';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { DemoBlock } from '../showcase';

// 页面上摆出来的关键代码。实际跑的在下面的两个表单里，多了显示提交结果的逻辑
const fieldsCode = `const { control, handleSubmit, reset } = useForm<FormData>({
  defaultValues: { account: '', password: '', role: '', skills: [], remark: '' },
});

<form className="flex flex-col gap-3" onSubmit={handleSubmit(submit)} noValidate>
  {/* name 对应 FormData 里的字段；rules 写校验规则，出错时错误文案显示在下方 */}
  <Form.Input name="account" control={control} placeholder="账号（必填）" rules={{ required: '请输入账号' }} />
  <Form.PasswordInput
    name="password"
    control={control}
    placeholder="密码（至少 6 位）"
    rules={{
      required: '请输入密码',
      minLength: { value: 6, message: '至少 6 位' },
    }}
  />
  <Form.Select
    name="role"
    control={control}
    placeholder="选择角色（必选）"
    options={[
      { label: '管理员', value: 'admin' },
      { label: '成员', value: 'member' },
    ]}
    rules={{ required: '请选择角色' }}
  />
  <Form.MultiSelect
    name="skills"
    control={control}
    placeholder="选择技能（至少一项）"
    options={[
      { label: 'TypeScript', value: 'ts' },
      { label: 'React', value: 'react' },
      { label: 'Bun', value: 'bun' },
    ]}
    rules={{ required: '请至少选择一项' }}
  />
  <Form.Textarea name="remark" control={control} placeholder="备注（选填）" />

  <Button type="submit">提交</Button>
  <Button type="button" variant="outline" onClick={() => reset()}>
    重置
  </Button>
</form>`;

// 没有现成的 Form.xxx 时，用 Controller 接上任意的输入组件
const controllerCode = `const { control, handleSubmit } = useForm<{ nickname: string }>({
  defaultValues: { nickname: '' },
});

<form className="flex flex-col gap-3" onSubmit={handleSubmit(submit)} noValidate>
  {/* FormErrorMessage：错误文案的统一样式；aria-invalid 让输入框边框变红 */}
  <Controller
    name="nickname"
    control={control}
    rules={{ validate: value => value !== 'admin' || '昵称不能是 admin' }}
    render={({ field, fieldState }) => (
      <>
        <Input {...field} placeholder="昵称（不能是 admin）" aria-invalid={!!fieldState.error} />
        <FormErrorMessage>{fieldState.error?.message}</FormErrorMessage>
      </>
    )}
  />
  <Button type="submit" className="self-start">
    提交
  </Button>
</form>`;

type FormData = {
  account: string;
  password: string;
  role: string;
  skills: string[];
  remark: string;
};

const FieldsForm = () => {
  const [data, setData] = useState<FormData>();
  const { control, handleSubmit, reset } = useForm<FormData>({
    defaultValues: { account: '', password: '', role: '', skills: [], remark: '' },
  });

  const submit = (data: FormData) => {
    setData(data);
    toast.success('校验通过');
  };

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit(submit)} noValidate>
      <Form.Input name="account" control={control} placeholder="账号（必填）" rules={{ required: '请输入账号' }} />
      <Form.PasswordInput
        name="password"
        control={control}
        placeholder="密码（至少 6 位）"
        rules={{
          required: '请输入密码',
          minLength: { value: 6, message: '至少 6 位' },
        }}
      />
      <Form.Select
        name="role"
        control={control}
        placeholder="选择角色（必选）"
        options={[
          { label: '管理员', value: 'admin' },
          { label: '成员', value: 'member' },
        ]}
        rules={{ required: '请选择角色' }}
      />
      <Form.MultiSelect
        name="skills"
        control={control}
        placeholder="选择技能（至少一项）"
        options={[
          { label: 'TypeScript', value: 'ts' },
          { label: 'React', value: 'react' },
          { label: 'Bun', value: 'bun' },
        ]}
        rules={{ required: '请至少选择一项' }}
      />
      <Form.Textarea name="remark" control={control} placeholder="备注（选填）" />

      <div className="flex gap-2">
        <Button type="submit">提交</Button>
        <Button type="button" variant="outline" onClick={() => reset()}>
          重置
        </Button>
      </div>
      <pre className="text-xs whitespace-pre-wrap break-all text-muted-foreground">
        {data ? JSON.stringify(data, null, 2) : '提交后在这里显示表单数据'}
      </pre>
    </form>
  );
};

// 没有现成的 Form.xxx 时，用 Controller 接上任意的输入组件
const ControllerForm = () => {
  const { control, handleSubmit } = useForm<{ nickname: string }>({ defaultValues: { nickname: '' } });

  const submit = () => toast.success('校验通过');

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit(submit)} noValidate>
      <Controller
        name="nickname"
        control={control}
        rules={{ validate: value => value !== 'admin' || '昵称不能是 admin' }}
        render={({ field, fieldState }) => (
          <>
            <Input {...field} placeholder="昵称（不能是 admin）" aria-invalid={!!fieldState.error} />
            <FormErrorMessage>{fieldState.error?.message}</FormErrorMessage>
          </>
        )}
      />
      <Button type="submit" className="self-start">
        提交
      </Button>
    </form>
  );
};

export const FormDemo = () => (
  <div className="flex flex-col gap-4">
    <DemoBlock title="Form.Input 等" className="flex-col items-stretch gap-3">
      <CodemirrorEditor
        className="w-full overflow-hidden"
        height="auto"
        value={fieldsCode}
        extensions={[javascript({ jsx: true, typescript: true })]}
      />

      <FieldsForm />
    </DemoBlock>

    <DemoBlock title="自己写 Controller" className="flex-col items-stretch gap-3">
      <CodemirrorEditor
        className="w-full overflow-hidden"
        height="auto"
        value={controllerCode}
        extensions={[javascript({ jsx: true, typescript: true })]}
      />
      <ControllerForm />
    </DemoBlock>
  </div>
);

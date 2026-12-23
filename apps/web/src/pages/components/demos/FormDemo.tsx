import { Button, Form, FormErrorMessage, Input } from '@packages/ui';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';

type FormData = {
  account: string;
  password: string;
  role: string;
  skills: string[];
  nickname: string;
  remark: string;
};

export const FormDemo = () => {
  const [data, setData] = useState<FormData>();
  const { control, handleSubmit, reset } = useForm<FormData>({
    defaultValues: { account: '', password: '', role: '', skills: [], nickname: '', remark: '' },
  });

  const submit = (data: FormData) => {
    setData(data);
    toast.success('校验通过');
  };

  return (
    <form className="flex max-w-md flex-col gap-3" onSubmit={handleSubmit(submit)} noValidate>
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

      {/* FormErrorMessage：自己写 Controller 时，用它统一错误文案的样式；加上 aria-invalid 输入框边框会变红 */}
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

      <div className="flex gap-2">
        <Button type="submit">提交</Button>
        <Button type="button" variant="outline" onClick={() => reset()}>
          重置
        </Button>
      </div>
      <pre className="text-xs whitespace-pre-wrap break-all text-muted-foreground">{data ? JSON.stringify(data, null, 2) : '提交后在这里显示表单数据'}</pre>
    </form>
  );
};

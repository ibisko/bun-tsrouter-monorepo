import { json } from '@codemirror/lang-json';
import { CodemirrorEditor } from '.';

type JsonCodemirrorEditorProps = {
  readOnly?: boolean;
  data: Record<any, any> | string;
  lineWrapping?: boolean;
};
export const JsonCodemirrorEditor = ({ data, readOnly, lineWrapping }: JsonCodemirrorEditorProps) => {
  if (typeof data === 'string') {
    return <CodemirrorEditor className="min-h-0" value={data} extensions={[json()]} readOnly={readOnly} lineWrapping={lineWrapping} />;
  }
  return (
    <CodemirrorEditor
      className="min-h-0"
      value={JSON.stringify(data, null, 4)}
      extensions={[json()]}
      readOnly={readOnly}
      lineWrapping={lineWrapping}
    />
  );
};

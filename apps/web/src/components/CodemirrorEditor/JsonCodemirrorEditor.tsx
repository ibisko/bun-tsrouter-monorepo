import { json } from '@codemirror/lang-json';
import { CodemirrorEditor } from '.';

type JsonCodemirrorEditorProps = {
  readOnly?: boolean;
  data: Record<any, any>;
};
export const JsonCodemirrorEditor = ({ data, readOnly }: JsonCodemirrorEditorProps) => {
  return <CodemirrorEditor className="min-h-0" value={JSON.stringify(data, null, 4)} extensions={[json()]} readOnly={readOnly} />;
};

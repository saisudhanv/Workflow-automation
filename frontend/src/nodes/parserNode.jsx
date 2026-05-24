import { Position } from 'reactflow';
import { createConfiguredNode } from './nodeFactory';

export const ParserNode = createConfiguredNode({
  title: 'Parser',
  subtitle: 'Structured extraction',
  accent: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
  width: 280,
  minHeight: 200,
  getInitialValues: ({ data }) => ({
    pattern: data?.pattern || '{"name": "", "value": ""}',
    format: data?.format || 'JSON',
  }),
  fields: [
    { name: 'pattern', label: 'Pattern', type: 'textarea', rows: 4 },
    {
      name: 'format',
      label: 'Format',
      type: 'select',
      options: [
        { value: 'JSON', label: 'JSON' },
        { value: 'CSV', label: 'CSV' },
        { value: 'Regex', label: 'Regex' },
      ],
    },
  ],
  handles: [
    {
      idSuffix: 'input',
      type: 'target',
      position: Position.Left,
      style: { top: '50%' },
    },
    {
      idSuffix: 'output',
      type: 'source',
      position: Position.Right,
      style: { top: '50%' },
    },
  ],
});
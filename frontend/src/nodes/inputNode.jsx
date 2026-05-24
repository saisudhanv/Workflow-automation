

import { Position } from 'reactflow';
import { createConfiguredNode } from './nodeFactory';

export const InputNode = createConfiguredNode({
  title: 'Input',
  subtitle: 'Source node',
  accent: 'linear-gradient(135deg, #22c55e, #16a34a)',
  width: 260,
  minHeight: 170,
  getInitialValues: ({ id, data }) => ({
    inputName: data?.inputName || id.replace('customInput-', 'input_'),
    inputType: data?.inputType || 'Text',
  }),
  fields: [
    { name: 'inputName', label: 'Name', inputType: 'text' },
    {
      name: 'inputType',
      label: 'Type',
      type: 'select',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'File', label: 'File' },
      ],
    },
  ],
  handles: [
    {
      idSuffix: 'value',
      type: 'source',
      position: Position.Right,
      style: { top: '50%' },
    },
  ],
});
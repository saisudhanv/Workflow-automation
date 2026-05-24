import { Position } from 'reactflow';
import { createConfiguredNode } from './nodeFactory';

export const OutputNode = createConfiguredNode({
  title: 'Output',
  subtitle: 'Destination node',
  accent: 'linear-gradient(135deg, #3b82f6, #2563eb)',
  width: 260,
  minHeight: 170,
  getInitialValues: ({ id, data }) => ({
    outputName: data?.outputName || id.replace('customOutput-', 'output_'),
    outputType: data?.outputType || 'Text',
  }),
  fields: [
    { name: 'outputName', label: 'Name', inputType: 'text' },
    {
      name: 'outputType',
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
      type: 'target',
      position: Position.Left,
      style: { top: '50%' },
    },
  ],
});
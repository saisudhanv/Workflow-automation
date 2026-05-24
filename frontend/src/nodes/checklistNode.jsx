import { Position } from 'reactflow';
import { createConfiguredNode } from './nodeFactory';

export const ChecklistNode = createConfiguredNode({
  title: 'Checklist',
  subtitle: 'Validation pass',
  accent: 'linear-gradient(135deg, #f97316, #ea580c)',
  width: 300,
  minHeight: 220,
  getInitialValues: ({ data }) => ({
    checklist: data?.checklist || 'Accuracy\nClarity\nSafety',
    status: data?.status || 'Draft',
  }),
  fields: [
    { name: 'checklist', label: 'Checklist', type: 'textarea', rows: 4 },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { value: 'Draft', label: 'Draft' },
        { value: 'Ready', label: 'Ready' },
        { value: 'Published', label: 'Published' },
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
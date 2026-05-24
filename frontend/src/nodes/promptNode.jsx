import { Position } from 'reactflow';
import { createConfiguredNode } from './nodeFactory';

export const PromptNode = createConfiguredNode({
  title: 'Prompt',
  subtitle: 'Instruction builder',
  accent: 'linear-gradient(135deg, #14b8a6, #0f766e)',
  width: 280,
  minHeight: 200,
  getInitialValues: ({ data }) => ({
    prompt: data?.prompt || 'Draft a concise answer.',
    tone: data?.tone || 'Balanced',
  }),
  fields: [
    { name: 'prompt', label: 'Prompt', type: 'textarea', rows: 4 },
    {
      name: 'tone',
      label: 'Tone',
      type: 'select',
      options: [
        { value: 'Balanced', label: 'Balanced' },
        { value: 'Direct', label: 'Direct' },
        { value: 'Creative', label: 'Creative' },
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
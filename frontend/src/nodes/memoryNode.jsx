import { Position } from 'reactflow';
import { createConfiguredNode } from './nodeFactory';

export const MemoryNode = createConfiguredNode({
  title: 'Memory',
  subtitle: 'Context store',
  accent: 'linear-gradient(135deg, #a855f7, #7e22ce)',
  width: 300,
  minHeight: 220,
  getInitialValues: ({ data }) => ({
    namespace: data?.namespace || 'session',
    summary: data?.summary || 'Persist the most useful outcome here.',
  }),
  fields: [
    { name: 'namespace', label: 'Namespace', inputType: 'text' },
    { name: 'summary', label: 'Summary', type: 'textarea', rows: 4 },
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
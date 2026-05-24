import { Position } from 'reactflow';
import { createConfiguredNode } from './nodeFactory';

export const RouterNode = createConfiguredNode({
  title: 'Router',
  subtitle: 'Branching logic',
  accent: 'linear-gradient(135deg, #ef4444, #dc2626)',
  width: 300,
  minHeight: 210,
  getInitialValues: ({ data }) => ({
    routeKey: data?.routeKey || 'priority',
    strategy: data?.strategy || 'First match',
  }),
  fields: [
    { name: 'routeKey', label: 'Route key', inputType: 'text' },
    {
      name: 'strategy',
      label: 'Strategy',
      type: 'select',
      options: [
        { value: 'First match', label: 'First match' },
        { value: 'Score based', label: 'Score based' },
        { value: 'Fallback', label: 'Fallback' },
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
      idSuffix: 'route-a',
      type: 'source',
      position: Position.Right,
      style: { top: '36%' },
    },
    {
      idSuffix: 'route-b',
      type: 'source',
      position: Position.Right,
      style: { top: '64%' },
    },
  ],
});
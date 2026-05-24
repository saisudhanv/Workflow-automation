import { Handle, Position } from 'reactflow';

import { NodeShell } from './nodeShell';

export const LLMNode = ({ id }) => {
  return (
    <NodeShell
      id={id}
      title="LLM"
      subtitle="Reasoning node"
      accent="linear-gradient(135deg, #8b5cf6, #7c3aed)"
      width={280}
      minHeight={170}
      handles={[
        {
          idSuffix: 'system',
          type: 'target',
          position: Position.Left,
          style: { top: '34%' },
        },
        {
          idSuffix: 'prompt',
          type: 'target',
          position: Position.Left,
          style: { top: '66%' },
        },
        {
          idSuffix: 'response',
          type: 'source',
          position: Position.Right,
          style: { top: '50%' },
        },
      ]}
    >
      <div style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.45 }}>
        Blend instructions, context, and prompts into a structured response.
      </div>
      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Targets: system + prompt</div>
    </NodeShell>
  );
}
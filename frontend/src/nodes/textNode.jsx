import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Position } from 'reactflow';
import { NodeShell } from './nodeShell';

const VARIABLE_PATTERN = /\{\{\s*([A-Za-z_$][\w$]*)\s*\}\}/g;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const extractVariables = (text) => {
  const variables = [];
  const seen = new Set();

  for (const match of text.matchAll(VARIABLE_PATTERN)) {
    const variableName = match[1].trim();

    if (!seen.has(variableName)) {
      seen.add(variableName);
      variables.push(variableName);
    }
  }

  return variables;
};

const estimateWidth = (text) => {
  const longestLine = text.split('\n').reduce((longest, line) => Math.max(longest, line.length), 0);
  return clamp(280 + longestLine * 8, 280, 560);
};

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  useLayoutEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) {
      return;
    }

    textarea.style.height = '0px';
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [text]);

  const variables = useMemo(() => extractVariables(text), [text]);
  const width = useMemo(() => estimateWidth(text), [text]);

  const handles = useMemo(() => {
    if (variables.length === 0) {
      return [
        {
          idSuffix: 'output',
          type: 'source',
          position: Position.Right,
          style: { top: '50%' },
        },
      ];
    }

    const step = 100 / (variables.length + 1);

    return [
      ...variables.map((variableName, index) => ({
        idSuffix: `var-${variableName}`,
        type: 'target',
        position: Position.Left,
        style: { top: `${step * (index + 1)}%` },
      })),
      {
        idSuffix: 'output',
        type: 'source',
        position: Position.Right,
        style: { top: '50%' },
      },
    ];
  }, [variables]);

  return (
    <NodeShell
      id={id}
      title="Text"
      subtitle="Template node"
      accent="linear-gradient(135deg, #f59e0b, #d97706)"
      width={width}
      minHeight={190}
      handles={handles}
    >
      <label className="node-field">
        <span className="node-field__label">Text</span>
        <textarea
          ref={textareaRef}
          className="node-input node-textarea"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={4}
          style={{ overflow: 'hidden', resize: 'none' }}
        />
      </label>

      <div className="text-node-meta">
        {variables.length > 0 ? (
          <span>
            {variables.length} variable handle{variables.length === 1 ? '' : 's'} detected
          </span>
        ) : (
          <span>No variables detected yet</span>
        )}
      </div>
    </NodeShell>
  );
};
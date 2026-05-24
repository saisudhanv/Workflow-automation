import { Handle } from 'reactflow';

const sideAccent = {
  input: 'linear-gradient(135deg, #22c55e, #16a34a)',
  output: 'linear-gradient(135deg, #3b82f6, #2563eb)',
  text: 'linear-gradient(135deg, #f59e0b, #d97706)',
  llm: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
  neutral: 'linear-gradient(135deg, #64748b, #334155)',
};

export const NodeShell = ({
  id,
  title,
  subtitle,
  accent = sideAccent.neutral,
  width = 260,
  minHeight = 160,
  handles = [],
  children,
}) => {
  return (
    <div
      className="node-shell"
      style={{
        width,
        minHeight,
        '--node-accent': accent,
      }}
    >
      <div className="node-shell__stripe" />
      <div className="node-shell__body">
        <div className="node-shell__header">
          <div>
            <div className="node-shell__subtitle">{subtitle}</div>
            <div className="node-shell__title">{title}</div>
          </div>
          <div className="node-shell__dot" />
        </div>
        <div className="node-shell__content">{children}</div>
      </div>

      {handles.map((handle, index) => (
        <Handle
          key={`${id}-${handle.idSuffix || index}`}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.idSuffix || index}`}
          style={handle.style}
        />
      ))}
    </div>
  );
};

export const nodeAccentByKind = sideAccent;
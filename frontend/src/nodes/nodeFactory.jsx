import { useState } from 'react';
import { NodeShell } from './nodeShell';

const renderField = (field, value, onChange) => {
  const sharedProps = {
    value,
    onChange: (event) => onChange(event.target.value),
  };

  if (field.type === 'textarea') {
    return <textarea className="node-input node-textarea" {...sharedProps} rows={field.rows || 3} />;
  }

  if (field.type === 'select') {
    return (
      <select className="node-input node-select" {...sharedProps}>
        {field.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  }

  return <input className="node-input" {...sharedProps} type={field.inputType || 'text'} />;
};

export const createConfiguredNode = ({
  title,
  subtitle,
  accent,
  width,
  minHeight,
  getInitialValues,
  fields = [],
  handles = [],
  renderBody,
}) => {
  return function ConfiguredNode({ id, data }) {
    const [values, setValues] = useState(() => getInitialValues({ id, data }));

    const updateField = (fieldName, fieldValue) => {
      setValues((currentValues) => ({
        ...currentValues,
        [fieldName]: fieldValue,
      }));
    };

    return (
      <NodeShell
        id={id}
        title={title}
        subtitle={subtitle}
        accent={accent}
        width={width}
        minHeight={minHeight}
        handles={handles}
      >
        {fields.map((field) => (
          <label key={field.name} className="node-field">
            <span className="node-field__label">{field.label}</span>
            {renderField(field, values[field.name], (value) => updateField(field.name, value))}
          </label>
        ))}
        {renderBody ? renderBody({ id, data, values, setValues, updateField }) : null}
      </NodeShell>
    );
  };
};
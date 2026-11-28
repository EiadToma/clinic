'use client';

import { useId } from 'react';
import Select from 'react-select';

// Preserve the existing clinical forms' option/value contract on React 19.
export function MultiSelect({ options = [], value = [], onChange, labelledBy = 'Select options' }) {
  const instanceId = useId();
  return (
    <Select
      instanceId={instanceId}
      isMulti
      options={options}
      value={value}
      onChange={selected => onChange(selected ? [...selected] : [])}
      aria-label={labelledBy}
      placeholder="Select options…"
      closeMenuOnSelect={false}
      className="clinic-multiselect"
      classNamePrefix="clinic-select"
      styles={{
        control: base => ({ ...base, backgroundColor: 'var(--clinic-surface, #fff)', borderColor: 'var(--clinic-border, #cbd5e1)', minHeight: 44 }),
        input: base => ({ ...base, color: 'var(--clinic-text, #1e293b)' }),
        menu: base => ({ ...base, backgroundColor: 'var(--clinic-surface, #fff)', zIndex: 20 }),
        option: (base, state) => ({ ...base, color: 'var(--clinic-text, #1e293b)', backgroundColor: state.isFocused ? 'var(--clinic-muted, #e0f2fe)' : 'transparent' }),
        multiValue: base => ({ ...base, backgroundColor: 'var(--clinic-muted, #e0f2fe)' }),
        multiValueLabel: base => ({ ...base, color: 'var(--clinic-text, #1e293b)' }),
      }}
    />
  );
}

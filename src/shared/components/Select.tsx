import { useId, type SelectHTMLAttributes } from 'react';
import { Field, fieldClass } from './Field';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
  error?: string;
}

export function Select({ label, options, error, ...rest }: SelectProps) {
  const id = useId();
  return (
    <Field id={id} label={label} error={error}>
      <select id={id} className={fieldClass} aria-invalid={!!error} {...rest}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

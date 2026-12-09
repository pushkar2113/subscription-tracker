import { useId, type InputHTMLAttributes } from 'react';
import { Field, fieldClass } from './Field';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({ label, error, ...rest }: InputProps) {
  // useId gives a unique id so the <label> is linked to this <input>
  const id = useId();
  return (
    <Field id={id} label={label} error={error}>
      <input
        id={id}
        className={fieldClass}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
    </Field>
  );
}

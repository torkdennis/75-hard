"use client";

interface TaskCheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function TaskCheckbox({ label, checked, onChange, disabled }: TaskCheckboxProps) {
  return (
    <label className={`task-item ${checked ? "completed" : ""} ${disabled ? "disabled" : ""}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className="task-checkbox"
      />
      <span className="task-label">{label}</span>
      {checked && <span className="checkmark">✓</span>}
    </label>
  );
}

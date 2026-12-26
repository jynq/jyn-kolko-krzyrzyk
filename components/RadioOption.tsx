import React from 'react';

interface RadioOptionProps {
  name: string;
  checked: boolean;
  onSelect: () => void;
  className: string;
  children: React.ReactNode;
}

const RadioOption: React.FC<RadioOptionProps> = ({ name, checked, onSelect, className, children }) => (
  <label
    className={`relative cursor-pointer transition-colors has-focus-visible:ring-2 has-focus-visible:ring-indigo-400 ${className}`}
  >
    <input type="radio" name={name} checked={checked} onChange={onSelect} className="sr-only" />
    {children}
  </label>
);

export default RadioOption;

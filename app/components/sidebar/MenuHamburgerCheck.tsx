import React from 'react';

type MenuHamburgerCheckProps = {
  checked: boolean;
  onToggle: (checked: boolean) => void;
  ariaLabel?: string;
  className?: string;
};

const Checkbox: React.FC<MenuHamburgerCheckProps> = ({
  checked,
  onToggle,
  ariaLabel,
  className = '',
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onToggle(event.target.checked);
  };

  return (
    <label
      className={`cursor-pointer group focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 focus-within:ring-offset-gray-50 focus-within:rounded dark:focus-within:ring-offset-gray-800 ${className}`}
      title="Hamburger Menu"
    >
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={handleChange}
        aria-label={ariaLabel ?? 'Toggle navigation menu'}
      />
      <svg
        strokeWidth={3}
        className="block w-8 h-8 fill-none stroke-slate-800 dark:stroke-white overflow-hidden"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g strokeWidth="3.5" className="group-has-[:checked]:block">
          <path
            d="M0 16 l32 0"
            className="origin-center rotate-45 scale-0 group-has-[:checked]:scale-100 transition-transform duration-500 ease-out"
          />
          <path
            d="M0 16 l32 0"
            className="origin-center -rotate-45 scale-0 group-has-[:checked]:scale-100 transition-transform duration-500 ease-out"
          />
        </g>
        <g className="origin-center group-has-[:checked]:scale-0 transition-transform duration-500 ease-out">
          <circle cx={4} cy={4} r={2} />
          <circle
            cx={16}
            cy={4}
            r={2}
            className="group-hover:translate-x-3 transition-transform duration-300 ease-out"
          />
          <circle cx={28} cy={4} r={2} />
          <circle
            cx={4}
            cy={16}
            r={2}
            className="group-hover:-translate-y-3 transition-transform duration-300 ease-out"
          />
          <circle cx={16} cy={16} r={2} />
          <circle
            cx={28}
            cy={16}
            r={2}
            className="group-hover:translate-y-3 transition-transform duration-300 ease-out"
          />
          <circle cx={4} cy={28} r={2} />
          <circle
            cx={16}
            cy={28}
            r={2}
            className="group-hover:-translate-x-3 transition-transform duration-300 ease-out"
          />
          <circle cx={28} cy={28} r={2} />
        </g>
      </svg>
    </label>
  );
};

export default Checkbox;

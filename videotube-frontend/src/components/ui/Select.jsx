import { useEffect, useId, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { fieldClass } from "./fieldClass";

export default function Select({
  label,
  options = [],
  value,
  defaultValue = "",
  onChange,
  onBlur,
  name,
  disabled,
  placeholder = "Select an option",
  error,
  className = "",
  ...props
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [inner, setInner] = useState(defaultValue);

  const current = value ?? inner;
  const selected = options.find((o) => String(o.value) === String(current));

  useEffect(() => {
    if (open) {
      document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: "nearest" });
    }
  }, [open, active, id]);

  const openMenu = () => {
    setActive(Math.max(0, options.indexOf(selected)));
    setOpen(true);
  };

  const choose = (option) => {
    if (!option) return;
    setInner(option.value);
    setOpen(false);
    onChange?.({ target: { name, value: option.value } });
  };

  const handleKeyDown = (event) => {
    const { key } = event;
    if (key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Enter", " ", "Home", "End"].includes(key)) return;
    event.preventDefault();

    if (!open) return openMenu();
    if (key === "Enter" || key === " ") return choose(options[active]);
    if (key === "Home") return setActive(0);
    if (key === "End") return setActive(options.length - 1);

    const step = key === "ArrowDown" ? 1 : -1;
    setActive((i) => Math.min(options.length - 1, Math.max(0, i + step)));
  };

  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-gray-200">
          {label}
        </label>
      )}

      <div className="relative">
        <button
          {...props}
          id={id}
          type="button"
          role="combobox"
          disabled={disabled}
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open ? `${id}-${active}` : undefined}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={handleKeyDown}
          onBlur={() => {
            setOpen(false);
            onBlur?.({ target: { name, value: current } });
          }}
          className={`${fieldClass} flex cursor-pointer items-center justify-between gap-3 text-left disabled:cursor-not-allowed disabled:opacity-50 ${
            error ? "border-[#E5484D]" : ""
          } ${className}`}
        >
          <span className={`truncate ${selected ? "" : "text-gray-500"}`}>
            {selected?.label ?? placeholder}
          </span>
          <ChevronDown
            size={18}
            className={`shrink-0 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <ul
            id={`${id}-list`}
            role="listbox"
            onMouseDown={(e) => e.preventDefault()}
            className="absolute left-0 top-full z-50 mt-2 max-h-60 w-full min-w-44 overflow-y-auto rounded-xl border border-white/10 bg-[#1B1A27] p-1 shadow-2xl"
          >
            {options.map((option, index) => (
              <li
                key={option.value}
                id={`${id}-${index}`}
                role="option"
                aria-selected={option === selected}
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(option)}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm ${
                  index === active ? "bg-[#2A2840] text-white" : "text-gray-300"
                }`}
              >
                <span className="truncate">{option.label}</span>
                {option === selected && <Check size={16} className="shrink-0 text-[#A991FF]" />}
              </li>
            ))}
          </ul>
        )}
      </div>

      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-[#E5484D]">
          {error}
        </p>
      )}
    </div>
  );
}
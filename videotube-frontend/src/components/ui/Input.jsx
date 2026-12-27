
import { forwardRef, useId } from "react";
import { fieldClass } from "./fieldClass";

const Input = forwardRef(function Input(
  {
    label,
    type = "text",
    className = "",
    error,
    ...props
  },
  ref
) {
  const id = useId();

  return (
    <div className="flex w-full flex-col gap-2">

      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-gray-200"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        ref={ref}
        type={type}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`
          ${fieldClass}
          ${error ? "border-[#E5484D] focus:border-[#E5484D] focus:ring-[#E5484D]/20" : ""}
          ${className}
        `}
        {...props}
      />

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs text-[#E5484D]"
        >
          {error}
        </p>
      )}

    </div>
  );
});

export default Input;

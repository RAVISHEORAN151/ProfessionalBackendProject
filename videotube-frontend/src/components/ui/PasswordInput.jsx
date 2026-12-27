import { forwardRef, useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { fieldClass } from "./fieldClass";

const PasswordInput = forwardRef(function PasswordInput(
  { label, className = "", error, ...props },
  ref
) {
  const [show, setShow] = useState(false);
  const id = useId();

  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-gray-200">
          {label}
        </label>
      )}

      <div className="relative">
        <input
          {...props}
          id={id}
          ref={ref}
          type={show ? "text" : "password"}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${fieldClass} pr-12! ${
            error ? "border-[#E5484D] focus:border-[#E5484D] focus:ring-[#E5484D]/20" : ""
          } ${className}`}
        />

        <button
          type="button"
          onClick={() => setShow((value) => !value)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-400 hover:text-white"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-[#E5484D]">
          {error}
        </p>
      )}
    </div>
  );
});

export default PasswordInput;
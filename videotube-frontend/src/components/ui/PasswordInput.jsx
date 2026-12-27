import { forwardRef, useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const PasswordInput = forwardRef(function PasswordInput(
  { label, error, ...props },
  ref
) {
  const [show, setShow] = useState(false);
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-gray-300">
        {label}
      </label>

      <div className="relative">
        <input
          {...props}
          ref={ref}
          id={id}
          type={show ? "text" : "password"}
          className="w-full rounded-lg border border-white/10 bg-[#2A2840] py-2.5 pl-4 pr-11 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[#6D4AFF]"
        />
        <button
          type="button"
          onClick={() => setShow((value) => !value)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-gray-400 hover:text-white"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {error && <p className="text-sm text-[#E5484D]">{error}</p>}
    </div>
  );
});

export default PasswordInput;
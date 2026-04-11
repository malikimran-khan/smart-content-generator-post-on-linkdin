import React, { forwardRef } from "react";

const Input = forwardRef(
  (
    {
      label,
      hint,
      error,
      id,
      className = "",
      inputClassName = "",
      ...props
    },
    ref
  ) => {
    const inputId = id || props.name || "input-field";

    return (
      <div className={`w-full ${className}`}>
        {label && (
          <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-brand-text">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            w-full rounded-xl border border-brand-border bg-white px-4 py-3.5 text-base text-brand-text
            placeholder:text-brand-muted/80
            transition-colors duration-200
            hover:border-slate-300
            focus:border-brand-primary focus:outline-none focus:ring-4 focus:ring-brand-primary/15
            disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70
            ${error ? "border-red-400 focus:border-red-500 focus:ring-red-500/15" : ""}
            ${inputClassName}
          `}
          {...props}
        />
        {hint && !error && (
          <p className="mt-1.5 text-xs text-brand-muted">{hint}</p>
        )}
        {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;

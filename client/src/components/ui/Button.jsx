import React from "react";

const variants = {
  primary:
    "gradient-brand text-white shadow-md shadow-brand-primary/25 hover:shadow-lg hover:shadow-brand-primary/30 focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
  secondary:
    "bg-brand-navy text-white hover:bg-brand-navy/90 focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2",
  outline:
    "border-2 border-brand-border bg-white text-brand-text hover:border-brand-primary/40 hover:bg-brand-bg focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
  ghost:
    "text-brand-muted hover:text-brand-primary hover:bg-brand-primary/5 focus-visible:ring-2 focus-visible:ring-brand-primary/40",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm rounded-lg gap-1.5",
  md: "px-5 py-2.5 text-sm font-semibold rounded-xl gap-2",
  lg: "px-8 py-3.5 text-base font-semibold rounded-xl gap-2",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  disabled,
  type = "button",
  ...props
}) => (
  <button
    type={type}
    disabled={disabled}
    className={`
      inline-flex items-center justify-center font-medium transition-all duration-200
      active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100
      ${variants[variant] || variants.primary}
      ${sizes[size] || sizes.md}
      ${className}
    `}
    {...props}
  >
    {children}
  </button>
);

export default Button;

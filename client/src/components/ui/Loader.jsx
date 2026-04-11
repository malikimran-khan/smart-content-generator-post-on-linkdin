import React from "react";
import { Loader2 } from "lucide-react";

const Loader = ({ label, size = "md", className = "" }) => {
  const sizes = { sm: "h-6 w-6", md: "h-10 w-10", lg: "h-14 w-14" };
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 text-brand-muted ${className}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <Loader2
        className={`animate-spin text-brand-primary ${sizes[size] || sizes.md}`}
        aria-hidden
      />
      {label && (
        <span className="text-sm font-medium text-brand-text">{label}</span>
      )}
    </div>
  );
};

export default Loader;

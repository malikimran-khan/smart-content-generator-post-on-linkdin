import React from "react";

const Card = ({ children, className = "", padding = true, title, description, actions }) => (
  <div
    className={`
      rounded-2xl border border-brand-border bg-brand-card shadow-sm shadow-slate-200/60
      ${padding ? "p-6 md:p-8" : ""}
      ${className}
    `}
  >
    {(title || description || actions) && (
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          {title && (
            <h2 className="text-lg font-semibold tracking-tight text-brand-text md:text-xl">{title}</h2>
          )}
          {description && (
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-brand-muted">{description}</p>
          )}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
    )}
    {children}
  </div>
);

export default Card;

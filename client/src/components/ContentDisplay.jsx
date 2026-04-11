import React, { useState } from "react";
import { Copy, Check, FileText } from "lucide-react";
import { Button } from "./ui";

const ContentDisplay = ({ content, setContent }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-brand-text">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
            <FileText className="h-4 w-4" aria-hidden />
          </span>
          <div>
            <p className="text-sm font-semibold">Draft content</p>
            <p className="text-xs text-brand-muted">Edit freely before publishing</p>
          </div>
        </div>

        <Button type="button" variant="outline" size="sm" onClick={handleCopy} className="shrink-0">
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" aria-hidden />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden />
              Copy
            </>
          )}
        </Button>
      </div>

      <div className="relative">
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-50"
          style={{
            background: "linear-gradient(135deg, #2563eb18 0%, #06b6d418 100%)",
          }}
          aria-hidden
        />
        <label htmlFor="draft-content" className="sr-only">
          Post draft
        </label>
        <textarea
          id="draft-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={14}
          className="relative w-full resize-y rounded-2xl border border-brand-border bg-white p-5 text-base leading-relaxed text-brand-text shadow-inner transition-colors placeholder:text-brand-muted/70 focus:border-brand-primary focus:outline-none focus:ring-4 focus:ring-brand-primary/15 md:p-6"
          placeholder="Your generated post will appear here…"
        />
      </div>
    </div>
  );
};

export default ContentDisplay;

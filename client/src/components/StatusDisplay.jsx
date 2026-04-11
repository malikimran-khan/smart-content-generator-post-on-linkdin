import React from "react";
import { CheckCircle2, AlertCircle, Loader2, Share2 } from "lucide-react";
import { motion } from "framer-motion";

const StatusDisplay = ({ status }) => {
  const s = status?.toLowerCase() || "";
  const isError =
    s.includes("failed") || s.includes("error") || s.includes("could not");
  const isPending =
    s.includes("...") ||
    s.includes("generating content") ||
    s.includes("posting to linkedin");
  const isLinkedInSuccess =
    s.includes("linkedin") && (s.includes("success") || s.includes("posted"));
  const isSuccess = !isError && !isPending && Boolean(status);

  return (
    <div className="flex flex-col items-center px-2 py-6 text-center md:px-6 md:py-8">
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 14, stiffness: 200 }}
        className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-brand-border bg-white shadow-md"
        aria-hidden
      >
        {isPending && (
          <Loader2 className="h-12 w-12 animate-spin text-brand-primary" strokeWidth={2} aria-hidden />
        )}
        {isSuccess && !isPending && (
          <>
            {isLinkedInSuccess ? (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-primary/15 to-brand-accent/20">
                <Share2 className="h-8 w-8 text-brand-primary" aria-hidden />
              </div>
            ) : (
              <CheckCircle2 className="h-16 w-16 text-emerald-500" aria-hidden />
            )}
          </>
        )}
        {isError && <AlertCircle className="h-16 w-16 text-red-500" aria-hidden />}
      </motion.div>

      <div className="max-w-md space-y-2">
        <h2 className="text-xl font-semibold text-brand-text md:text-2xl">
          {isPending && "Working on it"}
          {isSuccess && !isPending && (isLinkedInSuccess ? "Published" : "Done")}
          {isError && "Something went wrong"}
        </h2>
        <p className="text-sm leading-relaxed text-brand-muted md:text-base">{status}</p>
      </div>

      {isPending && (
        <div className="mt-8 w-full max-w-sm overflow-hidden rounded-xl border border-brand-border bg-slate-50 p-4">
          <div className="relative h-2 overflow-hidden rounded-full bg-slate-200">
            <motion.div
              className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent"
              animate={{ x: ["-100%", "400%"] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <p className="mt-3 text-xs text-brand-muted">This may take a few seconds…</p>
        </div>
      )}

      {isSuccess && !isPending && isLinkedInSuccess && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-medium text-emerald-800"
        >
          Your post was sent to LinkedIn successfully.
        </motion.p>
      )}
    </div>
  );
};

export default StatusDisplay;

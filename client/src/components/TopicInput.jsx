import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button, Input } from "./ui";

const TopicInput = ({ topic, setTopic, onGenerate }) => {
  const suggestions = ["AI in 2026", "Remote leadership", "Career growth", "Product launch"];

  return (
    <div className="space-y-6">
      <div className="relative">
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-60 blur-sm"
          style={{
            background: "linear-gradient(135deg, #2563eb33 0%, #06b6d433 100%)",
          }}
          aria-hidden
        />
        <div className="relative rounded-2xl border border-brand-border bg-brand-bg/80 p-4 shadow-inner md:p-5">
          <Input
            label="What should we write about?"
            hint="Be specific—e.g. audience, tone, or a hook you want to include."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onGenerate();
              }
            }}
            placeholder="e.g. Tips for engineers transitioning to management…"
            autoComplete="off"
            inputClassName="py-4 text-base md:text-lg"
          />

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-brand-muted">
              Press <kbd className="rounded border border-brand-border bg-white px-1.5 py-0.5 font-mono text-[10px] text-brand-text">Enter</kbd>{" "}
              to generate
            </p>
            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className="sm:ml-auto">
              <Button
                type="button"
                size="lg"
                onClick={onGenerate}
                className="w-full min-w-[200px] sm:w-auto"
              >
                <Sparkles className="h-5 w-5" aria-hidden />
                Generate post
                <ArrowRight className="h-4 w-4 opacity-90" aria-hidden />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-brand-muted">Quick ideas</p>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setTopic(tag)}
              className="rounded-full border border-brand-border bg-white px-3 py-1.5 text-xs font-medium text-brand-muted transition-colors hover:border-brand-primary/40 hover:bg-brand-primary/5 hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopicInput;

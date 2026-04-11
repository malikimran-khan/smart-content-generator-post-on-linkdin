import React from "react";
import ContentDisplay from "../components/ContentDisplay";
import { Send, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Card, Button } from "../components/ui";

const PreviewPage = ({ content, setContent, onPost }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="group inline-flex items-center gap-2 text-sm font-medium text-brand-muted transition-colors hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 rounded-lg"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
          Back to prompt
        </button>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          Ready to publish
        </span>
      </div>

      <div>
        <h2 className="text-2xl font-bold tracking-tight text-brand-text md:text-3xl">Review your post</h2>
        <p className="mt-2 max-w-2xl text-brand-muted">
          Tweak tone, length, or CTAs—then send to LinkedIn when it feels right.
        </p>
      </div>

      <Card
        title="Editor"
        description="Changes here are what we’ll send to your LinkedIn account."
        className="shadow-md shadow-slate-200/70"
      >
        <ContentDisplay content={content} setContent={setContent} />
      </Card>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" onClick={() => navigate("/")}>
          Edit prompt
        </Button>
        <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
          <Button type="button" size="lg" onClick={onPost} className="w-full sm:w-auto">
            <Send className="h-5 w-5" aria-hidden />
            Post to LinkedIn
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default PreviewPage;

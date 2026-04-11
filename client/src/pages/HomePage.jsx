import React from "react";
import TopicInput from "../components/TopicInput";
import { Sparkles, Zap, Shield, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "../components/ui";

const HomePage = ({ topic, setTopic, onGenerate }) => {
  return (
    <div className="space-y-10 md:space-y-14">
      <section className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-primary/15 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-primary shadow-sm"
        >
          <Zap className="h-3.5 w-3.5" aria-hidden />
          Powered by AI &amp; LangChain
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="text-4xl font-bold tracking-tight text-brand-text sm:text-5xl md:text-6xl"
        >
          Ship standout{" "}
          <span className="gradient-brand-text">LinkedIn posts</span>
          <br className="hidden sm:block" /> in minutes, not hours
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.12 }}
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-muted md:text-lg"
        >
          Enter a topic, get polished copy tuned for professionals, then publish straight to LinkedIn—without
          leaving this workspace.
        </motion.p>
      </section>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15 }}
      >
        <Card
          title="Start with a prompt"
          description="Describe your angle, audience, or theme. We’ll generate a draft you can refine before posting."
          className="overflow-hidden border-brand-border/80 shadow-md shadow-slate-200/80"
        >
          <TopicInput topic={topic} setTopic={setTopic} onGenerate={onGenerate} />
        </Card>
      </motion.div>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            icon: Sparkles,
            title: "AI-crafted copy",
            desc: "Structured, on-brand language that reads natural in the feed.",
          },
          {
            icon: Rocket,
            title: "Faster publishing",
            desc: "From prompt to LinkedIn post with fewer context switches.",
          },
          {
            icon: Shield,
            title: "You stay in control",
            desc: "Review and edit every line before anything goes live.",
          },
        ].map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2 + i * 0.06 }}
          >
            <Card className="h-full border-brand-border/70 transition-shadow duration-300 hover:shadow-md">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 text-brand-primary">
                <feature.icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-brand-text">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">{feature.desc}</p>
            </Card>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default HomePage;

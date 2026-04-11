import React from "react";
import { useNavigate } from "react-router-dom";
import StatusDisplay from "../components/StatusDisplay";
import { Home, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { Card, Button } from "../components/ui";

const StatusPage = ({ status }) => {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-lg">
      <Card className="overflow-hidden border-brand-border/90 shadow-lg shadow-slate-200/90" padding>
        <StatusDisplay status={status} />

        <div className="mt-8 flex flex-col gap-3 border-t border-brand-border pt-8 sm:flex-row sm:justify-center">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1 sm:flex-initial">
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => navigate("/")}
            >
              <Home className="h-4 w-4" aria-hidden />
              Home
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1 sm:flex-initial">
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              onClick={() => navigate("/")}
            >
              <RefreshCw className="h-4 w-4" aria-hidden />
              New post
            </Button>
          </motion.div>
        </div>
      </Card>
    </div>
  );
};

export default StatusPage;

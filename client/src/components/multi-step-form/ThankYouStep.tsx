import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export function ThankYouStep() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center py-10">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.1,
        }}
      >
        <CheckCircle2 className="w-16 h-16 md:w-20 md:h-20 text-primary mb-6" />
      </motion.div>
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-2xl md:text-3xl font-bold text-foreground mb-3"
      >
        Thank you!
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-muted-foreground max-w-md leading-relaxed"
        data-testid="text-confirmation-message"
      >
        Thanks for confirming your subscription! We hope you have fun using our
        platform. If you ever need support, please feel free to email us at{" "}
        <span className="text-primary font-medium">support@loremgaming.com</span>.
      </motion.p>
    </div>
  );
}

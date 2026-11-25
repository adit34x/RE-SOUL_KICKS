import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useStore } from '../../store/useStore';

const TOAST_ICONS = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
};

const TOAST_BORDER_COLORS = {
  success: 'border-l-acid',
  error: 'border-l-error',
  info: 'border-l-electric',
};

const TOAST_ICON_COLORS = {
  success: 'text-acid',
  error: 'text-error',
  info: 'text-electric',
};

const ToastContainer = () => {
  const toasts = useStore((state) => state.toasts);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const Icon = TOAST_ICONS[toast.type] || TOAST_ICONS.info;
          const borderColor = TOAST_BORDER_COLORS[toast.type] || TOAST_BORDER_COLORS.info;
          const iconColor = TOAST_ICON_COLORS[toast.type] || TOAST_ICON_COLORS.info;

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, x: 100, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.95 }}
              transition={{
                type: 'spring',
                stiffness: 400,
                damping: 30,
              }}
              className={`pointer-events-auto flex items-center gap-3 rounded-lg border-l-4 ${borderColor} bg-charcoal px-4 py-3 shadow-xl min-w-[280px] max-w-[380px]`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${iconColor}`} />
              <p className="text-sm text-white font-body flex-1">{toast.message}</p>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;

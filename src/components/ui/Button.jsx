import { motion } from 'motion/react';

const VARIANT_CLASSES = {
  primary:
    'bg-[#0B0D12] text-white shadow-[0_6px_18px_rgba(11,13,18,0.14)] hover:bg-slate-800 border border-transparent',
  secondary:
    'bg-white text-[#0B0D12] border border-slate-900/[0.12] hover:bg-[#FBFBFD] hover:border-slate-900/[0.2]',
  ghost:
    'bg-transparent text-[#525866] border border-transparent hover:bg-slate-900/[0.04] hover:text-[#0B0D12]',
  pastel:
    'bg-[#F4F0FF] text-[#5B3CE8] border border-[#E4DBFF] hover:bg-[#ECE5FF]',
};

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-xs gap-1.5',
  md: 'px-4 py-2 text-xs sm:text-[13px] gap-2',
  lg: 'px-5 py-2.5 text-sm gap-2',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 450, damping: 28 }}
      className={`inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B3CE8] disabled:opacity-45 disabled:pointer-events-none cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

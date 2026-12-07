export function Card({ children, className = '', padding = 'p-6' }) {
  return (
    <div className={`studio-card rounded-md bg-white ${padding} ${className}`}>
      {children}
    </div>
  );
}

export function Input({ label, id, icon: Icon, className = '', ...props }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-xs font-medium text-[#0B0D12] mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A94A6]" />
        )}
        <input
          id={id}
          className={`w-full rounded-md border border-slate-900/[0.12] bg-white ${
            Icon ? 'pl-10 pr-3.5' : 'px-3.5'
          } py-2 text-sm text-[#0B0D12] placeholder:text-[#8A94A6] transition-colors focus:border-[#5B3CE8] focus:outline-none focus:ring-3 focus:ring-[#F4F0FF]`}
          {...props}
        />
      </div>
    </div>
  );
}

export function Select({ label, id, children, className = '', ...props }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-xs font-medium text-[#0B0D12] mb-1.5">
          {label}
        </label>
      )}
      <select
        id={id}
        className="w-full rounded-md border border-slate-900/[0.12] bg-white px-3.5 py-2 text-sm text-[#0B0D12] transition-colors focus:border-[#5B3CE8] focus:outline-none focus:ring-3 focus:ring-[#F4F0FF]"
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

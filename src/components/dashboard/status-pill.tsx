type StatusPillProps = {
  status: string;
};

function getStatusTone(status: string) {
  if (["ACTIVE", "VERIFIED", "PAID"].includes(status)) {
    return "border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300";
  }
  if (["FAILED", "PAST_DUE", "SUSPENDED", "REJECTED"].includes(status)) {
    return "border-red-400/20 bg-red-400/[0.07] text-red-300";
  }
  if (["DRAFT", "PENDING", "AWAITING_PAYMENT", "PAYMENT_VERIFICATION", "PROCESSING", "PROVISIONING"].includes(status)) {
    return "border-amber-400/20 bg-amber-400/[0.07] text-amber-200";
  }
  return "border-white/10 bg-white/[0.04] text-slate-300";
}

export function StatusPill({ status }: StatusPillProps) {
  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${getStatusTone(status)}`}>
      {status.replace(/_/g, " ")}
    </span>
  );
}

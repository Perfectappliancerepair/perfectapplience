import { AlertCircle } from "lucide-react";

interface OwnerReviewNoticeProps {
  title: string;
  children: React.ReactNode;
}

export default function OwnerReviewNotice({
  title,
  children,
}: OwnerReviewNoticeProps) {
  return (
    <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 sm:p-5 space-y-2 text-amber-950">
      <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wide text-amber-900">
        <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
        <span>[OWNER CONFIRMATION REQUIRED] {title}</span>
      </div>
      <div className="text-xs sm:text-sm text-amber-900 leading-relaxed space-y-1.5">
        {children}
      </div>
    </div>
  );
}

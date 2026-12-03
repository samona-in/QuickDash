import { formatINR } from "@/lib/payment";

/**
 * Shows the current application fee and, when the list price is higher, the
 * original price struck through. The list price is display only — the amount
 * charged always comes from the server (`applicationFeePaise`).
 */
export function FeePrice({
  amountPaise,
  listPaise,
  className = "",
  amountClassName = "",
  listClassName = "text-[0.62em]",
}: {
  amountPaise: number;
  listPaise?: number | null;
  className?: string;
  amountClassName?: string;
  listClassName?: string;
}) {
  const showList =
    typeof listPaise === "number" && listPaise > amountPaise;

  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      {showList && (
        <del
          className={`font-medium text-[var(--c-muted)] line-through decoration-[var(--c-muted)]/70 decoration-1 ${listClassName}`}
        >
          <span className="sr-only">Regular fee </span>
          {formatINR(listPaise!)}
        </del>
      )}
      <span className={amountClassName}>{formatINR(amountPaise)}</span>
    </span>
  );
}

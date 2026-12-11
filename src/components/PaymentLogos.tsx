import type { ReactNode } from "react";

// Original combined payment image (1600x533, 2 rows of logos)
const PAYMENT_IMG =
  "https://vibe.filesafe.space/1789009789805819909/attachments/8375371e-186c-4a0f-b3a2-15030fdf6a85.png";

const IMG_W = 1600;
const IMG_H = 533;

type Payment = {
  name: string;
  cx?: number;
  cy?: number;
  cw?: number;
  ch?: number;
  wordmark?: ReactNode;
};

// 7 payment logos — order: Visa, Mastercard, American Express, Discover, Apple Pay, Google Pay, PayPal
const PAYMENTS: Payment[] = [
  { name: "Visa", cx: 50, cy: 99, cw: 286, ch: 146 },
  { name: "Mastercard", cx: 425, cy: 99, cw: 192, ch: 146 },
  { name: "American Express", cx: 713, cy: 99, cw: 285, ch: 146 },
  {
    name: "Discover",
    wordmark: (
      <span
        aria-label="Discover"
        className="inline-flex items-center font-bold text-xs tracking-wide leading-none text-black select-none"
      >
        DISC
        <span className="inline-block w-2 h-2 rounded-full bg-[#FF6000] mx-0.5" />
        VER
      </span>
    ),
  },
  { name: "Apple Pay", cx: 219, cy: 295, cw: 263, ch: 138 },
  { name: "Google Pay", cx: 614, cy: 295, cw: 290, ch: 138 },
  {
    name: "PayPal",
    wordmark: (
      <span
        aria-label="PayPal"
        className="font-extrabold text-sm tracking-tight leading-none select-none"
      >
        <span className="text-[#003087]">Pay</span>
        <span className="text-[#009CDE]">Pal</span>
      </span>
    ),
  },
];

export function PaymentLogos({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-2 sm:gap-2.5 overflow-x-auto py-1 px-1 max-w-full ${className}`}
    >
      {PAYMENTS.map((payment) => (
        <div
          key={payment.name}
          className="bg-card shrink-0 rounded-lg border border-border/60 w-[64px] sm:w-[72px] h-9 sm:h-10 flex items-center justify-center px-1.5 py-1 overflow-hidden shadow-2xs hover:border-accent/40 transition-colors"
          title={payment.name}
        >
          {payment.wordmark ? (
            payment.wordmark
          ) : (
            <div
              className="w-full h-full max-h-5"
              style={{
                backgroundImage: `url(${PAYMENT_IMG})`,
                backgroundSize: `${(IMG_W / payment.cw!) * 100}% ${(IMG_H / payment.ch!) * 100}%`,
                backgroundPosition: `${(payment.cx! / (IMG_W - payment.cw!)) * 100}% ${(payment.cy! / (IMG_H - payment.ch!)) * 100}%`,
                backgroundRepeat: "no-repeat",
              }}
              role="img"
              aria-label={payment.name}
            />
          )}
        </div>
      ))}
    </div>
  );
}

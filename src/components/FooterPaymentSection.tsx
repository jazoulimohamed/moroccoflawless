export function FooterPaymentSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-10 pt-8 border-t border-white/10">
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
        <h4 className="font-serif text-base sm:text-lg font-bold text-white tracking-tight whitespace-nowrap">
          Payment Methods
        </h4>
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          {/* Visa */}
          <span
            className="inline-flex items-center justify-center h-10 px-3 rounded bg-white text-[#1A1F71] font-black italic tracking-wider text-base shadow-xs select-none"
            aria-label="Visa"
          >
            VISA
          </span>

          {/* Mastercard */}
          <span
            className="inline-flex items-center justify-center h-10 px-3 rounded bg-white shadow-xs select-none"
            aria-label="Mastercard"
          >
            <span className="flex items-center -space-x-2">
              <span className="w-5 h-5 rounded-full bg-[#EB001B]" />
              <span className="w-5 h-5 rounded-full bg-[#F79E1B]/90" />
            </span>
          </span>

          {/* American Express */}
          <span
            className="inline-flex items-center justify-center h-10 px-3 rounded bg-[#006FCF] text-white font-extrabold text-[12px] tracking-tight leading-tight uppercase text-center shadow-xs select-none"
            aria-label="American Express"
          >
            AMERICAN
            <br />
            EXPRESS
          </span>

          {/* Maestro */}
          <span
            className="inline-flex items-center justify-center h-10 px-3 rounded bg-white shadow-xs select-none"
            aria-label="Maestro"
          >
            <span className="flex items-center -space-x-2">
              <span className="w-5 h-5 rounded-full bg-[#0066A1]" />
              <span className="w-5 h-5 rounded-full bg-[#CC0000]" />
            </span>
          </span>

          {/* Discover */}
          <span
            className="inline-flex items-center justify-center h-10 px-3 rounded bg-white text-stone-900 font-extrabold text-[13px] tracking-wider uppercase shadow-xs select-none"
            aria-label="Discover"
          >
            DISC
            <span className="inline-block w-3 h-3 rounded-full bg-[#FF6000] mx-0.5" />
            VER
          </span>

          {/* Apple Pay */}
          <span
            className="inline-flex items-center justify-center h-10 px-3 rounded border border-white/30 bg-black text-white font-medium text-sm tracking-tight shadow-xs select-none"
            aria-label="Apple Pay"
          >
            Pay
          </span>

          {/* Google Pay */}
          <span
            className="inline-flex items-center justify-center h-10 px-3 rounded border border-white/30 bg-white text-stone-900 font-medium text-sm tracking-tight shadow-xs select-none"
            aria-label="Google Pay"
          >
            <span className="text-[#4285F4] font-bold mr-0.5">G</span> Pay
          </span>

          {/* PayPal */}
          <span
            className="inline-flex items-center justify-center h-10 px-3 rounded bg-white font-black italic text-sm tracking-tight shadow-xs select-none"
            aria-label="PayPal"
          >
            <span className="text-[#003087]">Pay</span>
            <span className="text-[#0079C1]">Pal</span>
          </span>
        </div>
      </div>
    </div>
  );
}

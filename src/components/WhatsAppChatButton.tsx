import { useState } from "react";
import { X } from "lucide-react";
import { IMAGES } from "@/lib/images";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function WhatsAppChatButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");

  const handleStartChat = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct predefined message based on choices
    const parts: string[] = ["Hello Morocco Flawless Travel!"];

    if (name.trim()) {
      parts.push(`My name is ${name.trim()}.`);
    }

    if (interest) {
      parts.push(`I'm interested in: ${interest}.`);
    }

    if (message.trim()) {
      parts.push(`Details: ${message.trim()}`);
    } else if (!interest) {
      parts.push("I'd like help planning a private Morocco trip.");
    }

    const fullMessage = parts.join(" ");
    const encoded = encodeURIComponent(fullMessage);
    const whatsappUrl = `https://wa.me/212630373745?text=${encoded}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-auto">
      {/* Chat Popup Card */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp Chat with Morocco Flawless Travel"
          className="mb-4 w-[340px] max-w-[calc(100vw-2rem)] rounded-2xl shadow-2xl border border-emerald-500/20 bg-white overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200"
        >
          {/* Green Header */}
          <div className="bg-[#25D366] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white p-1 shadow-inner flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src={IMAGES.logo}
                  alt="Morocco Flawless Travel"
                  width={48}
                  height={48}
                  loading="lazy"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm leading-tight text-white">
                  Morocco Flawless Travel
                </h3>
                <p className="text-xs text-white/90 font-medium">
                  Typically replies within minutes
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp chat"
              className="text-white/80 hover:text-white p-1 rounded-full hover:bg-black/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 space-y-3.5 bg-stone-50">
            {/* Speech bubble */}
            <div className="bg-white rounded-2xl rounded-tl-sm p-3.5 shadow-sm border border-stone-200/70 text-xs text-stone-700 leading-relaxed">
              <p>
                Hi there! Ready to plan your Morocco adventure? Fill in a few details and we&apos;ll
                chat on WhatsApp.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleStartChat} className="space-y-2.5">
              <div>
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-white rounded-xl border border-stone-200 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:border-transparent transition-all"
                />
              </div>

              <div>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full text-xs px-3 py-2.5 bg-white rounded-xl border border-stone-200 text-stone-700 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:border-transparent transition-all"
                >
                  <option value="">I&apos;m interested in...</option>
                  <option value="Custom Private Tour">Custom Private Tour</option>
                  <option value="Sahara Desert & Erg Chebbi">Sahara Desert & Erg Chebbi</option>
                  <option value="Imperial Cities Tour">Imperial Cities Tour</option>
                  <option value="Luxury Morocco Experience">Luxury Morocco Experience</option>
                  <option value="Jewish Heritage Tour">Jewish Heritage Tour</option>
                  <option value="Atlas Mountains & Imlil">Atlas Mountains & Imlil</option>
                  <option value="Day Trip / Excursion">Day Trip / Excursion</option>
                  <option value="Travel Agent / B2B Partnership">
                    Travel Agent / B2B Partnership
                  </option>
                  <option value="General Question">General Question</option>
                </select>
              </div>

              <div>
                <textarea
                  placeholder="Your message (dates, group size...)"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 bg-white rounded-xl border border-stone-200 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:border-transparent transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-xs py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Start Chat</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close WhatsApp chat" : "Chat on WhatsApp"}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        {isOpen ? <X className="w-7 h-7 stroke-[2.5]" /> : <WhatsAppIcon className="w-8 h-8" />}
      </button>
    </div>
  );
}

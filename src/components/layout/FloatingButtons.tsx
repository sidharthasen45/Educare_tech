import { Phone, MessageCircle } from "lucide-react";

export function FloatingButtons() {
  const phoneNumber = "8983400783";
  const whatsappUrl = `https://wa.me/91${phoneNumber}`;
  const telUrl = `tel:+91${phoneNumber}`;

  return (
    <div className="fixed bottom-16 lg:bottom-12 right-6 z-50 flex flex-col gap-4">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/20 transition-transform hover:scale-110 active:scale-95 hover:bg-[#25D366]/90"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
      <a
        href={telUrl}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-110 active:scale-95 hover:bg-primary/90 lg:hidden"
        aria-label="Call Now"
      >
        <Phone size={28} fill="currentColor" />
      </a>
    </div>
  );
}

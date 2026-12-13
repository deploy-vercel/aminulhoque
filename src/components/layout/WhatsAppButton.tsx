import { WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/data/site";

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="হোয়াটসঅ্যাপে বার্তা পাঠান"
      title="হোয়াটসঅ্যাপে বার্তা পাঠান"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-30 grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-110 sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:h-14 sm:w-14"
    >
      <WhatsAppIcon width={30} height={30} />
    </a>
  );
}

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
      className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-110 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon width={30} height={30} />
    </a>
  );
}

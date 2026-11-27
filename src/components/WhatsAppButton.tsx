import { whatsappHref } from "@/lib/whatsapp";

type WhatsAppButtonProps = {
  label: string;
  message: string;
  fallbackHref: string;
};

/** Floating button on every page. Gold because it means "talk to Yessenia / book". */
export function WhatsAppButton({ label, message, fallbackHref }: WhatsAppButtonProps) {
  const href = whatsappHref(fallbackHref, message);
  const external = href.startsWith("https://");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className="btn-signal fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full px-5 py-3.5 text-sm font-semibold shadow-[0_12px_32px_-10px_rgba(0,0,0,0.5)]"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-1.9 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.1-.2-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .5-.1.7.5l1 2.3c.1.2.1.4 0 .6l-.4.6-.5.6c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.2 1c.3.1.5.2.5.4.1.2.1.8-.1 1.5Z" />
      </svg>
      {label}
    </a>
  );
}

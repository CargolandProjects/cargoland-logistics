export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/2348127631001"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-[70] flex items-center gap-2.5 rounded-full bg-[#25D366] py-[13px] pl-4 pr-5 text-[15px] font-semibold text-white shadow-[0_12px_30px_rgba(37,211,102,.4)] transition-transform duration-200 hover:-translate-y-0.5 max-[600px]:p-3.5 max-[600px]:[&>span]:hidden"
    >
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <path
          d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M9 8.5c.3-.6.6-.6.9-.6h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.8 1.3 1.8 2.1 3 2.6.2.1.4 0 .5-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.3.1.3.3.3.5 0 .9-.6 1.8-1.6 2-1.1.2-2.5-.2-4.3-1.6-1.6-1.3-2.6-2.9-2.9-3.9-.3-1 0-1.8.2-2.4Z"
          fill="currentColor"
        />
      </svg>
      <span>WhatsApp us</span>
    </a>
  );
}

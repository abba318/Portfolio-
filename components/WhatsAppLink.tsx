import { DEFAULT_WHATSAPP_MESSAGE, whatsappHref } from '@/lib/site';

type WhatsAppLinkProps = {
  children: React.ReactNode;
  className?: string;
  message?: string;
  label?: string;
};

export default function WhatsAppLink({
  children,
  className,
  message = DEFAULT_WHATSAPP_MESSAGE,
  label,
}: WhatsAppLinkProps) {
  return (
    <a
      className={className}
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  );
}

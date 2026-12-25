import "./Footer.css";

const contacts = [
//   {
//     name: "LinkedIn",
//     href: "https://www.linkedin.com/in/SEU-USUARIO/",
//     icon: (
//       <svg viewBox="0 0 24 24" aria-hidden="true">
//         <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18H5.8V9.7h2.5ZM7.05 8.55a1.45 1.45 0 1 1 0-2.9 1.45 1.45 0 0 1 0 2.9ZM18.2 18h-2.5v-4c0-.95-.02-2.17-1.32-2.17s-1.53 1.03-1.53 2.1V18h-2.5V9.7h2.4v1.13h.04a2.64 2.64 0 0 1 2.37-1.3c2.54 0 3.01 1.67 3.01 3.84Z" />
//       </svg>
//     ),
//   },
  {
    name: "Instagram",
    href: "https://www.instagram.com/_mariliaanjos_?gwpx=YWlqNWJlanhjMXZu",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.8" r="1.2" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/+5511946436557",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a9.8 9.8 0 0 0-8.45 14.75L2.2 22l5.38-1.4A9.8 9.8 0 1 0 12 2Zm0 17.8a8 8 0 0 1-4.08-1.12l-.3-.18-3.2.84.86-3.12-.2-.32A8 8 0 1 1 12 19.8Zm4.4-5.98c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.42-1.34-1.66-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.5.58.18 1.1.15 1.5.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
      </svg>
    ),
  },
  {
    name: "E-mail",
    href: "mailto:maanjos1602@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="footer">
      <nav className="footer__contacts" aria-label="Redes sociais e contato">
        {contacts.map((contact) => (
          <a
            className="footer__link"
            href={contact.href}
            key={contact.name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={contact.name}
            title={contact.name}
          >
            {contact.icon}
          </a>
        ))}
      </nav>
    </footer>
  );
}
const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    path: "M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z",
  },
  {
    name: "Snapchat",
    href: "https://www.snapchat.com/",
    path: "M12 2c-3.5 0-6 2.7-6 6v3c-.7-.3-1.5-.7-2-.2-.5.6.1 1.2 1 1.6l2 1c-.5 2.5-2.5 4.5-5 5 1 .8 2.5 1 4 1 .5.5.5 1.5.5 1.5 2-1 3.5 0 5.5 1 2-1 3.5-2 5.5-1 0 0 0-1 .5-1.5 1.5 0 3-.2 4-1-2.5-.5-4.5-2.5-5-5l2-1c.9-.4 1.5-1 1-1.6-.5-.5-1.3-.1-2 .2V8c0-3.3-2.5-6-6-6z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
  },
];

export default function Socials({ small = false, facebook }) {
  return (
    <div className={`flex justify-center ${small ? "gap-3" : "gap-4"}`}>
      {socials.map(({ name, href, path }) => (
        <a
          key={name}
          href={name === "Facebook" ? facebook || href : href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className={`flex items-center justify-center border-white transition-colors hover:border-pink-600 hover:text-pink-600 ${
            small ? "size-9 border" : "size-12 border-2"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className={small ? "size-4" : "size-6"}
          >
            {path ? (
              <path d={path} />
            ) : (
              <g fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
              </g>
            )}
          </svg>
        </a>
      ))}
    </div>
  );
}
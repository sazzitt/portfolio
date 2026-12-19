import { Mail, Sparkles } from "lucide-react";

export type TechKey =
  | "Python"
  | "LLM"
  | "TypeScript"
  | "Next.js"
  | "React"
  | "Tailwind"
  | "GSAP"
  | "Vercel"
  | "GitHub"
  | "EmailJS";

export default function TechLogo({
  name,
  size = 14,
  theme = "light",
}: {
  name: TechKey;
  size?: number;
  theme?: "light" | "dark";
}) {
  const mono = theme === "dark" ? "#FFFFFF" : "#1C1D20";
  const monoCut = theme === "dark" ? "#1C1D20" : "#FFFFFF";
  switch (name) {
    case "Python":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C7.4 2 7.8 3.9 7.8 3.9v2h4.2v.6H6.1S3 6.2 3 10.6c0 4.4 2.7 4.2 2.7 4.2h1.6v-2s-.1-2.7 2.6-2.7h4.4s2.5 0 2.5-2.4V4.5S17.2 2 11.9 2zm-2 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.5 0 4.1-1.9 4.1-1.9v-2h-4.2v-.6h5.9s3.1.3 3.1-4.1c0-4.4-2.7-4.2-2.7-4.2h-1.6v2s.1 2.7-2.6 2.7H9.7s-2.5 0-2.5 2.4v3.2S6.8 22 12.1 22zm2-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0-1.6z"
          />
        </svg>
      );
    case "TypeScript":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
          <path
            fill="#FFF"
            d="M11.6 11.2H9.2v7.2H7.4v-7.2H5V9.6h6.6v1.6zm7.3 4.8c0 1.6-1.2 2.6-3.2 2.6-1.2 0-2.4-.4-3.1-1v-1.8c.8.7 1.9 1.2 2.9 1.2.9 0 1.5-.3 1.5-1 0-.6-.5-.9-1.7-1.4-1.5-.6-2.5-1.3-2.5-2.7 0-1.5 1.2-2.5 3-2.5 1.1 0 2 .3 2.7.7l-.6 1.5c-.6-.4-1.4-.6-2.1-.6-.8 0-1.3.3-1.3.9 0 .6.4.9 1.6 1.3 1.6.7 2.8 1.3 2.8 2.8z"
          />
        </svg>
      );
    case "Next.js":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill={mono} />
          <path
            fill={monoCut}
            d="M8.5 7.5h1.4v9H8.5zm6.5 0h1.4v5.7l-1.4-1.8zm-5.6 0 7.7 9.9-1.2.9-7.9-10.1z"
          />
        </svg>
      );
    case "React":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#087EA4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#087EA4" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#087EA4"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#087EA4"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "Tailwind":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#06B6D4"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.16 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.16 9.48 12 7 12z"
          />
        </svg>
      );
    case "GSAP":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#0AE448" />
          <path
            fill="#0E100F"
            d="M15.8 11.2h-4v1.7h2.2c-.3 1.2-1.2 1.9-2.4 1.9-1.6 0-2.7-1.2-2.7-2.8s1.1-2.8 2.7-2.8c.9 0 1.7.4 2.2 1.1l1.4-1.1C14.3 8 13 7.3 11.5 7.3 8.9 7.3 7 9.3 7 12s1.9 4.7 4.5 4.7c2.7 0 4.4-1.8 4.4-4.7 0-.3 0-.5-.1-.8z"
          />
        </svg>
      );
    case "Vercel":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path fill={mono} d="M12 4 21 20H3z" />
        </svg>
      );
    case "GitHub":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill={mono}
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"
          />
        </svg>
      );
    case "LLM":
      return <Sparkles style={{ width: size, height: size }} className="text-[#455CE9]" />;
    case "EmailJS":
      return <Mail style={{ width: size, height: size }} className="text-[#455CE9]" />;
  }
}

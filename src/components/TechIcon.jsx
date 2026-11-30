import React from 'react';
import { Database, KeyRound, QrCode, ShieldCheck, Webhook } from 'lucide-react';

export default function TechIcon({ name, className = 'h-4 w-4' }) {
  const key = (name || '').toLowerCase().trim();

  switch (key) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
          <g stroke="#087EA4" strokeWidth="1.5">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case 'vue.js':
    case 'vue':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M2 3.5h3.9L12 14l6.1-10.5H22L12 20.8 2 3.5Z" fill="#41B883" />
          <path d="M5.9 3.5h3.7L12 7.7l2.4-4.2h3.7L12 14 5.9 3.5Z" fill="#35495E" />
        </svg>
      );

    case 'javascript':
    case 'javascript (es6+)':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
          <path
            d="M12.9 16.9c.35.58.82 1 1.66 1 .7 0 1.14-.35 1.14-.83 0-.58-.45-.78-1.22-1.12l-.42-.18c-1.22-.52-2.03-1.17-2.03-2.55 0-1.27.97-2.24 2.48-2.24 1.08 0 1.85.37 2.41 1.36l-1.32.85c-.29-.52-.6-.72-1.09-.72-.5 0-.81.31-.81.72 0 .51.31.71 1.04 1.03l.42.18c1.43.61 2.24 1.24 2.24 2.65 0 1.52-1.19 2.35-2.79 2.35-1.56 0-2.57-.74-3.06-1.72l1.35-.78Zm-5.95.14c.26.46.5.85 1.07.85.55 0 .89-.21.89-1.04V11.1h1.66v5.79c0 1.76-1.03 2.56-2.54 2.56-1.36 0-2.15-.7-2.55-1.55l1.47-.86Z"
            fill="#1E293B"
          />
        </svg>
      );

    case 'html5':
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 2.5h16l-1.45 16.2L12 21.5l-6.55-2.8L4 2.5Z" fill="#E34F26" />
          <path d="M12 19.8l5.3-2.25 1.24-13.75H12v16Z" fill="#EF652A" />
          <path
            d="M12 9.8H8.9l-.21-2.3H12V5.3H6.42l.62 6.8H12V9.8Zm0 5.85-2.55-.7-.16-1.85H7.05l.31 3.55L12 18l4.64-1.35.63-6.85H12v2.3h2.8l-.26 2.85-2.54.7Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css3':
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 2.5h16l-1.45 16.2L12 21.5l-6.55-2.8L4 2.5Z" fill="#1572B6" />
          <path d="M12 19.8l5.3-2.25 1.24-13.75H12v16Z" fill="#33A9DC" />
          <path
            d="M12 9.7h3.12l.22-2.4H12V5.1h5.64l-.62 6.9H12V9.7Zm0 5.95 2.55-.7.25-2.65H17.1l-.44 4.35L12 18l-4.65-1.35-.31-3.55h2.25l.16 1.85 2.55.7Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'tailwind css':
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35-.98-1-2.12-2.15-4.6-2.15Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35-.98-1-2.12-2.15-4.6-2.15Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="3" width="19" height="18" rx="4" fill="#7952B3" />
          <path
            d="M8.5 7.2h4.1c1.75 0 2.85.82 2.85 2.18 0 .97-.61 1.69-1.52 1.95v.07c1.18.21 1.9 1.02 1.9 2.2 0 1.56-1.24 2.5-3.22 2.5H8.5V7.2Zm1.85 3.65h1.9c.92 0 1.44-.42 1.44-1.15 0-.72-.52-1.1-1.44-1.1h-1.9v2.25Zm0 3.85h2.12c1.05 0 1.62-.45 1.62-1.25 0-.82-.59-1.25-1.66-1.25h-2.08v2.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="5.8" fill="#777BB4" />
          <path
            d="M6.2 14.5l.82-4.8h2.15c1.08 0 1.72.58 1.56 1.55-.18 1.12-.96 1.68-2.08 1.68H7.58l-.27 1.57H6.2Zm1.56-2.46h.78c.52 0 .88-.25.96-.76.08-.47-.2-.7-.72-.7h-.77l-.25 1.46Zm3.62 2.46 1.02-6h1.11l-.38 2.22h1.02c.92 0 1.38.46 1.23 1.36l-.48 2.42h-1.12l.44-2.25c.07-.38-.09-.57-.47-.57h-.77l-.48 2.82h-1.12Zm4.7 1.3.98-6.1h2.15c1.08 0 1.72.58 1.56 1.55-.18 1.12-.96 1.68-2.08 1.68h-1.07l-.43 2.87h-1.11Zm1.72-3.76h.78c.52 0 .88-.25.96-.76.08-.47-.2-.7-.72-.7h-.77l-.25 1.46Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'laravel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 5.2 9.2 3l4.2 2.2v6.6l3.4-1.8L20.5 12v4.8L13.4 21 5 16.5V5.2Z"
            stroke="#FF2D20"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M5 5.2 9.2 7.4l4.2-2.2M9.2 7.4v6.7m4.2-2.3 3.7 2 3.4-1.8M13.4 21v-5.2l3.7-2"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'laravel sanctum':
      return <ShieldCheck className={`${className} text-[#FF2D20]`} aria-hidden="true" />;

    case 'node.js':
    case 'node':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.4 20.3 7.2v9.6L12 21.6 3.7 16.8V7.2L12 2.4Z" fill="#5FA04E" />
          <path
            d="M10.2 8.8h1.5v5.6c0 1.3-.78 2.05-2.05 2.05-.62 0-1.14-.18-1.52-.48l.52-1.1c.25.2.55.32.88.32.45 0 .67-.25.67-.79V8.8Zm3.3 5.2c.35.38.9.62 1.54.62.58 0 .95-.24.95-.6 0-.38-.33-.52-1.08-.72-.98-.25-1.75-.62-1.75-1.7 0-1.08.9-1.82 2.2-1.82.88 0 1.58.25 2.08.72l-.68 1.05c-.36-.32-.84-.52-1.38-.52-.5 0-.82.22-.82.55 0 .35.3.48 1.08.68 1 .25 1.75.64 1.75 1.74 0 1.15-.94 1.9-2.35 1.9-.98 0-1.78-.3-2.26-.82l.72-1.08Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'mysql':
      return <Database className={`${className} text-[#00758F]`} aria-hidden="true" />;

    case 'postgresql':
      return <Database className={`${className} text-[#336791]`} aria-hidden="true" />;

    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 18.2 7.3 3.8c.1-.6.9-.7 1.2-.2l3 5.5L5 18.2Z" fill="#FFA000" />
          <path d="m5 18.2 9.2-8.8c.35-.34.94-.18 1.08.3L19 18.2l-7 3.9-7-3.9Z" fill="#FFCA28" />
          <path d="M12 6.2c.25-.5.95-.5 1.2 0l1.9 3.8L5 18.2 12 6.2Z" fill="#F57C00" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M21.4 11.1 12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.3 2.3a1.6 1.6 0 0 1 2 2l2.2 2.2a1.6 1.6 0 1 1-.95.95l-2.05-2.05v5.4a1.6 1.6 0 1 1-1.3-.05V9.6a1.6 1.6 0 0 1-.86-2.1L8.4 5.3l-5.8 5.8a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.8Z"
            fill="#F05032"
          />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} text-slate-800`} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.38 9.38 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );

    case 'postman':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path
            d="m15.8 8.2-6.9 3.2 2.4 1.2 4.5-4.4Zm0 0-4.5 4.4 1.2 2.4 3.3-6.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4 21 19.5H3L12 4Z" fill="#0F172A" />
        </svg>
      );

    case 'render':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.5 3.5a5 5 0 0 0-4.9 4.02A3.8 3.8 0 0 1 6.87 11H4v9.5h8v-4.2a3.3 3.3 0 0 1 3.3-3.3h.2a5 5 0 0 0 0-9.5Z"
            fill="#46E3B7"
          />
        </svg>
      );

    case 'jquery':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.8 16.9a7.3 7.3 0 0 1-10.3-10.3 6.2 6.2 0 0 0 8.8 8.8c.55-.55.98-1.18 1.28-1.86.28.98.3 2.12.22 3.36Zm2.2-5.1a4.8 4.8 0 0 1-6.8-6.8 4.1 4.1 0 0 0 5.8 5.8c.4-.4.7-.86.9-1.36.2.68.2 1.48.1 2.36Z"
            fill="#0769AD"
          />
        </svg>
      );

    case 'bakong khqr':
      return <QrCode className={`${className} text-rose-600`} aria-hidden="true" />;

    case 'oauth 2.0':
      return <KeyRound className={`${className} text-amber-600`} aria-hidden="true" />;

    case 'rest apis':
    case 'rest api':
    default:
      return <Webhook className={`${className} text-cyan-700`} aria-hidden="true" />;
  }
}

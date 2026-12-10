import React from 'react';

export function ViolinFholeDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 my-2 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C87D32]/35 to-[#C87D32]/60" />
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#C87D32]/85 shrink-0"
      >
        <path
          d="M17.8 4.2C16.2 4.2 15.1 5.4 14.6 7.5L12.7 19.6C12.2 22.1 10.9 23.8 9.2 23.8C7.8 23.8 7 22.7 7 21.5C7 20.5 7.7 19.8 8.6 19.8C9.4 19.8 9.9 20.4 9.9 21.1"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M10.2 4.2C11.8 4.2 12.9 5.4 13.4 7.5L15.3 19.6C15.8 22.1 17.1 23.8 18.8 23.8C20.2 23.8 21 22.7 21 21.5C21 20.5 20.3 19.8 19.4 19.8C18.6 19.8 18.1 20.4 18.1 21.1"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <line x1="10.5" y1="14" x2="17.5" y2="14" stroke="#DC2626" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C87D32]/35 to-[#C87D32]/60" />
    </div>
  );
}

export function ViolinScrollAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 20V7.5M12 7.5C12 5 14 3.5 16 3.5C17.6 3.5 18.5 4.6 18.5 5.9C18.5 7.2 17.4 8 16.2 8C15.2 8 14.5 7.3 14.5 6.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M8.5 11H15.5M9.5 15H14.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

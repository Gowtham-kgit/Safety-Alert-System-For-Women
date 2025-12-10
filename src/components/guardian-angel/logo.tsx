import React from 'react';

export default function Logo() {
  return (
    <div className="w-10 h-10 relative">
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-10 h-10 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(239, 68, 68, 0.6) 30%, rgba(239, 68, 68, 0.3) 60%, rgba(239, 68, 68, 0) 75%)',
          }}
        ></div>
      </div>
      <svg
        className="w-full h-full relative"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="avatarClip">
            <path d="M 50 20 A 15 15 0 1 1 50 19.99 M 30 70 C 30 50, 70 50, 70 70 L 70 85 L 30 85 Z" />
          </clipPath>
        </defs>
        <g>
          <circle cx="50" cy="50" r="25" fill="#FFDAB9" />
          <path
            d="M 35 75 Q 50 90 65 75 L 65 90 L 35 90 Z"
            fill="orange"
          />
          <circle cx="50" cy="40" r="18" fill="#333" />
          <path
            d="M 50 58 A 25 25 0 0 0 25 83 L 75 83 A 25 25 0 0 0 50 58"
            fill="orange"
          />
          <path
            d="M 30 40 C 20 60, 35 65, 50 58 C 65 65, 80 60, 70 40"
            fill="#333"
          />
        </g>
      </svg>
    </div>
  );
}

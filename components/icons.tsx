import React from 'react';

const defaultProps = {
  size: 24,
  strokeWidth: 2,
  className: '',
};

type IconProps = {
  size?: number;
  strokeWidth?: number;
  className?: string;
};

export const MapPin = ({ size, strokeWidth, className }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size ?? defaultProps.size}
    height={size ?? defaultProps.size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth ?? defaultProps.strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className ?? defaultProps.className}
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const Music = ({ size, strokeWidth, className }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size ?? defaultProps.size}
    height={size ?? defaultProps.size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth ?? defaultProps.strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className ?? defaultProps.className}
  >
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
);

export const Sparkles = ({ size, strokeWidth, className }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size ?? defaultProps.size}
    height={size ?? defaultProps.size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth ?? defaultProps.strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className ?? defaultProps.className}
  >
    <path d="m3.5 9 1.2 2.5 2.5 1.2-2.5 1.2-1.2 2.5-1.3-2.5-2.5-1.2 2.5-1.2L3.5 9z" />
    <path d="M19.5 2.5 20.7 5l2.5 1.2-2.5 1.2-1.2 2.5-1.2-2.5-2.5-1.2 2.5-1.2L19.5 2.5z" />
    <path d="M14 14.5 12.8 17l-2.5 1.2 2.5 1.2 1.2 2.5 1.2-2.5 2.5-1.2-2.5-1.2L14 14.5z" />
  </svg>
);


export const ExternalLink = ({ size, strokeWidth, className }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size ?? defaultProps.size}
    height={size ?? defaultProps.size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth ?? defaultProps.strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className ?? defaultProps.className}
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

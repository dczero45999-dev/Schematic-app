import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}


export const AndroidLogo: React.FC<LogoProps> = ({ className = 'w-4 h-4', size }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.4111 13.8533 8.0016 12 8.0016s-3.5902.4095-5.1368.9482L4.8409 5.4468a.416.416 0 00-.5676-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396" />
  </svg>
);

export const SamsungLogo: React.FC<LogoProps> = ({ className = 'w-4 h-4', size }) => (
  <svg
    viewBox="0 0 120 40"
    fill="currentColor"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <ellipse cx="60" cy="20" rx="58" ry="18" fill="none" stroke="currentColor" strokeWidth="2.5" />
    <text
      x="60"
      y="26"
      textAnchor="middle"
      fontFamily="sans-serif"
      fontWeight="900"
      fontSize="17"
      letterSpacing="2"
      fill="currentColor"
    >
      SAMSUNG
    </text>
  </svg>
);

export const XiaomiLogo: React.FC<LogoProps> = ({ className = 'w-4 h-4', size }) => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <rect width="100" height="100" rx="24" fill="currentColor" />
    <path
      d="M30 32v36h12V44h8v24h12V32H30zm38 0v24h8V32h-8zm0 30v6h8v-6h-8z"
      fill="#0f172a"
    />
  </svg>
);

export const VivoLogo: React.FC<LogoProps> = ({ className = 'w-4 h-4', size }) => (
  <svg
    viewBox="0 0 100 40"
    fill="currentColor"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <text
      x="50"
      y="28"
      textAnchor="middle"
      fontFamily="system-ui, sans-serif"
      fontWeight="900"
      fontSize="24"
      letterSpacing="3"
      fill="currentColor"
    >
      vivo
    </text>
  </svg>
);

export const OnePlusLogo: React.FC<LogoProps> = ({ className = 'w-4 h-4', size }) => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <rect x="8" y="8" width="84" height="84" rx="16" fill="none" stroke="currentColor" strokeWidth="8" />
    <path d="M42 32h8v36h-8V42h-8v-8h8z" fill="currentColor" />
    <path d="M72 40v8h8v8h-8v8h-8v-8h-8v-8h8v-8h8z" fill="currentColor" />
  </svg>
);

export const RealmeLogo: React.FC<LogoProps> = ({ className = 'w-4 h-4', size }) => (
  <svg
    viewBox="0 0 100 40"
    fill="currentColor"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <text
      x="50"
      y="27"
      textAnchor="middle"
      fontFamily="sans-serif"
      fontWeight="800"
      fontSize="20"
      letterSpacing="1"
      fill="currentColor"
    >
      realme
    </text>
  </svg>
);

export const MotorolaLogo: React.FC<LogoProps> = ({ className = 'w-4 h-4', size }) => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="6" />
    <path
      d="M26 68c4-18 12-32 18-32 5 0 9 10 12 24 3-14 7-24 12-24 6 0 14 14 18 32-5-4-9-6-13-6-4 0-8 6-12 18-3-12-7-18-11-18-5 0-9 2-14 6z"
      fill="currentColor"
    />
  </svg>
);

export const PixelLogo: React.FC<LogoProps> = ({ className = 'w-4 h-4', size }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <path
      d="M90 51.5c0-2.8-.2-5.5-.7-8H50v16h22.6c-1 5.2-3.8 9.6-8.2 12.6v10.5h13.3c7.8-7.2 12.3-17.7 12.3-31.1z"
      fill="#4285F4"
    />
    <path
      d="M50 92c11.3 0 20.8-3.7 27.7-10.1L64.4 71.4c-3.8 2.5-8.6 4-14.4 4-11.1 0-20.5-7.5-23.9-17.6H12.3v10.8C19.2 82.3 33.6 92 50 92z"
      fill="#34A853"
    />
    <path
      d="M26.1 57.8c-.9-2.5-1.4-5.2-1.4-8s.5-5.5 1.4-8V31H12.3C9.4 36.8 7.8 43.2 7.8 50s1.6 13.2 4.5 19l13.8-11.2z"
      fill="#FBBC05"
    />
    <path
      d="M50 24.6c6.2 0 11.7 2.1 16 6.3l12-12C70.8 11.8 61.3 8 50 8 33.6 8 19.2 17.7 12.3 31.4l13.8 10.8c3.4-10.1 12.8-17.6 23.9-17.6z"
      fill="#EA4335"
    />
  </svg>
);

export const NothingLogo: React.FC<LogoProps> = ({ className = 'w-4 h-4', size }) => (
  <svg
    viewBox="0 0 120 40"
    fill="currentColor"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <text
      x="60"
      y="26"
      textAnchor="middle"
      fontFamily="monospace"
      fontWeight="700"
      fontSize="16"
      letterSpacing="4"
      fill="currentColor"
    >
      (NOTHING)
    </text>
  </svg>
);

export const InfinixLogo: React.FC<LogoProps> = ({ className = 'w-4 h-4', size }) => (
  <svg
    viewBox="0 0 100 40"
    fill="currentColor"
    className={className}
    style={size ? { width: size, height: size } : undefined}
  >
    <text
      x="50"
      y="26"
      textAnchor="middle"
      fontFamily="sans-serif"
      fontWeight="900"
      fontSize="17"
      letterSpacing="1.5"
      fill="currentColor"
    >
      Infinix
    </text>
  </svg>
);

export const BrandBadge: React.FC<{ brand: string; className?: string; size?: number }> = ({
  brand,
  className = 'w-4 h-4',
  size,
}) => {
  const b = brand.toLowerCase();

  if (b.includes('samsung')) {
    return <SamsungLogo className={className} size={size} />;
  }
  if (b.includes('xiaomi') || b.includes('redmi') || b.includes('poco')) {
    return <XiaomiLogo className={className} size={size} />;
  }
  if (b.includes('vivo') || b.includes('iqoo')) {
    return <VivoLogo className={className} size={size} />;
  }
  if (b.includes('oneplus')) {
    return <OnePlusLogo className={className} size={size} />;
  }
  if (b.includes('realme')) {
    return <RealmeLogo className={className} size={size} />;
  }
  if (b.includes('moto')) {
    return <MotorolaLogo className={className} size={size} />;
  }
  if (b.includes('pixel') || b.includes('google')) {
    return <PixelLogo className={className} size={size} />;
  }
  if (b.includes('nothing') || b.includes('cmf')) {
    return <NothingLogo className={className} size={size} />;
  }
  if (b.includes('infinix') || b.includes('tecno')) {
    return <InfinixLogo className={className} size={size} />;
  }

  return <AndroidLogo className={className} size={size} />;
};

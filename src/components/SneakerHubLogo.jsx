export default function SneakerHubLogo({ size = 50, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      style={{ display: 'inline-block' }}
    >
      {/* Gear outer ring */}
      <circle cx="100" cy="100" r="95" fill="none" stroke="#1a3a52" strokeWidth="8" />
      
      {/* Gear teeth */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 100 + 95 * Math.cos(rad);
        const y1 = 100 + 95 * Math.sin(rad);
        const x2 = 100 + 110 * Math.cos(rad);
        const y2 = 100 + 110 * Math.sin(rad);
        return (
          <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1a3a52" strokeWidth="6" />
        );
      })}

      {/* Orange circle background */}
      <circle cx="100" cy="100" r="75" fill="#ff6b35" />
      
      {/* Orange outer ring */}
      <circle cx="100" cy="100" r="75" fill="none" stroke="#ff6b35" strokeWidth="3" />

      {/* Inner circle */}
      <circle cx="100" cy="100" r="65" fill="none" stroke="#1a3a52" strokeWidth="2" />

      {/* Sneaker silhouette - simplified */}
      <g transform="translate(100, 85)">
        {/* Shoe sole */}
        <ellipse cx="0" cy="15" rx="28" ry="8" fill="#1a3a52" />
        
        {/* Shoe body */}
        <path
          d="M -20 10 Q -25 5 -20 -5 L 0 -10 L 20 -5 Q 25 5 20 10"
          fill="#1a3a52"
          stroke="white"
          strokeWidth="1.5"
        />
        
        {/* Shoe detail stripe */}
        <rect x="-18" y="-2" width="36" height="6" fill="#ff6b35" opacity="0.7" />
        
        {/* Wing left */}
        <path
          d="M -20 0 Q -35 -15 -30 -25"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M -30 -25 L -32 -20 L -28 -22 L -26 -28 L -25 -24 L -30 -25"
          fill="white"
        />
        
        {/* Wing right */}
        <path
          d="M 20 0 Q 35 -15 30 -25"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M 30 -25 L 32 -20 L 28 -22 L 26 -28 L 25 -24 L 30 -25"
          fill="white"
        />
      </g>

      {/* Text circle path for curved text */}
      <defs>
        <path
          id="circlePath"
          d="M 30, 100 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0"
          fill="none"
        />
      </defs>

      {/* Curved text - SneakerHub */}
      <text fontSize="16" fontWeight="bold" fill="#1a3a52" letterSpacing="2">
        <textPath href="#circlePath" startOffset="50%" textAnchor="middle">
          SNEAKERHUB
        </textPath>
      </text>

      {/* EST. 2026 text at bottom */}
      <text
        x="100"
        y="175"
        fontSize="12"
        fontWeight="bold"
        fill="#1a3a52"
        textAnchor="middle"
        letterSpacing="1"
      >
        EST. 2026
      </text>
    </svg>
  );
}

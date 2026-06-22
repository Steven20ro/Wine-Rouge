interface BottleSVGProps {
  color?: string;
  height?: number;
  glow?: boolean;
  vintage?: number;
}

export function BottleSVG({
  color = '#CA8A04',
  height = 320,
  glow = false,
  vintage,
}: BottleSVGProps) {
  const s = height / 320;
  const W = Math.round(96 * s);
  const H = height;

  // Computed coordinates (all scaled)
  const cx = W / 2;

  // Capsule
  const capX = Math.round(36 * s);
  const capW = Math.round(24 * s);
  const capY = Math.round(4 * s);
  const capH = Math.round(18 * s);

  // Neck
  const neckTopX1 = Math.round(34 * s);
  const neckTopX2 = Math.round(62 * s);
  const neckMidX1 = Math.round(28 * s);
  const neckMidX2 = Math.round(68 * s);
  const neckBotY  = Math.round(86 * s);
  const neckTopY  = Math.round(22 * s);
  const shoulderY = Math.round(120 * s);

  // Body
  const bodyX1 = Math.round(14 * s);
  const bodyX2 = Math.round(82 * s);
  const bodyBotY = Math.round(298 * s);
  const baseR = Math.round(34 * s);

  // Label
  const labelX  = Math.round(18 * s);
  const labelY  = Math.round(148 * s);
  const labelW  = Math.round(60 * s);
  const labelH2 = Math.round(90 * s);

  const glowId = `glow-${color.replace('#', '')}`;

  return (
    <svg
      width={W} height={H}
      viewBox={`0 0 ${W} ${H}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {glow && (
          <filter id={glowId} x="-40%" y="-10%" width="180%" height="120%">
            <feGaussianBlur stdDeviation={Math.round(8 * s)} result="blur" />
            <feColorMatrix
              in="blur" type="matrix"
              values="1 0 0 0 0  0 0.5 0 0 0  0 0 0 0 0  0 0 0 1.2 0"
              result="glow"
            />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
        {/* Bottle glass gradient */}
        <linearGradient id={`bottle-grad-${glowId}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor={color} stopOpacity={0.7} />
          <stop offset="35%"  stopColor={color} stopOpacity={0.96} />
          <stop offset="65%"  stopColor={color} stopOpacity={0.88} />
          <stop offset="100%" stopColor={color} stopOpacity={0.55} />
        </linearGradient>
        {/* Shine gradient */}
        <linearGradient id={`shine-${glowId}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="rgba(255,255,255,0)" />
          <stop offset="30%"  stopColor="rgba(255,255,255,0.12)" />
          <stop offset="50%"  stopColor="rgba(255,255,255,0.03)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>

      <g filter={glow ? `url(#${glowId})` : undefined}>
        {/* ── Capsule ── */}
        <rect
          x={capX} y={capY}
          width={capW} height={capH}
          rx={Math.round(3 * s)}
          fill={color} opacity={0.9}
        />
        {/* Capsule shine */}
        <rect
          x={capX + Math.round(2 * s)} y={capY + Math.round(2 * s)}
          width={Math.round(8 * s)} height={capH - Math.round(4 * s)}
          rx={Math.round(2 * s)}
          fill="rgba(255,255,255,0.18)"
        />

        {/* ── Neck ── */}
        <path
          d={[
            `M${neckTopX1} ${neckTopY}`,
            `L${neckTopX2} ${neckTopY}`,
            `L${neckMidX2} ${neckBotY}`,
            `Q${bodyX2} ${shoulderY} ${bodyX2} ${Math.round(134 * s)}`,
            `L${bodyX1} ${Math.round(134 * s)}`,
            `Q${bodyX1} ${shoulderY} ${neckMidX1} ${neckBotY}`,
            `Z`,
          ].join(' ')}
          fill={`url(#bottle-grad-${glowId})`}
        />

        {/* ── Body ── */}
        <path
          d={[
            `M${bodyX1} ${Math.round(134 * s)}`,
            `L${bodyX2} ${Math.round(134 * s)}`,
            `L${bodyX2} ${bodyBotY}`,
            `Q${bodyX2} ${Math.round(308 * s)} ${cx} ${Math.round(308 * s)}`,
            `Q${bodyX1} ${Math.round(308 * s)} ${bodyX1} ${bodyBotY}`,
            `Z`,
          ].join(' ')}
          fill={`url(#bottle-grad-${glowId})`}
        />

        {/* ── Wine level (liquid inside) ── */}
        <path
          d={[
            `M${bodyX1 + Math.round(2 * s)} ${Math.round(190 * s)}`,
            `L${bodyX2 - Math.round(2 * s)} ${Math.round(190 * s)}`,
            `L${bodyX2 - Math.round(2 * s)} ${bodyBotY - Math.round(2 * s)}`,
            `Q${bodyX2 - Math.round(2 * s)} ${Math.round(306 * s)} ${cx} ${Math.round(306 * s)}`,
            `Q${bodyX1 + Math.round(2 * s)} ${Math.round(306 * s)} ${bodyX1 + Math.round(2 * s)} ${bodyBotY - Math.round(2 * s)}`,
            `Z`,
          ].join(' ')}
          fill={color}
          opacity={0.35}
        />

        {/* ── Glass shine ── */}
        <path
          d={[
            `M${Math.round(20 * s)} ${Math.round(134 * s)}`,
            `L${Math.round(30 * s)} ${Math.round(134 * s)}`,
            `L${Math.round(30 * s)} ${Math.round(290 * s)}`,
            `Q${Math.round(30 * s)} ${Math.round(298 * s)} ${Math.round(22 * s)} ${Math.round(298 * s)}`,
            `L${Math.round(20 * s)} ${Math.round(290 * s)}`,
            `Z`,
          ].join(' ')}
          fill="rgba(255,255,255,0.08)"
        />

        {/* ── Label ── */}
        <rect
          x={labelX} y={labelY}
          width={labelW} height={labelH2}
          rx={Math.round(2 * s)}
          fill="rgba(246,242,236,0.07)"
          stroke="rgba(246,242,236,0.2)"
          strokeWidth={0.75}
        />
        {/* Label top rule */}
        <line
          x1={labelX + Math.round(6 * s)} y1={labelY + Math.round(10 * s)}
          x2={labelX + labelW - Math.round(6 * s)} y2={labelY + Math.round(10 * s)}
          stroke="rgba(202,138,4,0.45)" strokeWidth={0.5}
        />
        <text
          x={cx} y={labelY + Math.round(26 * s)}
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontStyle="italic"
          fontSize={Math.round(10 * s)}
          fill="rgba(250,250,249,0.55)"
        >
          Wine
        </text>
        <text
          x={cx} y={labelY + Math.round(42 * s)}
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontSize={Math.round(13 * s)}
          fill="rgba(250,250,249,0.88)"
          letterSpacing={Math.round(2 * s)}
        >
          ROUGE
        </text>
        {/* Label bottom rule */}
        <line
          x1={labelX + Math.round(6 * s)} y1={labelY + Math.round(52 * s)}
          x2={labelX + labelW - Math.round(6 * s)} y2={labelY + Math.round(52 * s)}
          stroke="rgba(202,138,4,0.45)" strokeWidth={0.5}
        />
        {vintage && (
          <text
            x={cx} y={labelY + Math.round(70 * s)}
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontSize={Math.round(11 * s)}
            fill="rgba(202,138,4,0.8)"
          >
            {vintage}
          </text>
        )}

        {/* ── Ground shadow ── */}
        <ellipse
          cx={cx} cy={H - Math.round(6 * s)}
          rx={baseR} ry={Math.round(5 * s)}
          fill="rgba(0,0,0,0.3)"
        />
      </g>
    </svg>
  );
}

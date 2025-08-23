import React, { useRef } from 'react';
import { BANDS } from '../lib/scoring';
import { cva } from "class-variance-authority";

type DialProps = {
  value?: number;
  onChange?: (v: number) => void;
  radius?: number;
  showMarkerAt?: number;
  labelLeft?: string;
  labelRight?: string;
  showScoreBands?: boolean;
  readOnly?: boolean;
  showMarker?: boolean;
};

export const Dial: React.FC<DialProps> = ({
  value = 50,
  onChange,
  radius = 140,
  showMarkerAt,
  labelLeft = "Doce",
  labelRight = "Salgado",
  showScoreBands = false,
  readOnly = false,
  showMarker = true
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const isDragging = useRef(false);
  const size = radius * 2 + 20;
  const center = size / 2;


  const valueToAngle = (val: number) => {
    return (100 - val) / 100 * 180;
  };

  const angleToValue = (angle: number) => {

    let normalizedAngle = angle;
    if (normalizedAngle < 0) normalizedAngle += 360;
    if (normalizedAngle > 180) normalizedAngle = 180;
    return Math.max(0, Math.min(100, (normalizedAngle / 180) * 100));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!onChange || readOnly) return;
    e.preventDefault();
    isDragging.current = true;
    svgRef.current?.setPointerCapture(e.pointerId);
    updateValue(e);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!onChange || !isDragging.current || readOnly) return;
    e.preventDefault();
    updateValue(e);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!onChange || readOnly) return;
    e.preventDefault();
    isDragging.current = false;
    svgRef.current?.releasePointerCapture(e.pointerId);
  };

  const updateValue = (e: React.PointerEvent) => {
    if (!svgRef.current || !onChange || readOnly) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;


    const dx = x - center;
    const dy = center - y;
    let angle = Math.atan2(dy, dx) * 180 / Math.PI;

    if (angle < 0) angle += 360;
    if (angle > 180) angle = 180;


    const newValue = Math.round(100 - angleToValue(angle));
    onChange(newValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!onChange || readOnly) return;
    const step = 1;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onChange(Math.max(0, value - step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      onChange(Math.min(100, value + step));
    }
  };

  const currentAngle = valueToAngle(value);

  const scoreBands = showScoreBands && showMarkerAt !== null && showMarkerAt !== undefined ? (() => {
    const secretAngle = valueToAngle(showMarkerAt);

    return BANDS.map(band => {
      const distanceInValue = band.max * 100;
      const startValue = Math.max(0, showMarkerAt - distanceInValue);
      const endValue = Math.min(100, showMarkerAt + distanceInValue);
      const startAngle = valueToAngle(startValue);
      const endAngle = valueToAngle(endValue);

      return {
        ...band,
        secretAngle,
        startAngle,
        endAngle,
        startValue,
        endValue
      };
    });
  })() : [];

  const ticks = Array.from({ length: 11 }, (_, i) => {
    const tickValue = i * 10;
    const angle = valueToAngle(tickValue);
    const isMajor = i % 2 === 0;
    const tickLength = isMajor ? 8 : 4;
    const x1 = center + (radius - tickLength) * Math.cos(angle * Math.PI / 180);
    const y1 = center + (radius - tickLength) * Math.sin(angle * Math.PI / 180) * -1;
    const x2 = center + radius * Math.cos(angle * Math.PI / 180);
    const y2 = center + radius * Math.sin(angle * Math.PI / 180) * -1;

    return { x1, y1, x2, y2, isMajor, angle, value: tickValue };
  });

  const bandsVariants = cva("fill-opacity-30", {
    variants: {
      color: {
        green: "fill-green-600",
        yellow: "fill-yellow-600",
        blue: "fill-blue-600",
        orange: "fill-orange-600",
      }
    }
  })

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-sm text-gray-600 mb-2">targetValue: {showMarkerAt}</div>
      <div className="text-sm text-gray-600 mb-2">currentValue: {value}</div>
      <div className="text-sm text-gray-600 mb-2">showScoreBands: {showScoreBands ? "true" : "false"}</div>
      <svg
        ref={svgRef}
        width={size}
        height={size / 2 + 10}
        className={`touch-none select-none focus:outline-none ${readOnly ? 'cursor-default' : 'cursor-pointer'} `}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onKeyDown={handleKeyDown}
        tabIndex={onChange && !readOnly ? 0 : -1}
        role="slider"
        aria-label="Dial de palpite"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-readonly={readOnly}
      >

        <path
          d={`M ${center - radius} ${center} A ${radius} ${radius} 0 0 1 ${center + radius} ${center}`}
          className="fill-blue-50"
        />

        {scoreBands.sort((a, b) => a.points - b.points).map((band, i) => {
          const startRad = band.startAngle * Math.PI / 180;
          const endRad = band.endAngle * Math.PI / 180;
          const x1 = center + radius * Math.cos(startRad);
          const y1 = center + radius * Math.sin(startRad) * -1;
          const x2 = center + radius * Math.cos(endRad);
          const y2 = center + radius * Math.sin(endRad) * -1;
          const largeArcFlag = band.endAngle - band.startAngle > 180 ? 1 : 0;


          return (
            <path
              key={`band-${i}`}
              d={`M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
              className={bandsVariants({ color: band.color })}
            />
          );
        })}

        {ticks.map((tick, i) => (
          <g key={i}>
            <line
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              strokeWidth={tick.isMajor ? "2" : "1"}
              className={tick.isMajor ? "stroke-gray-700" : "stroke-gray-500"}
            />
          </g>
        ))}
        <path
          d={`M ${center - radius} ${center} A ${radius} ${radius} 0 0 1 ${center + radius} ${center} Z`}
          strokeWidth="2"
          className="stroke-gray-400 fill-none"
        />

        {/* Ponteiro do jogador */}
        {showMarker && <>
          <line
            x1={center}
            y1={center}
            x2={center + (radius - 10) * Math.cos(currentAngle * Math.PI / 180)}
            y2={center + (radius - 10) * Math.sin(currentAngle * Math.PI / 180) * -1}
            className="stroke-red-700"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle
            cx={center}
            cy={center}
            r="6"
            className="stroke-red-700 fill-red-700"
          />

        </>}
      </svg>

      <div className="flex justify-between w-full max-w-xs text-sm text-gray-600">
        <span className="font-medium">{labelLeft}</span>
        <span className="font-medium">{labelRight}</span>
      </div>

    </div>
  );
};

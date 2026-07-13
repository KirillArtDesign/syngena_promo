import React, { useEffect, useMemo, useRef, useState } from 'react';
import './GradualBlur.css';

const DEFAULT_CONFIG = {
  position: 'bottom',
  strength: 2,
  height: '6rem',
  divCount: 5,
  exponential: false,
  zIndex: 1000,
  animated: false,
  duration: '0.3s',
  easing: 'ease-out',
  opacity: 1,
  curve: 'linear',
  responsive: false,
  target: 'parent',
  className: '',
  style: {}
};

const PRESETS = {
  top: { position: 'top', height: '6rem' },
  bottom: { position: 'bottom', height: '6rem' },
  left: { position: 'left', height: '6rem' },
  right: { position: 'right', height: '6rem' },
  subtle: { height: '4rem', strength: 1, opacity: 0.8, divCount: 3 },
  intense: { height: '10rem', strength: 4, divCount: 8, exponential: true },
  smooth: { height: '8rem', curve: 'bezier', divCount: 10 },
  sharp: { height: '5rem', curve: 'linear', divCount: 4 },
  header: { position: 'top', height: '8rem', curve: 'ease-out' },
  footer: { position: 'bottom', height: '8rem', curve: 'ease-out' },
  sidebar: { position: 'left', height: '6rem', strength: 2.5 },
  'page-header': { position: 'top', height: '10rem', target: 'page', strength: 3 },
  'page-footer': { position: 'bottom', height: '10rem', target: 'page', strength: 3 }
};

const CURVE_FUNCTIONS = {
  linear: p => p,
  bezier: p => p * p * (3 - 2 * p),
  'ease-in': p => p * p,
  'ease-out': p => 1 - Math.pow(1 - p, 2),
  'ease-in-out': p => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2)
};

const getGradientDirection = position => ({
  top: 'to top', bottom: 'to bottom', left: 'to left', right: 'to right'
})[position] || 'to bottom';

const useResponsiveDimension = (responsive, config, key) => {
  const [value, setValue] = useState(config[key]);
  useEffect(() => {
    if (!responsive) return undefined;
    let timeout;
    const calculate = () => {
      const width = window.innerWidth;
      const suffix = key[0].toUpperCase() + key.slice(1);
      let next = config[key];
      if (width <= 480 && config[`mobile${suffix}`]) next = config[`mobile${suffix}`];
      else if (width <= 768 && config[`tablet${suffix}`]) next = config[`tablet${suffix}`];
      else if (width <= 1024 && config[`desktop${suffix}`]) next = config[`desktop${suffix}`];
      setValue(next);
    };
    const onResize = () => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(calculate, 100);
    };
    calculate();
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('resize', onResize);
    };
  }, [responsive, config, key]);
  return responsive ? value : config[key];
};

function GradualBlur(props) {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const config = useMemo(() => ({
    ...DEFAULT_CONFIG,
    ...(props.preset && PRESETS[props.preset] ? PRESETS[props.preset] : {}),
    ...props
  }), [props]);

  const responsiveHeight = useResponsiveDimension(config.responsive, config, 'height');
  const responsiveWidth = useResponsiveDimension(config.responsive, config, 'width');

  const blurDivs = useMemo(() => {
    const increment = 100 / config.divCount;
    const strength = isHovered && config.hoverIntensity
      ? config.strength * config.hoverIntensity
      : config.strength;
    const curve = CURVE_FUNCTIONS[config.curve] || CURVE_FUNCTIONS.linear;

    return Array.from({ length: config.divCount }, (_, index) => {
      const i = index + 1;
      const progress = curve(i / config.divCount);
      const blur = config.exponential
        ? Math.pow(2, progress * 4) * 0.0625 * strength
        : 0.0625 * (progress * config.divCount + 1) * strength;
      const p1 = Math.round((increment * i - increment) * 10) / 10;
      const p2 = Math.round(increment * i * 10) / 10;
      const p3 = Math.round((increment * i + increment) * 10) / 10;
      const p4 = Math.round((increment * i + increment * 2) * 10) / 10;
      let gradient = `transparent ${p1}%, black ${p2}%`;
      if (p3 <= 100) gradient += `, black ${p3}%`;
      if (p4 <= 100) gradient += `, transparent ${p4}%`;
      const mask = `linear-gradient(${getGradientDirection(config.position)}, ${gradient})`;

      return (
        <div key={i} style={{
          position: 'absolute',
          inset: 0,
          maskImage: mask,
          WebkitMaskImage: mask,
          backdropFilter: `blur(${blur.toFixed(3)}rem)`,
          WebkitBackdropFilter: `blur(${blur.toFixed(3)}rem)`,
          opacity: config.opacity
        }} />
      );
    });
  }, [config, isHovered]);

  const containerStyle = useMemo(() => {
    const vertical = ['top', 'bottom'].includes(config.position);
    const pageTarget = config.target === 'page';
    return {
      position: pageTarget ? 'fixed' : 'absolute',
      pointerEvents: config.hoverIntensity ? 'auto' : 'none',
      zIndex: pageTarget ? config.zIndex + 100 : config.zIndex,
      height: vertical ? responsiveHeight : '100%',
      width: vertical ? (responsiveWidth || '100%') : (responsiveWidth || responsiveHeight),
      [config.position]: 0,
      ...(vertical ? { left: 0, right: 0 } : { top: 0, bottom: 0 }),
      ...config.style
    };
  }, [config, responsiveHeight, responsiveWidth]);

  return (
    <div
      ref={containerRef}
      className={`gradual-blur ${config.target === 'page' ? 'gradual-blur-page' : 'gradual-blur-parent'} ${config.className}`}
      style={containerStyle}
      onMouseEnter={config.hoverIntensity ? () => setIsHovered(true) : undefined}
      onMouseLeave={config.hoverIntensity ? () => setIsHovered(false) : undefined}
      aria-hidden="true"
    >
      <div className="gradual-blur-inner">{blurDivs}</div>
    </div>
  );
}

const GradualBlurMemo = React.memo(GradualBlur);
GradualBlurMemo.displayName = 'GradualBlur';
GradualBlurMemo.PRESETS = PRESETS;
GradualBlurMemo.CURVE_FUNCTIONS = CURVE_FUNCTIONS;
export default GradualBlurMemo;

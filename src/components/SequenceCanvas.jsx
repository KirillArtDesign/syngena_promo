import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 120;
const frameUrl = index => `${import.meta.env.BASE_URL}sequence/frame${String(index + 1).padStart(3, '0')}.png`;

function drawCover(context, canvas, image) {
  if (!image?.complete || !image.naturalWidth) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const x = (width - image.naturalWidth * scale) / 2;
  const y = (height - image.naturalHeight * scale) / 2;
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.clearRect(0, 0, width, height);
  context.drawImage(image, x, y, image.naturalWidth * scale, image.naturalHeight * scale);
}

export default function SequenceCanvas() {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const frameRef = useRef(0);
  const [loaded, setLoaded] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d', { alpha: false });
    let disposed = false;
    const images = Array.from({ length: FRAME_COUNT }, (_, index) => {
      const image = new Image();
      image.decoding = 'async';
      image.src = frameUrl(index);
      image.onload = () => {
        if (disposed) return;
        setLoaded(value => value + 1);
        if (index === 0 || index === frameRef.current) drawCover(context, canvas, image);
      };
      return image;
    });
    imagesRef.current = images;

    const render = index => {
      frameRef.current = index;
      const direct = images[index];
      const fallback = direct?.complete ? direct : images.slice(0, index + 1).reverse().find(img => img.complete);
      if (fallback) drawCover(context, canvas, fallback);
    };

    const state = { frame: 0 };
    // The first screen stays on frame 001. The scrub begins only when screen 2 reaches the viewport.
    const tween = gsap.to(state, {
      frame: FRAME_COUNT - 1,
      ease: 'none',
      snap: 'frame',
      scrollTrigger: {
        trigger: '#about',
        start: 'top bottom',
        endTrigger: '#reviews',
        end: 'bottom bottom',
        scrub: 0.22,
        invalidateOnRefresh: true
      },
      onUpdate: () => render(Math.round(state.frame))
    });

    const onResize = () => render(frameRef.current);
    window.addEventListener('resize', onResize);
    return () => {
      disposed = true;
      window.removeEventListener('resize', onResize);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div className="sequence-layer" aria-hidden="true">
      <canvas ref={canvasRef} className="sequence-canvas" />
      <div className="sequence-shade" />
      {loaded < FRAME_COUNT && <div className="sequence-progress" style={{ '--loaded': loaded / FRAME_COUNT }} />}
    </div>
  );
}

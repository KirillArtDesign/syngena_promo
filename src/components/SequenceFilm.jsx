import { useEffect, useRef, useState } from 'react';

export default function SequenceFilm() {
  const canvasRef = useRef(null);
  const timerRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const image = new Image();
    image.src = `${import.meta.env.BASE_URL}sequence/frame${String(frame + 1).padStart(3, '0')}.png`;
    image.onload = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const scale = Math.max(w / image.width, h / image.height);
      context.drawImage(image, (w - image.width * scale) / 2, (h - image.height * scale) / 2, image.width * scale, image.height * scale);
    };
  }, [frame]);

  useEffect(() => {
    if (!playing) return;
    timerRef.current = window.setInterval(() => {
      setFrame(value => {
        if (value >= 119) {
          setPlaying(false);
          return 0;
        }
        return value + 1;
      });
    }, 42);
    return () => window.clearInterval(timerRef.current);
  }, [playing]);

  return (
    <div className="film">
      <canvas ref={canvasRef} className="film__canvas" aria-label="Видео о мероприятии прошлого года" />
      <button className={`film__play ${playing ? 'is-playing' : ''}`} onClick={() => setPlaying(value => !value)} aria-label={playing ? 'Поставить на паузу' : 'Смотреть видео'}>
        <span>{playing ? 'Ⅱ' : '▶'}</span>
      </button>
      <div className="film__caption"><span>01:24</span><span>Главные по сое · 2025</span></div>
    </div>
  );
}

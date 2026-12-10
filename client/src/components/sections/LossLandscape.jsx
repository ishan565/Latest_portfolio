import { useEffect, useState } from 'react';

// The plotted surface and the optimizer use the same objective.
function loss(x, y) {
  return 0.6 * x * x + 0.18 * y * y + 0.22 * x * y;
}

function project(x, y) {
  return [280 + 65 * x - 59 * y, 221 + 16 * x + 23 * y - 36 * loss(x, y)];
}

const mesh = [];
for (let row = 0; row <= 44; row++) {
  const fixed = row / 11 - 2;
  for (const vertical of [false, true]) {
    const points = Array.from({ length: 65 }, (_, index) => {
      const t = index / 16 - 2;
      return (vertical ? project(fixed, t) : project(t, fixed)).join(',');
    });
    mesh.push(<polyline key={mesh.length} points={points.join(' ')} opacity={vertical ? 0.35 : 0.83}/>);
  }
}

const path = [[-1.8, -1.65]];
for (let step = 0; step < 30; step++) {
  const [x, y] = path[step];
  path.push([x - 0.22 * (1.2 * x + 0.22 * y), y - 0.22 * (0.36 * y + 0.22 * x)]);
}

export default function LossLandscape() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [cx, cy] = project(...path[step]);
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (step === path.length - 2) setRunning(false);
      setStep(step + 1);
    }, 105);
    return () => window.clearTimeout(timer);
  }, [step, running]);

  function run() {
    if (running) {
      setRunning(false);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(path.length - 1);
      return;
    }
    if (step === path.length - 1) setStep(0);
    setRunning(true);
  }

  return (
    <figure className="landscape glass">
      <figcaption><span className="plot-symbol" aria-hidden="true">ƒ</span> Loss landscape</figcaption>
      <svg className="loss-plot" viewBox="0 0 560 285" role="img" aria-label="A wireframe quadratic loss surface with the current gradient descent position highlighted.">
        <defs>
          <linearGradient id="mesh-ink" gradientUnits="userSpaceOnUse" x1="40" x2="510" y1="90" y2="235">
            <stop stopColor="#37332c"/><stop offset=".47" stopColor="#70685a"/><stop offset="1" stopColor="#25221c"/>
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#mesh-ink)" strokeWidth="1.05">{mesh}</g>
        <polyline fill="none" stroke="var(--ink)" strokeWidth="3" points={path.slice(0, step + 1).map(p => project(...p).join(',')).join(' ')}/>
        <circle cx={cx} cy={cy} r="10" fill="var(--ink)" fillOpacity=".19"/>
        <circle cx={cx} cy={cy} r="4" fill="var(--ink)" stroke="var(--sheet)" strokeWidth="1.5"/>
      </svg>
      <div className="plot-readout">
        <label htmlFor="iteration">Iteration <b>{String(step).padStart(2, '0')}</b></label>
        <span>Loss <b>{loss(...path[step]).toFixed(4)}</b></span>
      </div>
      <div className="plot-controls">
        <input id="iteration" aria-label="Gradient descent iteration" type="range" min="0" max={path.length - 1} value={step}
          onChange={e => { setRunning(false); setStep(Number(e.target.value)); }}/>
        <button onClick={run}>{running ? 'Pause' : step === 30 ? 'Replay descent' : 'Run descent'}</button>
      </div>
    </figure>
  );
}

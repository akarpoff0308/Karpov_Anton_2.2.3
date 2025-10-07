import { useState, useEffect, useRef } from 'react';
import './App.css';
import { Circle } from './Circle/Circle';

function App() {
  const [activeColor, setActiveColor] = useState<'red' | 'orange' | 'green'>(
    'red'
  );

  const redRef = useRef<HTMLDivElement>(null);
  const orangeRef = useRef<HTMLDivElement>(null);
  const greenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    redRef.current?.focus();
  }, []);

  return (
    <div className="semaphore-container">
      <div className="semaphore-item">
        <Circle
          ref={redRef}
          color="red"
          active={activeColor === 'red'}
          onActivate={() => setActiveColor('red')}
        />
      </div>
      <div className="semaphore-item">
        <Circle
          ref={orangeRef}
          color="orange"
          active={activeColor === 'orange'}
          onActivate={() => setActiveColor('orange')}
        />
      </div>
      <div className="semaphore-item">
        <Circle
          ref={greenRef}
          color="green"
          active={activeColor === 'green'}
          onActivate={() => setActiveColor('green')}
        />
      </div>
    </div>
  );
}

export default App;

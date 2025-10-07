import React, { forwardRef } from 'react';
import clsx from 'clsx';
import './Circle.css';

interface CircleProps {
  color: 'red' | 'orange' | 'green';
  active: boolean;
  onActivate: () => void;
}

export const Circle = forwardRef<HTMLDivElement, CircleProps>(
  ({ color, active, onActivate }, ref) => {
    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        onActivate();
      }
    };

    return (
      <div
        ref={ref}
        tabIndex={0}
        role="button"
        aria-pressed={active}
        className={clsx('circle', `circle-${color}`, {
          [`circle-${color}--active`]: active,
        })}
        onClick={onActivate}
        onKeyDown={handleKeyDown}
      />
    );
  }
);

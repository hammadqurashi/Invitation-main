import React from 'react';

export const WaterDropDivider: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        margin: '22px auto',
        width: '84%',
        height: 32,
        position: 'relative',
      }}
    >
      <div
        style={{
          flex: 1,
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.55))',
        }}
      />

      {/* Falling Dewdrop + Concentric Ripple Rings */}
      <div
        style={{
          position: 'relative',
          width: 44,
          height: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          width="14"
          height="18"
          viewBox="0 0 14 18"
          fill="none"
          className="dew-drop-anim"
          style={{ position: 'absolute', top: 0 }}
        >
          <path
            d="M7 1 C7 1, 13 8.2, 13 12 C13 15.2, 10.3 17, 7 17 C3.7 17, 1 15.2, 1 12 C1 8.2, 7 1, 7 1 Z"
            fill="#FFFDF6"
            stroke="#C99E32"
            strokeWidth="1.1"
          />
          <ellipse cx="5" cy="11.2" rx="1.2" ry="2.2" fill="#E9C767" opacity="0.7" />
        </svg>

        <span
          className="water-ripple-1"
          style={{
            position: 'absolute',
            bottom: 2,
            width: 22,
            height: 8,
            borderRadius: '50%',
            border: '1.2px solid rgba(201, 158, 50, 0.75)',
          }}
        />
        <span
          className="water-ripple-2"
          style={{
            position: 'absolute',
            bottom: 2,
            width: 22,
            height: 8,
            borderRadius: '50%',
            border: '1px solid rgba(212, 175, 55, 0.5)',
          }}
        />
      </div>

      <div
        style={{
          flex: 1,
          height: 1,
          background: 'linear-gradient(270deg, transparent, rgba(212,175,55,0.55))',
        }}
      />
    </div>
  );
};

interface WaterDropStepProps {
  step: number;
  currentStep: number;
  showRipple?: boolean;
  children: React.ReactNode;
}

export const WaterDropStep: React.FC<WaterDropStepProps> = ({
  step,
  currentStep,
  showRipple = true,
  children,
}) => {
  const isDropped = currentStep >= step;

  return (
    <div className={`drop-reveal-item ${isDropped ? 'is-dropped' : ''}`}>
      {isDropped && showRipple && <span aria-hidden="true" className="drop-ripple-ring" />}
      {children}
    </div>
  );
};

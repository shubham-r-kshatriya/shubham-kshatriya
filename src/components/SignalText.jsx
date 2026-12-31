import React from 'react';

export default function SignalText({ children }) {
  return (
    <span className="signal-text">
      <span className="signal-top">{children}</span>
      <span className="signal-bottom" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}

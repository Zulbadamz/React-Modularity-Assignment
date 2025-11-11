import React from 'react';
import { Button } from './SharedComponents';

export function ContentA() {
  return (
    <div style={{ padding: '1rem' }}>
      <h2>Content A</h2>
      <p>This is the "Monte Kristo" section of the app.</p>
      <Button label="Click A" onClick={() => alert('Button A clicked!')} />
    </div>
  );
}

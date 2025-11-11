import React from 'react';
import { Button } from './SharedComponents';

export function ContentB() {
  return (
    <div style={{ padding: '1rem' }}>
      <h2>Content B</h2>
      <p>This is the "Harry Potter" section of the app.</p>
      <Button label="Click B" onClick={() => alert('Button B clicked!')} />
    </div>
  );
}

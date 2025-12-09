// Global type definitions for the project
// This helps TypeScript understand JSX syntax in our React components

import React from 'react';

declare global {
  namespace JSX {
    type Element = React.ReactElement;
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

export {};
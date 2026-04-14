import React, { useEffect } from 'react';
import { useWindowManager } from '../store/useWindowManager';
import WindowFrame from './WindowFrame';
import Taskbar from './Taskbar';

const Desktop = () => {
  const { windows } = useWindowManager();

  // Basic "click on background loses focus" placeholder could go here
  // But Windows engine already focuses dynamically.

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Desktop area */}
      <div className="absolute inset-0 z-0" />
      
      {/* Render open windows */}
      {windows.map((win) => (
        <WindowFrame key={win.id} window={win} />
      ))}

      <Taskbar />
    </div>
  );
};

export default Desktop;

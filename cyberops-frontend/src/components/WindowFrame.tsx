import React, { Suspense, useRef } from 'react';
import Draggable from 'react-draggable';
import { ResizableBox } from 'react-resizable';
import { useWindowManager } from '../store/useWindowManager';
import type { WindowData } from '../store/useWindowManager';
import { X, Minus, Square, Copy } from 'lucide-react';
import 'react-resizable/css/styles.css';

// Lazy loading content based on component name
const contentComponents: Record<string, React.LazyExoticComponent<any>> = {
  SystemLog: React.lazy(() => import('../apps/SystemLog')),
  AssetModule: React.lazy(() => import('../apps/AssetModule')),
};

const WindowFrame: React.FC<{ window: WindowData }> = ({ window }) => {
  const nodeRef = useRef<HTMLDivElement>(null);
  
  const {
    focusWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    restoreWindow,
    updateWindowPosition,
    updateWindowSize,
    activeWindowId,
  } = useWindowManager();

  const isActive = activeWindowId === window.id;

  if (window.isMinimized) {
    return null;
  }

  const ContentComponent = contentComponents[window.component];

  const renderContent = () => {
    if (!ContentComponent) {
      return <div className="p-4 text-white">App "{window.component}" not found.</div>;
    }
    return (
      <Suspense fallback={<div className="p-4 text-white">Loading...</div>}>
        <ContentComponent windowId={window.id} />
      </Suspense>
    );
  };

  const winContent = (
    <div
      ref={nodeRef}
      className={`absolute overflow-hidden rounded-xl bg-slate-900/90 backdrop-blur-md border ${
        isActive ? 'border-primary/50 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'border-slate-700 shadow-xl'
      } flex flex-col transition-shadow duration-200`}
      style={{
        zIndex: window.zIndex,
        width: window.isMaximized ? '100vw' : '100%',
        height: window.isMaximized ? 'calc(100vh - 48px)' : '100%', // -48px for taskbar
        top: window.isMaximized ? 0 : undefined,
        left: window.isMaximized ? 0 : undefined,
      }}
      onMouseDown={() => focusWindow(window.id)}
    >
      {/* Title Bar - Drag Handle */}
      <div className="handle flex justify-between items-center h-10 px-3 bg-slate-800/50 backdrop-blur-sm border-b border-white/5 cursor-grab active:cursor-grabbing">
        <div className="text-sm font-semibold text-slate-200 tracking-wide">{window.title}</div>
        
        {/* Traffic Light Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={(e) => { e.stopPropagation(); minimizeWindow(window.id); }}
            className="w-3.5 h-3.5 rounded-full bg-yellow-500 hover:bg-yellow-400 flex items-center justify-center group"
          >
            <Minus size={10} className="opacity-0 group-hover:opacity-100 text-yellow-900" />
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              window.isMaximized ? restoreWindow(window.id) : maximizeWindow(window.id);
            }}
            className="w-3.5 h-3.5 rounded-full bg-green-500 hover:bg-green-400 flex items-center justify-center group"
          >
            {window.isMaximized ? 
              <Copy size={8} className="opacity-0 group-hover:opacity-100 text-green-900" /> : 
              <Square size={8} className="opacity-0 group-hover:opacity-100 text-green-900" />
            }
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); closeWindow(window.id); }}
            className="w-3.5 h-3.5 rounded-full bg-red-500 hover:bg-red-400 flex items-center justify-center group"
          >
            <X size={10} className="opacity-0 group-hover:opacity-100 text-red-900" />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto bg-slate-900">
        {renderContent()}
      </div>
    </div>
  );

  if (window.isMaximized) {
    return winContent;
  }

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".handle"
      position={{ x: window.x, y: window.y }}
      onStop={(e, data) => updateWindowPosition(window.id, data.x, data.y)}
      bounds="parent"
    >
      <ResizableBox
        width={window.width}
        height={window.height}
        onResizeStop={(e, data) => updateWindowSize(window.id, data.size.width, data.size.height)}
        minConstraints={[300, 200]}
        className="absolute"
        style={{ position: 'absolute' }}
      >
        {winContent}
      </ResizableBox>
    </Draggable>
  );
};

export default WindowFrame;

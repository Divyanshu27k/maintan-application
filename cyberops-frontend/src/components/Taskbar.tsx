import React, { useState } from 'react';
import { useWindowManager } from '../store/useWindowManager';
import { Monitor, Server, FileText, Settings, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Taskbar = () => {
  const { windows, openWindow, focusWindow } = useWindowManager();
  const [startMenuOpen, setStartMenuOpen] = useState(false);

  const apps = [
    { id: 'app-system-log', title: 'System Logs', component: 'SystemLog', icon: Activity, color: 'text-green-400' },
    { id: 'app-assets', title: 'Asset Manager', component: 'AssetModule', icon: Server, color: 'text-blue-400' },
  ];

  return (
    <>
      {/* Start Menu */}
      <AnimatePresence>
        {startMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-14 left-4 w-64 bg-slate-800/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[9999]"
          >
            <div className="p-4 border-b border-white/5">
              <h3 className="text-white font-bold text-lg">Start</h3>
            </div>
            <div className="p-2 grid grid-cols-1 gap-1">
              {apps.map((app) => (
                <button
                  key={app.id}
                  onClick={() => {
                    openWindow(app.id, app.title, app.component);
                    setStartMenuOpen(false);
                  }}
                  className="flex items-center space-x-3 p-3 rounded-xl hover:bg-white/10 transition-colors w-full text-left"
                >
                  <app.icon className={app.color} size={20} />
                  <span className="text-slate-200 font-medium">{app.title}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Taskbar */}
      <div className="absolute bottom-0 w-full h-12 bg-slate-900/60 backdrop-blur-md border-t border-white/5 flex items-center px-4 z-[9999]">
        <button
          onClick={() => setStartMenuOpen(!startMenuOpen)}
          className={`p-2 rounded-lg transition-colors focus:outline-none ${startMenuOpen ? 'bg-white/20 shadow-inner' : 'hover:bg-white/10'}`}
        >
          <Settings className="text-blue-500" size={24} />
        </button>

        <div className="mx-4 h-6 w-px bg-white/10" />

        <div className="flex space-x-2 flex-1">
          {windows.map((win) => {
            const AppIcon = apps.find(a => a.component === win.component)?.icon || FileText;
            return (
              <button
                key={win.id}
                onClick={() => focusWindow(win.id)}
                className={`flex items-center px-3 py-1.5 rounded-lg transition-colors max-w-[150px] truncate border ${
                  win.isMinimized 
                    ? 'border-transparent text-slate-400 hover:bg-white/5' 
                    : 'border-white/10 bg-white/10 text-white shadow-sm'
                }`}
              >
                <AppIcon size={16} className="mr-2 opacity-80" />
                <span className="text-sm truncate">{win.title}</span>
              </button>
            )
          })}
        </div>

        {/* Right side (Clock etc) */}
        <div className="text-slate-300 text-sm pl-4 border-l border-white/10">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </>
  );
};

export default Taskbar;

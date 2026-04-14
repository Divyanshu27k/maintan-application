import React, { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';

interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  message: string;
  tenantId: string;
}

const SystemLog = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  // Simulate WebSocket STOMP subscription
  useEffect(() => {
    let idCounter = 0;
    
    // Initial logs
    const initialLogs: LogEntry[] = [
      { id: 'log-0', timestamp: new Date().toISOString(), level: 'info', message: 'Connected to WebSocket STOMP endpoint.', tenantId: 'tenant-1' }
    ];
    setLogs(initialLogs);

    // Simulate incoming messages
    const interval = setInterval(() => {
      idCounter++;
      const newLog: LogEntry = {
        id: `mock-log-${idCounter}`,
        timestamp: new Date().toISOString(),
        level: Math.random() > 0.8 ? 'warn' : 'info',
        message: `Admin interacted with the task board: updated status of PRJ-${Math.floor(Math.random() * 1000)}`,
        tenantId: 'tenant-1'
      };
      
      setLogs(prev => [newLog, ...prev.slice(0, 99)]); // Keep last 100
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-300 font-mono text-sm p-4 overflow-hidden">
      <div className="flex items-center pb-3 mb-3 border-b border-slate-800 text-slate-400">
        <Terminal size={18} className="mr-2" />
        <span>Real-time System Logs (STOMP connection active)</span>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-1 pr-2 custom-scrollbar">
        {logs.map(log => (
          <div key={log.id} className="flex space-x-3 py-1 hover:bg-slate-900 rounded px-2 transition-colors">
            <span className="text-slate-500 whitespace-nowrap">
              [{new Date(log.timestamp).toLocaleTimeString()}]
            </span>
            <span className={`w-12 font-semibold ${
              log.level === 'warn' ? 'text-yellow-500' : 'text-blue-400'
            }`}>
              {log.level.toUpperCase()}
            </span>
            <span className="text-pink-500">[{log.tenantId}]</span>
            <span className="text-slate-300">{log.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemLog;

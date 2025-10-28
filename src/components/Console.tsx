import { useState } from 'react';
import { useApp } from '../store';
import type { ConsoleEvent } from '../store';

export const Console = () => {
  const { consoleEvents, addToAgentContext } = useApp();

  const getLevelColor = (level: string) => {
    const colors: Record<string, string> = {
      log: 'text-blue-600 bg-blue-50',
      warn: 'text-yellow-600 bg-yellow-50',
      error: 'text-red-600 bg-red-50',
    };
    return colors[level] || 'text-gray-600 bg-gray-50';
  };

  const getLevelIcon = (level: string) => {
    const icons: Record<string, string> = {
      log: 'ℹ️',
      warn: '⚠️',
      error: '❌',
    };
    return icons[level] || '•';
  };

  return (
    <div className="h-full flex flex-col bg-gray-950">
      {/* Compact header */}
      <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-b border-purple-700/30 px-3 py-2 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">📝</span>
            <h3 className="text-sm font-semibold text-white">Console</h3>
          </div>
          <span className="text-xs text-gray-400">{consoleEvents.length} events</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        {consoleEvents.length === 0 ? (
          <div className="p-4 text-center">
            <p className="text-sm text-gray-500">No console events yet</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-800">
            {consoleEvents.map(event => (
              <div
                key={event.id}
                className="px-3 py-2 hover:bg-gradient-to-r hover:from-purple-900/10 hover:to-transparent transition-all border-l-2 border-transparent hover:border-purple-500 group"
              >
                <div className="flex items-start gap-2">
                  <span className="text-xs text-gray-500 w-12 shrink-0 font-mono">
                    {event.timestamp.toLocaleTimeString().slice(0, 8)}
                  </span>
                  <span className={`text-xs font-medium px-1.5 py-0.5 rounded shrink-0 ${getLevelColor(event.level)}`}>
                    {event.level === 'error' ? '❌' : event.level === 'warn' ? '⚠️' : 'ℹ️'}
                  </span>
                  <span className="text-xs text-white font-mono flex-1 truncate">
                    {event.message}
                  </span>
                  <button
                    onClick={() => addToAgentContext({
                      type: 'console',
                      timestamp: event.timestamp,
                      data: event
                    })}
                    className="text-xs text-purple-400 opacity-0 group-hover:opacity-100 hover:text-purple-300 transition-all px-1.5 py-0.5 rounded bg-purple-900/30 hover:bg-purple-900/50 shrink-0"
                  >
                    🤖
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

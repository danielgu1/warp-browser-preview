import { useState } from 'react';
import { useApp } from '../store';
import type { NetworkEvent } from '../store';

export const Network = () => {
  const { networkEvents, addToAgentContext } = useApp();
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);

  const getStatusColor = (status: number) => {
    if (status >= 500) return 'text-red-600 bg-red-50';
    if (status >= 400) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  const getMethodColor = (method: string) => {
    const colors: Record<string, string> = {
      GET: 'text-blue-600 bg-blue-50',
      POST: 'text-green-600 bg-green-50',
      PUT: 'text-yellow-600 bg-yellow-50',
      DELETE: 'text-red-600 bg-red-50',
    };
    return colors[method] || 'text-gray-600 bg-gray-50';
  };

  return (
    <div className="h-full flex flex-col bg-gray-950">
      {/* Compact header */}
      <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-b border-purple-700/30 px-3 py-2 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">🌐</span>
            <h3 className="text-sm font-semibold text-white">Network</h3>
          </div>
          <span className="text-xs text-gray-400">{networkEvents.length} requests</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        {networkEvents.length === 0 ? (
          <div className="p-4 text-center">
            <p className="text-sm text-gray-500">No network requests yet</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-800">
            {networkEvents.map(event => {
              const isExpanded = expandedEventId === event.id;
              
              return (
                <div key={event.id} className="group">
                  {/* Request row */}
                  <div
                    className="px-3 py-2 hover:bg-gradient-to-r hover:from-purple-900/10 hover:to-transparent transition-all border-l-2 border-transparent hover:border-purple-500 cursor-pointer"
                    onClick={() => setExpandedEventId(isExpanded ? null : event.id)}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 shrink-0">
                        {isExpanded ? '▼' : '▶'}
                      </span>
                      <span className="text-xs text-gray-500 w-12 shrink-0 font-mono">
                        {event.timestamp.toLocaleTimeString().slice(0, 8)}
                      </span>
                      <span className={`text-xs font-medium px-1.5 py-0.5 rounded shrink-0 ${getMethodColor(event.method)}`}>
                        {event.method}
                      </span>
                      <span className="text-xs text-white font-mono flex-1 truncate">
                        {event.url}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToAgentContext({
                            type: 'network',
                            timestamp: event.timestamp,
                            data: event
                          });
                        }}
                        className="text-xs text-purple-400 opacity-0 group-hover:opacity-100 hover:text-purple-300 transition-all px-1.5 py-0.5 rounded bg-purple-900/30 hover:bg-purple-900/50 shrink-0"
                      >
                        🤖
                      </button>
                      <span className={`text-xs font-medium px-1.5 py-0.5 rounded shrink-0 ${getStatusColor(event.status)}`}>
                        {event.status}
                      </span>
                      <span className={`text-xs w-12 text-right font-mono shrink-0 ${
                        event.duration > 1000 ? 'text-red-400 font-semibold' : 'text-gray-400'
                      }`}>{event.duration}ms</span>
                    </div>
                  </div>

                  {/* Expanded details (Chrome DevTools style) */}
                  {isExpanded && (
                    <div className="bg-gray-900 border-t border-gray-800">
                      {/* Tab headers */}
                      <div className="flex border-b border-gray-800">
                        <div className="px-4 py-2 text-xs font-medium text-purple-400 border-b-2 border-purple-400">
                          Headers
                        </div>
                        <div className="px-4 py-2 text-xs font-medium text-gray-500">
                          Response
                        </div>
                        <div className="px-4 py-2 text-xs font-medium text-gray-500">
                          Timing
                        </div>
                      </div>

                      <div className="p-4 space-y-4 text-xs">
                        {/* General info */}
                        <div>
                          <div className="font-semibold text-gray-400 mb-2">General</div>
                          <div className="space-y-1 font-mono">
                            <div className="flex">
                              <span className="text-gray-500 w-32">Request URL:</span>
                              <span className="text-white">{event.url}</span>
                            </div>
                            <div className="flex">
                              <span className="text-gray-500 w-32">Request Method:</span>
                              <span className="text-white">{event.method}</span>
                            </div>
                            <div className="flex">
                              <span className="text-gray-500 w-32">Status Code:</span>
                              <span className={event.status >= 400 ? 'text-red-400' : 'text-green-400'}>
                                {event.status} {event.status === 200 ? 'OK' : event.status >= 500 ? 'Internal Server Error' : event.status >= 400 ? 'Bad Request' : ''}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Response Headers */}
                        {event.headers && (
                          <div>
                            <div className="font-semibold text-gray-400 mb-2">Response Headers</div>
                            <div className="space-y-1 font-mono">
                              {Object.entries(event.headers).map(([key, value]) => (
                                <div key={key} className="flex">
                                  <span className="text-gray-500 w-32">{key}:</span>
                                  <span className="text-white">{value}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Response body */}
                        {event.body && (
                          <div>
                            <div className="font-semibold text-gray-400 mb-2">Response</div>
                            <div className="bg-gray-950 p-3 rounded border border-gray-800 font-mono text-gray-300 max-h-40 overflow-y-auto">
                              <pre className="whitespace-pre-wrap">{event.body}</pre>
                            </div>
                          </div>
                        )}

                        {/* Timing breakdown */}
                        <div>
                          <div className="font-semibold text-gray-400 mb-2">Timing</div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className="flex-1">
                                <div className="h-6 bg-gray-800 rounded overflow-hidden flex">
                                  <div 
                                    className="bg-blue-500/30 border-r border-blue-500 flex items-center justify-center text-xs"
                                    style={{ width: '20%' }}
                                  >
                                    <span className="text-blue-400">DNS</span>
                                  </div>
                                  <div 
                                    className="bg-green-500/30 border-r border-green-500 flex items-center justify-center text-xs"
                                    style={{ width: '15%' }}
                                  >
                                    <span className="text-green-400">Connect</span>
                                  </div>
                                  <div 
                                    className="bg-yellow-500/30 border-r border-yellow-500 flex items-center justify-center text-xs"
                                    style={{ width: '10%' }}
                                  >
                                    <span className="text-yellow-400">Send</span>
                                  </div>
                                  <div 
                                    className="bg-purple-500/30 flex items-center justify-center text-xs"
                                    style={{ width: '55%' }}
                                  >
                                    <span className="text-purple-400">Wait</span>
                                  </div>
                                </div>
                              </div>
                              <span className="text-gray-400 font-mono text-xs w-16 text-right">{event.duration}ms</span>
                            </div>
                            <div className="space-y-1 font-mono text-xs">
                              <div className="flex justify-between">
                                <span className="text-gray-500">Queued at:</span>
                                <span className="text-white">0 ms</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-blue-400">DNS Lookup:</span>
                                <span className="text-white">{Math.floor(event.duration * 0.2)} ms</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-green-400">Initial connection:</span>
                                <span className="text-white">{Math.floor(event.duration * 0.15)} ms</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-yellow-400">Request sent:</span>
                                <span className="text-white">{Math.floor(event.duration * 0.1)} ms</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-purple-400">Waiting (TTFB):</span>
                                <span className="text-white">{Math.floor(event.duration * 0.55)} ms</span>
                              </div>
                              <div className="flex justify-between font-semibold">
                                <span className="text-gray-300">Total:</span>
                                <span className={event.duration > 1000 ? 'text-red-400' : 'text-white'}>{event.duration} ms</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useEffect, useState, useRef } from "react";
import {
  X,
  CheckCircle,
  AlertCircle,
  Terminal,
  Loader2,
  AlertTriangle,
} from "lucide-react";

const SimulationPanel = ({ isOpen, onClose, logs, loading } : any) => {
  const [visibleLogs, setVisibleLogs] = useState([]);
  const [isExecutionFinished, setIsExecutionFinished] = useState(false);
  const [hasError, setHasError] = useState(false);

  const logsEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && loading) {
      setVisibleLogs([]);
      setIsExecutionFinished(false);
      setHasError(false); // Reset error
    }
  }, [isOpen, loading]);

  useEffect(() => {
    if (!loading && isOpen && logs.length > 0) {
      let currentIndex = 0;

      const interval = setInterval(() => {
        if (currentIndex >= logs.length) {
          setIsExecutionFinished(true);
          clearInterval(interval);
          return;
        }

        const currentLog = logs[currentIndex];

        if (currentLog.type === "error") {
          setHasError(true);
        }

        setVisibleLogs((prev) => [...prev, currentLog]);
        currentIndex++;
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [loading, isOpen, logs]);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [visibleLogs]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
      <div className="bg-white w-[500px] h-[600px] rounded-lg shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        <div
          className={`text-white p-4 flex justify-between items-center border-b border-gray-800 ${
            hasError ? "bg-red-900" : "bg-gray-900"
          } transition-colors duration-500`}
        >
          <div className="flex items-center gap-2">
            <Terminal
              size={18}
              className={hasError ? "text-red-300" : "text-green-400"}
            />
            <h3 className="font-mono font-bold tracking-wide">
              {hasError ? "System Failure" : "System Terminal"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 bg-black p-4 overflow-y-auto font-mono text-sm shadow-inner">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-full text-green-500 gap-3">
              <div className="animate-spin h-8 w-8 border-4 border-green-500 border-t-transparent rounded-full"></div>
              <span className="animate-pulse">
                Initializing Workflow Engine...
              </span>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="text-gray-500 text-xs mb-2">
                root@workflow-engine:~$ ./run-simulation.sh
              </div>

              {visibleLogs.map((log, index) => (
                <div
                  key={index}
                  className="flex gap-3 animate-in slide-in-from-left-2 fade-in duration-300"
                >
                  <div className="mt-0.5 shrink-0">
                    {log.type === "error" ? (
                      <AlertTriangle size={14} className="text-red-500" />
                    ) : log.type === "warning" ? (
                      <AlertCircle size={14} className="text-yellow-500" />
                    ) : (
                      <CheckCircle size={14} className="text-green-500" />
                    )}
                  </div>

                  <div className="flex flex-col">
                    <span
                      className={
                        log.type === "error"
                          ? "text-red-500 font-bold"
                          : log.type === "warning"
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }
                    >
                      {log.message}
                    </span>
                    <span className="text-[10px] text-gray-600 font-mono">
                      [{log.timestamp}] | Step {log.step}
                    </span>
                  </div>
                </div>
              ))}

              {!isExecutionFinished && !hasError && visibleLogs.length > 0 && (
                <div className="flex items-center gap-2 text-blue-400 animate-pulse mt-2 opacity-80">
                  <Loader2 size={12} className="animate-spin" />
                  <span className="text-xs">Processing next step...</span>
                </div>
              )}

              {isExecutionFinished && (
                <div
                  className={`mt-4 font-bold border-t border-gray-800 pt-2 ${
                    hasError ? "text-red-500" : "text-green-500"
                  }`}
                >
                  root@workflow-engine:~${" "}
                  <span className="animate-pulse">
                    {hasError ? "exit 1" : "_"}
                  </span>
                </div>
              )}

              <div ref={logsEndRef} />
            </div>
          )}
        </div>

        <div className="bg-gray-800 p-3 flex justify-between items-center border-t border-gray-700">
          <div className="text-xs text-gray-500 flex items-center gap-2">
            {!isExecutionFinished && !loading && (
              <>
                <span
                  className={`w-2 h-2 rounded-full animate-pulse ${
                    hasError ? "bg-red-500" : "bg-green-500"
                  }`}
                ></span>
                {hasError ? "Process Halted" : "Running..."}
              </>
            )}

            {isExecutionFinished && (
              <span
                className={
                  hasError ? "text-red-400 font-bold" : "text-green-400"
                }
              >
                {hasError ? "Workflow Failed" : "Execution Complete"}
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className={`
              px-4 py-2 rounded text-xs font-semibold transition-all
              ${
                isExecutionFinished
                  ? hasError
                    ? "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20" // Error Button
                    : "bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-900/20" // Success Button
                  : "bg-gray-700 hover:bg-gray-600 text-gray-300"
              }
            `}
          >
            {isExecutionFinished ? "Close Terminal" : "Running..."}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SimulationPanel;

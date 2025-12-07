import React, { memo } from "react";
import { Zap } from "lucide-react";
import BaseNode from "./BaseNode";

const AutomatedNode = ({ data, selected } : any) => {
  return (
    <BaseNode
      selected={selected}
      title={data.label || "System Automation"}
      icon={Zap}
      className="!border-indigo-200"
    >
      <div className="flex flex-col gap-2">
        {data.actionType ? (
          <div className="bg-indigo-50 border border-indigo-100 rounded p-2">
            <div className="flex items-center gap-2 mb-1 text-indigo-700 font-semibold text-xs">
              <Zap size={12} />
              <span>{data.actionLabel}</span>
            </div>

            <div className="text-[10px] text-gray-500 font-mono flex flex-col gap-0.5">
              {data.params &&
                Object.entries(data.params).map(([key, value]) => (
                  <div key={key} className="truncate">
                    <span className="opacity-60 mr-1">{key}:</span>
                    <span className="font-medium text-gray-700">{value}</span>
                  </div>
                ))}

              {(!data.params || Object.keys(data.params).length === 0) && (
                <span className="italic opacity-50">
                  Pending configuration...
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="text-xs text-gray-400 italic text-center p-2 border border-dashed border-gray-300 rounded">
            Select an action
          </div>
        )}
      </div>
    </BaseNode>
  );
};

export default memo(AutomatedNode);

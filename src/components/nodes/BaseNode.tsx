import { useState } from "react"; 
import { Handle, Position, useNodeId } from "@xyflow/react";
import { Trash2, X, Check } from "lucide-react"; 
import useWorkflowStore from "../../hooks/useWorkflowStore.js";

const BaseNode = ({
  children,
  selected,
  title,
  icon: Icon,
  isSource = true,
  isTarget = true,
  className = "",
}: any) => {
  const nodeId = useNodeId();
  const deleteNode = useWorkflowStore((state) => state.deleteNode);
  const [isConfirming, setIsConfirming] = useState(false);

  const handleDeleteClick = (e: any) => {
    e.stopPropagation();
    setIsConfirming(true);
  };

  const onConfirmDelete = (e: any) => {
    e.stopPropagation();
    deleteNode(nodeId);
  };

  const onCancelDelete = (e: any) => {
    e.stopPropagation();
    setIsConfirming(false); 
  };

  return (
    <div
      className={`
        w-auto bg-white rounded-lg shadow-md border-2 transition-all duration-200 group relative
        ${
          selected
            ? "border-blue-500 shadow-lg ring-2 ring-blue-200"
            : "border-gray-200 hover:border-blue-300"
        }
        ${className}
      `}
      onMouseLeave={() => setIsConfirming(false)}
    >
      {isTarget && (
        <Handle
          type="target"
          position={Position.Top}
          className="!bg-gray-400 !w-3 !h-3"
        />
      )}

      <div className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-t-lg border-b border-gray-100">
        <div className="flex items-center gap-2">
          {Icon && <Icon size={16} className="text-gray-500" />}
          <span className="font-semibold text-sm text-gray-700">{title}</span>
        </div>

        {isConfirming ? (
          <div className="absolute -top-3 -right-3 flex gap-1 bg-white shadow-md border border-gray-200 rounded-full p-1 z-50 animate-in zoom-in duration-200">
            <button
              onClick={onConfirmDelete}
              className="cursor-pointer p-1 text-white bg-red-500 rounded-full hover:bg-red-600 transition-colors"
              title="Confirm Delete"
            >
              <Check size={8} />
            </button>

            <button
              onClick={onCancelDelete}
              className="cursor-pointer p-1 text-gray-500 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              title="Cancel"
            >
              <X size={8} />
            </button>
          </div>
        ) : (
          <button
            onClick={handleDeleteClick}
            className={`cursor-pointer text-gray-400 hover:text-red-500 bg-red-50 p-1.5 rounded-full transition-all absolute -top-2 -right-2 
            ${selected ? "opacity-100" : "opacity-0 group-hover:opacity-100"}
          `}
            title="Delete Node"
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>

      <div className="p-3 text-sm text-gray-600">{children}</div>

      {isSource && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="!bg-blue-500 !w-3 !h-3"
        />
      )}
    </div>
  );
};

export default BaseNode;

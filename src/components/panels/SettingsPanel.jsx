import React from "react";
import useWorkflowStore from "../../hooks/useWorkflowStore";
import { X, Settings, Trash2 } from "lucide-react";
import {
  StartNodeForm,
  TaskNodeForm,
  ApprovalNodeForm,
  EndNodeForm,
  AutomatedNodeForm,
} from "./NodeForms";

const SettingsPanel = () => {
  const selectedNode = useWorkflowStore((state) => state.selectedNode);
  const setSelectedNode = useWorkflowStore((state) => state.setSelectedNode);
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData);

  if (!selectedNode) {
    return (
      <div className="w-80 border-l border-gray-200 bg-gray-50 p-6 flex flex-col items-center justify-center text-center h-full">
        <Settings className="text-gray-300 mb-4" size={48} />
        <p className="text-gray-500 font-medium">
          Select a node to edit settings
        </p>
      </div>
    );
  }

  const handleChange = (field, value) => {
    updateNodeData(selectedNode.id, { [field]: value });
  };

  const renderForm = () => {
    switch (selectedNode.type) {
      case "start":
        return (
          <StartNodeForm data={selectedNode.data} onChange={handleChange} />
        );
      case "task":
        return (
          <TaskNodeForm data={selectedNode.data} onChange={handleChange} />
        );
      case "approval":
        return (
          <ApprovalNodeForm data={selectedNode.data} onChange={handleChange} />
        );
      case "end":
        return <EndNodeForm data={selectedNode.data} onChange={handleChange} />;
      case "automated":
        return (
          <AutomatedNodeForm data={selectedNode.data} onChange={handleChange} />
        );
      default:
        return (
          <div className="text-gray-500">
            No settings available for this node.
          </div>
        );
    }
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 h-full flex flex-col shadow-xl z-20">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
        <h2 className="font-semibold text-gray-700 flex items-center gap-2">
          <Settings size={16} />
          {selectedNode.type.charAt(0).toUpperCase() +
            selectedNode.type.slice(1)}{" "}
          Settings
        </h2>
        <button
          onClick={() => setSelectedNode(null)}
          className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-200 rounded"
        >
          <X size={18} />
        </button>
      </div>

      <div className="p-4 flex-1 overflow-y-auto">
        {renderForm()}

        <div className="mt-8 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-400 font-mono">
            Node ID: {selectedNode.id}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;

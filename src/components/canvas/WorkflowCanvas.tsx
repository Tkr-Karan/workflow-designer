import React, { useState, useRef, useCallback } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import ButtonEdge from "../edges/ButtonEdge";

const edgeTypes = {
  buttonEdge: ButtonEdge,
};

// ✅ Icons & Components Import
import { Download, Play } from "lucide-react";
import useWorkflowStore from "../../hooks/useWorkflowStore";
import { nodeTypes } from "../nodes";
import { simulateWorkflowExecution } from "../../services/mockApi"; // ✅ Import Service
import SimulationPanel from "../panels/SimulationPanel"; // ✅ Import Panel

const WorkflowCanvasContent = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    setSelectedNode,
  } = useWorkflowStore();

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData("application/reactflow");

      if (typeof type === "undefined" || !type) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: `${type}_${Date.now()}`,
        type,
        position,
        data: { label: `New ${type}` },
      };

      useWorkflowStore.getState().addNode(newNode);
    },
    [reactFlowInstance]
  );

  const onNodeClick = useCallback(
    (event, node) => {
      setSelectedNode(node);
    },
    [setSelectedNode]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  const onNodesDelete = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  const handleRunSimulation = async () => {
    setIsSimulating(true);
    setLoading(true);
    setSimulationLogs([]); // Reset logs

    const result = await simulateWorkflowExecution(nodes, edges);

    setSimulationLogs(result.logs);
    setLoading(false);
  };

  const handleWorkflowDownload = () => {
    console.log(
      "Download Workflow Clicked",
      useWorkflowStore.getState().getCompleteWorkflow()
    );
    const workflowData = useWorkflowStore.getState().getCompleteWorkflow();
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(workflowData, null, 2));
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "workflow.json");
    document.body.appendChild(downloadAnchorNode); // Required for Firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="w-full h-full bg-gray-50 relative" ref={reactFlowWrapper}>
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <button
          onClick={handleRunSimulation}
          className={`flex items-center gap-2 cursor-pointer ${
            !(useWorkflowStore.getState().nodes.length === 0) &&
            "hover:bg-green-700"
          } text-white px-4 py-2 rounded-md shadow-lg font-semibold text-sm transition-all active:scale-95 ${
            useWorkflowStore.getState().nodes.length === 0
              ? "bg-gray-400"
              : "bg-green-600"
          }`}
          disabled={useWorkflowStore.getState().nodes.length === 0}
        >
          <Play size={16} fill="currentColor" />
          Test Workflow
        </button>
        <button
          className={`flex items-center gap-2 cursor-pointer ${
            !(useWorkflowStore.getState().nodes.length === 0) &&
            "hover:bg-blue-700"
          } text-white px-4 py-2 rounded-md shadow-lg font-semibold text-sm transition-all active:scale-95 ${
            useWorkflowStore.getState().nodes.length === 0
              ? "bg-gray-400"
              : "bg-blue-500"
          }`}
          onClick={handleWorkflowDownload}
        >
          <Download size={16} className=" hover:text-gray-800" />
          Download Workflow
        </button>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onNodesDelete={onNodesDelete} // ✅ Add Delete Handler
        nodeTypes={nodeTypes}
        fitView
        deleteKeyCode={["Backspace", "Delete"]}
        edgeTypes={edgeTypes}
      >
        <Controls />
        <Background gap={12} size={1} />
        <MiniMap
          zoomable
          pannable
          className="!bg-white !border !border-gray-200"
        />
      </ReactFlow>

      <SimulationPanel
        isOpen={isSimulating}
        loading={loading}
        logs={simulationLogs}
        onClose={() => setIsSimulating(false)}
      />
    </div>
  );
};

const WorkflowCanvas = () => (
  <ReactFlowProvider>
    <WorkflowCanvasContent />
  </ReactFlowProvider>
);

export default WorkflowCanvas;

import "@xyflow/react/dist/style.css";
import SettingsPanel from "./components/panels/SettingsPanel";
import Sidebar from "./components/canvas/SideBar";
import WorkflowCanvas from "./components/canvas/WorkflowCanvas";

export default function App() {
  return (
    <div style={{ width: "100%", height: "100vh", display: "flex" }}>
      {/* <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow> */}

      <Sidebar />

      <div className="flex-1 h-full relative">
        <WorkflowCanvas />
      </div>

      <SettingsPanel />
    </div>
  );
}

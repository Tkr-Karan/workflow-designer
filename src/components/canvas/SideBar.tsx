import React, { useState } from "react";
import { Info, ChevronLeft, ChevronRight, GripVertical } from "lucide-react";
import { SIDE_BAR_NODE_ITEMS } from "../../static/static";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside
      className={`
        h-full bg-white border-r border-gray-200 flex flex-col shadow-sm z-10 transition-all duration-300 relative
        ${isCollapsed ? "w-20" : "w-64"}
      `}
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-6 bg-white border border-gray-200 rounded-full p-1 shadow-md hover:bg-gray-50 z-20 text-gray-500"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
      <div
        className={`p-4 border-b border-gray-100 flex items-center ${
          isCollapsed ? "justify-center" : "justify-between"
        }`}
      >
        {!isCollapsed && (
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">
            HR WorkFlow Designer
          </h3>
        )}
        {isCollapsed && <GripVertical size={20} className="text-gray-400" />}
      </div>
      <div className="flex flex-col gap-3 p-3 overflow-y-auto overflow-x-hidden">
        {SIDE_BAR_NODE_ITEMS.map((item) => (
          <div
            key={item.type}
            className={`
              flex items-center p-3 bg-white border border-gray-200 rounded-lg cursor-grab 
              hover:border-blue-500 hover:shadow-md transition-all group
              ${isCollapsed ? "justify-center" : "gap-3"}
            `}
            onDragStart={(event) => onDragStart(event, item.type)}
            draggable
            title={isCollapsed ? item.label : ""}
          >
            <div className={`p-2 rounded-md ${item.bg} ${item.color} shrink-0`}>
              <item.icon size={18} />
            </div>

            <span
              className={`
              text-sm font-medium text-gray-700 whitespace-nowrap overflow-hidden transition-all duration-300
              ${isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"}
            `}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
      ={" "}
      <div
        className={`flex gap-2 items-center mt-auto p-4 bg-gray-100 rounded text-xs font-bold text-emerald-800 ${
          isCollapsed ? "justify-center" : ""
        }`}
      >
        <Info size={24} />
        {!isCollapsed &&
          "Tip: Drag nodes to the canvas to build your workflow."}
      </div>
    </aside>
  );
};

export default Sidebar;

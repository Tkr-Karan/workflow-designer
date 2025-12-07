import { memo } from "react";
import {
  ClipboardList,
  User,
  CalendarClock,
  Paperclip,
  FileText,
} from "lucide-react";
import BaseNode from "./BaseNode";

const TaskNode = ({ data, selected }: any) => {
  return (
    <BaseNode
      selected={selected}
      title={data.label || "Human Task"}
      icon={ClipboardList}
    >
      <div className="flex flex-col gap-3">
        <p className="text-xs text-gray-500 line-clamp-2">
          {data.description || "No description provided."}
        </p>

        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-1 bg-blue-50 px-2 py-1 rounded text-[10px] text-blue-700 font-medium border border-blue-100">
            <User size={10} />
            <span>{data.assignee || "Unassigned"}</span>
          </div>

          {data.dueDate && (
            <div className="flex items-center gap-1 bg-orange-50 px-2 py-1 rounded text-[10px] text-orange-700 font-medium border border-orange-100">
              <CalendarClock size={10} />
              <span>{data.dueDate}</span>
            </div>
          )}
        </div>

        {data.attachedFile && (
          <div className="nodrag mt-2 bg-white border border-gray-200 rounded-md p-2 flex items-center gap-3 shadow-sm hover:border-blue-300 transition-colors cursor-default">
            <div className="bg-red-50 p-1.5 rounded text-red-500">
              <FileText size={14} />
            </div>

            <div className="flex flex-col overflow-hidden">
              <span
                className="text-[10px] font-semibold text-gray-700 truncate max-w-[120px]"
                title={data.attachedFile.name}
              >
                {data.attachedFile.name}
              </span>
              <span className="text-[9px] text-gray-400">
                {data.attachedFile.size}
              </span>
            </div>

            <div className="ml-auto text-gray-400">
              <Paperclip size={12} />
            </div>
          </div>
        )}
      </div>
    </BaseNode>
  );
};

export default memo(TaskNode);

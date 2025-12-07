import { memo } from "react";
import { Play } from "lucide-react";
import BaseNode from "./BaseNode";

const StartNode = ({ data, selected }: any) => {
  return (
    <BaseNode
      selected={selected}
      title="Start Workflow"
      icon={Play}
      isTarget={false}
      isSource={true}
      className="!border-green-200"
    >
      <div className="text-gray-500 text-xs">
        {data.label || "Workflow triggers here"}
      </div>
    </BaseNode>
  );
};

export default memo(StartNode);

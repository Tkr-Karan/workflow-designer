import StartNode from "./StartNode";
import TaskNode from "./TaskNode";
import ApprovalNode from "./ApprovalNode";
import EndNode from "./EndNode";
import AutomatedNode from "./AutomatedNode";

export const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  end: EndNode,
  automated: AutomatedNode,
};

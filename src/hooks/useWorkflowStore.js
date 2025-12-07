import { create } from "zustand";
import { addEdge, applyNodeChanges, applyEdgeChanges } from "@xyflow/react";

const useWorkflowStore = create((set, get) => ({
  nodes: [],
  edges: [],
  selectedNode: null,

  getCompleteWorkflow: () => {
    return {
      nodes: get().nodes,
      edges: get().edges,
    };
  },
  
  checkNodeExists: (id) => {
    return get().nodes.some((node) => node.id === id);
  },

  addNode: (node) =>
    set({
      nodes: [...get().nodes, node],
    }),
  deleteNode: (id) =>
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== id),
      edges: state.edges.filter(
        (edge) => edge.source !== id && edge.target !== id
      ),

      selectedNode: null,
    })),
  onConnect: (connection) => {
    const edge = { ...connection, type: "buttonEdge" };
    set({
      edges: addEdge(edge, get().edges),
    });
  },
  deleteEdge: (id) =>
    set({
      edges: get().edges.filter((edge) => edge.id !== id),
    }),
  onNodesChange: (changes) =>
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    }),
  onEdgesChange: (changes) =>
    set({
      edges: applyEdgeChanges(changes, get().edges),
    }),

  setSelectedNode: (node) => set({ selectedNode: node }),
  updateNodeData: (id, newData) =>
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, ...newData } } : node
      ),
      selectedNode:
        state.selectedNode?.id === id
          ? {
              ...state.selectedNode,
              data: { ...state.selectedNode.data, ...newData },
            }
          : state.selectedNode,
    })),
}));

export default useWorkflowStore;

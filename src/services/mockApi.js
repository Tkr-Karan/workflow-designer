const MOCK_ACTIONS = [
  {
    id: "send_email",
    label: "Send Email Notification",
    params: [
      {
        name: "recipient",
        label: "To (Email)",
        type: "text",
        placeholder: "employee@company.com",
      },
      {
        name: "subject",
        label: "Subject Line",
        type: "text",
        placeholder: "Welcome!",
      },
    ],
  },
  {
    id: "generate_doc",
    label: "Generate Document (PDF)",
    params: [
      {
        name: "template",
        label: "Select Template",
        type: "select",
        options: ["Offer Letter", "NDA", "Exit Form"],
      },
      {
        name: "filename",
        label: "Output Filename",
        type: "text",
        placeholder: "offer_letter.pdf",
      },
    ],
  },
];

export const fetchAutomations = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_ACTIONS);
    }, 500); 
  });
};

const detectCycle = (nodes, edges) => {
  const adj = {};
  nodes.forEach((n) => (adj[n.id] = []));
  edges.forEach((e) => {
    if (adj[e.source]) adj[e.source].push(e.target);
  });

  const visited = new Set();
  const recStack = new Set();

  const isCyclic = (nodeId) => {
    if (recStack.has(nodeId)) return true; 
    if (visited.has(nodeId)) return false;

    visited.add(nodeId);
    recStack.add(nodeId);

    const children = adj[nodeId] || [];
    for (let child of children) {
      if (isCyclic(child)) return true;
    }

    recStack.delete(nodeId);
    return false;
  };

  for (let node of nodes) {
    if (isCyclic(node.id)) return true;
  }
  return false;
};

const checkConnectivity = (nodes, edges) => {
  if (nodes.length === 0) return [];

  const startNode = nodes.find((n) => n.type === "start");
  if (!startNode) return ["Missing Start Node"];

  const queue = [startNode.id];
  const reachable = new Set([startNode.id]);

  while (queue.length > 0) {
    const curr = queue.shift();
    const outgoing = edges.filter((e) => e.source === curr);

    outgoing.forEach((e) => {
      if (!reachable.has(e.target)) {
        reachable.add(e.target);
        queue.push(e.target);
      }
    });
  }

  const unreachableNodes = nodes
    .filter((n) => !reachable.has(n.id))
    .map((n) => n.data.label || n.type);

  return unreachableNodes;
};

export const simulateWorkflowExecution = (nodes, edges) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const steps = [];


      const startNode = nodes.find((n) => n.type === "start");
      if (!startNode) {
        return resolve({
          success: false,
          logs: [
            {
              step: 0,
              type: "error",
              message: "❌ Critical Error: Workflow must have a Start Node.",
              timestamp: new Date().toLocaleTimeString(),
            },
          ],
        });
      }

      const endNode = nodes.find((n) => n.type === "end");
      if (!endNode) {
        return resolve({
          success: false,
          logs: [
            {
              step: 0,
              type: "error",
              message: "❌ Critical Error: Workflow must have an End Node.",
              timestamp: new Date().toLocaleTimeString(),
            },
          ],
        });
      }

      if (detectCycle(nodes, edges)) {
        return resolve({
          success: false,
          logs: [
            {
              step: 0,
              type: "error",
              message:
                "🔄 Infinite Loop Detected! Please remove cycles (A->B->A).",
              timestamp: new Date().toLocaleTimeString(),
            },
          ],
        });
      }

      const unreachable = checkConnectivity(nodes, edges);
      if (unreachable.length > 0) {
        steps.push({
          step: 0,
          type: "warning",
          message: `⚠️ Warning: Following nodes are disconnected: ${unreachable.join(
            ", "
          )}`,
          timestamp: new Date().toLocaleTimeString(),
        });
      }

      const queue = [startNode];
      const visited = new Set();
      let stepCount = 1;
      let hasReachedEnd = false;

      while (queue.length > 0) {
        const currentNode = queue.shift();

        if (visited.has(currentNode.id)) continue;
        visited.add(currentNode.id);

        if (currentNode.type === "end") hasReachedEnd = true;

        let logMessage = `Executing ${currentNode.type}`;

        switch (currentNode.type) {
          case "start":
            logMessage = `🚀 Workflow Started: "${
              currentNode.data.label || "Untitled"
            }"`;
            break;
          case "task":
            logMessage = `👤 Task Assigned: ${
              currentNode.data.assignee || "Unassigned"
            }`;
            if (currentNode.data.requiresDocuments)
              logMessage += ` (Docs Required)`;
            break;
          case "automated":
            logMessage = `⚡ Action Triggered: ${
              currentNode.data.actionLabel || "System Task"
            }`;
            break;
          case "approval":
            logMessage = `⏳ Approval Pending: ${
              currentNode.data.approverRole || "Manager"
            }`;
            break;
          case "end":
            logMessage = `✅ Workflow Completed.`;
            break;
        }

        steps.push({
          step: stepCount++,
          nodeId: currentNode.id,
          nodeType: currentNode.type,
          message: logMessage,
          timestamp: new Date().toLocaleTimeString(),
        });

        const outgoingEdges = edges.filter((e) => e.source === currentNode.id);
        outgoingEdges.forEach((edge) => {
          const nextNode = nodes.find((n) => n.id === edge.target);
          if (nextNode && !visited.has(nextNode.id)) {
            queue.push(nextNode);
          }
        });
      }

      if (!hasReachedEnd) {
        steps.push({
          step: stepCount,
          type: "error",
          message: "⚠️ Error: Path ended without reaching the End Node.",
          timestamp: new Date().toLocaleTimeString(),
        });
        resolve({ success: false, logs: steps });
      } else {
        resolve({ success: true, logs: steps });
      }
    }, 1000);
  });
};

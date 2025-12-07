import { useEffect, useState } from "react";
import { AVAILABLE_ACTIONS } from "../../static/static";
import { fetchAutomations } from "../../services/mockApi";
import { Loader2 } from "lucide-react";

const Label = ({ children }: any) => (
  <label className="block text-xs font-medium text-gray-700 mb-1">
    {children}
  </label>
);

const Input = ({ value, onChange, placeholder, type = "text" }: any) => (
  <input
    type={type}
    value={value || ""}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm mb-3"
  />
);

const TextArea = ({ value, onChange, placeholder }: any) => (
  <textarea
    value={value || ""}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    rows={3}
    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm mb-3"
  />
);

const Select = ({ value, onChange, options }: any) => (
  <select
    value={value || ""}
    onChange={(e) => onChange(e.target.value)}
    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm mb-3"
  >
    {options.map((opt) => (
      <option key={opt.value} value={opt.value}>
        {opt.label}
      </option>
    ))}
  </select>
);


export const StartNodeForm = ({ data, onChange }: any) => (
  <div>
    <Label>Workflow Name</Label>
    <Input value={data.label} onChange={(val) => onChange("label", val)} />
    <Label>Trigger Type</Label>
    <Select
      value={data.triggerType}
      onChange={(val) => onChange("triggerType", val)}
      options={[
        { value: "manual", label: "Manual Start" },
        { value: "api", label: "API Trigger" },
        { value: "scheduled", label: "Scheduled" },
      ]}
    />
  </div>
);

export const TaskNodeForm = ({ data, onChange }) => {
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const mockFile = {
        name: file.name,
        size: (file.size / 1024).toFixed(1) + " KB",
        type: file.type,
      };
      onChange("attachedFile", mockFile);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Label>Task Title</Label>
        <Input value={data.label} onChange={(val) => onChange("label", val)} />
      </div>

      <div>
        <Label>Assignee</Label>
        <Input
          value={data.assignee}
          onChange={(val) => onChange("assignee", val)}
        />
      </div>

      <div>
        <Label>Due Date</Label>
        <Input
          type="date"
          value={data.dueDate}
          onChange={(val) => onChange("dueDate", val)}
        />
      </div>

      <div>
        <Label>Attach Document (Template/Guide)</Label>
        <div className="border border-gray-300 border-dashed rounded-md p-3 bg-gray-50 hover:bg-gray-100 transition text-center">
          <input
            type="file"
            className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            onChange={handleFileUpload}
          />

          {data.attachedFile && (
            <div className="mt-2 text-xs text-green-600 font-medium flex items-center justify-center gap-1">
              ✓ Attached: {data.attachedFile.name}
            </div>
          )}
        </div>
      </div>

      <div>
        <Label>Description</Label>
        <TextArea
          value={data.description}
          onChange={(val) => onChange("description", val)}
        />
      </div>
    </div>
  );
};

export const ApprovalNodeForm = ({ data, onChange }: any) => (
  <div>
    <Label>Step Name</Label>
    <Input value={data.label} onChange={(val) => onChange("label", val)} />

    <Label>Approver Role</Label>
    <Select
      value={data.approverRole}
      onChange={(val) => onChange("approverRole", val)}
      options={[
        { value: "manager", label: "Reporting Manager" },
        { value: "hrbp", label: "HR Business Partner" },
        { value: "director", label: "Director" },
      ]}
    />
  </div>
);

export const EndNodeForm = ({ data, onChange }: any) => (
  <div>
    <Label>End Title</Label>
    <Input value={data.label} onChange={(val) => onChange("label", val)} />
    <Label>Completion Message</Label>
    <TextArea
      value={data.message}
      onChange={(val) => onChange("message", val)}
      placeholder="Process completed successfully."
    />
  </div>
);

export const AutomatedNodeForm = ({ data, onChange }) => {
  const [actions, setActions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAutomations().then((apiData) => {
      setActions(apiData);
      setLoading(false);
    });
  }, []);

  const selectedActionDef = actions.find((a) => a.id === data.actionType);

  const handleActionChange = (e) => {
    const actionId = e.target.value;
    const actionDef = actions.find((a) => a.id === actionId);

    onChange("actionType", actionId);
    onChange("actionLabel", actionDef?.label);
    onChange("params", {}); 
  };

  const handleParamChange = (paramName, value) => {
    const currentParams = data.params || {};
    onChange("params", { ...currentParams, [paramName]: value });
  };

  if (loading) {
    return (
      <div className="flex justify-center p-4">
        <Loader2 className="animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Input value={data.label} onChange={(val) => onChange("label", val)} />
      <div>
        <Label>Choose Automation Action</Label>
        <select
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          value={data.actionType || ""}
          onChange={handleActionChange}
        >
          <option value="" disabled>
            -- Select Action --
          </option>
          {actions.map((action) => (
            <option key={action.id} value={action.id}>
              {action.label}
            </option>
          ))}
        </select>
      </div>

      {selectedActionDef && (
        <div className="bg-gray-50 p-3 rounded border border-gray-200 animate-in fade-in slide-in-from-top-1 duration-200">
          <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 border-b border-gray-200 pb-1">
            Configuration
          </h4>

          {selectedActionDef.params.map((field) => (
            <div key={field.name} className="mb-3">
              <Label>{field.label}</Label>

              {field.type === "select" ? (
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  value={data.params?.[field.name] || ""}
                  onChange={(e) =>
                    handleParamChange(field.name, e.target.value)
                  }
                >
                  <option value="">Select...</option>
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <TextArea
                  value={data.params?.[field.name]}
                  onChange={(val) => handleParamChange(field.name, val)}
                  placeholder={field.placeholder}
                />
              ) : (
                <Input
                  type={field.type}
                  value={data.params?.[field.name]}
                  onChange={(val) => handleParamChange(field.name, val)}
                  placeholder={field.placeholder}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

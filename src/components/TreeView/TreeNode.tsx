import { useState } from "react";
import { TreeNode } from "./types";
import "./treeView.css";

type Props = {
  node: TreeNode;
  onAdd: (parentId: string) => void;
  onDelete: (id: string) => void;
};

const TreeNodeComponent = ({ node, onAdd, onDelete }: Props) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="tree-node">
      <div className="node-row">
        {/* Expand / Collapse */}
        <span
          className="expand-icon"
          onClick={() => setExpanded(!expanded)}
        >
          {node.children && (expanded ? "▼" : "▶")}
        </span>

        {/* Badge */}
        <div className="node-badge">
          {node.name.charAt(0).toUpperCase()}
        </div>

        {/* Name */}
        <span className="node-name">{node.name}</span>

        {/* Actions */}
        <div className="node-actions">
          <button onClick={() => onAdd(node.id)}>➕</button>
          <button onClick={() => onDelete(node.id)}>🗑</button>
        </div>
      </div>

      {/* Children */}
      {expanded &&
        node.children?.map((child) => (
          <TreeNodeComponent
            key={child.id}
            node={child}
            onAdd={onAdd}
            onDelete={onDelete}
          />
        ))}
    </div>
  );
};

export default TreeNodeComponent;

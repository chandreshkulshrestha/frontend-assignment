import { useState } from "react";
import { TreeNode } from "./types";
import { treeData as initialData } from "./mockData";
import TreeNodeComponent from "./TreeNode";

const TreeView = () => {
  const [treeData, setTreeData] = useState<TreeNode[]>(initialData);

  // 🔁 Recursive ADD
  const addNode = (
    nodes: TreeNode[],
    parentId: string,
    newNode: TreeNode
  ): TreeNode[] => {
    return nodes.map((node) => {
      if (node.id === parentId) {
        return {
          ...node,
          children: [...(node.children || []), newNode],
        };
      }
      return {
        ...node,
        children: node.children
          ? addNode(node.children, parentId, newNode)
          : node.children,
      };
    });
  };

  // ❌ Recursive DELETE
  const deleteNode = (nodes: TreeNode[], id: string): TreeNode[] => {
    return nodes
      .filter((node) => node.id !== id)
      .map((node) => ({
        ...node,
        children: node.children
          ? deleteNode(node.children, id)
          : undefined,
      }));
  };

  const handleAdd = (parentId: string) => {
    const name = prompt("Enter node name");
    if (!name) return;

    const newNode: TreeNode = {
      id: Date.now().toString(),
      name,
    };

    setTreeData((prev) => addNode(prev, parentId, newNode));
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Delete this node and all children?")) return;
    setTreeData((prev) => deleteNode(prev, id));
  };

  return (
    <div>
      {treeData.map((node) => (
        <TreeNodeComponent
          key={node.id}
          node={node}
          onAdd={handleAdd}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default TreeView;

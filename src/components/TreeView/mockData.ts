import { TreeNode } from "./types";

export const treeData: TreeNode[] = [
  {
    id: "1",
    name: "Root",
    children: [
      {
        id: "1-1",
        name: "Documents",
        children: [
          { id: "1-1-1", name: "Resume" },
          { id: "1-1-2", name: "Notes" }
        ]
      },
      {
        id: "1-2",
        name: "Images"
      }
    ]
  }
];

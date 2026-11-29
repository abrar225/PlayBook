import { EmptyState } from "@/components/dithercn/empty-state";


export function NoProjects() {
  return (
    <EmptyState
      illustration="folder"
      title="No projects yet"
      description="Create a project to start building."
      action={<button onClick={e => e.currentTarget.textContent = "Project created"}>New project</button>}
    />
  );
}

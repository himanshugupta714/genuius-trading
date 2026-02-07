import Icon from "@/components/Icon";

interface EmptyStateProps {
  message: string;
  icon?: "default" | "cube";
}

const EmptyState = ({ message, icon = "default" }: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted animate-fade-in">
    {icon === "cube" && <Icon name="Cube" width={64} height={64} className="text-accent/40" />}
    <span className="text-sm">{message}</span>
  </div>
);

export default EmptyState;

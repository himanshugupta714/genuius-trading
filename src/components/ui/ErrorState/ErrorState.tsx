import Icon from "@/components/Icon";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

const ErrorState = ({ message, onRetry }: ErrorStateProps) => (
  <div className="flex flex-col items-center justify-center gap-4 py-16 animate-fade-in">
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-loss/10">
      <Icon name="XCircle" width={24} height={24} className="text-loss" />
    </div>
    <p className="text-loss text-sm">{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="rounded-lg bg-accent/10 px-5 py-2 text-xs font-medium text-accent hover:bg-accent/20 transition-colors"
      >
        Retry
      </button>
    )}
  </div>
);

export default ErrorState;

import { cn } from "@/lib/utils";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: "size-4 border-2",
  md: "size-6 border-[3px]",
  lg: "size-10 border-4",
};

const BtnLoader = ({ size = "md", className }: LoaderProps) => {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        "inline-block animate-spin rounded-full border-white border-b-transparent motion-reduce:animate-none",
        sizes[size],
        className,
      )}
    />
  );
};

export default BtnLoader;

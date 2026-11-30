import { cn } from "@/lib/utils";

type Props = React.ComponentProps<"button"> & {
  variant?: "solid" | "outline" | "light";
};

const variants = {
  solid: "bg-ink text-white hover:bg-ink/85",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  light: "bg-white text-ink hover:bg-sand",
};

export function Button({ variant = "solid", className, ...props }: Props) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

function Checkbox({ className, checked, onCheckedChange, ...props }) {
  return (
    <button
      role="checkbox"
      aria-checked={checked === "indeterminate" ? "mixed" : checked}
      data-state={checked === true ? "checked" : checked === "indeterminate" ? "indeterminate" : "unchecked"}
      onClick={() => {
        if (checked === "indeterminate" || checked === true) {
          onCheckedChange?.(false)
        } else {
          onCheckedChange?.(true)
        }
      }}
      className={cn(
        "peer size-4 shrink-0 rounded-2xl border border-input shadow-xs transition-all outline-none",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30",
        "data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary",
        "data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground data-[state=indeterminate]:border-primary",
        "disabled:cursor-not-allowed disabled:opacity-50"
      )}
      {...props}
    >
      {(checked === true) && (
        <CheckIcon className="size-3.5 m-auto" />
      )}
      {checked === "indeterminate" && (
        <span className="block w-2 h-0.5 bg-current m-auto rounded-full" />
      )}
    </button>
  )
}

export { Checkbox }

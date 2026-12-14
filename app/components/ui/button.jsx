import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import { cn } from "@/app/lib/utils"

// Dos niveles. Principal (default, whatsapp, destructive): relleno "con volumen", con un canto
// inferior (--btn-edge) que se hunde al presionar; --d es la profundidad. Secundario (el resto):
// plano, sin caja, borde ni sombra, y naranja al activar.
const raised =
  "shadow-[0_var(--d)_0_0_var(--btn-edge)] hover:-translate-y-0.5 hover:shadow-[0_calc(var(--d)+2px)_0_0_var(--btn-edge)] active:translate-y-[var(--d)] active:shadow-[0_0_0_0_var(--btn-edge)]"
const flat =
  "active:scale-[0.96] text-[var(--muted)] hover:text-[var(--accent-text)] focus-visible:text-[var(--accent-text)] active:text-[var(--accent-text)]"

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-bold select-none transition-[transform,box-shadow,background-color,color,border-color] duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[2]",
  {
    variants: {
      variant: {
        default:     `${raised} [--btn-edge:var(--accent-edge)] bg-primary text-primary-foreground`,
        whatsapp:    `${raised} [--btn-edge:var(--whatsapp-edge)] bg-whatsapp-fill text-white`,
        destructive: `${raised} [--btn-edge:var(--danger-edge)] bg-destructive text-destructive-foreground`,
        secondary:   flat,
        outline:     flat,
        ghost:       flat,
        // Destructivo discreto: para acciones que ya piden confirmación y no deben competir con la principal
        dangerOutline: "active:scale-[0.96] text-[var(--danger)] hover:bg-[var(--danger-soft)]",
        link:        "active:scale-[0.96] text-[var(--accent-text)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2 [--d:4px]",
        sm:      "h-9 px-4 text-[13px] [--d:3px] hit",
        lg:      "h-12 px-6 text-base [--d:4px]",
        icon:    "h-11 w-11 [--d:4px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button, buttonVariants }

import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost-destruction";

type ButtonProps = {
    variant?: Variant;
} & ComponentProps<"button">;

function getVariantStyles(variant: Variant) {
    switch (variant) {
        case "primary":
            return "bg-violet-600 hover:bg-violet-500 text-white";
        case "secondary":
            return "bg-zinc-700 hover:bg-zinc-500 text-zinc-200";
        case "ghost-destruction":
            return "bg-red-600 hover:bg-red-500 text-white";
        default:
            throw new Error(`Invalid variant: ${variant satisfies never}`);
    }
}

export function Button({
    variant = "secondary",
    className = "",
    type = "button",
    ...props
}: ButtonProps) {
    const baseStyles =
        "transition-colors rounded px-2 py-1 disabled:opacity-30 disabled:cursor-not-allowed hover:cursor-pointer";

    return (
        <button
            type={type}
            {...props}
            className={`${baseStyles} ${getVariantStyles(variant)} ${className}`}
        />
    );
}

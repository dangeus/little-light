import {ReactNode} from "react";

type ButtonProps = {
    variant?: "accent" | "ghost";
    children: ReactNode | string;
    className?: string;
}

const variantClasses = {
    accent: "bg-accent hover:bg-accent-light text-black border-3 border-ember",
    ghost: "bg-ghost border-3 border-ghost-line hover:border-accent-light"
}

export default function Button({variant = "accent", children, className}: ButtonProps) {
    return (
        <button className={`px-3 shrink-0 ${variantClasses[variant]} ${className}`}>{children}</button>
    )
}
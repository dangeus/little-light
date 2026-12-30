import {ReactNode} from "react";

type ButtonProps = {
    variant?: "accent" | "ghost" | "dark";
    children: ReactNode | string;
    className?: string;
    onClick?: () => void;
}

const variantClasses = {
    accent: "bg-accent hover:bg-accent-light text-black border-3 border-ember",
    ghost: "bg-ghost border-3 border-ghost-line hover:border-accent",
    dark: "bg-panel-dark border-3 border-line hover:border-accent",
}

export default function Button({variant = "accent", children, className, onClick}: ButtonProps) {
    return (
        <button onClick={onClick}
                className={`flex items-center justify-center gap-2 p-2 shrink-0 ${variantClasses[variant]} ${className}`}>{children}</button>
    )
}
import {ReactNode} from "react";

type AccentButtonProps = {
    children: string | ReactNode;
    className?: string;
}

export default function AccentButton({children, className}: AccentButtonProps) {
    return (
        <button className={`bg-accent hover:bg-accent-light text-black border-3 border-ember px-3 shrink-0 ${className}`}>
            {children}
        </button>
    )
}
import {ReactNode} from "react";

type FilterButtonProps = {
    children: ReactNode;
    onClick: () => void;
    isActive: boolean;
}

export default function FilterButton({children, onClick, isActive}: FilterButtonProps) {
    return (
        <button onClick={onClick}
                className={`flex items-center gap-2 px-4 py-2 border-3  ${isActive ? "bg-accent hover:bg-accent-light text-black border-ember" : "border-transparent hover:border-line"}`}>
            {children}
        </button>
    )
}
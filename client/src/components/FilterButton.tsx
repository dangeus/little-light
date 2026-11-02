import {ReactNode} from "react";

export type FriendsTab = "online" | "all" | "requests";

type FilterButtonProps = {
    children: ReactNode;
    action: () => void;
    isActive: boolean;
}

export default function FilterButton({children, action, isActive}: FilterButtonProps) {
    return (
        <button onClick={action}
                className={`flex items-center gap-2 px-4 py-2 border-3  ${isActive ? "bg-accent hover:bg-accent-light text-black border-ember" : "border-transparent hover:border-line"}`}>
            {children}
        </button>
    )
}
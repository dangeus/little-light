"use client"

import FilterButton from "@/components/FilterButton";

type FriendsTab = "online" | "all" | "requests";

type FriendsFilterProps = {
    activeTab: FriendsTab;
    onTabChange: (tab: FriendsTab) => void;
}

export default function FriendsFilter({activeTab, onTabChange}:FriendsFilterProps) {
    const count = 126

    return (
        <div className="bg-panel border-3 border-line p-3 flex gap-4 text-xl">
            <FilterButton isActive={activeTab === "all"} onClick={() => onTabChange("all")}>
                All <span className="text-sm">{count}</span>
            </FilterButton>
            <FilterButton isActive={activeTab === "online"} onClick={() => onTabChange("online")}>
                Online <span className="text-green-500 text-sm">5</span>
            </FilterButton>
            <FilterButton isActive={activeTab === "requests"} onClick={() => onTabChange("requests")}>
                Requests <span className="text-sm bg-accent font-bold text-panel-dark size-5">3</span>
            </FilterButton>
        </div>
    )
}
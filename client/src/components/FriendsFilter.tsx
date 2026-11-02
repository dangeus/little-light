"use client"

import {useState} from "react";
import FilterButton, {FriendsTab} from "@/components/FilterButton";

export default function FriendsFilter() {
    const count = 126
    const [activeTab, setActiveTab] = useState<FriendsTab>("all")

    return (
        <div className="bg-panel border-3 border-line p-3 flex gap-4 text-xl">
            <FilterButton isActive={activeTab === "all"} action={() => setActiveTab("all")}>
                All <span className="text-sm">{count}</span>
            </FilterButton>
            <FilterButton isActive={activeTab === "online"} action={() => setActiveTab("online")}>
                Online <span className="text-green-500 text-sm">5</span>
            </FilterButton>
            <FilterButton isActive={activeTab === "requests"} action={() => setActiveTab("requests")}>
                Requests <span className="text-sm bg-accent font-bold text-panel-dark size-5">3</span>
            </FilterButton>
        </div>
    )
}
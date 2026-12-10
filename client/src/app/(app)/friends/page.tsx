"use client"

import FriendsFilter from "@/components/FriendsFilter";
import DetailFriendsList from "@/components/DetailFriendsList";
import Button from "@/components/Button";
import {useState} from "react";
import {FriendsTab} from "@/components/FilterButton";

export default function Friends() {
    const [activeTab, setActiveTab] = useState<FriendsTab>("all")

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-4xl font-bold">Friends</h1>
                <div className="flex items-center gap-3">
                    <input type="text"
                           className="bg-panel-dark border-3 border-line py-2 px-3 w-full max-w-64 focus:outline-3 focus:outline-accent-pale focus:outline-offset-2 placeholder-muted"
                           placeholder="Find people by name"/>
                    <Button>Add friend</Button>
                </div>
            </div>
            <FriendsFilter activeTab={activeTab} onTabChange={setActiveTab}/>
            {activeTab === "all" && <DetailFriendsList/>}
            {activeTab === "online" && <OnlineFriendsList/>}
            {activeTab === "requests" && <DetailFriendsList/>}
        </div>
    )
}
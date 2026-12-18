"use client"

import {useState} from "react"
import FriendsFilter from "@/components/FriendsFilter"
import DetailFriendsList from "@/components/DetailFriendsList"
import {friends} from "@/data/friends"

type FriendsTab = "all" | "online" | "requests"

export default function FriendsContent() {
    const [activeTab, setActiveTab] = useState<FriendsTab>("all")

    const filteredFriends = friends.filter(friend => {
        if (activeTab === "online") return friend.isOnline

        return true
    })

    return (
        <>
            <FriendsFilter
                activeTab={activeTab}
                onTabChange={setActiveTab}
            />

            <DetailFriendsList
                title={activeTab === "online" ? "Online friends" : "All friends"}
                friends={filteredFriends}
            />
        </>
    )
}
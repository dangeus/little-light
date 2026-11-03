import {Friend} from "@/components/FriendCard";
import DetailFriendCard from "@/components/DetailFriendCard";

export default function DetailFriendsList() {
    const friends: Friend[] = [
        {
            name: "Maxim",
            status: "dsadsa",
            avatarColor: "#999999",
            isOnline: true
        },
        {
            name: "Anna",
            status: "Coding today... Do not disturb 🚀",
            avatarColor: "#FF5733",
            isOnline: false
        },
        {
            name: "Artem",
            status: "Coffee, coffee and more coffee ☕",
            avatarColor: "#33FF57",
            isOnline: true
        },
        {
            name: "Elena",
            status: "Chilling by the beach 🌊",
            avatarColor: "#3357FF",
            isOnline: true
        },
        {
            name: "Dmitry",
            status: "In a meeting",
            avatarColor: "#F3FF33",
            isOnline: false
        }
    ];

    return (
        <div className="flex flex-col gap-3">
            <span className="text-2xl">All friends</span>
            <div className="grid grid-cols-3 gap-6">
                {friends.map((friend) => <DetailFriendCard key={friend.name} friend={friend}/>)}
            </div>
        </div>
    )
}
import DetailFriendCard from "@/components/DetailFriendCard";
import {Friend} from "@/data/friends";

type DetailFriendsListProps = {
    title: string;
    friends: Friend[];
}

export default function DetailFriendsList({title, friends}: DetailFriendsListProps) {
    return (
        <div className="flex flex-col gap-3">
            <span className="text-2xl">{title}</span>
            <div className="grid grid-cols-3 gap-6">
                {friends.map((friend) => <DetailFriendCard key={friend.name} friend={friend}/>)}
            </div>
        </div>
    )
}
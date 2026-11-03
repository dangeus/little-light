import {Friend} from "@/components/FriendCard";
import Button from "@/components/Button";
import OnlineStatus from "@/components/OnlineStatus";

type DetailFriendCardProps = {
    friend: Friend;
}

export default function DetailFriendCard({friend}: DetailFriendCardProps) {
    return (
        <div className="flex-1 flex flex-col gap-4 p-4 border-3 border-line bg-panel">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div
                        className="size-16 outline-3 outline-outline relative shrink-0"
                        style={{background: friend.avatarColor}}>
                        {friend.isOnline ? <OnlineStatus variant="online"/> : <OnlineStatus variant="offline"/>}
                    </div>
                    <div className="max-w-40 w-full ">
                        <p className="text-xl">{friend.name}</p>
                        <p className="text-muted  truncate">{friend.status}</p>
                    </div>
                </div>
                <span
                    className="border-2 border-accent bg-ember font-small text-sm text-accent-light p-1 size-fit">lvl 10</span>
            </div>
            <div className="flex gap-3">
                <Button variant="ghost" className="flex-1 text-lg">Message</Button>
                <Button variant="ghost" className="flex-1 text-lg">Profile</Button>
            </div>
        </div>
    )
}
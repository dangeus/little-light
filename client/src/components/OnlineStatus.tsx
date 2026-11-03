type OnlineStatusProps = {
    variant: "online" | "offline";
}

const variantClasses = {
    online: "bg-green-500",
    offline: "bg-ghost-line"
}

export default function OnlineStatus({variant}: OnlineStatusProps) {
    return (
        <span
            className={`size-3 outline-3 outline-panel absolute right-0 bottom-0 translate-x-1/3 translate-y-1/3 ${variantClasses[variant]}`}/>
    )
}
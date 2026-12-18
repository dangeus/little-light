export type Friend = {
    name: string;
    status: string;
    avatarColor: `#${string}`;
    isOnline: boolean;
}

export const friends: Friend[] = [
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
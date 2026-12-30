import SparkButton from "@/components/SparkButton";
import { useEffect, useRef, useState } from "react";
import { Close as DeleteIcon } from "pixelarticons/react";

export type Post = {
    id: number;
    author: string;
    time: string;
    title: string;
    text: string;
    sparks: number;
    comments: number;
    track?: { title: string; artist: string };
};

type PostCardProps = {
    post: Post;
    onDeletePost: (postId: number) => void;
};

export default function PostCard({ post, onDeletePost }: PostCardProps) {
    const [isClamped, setIsClamped] = useState<boolean>(false);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const textRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const text = textRef.current;

        if (text) {
            setIsClamped(text.scrollHeight > text.clientHeight);
        }
    }, []);

    function handleReadMore() {
        setIsOpen((prev) => !prev);
    }

    function handleDelete(id: number) {
        onDeletePost(id);
    }

    return (
        <div className="bg-panel border-3 border-line p-4 flex flex-col gap-2">
            <div className="flex justify-between">
                <div className="flex gap-2">
                    <div className="size-10 bg-white border-3 border-panel-dark" />
                    <div>
                        <p className="font-bold">{post.author}</p>
                        <p className="text-muted text-xs">{post.time}</p>
                    </div>
                </div>
                <button
                    aria-label="Delete post"
                    className="hover:text-red-400 active:text-red-500"
                    onClick={() => handleDelete(post.id)}
                >
                    <DeleteIcon />
                </button>
            </div>
            <p className="text-accent-light text-2xl font-bold">{post.title}</p>
            <p
                ref={textRef}
                className={`wrap-anywhere text-soft text-xl ${isOpen ? "" : "line-clamp-6"}`}
            >
                {post.text}
            </p>
            {isClamped && (
                <div className="flex justify-end">
                    <button
                        className="text-accent hover:text-accent-light w-fit"
                        onClick={handleReadMore}
                    >
                        {isOpen ? "Hide" : "Show more"}
                    </button>
                </div>
            )}
            {post.track && (
                <div className="border-3 border-line bg-panel-dark p-3 flex gap-2 items-center">
                    <div className="size-10 bg-accent outline-2 outline-outline -outline-offset-3 border-black hover:bg-accent-light" />
                    <div>
                        <p className="leading-4">{post.track.title}</p>
                        <p className="text-sm text-muted">{post.track.artist}</p>
                    </div>
                </div>
            )}
            <div className="border-t-2 border-dashed border-line" />
            <div className="flex justify-between p-4">
                <div className="flex gap-12">
                    <SparkButton initialSparks={post.sparks} />
                    <p>{post.comments} comments</p>
                </div>
            </div>
        </div>
    );
}

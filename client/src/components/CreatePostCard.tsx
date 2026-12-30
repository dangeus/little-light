import Button from "@/components/Button";
import {
    Music as MusicIcon,
    Image as ImageIcon,
} from 'pixelarticons/react'
import {useState} from "react";
import {Post} from "@/components/PostCard";

type CreatePostCardProps = {
    onCreatePost: (newPost: string) => void
}

export default function CreatePostCard({onCreatePost}: CreatePostCardProps) {
    const [text, setText] = useState<string>("")

    function handlePublish() {
        const cleanText = text.trim()

        if (cleanText) {
            onCreatePost(cleanText)

            setText("")
        }
    }

    return (
        <div className="bg-panel border-3 border-line p-4 flex flex-col gap-2">
            <p className="text-2xl font-bold">Share something by the fire</p>
            <textarea onChange={(e) => {
                setText(e.target.value)
            }} value={text} rows={3} className="resize-none border-3 border-line bg-panel-dark p-2"
                      placeholder="What are you listening to tonight?"/>
            <div className="flex justify-between">
                <div className="flex gap-2">
                    <Button variant="ghost"><MusicIcon/> Attach track</Button>
                    <Button variant="ghost"><ImageIcon/> Image</Button>
                </div>
                <Button onClick={handlePublish}>Post</Button>
            </div>
        </div>
    )
}
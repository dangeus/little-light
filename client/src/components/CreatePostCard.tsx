import Button from "@/components/Button";
import {
    Music as MusicIcon,
    Image as ImageIcon,
} from 'pixelarticons/react'

export default function CreatePostCard() {
    return (
        <div className="bg-panel border-3 border-line p-4 flex flex-col gap-2">
            <p className="text-2xl font-bold">Share something by the fire</p>
            <textarea rows={3} className="resize-none border-3 border-line bg-panel-dark p-2"
                      placeholder="What are you listening to tonight?"/>
            <div className="flex justify-between">
                <div className="flex gap-2">
                    <Button variant="ghost"><MusicIcon/> Attach track</Button>
                    <Button variant="ghost"><ImageIcon/> Image</Button>
                </div>
                <Button>Post</Button>
            </div>
        </div>
    )
}
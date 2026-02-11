import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Image as ImageIcon, Film, X } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

interface CreatePostModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function CreatePostModal({ open, onOpenChange }: CreatePostModalProps) {
    const [content, setContent] = useState('');
    const [mediaFile, setMediaFile] = useState<File | null>(null);
    const [mediaPreview, setMediaPreview] = useState<string | null>(null);
    const [mediaType, setMediaType] = useState<'image' | 'video' | null>(null);
    const { user, addPost } = useAppStore();

    if (!user) return null;

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
        const file = e.target.files?.[0];
        if (file) {
            setMediaFile(file);
            setMediaType(type);
            setMediaPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = () => {
        if (!content && !mediaFile) return;

        const newPost = {
            id: Date.now(),
            type: mediaType === 'video' ? 'reel' : 'post',
            author: user.name,
            avatar: user.avatar,
            role: user.role,
            time: 'Just now',
            content,
            image: mediaPreview || undefined,
            likes: 0,
            comments: 0,
            isVideo: mediaType === 'video',
        };

        addPost(newPost);
        handleClose();
    };

    const handleClose = () => {
        onOpenChange(false);
        setTimeout(() => {
            setContent('');
            setMediaFile(null);
            setMediaPreview(null);
            setMediaType(null);
        }, 300);
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[500px] p-0 gap-0 overflow-hidden bg-white text-gray-900 border-gray-200">
                <DialogHeader className="p-4 border-b border-gray-100">
                    <DialogTitle className="text-center text-lg font-semibold text-gray-900">Create Post</DialogTitle>
                </DialogHeader>

                <div className="p-4 flex gap-4">
                    <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-gray-200">
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm text-gray-900 mb-1">{user.name}</div>

                        <textarea
                            className="w-full min-h-[120px] resize-none border-none focus:ring-0 p-0 text-base placeholder:text-gray-400 focus:outline-none"
                            placeholder="What do you want to talk about?"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />

                        {mediaPreview && (
                            <div className="relative rounded-xl overflow-hidden border border-gray-200 mt-3 bg-gray-50">
                                <button
                                    onClick={() => { setMediaFile(null); setMediaPreview(null); setMediaType(null); }}
                                    className="absolute top-2 right-2 p-1.5 bg-black/60 text-white rounded-full hover:bg-black/80 transition-colors backdrop-blur-sm z-10"
                                >
                                    <X size={14} />
                                </button>
                                {mediaType === 'video' ? (
                                    <video src={mediaPreview} controls className="w-full max-h-[300px] object-contain bg-black" />
                                ) : (
                                    <img src={mediaPreview} alt="Preview" className="w-full max-h-[300px] object-cover" />
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
                    <div className="flex items-center gap-1">
                        <label className="cursor-pointer p-2 hover:bg-gray-200/60 rounded-full text-blue-600 transition-colors" title="Add Image">
                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileSelect(e, 'image')} />
                            <ImageIcon size={20} />
                        </label>
                        <label className="cursor-pointer p-2 hover:bg-gray-200/60 rounded-full text-green-600 transition-colors" title="Add Video">
                            <input type="file" accept="video/*" className="hidden" onChange={(e) => handleFileSelect(e, 'video')} />
                            <Film size={20} />
                        </label>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button variant="ghost" onClick={handleClose} size="sm">Cancel</Button>
                        <Button onClick={handleSubmit} disabled={!content && !mediaFile} size="sm" className="bg-blue-600 hover:bg-blue-700 text-white px-6">Post</Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

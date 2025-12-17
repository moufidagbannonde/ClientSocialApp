import React from "react";
import { useSelector } from "react-redux";
import type { AppState } from "../types/index.types";
import ProfileImage from "./ProfileImage";
import { SlPicture } from "react-icons/sl";

const CreatePost = ({ onCreatePost, error }: { onCreatePost: Function, error: string }) => {
    const [body, setBody] = React.useState<string>("");
    const profilePhoto = useSelector((s: AppState) => s.user?.currentUser?.profilePhoto)
    const [image, setImage] = React.useState<File | null>(null);

    const createPost = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const postData = new FormData();
        postData.set("body", body);
        postData.set("image", image || '');
        onCreatePost(postData);
        setBody('');
        setImage(null);
    }
    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        if (file) {
            setImage(file);
        }
    }

    return (
        <form action="" className="createPost" encType="multipart/formdata" onSubmit={createPost}>
            {error && <p className="createPost__error-message">{error}</p>}
            <div className="createPost__top">
                <ProfileImage image={profilePhoto} />
                <textarea name="body" id="body" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Partagez avec nous votre réflexion"></textarea>
            </div>
            <div className="createPost__bottom">
                <span></span>
                <div className="createPost__actions">
                    <label htmlFor="image"><SlPicture /></label>
                    <input type="file" onChange={handleFile} name="image" id="image" />
                    <button type="submit">Post</button>
                </div>
            </div>
        </form>
    )
}

export default CreatePost;
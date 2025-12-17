import React from 'react'
import { useSelector } from 'react-redux';
import type { AppState } from '../types/index.types';
import axios from 'axios';
import CreatePost from '../components/CreatePost';
import Feeds from '../components/Feeds';
import type { Post } from '../types/post.types';

const Home = () => {

  const [posts, setPosts] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string>("");
  const token = useSelector((s: AppState) => s.user?.currentUser?.accessToken);


  const createPost = async (data: Post) => {
    setError("");
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/posts`, data, {
        withCredentials: true
      });
      const newPost = response?.data ;
      setPosts([newPost, ...posts]);
    } catch (error) {
      setError(error?.response?.data?.message || "Something went wrong");
    }
  }

  const getPosts = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/posts`, {
        withCredentials: true
      });
      const posts = response?.data;
      setPosts(posts);
    } catch (error) {
      setError(error?.response?.data?.message || "Something went wrong");
    }
  }

  React.useEffect(() => {
    getPosts();
  }, [setPosts]);

  return (
    <div>
<section className="mainArea">
    <CreatePost onCreatePost={createPost} error={error}/>
    <Feeds posts={posts} onSetPosts={setPosts}/>
</section>
    </div>
  )
}

export default Home
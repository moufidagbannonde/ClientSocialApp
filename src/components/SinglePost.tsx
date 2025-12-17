import React from 'react'
import { useParams } from 'react-router-dom'
import ProfileImage from '../components/ProfileImage';
import axios from 'axios';
import TimeAgo from 'react-timeago';
import LikeDislikePost from '../components/LikeDislikePost';
import { IoMdSend, IoMdShare } from 'react-icons/io';
import { FaRegCommentDots } from 'react-icons/fa';
import BookmarksPost from '../components/BookmarksPost';
import PostComment from '../components/PostComment';

const SinglePost = () => {
  const { id } = useParams();
 
  const [post, setPost] = React.useState(null);
  const [comments, setComments] = React.useState([]);
  const [comment, setComment] = React.useState<string>("");



  React.useEffect(() => {
    const getPost = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/posts/${id}`,
          { withCredentials: true }
        );

        setPost(response?.data);

      } catch (error) {
        console.log(error);
      }
    }
    getPost();
  }, []);

  const deleteComment = async (commentId: string) => {
    try {
      const reponse = await axios.delete(
        `${import.meta.env.VITE_API_URL}/comments/${commentId}`
      );
      setComments(comments?.filter(c => c?._id != commentId))
    } catch (error) {
      console.log(error);
    }
  }

  const createComment = async () => {

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/comments/${id}`,
        { comment },
        { withCredentials: true }
      );
      const newComment = response?.data;
      setComments([newComment, ...comments]);
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <section className='singePost'>
      <header className='feed__header'>
        <ProfileImage image={post?.creator?.profilePhoto} />
        <div className='feed__header-details'>
          <h4>{post?.creator?.fullName}</h4>
          <small><TimeAgo date={post?.createdAt} /></small>
        </div>
      </header>
      <div className="feed__body">
        <p>{post?.body}</p>
        <div className="feed__images">
          <img src={post?.image} alt="" />
        </div>
      </div>
      <footer className='feed__footer'>
        <div>
          {post?.likes && <LikeDislikePost post={post} />}
          <button className='feed__footer-comments'><FaRegCommentDots /></button>
          <button className='feed__footer-share'><IoMdShare /></button>
        </div>
        <BookmarksPost post={post} />
      </footer>

      <ul className='singlePost__comments'>
        <form className='singlePost__comments-form' onSubmit={createComment}>
          <textarea
            placeholder='Entrez votre commentaire...'
            onChange={e => setComment(e.target.value)}
          >{comment}</textarea>
          <button
            type="submit"
            className='singlePost__comments-btn'
          ><IoMdSend /></button>
        </form>
        {
          post?.comments?.map(comment => <PostComment
            key={comment?._id}
            comment={comment}
            onDeleteComment={deleteComment}
          />)
        }
      </ul>
    </section>
  )
}

export default SinglePost
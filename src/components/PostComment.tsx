import React from 'react'
import type { AppState } from '../types/app-state.types'
import TimeAgo from 'react-timeago';
import { FaRegTrashAlt } from 'react-icons/fa';
import { useSelector } from 'react-redux';

// interface PostCommentProps {

// }


const PostComment = ({comment, onDeleteComment}) => {
    const userId = useSelector((state: AppState) => state?.user?.currentUser?.user?._id);

    const deleteComment = () => {
        onDeleteComment(comment?._id);
    }
    console.log(comment)
  return (
    <li className='singlePost__comment'>
        <div className='singlePost__comment-wrapper'>
            <div className='singlePost__comment-author'>
                    <img src={comment?.creator?.creatorPhoto} alt="" />
            </div>
            <div className="singlePost__comment-body">
                <div>
                    <h5>{comment?.creator?.creatorName}</h5>
                    <small><TimeAgo date={comment?.createdAt}/></small>
                </div>
                <p>{comment?.comment}</p>
            </div>
        </div>
        {userId == comment?.creator?.creatorId && 
        <button className='singlePost__comment-delete-btn' onClick={deleteComment} ><FaRegTrashAlt /></button>
        }
    </li>
  )
}

export default PostComment
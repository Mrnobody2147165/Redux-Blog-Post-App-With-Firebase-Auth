import React, { useEffect } from 'react'
import "./EditPost.css";
import Navbar from '../Navbar/Navbar';
import { useSelector , useDispatch } from 'react-redux';
import { EditPost } from '../../Features/Post/PostSlice';
import { useNavigate } from 'react-router';

const UpdatePost = () => {
   const post = useSelector((state) => state.post.posts);
   console.log(post);
   const postId = window.location.pathname.split('/').pop();
   const currentPost = post.find((p) => p.id === postId);
   const dispatch = useDispatch();
   const navigate = useNavigate();
   
   const [title , setTitle] = React.useState(currentPost ? currentPost.title : '');
   const [content , setContent] = React.useState(currentPost ? currentPost.content : '');

   if(!currentPost) {
     return <div>Post not found</div>;
   }
    
   const handleEdit = (e) => {
    e.preventDefault();
    dispatch(EditPost({ title, content, id: currentPost.id }));
    navigate('/');
  }
  const handleCancel = (e) => {
    e.preventDefault();
    navigate('/');
  }

  return (
    <>
      <Navbar />
      <h1>Edit Post</h1>
      <div>
        <form className="form-wrapper">
          <label className="label"> Edit Post Title</label>
          <input  type="text" value={title} onChange={(e) => setTitle(e.target.value)}></input>
          <label className="label">Edit Post Content</label>
          <textarea placeholder="Only 450 words" maxLength='450' className='text-area' type="text" value={content} onChange={(e) => setContent(e.target.value)}></textarea>
          <div className='btn-wrapper'>
            <button className="post-btn" onClick={handleEdit}>Update</button>
          <button onClick={handleCancel} className="post-btn" >Cancel</button>
          </div>
        </form>
      </div>
    </>
  )
}

export default UpdatePost
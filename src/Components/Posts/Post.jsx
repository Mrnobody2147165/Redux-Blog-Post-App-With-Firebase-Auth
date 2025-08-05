import React from "react";
import "./Post.css";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import {
  setLikes,
  setDislikes,
  removePost,
  EditPost,
} from "../../Features/Post/PostSlice.jsx";
import { NavLink } from 'react-router';
import { auth } from "../../Authentication/firebase.js";

const Post = () => {
  const theme = useSelector(state => state.theme.value);
  const data = useSelector((state) => state.post.posts);
  const dispatch = useDispatch();

  const Id = auth.currentUser ? auth.currentUser.uid : '';
  const admin = auth.currentUser ? auth.currentUser.email : '';

  const handleEdit = (post) => {
    const updatedPost = {
      id: post.id,
      title: post.title,
      content: post.content,
      author: post.author,
    };
    dispatch(EditPost(updatedPost));
  };

  return (
    <div className="post-container">
      {data.map((post) => (
        <div id={theme === 'dark' ? 'darkPost' : 'lightPost'} key={post.id} className="post">
          <h2 className="post-title">{post.title}</h2>
          <p className="post-content">{post.content}</p>
          <span className="post-author">{post.author}</span>
          <div className="btn-wrapper">
            <div className="post-reactions">
              <button
                className="reaction-btn"
                onClick={() => dispatch(setLikes(post.id))}
              >
                👍 {post.reactions.likes}
              </button>
              <button
                className="reaction-btn"
                onClick={() => dispatch(setDislikes(post.id))}
              >
                👎 {post.reactions.dislikes}
              </button>
            </div>
            {post.authorID === Id || admin === 'admin@gmail.com' ? <div>
              <button
                className="delete-btn"
                onClick={() => dispatch(removePost(post.id))}
              >
                Delete
              </button>
              <NavLink to={`/edit/${post.id}`} className="edit-btn" onClick={() => handleEdit(post)}>Edit</NavLink>
            </div> : null}
            
          </div>
        </div>
      ))}
    </div>
  );
};

export default Post;

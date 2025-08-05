import React from "react";
import "./CreatePost.css";
import Navbar from "../Navbar/Navbar";
import { useDispatch } from "react-redux";
import { addPost } from "../../Features/Post/PostSlice";
import { useNavigate } from "react-router";
import { auth } from "../../Authentication/firebase";

const CreatePost = () => {
  const [content, setContent] = React.useState("");
  const [title, setTitle] = React.useState("");
  const [author, setAuthor] = React.useState("Unknown Author");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authorId = auth.currentUser.uid;

  const handleContent = (e) => {
    setContent(e.target.value);
  };

  const handleTitle = (e) => {
    setTitle(e.target.value);
  };

  const handleAuthor = (e) => {
    setAuthor(e.target.value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && content) {
      dispatch(addPost({ title, content, author , authorId: authorId }));
      setAuthor("");
      setContent("");
      setTitle("");
      navigate("/");
    } else {
      alert("Field is empty !");
    }
  };

  return (
    <>
      <Navbar />
      <h1>Create a New Post</h1>
      <div>
        <form className="form-wrapper">
          <label className="label">Enter Post Title</label>
          <input onChange={handleTitle} type="text"></input>
          <label className="label">Enter Post Content</label>
          <textarea
            placeholder="Only 450 words"
            maxLength="450"
            className="text-area"
            onChange={handleContent}
            type="text"
          ></textarea>
          <label className="label">Enter the Author Name</label>
          <input onChange={handleAuthor} type="text"></input>
          <button className="post-btn" onClick={handleSubmit}>
            Post
          </button>
        </form>
      </div>
    </>
  );
};

export default CreatePost;

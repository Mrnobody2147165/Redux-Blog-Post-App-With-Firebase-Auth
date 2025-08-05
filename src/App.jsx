import "./App.css";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Post from "./Components/Posts/Post.jsx";
import { useDispatch, useSelector } from "react-redux";
import { removeAll } from "./Features/Post/PostSlice.jsx";
import { toggleTheme } from "./Features/Theme/ThemeSlice.jsx";
import { useEffect } from "react";
import { auth } from "./Authentication/firebase.js"; 

function App() {
  const admin = auth.currentUser ? auth.currentUser.email : '' ;
  const dispatch = useDispatch();

  const handleDeleteAll = () => {
    dispatch(removeAll());
  };

  return (
    <>
      <Navbar />
      <div className="post_wrapper">
        <div className="header">
          <h1>Posts:</h1>
          {admin === 'admin@gmail.com' ? <button className="delete-all" onClick={handleDeleteAll}>Delete All</button> : ''}
        </div>
        <Post />
      </div>
    </>
  );
}

export default App;

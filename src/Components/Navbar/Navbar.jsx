import React from "react";
import "./NavBar.css";
import { NavLink } from "react-router";
import { toggleTheme } from "../../Features/Theme/ThemeSlice";
import { useDispatch, useSelector } from "react-redux";
import { auth } from "../../Authentication/firebase";
import { signOut } from "firebase/auth";

const Navbar = () => {
  const theme = useSelector((state) => state.theme.value);

  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(toggleTheme());
  };

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <div id={theme === "dark" ? "dark" : "light"} className="wrapper">
      <h1>Redux Blog App</h1>
      <div className="Btn-wrapper">
        {theme === "dark" ? (
          <button className="theme_toggler" onClick={handleClick}>
            ☀️
          </button>
        ) : (
          <button className="theme_toggler" onClick={handleClick}>
            🌑
          </button>
        )}
        <NavLink className="nav-link" to="/">
          Home
        </NavLink>
        {auth.currentUser === null ? (
          <>
            <NavLink className="nav-link" to="/Login">
              Login
            </NavLink>
            <NavLink className="nav-link" to="/Signup">
              Signup
            </NavLink>
          </>
        ) : (
          <>
            <NavLink className="nav-link" to="/CreatePost">
              Post
            </NavLink>
            <NavLink onClick={handleLogout} className="nav-link" to="/Login">
              Log Out
            </NavLink>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;

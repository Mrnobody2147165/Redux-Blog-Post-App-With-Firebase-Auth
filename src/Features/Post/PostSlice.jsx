import { createSlice, nanoid } from "@reduxjs/toolkit";



const post = localStorage.getItem("posts")
  ? JSON.parse(localStorage.getItem("posts"))
  : [];
const loading = localStorage.getItem("loading")
  ? JSON.parse(localStorage.getItem("loading"))
  : [];
const error = localStorage.getItem("error")
  ? JSON.parse(localStorage.getItem("error"))
  : [];

const initialState = {
  posts: post,
  loading: loading,
  error: error,
};

const PostSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    addPost: (state, action) => {
      state.posts.push({
        id: nanoid(),
        title: action.payload.title,
        content: action.payload.content,
        author: action.payload.author,
        authorID:action.payload.authorId,
        reactions: { likes: 0, dislikes: 0 },
      });
      localStorage.setItem("posts", JSON.stringify(state.posts));
      state.loading = false;
    },

    removePost: (state, action) => {
      const posts = localStorage.getItem("posts")
        ? JSON.parse(localStorage.getItem("posts"))
        : [];

      state.posts = posts.filter((post) => post.id !== action.payload);
      state.loading = false;
      localStorage.setItem("posts", JSON.stringify(state.posts));
    },
    EditPost: (state, action) => {
      const { title, content, id } = action.payload;
      const existingPost = state.posts.find((post) => post.id === id);
      if (existingPost) {
        existingPost.title = title;
        existingPost.content = content;
      }
      localStorage.setItem("posts", JSON.stringify(state.posts));
      state.loading = false;
    },
    setLikes: (state, action) => {
      const post = state.posts.find((post) => post.id === action.payload);
      if (post) {
        post.reactions.likes += 1;
      }
      state.loading = false;
      localStorage.setItem("posts", JSON.stringify(state.posts));
    },
    setDislikes: (state, action) => {
      const post = state.posts.find((post) => post.id === action.payload);
      if (post) {
        post.reactions.dislikes += 1;
      }
      state.loading = false;
      localStorage.setItem("posts", JSON.stringify(state.posts));
    },
    removeAll: (state, action) => {
      state.posts = [];
    },
  },
});

export const {
  addPost,
  removePost,
  EditPost,
  setLikes,
  setDislikes,
  removeAll,
} = PostSlice.actions;
export default PostSlice.reducer;

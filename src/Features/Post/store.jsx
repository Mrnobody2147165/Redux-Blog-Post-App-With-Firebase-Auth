import {configureStore} from '@reduxjs/toolkit'
import PostReducers from './PostSlice.jsx'
import ThemeReducers from '../Theme/ThemeSlice.jsx'

 const store = configureStore({
    reducer: {
        post: PostReducers,
        theme: ThemeReducers
    }
});


export default store;
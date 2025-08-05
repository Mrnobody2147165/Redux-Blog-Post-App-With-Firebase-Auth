import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router";
import store from "./Features/Post/store.jsx";
import { Provider } from "react-redux";
import Wrapper from "./Wrapper.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Wrapper />
      </BrowserRouter>
    </Provider>
  </StrictMode>
);

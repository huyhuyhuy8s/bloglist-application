import { createContext, useEffect, useReducer } from "react";
import blogService from "../services/blogs";
import commentService from "../services/comment";

const UserContext = createContext();

const userReducer = (state, action) => {
  switch (action.type) {
    case "SET_USER": {
      blogService.setToken(action.payload.token);
      commentService.setToken(action.payload.token);
      return action.payload;
    }
    case "CLEAR_USER":
      blogService.setToken(null);
      commentService.setToken(null);
      return null;
    default:
      return state;
  }
};

export const UserContextProvider = ({ children }) => {
  const [user, dispatch] = useReducer(userReducer, null);

  const setUser = (userData) => {
    dispatch({ type: "SET_USER", payload: userData });
  };

  const clearUser = () => {
    dispatch({ type: "CLEAR_USER" });
  };

  useEffect(() => {
    const loggedUser = window.localStorage.getItem("loggedBlogUser");
    if (loggedUser) {
      const user = JSON.parse(loggedUser);
      dispatch({ type: "SET_USER", payload: user });
    }
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        clearUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;

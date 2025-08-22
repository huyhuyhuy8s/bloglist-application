import { createContext, useReducer } from "react";

const NotificationContext = createContext();

const notificationReducer = (state, action) => {
  switch (action.type) {
    case "SET_NOTIFICATION":
      return {
        message: action.payload.message,
        type: action.payload.type || "error",
      };
    case "CLEAR_NOTIFICATION":
      return null;
    default:
      return state;
  }
};

export const NotificationContextProvider = ({ children }) => {
  const [notification, dispatch] = useReducer(notificationReducer, null);

  const setNotification = (message, type = "info", timeout = 5000) => {
    dispatch({
      type: "SET_NOTIFICATION",
      payload: { message, type },
    });

    setTimeout(() => {
      dispatch({ type: "CLEAR_NOTIFICATION" });
    }, timeout);
  };

  const clearNotification = () => {
    dispatch({ type: "CLEAR_NOTIFICATION" });
  };

  return (
    <NotificationContext.Provider
      value={{
        notification,
        setNotification,
        clearNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export default NotificationContext;

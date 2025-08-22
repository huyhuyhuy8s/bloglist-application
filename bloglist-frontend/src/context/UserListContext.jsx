import { createContext, useReducer } from "react";
import { useQueryClient, useMutation, useQuery } from "@tanstack/react-query";
import userService from "../services/users";
import { useNotification } from "../hooks/useNotification";

const UserListContext = createContext();

const userListReducer = (state, action) => {
  switch (action.type) {
    case "SET_USERS":
      return action.payload;
    case "ADD_USER":
      return [...state, action.payload];
    case "UPDATE_USER":
      return state.map((user) =>
        user.id === action.payload.id ? action.payload : user,
      );
    case "DELETE_USER":
      return state.filter((user) => user.id !== action.payload);
    default:
      return state;
  }
};

export const UserListContextProvider = ({ children }) => {
  const [, dispatch] = useReducer(userListReducer, []);
  const queryClient = useQueryClient();
  const { setNotification } = useNotification();

  const {
    data: userList = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const users = await userService.getAll();
      return users;
    },
  });

  const createUserMutation = useMutation({
    mutationFn: userService.create,
    onSuccess: (newUser) => {
      dispatch({ type: "ADD_USER", payload: newUser });
      queryClient.invalidateQueries(["users"]);
      setNotification(`Created a new user ${newUser.name}`, "success");
    },
    onError: (error) => {
      setNotification(
        `Error on creating user: ${error.response?.data?.error || error.message}`,
        "error",
      );
    },
  });
  const updateUserMutation = useMutation({
    mutationFn: userService.update,
    onSuccess: (updatedUser) => {
      dispatch({ type: "UPDATE_USER", payload: updatedUser });
      queryClient.invalidateQueries(["users"]);
      setNotification(`Updated user ${updatedUser.name}`, "success");
    },
    onError: (error) => {
      setNotification(
        `Error on updating user: ${error.response?.data?.error || error.message}`,
        "error",
      );
    },
  });
  const deleteUserMutation = useMutation({
    mutationFn: userService.remove,
    onSuccess: (id) => {
      dispatch({ type: "DELETE_USER", payload: id });
      queryClient.invalidateQueries(["users"]);
      setNotification("deleted a user", "success");
    },
    onError: (error) => {
      setNotification(
        `Error on deleting user: ${error.response?.data?.error || error.message}`,
        "error",
      );
    },
  });

  const value = {
    userList,
    isLoading,
    isError,
    createUserMutation,
    updateUserMutation,
    deleteUserMutation,
  };

  return (
    <UserListContext.Provider value={value}>
      {children}
    </UserListContext.Provider>
  );
};

export default UserListContext;

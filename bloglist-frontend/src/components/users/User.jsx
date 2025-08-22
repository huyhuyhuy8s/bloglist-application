import React from "react";
import { useParams } from "react-router-dom";
import { useUserList } from "../../hooks/useUserList";
import FailSafe from "../utils/FailSafe";

const User = () => {
  const { id } = useParams();
  const { userList, isLoading, isError } = useUserList();

  const user = userList.find((user) => user.id === id);

  return (
    <div>
      <FailSafe isLoading={isLoading} isError={isError} />
      {!user ? (
        <div>User not found</div>
      ) : (
        <div>
          <h2>{user.name}</h2>
          <h3>added blogs</h3>
          <ul>
            {user.blogs.map((blog, index) => (
              <li key={index}>{blog.title}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default User;

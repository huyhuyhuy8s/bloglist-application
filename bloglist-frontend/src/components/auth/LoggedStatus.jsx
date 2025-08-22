import React from "react";
import { useUser } from "../../hooks/useUser";
import blogService from "../../services/blogs";
import commentService from "../../services/comment";
import { useNotification } from "../../hooks/useNotification";
import { useNavigate } from "react-router-dom";
import { TabNav, Button, Text, Flex } from "@radix-ui/themes";

const LoggedStatus = () => {
  const navigate = useNavigate();
  const { user, clearUser } = useUser();
  const { setNotification } = useNotification();

  return (
    <TabNav.Link>
      <Flex gap="4" align="center">
        <Text>{user.name ?? "Guest"} logged in</Text>
        <Button
          variant="soft"
          onClick={() => {
            window.localStorage.removeItem("loggedBlogUser");
            blogService.setToken(null);
            commentService.setToken(null);
            clearUser();
            setNotification("Logged out successfully", "success");
            navigate("/login");
          }}
        >
          logout
        </Button>
      </Flex>
    </TabNav.Link>
  );
};

export default LoggedStatus;

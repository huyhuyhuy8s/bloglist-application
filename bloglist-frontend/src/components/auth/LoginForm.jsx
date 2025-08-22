import React from "react";
import { useUser } from "../../hooks/useUser";
import { useNotification } from "../../hooks/useNotification";
import loginService from "../../services/login";
import { useNavigate } from "react-router-dom";
import { Flex, TextField, Text, Button, Heading } from "@radix-ui/themes";

const LoginForm = () => {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const { setNotification } = useNotification();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const username = event.target.Username.value;
    const password = event.target.Password.value;

    try {
      const user = await loginService.login({ username, password });
      window.localStorage.setItem("loggedBlogUser", JSON.stringify(user));
      setUser(user);
      event.target.Username.value = "";
      event.target.Password.value = "";
      setNotification(`Welcome ${user.name}!`, "success");
      navigate("/");
    } catch (error) {
      setNotification("wrong credentials", "error");
      console.log(`Error in login form ${error}`);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Flex direction="column" gap="4">
        <Heading as="h2">log in to application</Heading>
        <label>
          <Text as="div" weight="bold">
            username
          </Text>
          <TextField.Root type="text" data-testid="username" name="Username" />
        </label>
        <label>
          <Text as="div" weight="bold">
            password
          </Text>
          <TextField.Root
            type="password"
            data-testid="password"
            name="Password"
          />
        </label>
        <Button variant="soft" type="submit">
          login
        </Button>
      </Flex>
    </form>
  );
};

export default LoginForm;

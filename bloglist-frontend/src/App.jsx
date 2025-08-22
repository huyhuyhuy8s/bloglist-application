import { Routes, Route, Navigate } from "react-router-dom";
import Notification from "./components/utils/Notification";
import Users from "./components/users/Users";
import User from "./components/users/User";
import BlogList from "./components/blogs/BlogList";
import LoginForm from "./components/auth/LoginForm";
import NotFound from "./components/utils/NotFound";
import Blog from "./components/blogs/Blog";
import { useNotification } from "./hooks/useNotification";
import { useUser } from "./hooks/useUser";
import Menu from "./components/utils/Menu";
import { Heading, Box, Container, Flex } from "@radix-ui/themes";

const App = () => {
  const { user } = useUser();
  const { notification } = useNotification();

  return (
    <Box>
      <Container pt="4">
        <Flex direction="column" gap="4">
          <Menu />
          {notification && <Notification />}
          <Heading as="2">blogs</Heading>
          <Routes>
            <Route
              path="/"
              element={!user ? <Navigate replace to="/login" /> : <BlogList />}
            />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:id" element={<User />} />
            <Route
              path="/login"
              element={user ? <Navigate replace to="/" /> : <LoginForm />}
            />
            <Route path="/blogs/:id" element={<Blog />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Flex>
      </Container>
    </Box>
  );
};

export default App;

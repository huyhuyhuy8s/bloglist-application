import ReactDOM from "react-dom/client";
import App from "./App";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { BlogContextProvider } from "./context/BlogContext";
import { NotificationContextProvider } from "./context/NotificationContext";
import { UserContextProvider } from "./context/UserContext";
import { UserListContextProvider } from "./context/UserListContext";
import { BrowserRouter as Router } from "react-router-dom";
import "@radix-ui/themes/styles.css";
import { Theme } from "@radix-ui/themes";

const container = document.getElementById("root");

if (!container)
  throw new Error(
    "Root element with ID 'root' was not found in the document. Ensure there is a corresponding HTML element with the ID 'root' in your HTML file.",
  );

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      refetchOnWindowFocus: false,
    },
  },
});

const root = ReactDOM.createRoot(container);

root.render(
  <QueryClientProvider client={queryClient}>
    <NotificationContextProvider>
      <UserListContextProvider>
        <UserContextProvider>
          <BlogContextProvider>
            <Router>
              <Theme className="dark">
                <App />
                <ReactQueryDevtools initialIsOpen={false} />
              </Theme>
            </Router>
          </BlogContextProvider>
        </UserContextProvider>
      </UserListContextProvider>
    </NotificationContextProvider>
  </QueryClientProvider>,
);

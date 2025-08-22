import React from "react";
import { useNotification } from "../../hooks/useNotification";
import { Callout } from "@radix-ui/themes";

const Notification = () => {
  const { notification } = useNotification();

  return (
    <Callout.Root color={notification.type === "error" ? "red" : "green"}>
      <Callout.Text>{notification.message}</Callout.Text>
    </Callout.Root>
  );
};

export default Notification;

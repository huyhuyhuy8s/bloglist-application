import React from "react";
import { Link } from "react-router-dom";
import LoggedStatus from "../auth/LoggedStatus";
import { useUser } from "../../hooks/useUser";
import { TabNav } from "@radix-ui/themes";

const Menu = () => {
  const { user } = useUser();

  return (
    <TabNav.Root>
      <TabNav.Link href={"/"}>blogs</TabNav.Link>
      <TabNav.Link href={"/users"}>users</TabNav.Link>
      {user && <LoggedStatus />}
    </TabNav.Root>
  );
};

export default Menu;

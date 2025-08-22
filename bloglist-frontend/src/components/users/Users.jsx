import React from "react";
import { useUserList } from "../../hooks/useUserList";
import FailSafe from "../utils/FailSafe";
import { Link, Table } from "@radix-ui/themes";

const Users = () => {
  const { userList, isLoading, isError } = useUserList();

  return (
    <div>
      <h2>Users</h2>
      <FailSafe isLoading={isLoading} isError={isError} />
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell>Author</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>blogs created</Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {userList.map((user, index) => (
            <Table.Row key={index}>
              <Table.RowHeaderCell>
                <Link href={`/users/${user.id}`}>{user.name}</Link>
              </Table.RowHeaderCell>
              <Table.Cell>{user.blogs.length}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </div>
  );
};

export default Users;

// import { Link } from "react-router-dom";
import { Link, Table } from "@radix-ui/themes";

const BlogListElement = ({ blog }) => {
  return (
    <Table.Row data-testid="blog-item">
      <Table.RowHeaderCell>
        <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
      </Table.RowHeaderCell>
      <Table.Cell>{blog.author}</Table.Cell>
    </Table.Row>
  );
};

export default BlogListElement;

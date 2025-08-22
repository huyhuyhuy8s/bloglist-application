import React from "react";
import { useBlog } from "../../hooks/useBlog";
import { useParams } from "react-router-dom";
import { Button, TextField, Flex } from "@radix-ui/themes";

const CommentForm = () => {
  const { addCommentMutation } = useBlog();
  const { id } = useParams();

  const handleSubmit = (event) => {
    event.preventDefault();
    const comment = event.target.comment.value;

    if (!comment.trim()) {
      return;
    }

    addCommentMutation.mutate({
      id,
      comment: { message: comment.trim() },
    });
    event.target.comment.value = "";
  };

  return (
    <form onSubmit={handleSubmit}>
      <Flex>
        <TextField.Root placeholder="comment" type="text" name="comment" />
        <Button variant="soft" type="submit">
          add comment
        </Button>
      </Flex>
    </form>
  );
};

export default CommentForm;

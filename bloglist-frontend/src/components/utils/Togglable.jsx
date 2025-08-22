import React, { useState } from "react";
import { Button, Flex } from "@radix-ui/themes";

const Togglable = (props) => {
  const [expanded, setExpanded] = useState(false);

  const expand = () => {
    setExpanded(!expanded);
  };

  const displayWhenCollapsed = { display: expanded ? "none" : "" };
  const displayWhenExpanded = { display: expanded ? "" : "none" };
  return (
    <div>
      <Flex direction="column" gap="4" style={displayWhenCollapsed}>
        <Button variant="soft" onClick={expand}>
          {props.titleLabel}
        </Button>
      </Flex>
      <Flex direction="column" gap="4" style={displayWhenExpanded}>
        {props.children}
        <Button variant="soft" onClick={expand}>
          cancel
        </Button>
      </Flex>
    </div>
  );
};

export default Togglable;

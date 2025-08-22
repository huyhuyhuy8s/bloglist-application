import React from "react";
import { Skeleton } from "@radix-ui/themes";

const FailSafe = ({ isLoading, isError }) => {
  if (isLoading) return <Skeleton width="200px" height="20px" />;
  if (isError) return <div>Error loading value</div>;
};

export default FailSafe;

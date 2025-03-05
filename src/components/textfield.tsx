import * as React from "react";

// import { cn } from "@/lib/utils";
import { Input } from "./ui/input";
import { useEffect, useState } from "react";

function TextField({
  type,
  value,
  onValueChange,
  onBlur,
  ...props
}: React.ComponentProps<typeof Input> & {
  type: "text" | "number";
  value: string;
  onValueChange: (value: string) => void;
}) {
  const [val, setVal] = useState(value);
  // 缓存val值，用于触发hook
  const [cache, setCache] = useState(value);

  useEffect(() => {
    setVal(value);
  }, [value, cache]);

  return (
    <Input
      {...props}
      value={val}
      onBlur={(e) => {
        onBlur?.(e);
        setCache(val == cache ? Math.random().toString() : val);
        onValueChange(val);
      }}
      onChange={(e) => setVal(e.target.value)}
    />
  );
}

export { TextField };

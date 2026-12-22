import { useState } from "react";

interface Props {
  heading?: string;
}

const Test = ({ heading = "Count" }: Props) => {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>
        {heading}: {count}
      </h1>
      <button onClick={() => setCount((oldVal) => oldVal + 1)}>Add</button>
    </>
  );
};

export default Test;

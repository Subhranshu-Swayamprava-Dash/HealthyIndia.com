import { useEffect, useRef } from "react";

const TypeText = ({ text, speed = 80, className }) => {
  const ref = useRef(null);

  useEffect(() => {
    let i = 0;
    ref.current.innerHTML = "";

    const interval = setInterval(() => {
      if (i < text.length) {
        ref.current.innerHTML += text.charAt(i);
        i++;
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <h2 ref={ref} className={className}></h2>;
};

export default TypeText;

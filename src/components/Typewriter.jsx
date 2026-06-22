import React, { useEffect, useState } from "react";

function TypeWriter() {
  const text = "Fahad Kamal";
  const [displayText, setDisplayText] = useState(text);
  const [isDeleting, setIsDeleting] = useState(true);

  useEffect(() => {
    const speed = isDeleting ? 100 : 150;

    const timeout = setTimeout(() => {
      if (isDeleting) {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
        }
      } else {
        if (displayText.length < text.length) {
          setDisplayText(text.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => {
            setIsDeleting(true);
          }, 1500);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting]);

 return (
<span className="inline-block w-[11ch] text-yellow-400 font-semibold text-xs sm:text-sm md:text-base text-left">
  {displayText}
  <span className="animate-pulse">|</span>
</span>
);
}

export default TypeWriter;

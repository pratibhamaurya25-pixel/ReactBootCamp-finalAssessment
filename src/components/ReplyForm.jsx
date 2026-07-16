import { useEffect, useRef } from "react";

function ReplyForm({onClose}) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();

    function handleEscape(event) {
       if(event.key === "Escape"){
               onClose();
       }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
       window.removeEventListener ("keydown", handleEscape);
    }
  }, [onClose]);

  return (
    <div>
      <h2>Reply</h2>

      <input ref={inputRef} placeholder="Write your reply..." />

      <br />
      <br />

      <button>Send</button>
    </div>
  );
}

export default ReplyForm;

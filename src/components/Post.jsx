import { useState } from "react";

import Modal from "./Modal";
import ReplyForm from "./ReplyForm";

function Post({ post }) {
  const [open, setOpen] = useState(false);
  return (
    <>
    <div className="post-card">
      <h3>{post.title}</h3>

      <p>{post.body}</p>

      <button onClick={() => setOpen(true)}>Reply</button>
    </div>

    {open && (
        <Modal onClose={() => setOpen(false)}>
          <ReplyForm onClose={() => setOpen(false)}/>
        </Modal>
      )}
    </>
  );
}

export default Post;
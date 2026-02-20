import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Avatar,
  Button,
  TextField,
  Divider,
} from "@mui/material";

// Sample comment data
const initialComments = [
  {
    id: 1,
    author: "Alice",
    text: "This is the first comment",
    replies: [
      {
        id: 2,
        author: "Bob",
        text: "Reply to Alice",
        replies: [
          {
            id: 3,
            author: "Charlie",
            text: "Nested reply to Bob",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 4,
    author: "Dave",
    text: "Another top-level comment",
    replies: [],
  },
];

// Recursive Comment component
function Comment({ comment, addReply, depth = 0 }) {
  const [replying, setReplying] = useState(false);
  const [replyText, setReplyText] = useState("");

  const handleReply = () => {
    if (replyText.trim()) {
      addReply(comment.id, {
        id: Date.now(),
        author: "You",
        text: replyText,
        replies: [],
      });
      setReplyText("");
      setReplying(false);
    }
  };

  return (
    <Box sx={{ ml: depth * 3, mt: 2 }}>
      <Paper
        elevation={1}
        sx={{
          p: 2,
          display: "flex",
          gap: 2,
          borderRadius: "12px",
          backgroundColor: "#fafafa",
        }}
      >
        <Avatar>{comment.author[0]}</Avatar>
        <Box>
          <Typography variant="subtitle2" fontWeight="bold">
            {comment.author}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            {comment.text}
          </Typography>
          <Button
            size="small"
            onClick={() => setReplying(!replying)}
            sx={{ textTransform: "none" }}
          >
            Reply
          </Button>
          {replying && (
            <Box sx={{ mt: 1 }}>
              <TextField
                size="small"
                fullWidth
                placeholder="Write a reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
              />
              <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
                <Button variant="contained" size="small" onClick={handleReply}>
                  Post
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => setReplying(false)}
                >
                  Cancel
                </Button>
              </Box>
            </Box>
          )}
        </Box>
      </Paper>

      {/* Render replies recursively */}
      {comment.replies.map((reply) => (
        <Comment
          key={reply.id}
          comment={reply}
          addReply={addReply}
          depth={depth + 1}
        />
      ))}
    </Box>
  );
}

export default function NestedComments() {
  const [comments, setComments] = useState(initialComments);

  const addReply = (parentId, newReply) => {
    const addReplyRecursive = (commentsList) =>
      commentsList.map((c) => {
        if (c.id === parentId) {
          return { ...c, replies: [...c.replies, newReply] };
        }
        return { ...c, replies: addReplyRecursive(c.replies) };
      });

    setComments((prev) => addReplyRecursive(prev));
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Comments
      </Typography>
      <Divider />
      {comments.map((comment) => (
        <Comment key={comment.id} comment={comment} addReply={addReply} />
      ))}
    </Box>
  );
}

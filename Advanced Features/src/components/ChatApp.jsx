import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Divider,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

export default function ChatApp() {
  const [messages, setMessages] = useState([
    { id: 1, sender: "System", text: "Welcome to Chat!" },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  //auto scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behaviour: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: "You",
      text: input.trim(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput("");

    //simulate a reply from bot
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: "Bot",
          text: "Got your message" + newMessage.text,
        },
      ]);
    }, 1000);
  };

  return (
    <Paper
      elevation={3}
      sx={{
        maxWidth: 600,
        margin: "auto",
        display: "flex",
        flexDirection: "column",
        height: "70vh",
      }}
    >
      {/* Header */}
      <Box sx={{ p: 2, bgcolor: "primary.main", color: "white" }}>
        <Typography variant="h6">Chat Application</Typography>
      </Box>
      {/* Messages */}
      <Box sx={{ flexGrow: 1, overflowY: "auto", p: 2, bgcolor: "#f9f9f9" }}>
        <List>
          {messages.map((message) => (
            <React.Fragment key={message.id}>
              <ListItem
                sx={{
                  justifyContent:
                    message.sender === "You" ? "flex-end" : "flex-start",
                }}
              >
                <Paper
                  sx={{
                    p: 1.5,
                    maxWidth: "70%",
                    bgcolor:
                      message.sender === "You" ? "primary.light" : "grey.300",
                  }}
                >
                  <ListItemText
                    primary={message.text}
                    secondary={message.sender}
                    sx={{
                      textAlign: message.sender === "You" ? "right" : "left",
                    }}
                  />
                </Paper>
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      </Box>
      {/* Input */}
      <Box sx={{ display: "flex", p: 2 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <IconButton color="primary" onClick={handleSend} sx={{ ml: 1 }}>
          <SendIcon />
        </IconButton>
      </Box>
    </Paper>
  );
}

import React, { useState } from "react";
import { Box, Paper, List, ListItem, ListItemText } from "@mui/material";

const initialItems = [
  { id: "1", content: "Learn ReactJS" },
  { id: "2", content: "Practice Material UI" },
  { id: "3", content: "Build UI Widgets" },
  { id: "4", content: "Experiment with Drag & Drop" },
  { id: "5", content: "Create Beautiful Components" },
];

export default function SimpleDragDropList() {
  const [items, setItems] = useState(initialItems);
  const [draggedItemIndex, setDraggedItemIndex] = useState(null);

  const handleDragStart = (index) => {
    setDraggedItemIndex(index);
  };

  const handleDragOver = (event, index) => {
    event.preventDefault();
    // Optional: highlight drop target
  };

  const handleDrop = (index) => {
    if (draggedItemIndex === null) return;

    const updatedItems = [...items];
    const [removed] = updatedItems.splice(draggedItemIndex, 1);
    updatedItems.splice(index, 0, removed);

    setItems(updatedItems);
    setDraggedItemIndex(null);
  };

  return (
    <Box
      sx={{
        width: 400,
        margin: "auto",
        mt: 5,
        p: 2,
      }}
    >
      <Paper elevation={4} sx={{ borderRadius: 3, p: 2 }}>
        <List sx={{ bgcolor: "background.paper", borderRadius: 2 }}>
          {items.map((item, index) => (
            <ListItem
              key={item.id}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={() => handleDrop(index)}
              sx={{
                mb: 1,
                borderRadius: 2,
                bgcolor:
                  draggedItemIndex === index ? "primary.light" : "grey.100",
                boxShadow:
                  draggedItemIndex === index
                    ? "0px 4px 12px rgba(0,0,0,0.2)"
                    : "none",
                transition: "background-color 0.3s ease",
                cursor: "grab",
              }}
            >
              <ListItemText
                primary={item.content}
                sx={{ fontWeight: "bold" }}
              />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
}

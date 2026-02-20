import { useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import {
  List,
  ListItem,
  ListItemText,
  CircularProgress,
  Paper,
  Typography,
} from "@mui/material";

const generateItems = (count, start = 0) =>
  Array.from({ length: count }, (_, i) => `Item #${i + start + 1}`);

export default function InfiniteScrollList() {
  const [items, setItems] = useState(generateItems(10));
  const [hasMore, setHasMore] = useState(true);

  const fetchMoreData = () => {
    if (items.length >= 100) {
      setHasMore(false);
      return;
    }
    //Simulate async fetch
    setTimeout(() => {
      setItems((prev) => [...prev, ...generateItems(10, prev.length)]);
    }, 2000);
  };

  return (
    <Paper
      elevation={3}
      style={{
        margin: "2rem auto",
        padding: "1rem",
        maxWidth: "500px",
        backgroundColor: "#f9f9f9",
        borderRadius: "12px",
      }}
    >
      <Typography variant="h5" gutterBottom align="center">
        Infinite Scroll list
      </Typography>
      <InfiniteScroll
        dataLength={items.length}
        next={fetchMoreData}
        hasMore={hasMore}
        loader={
          <div style={{ textAlign: "center", padding: "1rem" }}>
            <CircularProgress />
          </div>
        }
        endMessage={
          <Typography
            variant="body2"
            color="textSecondary"
            align="center"
            style={{ marginTop: "1rem" }}
          >
            Yay! you have seen it all🎉🥳
          </Typography>
        }
      >
        <List>
          {items.map((item, index) => (
            <ListItem
              key={index}
              divider
              sx={{
                backgroundColor: index % 2 === 0 ? "#ffffff" : "#aeaeaeff",
                borderRadius: "8px",
                marginBottom: "0.5rem",
              }}
            >
              <ListItemText primary={item} />
            </ListItem>
          ))}
        </List>
      </InfiniteScroll>
    </Paper>
  );
}

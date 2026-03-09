import React, { useState, useEffect } from "react";
import {
  TextField,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
  Paper,
  Typography,
} from "@mui/material";

// Utility: debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

export default function DebouncedSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Debounced query value
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        // Example: GitHub users search API
        const response = await fetch(
          `https://api.github.com/search/users?q=${debouncedQuery}`,
        );
        const data = await response.json();
        setResults(data.items || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [debouncedQuery]);

  return (
    <Paper sx={{ width: "80%", margin: "20px auto", padding: "20px" }}>
      <Typography variant="h5" gutterBottom>
        Debounced Search (GitHub Users)
      </Typography>
      <TextField
        fullWidth
        label="Search users"
        variant="outlined"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        sx={{ marginBottom: 2 }}
      />

      {loading && <CircularProgress size={24} />}

      <List>
        {results.map((user) => (
          <ListItem key={user.id} divider>
            <ListItemText primary={user.login} secondary={user.html_url} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}

import { useEffect, useState } from "react";
import {
  Card,
  Grid,
  Typography,
  Container,
  CardContent,
  CircularProgress,
  TextField,
  Button,
} from "@mui/material";

export default function GithubRepos() {
  const [repos, setRepos] = useState([]);
  const [username, setUsername] = useState("facebook");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRepos = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://api.github.com/users/${username}/repos`,
      );
      if (!response.ok) {
        throw new Error("User not found or api error");
      }
      const data = await response.json();
      setRepos(data);
    } catch (error) {
      setError(error.message);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, []);
  return (
    <Container sx={{ marginTop: 4 }}>
      <Typography gutterBottom variant="h4">
        Github Repositories
      </Typography>
      <Grid container spacing={2} alignItems="center" sx={{ marginBottom: 3 }}>
        <Grid>
          <TextField
            label="Github Username"
            variant="outlined"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </Grid>
        <Grid>
          <Button variant="contained" onClick={fetchRepos}>
            Fetch Repos
          </Button>
        </Grid>
      </Grid>
      {loading && <CircularProgress />}
      {error && <Typography color="error">{error}</Typography>}
      <Grid container spacing={2}>
        {repos.map((repo) => (
          <Grid item xs={12} sm={6} md={4} key={repo.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{repo.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {repo.description || "No Description"}
                </Typography>
                <Typography variant="caption" display="block">
                  ⭐ {repo.stargazers_count} | 🍴{repo.forks_count}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

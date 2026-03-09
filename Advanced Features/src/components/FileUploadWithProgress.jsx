import React, { useState } from "react";
import {
  Box,
  Button,
  LinearProgress,
  Typography,
  Paper,
  IconButton,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Delete";

const FileUploadWithProgress = () => {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setProgress(0);
  };

  const handleUpload = () => {
    if (!file) return;
    setUploading(true);
    setProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleRemove = () => {
    setFile(null);
    setProgress(0);
    setUploading(false);
  };

  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        maxWidth: 400,
        margin: "auto",
        textAlign: "center",
      }}
    >
      <Typography variant="h6" gutterBottom>
        File Upload with Progress
      </Typography>

      <Box sx={{ mb: 2 }}>
        <Button
          variant="contained"
          component="label"
          startIcon={<CloudUploadIcon />}
        >
          Select File
          <input type="file" hidden onChange={handleFileChange} />
        </Button>
      </Box>

      {file && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="body1">{file.name}</Typography>

          <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{ flexGrow: 1, mr: 2 }}
            />
            <Typography variant="body2">{progress}%</Typography>
          </Box>

          <Box sx={{ mt: 2, display: "flex", justifyContent: "center" }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleUpload}
              disabled={uploading || progress === 100}
              sx={{ mr: 1 }}
            >
              {progress === 100 ? "Uploaded" : "Upload"}
            </Button>
            <IconButton color="error" onClick={handleRemove}>
              <DeleteIcon />
            </IconButton>
          </Box>
        </Box>
      )}
    </Paper>
  );
};

export default FileUploadWithProgress;

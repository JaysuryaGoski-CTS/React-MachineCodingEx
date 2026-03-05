import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
  Button,
  Typography,
  Slide,
  IconButton,
  Box,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import InfoIcon from "@mui/icons-material/Info";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function Modal() {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Box sx={{ textAlign: "center", mt: 5 }}>
      <Button
        variant="contained"
        color="primary"
        onClick={handleOpen}
        sx={{
          borderRadius: "20px",
          px: 4,
          py: 1.5,
          fontWeight: "bold",
          boxShadow: 3,
        }}
      >
        Open Complex Modal
      </Button>
      <Dialog
        open={open}
        slots={{ transition: Transition }}
        keepMounted
        onClose={handleClose}
        fullWidth
        maxWidth="md"
        slotProps={{
          paper: {
            sx: {
              borderRadius: 4,
              background: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
              boxShadow: "0px 8px 24px rgba(0,0,0,0.2)",
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontWeight: "bold",
            fontSize: "1.5rem",
            color: "primary.main",
          }}
        >
          <Box display="flex" alignItems="center" gap={1}>
            <InfoIcon color="primary" />
            Complex and Beautiful Modal
          </Box>
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ py: 3 }}>
          <Typography variant="body1" mb={2}>
            This modal demonstrates advanced styling with Material UI v7,
            including gradients, rounded corners, transitions, and custom
            actions. You can use it as a template for building elegant UI
            widgets.
          </Typography>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
              justifyContent: "center",
              mt: 2,
            }}
          >
            <Button variant="outlined" color="secondary">
              Secondary Action
            </Button>
            <Button variant="contained" color="success">
              Confirm
            </Button>
          </Box>
        </DialogContent>
        <Divider />
        <DialogActions sx={{ py: 2, px: 3 }}>
          <Button onClick={handleClose} color="error" variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={handleClose}
            color="primary"
            variant="contained"
            sx={{ borderRadius: "30px", px: 3 }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

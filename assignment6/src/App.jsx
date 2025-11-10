import React from "react";
import { Button, TextField, Typography, Card, CardContent, Grid } from "@mui/material";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h3" gutterBottom>MUI Components Demo</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5">Login Form</Typography>
              <TextField label="Username" variant="outlined" fullWidth margin="normal" />
              <TextField label="Password" variant="outlined" type="password" fullWidth margin="normal" />
              <Button variant="contained" color="primary">Login</Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5">Action Buttons</Typography>
              <Button variant="contained" color="secondary" style={{ margin: "5px" }}>Save</Button>
              <Button variant="outlined" color="error" style={{ margin: "5px" }}>Delete</Button>
              <Button variant="text" color="success" style={{ margin: "5px" }}>Cancel</Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </div>
  );
}

export default App;

import React, { useState } from "react";
import { 
  Button, 
  TextField, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Snackbar
} from "@mui/material";

export default function App() {
  // For Dialog
  const [openDialog, setOpenDialog] = useState(false);
  
  // For Snackbar
  const [openSnack, setOpenSnack] = useState(false);

  return (
    <div style={{ padding: 20, textAlign: "center" }}>
      <h2>🌟 Material UI Components Demo 🌟</h2>

      {/* Button */}
      <Button variant="contained" color="primary" onClick={() => alert("Button Clicked!")}>
        Click Me
      </Button>

      <br /><br />

      {/* TextField */}
      <TextField label="Enter Name" variant="outlined" />

      <br /><br />

      {/* Table */}
      <TableContainer component={Paper} style={{ maxWidth: 400, margin: "auto" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Age</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>Varad</TableCell>
              <TableCell>22</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>React Learner</TableCell>
              <TableCell>21</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <br /><br />

      {/* Dialog */}
      <Button variant="contained" color="secondary" onClick={() => setOpenDialog(true)}>
        Open Dialog
      </Button>
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Dialog Box</DialogTitle>
        <DialogContent>This is a simple dialog box example.</DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      <br /><br />

      {/* Snackbar */}
      <Button variant="outlined" onClick={() => setOpenSnack(true)}>
        Show Snackbar
      </Button>
      <Snackbar
        open={openSnack}
        autoHideDuration={3000}
        message="This is a Snackbar message!"
        onClose={() => setOpenSnack(false)}
      />
    </div>
  );
}

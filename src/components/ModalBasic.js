import * as React from 'react';
import { Box, Button, Typography, Modal } from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  borderRadius: 2,
  p: 4,
};

export default function ModalBasic({ open, handleClose, row }) {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <Box sx={style}>
        {row ? (
          <>
            <Typography id="modal-title" variant="h6" component="h2" sx={{fontWeight:600}}>
              Order Details
            </Typography>

            {/* Map over the keys of the row */}
            {Object.entries(row).map(([key, value]) => (
              <Typography key={key} sx={{ mt: 1 }}>
                <b>{key.charAt(0).toUpperCase() + key.slice(1)}:</b> {value}
              </Typography>
            ))}

            <Box sx={{ mt: 3, textAlign: 'right' }}>
              <Button onClick={handleClose} variant="contained">
                Close
              </Button>
            </Box>
          </>
        ) : (
          <Typography>No data selected</Typography>
        )}
      </Box>
    </Modal>
  );
}

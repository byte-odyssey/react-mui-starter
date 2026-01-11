import { useState } from 'react';
import { Box, Button, Container, Typography, Snackbar, Alert } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { getGreeting } from './api/greeting';

function App() {
  const [open, setOpen] = useState(false);

  const { data, refetch } = useQuery({
    queryKey: ['greeting'],
    queryFn: getGreeting,
    enabled: false,
  });

  const handleClick = async () => {
    const result = await refetch();
    if (result.isSuccess) {
      setOpen(true);
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          gap: 3,
        }}
      >
        <Typography variant="h3" component="h1" gutterBottom>
          Hello World
        </Typography>
        <Button variant="contained" color="primary" size="large" onClick={handleClick}>
          Hello World
        </Button>
        <Snackbar
          open={open}
          autoHideDuration={3000}
          onClose={handleClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
            {data || "Let's go!"}
          </Alert>
        </Snackbar>
      </Box>
    </Container>
  );
}

export default App;

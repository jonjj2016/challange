import { Outlet } from 'react-router-dom';
import { Alert,  Snackbar } from '@mui/material';
import {Box} from '../../../../packages/src';

// import { Nav } from 'components/nav';
import { useSnackbarStore } from '../stores/use-snackbar-store';

export default function AppLayout() {
  const isOpen = useSnackbarStore((s) => s.isOpen);
  const message = useSnackbarStore((s) => s.message);
  const severity = useSnackbarStore((s) => s.severity);
  const hide = useSnackbarStore((s) => s.hide);

  return (
    <Box sx={
      {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh'
       }
    } >
      {/* <Nav /> */}
      <Box sx={{
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        overflow: 'auto'
      }} >
        <Outlet />
      </Box>
      <Snackbar
        open={isOpen}
        autoHideDuration={4000}
        onClose={hide}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={hide} severity={severity} variant="filled">
          {message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

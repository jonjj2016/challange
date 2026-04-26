import { CssBaseline, ThemeProvider } from '@mui/material';
import { theme } from '../lib/theme';
import {Box, Spinner} from '../../../../packages/src';
import { Suspense } from 'react';
import type { ComponentProps } from '../types';


function PageLoader() {
  return (
    <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh' 
      }}>
      <Spinner />
    </Box>
  );
}

function S({ children }: ComponentProps) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}
const CustomThemeProvider = ({children}: ComponentProps) => {
  return (
    <ThemeProvider theme= {theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}

export default CustomThemeProvider
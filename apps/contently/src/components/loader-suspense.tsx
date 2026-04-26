import { Suspense } from "react";
import type { ComponentProps } from "../types";
import {Box, Spinner} from '../../../../packages/src';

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

export const  LoaderWithSuspense = ({ children }: ComponentProps)=> {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}


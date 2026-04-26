import {Box, Spinner} from '../../../../packages/src';

export const  Loader = () =>{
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


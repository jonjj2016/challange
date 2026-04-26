import styled from '@emotion/styled';
import { Box as MuiBox, BoxProps as MuiBoxProps } from '@mui/material';

// 1. Define custom variants for layout (Optional)
type BoxVariant = 'flex-center' | 'column-between' | 'default';

// 2. Extend the base BoxProps
export interface CustomBoxProps extends MuiBoxProps {
  variant?: BoxVariant;
}

// 3. Define the Styled component
// We use the 'shouldForwardProp' to ensure custom props don't pass to the DOM
const StyledBox = styled(MuiBox, {
  shouldForwardProp: (prop) => prop !== 'variant',
})<CustomBoxProps>(({ variant }) => ({
  // Default base styles
  display: 'block', 

  // Variant-specific styles
  ...(variant === 'flex-center' && {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  }),
  ...(variant === 'column-between' && {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  }),
}));

// 4. Component Implementation
export function Box({ variant = 'default', children, ...rest }: CustomBoxProps) {
  return (
    <StyledBox variant={variant} {...rest}>
      {children}
    </StyledBox>
  );
}
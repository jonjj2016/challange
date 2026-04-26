import { CircularProgress, CircularProgressProps } from '@mui/material';
import styled from '@emotion/styled';

// Custom interface for your project's spinner
export interface SpinnerProps extends CircularProgressProps {
  // Add project-specific custom props here if needed
}

// Styled wrapper for consistent sizing/spacing
const StyledSpinner = styled(CircularProgress)`
  color: ${({ color }) => (color ? 'inherit' : 'primary.main')};
`;

export function Spinner({ size = 24, ...rest }: SpinnerProps) {
  return <StyledSpinner size={size} {...rest} />;
}
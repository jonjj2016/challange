import CustomThemeProvider from './theme-provider';
import type { ComponentProps } from '../types';


const RootProvider = ({children}: ComponentProps) => {
  return (
      <CustomThemeProvider>
          {children}
    </CustomThemeProvider>
  )
}

export default RootProvider
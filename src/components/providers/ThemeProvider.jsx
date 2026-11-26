import { ThemeProvider as NextThemesProvider } from 'next-themes';

function ThemeProvider({ children }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      // disableTransitionOnChange 제거: 이 옵션이 켜져 있으면 토글 애니메이션까지 차단됩니다.
    >
      {children}
    </NextThemesProvider>
  );
}

export default ThemeProvider;
import { createContext, useContext, ReactElement } from 'react';

type Theme = 'light' | 'dark';

// Создаем контекст (по умолчанию 'light')
const ThemeContext = createContext<Theme>('light');

// 1. Провайдер
export function ThemeProvider(props: { theme: Theme; children: ReactElement }) {
    return (
        <ThemeContext.Provider value={props.theme}>
            {props.children}
        </ThemeContext.Provider>
    );
}

// 2. Хук для получения темы
export function useTheme(): Theme {
    return useContext(ThemeContext);
}

import { useState } from 'react';
import { data, IItem } from './data';
import { ThemeProvider, useTheme } from './Context'; // <-- Импортируем контекст
import './App.css';

type Theme = 'light' | 'dark';

export function App() {
    const [currentTheme, setCurrentTheme] = useState<Theme>('light');

    function changeTheme() {
        setCurrentTheme(currentTheme === 'light' ? 'dark' : 'light');
    }

    const className = `app app_${currentTheme}`;

    return (
        // Оборачиваем всё в ThemeProvider
        <ThemeProvider theme={currentTheme}>
            <div className={className}>
                <button onClick={changeTheme}>Toggle theme</button>
                {/* Больше не передаем theme в List! */}
                <List data={data} />
            </div>
        </ThemeProvider>
    );
}

// List больше не принимает theme через пропсы
function List(props: { data: IItem[] }) {
    return (
        <div>
            {props.data.map((item) => (
                <ListItem
                    key={item.id}
                    caption={item.name}
                    // theme={props.theme} <-- УБРАНО
                />
            ))}
        </div>
    );
}

// ListItem теперь сам берет тему из контекста
function ListItem(props: { caption: string }) {
    const theme = useTheme(); // <-- Получаем тему из контекста

    const className = `listItem listItem_${theme}`;
    return <div className={className}>{props.caption}</div>;
}

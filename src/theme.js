import { createTheme } from '@mui/material/styles';
import { createContext, useContext, useMemo, useState } from 'react';

export const ColorModeContext = createContext({ toggleColorMode: () => { } });

export const useColorMode = () => useContext(ColorModeContext);

export const getDesignTokens = (mode) => ({
    palette: {
        mode,
        ...(mode === 'light'
            ? {
                background: {
                    default: '#ffffff',
                    paper: '#f9f9f9',
                    card:'rgba(247, 249, 251, 1)',
                },
                text: {
                    primary: '#000000',
                    secondary: '#555555',
                },
                headerIcon: {
                    primary: 'rgba(28, 28, 28, 1)'
                },
                 tableColumn: {
                    primary: 'rgba(28, 28, 28, 0.4)'
                },
                tableRow: {
                    primary: 'rgba(28, 28, 28, 1)'
                },
                checkbox:{
                    primary:'rgba(28, 28, 28, 1)'
                } ,
                toolbar:{
                    primary:'rgba(247, 249, 251, 1)'
                },
                 rightSideText:{
                    primary:'rgba(28, 28, 28, 1)',
                     secondary:'rgba(28, 28, 28, 0.4)'
                },
                   hover: {
            main: '#808080',
          },
            }
            : {
                background: {
                    default: 'rgba(16, 16, 18, 1)',
                    paper: '#121212',
                    card:'#292828',
                },
                text: {
                    primary: '#ffffff',
                    secondary: '#aaaaaa',
                },
                headerIcon: {
                    primary: 'white'
                },
                tableColumn: {
                    primary: 'rgba(255, 255, 255, 0.4)'
                },
                tableRow: {
                    primary: 'rgba(255, 255, 255, 1)'
                },
                checkbox:{
                    primary:'rgba(198, 199, 248, 1)'
                },
                toolbar:{
                    primary:'rgba(255, 255, 255, 0.05)'
                },
                rightSideText:{
                    primary:'rgba(255, 255, 255, 1)',
                    secondary:'rgba(255, 255, 255, 1)'
                },
                   hover: {
            main: '#808080', // 👈 added
          },               
            }),
    },
});

export const createAppTheme = (mode) =>
    createTheme(getDesignTokens(mode));

export const ColorModeProvider = ({ children }) => {
    const [mode, setMode] = useState('light');

    const colorMode = useMemo(
        () => ({
            toggleColorMode: () => {
                setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
            },
        }),
        []
    );

    const theme = useMemo(() => createAppTheme(mode), [mode]);

    return (
        <ColorModeContext.Provider value={colorMode}>
            {children(theme)}
        </ColorModeContext.Provider>
    );
};

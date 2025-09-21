import './App.css';
import MainLayout from './components/MainLayout';
import DashboardPage from './components/Dashboard';
import OrderListPage from './components/orderList'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


import { ThemeProvider, CssBaseline } from '@mui/material';
import { ColorModeProvider } from './theme';

function App() {
  return (
    <ColorModeProvider>
      {(theme) => (
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Router>
            <MainLayout>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/orders" element={<OrderListPage />} />
              </Routes>
            </MainLayout>
          </Router>
        </ThemeProvider>
      )}
    </ColorModeProvider>
  );
}

export default App;

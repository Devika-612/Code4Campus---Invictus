// App.jsx
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/pages/Home';
import Login from './components/pages/Login';
import Signup from './components/pages/Signup';
import Society from './components/pages/Society'
import IEEE from './components/pages/spage/IEEE';
import Admin from './components/pages/Admin';

const HomeWrapper = () => {
  const location = useLocation();
  const scrollTarget = location.state?.section || 'home';
  return <Home scrollTarget={scrollTarget} />;
};

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/home" element={<HomeWrapper />} />
        {/* Optionally redirect `/` to `/home` */}
        <Route path="/" element={<HomeWrapper />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/society" element={<Society />} />
        <Route path="/ieee" element={<IEEE />} />
        <Route path="/admin" element={<Admin/>} />
        
      </Routes>
      
    </>
  );
}

export default App;

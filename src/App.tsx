import Form from './components/Form';
import { Routes, Route } from 'react-router-dom';
import Bill from './components/Bill';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Form />} />
      <Route
        path="/bill"
        element={
          <ProtectedRoute>
            <Bill />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;

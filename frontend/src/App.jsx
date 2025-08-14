import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './Components/Index';
import APropos from './Components/APropos';
import './App.css';

function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Index />}/>
        <Route path='/apropos' element={<APropos />}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
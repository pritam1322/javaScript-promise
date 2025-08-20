import './App.css'
import {Toaster} from 'react-hot-toast';
import Dashboard from './components/PromiseAll'
import TopHeadline from './components/PromiseAny';

function App() {

  return (
    <>
      <Toaster />
      <Dashboard />
      <TopHeadline />
    </>
  )
}

export default App

import { Route, Routes } from 'react-router-dom';
import { Hola } from './pages/Hola';
import { Hi } from './pages/hi';
import { Infographics } from './pages/Infographics'
import { Layout } from "./Layout/Layout";
function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={ <Layout/>}>
        <Route index element={ <Infographics/> }></Route>
        <Route path='hola' element={ <Hola/> }></Route>
        <Route path='hi' element = {<Hi/>}></Route>
      </Route>
      </Routes>
    </>
  )
}

export default App

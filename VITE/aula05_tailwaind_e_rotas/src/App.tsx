import "./App.css"
import Header from "./components/Header/Header.tsx"
import Footer from "./components/Footer/Footer.tsx"
import Home from "./pages/Home/Home.tsx"
import {BrowserRouter, Routes , Route} from "react-router-dom"
import Sobre from "./pages/Sobre/Sobre.tsx"
import Contato from "./pages/Contato/Contato.tsx"


const App = () =>{
  return(
    <>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Header/>
            <Routes>
              <Route path="/" element={<Home/>} /> 
              <Route path="/Sobre" element={<Sobre/>} /> 
              <Route path="/Contato" element={<Contato/>} /> 
            </Routes>

          <Footer/>
        </div>
      </BrowserRouter>
    </>
  )
} 
export default App
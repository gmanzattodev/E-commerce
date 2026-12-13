
import { useState } from 'react'
import './App.css'
import Header from './page/Header'
import TopBar from './React-components/TopBar'
import CardCarrinho from './assets/components/CardCarrinho'
import Hero from './page/Hero'

function App() {
  const [search, setSearch] = useState("")
  const [click, setClick] = useState(false);
  const [abrirCarrinho, setAbrirCarrinho] = useState(false)


  return (
    <>
      <main>
        <Header click={click} setClick={setClick} />
        <div className="container">
          <TopBar setSearch={setSearch} search={search} click={click} setAbrirCarrinho={setAbrirCarrinho} abrirCarrinho={abrirCarrinho}/>
          <CardCarrinho abrirCarrinho={abrirCarrinho} />
          <Hero click={click} />
        </div>
      </main>
    </>
  )
}

export default App

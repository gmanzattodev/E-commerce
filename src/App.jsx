
import { useState } from 'react'
import './App.css'
import Header from './page/Header'
import TopBar from './React-components/TopBar'
import CardCarrinho from './assets/components/CardCarrinho'

function App() {
  const [search, setSearch] = useState("")
  const [click, setClick] = useState(false);


  return (
    <>
      <main>
        <Header click={click} setClick={setClick} />
        <div className="container">
          <TopBar setSearch={setSearch} search={search} click={click}/>
          <CardCarrinho />
        </div>
      </main>
    </>
  )
}

export default App

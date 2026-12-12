
import { useState } from 'react'
import './App.css'
import Header from './page/Header'
import TopBar from './React-components/TopBar'

function App() {
  const [search, setSearch] = useState("")

  return (
    <>
      <main>
        <Header />
        <div className="container">
          <TopBar setSearch={setSearch} search={search}/>
        </div>
      </main>
    </>
  )
}

export default App

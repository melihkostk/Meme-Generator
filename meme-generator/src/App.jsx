import './App.css'
import { Header } from "./components/Header"
import { Content } from './components/Content'

function App() {

  return (
    <>
      <Header/>
      <div className='flex flex-col items-center justify-center'>
        <Content />
      </div>
    </>
  )
}

export default App

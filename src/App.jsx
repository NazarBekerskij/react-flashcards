import './App.css'


import CardForm from './components/CardForm'
import CardsProvider from './components/context/CardsContext'
import Title from './components/Title'

function App() {

  return(
    <CardsProvider>
    <div>
      <Title/>
      <CardForm/>
    </div>
    </CardsProvider>
  )
}

export default App

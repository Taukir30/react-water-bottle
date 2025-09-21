
import { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles/Bottles'

function App() {

  const bottlesPromise = fetch('./bottles.json').then( res => res.json() );

  return (
    <>
      
      <h1>Buy Our Premium Water Bottles</h1>
      <Suspense fallback={<h2>Loading Bottles...</h2>} >
        <Bottles bottlesPromise={bottlesPromise} ></Bottles>
      </Suspense>
      
    </>
  )
}

export default App

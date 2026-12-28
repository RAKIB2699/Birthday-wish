import React, { useEffect, useState } from 'react'
import './App.css'
import './Letter.css'
import './BookCanvas.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Layout from './layout/Layout'
import Home from './pages/Home'
import Letter from './pages/Letter'
import Memory from './pages/Memory'
import Test from './pages/Test'
import OpeningAnimation from './components/OpeningAnimation'

const App = () => {

  const MyRoute = createBrowserRouter(createRoutesFromElements(
    <Route>
      <Route path='/' element={<Layout />}>
        <Route index element={<Home />}></Route>
        <Route path='letter' element={<Letter />}></Route>
        <Route path='memory' element={<Memory />}></Route>
        <Route path='test' element={<Test />}></Route>
      </Route>
    </Route>
  ))


  // ------------------Cake loader 
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [animateOut, setAnimateOut] = useState(false); // New state for animation

  useEffect(() => {
    // Start animation timers immediately on mount to prevent waiting for external asset network loads
    const timer1 = setTimeout(() => setAnimateOut(true), 9400);
    const timer2 = setTimeout(() => setShowContent(true), 9600);
    const timer3 = setTimeout(() => setLoading(false), 10000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <>
      {
        loading && <OpeningAnimation animateOut={animateOut}/>
      }
      {
        showContent && <RouterProvider router={MyRoute} />
      }
    </>
  )
}

export default App
import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import MainContent from '../../Components/MainContent/MainContent'

export default function Home() {
  return (
    <div className="app">
      <Navbar />
      <main className="content">
        <MainContent /> 
      </main>
    </div>
  )
}

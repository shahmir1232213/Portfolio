import React from 'react'
import NavBar from './components/NavBar'
import Section1 from './sections/Section1'
import Section2 from './sections/Section2'
import ProjectSection from './sections/ProjectSection'
import ProjectHeading from './sections/ProjectHeading'

function App() {
  return (
    <>
       <NavBar />
       <Section1 />
       <Section2 />
       <ProjectHeading />
       <ProjectSection />
    </>
  )
}

export default App
import React from 'react'
import LeftSubSectionButton from '../Buttons/LeftSubSectionButton'
import './LeftSubSection.css'
function LeftSubSection() {
  const infoList = [
    'TypeScript','React Native',
    'React JS',
    'Express JS',
    'Ai Powered',
    'MongoDB','SQL',
  ]

  return (
    <div className='LeftSubSection'>
      <h1>
        Web & Mobile App Development with MERN Stack, React Native, SQL & Cloud Deployment
      </h1>
      <div className='tags'>
        {infoList.map((item, index) => (
          <h4 key={index}>{item}</h4>
        ))}
      </div>
      <h3 className='priceDetails'>Available for Onsite <span className='green'>&</span><span className='gray'> Remote Roles</span></h3>
      <h5 className='scratchCard'>Let’s Connect on LinkedIn</h5>
      <div className='buttons'>
        <LeftSubSectionButton text='Download CV'/>
        <LeftSubSectionButton text='View GitHub' color={'yes'}/>
      </div>
      <h5 className='scratchCard'>Excited to Join<span> Innovative Teams</span></h5>
    </div>
  )
}

export default LeftSubSection

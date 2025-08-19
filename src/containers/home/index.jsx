import React from 'react'
import './styles.scss'
import '../../App.scss'
import { useNavigate } from 'react-router-dom'
import { Animate } from 'react-simple-animate'

export default function Home() {
  const navigate=useNavigate();
  console.log(navigate);
  const handleNavigateToContactMePage=()=>{
    navigate('/contact')

  }
  return (
    <div className='wrapper' >
      <br></br><br></br><br></br><br></br><br></br><br></br><br></br>
    <section id='home' className='home' style={{  marginTop: "-0px" }}  >
      <div className='home__text-wrapper'>
          <h1>
            Hello, I'm Sadia Yousaf
            <br/>
            Full-Stack Web Developer
          </h1>
      </div>
      <Animate play duration={1} delay={0.5} start={{transform:'translateY(550px)',}} end={{transform:'translateX(0px)',}}>
        <div className='home__contact-me'>
          <button onClick={handleNavigateToContactMePage}>Contact Me</button>
        </div>
      </Animate>
      

    </section>
    </div>
  )
}

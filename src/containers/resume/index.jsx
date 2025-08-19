import React from 'react'
import {BsInfoCircleFill} from 'react-icons/bs'
import PageHeaderContent from '../../components/pageHeaderContent'
// import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component'
import { data } from "./utils";
import { Animate, AnimateKeyframes } from "react-simple-animate";
// import 'react-vertical-timeline-component/style.min.css'
import './styles.scss';
import { Link } from 'react-router-dom';
export default function Resume() {
  return (
    <section id='resume' className='resume' style={{ paddingTop: "80px", marginTop: "-80px" }}>
    <PageHeaderContent
      headerText="My Resume"
      icon={<BsInfoCircleFill size={40}/>}/>
      <div className='timeline'>
      <Animate
              play
              duration={1}
              delay={0.3}
              start={{ transform: "translateX(-1300px)" }}
              end={{ transform: "translateX(0px)" }}
            >
          <h3 className='portfolio__content__text' style={{ color: "var(--yellow-theme-main-color)" }}>EDUCATION</h3>
          </Animate>
        <div className='timeline__education'>
        
          
              {
                data?.education?.map((item,i)=>(
                  <Animate
              play
              duration={1}
              delay={0.1}
              start={{ transform: "translateX(-1300px)" }}
              end={{ transform: "translateX(0px)" }}
            >
                    <div key={i} className='vertical-timeline-element-title-wrapper'>
                      
                      <h3 className='vertical-timeline-element-title'>
                        {item.title}
                      </h3>

                      <h4 className='vertical-timeline-element-subtitle'>
                        {item.subTitle} 
                        </h4>
                        <p>
                          {item.description}
                        </p>
                        
                    </div>
                    </Animate>
                ))
              }

          

        </div>
        <Animate 
  play 
  duration={1.2} 
  delay={0} 
  start={{ transform: 'translateY(550px)' }} 
  end={{ transform: 'translateX(0px)' }}
>
  <div className='home__contact-me'>
    <button 
      onClick={() => window.open('/cV_SADIA.pdf', '_blank')}
    >
      MY CV
    </button>
  </div>
</Animate>

      </div>

  </section>
  )
}

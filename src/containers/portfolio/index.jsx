import React, { useState } from 'react'
import { BsInfoCircleFill } from 'react-icons/bs'
import PageHeaderContent from '../../components/pageHeaderContent'
import ImageOne1 from '../../images/ImageOne1.jpg'
import ImageTwo2 from '../../images/ImageTwo2.avif'
import ImageThree from '../../images/ImageThree.png'
import { useNavigate } from 'react-router-dom' // ✅ Import navigate
import './styles.scss';

const portfolioData = [
  { id: 1, name: 'E-commerce', link: 'http://127.0.0.1:5000/home', image: ImageTwo2 },
  { id: 2, name: 'Open Advisor', link: 'http://localhost:3000/projects/openadvisor/index.html', image: ImageOne1 },
  { id: 3, name: 'E-commerce', link: 'http://localhost:3001/', image: ImageTwo2 }
];

export default function Portfolio() {
  const [hoveredValue, setHoveredValue] = useState(null);
  const navigate = useNavigate(); // ✅ Setup

  function handleHover(id) {
    setHoveredValue(id);
  }

  return (
    <section id='portfolio' className='portfolio'>
      <PageHeaderContent headerText="My Portfolio" icon={<BsInfoCircleFill size={40} />} />
      <div className='portfolio__content'>
        <h3 className='portfolio__content__text' style={{ color: "var(--yellow-theme-main-color)" }}>PROJECTS</h3>
        <div className='portfolio__content__cards'>
          {portfolioData.map((item) => (
            <div
              className='portfolio__content__cards__item'
              key={item.id}
              onMouseEnter={() => handleHover(item.id)}
              onMouseLeave={() => handleHover(null)}
            >
              <div className='portfolio__content__cards__item__img-wrapper'>
                <img alt='Project' src={item.image} />
              </div>
              <div className={`overlay ${item.id === hoveredValue ? 'show' : ''}`}>
                <div>
                  <p>{item.name}</p>
                  <button onClick={() => window.open(item.link, "_blank")}>
  Visit
</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

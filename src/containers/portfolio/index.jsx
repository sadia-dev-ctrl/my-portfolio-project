import React, { useState } from 'react';
import { BsInfoCircleFill } from 'react-icons/bs';
import PageHeaderContent from '../../components/pageHeaderContent';

import dress11 from '../../images/dress11.jpg'
import dress1 from '../../images/dress1.png';
import dress2 from '../../images/dress2.avif';
import dress3 from '../../images/dress3.jpg';
import shoes1 from '../../images/shoes1.jpg';
import shoes2 from '../../images/shoes2.webp';
import shoes3 from '../../images/shoes3.jpg';
import shoes4 from '../../images/shoes4.webp';
import edu11 from '../../images/edu11.jpg';
import edu1 from '../../images/edu1.webp';
import edu2 from '../../images/edu2.webp';
import edu4 from '../../images/edu4.jpg';



import './styles.scss';

const portfolioData = [
  {
    id: 1,
    name: 'Clothing Ecommerce Website',
    image: dress11,
    client: 'Mashroom',
    category: 'Clothing E-commerce',
    startDate: '05/01/2025',
    endDate: '06/01/2025',
    tools: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'Python Flask'],
    description: 'I built a complete online clothing store using HTML, CSS, Bootstrap, JavaScript, and Flask. The website is fully responsive and allows customers to browse clothes, view product details, and place orders.',
    goals: [
      'Create a clean and user-friendly design for clothing products.',
      'Allow users to view clothes with images and details.',
      'Enable secure checkout and order submission using Flask backend.',
      'Make the website work smoothly on mobile, tablet, and desktop.'
    ],
    challenges: {
      text: 'One of the challenges was keeping the image quality good while also loading the site fast. To solve this, I used optimized image formats and lazy loading for product images. This helped the site stay fast even with many pictures.',
      images: [dress1, dress2, dress3]
    },
    features: [
      'Home page with categories and promotional banners.',
      'Product listings with filters and image gallery.',
      'Product detail pages with size, color, and price info.',
      'Shopping cart and order form connected to Flask backend.',
      'Responsive layout using Bootstrap for all screen sizes.'
    ],
    outcome: 'The website worked well for both desktop and mobile users. It gave a smooth shopping experience and helped the client showcase their handmade clothing products online in a professional way.'
  },
  
    
      {
        id: 2,
        name: 'Men’s Shoes E-commerce Website',
        image: shoes1,
        client: 'UrbanSole',
        category: 'Men’s Shoes E-commerce',
        startDate: '02/08/2023', // August 2, 2023 (MM/DD/YYYY)
        endDate: '03/03/2023',   // March 1, 2024
        tools: ['React', 'CSS', 'Bootstrap'],
        description: 'Built a professional online store for men’s shoes using React, CSS, and Bootstrap. The website allows users to browse shoe collections, view product details, and place orders with a modern and responsive design.',
        goals: [
          'Design a clean and attractive layout for showcasing men’s shoes.',
          'Display products with images, size, and price info.',
          'Implement a responsive design that works on all screen sizes.',
          'Ensure fast loading and smooth user experience.'
        ],
        challenges: {
          text: 'The main challenge was making the website mobile-friendly while keeping the layout clean and product-focused. I used Bootstrap’s responsive grid system and styled components in React to ensure smooth performance across devices.',
          images: [shoes2, shoes3, shoes4]
        },
        features: [
          'Home page with featured shoe collections.',
          'Product listing with filters and search functionality.',
          'Product detail page showing images, sizes, prices, and add-to-cart option.',
          'Mobile-responsive layout using Bootstrap.',
          'Smooth navigation using React Router for better user experience.'
        ],
        outcome: 'The website provided an easy and modern shopping experience for users. It helped the client attract more customers online and display their shoe products professionally.'
      },
      
      {
        id: 3,
        name: 'Child Education Website',
        image: edu11,
        client: 'BrightLearn Academy',
        category: 'Child Education Website',
        startDate: '05/08/2024', // August 2, 2023 (MM/DD/YYYY)
        endDate: '06/03/2024',   // March 1, 2024
        tools: ['HTML', 'CSS', 'JavaScript'],
        description: 'Created an interactive child education website using HTML, CSS, and JavaScript. The website helps kids learn through colorful visuals, fun content, and simple navigation that works well on all devices.',
        goals: [
          'Build a fun and engaging design for children aged 4–10.',
          'Provide basic educational content like alphabets, numbers, and animals.',
          'Ensure the site is colorful, playful, and easy to use.',
          'Make the website mobile-friendly and fast to load.'
        ],
        challenges: {
          text: 'A big challenge was to keep the layout simple for kids while still making it visually appealing. I used bright colors, large buttons, and simple animations to make it enjoyable and easy for children to navigate.',
          images: [edu1, edu2, edu4]
        },
        features: [
          'Homepage with bright banners and learning topics.',
          'Interactive pages for learning ABCs, numbers, and shapes.',
          'Fun hover effects and animations using JavaScript.',
          'Fully responsive design that works on phones, tablets, and desktops.',
          'Easy-to-understand layout with icons and large clickable buttons.'
        ],
        outcome: 'The website received great feedback for being child-friendly and fun to use. Parents and teachers found it helpful for early learners and easy to navigate on both phones and computers.'
      }
      

  
];

export default function Portfolio() {
  const [hoveredValue, setHoveredValue] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  function handleHover(id) {
    setHoveredValue(id);
  }

  function handleVisitClick(project) {
    setSelectedProject(project);
  }

  return (
    <section id='portfolio' className='portfolio' style={{ paddingTop: "80px", marginTop: "-80px" }}>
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
                  <button onClick={() => handleVisitClick(item)}>Visit</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Box */}
      {selectedProject && (
        <div className="modal">
          <div className="modal__content">
            <span className="modal__close" onClick={() => setSelectedProject(null)}>&times;</span>
            <img src={selectedProject.image} alt="Project" />
            <h2>{selectedProject.name}</h2>
            <p className="modal__desc">{selectedProject.description}</p>

            <h4>Project Goals</h4>
            <ul>
              {selectedProject.goals.map((goal, index) => (
                <li key={index}>{goal}</li>
              ))}
            </ul>

            <h4>Challenges and Solutions</h4>
            <p>{selectedProject.challenges.text}</p>
            <div className="challenge-images">
              {selectedProject.challenges.images.map((img, index) => (
                <img key={index} src={img} alt={`Challenge ${index + 1}`} />
              ))}
            </div>

            <h4>Key Features</h4>
            <ul>
              {selectedProject.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>

            <h4>Outcome</h4>
            <p>{selectedProject.outcome}</p>

            <div className="modal__info-grid">
              <p><strong>Client:</strong> {selectedProject.client}</p>
              <p><strong>Category:</strong> {selectedProject.category}</p>
              <p><strong>Start Date:</strong> {selectedProject.startDate}</p>
              <p><strong>End Date:</strong> {selectedProject.endDate}</p>
              <p><strong>Tools:</strong> {selectedProject.tools.join(', ')}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { useState } from 'react'
// import profile from './assets/me.jpg'
import profile from './assets/download.jpeg'
import './App.css'

function App() {
  

  return (
    <>
     
     <div className="nav">
      <h3>Ranith</h3>
      <li>
        <a href="#">About</a> 
        <a href="#">Skills</a>
        <a href="#">Project</a> 
        <a href="#">Resume</a>
      </li>
     </div>
    <img src={profile} alt="profile pic" />
     
     <div className="main">
      
      <h5>Full stack developer</h5> <br />
      <h2>Building Scalable applications </h2>
      <h4>I can build robust backend and clean UI. Solving complex problems into elegant, secure and maintainable software</h4>
      <button>View Projects</button>
      <button>Email Me</button>
      
     </div>

     <div className='abhl'>
        <div className='about'>
          <h3>About Me</h3>
          Hi, I'm Ranith, a full stack developer with expertise in building scalable web applications. I specialize in both frontend and backend development, ensuring seamless user experiences and robust server-side functionality.
        </div>
        <div className='highlights'>
          <h3>Highlights</h3>
          <li>
            <ul>Real time projects using Java</ul>
            <ul>Skilled Full stack Java Developer</ul>
            <ul>Develper tools like Git, Docker and CI/CD</ul>
          </li>
        </div>
     </div>

     <div className='skills'>
        <h3>Skills</h3>
        <li>
          <ul>Java</ul>
          <ul>JavaScript</ul>
          <ul>React</ul>
          <ul>Node.js</ul>
          <ul>SQL</ul>
          <ul>AWS</ul>
        </li>
     </div>

     <div className='projects'>
      <h2>Projects</h2>
    <div className='pro-body'>
      <div>
        <h6>2025 Backend</h6>
        <h3>Student Management System</h3>
        <p>Student Management system that tracks students
        performance and provides analytics for better decision making.
        </p>
        <a href="">GitHub</a>
      </div>

      <div>
        <h6>2025 CI/CD</h6>
        <h3>Application Automation to Deployment</h3>
        <p>Automating the application deployment process using CI/CD pipelines
        to ensure faster and reliable releases.
        </p>
        <a href="">GitHub</a>
      </div>

      <div>
        <h6>2025 Microservices</h6>
        <h3>Microservice application</h3>
        <p>Developed a microservice-based application to enhance scalability
        and maintainability of complex systems.
        </p>
        <a href="">GitHub</a>
      </div>

     </div>
     </div>

     <div className='contact'>
      <p>
        Open to collaborations and product -focused roles.     </p>
        <a href=""> mail</a>
        <a href=""> GitHub</a>
        <a href=""> LinkedIn</a> <br />
        <p>&copy; ranith</p>
     </div>
    </>
  )
}

export default App

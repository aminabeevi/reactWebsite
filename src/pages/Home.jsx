import React from 'react'
import "./Home.css";
const Home = () => {
  return (
     <div className="parent">
      <div className="container">
        <h1 className="heading">Welcome to <span>React</span></h1>

        
        <p className="para">
        React is a popular JavaScript library developed by Facebook for building fast, interactive, and dynamic user interfaces for web applications.
        
         
          
        </p>

        <p className="para">
          It is based on a component-driven architecture, meaning a website or app is divided into small, reusable pieces called components such as headers, footers, buttons, and forms.
        </p>

        <p className="para">
          React uses JSX (JavaScript XML), which allows developers to write HTML-like code directly inside JavaScript, making the code cleaner and easier to understand.
        </p>

        <p className="para">
          One of React’s biggest advantages is its Virtual DOM, which updates only the parts of a webpage that change, making the application faster and more efficient.
        </p>

        <p className="para">
          It is mainly used to create Single Page Applications (SPAs), where navigation happens smoothly without reloading the entire page. React also includes powerful features like props (for passing data between components) and hooks (such as useState and useEffect) that simplify state management and logic handling in functional components.
            
        </p>

        <p className="para">
         Because of its simplicity, performance, and reusability, React has become one of the most in-demand front-end technologies used by companies worldwide.
        </p>

       
      </div>
    </div>
  )
}

export default Home
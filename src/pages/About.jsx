import React from 'react'

const About = () => {
  return (
   <div style={styles.container}>
      <h1 style={styles.heading}>About React</h1>
      <p style={styles.paragraph}>
        React is a popular JavaScript library developed by Facebook for building dynamic and interactive user interfaces, especially for single-page applications. It allows developers to create reusable components, which makes code modular, easier to maintain, and scalable for large applications. React uses JSX (JavaScript XML), enabling developers to write HTML-like syntax directly within JavaScript, which simplifies the development process. One of its most significant advantages is the Virtual DOM, which efficiently updates only the parts of a webpage that change, improving performance and user experience. React also supports unidirectional data flow, state management, and hooks, which make handling data and component lifecycle much easier. With strong community support, a rich ecosystem, and compatibility with tools like React Native for mobile development, React has become one of the most essential and in-demand technologies in modern web development.
      </p>
    </div>
  )
}
const styles = {
  container: {
    padding: "20px",
    minHeight: "80vh",
    backgroundColor:'black'
  },
  paragraph: {
    fontSize: "18px",
    lineHeight: "1.8",
       color:'aqua'
  },
  heading:{
     color:'red'
  }
};
export default About
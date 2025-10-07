import React from 'react'

const Advantages = () => {
  return (
   <div style={styles.container}>
      <h1 style={styles.heading}>Advantages of React</h1>
      <ul style={styles.list}>
        <li>Component-Based Architecture for reusable and modular code</li>
        <li>Virtual DOM ensures fast and efficient updates</li>
        <li>JSX makes coding easier and more readable</li>
        <li>Unidirectional data flow for predictable state management</li>
        <li>React Hooks simplify state and lifecycle management</li>
        <li>Declarative syntax for easier UI development</li>
        <li>Strong community support and rich ecosystem</li>
        <li>Cross-platform development with React Native</li>
      </ul>
    </div>
  )
}
const styles = {
  container: {
    padding: "20px",
    minHeight: "80vh",
    backgroundColor:'black'
  },
  list: {
    lineHeight: "1.8",
    fontSize: "25px",
    color:'aqua'

  },
  heading:{
    color:'red'
  }
};
  
export default Advantages
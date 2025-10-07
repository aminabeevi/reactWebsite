import React from 'react'

const Features = () => {
  return (
    <div>
        <div style={{backgroundColor:'black',color:'aqua'}}>
            <h1 style={{textAlign:'center',color:'yellow'}}>Features of React</h1>
       <p style={{fontSize:'20px'}}>

<li>Component-Based Architecture: React applications are built using reusable components, making code easier to manage</li> <br />

<li>Virtual DOM: React uses a Virtual DOM to update only the parts of the web page that change, improving performance and speed.</li><br />

<li>JSX (JavaScript XML): Allows developers to write HTML-like code directly within JavaScript, making the code more readable and easier to debug.
</li><br />
<li>Unidirectional Data Flow: Data flows in one direction, from parent to child components, which helps maintain data consistency and simplifies debugging.</li><br />

React Hooks: Hooks such as useState and useEffect allow developers to handle state and lifecycle features in functional components without using classes. <br />

 Syntax: Developers describe what the UI should look like, and React updates the view automatically when the data changes. <br />

Cross-Platform Development: With React Native, developers can build mobile applications using the same React principles and components. <br />

Strong Community Support: React has a large developer community, extensive documentation, and a wide range of third-party libraries. <br />

High Performance: React efficiently updates and renders components, ensuring fast and responsive user interfaces. <br />

Easy Integration: React can be easily integrated with other libraries or frameworks for full-stack development.</p>
    </div></div>
  )
}

export default Features
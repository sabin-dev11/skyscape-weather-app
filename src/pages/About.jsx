
function About() {
  return (
    <main className="page-content">
      <h1>About SKYSCAPE</h1>

      <p>
        SKYSCAPE is a responsive weather application
        that helps users explore current weather
        conditions across different cities around
        the world.
      </p>

      <h2>Our Mission</h2>
      <p>
        Our goal is to make weather information
        simple, accessible, and easy to understand.
        Users can explore different cities and
        switch between Celsius and Fahrenheit.
      </p>

      <h2>Technologies Used</h2>
      <ul>
        <li>React.js – Building the user interface</li>
        <li>JavaScript – Application functionality</li>
        <li>React Router – Multi-page navigation</li>
        <li>Open-Meteo API – Live weather information</li>
        <li>CSS3 – Responsive styling</li>
        <li>Local Storage – Saving temperature preferences</li>
        <li>Vite – Development environment</li>
      </ul>
    </main>
  );
}

export default About;


import "./About.css";

function About() {
  return (
    <section className="about">

      <div className="about-container">

        {/* Image Section */}
        <div className="about-image">
          <div className="image-box">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80"
              alt="Frontend Developer"
            />
          </div>
        </div>


        {/* Content Section */}
        <div className="about-content">

          <p className="about-small">
            About Me
          </p>

          <h1>
            I'm a <span>Frontend Developer</span>
          </h1>

          <p className="about-text">
            I am a passionate frontend developer who loves
            creating modern, beautiful and user-friendly
            websites. I enjoy turning ideas into attractive
            and functional web experiences.
          </p>

          <p className="about-text">
            I work with HTML, CSS, JavaScript and React.
            My goal is to create responsive websites that
            look great and work smoothly on every device.
          </p>


          {/* Skills */}
          <div className="skills">

            <h2>My Skills</h2>

            <div className="skill-list">

              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Responsive Design</span>

            </div>

          </div>


          {/* Experience */}
          <div className="experience">

            <div className="experience-box">
              <h3>2+</h3>
              <p>Years Experience</p>
            </div>

            <div className="experience-box">
              <h3>50+</h3>
              <p>Projects Completed</p>
            </div>

            <div className="experience-box">
              <h3>30+</h3>
              <p>Happy Clients</p>
            </div>

          </div>


        </div>

      </div>

    </section>
  );
}

export default About;


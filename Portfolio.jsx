
import "./Portfolio.css";

function Portfolio() {

  const projects = [
    {
      title: "E-Commerce Website",
      description: "Modern online shopping website with products, cart and responsive design.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80"
    },

    {
      title: "Portfolio Website",
      description: "Professional personal portfolio website for showcasing skills and projects.",
      image:
        "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80"
    },

    {
      title: "Restaurant Website",
      description: "Beautiful restaurant website with menu, food sections and contact information.",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
    },

    {
      title: "Landing Page",
      description: "Modern and attractive landing page designed for business and marketing.",
      image:
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80"
    },

    {
      title: "React App",
      description: "Interactive React application with modern components and responsive UI.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80"
    },

    {
      title: "Dashboard",
      description: "Clean admin dashboard with statistics, charts and modern interface.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80"
    }
  ];

  return (
    <section className="portfolio">

      <div className="portfolio-container">

        <p className="portfolio-small">
          My Work
        </p>

        <h1>
          My Portfolio
        </h1>

        <p className="portfolio-intro">
          Here are some of my recent projects.
        </p>


        <div className="projects">

          {projects.map((project, index) => (

            <div
              className="project-card"
              key={index}
            >

              {/* Project Image */}

              <div className="project-image">

                <img
                  src={project.image}
                  alt={project.title}
                />

                <div className="project-number">
                  0{index + 1}
                </div>

              </div>


              {/* Project Content */}

              <div className="project-content">

                <span className="project-category">
                  WEB DEVELOPMENT
                </span>

                <h2>
                  {project.title}
                </h2>

                <p>
                  {project.description}
                </p>

                <button>
                  View Project →
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Portfolio;


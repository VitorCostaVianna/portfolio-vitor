import './Projects.css';

const Projects = () => {
    const projects = [
        {
            id: 1,
            name: 'Point Dog POS System',
            description: 'Engineered an On-premise Desktop POS solving high-latency checkout issues for a 27-year-old retail business. Eliminated recurring SaaS costs and achieved 100% offline availability using Java and an embedded H2 Database.',
            tech: ['Java 21', 'Spring Boot', 'React', 'H2 Database'],
            link: 'https://github.com/VitorCostaVianna/PDV_Point_Dog'
        },
        {
            id: 2,
            name: 'Point Dog Pet Shop Website',
            description: 'Developed an Institutional landing page optimized for high performance and SEO, directly increasing the local digital footprint and accelerating client acquisition via direct WhatsApp conversion pathways.',
            tech: ['Astro', 'TypeScript', 'Tailwind CSS'],
            link: 'https://pointdog.com.br/'
        },
        {
            id: 3,
            name: 'AI Recipe & Voice Assistant',
            description: 'Architected an AI integration platform utilizing OpenAI and Spring AI. Reduced manual entry times by converting raw images into structured recipes and transcribing voice audio with high accuracy.',
            tech: ['Java', 'Spring AI', 'OpenAI'],
            link: 'https://github.com/VitorCostaVianna/SpringAI-chat-recipe-image'
        },
        {
            id: 4,
            name: 'Magalu Notification Microservice',
            description: 'Built a highly scalable scheduling microservice handling asynchronous notification tasks. Designed to withstand complex e-commerce traffic spikes and ensure 100% message delivery rates under load.',
            tech: ['Java', 'Spring Boot', 'Microservices'],
            link: 'https://github.com/VitorCostaVianna/magalums'
        }
    ];

    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="section-title">Selected <span>Projects</span></h2>

                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project.id} className="project-card glass-panel">
                            <div className="project-content">
                                <h3 className="project-name">{project.name}</h3>
                                <p className="project-description">{project.description}</p>
                                <div className="project-tech">
                                    {project.tech.map((t, index) => (
                                        <span key={index} className="tech-tag">{t}</span>
                                    ))}
                                </div>
                            </div>
                            <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                                View Source
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                    <polyline points="15 3 21 3 21 9"></polyline>
                                    <line x1="10" y1="14" x2="21" y2="3"></line>
                                </svg>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

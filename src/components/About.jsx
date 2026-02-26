import './About.css';

const About = () => {
    const skills = [
        { name: 'Java', icon: '☕' },
        { name: 'Spring Boot', icon: '🍃' },
        { name: 'JavaScript', icon: '💛' },
        { name: 'React', icon: '⚛️' },
        { name: 'AWS SQS', icon: '☁️' },
        { name: 'REST APIs', icon: '🔌' },
        { name: 'Microservices', icon: '🧩' },
        { name: 'PostgreSQL', icon: '🐘' }
    ];

    return (
        <section id="about" className="section">
            <div className="container">
                <h2 className="section-title">About <span>Me</span></h2>

                <div className="about-content">
                    <div className="about-text glass-panel p-8">
                        <p>
                            I am a Software Engineering student at PUC Minas, deeply passionate about software architecture and creating high-performance microservices.
                        </p>
                        <p>
                            Currently, I am working as a <strong>Software Engineering Intern at Banco Inter</strong>, one of Latin America's leading digital banks. In my daily routine, I improve and maintain complex process workflows using the Sydle platform, working directly with SQS queues, partner integrations, APIs, and extensive JSON manipulation.
                        </p>
                        <p>
                            My goal is to continuously evolve as an engineer and craft solutions that make a tangible impact globally.
                        </p>
                    </div>

                    <div className="about-skills">
                        <h3 className="skills-title">Core Technologies</h3>
                        <div className="skills-grid">
                            {skills.map((skill, index) => (
                                <div key={index} className="skill-card glass-panel">
                                    <span className="skill-icon">{skill.icon}</span>
                                    <span className="skill-name">{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

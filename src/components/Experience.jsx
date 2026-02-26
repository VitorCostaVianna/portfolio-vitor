import './Experience.css';

const Experience = () => {
    const experiences = [
        {
            id: 1,
            role: 'Digital Process Intern',
            company: 'Banco Inter',
            period: 'Sep 2025 - Present',
            description: [
                'Automated critical enterprise banking workflows (e.g., Account Opening) on the Sydle One platform using JavaScript and BPM, significantly reducing manual processing time for business operations.',
                'Orchestrated seamless integrations between the Sydle platform and Inter internal microservices via REST APIs, utilizing JavaScript server-side scripts to manipulate high-volume data.',
                'Engineered reliable event-driven data pipelines consuming AWS SQS queues and Apache Kafka topics, ensuring zero data loss for high-throughput banking operations.',
                'Managed secure data ingestion and retrieval from AWS S3 buckets, guaranteeing strict payload validation for partner integrations through advanced JSON manipulation and comprehensive Postman API testing.'
            ]
        },
        {
            id: 2,
            role: 'Web Development Intern',
            company: 'STR Sistemas',
            period: 'Jun 2025 - Sep 2025',
            description: [
                'Refactored legacy Java 8 codebases into highly efficient RESTful APIs, reducing system response times and improving web application maintainability.',
                'Developed and executed complex SQL queries to resolve critical support tickets, diagnosing data anomalies and ensuring operational continuity for end-users.',
                'Managed Windows Server deployments for high-availability production environments, guaranteeing 99.9% uptime for critical field solutions.'
            ]
        }
    ];

    return (
        <section id="experience" className="section">
            <div className="container">
                <h2 className="section-title">My <span>Experience</span></h2>

                <div className="timeline">
                    {experiences.map((exp) => (
                        <div key={exp.id} className="timeline-item glass-panel">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <span className="timeline-period">{exp.period}</span>
                                <h3 className="timeline-role">{exp.role}</h3>
                                <h4 className="timeline-company">{exp.company}</h4>
                                <ul className="timeline-description-list">
                                    {exp.description.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;

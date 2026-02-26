import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero section">
            <div className="container hero-container">
                <div className="hero-content animate-fade-in">
                    <p className="hero-subtitle">Hi, I'm</p>
                    <h1 className="hero-title">
                        Vítor <span className="text-gradient">Costa Vianna</span>
                    </h1>
                    <h2 className="hero-role">
                        Software Engineer <br />
                        <span className="text-gradient-accent">Intern @ Banco Inter</span>
                    </h2>
                    <p className="hero-description">
                        Passionate about solving real-world problems through technology, building scalable REST APIs, and automating process workflows. Fluent in Java and JavaScript paradigms.
                    </p>
                    <div className="hero-cta">
                        <a href="#projects" className="btn btn-primary">View My Work</a>
                        <a href="#contact" className="btn btn-outline">Contact Me</a>
                    </div>
                </div>

                <div className="hero-visual animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <div className="glass-panel code-snippet">
                        <div className="mac-buttons">
                            <span className="close"></span>
                            <span className="minimize"></span>
                            <span className="maximize"></span>
                        </div>
                        <pre>
                            <code>
                                <span className="keyword">const</span> <span className="variable">developer</span> = {'{'}
                                <br />  <span className="property">name</span>: <span className="string">'Vítor Costa Vianna'</span>,
                                <br />  <span className="property">role</span>: <span className="string">'Software Engineer Intern'</span>,
                                <br />  <span className="property">company</span>: <span className="string">'Banco Inter'</span>,
                                <br />  <span className="property">skills</span>: [<span className="string">'Java'</span>, <span className="string">'Spring Boot'</span>, <span className="string">'React'</span>],
                                <br />  <span className="property">passion</span>: <span className="string">'Solving complex problems'</span>
                                <br />{'}'};
                                <br />
                                <br /><span className="function">console</span>.<span className="method">log</span>(<span className="string">"Ready to build!"</span>);
                            </code>
                        </pre>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

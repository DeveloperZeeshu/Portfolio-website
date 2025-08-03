import { FaHtml5, FaCss3, FaJs, FaReact, FaPython } from "react-icons/fa";
import { BiLogoCPlusPlus } from "react-icons/bi";

export const Skills = () => {
    return (
        <>
            <section className="container section-skills">
                <h2 className="gradient-text page-title">My skills</h2>
                <div className="flex">
                    <div className="tech-skills">
                        <h4>technical skills</h4>
                        <div className="tech-skill-card dev">
                            <div className="icon-dev">
                                <p className="html5"><FaHtml5 /></p>
                                <p className="css"><FaCss3 /></p>
                            </div>
                            <h5>HTML, CSS</h5>
                            <div className="bar fill89" data-percent="89%"></div>
                        </div>
                        <div className="tech-skill-card">
                            <p className="js6"><FaJs /></p>
                            <h5>JavaScript</h5>
                            <div className="bar fill75" data-percent="75%"></div>
                        </div>
                        <div className="tech-skill-card">
                            <p className="react"><FaReact /></p>
                            <h5>React</h5>
                            <div className="bar fill65" data-percent="65%"></div>
                        </div>
                        <div className="tech-skill-card">
                            <p className="cpp"><BiLogoCPlusPlus /></p>
                            <h5>C++</h5>
                            <div className="bar fill79" data-percent="79%"></div>
                        </div>
                        <div className="tech-skill-card">
                            <p className="python"><FaPython /></p>
                            <h5>Python</h5>
                            <div className="bar fill60" data-percent="60%"></div>
                        </div>
                    </div>
                    <div className="prof-skills">
                        <h4>professional skills</h4>
                        <div className="prof-skill-card grid grid-two--cols">
                        <div className="circle-progress">
                            <svg viewBox="0 0 36 36" className="circular-chart">
                                <path className="circle-bg"
                                    d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831" />

                                <path className="circle c-85"
                                    strokeDasharray="100"
                                    strokeDashoffset="100"
                                    d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831" />

                                <text x="18" y="18.5" className="percentage-text">85%</text>
                            </svg>
                            <p>Creative</p>
                        </div>
                        <div className="circle-progress">
                            <svg viewBox="0 0 36 36" className="circular-chart">
                                <path className="circle-bg"
                                    d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831" />

                                <path className="circle c-70"
                                    strokeDasharray="100"
                                    strokeDashoffset="100"
                                    d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831" />

                                <text x="18" y="18.5" className="percentage-text">70%</text>
                            </svg>
                            <p>Problem Solving</p>
                        </div>
                        <div className="circle-progress">
                            <svg viewBox="0 0 36 36" className="circular-chart">
                                <path className="circle-bg"
                                    d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831" />

                                <path className="circle c-65"
                                    strokeDasharray="100"
                                    strokeDashoffset="100"
                                    d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831" />

                                <text x="18" y="18.5" className="percentage-text">65%</text>
                            </svg>
                            <p>Communication</p>
                        </div>
                        <div className="circle-progress">
                            <svg viewBox="0 0 36 36" className="circular-chart">
                                <path className="circle-bg"
                                    d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831" />

                                <path className="circle c-69"
                                    strokeDasharray="100"
                                    strokeDashoffset="100"
                                    d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831" />

                                <text x="18" y="18.5" className="percentage-text">69%</text>
                            </svg>
                            <p>Team Work</p>
                        </div>
                        
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
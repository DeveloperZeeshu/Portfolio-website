import { NavLink, useNavigate } from "react-router-dom"
import { About } from "./About"
import { Contact } from "./Contact"
import { Projects } from "./Projects"
import { Resume } from "./Resume"
import { Skills } from "./Skills"

export const Home = () => {
    const navigate = useNavigate();
    const handleToProject = () => {
        navigate('/Projects');
    }
    return (
        <>-
            <main>
                <section className="section-hero">
                    <div className="container grid grid-two--cols">
                        <div className="section-hero--content">
                            <h1 className="hero-heading">SOFTWARE DEVELOPER</h1>
                            <p className="hero-subheading">I'm Jeesan Abbas - <span>Software Developer</span> with passion to create beautiful and resposive websites.</p>
                            <button className="btn" onClick={handleToProject}>VIEW MY WORK</button>
                        </div>
                        <div className="section-hero--image">
                            {/* <img src="./images/myImage.png" alt="personal" /> */}
                        </div>
                    </div>
                </section>
            </main>
            <About />
            <Skills />
            <Projects />
            <Contact />
        </>
    )
}


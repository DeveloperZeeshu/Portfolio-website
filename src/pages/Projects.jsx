import { ProjectTab } from "../components/ProjectTab"
import projects from '../api/projects.json';

export const Projects = () => {
    return (
        <>
            <section className="section-projects container">
                <h2 className="gradient-text page-title">Projects</h2>
                <div className="grid grid-three--cols">
                    {
                        projects.map(curElem => {
                            return <ProjectTab project={curElem} key={curElem.id}/>
                        })
                    }
                </div>
            </section>
        </>
    )
}


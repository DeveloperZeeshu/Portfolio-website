import { FaArrowUpRightFromSquare } from "react-icons/fa6";

export const ProjectTab = ({project}) => {
    const { id, project_img, project_title, tech_stack, project_link } = project;
    return (
        <>
            <div className="project-tab">
                <div className="project-tab--image">
                    <img src={project_img} alt={project_title} />
                </div>
                <div className="project-tab--info">
                    <div>
                        <p>{project_title}</p>
                        <p>({tech_stack})</p>
                    </div>
                    <a href={project_link} target="_black"><p className="go-to"><FaArrowUpRightFromSquare /></p></a>
                </div>
            </div>
        </>
    )
}


import { LiaTelegramPlane } from "react-icons/lia";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { BiLogoInstagram } from "react-icons/bi";
import { CiLinkedin } from "react-icons/ci";
import React from "react";
import { FaDownload } from "react-icons/fa6";
import siteInfo from "../components/siteInfo";

export const About = () => {
    const { about_me, github, insta, telegram, whatsapp, linkedin } = siteInfo;
    return (
        <>
            <section className="section-about">
                <div className="container grid grid-two--cols">
                    <div className="section-about--profile">
                        <div className="profile-pic">
                            <img src="#" height="400px" width="350px" alt="profile_pic"/>
                        </div>
                        <h2>Jeesan Abbas</h2>
                        <h3>Software Developer</h3>
                        <div>
                            <a href={linkedin} target="_blank"><p><CiLinkedin /></p></a>
                            <a href={github} target="_blank"><p><FaGithub /></p></a>
                            <a href={whatsapp} target="_blank"><p><FaWhatsapp /></p></a>
                            <a href={insta} target="_blank"><p><BiLogoInstagram /></p></a>
                            <a href={telegram} target="_blank"><p><LiaTelegramPlane /></p></a>
                        </div>
                    </div>
                    <div className="section-about--text">
                        <h2 className="page-title gradient-text">About me</h2>
                        <p>
                            {about_me.split('\n').map((line, i) => (
                                <React.Fragment key={i}>
                                    {line.trim()}
                                    <br />
                                    <br />
                                </React.Fragment>
                            ))}
                        </p>

                        <button className="btn"><p><FaDownload /></p>Download CV</button>
                    </div>
                </div>
            </section>
        </>
    )
}


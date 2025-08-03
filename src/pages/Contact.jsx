import { RiMessage2Line } from "react-icons/ri";
import { LiaTelegramPlane } from "react-icons/lia";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { BiLogoInstagram } from "react-icons/bi";
import { CiLinkedin } from "react-icons/ci";
import siteInfo from '../components/siteInfo.js';
import { useState } from "react";

export const Contact = () => {
    const { github, linkedin, whatsapp, telegram, insta } = siteInfo;
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };
    const handleOnSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    }

    return (
        <>
            <section className="section-contact container grid grid-two--cols">
                <div className="section-contact--social">
                    <h2 className="page-title gradient-text">do you have a project to discuss?</h2>
                    <div className="get-in-tch">
                        <h3>Get in touch</h3>
                        <h3 className="msg-icon"><RiMessage2Line /></h3>
                    </div>
                    <div className="grid grid-two--cols">
                        <div className="email">
                            <h4>Contact</h4>
                            <a href="mailto:itsabbaszeeshaan0604@gmail.com">itsabbaszeeshaan0604@gmail.com</a>
                        </div>
                        <div className="social">
                            <h4>social media</h4>
                            <div>
                                <a href={linkedin} target="_blank"><p><CiLinkedin /></p></a>
                                <a href={github} target="_blank"><p><FaGithub /></p></a>
                                <a href={whatsapp} target="_blank"><p><FaWhatsapp /></p></a>
                                <a href={insta} target="_blank"><p><BiLogoInstagram /></p></a>
                                <a href={telegram} target="_blank"><p><LiaTelegramPlane /></p></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="section-contact--form">
                    <h4>Contact Form</h4>
                    <form onSubmit={handleOnSubmit}>
                        <label htmlFor="name">Name</label><br />
                        <input onChange={handleChange} value={formData.name} className="border" type="text" name="name" id="name" required /><br />
                        <label htmlFor="email">Email</label><br />
                        <input onChange={handleChange} value={formData.email} className="border" type="email" name="email" id="email" required /><br />
                        <label htmlFor="message">Message</label><br />
                        <textarea onChange={handleChange} value={formData.message} className="border" id="message" name="message" required rows="8" />
                        <button className="btn" type="submit">SEND</button>
                    </form>
                </div>
            </section>
        </>
    )
}


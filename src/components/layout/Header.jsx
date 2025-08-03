import { NavLink } from 'react-router-dom';
import { GiHamburgerMenu } from "react-icons/gi";
import { MdLanguage } from 'react-icons/md'
import { HamburgerTab } from '../HamburgerTab';
import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';

export const Header = () => {
    const getNavLinkStyle = ({ isActive }) => {
        return {
            color: isActive ? '#4289c1' : '#fff',
        }
    }
    const { isHamOpen, handleOpenBtn } = useContext(AppContext);
    return (
        <>
            <header className="section-navbar">
                <div className={isHamOpen ? 'container' : "container border"}>
                    <div className='navbar-brand'>
                        <NavLink to='/' className='brand-name'>JEESAN ABBAS</NavLink>
                    </div>
                    <nav className="navbar">
                        <ul>
                            <li className="nav-item">
                                <NavLink to="/" className='nav-link' style={getNavLinkStyle}>HOME</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/about" className='nav-link' style={getNavLinkStyle}>ABOUT ME</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/skills" className='nav-link' style={getNavLinkStyle}>SKILLS</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/projects" className='nav-link' style={getNavLinkStyle}>PROJECTS</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/resume" className='nav-link' style={getNavLinkStyle}>RESUME</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/contact" className='nav-link' style={getNavLinkStyle}>CONTACT</NavLink>
                            </li>
                        </ul>
                    </nav>
                    <div className={isHamOpen ? 'hide-hamber' : 'hamber'}>
                        <button onClick={handleOpenBtn}><p className='hambur-menu'><GiHamburgerMenu /></p></button>
                    </div>
                    <HamburgerTab />
                </div>
            </header>
        </>
    )
}

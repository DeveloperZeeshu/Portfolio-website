import { NavLink } from 'react-router-dom';
import { IoCloseSharp } from "react-icons/io5";
import { useContext, useEffect, useRef } from 'react';
import { AppContext } from '../context/AppContext';

export const HamburgerTab = () => {
    const getNavLinkStyle = ({ isActive }) => {
        return {
            color: isActive ? '#4289c1' : '#fff',
        }
    }
    const { setIsHamOpen, isHamOpen, handleCloseBtn } = useContext(AppContext);
    const menuRef = useRef(null);

    useEffect(() => {
        if (!isHamOpen) return;
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsHamOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isHamOpen]);

    return (
        <div ref={menuRef} className={isHamOpen ? 'hambergur-section' : 'hide-hamber'}>
            <button className='close-btn' onClick={handleCloseBtn}><p><IoCloseSharp /></p></button>
            <nav className="hambur-nav">
                <NavLink to="/" className='nav-link' style={getNavLinkStyle} onClick={handleCloseBtn}>HOME</NavLink>

                <NavLink to="/about" className='nav-link' style={getNavLinkStyle} onClick={handleCloseBtn}>ABOUT ME</NavLink>
                <NavLink to="/skills" className='nav-link' style={getNavLinkStyle} onClick={handleCloseBtn}>SKILLS</NavLink>

                <NavLink to="/projects" className='nav-link' style={getNavLinkStyle} onClick={handleCloseBtn}>PROJECTS</NavLink>

                <NavLink to="/resume" className='nav-link' style={getNavLinkStyle} onClick={handleCloseBtn}>RESUME</NavLink>

                <NavLink to="/contact" className='nav-link' style={getNavLinkStyle} onClick={handleCloseBtn}>CONTACT</NavLink>
            </nav>
        </div>
    )
}


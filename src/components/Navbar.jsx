import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Helper to determine if we are on home page
    const isHome = location.pathname === '/';

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container flex justify-between items-center" style={{ height: '100%' }}>
                <Link to="/" className="logo" style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '-0.5px', textDecoration: 'none', color: 'white' }}>
                    Simpan<span className="text-gradient">Yuk</span>.co
                </Link>

                {/* Desktop Menu */}
                <div className="mobile-menu-hidden flex items-center gap-8">
                    {/* Use standard anchor if on home for smooth scroll, otherwise Link to /#hash */}
                    {isHome ? (
                        <>
                            <a href="#features" className="nav-link">Keunggulan</a>
                            <a href="#how-it-works" className="nav-link">Cara Kerja</a>
                        </>
                    ) : (
                        <>
                            <Link to="/#features" className="nav-link">Keunggulan</Link>
                            <Link to="/#how-it-works" className="nav-link">Cara Kerja</Link>
                        </>
                    )}

                    <Link to="/rules" className="nav-link">Aturan (Do & Don't)</Link>

                    <a href="#contact" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                        Hubungi Kami
                    </a>
                </div>

                {/* Mobile Toggle */}
                <div className="md-hidden">
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="mobile-menu md-hidden">
                    <Link to="/#features" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Keunggulan</Link>
                    <Link to="/#how-it-works" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Cara Kerja</Link>
                    <Link to="/rules" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Aturan (Do & Don't)</Link>
                    <a href="#contact" className="btn btn-secondary" onClick={() => setMobileMenuOpen(false)} style={{ textAlign: 'center' }}>
                        Hubungi Kami
                    </a>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

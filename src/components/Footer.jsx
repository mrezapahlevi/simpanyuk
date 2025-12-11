import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ borderTop: '1px solid var(--border-color)', padding: '60px 0 20px', background: 'var(--bg-secondary)' }}>
            <div className="container">
                <div className="grid md:grid-cols-3 gap-8" style={{ marginBottom: '60px' }}>
                    <div>
                        <div className="logo" style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', color: '#fff' }}>
                            Simpan<span className="text-gradient">Yuk</span>.co
                        </div>
                        <p style={{ maxWidth: '300px' }}>
                            Platform layanan penitipan barang no.1 di Indonesia untuk event, konser, dan festival music.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem' }}>Menu</h4>
                        <div className="flex flex-col gap-2">
                            <a href="#" className="nav-link">Beranda</a>
                            <a href="#features" className="nav-link">Keunggulan</a>
                            <a href="#prices" className="nav-link">Harga</a>
                            <a href="#faq" className="nav-link">FAQ</a>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem' }}>Hubungi Kami</h4>
                        <div className="flex flex-col gap-2">
                            <span style={{ color: 'var(--text-secondary)' }}>support@simpanyuk.co</span>
                            <span style={{ color: 'var(--text-secondary)' }}>+62 812 3456 7890</span>
                            <div className="flex gap-4" style={{ marginTop: '1rem' }}>
                                <a href="#" style={{ color: 'var(--text-secondary)' }}><Instagram size={20} /></a>
                                <a href="#" style={{ color: 'var(--text-secondary)' }}><Twitter size={20} /></a>
                                <a href="#" style={{ color: 'var(--text-secondary)' }}><Facebook size={20} /></a>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ textAlign: 'center', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} SimpanYuk ID. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;

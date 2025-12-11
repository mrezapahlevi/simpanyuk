import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import PartnerEvents from '../components/PartnerEvents';
import { useLocation } from 'react-router-dom';

const Home = () => {
    const { hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const element = document.querySelector(hash);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, [hash]);

    return (
        <>
            <Hero />
            <PartnerEvents />
            <Features />

            {/* Promo/CTA Section */}
            <section style={{ padding: '80px 0', textAlign: 'center' }}>
                <div className="container">
                    <div className="card" style={{
                        background: 'linear-gradient(180deg, rgba(255, 45, 136, 0.1) 0%, rgba(0,0,0,0) 100%)',
                        border: '1px solid rgba(255, 45, 136, 0.2)'
                    }}>
                        <h2 style={{ marginBottom: '1rem' }}>Siap Datang ke Event Berikutnya?</h2>
                        <p style={{ marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
                            Jangan biarkan barang bawaan menghambat keseruanmu. Pesan slot penitipan sekarang.
                        </p>
                        <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                            Pesan Slot Sekarang
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;

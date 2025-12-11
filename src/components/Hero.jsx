import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Box } from 'lucide-react';

const Hero = () => {
    return (
        <section style={{ position: 'relative', paddingTop: '140px', paddingBottom: '100px', overflow: 'hidden' }}>
            <div className="hero-glow" />

            <div className="container flex flex-col items-center" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '6px 12px',
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '100px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        marginBottom: '24px',
                        fontSize: '0.9rem',
                        color: 'var(--accent-yellow)'
                    }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-yellow)' }} />
                        Partner Resmi Event Terbesar 2025
                    </div>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    style={{ maxWidth: '800px', margin: '0 auto 24px' }}
                >
                    Nikmati Konser,<br />
                    <span className="text-gradient">Tanpa Beban Barang.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    style={{ maxWidth: '600px', margin: '0 auto 40px', fontSize: '1.2rem', color: 'var(--text-secondary)' }}
                >
                    Layanan penitipan barang premium dengan keamanan tingkat tinggi.
                    Fokus pada hiburan, biarkan kami menjaga barang berharga Anda.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex gap-4"
                    style={{ justifyContent: 'center' }}
                >
                    <a href="#location" className="btn btn-primary">
                        Cari Lokasi <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                    </a>
                    <a href="#prices" className="btn btn-secondary">
                        Lihat Harga
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;

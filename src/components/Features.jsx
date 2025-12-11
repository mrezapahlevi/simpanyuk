import React from 'react';
import { ShieldCheck, Smartphone, MapPin, QrCode, Lock, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
    {
        icon: <ShieldCheck color="var(--accent-pink)" size={32} />,
        title: "Keamanan Prioritas",
        desc: "Setiap barang disegel tamper-proof dan diawasi CCTV 24/7 di area terbatas."
    },
    {
        icon: <Smartphone color="var(--accent-yellow)" size={32} />,
        title: "Booking via Aplikasi",
        desc: "Reservasi slot penitipan Anda dari rumah. Cukup scan QR Code saat tiba."
    },
    {
        icon: <MapPin color="var(--accent-pink)" size={32} />,
        title: "Lokasi Strategis",
        desc: "Booth kami selalu terletak di dekat pintu masuk utama venue untuk akses mudah."
    },
    {
        icon: <QrCode color="var(--accent-yellow)" size={32} />,
        title: "Digital Check-in",
        desc: "Proses penitipan dan pengambilan kurang dari 30 detik dengan sistem digital."
    },
    {
        icon: <Lock color="var(--accent-pink)" size={32} />,
        title: "Loker Pribadi",
        desc: "Opsi loker pribadi dengan kunci mandiri untuk privasi maksimal."
    },
    {
        icon: <Clock color="var(--accent-yellow)" size={32} />,
        title: "Buka Sepanjang Event",
        desc: "Kami buka 2 jam sebelum gate open hingga 1 jam setelah event selesai."
    }
];

const Features = () => {
    return (
        <section id="features" style={{ padding: '100px 0' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '60px' }}
                >
                    <h2 className="text-gradient">Kenapa SimpanYuk?</h2>
                    <p style={{ maxWidth: '500px', margin: '0 auto', fontSize: '1.1rem' }}>Standar baru penitipan barang event yang aman, modern, dan tanpa antri.</p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            className="card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div style={{ marginBottom: '20px', padding: '12px', background: 'rgba(255,255,255,0.03)', width: 'fit-content', borderRadius: '12px' }}>
                                {f.icon}
                            </div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{f.title}</h3>
                            <p>{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;

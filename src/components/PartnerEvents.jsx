import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Music, Ticket } from 'lucide-react';

const events = [
    { name: "SoundValley Fest 2025", date: "15 Agustus 2025", location: "GBK Jakarta", status: "Upcoming", color: "var(--accent-pink)" },
    { name: "Neon Waves Concert", date: "22 September 2025", location: "ICE BSD", status: "Upcoming", color: "var(--accent-yellow)" },
    { name: "Jazz Gunung Bromo", date: "5 Oktober 2025", location: "Bromo, Jawa Timur", status: "Partner", color: "#fff" },
    { name: "Electronic City Rave", date: "12 November 2025", location: "Jiexpo Kemayoran", status: "Upcoming", color: "var(--accent-pink)" },
];

const partners = [
    "JavaJazz Production", "Ismaya Live", "Dyandra Promosindo", "Ravel Entertainment"
];

const PartnerEvents = () => {
    return (
        <section className="events-section" style={{ padding: '100px 0', background: 'var(--bg-secondary)' }}>
            <div className="container">

                {/* Statistics / Trust Indicators */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ marginBottom: '80px', textAlign: 'center' }}>
                    {[
                        { label: "Event Partner", val: "50+" },
                        { label: "Barang Diamankan", val: "100k+" },
                        { label: "Kota di Indonesia", val: "12" }
                    ].map((stat, i) => (
                        <div key={i}>
                            <h3 style={{ fontSize: '3rem', color: 'var(--accent-yellow)', marginBottom: '0.5rem' }}>{stat.val}</h3>
                            <p style={{ fontSize: '1.1rem' }}>{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Upcoming Events */}
                <div style={{ marginBottom: '80px' }}>
                    <div className="flex justify-between items-end" style={{ marginBottom: '40px' }}>
                        <div>
                            <h2 className="text-gradient">Event Mendatang</h2>
                            <p>Temukan booth SimpanYuk di event-event hits berikut ini.</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        {events.map((ev, i) => (
                            <motion.div
                                key={i}
                                className="card flex items-center justify-between"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
                            >
                                <div className="flex gap-4 items-center">
                                    <div style={{
                                        width: '60px', height: '60px',
                                        background: `rgba(255,255,255,0.05)`,
                                        borderRadius: '12px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        <Music color={ev.color} />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{ev.name}</h3>
                                        <div className="flex items-center gap-4" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                            <span className="flex items-center gap-1"><Calendar size={14} /> {ev.date}</span>
                                            <span className="flex items-center gap-1"><MapPin size={14} /> {ev.location}</span>
                                        </div>
                                    </div>
                                </div>
                                <div style={{
                                    padding: '6px 12px',
                                    borderRadius: '100px',
                                    fontSize: '0.8rem',
                                    background: ev.status === 'Upcoming' ? 'rgba(250, 204, 21, 0.1)' : 'rgba(255, 255, 255, 0.1)',
                                    color: ev.status === 'Upcoming' ? 'var(--accent-yellow)' : 'white',
                                    border: `1px solid ${ev.status === 'Upcoming' ? 'rgba(250, 204, 21, 0.2)' : 'rgba(255, 255, 255, 0.1)'}`
                                }}>
                                    {ev.status}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Partner Logos */}
                <div style={{ textAlign: 'center' }}>
                    <p style={{ marginBottom: '30px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>
                        Dipercaya oleh Penyelenggara Event
                    </p>
                    <div className="flex justify-center gap-8 flex-wrap partners" style={{ opacity: 0.6 }}>
                        {partners.map((p, i) => (
                            <span key={i} style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white' }}>{p}</span>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default PartnerEvents;

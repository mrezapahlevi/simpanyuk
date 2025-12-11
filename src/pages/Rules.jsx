import React, { useEffect } from 'react';
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

const dos = [
    "Bawa kartu identitas (KTP/SIM) untuk verifikasi saat pengambilan barang.",
    "Pastikan tas terkunci rapat sebelum diserahkan ke petugas.",
    "Foto barang bawaan Anda sebelum dititipkan sebagai bukti kondisi awal.",
    "Ambil barang maksimal 60 menit setelah event selesai.",
    "Gunakan tas atau wadah yang tidak mudah robek."
];

const donts = [
    "DILARANG menitipkan barang terlarang (narkoba, senjata tajam, bahan peledak).",
    "DILARANG menitipkan hewan peliharaan.",
    "DILARANG menitipkan makanan basah atau yang mudah busuk.",
    "Jangan meninggalkan uang tunai dalam jumlah besar di dalam tas.",
    "Tidak disarankan menitipkan barang elektronik tanpa pelindung (softcase/hardcase)."
];

const Rules = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '100vh' }}>
            <div className="container">

                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Aturan & Kebijakan</h1>
                    <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
                        Demi keamanan dan kenyamanan bersama, mohon perhatikan hal-hal berikut sebelum menitipkan barang di SimpanYuk.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* DO Section */}
                    <motion.div
                        className="card"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        style={{ background: 'rgba(34, 197, 94, 0.05)', borderColor: 'rgba(34, 197, 94, 0.2)' }}
                    >
                        <div className="flex items-center gap-3" style={{ marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
                            <CheckCircle color="#22c55e" size={32} />
                            <h2 style={{ fontSize: '1.8rem', margin: 0, color: '#22c55e' }}>DO's (Boleh Dilakukan)</h2>
                        </div>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {dos.map((item, i) => (
                                <li key={i} className="flex gap-3 items-start">
                                    <span style={{ color: '#22c55e', marginTop: '4px' }}>•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* DONT Section */}
                    <motion.div
                        className="card"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{ background: 'rgba(239, 68, 68, 0.05)', borderColor: 'rgba(239, 68, 68, 0.2)' }}
                    >
                        <div className="flex items-center gap-3" style={{ marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
                            <XCircle color="#ef4444" size={32} />
                            <h2 style={{ fontSize: '1.8rem', margin: 0, color: '#ef4444' }}>DONT's (Dilarang)</h2>
                        </div>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {donts.map((item, i) => (
                                <li key={i} className="flex gap-3 items-start">
                                    <span style={{ color: '#ef4444', marginTop: '4px' }}>•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                <div style={{ marginTop: '60px', padding: '24px', background: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', gap: '16px', alignItems: 'start' }}>
                    <AlertTriangle color="var(--accent-yellow)" size={24} style={{ flexShrink: 0 }} />
                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--accent-yellow)' }}>Disclaimer Penting</h3>
                        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                            SimpanYuk.co berhak menolak penitipan barang yang dianggap mencurigakan atau berbahaya. Kami tidak bertanggung jawab atas kerusakan kosmetik kecil (seperti goresan halus) pada koper/tas yang tidak menggunakan pelindung. Kehilangan barang berharga (perhiasan, uang tunai) yang tidak dideklarasikan sebelumnya bukan tanggung jawab kami.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Rules;

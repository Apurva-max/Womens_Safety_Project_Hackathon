import  { useState } from 'react';
import { Shield, Phone, MapPin,  UserPlus, Mic } from 'lucide-react';
import { motion } from 'framer-motion';

export default function App() {
  const [sos, setSos] = useState(false);
  const [contacts, setContacts] = useState(['Mom', 'Friend']);
  const [name, setName] = useState('');

  return (
    <>
      {/* ✅ Internal CSS */}
      <style>{`
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
        }

        .app {
          min-height: 100vh;
          padding: 20px;
          background: linear-gradient(135deg, #0f172a, #1e293b, #020617);
          color: white;
        }

        .container {
          max-width: 1100px;
          margin: auto;
        }

        .header {
          text-align: center;
          margin-bottom: 20px;
        }

        .header h1 {
          font-size: 32px;
        }

        .header p {
          color: #94a3b8;
        }

        .grid {
          display: grid;
          gap: 16px;
        }

        .grid-3 {
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        }

        .grid-2 {
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        }

        .card {
          background: #1e293b;
          padding: 20px;
          border-radius: 16px;
          box-shadow: 0 10px 20px rgba(0,0,0,0.4);
          transition: 0.3s;
        }

        .card:hover {
          transform: translateY(-5px);
        }

        .title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: bold;
          margin-bottom: 8px;
        }

        .button {
          padding: 10px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-weight: bold;
          margin-top: 10px;
          width: 100%;
        }

        .primary {
          background: #3b82f6;
          color: white;
        }

        .primary:hover {
          background: #2563eb;
        }

        .outline {
          border: 1px solid #64748b;
          background: transparent;
          color: #cbd5f5;
        }

        .outline:hover {
          background: #334155;
        }

        .sos {
          width: 100%;
          height: 100px;
          font-size: 26px;
          border-radius: 20px;
          background: #dc2626;
          color: white;
          font-weight: bold;
          margin-top: 20px;
          box-shadow: 0 0 25px rgba(220, 38, 38, 0.6);
          border: none;
          cursor: pointer;
        }

        .sos:hover {
          background: #b91c1c;
        }

        .alert {
          margin-top: 15px;
          padding: 15px;
          border: 1px solid red;
          border-radius: 10px;
          background: rgba(255,0,0,0.1);
        }

        .contact {
          background: #334155;
          padding: 10px;
          border-radius: 8px;
          margin-top: 5px;
        }

        .input-box {
          display: flex;
          gap: 10px;
          margin-top: 10px;
        }

        .input {
          padding: 10px;
          border-radius: 8px;
          border: none;
          width: 100%;
        }
      `}</style>

      <div className="app">
        <div className="container">

          {/* Header */}
          <div className="header">
            <h1>🚨 Smart Emergency Helper</h1>
            <p>Women / Student Safety Prototype</p>
          </div>

          {/* Top Cards */}
          <div className="grid grid-3">

            <div className="card">
              <div className="title"><Shield /> Safety Status</div>
              <p>{sos ? '🚨 Emergency Active' : '✅ You are Safe'}</p>
            </div>

            <div className="card">
              <div className="title"><MapPin /> Live Location</div>
              <p>Shahdara, Delhi</p>
              <button className="button outline">Open Map</button>
            </div>

            <div className="card">
              <div className="title"><Phone /> Fake Call</div>
              <button className="button primary">Incoming Call</button>
            </div>

          </div>

          {/* SOS */}
          <motion.div whileTap={{ scale: 0.9 }}>
            <button className="sos" onClick={() => setSos(!sos)}>
              🚨 {sos ? 'SOS SENT' : 'TAP FOR SOS'}
            </button>
          </motion.div>

          {/* Alert */}
          {sos && (
            <div className="alert">
              <p>📩 Alert sent to contacts</p>
              <p>📍 Location shared</p>
              <p>🎙️ Recording started</p>
            </div>
          )}

          {/* Bottom Section */}
          <div className="grid grid-2">

            {/* Contacts */}
            <div className="card">
              <div className="title"><UserPlus /> Trusted Contacts</div>

              {contacts.map((c, i) => (
                <div key={i} className="contact">{c}</div>
              ))}

              <div className="input-box">
                <input
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Add contact"
                />
                <button
                  className="button primary"
                  onClick={() => {
                    if (name) {
                      setContacts([...contacts, name]);
                      setName('');
                    }
                  }}
                >
                  Add
                </button>
              </div>
            </div>

            {/* Tools */}
            <div className="card">
              <div className="title"><Mic /> Emergency Tools</div>
              <button className="button outline">🎙️ Recording</button>
              <button className="button outline">🚓 Police</button>
              <button className="button outline">🏥 Hospital</button>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [contacts, setContacts] = useState([]);
  const [histories, setHistories] = useState([
    { title: 'Ir en tren', img: '/images/tren.png' },
    { title: 'Ir en auto', img: '/images/auto.png' },
    { title: 'Ir en avión', img: '/images/avion.png' },
    { title: 'Ir en bus', img: '/images/bus.png' },
  ]);
  const [speechRate, setSpeechRate] = useState(1);
  const [speechVolume, setSpeechVolume] = useState(1);

  // ⭐ DETECTAR SI ES DISPOSITIVO TÁCTIL
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detectar si es dispositivo táctil
    const touchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(touchDevice);
    
    // ⭐ DEBUGGING: Log para confirmar que la app carga
    console.log('✅ MatiClick cargado correctamente');
    console.log('📱 Es dispositivo táctil:', touchDevice);
    console.log('🌐 User Agent:', navigator.userAgent);
    
    // ⭐ PREVENIR COMPORTAMIENTOS POR DEFECTO EN ANDROID
    const preventDefaults = (e) => {
      // Solo prevenir ciertos eventos problemáticos
      if (e.type === 'touchmove' && e.touches.length > 1) {
        e.preventDefault(); // Prevenir zoom con dos dedos
      }
    };
    
    document.addEventListener('touchmove', preventDefaults, { passive: false });
    
    return () => {
      document.removeEventListener('touchmove', preventDefaults);
    };
  }, []);

  // ⭐ FUNCIÓN MEJORADA PARA HABLAR
  const speak = (text) => {
    try {
      // Cancelar cualquier discurso anterior
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text); 
      utterance.lang = 'es-419';
      utterance.rate = speechRate;
      utterance.volume = speechVolume;
      
      // ⭐ DEBUGGING
      console.log('🔊 Hablando:', text);
      
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      console.error('❌ Error en speech:', error);
    }
  };

  // ⭐ FUNCIÓN MEJORADA PARA MANEJAR CLICKS
  const handleButtonClick = (callback, label = '') => {
    return (e) => {
      try {
        // Prevenir comportamientos por defecto
        e.preventDefault();
        e.stopPropagation();
        
        // ⭐ DEBUGGING
        console.log('👆 Click/Touch detectado:', label);
        
        // Ejecutar callback
        if (typeof callback === 'function') {
          callback();
        } else {
          console.warn('⚠️ Callback no es función:', callback);
        }
      } catch (error) {
        console.error('❌ Error en handleButtonClick:', error);
      }
    };
  };

  // ⭐ FUNCIÓN COMBINADA PARA HABLAR Y CAMBIAR PANTALLA
  const handleNavigationClick = (targetScreen, label) => {
    return handleButtonClick(() => {
      speak(label);
      setScreen(targetScreen);
    }, `Navigate to ${label}`);
  };

  const handleAddContact = () => {
    const name = prompt('Nombre del contacto:');
    if (!name) return;
    
    const phone = prompt('Número telefónico ejemplo: (+56912345678)');
    if (!phone) return;
    
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.onchange = () => {
      if (fileInput.files && fileInput.files[0]) {
        const imgURL = URL.createObjectURL(fileInput.files[0]);
        setContacts([...contacts, { name, phone, img: imgURL }]);
      }
    };
    fileInput.click();
  };

  const handleCallContact = (phoneNumber) => {
    if (phoneNumber) {
      console.log('📞 Llamando a:', phoneNumber);
      window.open(`tel:${phoneNumber}`);
    } else {
      speak("Este contacto no tiene número registrado");
    }
  };

  const handleWhatsAppContact = (phoneNumber) => {
    if (phoneNumber) {
      const formattedNumber = phoneNumber.replace(/\D/g, '');
      console.log('💬 WhatsApp a:', formattedNumber);
      window.open(`https://wa.me/${formattedNumber}`);
    } else {
      speak("Este contacto no tiene número registrado");
    }
  };

  const handleEditContact = (index) => {
    const name = prompt('Editar nombre:', contacts[index].name);
    const phone = prompt('Editar número:', contacts[index].phone);
    if (name && phone) {
      const updatedContacts = [...contacts];
      updatedContacts[index] = { ...updatedContacts[index], name, phone };
      setContacts(updatedContacts);
    }
  };

  const handleDeleteContact = (index) => {
    if (confirm('¿Eliminar este contacto?')) {
      setContacts(contacts.filter((_, i) => i !== index));
    }
  };

  const handleAddHistory = () => {
    const title = prompt('Nombre de la Historia:');
    if (!title) return;
    
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.onchange = () => {
      if (fileInput.files && fileInput.files[0]) {
        const imgURL = URL.createObjectURL(fileInput.files[0]);
        setHistories([...histories, { title, img: imgURL }]);
      }
    };
    fileInput.click();
  };

  const handleEditHistory = (index) => {
    const title = prompt('Editar título:', histories[index].title);
    if (!title) return;
    
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.onchange = () => {
      if (fileInput.files && fileInput.files[0]) {
        const imgURL = URL.createObjectURL(fileInput.files[0]);
        const updatedHistories = [...histories];
        updatedHistories[index] = { title, img: imgURL };
        setHistories(updatedHistories);
      }
    };
    fileInput.click();
  };

  const handleDeleteHistory = (index) => {
    if (confirm('¿Eliminar esta historia?')) {
      setHistories(histories.filter((_, i) => i !== index));
    }
  };

  const getCurrentTime = () => {
    const now = new Date();
    const timeString = now.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
    speak('La hora actual es ' + timeString);
  };

  const screens = {
    home: (
      <div className="screen">
        <div className="header">
          <img src="/images/logo.png" alt="Logo" />
          <h1>MatiClick</h1>
        </div>
        <div className="grid">
          {[
            { label: 'Necesidades', img: '/images/necesidades.png', screen: 'necesidades' },
            { label: 'Sentimientos', img: '/images/sentimientos.png', screen: 'sentimientos' },
            { label: 'Diversión', img: '/images/diversion.png', screen: 'diversion' },
            { label: 'Descanso', img: '/images/descanso.png', screen: 'descanso' },
            { label: 'Comida', img: '/images/comida.png', screen: 'comida' },
            { label: 'Ayuda', img: '/images/ayuda.png', screen: 'ayuda' },
            { label: 'Historias', img: '/images/historias.png', screen: 'historias' },
            { label: 'Acerca de...', img: '/images/acerca.png', screen: 'acercade' },
            { label: 'Ajustes', img: '/images/ajustes.png', screen: 'ajustes' },
          ].map((btn, idx) => (
            <div 
              key={idx} 
              className="button" 
              onClick={handleNavigationClick(btn.screen, btn.label)}
              // ⭐ AGREGAR TOUCH EVENTS PARA MEJOR COMPATIBILIDAD
              onTouchEnd={isTouchDevice ? handleNavigationClick(btn.screen, btn.label) : undefined}
            >
              <img src={btn.img} alt={btn.label} />
              <span>{btn.label}</span>
            </div>   
          ))}
        </div>
      </div>
    ),
    necesidades: <ActionScreen title="Mis Necesidades" onBack={() => setScreen('home')} actions={[
      { label: 'Quiero agua', img: '/images/agua.png' },
      { label: 'Ir al baño (pipí)', img: '/images/pipi.png' },
      { label: 'Ir al baño (popó)', img: '/images/popo.png' },
      { label: 'Ducharme', img: '/images/ducha.png' },
    ]} isTouchDevice={isTouchDevice} />,
    sentimientos: <ActionScreen title="Mis Sentimientos" onBack={() => setScreen('home')} actions={[
      { label: 'Feliz', img: '/images/feliz.png' },
      { label: 'Triste', img: '/images/triste.png' },
      { label: 'Enojado', img: '/images/enojado.png' },
      { label: 'Cansado', img: '/images/cansado.png' },
    ]} isTouchDevice={isTouchDevice} />,
    diversion: <ActionScreen title="Quiero Divertirme" onBack={() => setScreen('home')} actions={[
      { label: 'Jugar', img: '/images/jugar.png' },
      { label: 'Ir a la plaza', img: '/images/plaza.png' },
      { label: 'Ir a la playa', img: '/images/playa.png' },
    ]} isTouchDevice={isTouchDevice} />,
    descanso: (
      <div className="screen">
        <h2>Descanso</h2>
        <div className="grid">
          <div 
            className="button" 
            onClick={handleButtonClick(() => speak('Quiero dormir'), 'Dormir')}
            onTouchEnd={isTouchDevice ? handleButtonClick(() => speak('Quiero dormir'), 'Dormir') : undefined}
          >
            <img src="/images/dormir.png" alt="Dormir" />
            <span>Quiero dormir</span>
          </div>
          <div 
            className="button" 
            onClick={handleButtonClick(() => speak('Quiero descansar'), 'Descansar')}
            onTouchEnd={isTouchDevice ? handleButtonClick(() => speak('Quiero descansar'), 'Descansar') : undefined}
          >
            <img src="/images/descansar.png" alt="Descansar" />
            <span>Quiero descansar</span>
          </div>
          <div 
            className="button" 
            onClick={handleButtonClick(getCurrentTime, 'Hora')}
            onTouchEnd={isTouchDevice ? handleButtonClick(getCurrentTime, 'Hora') : undefined}
          >
            <img src="/images/hora.png" alt="Hora" />
            <span>¿Qué hora es?</span>
          </div>
        </div>
        <button 
          className="volver" 
          onClick={handleButtonClick(() => setScreen('home'), 'Volver')}
          onTouchEnd={isTouchDevice ? handleButtonClick(() => setScreen('home'), 'Volver') : undefined}
        >
          Volver
        </button>
      </div>
    ),
    comida: <ActionScreen title="Hora de Comer" onBack={() => setScreen('home')} actions={[
      { label: 'Comer', img: '/images/comer.png' },
      { label: 'Fruta', img: '/images/fruta.png' },
      { label: 'Dulce', img: '/images/dulce.png' },
      { label: 'Algo rico', img: '/images/rico.png' },
    ]} isTouchDevice={isTouchDevice} />,
    ayuda: (
      <div className="screen">
        <h2>Necesito Ayuda</h2>
        <div className="grid">
          <div 
            className="button" 
            onClick={handleButtonClick(() => speak('Necesito ayuda'), 'Ayuda')}
            onTouchEnd={isTouchDevice ? handleButtonClick(() => speak('Necesito ayuda'), 'Ayuda') : undefined}
          >
            <img src="/images/ayuda_icon.png" alt="Ayuda" />
            <span>Ayuda</span>
          </div>
          <div 
            className="button" 
            onClick={handleButtonClick(() => speak('Dame la mano'), 'Dame la mano')}
            onTouchEnd={isTouchDevice ? handleButtonClick(() => speak('Dame la mano'), 'Dame la mano') : undefined}
          >
            <img src="/images/mano.png" alt="Mano" />
            <span>Dame la mano</span>
          </div>
          <div 
            className="button" 
            onClick={handleButtonClick(handleAddContact, 'Agregar Contacto')}
            onTouchEnd={isTouchDevice ? handleButtonClick(handleAddContact, 'Agregar Contacto') : undefined}
          >
            <img src="/images/llamar.png" alt="Agregar" />
            <span>Agregar Contacto</span>
          </div>
        </div>
        {contacts.map((c, idx) => (
          <div key={idx} className="contact-card">
            <div className="contact-image-container">
              {c.img ? (
                <img 
                  src={c.img} 
                  alt={c.name} 
                  className="contact-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const fallback = document.createElement('div');
                    fallback.className = 'contact-fallback';
                    fallback.textContent = c.name.charAt(0).toUpperCase();
                    e.target.parentNode.appendChild(fallback);
                  }}
                />
              ) : (
                <div className="contact-fallback">
                  {c.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            
            <div className="contact-info">
              <span className="contact-name">{c.name}</span>
              <span className="contact-phone">{c.phone}</span>
            </div>
            
            <div className="contact-buttons">
              <button 
                className="call-btn"
                onClick={handleButtonClick(() => handleCallContact(c.phone), 'Llamar')}
                onTouchEnd={isTouchDevice ? handleButtonClick(() => handleCallContact(c.phone), 'Llamar') : undefined}
                title="Llamar"
              >
                📞
              </button>
              <button 
                className="whatsapp-btn" 
                onClick={handleButtonClick(() => handleWhatsAppContact(c.phone), 'WhatsApp')}
                onTouchEnd={isTouchDevice ? handleButtonClick(() => handleWhatsAppContact(c.phone), 'WhatsApp') : undefined}
              >
                <img 
                  src="/images/whatsapp-icon.png" 
                  alt="WhatsApp"
                  className="whatsapp-icon"
                />
              </button>
              <button 
                className="edit-btn"
                onClick={handleButtonClick(() => handleEditContact(idx), 'Editar')}
                onTouchEnd={isTouchDevice ? handleButtonClick(() => handleEditContact(idx), 'Editar') : undefined}
                title="Editar"
              >
                ✏️
              </button>
              <button 
                className="delete-btn"
                onClick={handleButtonClick(() => handleDeleteContact(idx), 'Eliminar')}
                onTouchEnd={isTouchDevice ? handleButtonClick(() => handleDeleteContact(idx), 'Eliminar') : undefined}
                title="Eliminar"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
        <button 
          className="volver" 
          onClick={handleButtonClick(() => setScreen('home'), 'Volver')}
          onTouchEnd={isTouchDevice ? handleButtonClick(() => setScreen('home'), 'Volver') : undefined}
        >
          Volver
        </button>
      </div>
    ),
    historias: (
      <div className="screen">
        <h2>Mis Historias</h2>
        <div className="grid">
          {histories.map((h, idx) => (
            <div key={idx} className="story-card">
              <img 
                src={h.img} 
                alt={h.title} 
                onClick={handleButtonClick(() => speak(h.title), h.title)}
                onTouchEnd={isTouchDevice ? handleButtonClick(() => speak(h.title), h.title) : undefined}
              />
              <span>{h.title}</span>
              <div className="story-buttons">
                <button 
                  onClick={handleButtonClick(() => handleEditHistory(idx), 'Editar Historia')}
                  onTouchEnd={isTouchDevice ? handleButtonClick(() => handleEditHistory(idx), 'Editar Historia') : undefined}
                >
                  ✏️
                </button>
                <button 
                  onClick={handleButtonClick(() => handleDeleteHistory(idx), 'Eliminar Historia')}
                  onTouchEnd={isTouchDevice ? handleButtonClick(() => handleDeleteHistory(idx), 'Eliminar Historia') : undefined}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
          <div 
            className="button" 
            onClick={handleButtonClick(handleAddHistory, 'Agregar Historia')}
            onTouchEnd={isTouchDevice ? handleButtonClick(handleAddHistory, 'Agregar Historia') : undefined}
          >
            <img src="/images/agregar.png" alt="Agregar" />
            <span>Agregar Historia</span>
          </div>
        </div>
        <button 
          className="volver" 
          onClick={handleButtonClick(() => setScreen('home'), 'Volver')}
          onTouchEnd={isTouchDevice ? handleButtonClick(() => setScreen('home'), 'Volver') : undefined}
        >
          Volver
        </button>
      </div>
    ),
    acercade: (
      <div className="screen flex items-center justify-center p-4 bg-gradient-to-br from-orange-400 via-pink-400 to-purple-500">
        <div className="bg-white bg-opacity-95 rounded-xl shadow-xl p-8 max-w-md w-full text-center backdrop-blur-sm">
          <div className="mb-6">
            <div className="w-24 h-24 mx-auto rounded-full shadow-lg bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center border-4 border-orange-300 overflow-hidden">
              <img 
                src="images/acerca.png" 
                alt="Javier Ruiz Arismendi"
                className="w-full h-full rounded-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <span className="text-white font-bold text-2xl hidden"></span>
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Javier Ruiz Arismendi</h2>
          <p className="text-gray-600 mb-4">Versión 1.0</p>
          
          <p className="text-gray-700 italic mb-8">
            "Esta app fue creada con mucho amor para la comunicación más efectiva de Mati y otras personitas maravillosas."
          </p>

          <div className="flex space-x-8 mb-16">
            <button 
              onClick={handleButtonClick(() => window.open('tel:+56937204965'), 'Llamar')}
              onTouchEnd={isTouchDevice ? handleButtonClick(() => window.open('tel:+56937204965'), 'Llamar') : undefined}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white py-6 px-8 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center space-x-3 hover:shadow-xl transform hover:-translate-y-1"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-bold text-lg">Llamar</span>
            </button>
            
            <button 
              onClick={handleButtonClick(() => window.open('mailto:jera.bkr@gmail.com'), 'Correo')}
              onTouchEnd={isTouchDevice ? handleButtonClick(() => window.open('mailto:jera.bkr@gmail.com'), 'Correo') : undefined}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-6 px-8 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center space-x-3 hover:shadow-xl transform hover:-translate-y-1"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-bold text-lg">Correo</span>
            </button>
          </div>

          <button
            onClick={handleButtonClick(() => setScreen('home'), 'Volver')}
            onTouchEnd={isTouchDevice ? handleButtonClick(() => setScreen('home'), 'Volver') : undefined}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 px-8 rounded-xl shadow-md transition-all duration-200 font-bold text-lg hover:shadow-lg transform hover:-translate-y-1"
          >
            Volver
          </button>
        </div>
      </div>
    ),
    ajustes: (
      <div className="screen">
        <h2>Ajustes de Voz</h2>
        <label>Velocidad: 
          <input 
            type="range" 
            min="0.5" 
            max="2" 
            step="0.1" 
            value={speechRate} 
            onChange={(e) => setSpeechRate(e.target.value)}
            onTouchEnd={isTouchDevice ? (e) => setSpeechRate(e.target.value) : undefined}
          />
        </label>
        <label>Volumen: 
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.1" 
            value={speechVolume} 
            onChange={(e) => setSpeechVolume(e.target.value)}
            onTouchEnd={isTouchDevice ? (e) => setSpeechVolume(e.target.value) : undefined}
          />
        </label>
        <button 
          className="volver" 
          onClick={handleButtonClick(() => setScreen('home'), 'Volver')}
          onTouchEnd={isTouchDevice ? handleButtonClick(() => setScreen('home'), 'Volver') : undefined}
        >
          Volver
        </button>
      </div>
    ),
  };

  return screens[screen] || <div>Error</div>;
}

// ⭐ COMPONENTE ACTIONSCREEN MEJORADO
function ActionScreen({ title, actions, onBack, isTouchDevice = false }) {
  const handleClick = (label) => {
    try {
      console.log('🔊 ActionScreen hablando:', label);
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(label);
      utterance.lang = 'es-419';
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      console.error('❌ Error en ActionScreen speech:', error);
    }
  };

  const handleButtonClick = (callback, label = '') => {
    return (e) => {
      try {
        e.preventDefault();
        e.stopPropagation();
        console.log('👆 ActionScreen click:', label);
        callback();
      } catch (error) {
        console.error('❌ Error en ActionScreen click:', error);
      }
    };
  };

  return (
    <div className="screen">
      <h2>{title}</h2>
      <div className="grid">
        {actions.map((a, idx) => (
          <div 
            key={idx} 
            className="button" 
            onClick={handleButtonClick(() => handleClick(a.label), a.label)}
            onTouchEnd={isTouchDevice ? handleButtonClick(() => handleClick(a.label), a.label) : undefined}
          >
            <img src={a.img} alt={a.label} />
            <span>{a.label}</span>
          </div>
        ))}
      </div>
      <button 
        className="volver" 
        onClick={handleButtonClick(onBack, 'Volver')}
        onTouchEnd={isTouchDevice ? handleButtonClick(onBack, 'Volver') : undefined}
      >
        Volver
      </button>
    </div>
  );
}










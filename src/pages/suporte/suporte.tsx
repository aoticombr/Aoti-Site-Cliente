import React from 'react';
import './suporte.scss';
import SuporteForm from '../../components/suporte-form/SuporteForm';


export default function ModuloSuporte() {
  return (
    <div className="suporte-container">
      <div className="suporte-content">
        <div className="suporte-header">
          <h1>Central de Suporte</h1>
          <p className="suporte-description">
            Caro usuário, use nosso atalho no canto da tela para falar com nosso suporte e comercial
          </p>
        </div>
        
        <div className="suporte-image-container">
          <img 
            alt="Chat de suporte" 
            src="img/chat.png" 
            className="suporte-chat-image"
          />
        </div>
        
        <div className="suporte-info">
          <p>Estamos aqui para ajudar você!</p>
          <p>Clique no ícone de chat para iniciar uma conversa.</p>
        </div>
        
        {/* <SuporteForm/> */}
      </div>
    </div>
  );
}

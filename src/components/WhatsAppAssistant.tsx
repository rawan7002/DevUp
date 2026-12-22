import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Send, Sparkles, X } from 'lucide-react';

interface WhatsAppAssistantProps {
  visible: boolean;
}

const WHATSAPP_NUMBER = '5511968406653';

const CLIENT_THOUGHTS = [
  {
    id: 'catalogo',
    label: 'Quero um catálogo online para vender no WhatsApp',
    message:
      'Olá, DevUp! Estava pensando em criar um catálogo online para meus clientes escolherem os produtos e enviarem o pedido direto no WhatsApp. Podemos conversar?',
  },
  {
    id: 'sistema',
    label: 'Preciso organizar minha empresa com um sistema sob medida',
    message:
      'Olá, DevUp! Quero tirar minha operação das planilhas e criar um sistema sob medida para a minha empresa. Como funciona o orçamento?',
  },
  {
    id: 'app',
    label: 'Tenho uma ideia de aplicativo e quero tirar do papel',
    message:
      'Olá, DevUp! Tenho uma ideia de aplicativo para celular e gostaria de entender prazos e investimento para desenvolver com vocês.',
  },
  {
    id: 'site',
    label: 'Quero um site moderno e rápido para minha marca',
    message:
      'Olá, DevUp! Quero desenvolver um site profissional moderno e rápido para apresentar minha empresa e gerar mais contatos.',
  },
  {
    id: 'automacao',
    label: 'Quero integrar ferramentas ou automatizar processos',
    message:
      'Olá, DevUp! Preciso integrar sistemas ou automatizar parte da operação da minha empresa. Podemos alinhar os detalhes?',
  },
];

const URGENCY_OPTIONS = [
  'Quero começar o quanto antes',
  'Estou planejando para este mês',
  'Só quero entender valores primeiro',
];

export function WhatsAppAssistant({ visible }: WhatsAppAssistantProps) {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(CLIENT_THOUGHTS[0].id);
  const [urgency, setUrgency] = useState<string>(URGENCY_OPTIONS[0]);
  const [customNote, setCustomNote] = useState('');

  const selected =
    CLIENT_THOUGHTS.find((item) => item.id === selectedId) ?? CLIENT_THOUGHTS[0];

  const finalMessage = [
    selected.message,
    `Momento: ${urgency}.`,
    customNote.trim() ? `Detalhes extras: ${customNote.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(finalMessage)}`;

  return (
    <div className={`wa-assistant${visible || open ? ' is-visible' : ''}`}>
      {open && (
        <div
          className="wa-panel"
          role="dialog"
          aria-label="Atendimento rápido no WhatsApp"
        >
          <div className="wa-panel-head">
            <div className="wa-panel-title">
              <Sparkles size={16} className="wa-accent-icon" aria-hidden="true" />
              <div>
                <strong>Atendimento DevUp</strong>
                <span>Escolha o que você tem em mente</span>
              </div>
            </div>
            <button
              type="button"
              className="wa-close"
              onClick={() => setOpen(false)}
              aria-label="Fechar atendimento rápido"
            >
              <X size={18} />
            </button>
          </div>

          <div className="wa-panel-body">
            <div className="wa-thoughts" role="radiogroup" aria-label="Intenção do projeto">
              {CLIENT_THOUGHTS.map((thought) => {
                const isActive = thought.id === selectedId;
                return (
                  <button
                    key={thought.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    className={`wa-thought-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => setSelectedId(thought.id)}
                  >
                    {thought.label}
                  </button>
                );
              })}
            </div>

            <div className="wa-urgency">
              <span className="wa-label">Qual o seu momento?</span>
              <div className="wa-urgency-row">
                {URGENCY_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`wa-urgency-opt${urgency === option ? ' is-active' : ''}`}
                    onClick={() => setUrgency(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <label className="wa-custom">
              <span className="wa-label">Quer acrescentar algo? (opcional)</span>
              <input
                id="wa-custom-note"
                name="wa-note"
                type="text"
                placeholder="Ex: loja de roupas, clínica, delivery..."
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
              />
            </label>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary wa-send-btn"
              onClick={() => setOpen(false)}
            >
              <Send size={16} aria-hidden="true" />
              Iniciar conversa no WhatsApp
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        className="whatsapp-fab"
        aria-expanded={open}
        aria-label={open ? 'Fechar assistente de WhatsApp' : 'Abrir atendimento rápido no WhatsApp'}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? <X size={20} aria-hidden="true" /> : <MessageCircle size={20} aria-hidden="true" />}
        <span>{open ? 'Fechar' : 'Atendimento WhatsApp'}</span>
      </button>
    </div>
  );
}

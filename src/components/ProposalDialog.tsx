import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';

interface ProposalDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ProposalDialog({ open, onClose }: ProposalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Aplicação Web');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:devup.sergipe@gmail.com?subject=${encodeURIComponent(
    `Proposta DevUp - ${scope}`,
  )}&body=${encodeURIComponent(
    `Nome: ${name}\nE-mail: ${email}\nEscopo: ${scope}\n\nResumo:\n${message || 'Sem detalhes adicionais.'}`,
  )}`;

  const whatsappHref = `https://wa.me/5511968406653?text=${encodeURIComponent(
    `Olá, DevUp! Meu nome é ${name} (${email}).\nQuero orçamento para: ${scope}.\n\nResumo: ${message || 'Podemos conversar sobre o projeto?'}`,
  )}`;

  return (
    <dialog
      ref={dialogRef}
      className="proposal-dialog"
      onCancel={onClose}
      aria-labelledby="dialog-title"
    >
      <div className="dialog-shell">
        <div className="dialog-head">
          <h2 id="dialog-title">Iniciar projeto com a DevUp</h2>
          <button
            type="button"
            className="dialog-close"
            onClick={onClose}
            aria-label="Fechar janela"
          >
            <X size={20} />
          </button>
        </div>

        {submitted ? (
          <div className="dialog-success" role="status">
            <div className="success-icon" aria-hidden="true">
              <Check size={22} />
            </div>
            <h3>Solicitação pronta para envio</h3>
            <p>
              Obrigado, {name}. Clique abaixo para encaminhar o escopo de {scope.toLowerCase()} para devup.sergipe@gmail.com e retornaremos para {email} em até 1 dia útil.
            </p>
            <div className="hero-actions">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-cobalt"
              >
                Enviar no WhatsApp
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={mailtoHref} className="btn-ghost">
                Enviar por e-mail
              </a>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                  onClose();
                }}
              >
                Concluir
              </button>
            </div>
          </div>
        ) : (
          <form className="dialog-form" onSubmit={handleSubmit}>
            <div className="dialog-grid">
              <label className="dialog-field">
                <span>Nome</span>
                <input
                  id="proposal-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="dialog-field">
                <span>E-mail corporativo</span>
                <input
                  id="proposal-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="voce@empresa.com.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
            </div>

            <label className="dialog-field">
              <span>O que vamos construir</span>
              <select id="proposal-scope" name="scope" value={scope} onChange={(e) => setScope(e.target.value)}>
                <option value="Aplicação Web">Aplicação Web</option>
                <option value="Catálogo Online">Catálogo Online</option>
                <option value="Aplicativo Mobile">Aplicativo Mobile</option>
                <option value="APIs e Infraestrutura Cloud">APIs e Infraestrutura Cloud</option>
                <option value="Sistema completo sob medida">Sistema completo sob medida</option>
              </select>
            </label>

            <label className="dialog-field">
              <span>Resumo do objetivo</span>
              <textarea
                id="proposal-message"
                name="message"
                rows={4}
                placeholder="Descreva o desafio principal e o prazo desejado."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>

            <div className="dialog-actions">
              <button type="submit" className="btn-cobalt">
                Enviar solicitação
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}

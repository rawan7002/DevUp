import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';

const WHATSAPP_NUMBER = '5511968406653';

type ProjectType = 'catalogo' | 'web' | 'mobile' | 'automacao';
type TierLevel = 'essencial' | 'completo' | 'sobmedida';

const PROJECT_TYPES: { id: ProjectType; label: string }[] = [
  { id: 'catalogo', label: 'Catálogo Online' },
  { id: 'web', label: 'Site ou Sistema Web' },
  { id: 'mobile', label: 'Aplicativo Mobile' },
  { id: 'automacao', label: 'Integrações e Automação' },
];

const TIERS: { id: TierLevel; label: string; hint: string }[] = [
  { id: 'essencial', label: 'Essencial', hint: 'Lançamento rápido e objetivo' },
  { id: 'completo', label: 'Completo', hint: 'Painel de gestão e recursos extras' },
  { id: 'sobmedida', label: 'Sob medida', hint: 'Regras próprias e alta escala' },
];

const ESTIMATES: Record<
  ProjectType,
  Record<TierLevel, { timeline: string; summary: string; includes: string[] }>
> = {
  catalogo: {
    essencial: {
      timeline: '7 a 10 dias',
      summary: 'Vitrine digital rápida para apresentar produtos e receber pedidos organizados no WhatsApp.',
      includes: [
        'Layout exclusivo com a identidade da marca',
        'Busca por categoria e variações de produto',
        'Carrinho com envio direto para o WhatsApp',
      ],
    },
    completo: {
      timeline: '12 a 18 dias',
      summary: 'Catálogo profissional com painel próprio para cadastrar produtos, preços e promoções.',
      includes: [
        'Painel simples para gerenciar produtos e fotos',
        'Cupons, destaque de ofertas e filtros avançados',
        'Pedido formatado no WhatsApp com cálculo automático',
      ],
    },
    sobmedida: {
      timeline: '3 a 5 semanas',
      summary: 'Catálogo conectado ao estoque, tabelas diferenciadas por cliente e pagamento integrado.',
      includes: [
        'Área do cliente com histórico de pedidos',
        'Integração com pagamento online e frete',
        'Sincronização com sistema interno da empresa',
      ],
    },
  },
  web: {
    essencial: {
      timeline: '2 a 3 semanas',
      summary: 'Site institucional ou portal de captação pensado para gerar autoridade e contatos.',
      includes: [
        'Design autoral responsivo para celular e computador',
        'Formulários e atendimento direto no WhatsApp',
        'Otimização de velocidade e publicação inclusa',
      ],
    },
    completo: {
      timeline: '4 a 6 semanas',
      summary: 'Sistema web com login, permissões de equipe, relatórios e gestão diária em um só lugar.',
      includes: [
        'Painel administrativo com controle de acessos',
        'Relatórios claros e exportação de dados',
        'Entregas semanais para acompanhamento real',
      ],
    },
    sobmedida: {
      timeline: '6 a 10 semanas',
      summary: 'Plataforma completa para operação crítica, múltiplos perfis e crescimento contínuo.',
      includes: [
        'Arquitetura desenhada para alto volume de uso',
        'Integrações financeiras e notificações automáticas',
        'Monitoramento contínuo e documentação completa',
      ],
    },
  },
  mobile: {
    essencial: {
      timeline: '4 a 6 semanas',
      summary: 'Primeira versão funcional do aplicativo para validar com usuários reais no celular.',
      includes: [
        'Experiência fluida para iOS e Android',
        'Fluxo principal validado e interface intuitiva',
        'Acompanhamento completo para publicação nas lojas',
      ],
    },
    completo: {
      timeline: '6 a 9 semanas',
      summary: 'Aplicativo completo com notificações, área logada e painel web de gerenciamento.',
      includes: [
        'Funcionamento confiável mesmo com internet instável',
        'Notificações push e autenticação segura',
        'Painel administrativo para acompanhar a operação',
      ],
    },
    sobmedida: {
      timeline: '8 a 12 semanas',
      summary: 'Aplicativo de operação em campo ou produto digital com recursos avançados.',
      includes: [
        'Modo offline com sincronização automática',
        'Rastreamento, captura de fotos e assinatura digital',
        'Suporte dedicado e plano de evolução contínua',
      ],
    },
  },
  automacao: {
    essencial: {
      timeline: '1 a 2 semanas',
      summary: 'Conexão direta entre suas ferramentas atuais para eliminar retrabalho manual.',
      includes: [
        'Integração entre site, WhatsApp e planilhas/CRM',
        'Alertas automáticos para novos contatos e pedidos',
        'Testes em ambiente real antes de ativar',
      ],
    },
    completo: {
      timeline: '2 a 4 semanas',
      summary: 'Fluxos automatizados de atendimento, faturamento e sincronização entre sistemas.',
      includes: [
        'Orquestração de dados sem erros manuais',
        'Painel de acompanhamento das integrações',
        'Segurança e criptografia em todas as trocas',
      ],
    },
    sobmedida: {
      timeline: '4 a 7 semanas',
      summary: 'Infraestrutura dedicada para conectar múltiplos sistemas, parceiros e grandes volumes.',
      includes: [
        'Alta disponibilidade e tolerância a picos de acesso',
        'Logs detalhados e alertas preventivos',
        'Autonomia total para sua equipe expandir depois',
      ],
    },
  },
};

export function ScopeEstimator() {
  const [projectType, setProjectType] = useState<ProjectType>('catalogo');
  const [tier, setTier] = useState<TierLevel>('completo');

  const current = ESTIMATES[projectType][tier];
  const typeLabel =
    PROJECT_TYPES.find((item) => item.id === projectType)?.label ?? 'Projeto';
  const tierLabel = TIERS.find((item) => item.id === tier)?.label ?? 'Completo';

  const whatsappText = `Olá, DevUp! Simulei um projeto no site:\n- Tipo: ${typeLabel}\n- Nível: ${tierLabel}\n- Prazo estimado: ${current.timeline}\n\nGostaria de receber uma proposta para esse escopo.`;
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="estimator-box reveal">
      <div className="estimator-controls">
        <div className="estimator-group">
          <span className="estimator-label">O que você quer construir?</span>
          <div className="estimator-pills" role="tablist" aria-label="Tipo de projeto">
            {PROJECT_TYPES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={projectType === item.id}
                className={`estimator-pill${projectType === item.id ? ' is-active' : ''}`}
                onClick={() => setProjectType(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="estimator-group">
          <span className="estimator-label">Qual o nível ideal para o seu momento?</span>
          <div className="estimator-tiers" role="radiogroup" aria-label="Nível do projeto">
            {TIERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={tier === item.id}
                className={`estimator-tier${tier === item.id ? ' is-active' : ''}`}
                onClick={() => setTier(item.id)}
              >
                <strong>{item.label}</strong>
                <span>{item.hint}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="estimator-result">
        <div className="estimator-timeline">
          <Clock size={16} aria-hidden="true" />
          <span>Prazo médio: {current.timeline}</span>
        </div>

        <h3>
          {typeLabel} · {tierLabel}
        </h3>
        <p className="estimator-summary">{current.summary}</p>

        <ul className="estimator-list">
          {current.includes.map((point) => (
            <li key={point}>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="btn-primary estimator-cta"
        >
          Receber orçamento desse escopo no WhatsApp
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

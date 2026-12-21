export type PillarId = 'web' | 'mobile' | 'api';

export interface EngineeringPillar {
  id: PillarId;
  label: string;
  headline: string;
  summary: string;
  stack: string;
  cycle: string;
  layers: {
    name: string;
    detail: string;
  }[];
}

export interface CaseStudy {
  id: PillarId;
  client: string;
  sector: string;
  title: string;
  outcome: string;
  summary: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export const PILLARS: EngineeringPillar[] = [
  {
    id: 'web',
    label: 'Aplicações Web',
    headline: 'Sistemas web rápidos e fáceis de evoluir',
    summary:
      'Portais corporativos, plataformas SaaS e painéis operacionais construídos com foco em velocidade de resposta e clareza de uso.',
    stack: 'React, TypeScript, Next.js e Vite',
    cycle: 'Primeira versão em produção em 4 a 6 semanas',
    layers: [
      { name: 'Interface', detail: 'Design system modular e acessível' },
      { name: 'Estado e Dados', detail: 'Sincronização em tempo real e cache local' },
      { name: 'Deploy', detail: 'CDN global com integração contínua' },
    ],
  },
  {
    id: 'mobile',
    label: 'Apps Mobile',
    headline: 'Experiência fluida no bolso do usuário',
    summary:
      'Aplicativos para iOS e Android com funcionamento offline, biometria e publicação assistida nas lojas oficiais.',
    stack: 'React Native, Expo, Swift e Kotlin',
    cycle: 'Protótipo navegável em 2 semanas e publicação em 8 semanas',
    layers: [
      { name: 'Experiência Nativa', detail: 'Gestos fluidos a 60 quadros por segundo' },
      { name: 'Modo Offline', detail: 'Fila de sincronização segura sem perda de dados' },
      { name: 'Telemetria', detail: 'Monitoramento de falhas e atualizações OTA' },
    ],
  },
  {
    id: 'api',
    label: 'APIs e Cloud',
    headline: 'Infraestrutura preparada para escalar sem sustos',
    summary:
      'Serviços distribuídos, integrações de pagamento e bancos de dados estruturados com observabilidade desde o primeiro dia.',
    stack: 'Node.js, Python, PostgreSQL, Firebase e GCP',
    cycle: 'Arquitetura validada e ambiente de homologação em 2 semanas',
    layers: [
      { name: 'Camada de API', detail: 'Contratos tipados, autenticação e rate limiting' },
      { name: 'Persistência', detail: 'Modelagem relacional e backups automatizados' },
      { name: 'Observabilidade', detail: 'Logs estruturados, alertas e métricas de latência' },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'web',
    client: 'Vértice Tesouraria',
    sector: 'Gestão Financeira',
    title: 'Conciliação bancária em segundos para equipes financeiras',
    outcome: 'Redução de 68% no tempo de fechamento mensal',
    summary:
      'Substituímos planilhas fragmentadas por uma plataforma web unificada com importação automática de extratos e trilha de auditoria.',
  },
  {
    id: 'mobile',
    client: 'RotaFácil Logística',
    sector: 'Operações em Campo',
    title: 'Rastreamento de entregas com operação garantida offline',
    outcome: 'Mais de 14 mil entregas registradas por dia sem falhas',
    summary:
      'Aplicativo para motoristas com captura de comprovante fotográfico, assinatura digital e sincronização automática ao recuperar sinal.',
  },
  {
    id: 'api',
    client: 'Núcleo Saúde',
    sector: 'Integrador Clínico',
    title: 'Barramento de APIs conectando clínicas e laboratórios',
    outcome: 'Disponibilidade de 99,97% com picos de 4 mil requisições por segundo',
    summary:
      'Arquitetura orientada a eventos para troca segura de laudos e agendamentos com criptografia em trânsito e em repouso.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Diagnóstico de produto e arquitetura',
    description:
      'Mapeamos regras de negócio, fluxos críticos e restrições técnicas antes de escrever a primeira linha de código.',
  },
  {
    title: 'Entregas semanais em ambiente real',
    description:
      'Você acompanha o avanço do software toda semana em um link de homologação funcional, sem surpresas no final.',
  },
  {
    title: 'Código testado e pronto para crescer',
    description:
      'Entregamos testes automatizados, documentação clara e infraestrutura configurada para a sua equipe assumir quando quiser.',
  },
];

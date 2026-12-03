import type { Project } from './constants'
import type { Locale } from './i18n'

export const observabilityLabId = 'observability-sre-lab'

const competencies = {
  pt: [
    'Observabilidade de aplicações',
    'Monitoramento de serviços distribuídos',
    'Containerização',
    'Centralização de logs',
    'Rastreamento distribuído',
    'Dashboards como código',
    'Alertas',
    'Fundamentos de SRE',
    'Testes de carga',
    'Resposta a incidentes',
  ],
  en: [
    'Application observability',
    'Distributed service monitoring',
    'Containerization',
    'Centralized logging',
    'Distributed tracing',
    'Dashboards as code',
    'Alerting',
    'SRE fundamentals',
    'Load testing',
    'Incident response',
  ],
}

const observabilityStack = [
  ['Java 21', 'Spring Boot', 'Maven', 'Spring Actuator', 'Micrometer'],
  [
    'Docker',
    'Docker Compose',
    'Multi-stage builds',
    'Non-root runtime',
    'Docker networks & volumes',
  ],
  [
    'Prometheus',
    'PromQL',
    'Grafana',
    'Grafana Loki',
    'Grafana Alloy',
    'LogQL',
    'OpenTelemetry Java Agent',
    'Grafana Tempo',
    'TraceQL',
  ],
  [
    'Alertmanager',
    'Blackbox Exporter',
    'k6',
    'promtool',
    'SLIs & SLOs',
    'Error Budget',
    'Burn Rate',
    'Recording rules',
    'Alerting rules',
    'Incident response',
    'Runbooks',
    'Blameless post-mortem',
  ],
]

const projectCopy = {
  pt: {
    description:
      'Dois microsserviços Spring Boot instrumentados em Docker Compose. Um Game Day conecta métricas, logs e traces para investigar uma falha entre serviços e validar a recuperação.',
    resumeDescription:
      'Laboratório pessoal de Observabilidade e SRE com dois microsserviços Spring Boot, Docker Compose, Prometheus, Grafana, Loki, Alloy, OpenTelemetry e Tempo. Implementei dashboards como código, monitoramento black-box, SLIs, SLOs, orçamento de erro, alertas automatizados e testes de carga com k6. No Game Day, investiguei uma falha entre serviços e validei a recuperação.',
    context:
      'Laboratório pessoal desenvolvido em novembro de 2026 com assistência de agentes de IA. Executei a infraestrutura localmente em Docker Compose e validei a operação com experimentos controlados.',
    problem:
      'Detectar falhas parciais em uma API distribuída, localizar a dependência responsável e verificar se o fluxo afetado voltou a funcionar após a mitigação.',
    contribution:
      'Implementei a Orders API e a Inventory API com instrumentação de métricas, logs e traces, do build isolado à validação da recuperação em um Game Day.',
    flow: 'A Orders API consulta a Inventory API por HTTP. O Grafana reúne os sinais coletados pelo Prometheus e pelo Alloy para investigação.',
    highlights: [
      'Isolei o build Maven e Java 21 em imagens multi-stage, com runtime sem privilégios de root, rede compartilhada e volumes Docker.',
      'Usei Actuator e Micrometer para observar taxa de requisições, erros e duração (RED), com histogramas para estimar o p95.',
      'Provisionei dashboards e fontes de dados por código. O Alloy coleta logs JSON com contexto e recebe traces OTLP do agente Java para correlação por Trace ID.',
      'Combinei métricas internas com sondas HTTP funcionais e defini SLIs, SLOs experimentais, orçamento de erro e regras de alerta testadas com promtool.',
      'Usei o k6 com taxa de chegada controlada e registrei a resposta em runbooks e em um post-mortem sem atribuição de culpa.',
    ],
    outcome:
      'O Game Day registrou a detecção, a triagem, a mitigação e a validação funcional da recuperação, com evidências correlacionadas dos dois serviços.',
  },
  en: {
    description:
      'Two instrumented Spring Boot microservices in Docker Compose. A Game Day connects metrics, logs and traces to investigate a dependency failure and verify recovery.',
    resumeDescription:
      'Personal Observability and SRE lab with two Spring Boot microservices, Docker Compose, Prometheus, Grafana, Loki, Alloy, OpenTelemetry and Tempo. I implemented dashboards as code, black-box monitoring, SLIs, SLOs, an error budget, automated alerting and k6 load tests. During a Game Day, I investigated a dependency failure and verified recovery.',
    context:
      'A personal lab developed in November 2026 with AI agent assistance. I ran the infrastructure locally in Docker Compose and verified its operation through controlled experiments.',
    problem:
      'Detect partial failures in a distributed API, identify the failing dependency and verify that the affected workflow recovered after mitigation.',
    contribution:
      'I implemented the Orders API and Inventory API with metrics, logs and tracing, from isolated builds to recovery validation during a Game Day.',
    flow: 'The Orders API calls the Inventory API over HTTP. Grafana brings together the signals collected by Prometheus and Alloy for investigation.',
    highlights: [
      'Isolated Maven and Java 21 builds in multi-stage images, with a non-root runtime, shared networking and Docker volumes.',
      'Used Actuator and Micrometer to measure request rate, errors and duration (RED), with histograms to estimate p95.',
      'Provisioned dashboards and data sources as code. Alloy collects structured JSON logs and receives OTLP traces from the Java agent for trace ID correlation.',
      'Combined internal metrics with functional HTTP probes and defined SLIs, experimental SLOs, an error budget and alerting rules tested with promtool.',
      'Used k6 with a controlled arrival rate and documented the response in runbooks and a blameless post-mortem.',
    ],
    outcome:
      'The Game Day recorded detection, triage, mitigation and functional recovery, with correlated evidence from both services.',
  },
}

export function getObservabilityLab(locale: Locale): Project {
  return {
    id: observabilityLabId,
    title: 'Observability & Site Reliability Engineering Lab',
    group: 'devops',
    kind: 'lab',
    featured: true,
    year: '2026',
    githubUrl: 'https://github.com/Gnichet5/devops-observability-lab',
    stack: [
      'Docker Compose',
      'Spring Boot',
      'Prometheus',
      'OpenTelemetry Java Agent',
      ...observabilityStack
        .flat()
        .filter(
          (tool) =>
            ![
              'Docker Compose',
              'Spring Boot',
              'Prometheus',
              'OpenTelemetry Java Agent',
            ].includes(tool),
        ),
    ],
    competencies: competencies[locale],
    ...projectCopy[locale],
  }
}

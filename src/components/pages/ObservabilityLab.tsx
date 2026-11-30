import type { Locale } from '@/lib/i18n'
import { ArrowRight } from 'lucide-react'

const traceId = '2c22a6a161a0cf1e5b30cc09e3deaa9a'
const spans = [
  {
    service: 'Orders API',
    kind: 'server',
    operation: 'GET /pedidos/{id}/disponibilidade',
    duration: 26.28,
  },
  {
    service: 'Orders API',
    kind: 'client',
    operation: 'GET → Inventory API',
    duration: 10.05,
  },
  {
    service: 'Inventory API',
    kind: 'server',
    operation: 'GET /estoque/{pedidoId}',
    duration: 7.01,
  },
] as const

const copy = {
  pt: {
    architecture: 'Arquitetura do laboratório',
    architectureIntro:
      'Nove serviços permanentes em Docker Compose. O k6 é executado sob demanda para gerar tráfego concorrente com taxa de chegada controlada.',
    flowLabels: [
      'Tráfego HTTP',
      'Métricas (pull)',
      'Logs',
      'Traces',
      'Sondagem HTTP',
      'Alertas',
      'Consultas',
    ],
    services: 'Orders API e Inventory API',
    containers: 'Containers das aplicações',
    visualization: 'Prometheus, Loki e Tempo',
    otlp: 'Alloy (OTLP)',
    incident: 'Game Day INC-LAB-001',
    impact:
      'A Inventory API passou a retornar HTTP 500 por injeção controlada de falhas. Na rota /pedidos/{id}/disponibilidade, a Orders API respondeu HTTP 502 ao cliente. O Prometheus continuou coletando métricas das duas aplicações e o Blackbox Exporter manteve a sonda de /pedidos/1001 em UP.',
    investigation: 'Investigação',
    steps: [
      'Recebi os alertas no Alertmanager e consultei os SLIs e o Burn Rate para avaliar o impacto.',
      'Isolei a rota de disponibilidade com PromQL por URI e status. No Tempo, busquei traces com erro e usei o Trace ID para correlacionar os eventos das duas APIs no Loki.',
      'Identifiquei a Inventory API como origem do erro, interrompi a injeção de falhas e validei a recuperação do fluxo com k6.',
    ],
    degradation: 'Durante a degradação',
    signals: [
      'Success SLI (1 min)',
      'Taxa de falhas (1 min)',
      'Burn Rate (5 min)',
    ],
    burn: 'O Burn Rate mediu a velocidade de consumo em relação ao orçamento de erro do SLO experimental de 99,9%, na janela de cinco minutos.',
    timeline: 'Tempo desde o início do incidente',
    milestones: [
      'Primeiro alerta registrado',
      'Reconhecimento pelo operador',
      'Interrupção da injeção de falhas',
      'Recuperação funcional validada',
    ],
    recovery: 'Resultados do teste de recuperação',
    recoveryLabels: [
      'Requisições com k6',
      'Falhas HTTP',
      'Checks aprovados',
      'Latência p95',
    ],
    evidence: 'Evidência de rastreamento distribuído',
    spanLabel: 'Serviço e operação',
    duration: 'Duração',
    spanKinds: { server: 'servidor', client: 'cliente' },
    correlation:
      'Os logs das duas APIs no Loki registraram o mesmo Trace ID. A Inventory API respondeu HTTP 500 e a Orders API respondeu HTTP 502. As durações correspondem a spans aninhados, medidos individualmente.',
    results: 'Validação do ambiente',
    validation: [
      '9 containers permanentes e 3 dashboards versionados no Grafana.',
      '8 recording rules e 6 alerting rules verificadas e uma suíte de regras aprovada com promtool.',
      '11 testes automatizados aprovados nos builds Maven (6 na Orders API e 5 na Inventory API).',
      'Cerca de 1,48 GiB de memória somada nos 9 containers na amostra da fase 07, calculada a partir de docker stats.',
    ],
    limitations: 'Limitações',
    limits:
      'O exercício ocorreu localmente, com instância única, janelas experimentais curtas e amostragem de 100% dos traces. O k6 validou um cenário e uma taxa de chegada específicos. A amostra de memória pode excluir parte do overhead do Docker Desktop e do WSL2.',
    lessons: 'Aprendizados',
    lesson:
      'A sonda da consulta simples continuou saudável enquanto a rota dependente falhava. A cobertura deve acompanhar o fluxo que o cliente usa. O alerta de Burn Rate demorou a limpar após a recuperação funcional porque a janela ainda incluía falhas anteriores.',
    gallery: 'Galeria de evidências',
    galleryPending:
      'Capturas pendentes: Service Overview, Logs & Diagnostics, Reliability & SLO, Trace View do Tempo, correlação de logs e resultado da recuperação.',
    source: 'Repositório do laboratório',
    sourcePending: 'URL pública do código pendente.',
  },
  en: {
    architecture: 'Lab architecture',
    architectureIntro:
      'Nine long-running services in Docker Compose. k6 runs on demand to generate concurrent traffic at a controlled arrival rate.',
    flowLabels: [
      'HTTP traffic',
      'Metrics scrapes',
      'Logs',
      'Traces',
      'HTTP probe',
      'Alerts',
      'Queries',
    ],
    services: 'Orders API and Inventory API',
    containers: 'Application containers',
    visualization: 'Prometheus, Loki and Tempo',
    otlp: 'Alloy (OTLP)',
    incident: 'Game Day INC-LAB-001',
    impact:
      'Controlled fault injection caused the Inventory API to return HTTP 500. The Orders API returned HTTP 502 to the client on /pedidos/{id}/disponibilidade. Prometheus continued scraping both applications, and the Blackbox Exporter probe for /pedidos/1001 stayed UP.',
    investigation: 'Investigation',
    steps: [
      'I received the alerts in Alertmanager and checked the SLIs and burn rate to assess the impact.',
      'I isolated the availability endpoint with PromQL by URI and status. I searched for error traces in Tempo and used the trace ID to correlate events from both APIs in Loki.',
      'I identified the Inventory API as the source of the error, stopped fault injection and used k6 to verify recovery of the affected workflow.',
    ],
    degradation: 'During degradation',
    signals: [
      'Success SLI (1 min)',
      'Failure rate (1 min)',
      'Burn rate (5 min)',
    ],
    burn: 'The burn rate measured how fast the service consumed the error budget for the experimental 99.9% SLO over a five-minute window.',
    timeline: 'Elapsed since the incident started',
    milestones: [
      'First recorded alert',
      'Operator acknowledgement',
      'Fault injection stopped',
      'Functional recovery verified',
    ],
    recovery: 'Recovery test results',
    recoveryLabels: [
      'k6 requests',
      'HTTP failures',
      'Checks passed',
      'p95 latency',
    ],
    evidence: 'Distributed tracing evidence',
    spanLabel: 'Service and operation',
    duration: 'Duration',
    spanKinds: { server: 'server', client: 'client' },
    correlation:
      'The Loki logs for both APIs recorded the same trace ID. The Inventory API responded with HTTP 500 and the Orders API responded with HTTP 502. Each duration is the individual measurement of a nested span.',
    results: 'Environment validation',
    validation: [
      '9 long-running containers and 3 version-controlled Grafana dashboards.',
      '8 recording rules and 6 alerting rules checked, with the rule test suite passing in promtool.',
      '11 automated tests passed in the Maven builds (6 in Orders API and 5 in Inventory API).',
      'About 1.48 GiB across the 9 containers in the phase 07 sample, calculated from docker stats.',
    ],
    limitations: 'Limitations',
    limits:
      'The exercise ran in a local single-node environment with short experimental windows and 100% trace sampling. k6 verified one scenario at a specific arrival rate. The memory sample may exclude some Docker Desktop and WSL2 overhead.',
    lessons: 'Lessons learned',
    lesson:
      'The basic order probe stayed healthy while the dependent route failed. Probe coverage needs to follow the customer workflow. The burn-rate alert took longer to clear after functional recovery because its window still included earlier failures.',
    gallery: 'Evidence gallery',
    galleryPending:
      'Pending screenshots: Service Overview, Logs & Diagnostics, Reliability & SLO, Tempo Trace View, log correlation and the recovery test results.',
    source: 'Lab repository',
    sourcePending: 'Public source URL pending.',
  },
} as const

export function ObservabilityArchitecture({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const lanes = [
    { kind: 'traffic', nodes: ['k6', 'Orders API', 'Inventory API'] },
    { kind: 'metrics', nodes: ['Prometheus', c.services] },
    { kind: 'logs', nodes: [c.containers, 'Alloy', 'Loki'] },
    { kind: 'traces', nodes: ['OpenTelemetry Java Agent', c.otlp, 'Tempo'] },
    { kind: 'probe', nodes: ['Prometheus', 'Blackbox Exporter', 'Orders API'] },
    { kind: 'alerts', nodes: ['Prometheus', 'Alertmanager'] },
    { kind: 'queries', nodes: ['Grafana', c.visualization] },
  ]
  return (
    <section>
      <h2>{c.architecture}</h2>
      <p>{c.architectureIntro}</p>
      <div className="lab-pipelines">
        {lanes.map(({ kind, nodes }, index) => (
          <div className="lab-pipeline" data-kind={kind} key={kind}>
            <h3>{c.flowLabels[index]}</h3>
            <ol>
              {nodes.map((node, index) => (
                <li key={node}>
                  {index > 0 && <ArrowRight size={15} aria-hidden="true" />}
                  <span>{node}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function ObservabilityLab({
  locale,
  hasRepository,
}: {
  locale: Locale
  hasRepository: boolean
}) {
  const c = copy[locale]
  const number = new Intl.NumberFormat(locale === 'pt' ? 'pt-BR' : 'en')
  const degradation = [
    `${number.format(64.52)}%`,
    `${number.format(35.48)}%`,
    `${number.format(346.82)}×`,
  ]
  const recovery = ['326', '0%', '652/652', `${number.format(13.6)} ms`]
  return (
    <>
      <section className="lab-incident">
        <h2>{c.incident}</h2>
        <p>{c.impact}</p>
        <h3>{c.degradation}</h3>
        <dl className="lab-metrics">
          {c.signals.map((label, index) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{degradation[index]}</dd>
            </div>
          ))}
        </dl>
        <p>{c.burn}</p>
        <h3>{c.investigation}</h3>
        <ol className="lab-list">
          {c.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <h3>{c.timeline}</h3>
        <dl className="lab-timeline">
          {c.milestones.map((label, index) => (
            <div key={label}>
              <dt>{[41, 79, 110, 185][index]} s</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
        <h3>{c.recovery}</h3>
        <dl className="lab-metrics">
          {c.recoveryLabels.map((label, index) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{recovery[index]}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>{c.evidence}</h2>
        <p>
          Trace ID <code className="lab-trace-id">{traceId}</code>
        </p>
        <table className="lab-spans">
          <thead>
            <tr>
              <th scope="col">{c.spanLabel}</th>
              <th scope="col">{c.duration}</th>
            </tr>
          </thead>
          <tbody>
            {spans.map(({ service, kind, operation, duration }) => (
              <tr key={operation}>
                <th scope="row">
                  {service} · {c.spanKinds[kind]}
                  <code>{operation}</code>
                </th>
                <td>{number.format(duration)} ms</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{c.correlation}</p>
      </section>
      <section>
        <h2>{c.results}</h2>
        <ul>
          {c.validation.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{c.limitations}</h2>
        <p>{c.limits}</p>
      </section>
      <section>
        <h2>{c.lessons}</h2>
        <p>{c.lesson}</p>
      </section>
      <section>
        <h2>{c.gallery}</h2>
        <p>{c.galleryPending}</p>
      </section>
      {!hasRepository && (
        <section>
          <h2>{c.source}</h2>
          <p>{c.sourcePending}</p>
        </section>
      )}
    </>
  )
}

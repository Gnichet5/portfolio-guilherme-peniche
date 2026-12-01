'use client'

import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import {
  agenticBuildCopy,
  buildModeOrder,
  type BuildModeId,
} from '@/lib/agentic-build'

const STEP_INTERVAL_MS = 560

function isReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function AgenticBuild({ locale }: { locale: Locale }) {
  const c = agenticBuildCopy[locale]
  const [mode, setMode] = useState<BuildModeId>('cicd')
  const [runId, setRunId] = useState(0)
  const [inView, setInView] = useState(true)
  const [reduced, setReduced] = useState(false)
  const [inspectedStep, setInspectedStep] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const totalSteps = c.modes[mode].steps.length
  const [step, setStep] = useState(1)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches)
      if (event.matches) {
        setStep(totalSteps)
      }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [totalSteps])

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return
    if (step >= totalSteps) return
    const delay = reduced || isReducedMotion() ? 0 : STEP_INTERVAL_MS
    const timer = window.setTimeout(() => {
      setStep((prev) =>
        reduced || isReducedMotion()
          ? totalSteps
          : Math.min(prev + 1, totalSteps),
      )
    }, delay)
    return () => window.clearTimeout(timer)
  }, [step, totalSteps, reduced, inView, mode, runId])

  const selectMode = (nextMode: BuildModeId) => {
    setMode(nextMode)
    setInspectedStep(null)
    const nextTotal = c.modes[nextMode].steps.length
    setStep(isReducedMotion() ? nextTotal : 1)
    setRunId((n) => n + 1)
  }

  const replay = () => {
    setInspectedStep(null)
    setStep(isReducedMotion() ? totalSteps : 1)
    setRunId((n) => n + 1)
  }

  const onTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const delta = event.key === 'ArrowRight' ? 1 : -1
    const nextIndex =
      (index + delta + buildModeOrder.length) % buildModeOrder.length
    const nextId = buildModeOrder[nextIndex]
    selectMode(nextId)
    document.getElementById(`build-tab-${nextId}`)?.focus()
  }

  const modeCopy = c.modes[mode]
  const isComplete = step >= totalSteps
  const activeDisplayStep = inspectedStep ?? step
  const currentMessage =
    inspectedStep !== null
      ? `${String(inspectedStep).padStart(2, '0')}/${String(totalSteps).padStart(2, '0')} · ${modeCopy.steps[inspectedStep - 1]}`
      : isComplete
        ? modeCopy.doneLabel
        : modeCopy.steps[Math.max(0, step - 1)]

  const progressPercent = Math.round((step / totalSteps) * 100)

  const nodeHandlers = (nodeStep: number) => ({
    tabIndex: step >= nodeStep ? 0 : -1,
    onMouseEnter: () => {
      if (step >= nodeStep) setInspectedStep(nodeStep)
    },
    onMouseLeave: () => setInspectedStep(null),
    onFocus: () => {
      if (step >= nodeStep) setInspectedStep(nodeStep)
    },
    onBlur: () => setInspectedStep(null),
    onClick: () => {
      if (step >= nodeStep) {
        setInspectedStep((prev) => (prev === nodeStep ? null : nodeStep))
      }
    },
  })

  return (
    <div
      ref={containerRef}
      className="agentic-build"
      data-in-view={inView ? 'true' : 'false'}
      data-complete={isComplete ? 'true' : 'false'}
      aria-label={c.ariaLabel}
    >
      <div className="agentic-toolbar">
        <div
          className="agentic-tabs"
          role="tablist"
          aria-label={c.modeListLabel}
        >
          {buildModeOrder.map((id, index) => {
            const active = mode === id
            return (
              <button
                key={id}
                id={`build-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`build-panel-${id}`}
                tabIndex={active ? 0 : -1}
                className="agentic-tab"
                onClick={() => selectMode(id)}
                onKeyDown={(e) => onTabKeyDown(e, index)}
              >
                {c.modes[id].shortLabel}
              </button>
            )
          })}
        </div>
        <button
          type="button"
          className="agentic-replay"
          onClick={replay}
          aria-label={c.replayLabel}
          title={c.replayLabel}
        >
          <RotateCcw size={13} strokeWidth={1.8} />
        </button>
      </div>

      <div
        id={`build-panel-${mode}`}
        role="tabpanel"
        aria-labelledby={`build-tab-${mode}`}
        className="agentic-stage"
      >
        <div className="agentic-stage-meta">
          <span className="agentic-sim-badge">
            <span className="agentic-pulse" aria-hidden="true" />
            {c.simulationBadge}
          </span>
          <span className="agentic-counter" aria-hidden="true">
            {String(activeDisplayStep).padStart(2, '0')}/
            {String(totalSteps).padStart(2, '0')}
          </span>
        </div>

        <div key={`${mode}-${runId}`} className="agentic-canvas">
          {mode === 'cicd' && (
            <CiCdDiagram
              step={step}
              inspectedStep={inspectedStep}
              isComplete={isComplete}
              locale={locale}
              nodeHandlers={nodeHandlers}
            />
          )}
          {mode === 'aws' && (
            <AwsDiagram
              step={step}
              inspectedStep={inspectedStep}
              isComplete={isComplete}
              locale={locale}
              nodeHandlers={nodeHandlers}
            />
          )}
          {mode === 'observability' && (
            <ObservabilityDiagram
              step={step}
              inspectedStep={inspectedStep}
              isComplete={isComplete}
              locale={locale}
              nodeHandlers={nodeHandlers}
            />
          )}
        </div>

        <div className="agentic-progress" aria-hidden="true">
          <span style={{ width: `${progressPercent}%` }} />
        </div>

        <div className="agentic-status">
          <span className="agentic-status-dot" aria-hidden="true" />
          <p>{currentMessage}</p>
        </div>
      </div>
    </div>
  )
}

interface DiagramProps {
  step: number
  inspectedStep: number | null
  isComplete: boolean
  locale: Locale
  nodeHandlers: (nodeStep: number) => Record<string, unknown>
}

function nodeClass(
  step: number,
  required: number,
  inspectedStep: number | null,
) {
  if (step < required) return 'ab-node'
  if (inspectedStep === required) return 'ab-node is-visible is-active is-inspected'
  if (inspectedStep === null && step === required)
    return 'ab-node is-visible is-active'
  return 'ab-node is-visible'
}

function edgeClass(step: number, required: number) {
  return step >= required ? 'ab-edge is-drawn' : 'ab-edge'
}

function flowClass(isComplete: boolean, extra?: string) {
  const base = isComplete ? 'ab-flow is-flowing' : 'ab-flow'
  return extra ? `${base} ${extra}` : base
}

function CiCdDiagram({
  step,
  inspectedStep,
  isComplete,
  locale,
  nodeHandlers,
}: DiagramProps) {
  const pt = locale === 'pt'
  const paths = [
    { d: 'M 102 52 H 124', req: 2 },
    { d: 'M 218 52 H 240', req: 3 },
    { d: 'M 334 52 H 356', req: 4 },
    { d: 'M 392 78 V 104 H 72 V 126', req: 5 },
    { d: 'M 134 154 H 164', req: 6 },
    { d: 'M 278 154 H 308', req: 7 },
  ]
  return (
    <svg
      viewBox="0 0 440 218"
      className="ab-svg"
      role="img"
      aria-label={
        pt
          ? 'Diagrama conceitual de pipeline CI/CD com GitHub Actions e Docker Compose'
          : 'Conceptual CI/CD pipeline diagram with GitHub Actions and Docker Compose'
      }
    >
      {/* Static + Animated Signal Flow Connections */}
      {paths.map((item) => (
        <g key={item.d}>
          <path d={item.d} className={edgeClass(step, item.req)} pathLength={1} />
          <path d={item.d} className={flowClass(isComplete)} />
        </g>
      ))}

      {/* Row 1 */}
      <g
        className={nodeClass(step, 1, inspectedStep)}
        {...nodeHandlers(1)}
      >
        <rect x="8" y="26" width="94" height="52" rx="7" className="ab-box" />
        <text x="18" y="45" className="ab-tag">
          01 · GIT
        </text>
        <text x="18" y="63" className="ab-title">
          GitHub Repos
        </text>
      </g>

      <g
        className={nodeClass(step, 2, inspectedStep)}
        {...nodeHandlers(2)}
      >
        <rect x="124" y="26" width="94" height="52" rx="7" className="ab-box" />
        <text x="134" y="45" className="ab-tag">
          02 · CI
        </text>
        <text x="134" y="63" className="ab-title">
          GH Actions
        </text>
      </g>

      <g
        className={nodeClass(step, 3, inspectedStep)}
        {...nodeHandlers(3)}
      >
        <rect x="240" y="26" width="94" height="52" rx="7" className="ab-box" />
        <text x="250" y="45" className="ab-tag">
          03 · REF
        </text>
        <text x="250" y="63" className="ab-title">
          Checkout/Manif.
        </text>
      </g>

      <g
        className={nodeClass(step, 4, inspectedStep)}
        {...nodeHandlers(4)}
      >
        <rect x="356" y="26" width="76" height="52" rx="7" className="ab-box" />
        <text x="366" y="45" className="ab-tag">
          04 · APP
        </text>
        <text x="366" y="63" className="ab-title">
          Build
        </text>
      </g>

      {/* Row 2 */}
      <g
        className={nodeClass(step, 5, inspectedStep)}
        {...nodeHandlers(5)}
      >
        <rect
          x="18"
          y="126"
          width="116"
          height="56"
          rx="7"
          className="ab-box"
        />
        <text x="28" y="145" className="ab-tag">
          05 · CONTAINER
        </text>
        <text x="28" y="164" className="ab-title">
          Docker Images
        </text>
      </g>

      <g
        className={nodeClass(step, 6, inspectedStep)}
        {...nodeHandlers(6)}
      >
        <rect
          x="164"
          y="126"
          width="114"
          height="56"
          rx="7"
          className="ab-box"
        />
        <text x="174" y="145" className="ab-tag">
          06 · TEST
        </text>
        <text x="174" y="164" className="ab-title">
          Docker Compose
        </text>
      </g>

      <g
        className={`${nodeClass(step, 7, inspectedStep)} ab-node-ok`}
        {...nodeHandlers(7)}
      >
        <rect
          x="308"
          y="126"
          width="116"
          height="56"
          rx="7"
          className="ab-box ab-box-ok"
        />
        <circle cx="409" cy="141" r="3.5" className="ab-ok-dot" />
        <text x="318" y="145" className="ab-tag ab-tag-ok">
          07 · READY
        </text>
        <text x="318" y="164" className="ab-title">
          {pt ? 'Release Validada' : 'Validated Release'}
        </text>
      </g>
    </svg>
  )
}

function AwsDiagram({
  step,
  inspectedStep,
  isComplete,
  locale,
  nodeHandlers,
}: DiagramProps) {
  const pt = locale === 'pt'
  const paths = [
    { d: 'M 88 46 V 64', req: 2 },
    { d: 'M 164 28 H 376 V 64', req: 6 },
    { d: 'M 68 128 V 144', req: 3 },
    { d: 'M 114 166 H 142', req: 5 },
    { d: 'M 214 166 H 228', req: 7 },
    { d: 'M 376 124 V 166 H 294', req: 7, dashed: true },
  ]
  return (
    <svg
      viewBox="0 0 440 218"
      className="ab-svg"
      role="img"
      aria-label={
        pt
          ? 'Diagrama conceitual de infraestrutura AWS provisionada com CloudFormation'
          : 'Conceptual AWS infrastructure diagram provisioned with CloudFormation'
      }
    >
      {/* VPC Container */}
      <g className={nodeClass(step, 2, inspectedStep)}>
        <rect
          x="12"
          y="64"
          width="302"
          height="144"
          rx="8"
          className="ab-zone"
        />
        <text x="22" y="80" className="ab-zone-label">
          VPC · 10.20.0.0/16
        </text>
      </g>

      {/* Public Subnet Container */}
      <g className={nodeClass(step, 4, inspectedStep)}>
        <rect
          x="130"
          y="88"
          width="174"
          height="110"
          rx="7"
          className="ab-zone ab-zone-inner"
        />
        <text x="140" y="103" className="ab-zone-label">
          {pt ? 'SUBNET PÚBLICA · 10.20.1.0/24' : 'PUBLIC SUBNET · 10.20.1.0/24'}
        </text>
      </g>

      {/* Architectural Connections + Signal Flow */}
      {paths.map((item) => (
        <g key={item.d}>
          <path
            d={item.d}
            className={
              item.dashed
                ? `${edgeClass(step, item.req)} ab-edge-dashed`
                : edgeClass(step, item.req)
            }
            pathLength={1}
          />
          <path d={item.d} className={flowClass(isComplete)} />
        </g>
      ))}

      {/* Step 1: CloudFormation */}
      <g
        className={nodeClass(step, 1, inspectedStep)}
        {...nodeHandlers(1)}
      >
        <rect x="12" y="10" width="152" height="36" rx="6" className="ab-box" />
        <text x="22" y="25" className="ab-tag">
          IAC · YAML
        </text>
        <text x="22" y="39" className="ab-title">
          CloudFormation
        </text>
      </g>

      {/* Step 3: IGW & Route Table inside VPC */}
      <g
        className={nodeClass(step, 3, inspectedStep)}
        {...nodeHandlers(3)}
      >
        <rect x="22" y="92" width="92" height="36" rx="6" className="ab-box" />
        <text x="30" y="107" className="ab-tag">
          GATEWAY
        </text>
        <text x="30" y="121" className="ab-title">
          Internet GW
        </text>

        <rect x="22" y="144" width="92" height="42" rx="6" className="ab-box" />
        <text x="30" y="160" className="ab-tag">
          0.0.0.0/0
        </text>
        <text x="30" y="175" className="ab-title">
          Route Table
        </text>
      </g>

      {/* Step 5: Security Group */}
      <g
        className={nodeClass(step, 5, inspectedStep)}
        {...nodeHandlers(5)}
      >
        <rect
          x="142"
          y="138"
          width="72"
          height="50"
          rx="6"
          className="ab-box"
        />
        <text x="150" y="155" className="ab-tag">
          HTTP :80
        </text>
        <text x="150" y="172" className="ab-title">
          Sec. Group
        </text>
      </g>

      {/* Step 6: IAM & Systems Manager */}
      <g
        className={nodeClass(step, 6, inspectedStep)}
        {...nodeHandlers(6)}
      >
        <rect
          x="326"
          y="64"
          width="102"
          height="60"
          rx="6"
          className="ab-box"
        />
        <text x="335" y="82" className="ab-tag">
          ACCESS
        </text>
        <text x="335" y="98" className="ab-title">
          IAM &amp; SSM
        </text>
        <text x="335" y="113" className="ab-sub">
          Session Mgr
        </text>
      </g>

      {/* Step 7: EC2 Instance */}
      <g
        className={`${nodeClass(step, 7, inspectedStep)} ab-node-ok`}
        {...nodeHandlers(7)}
      >
        <rect
          x="228"
          y="138"
          width="66"
          height="50"
          rx="6"
          className="ab-box ab-box-ok"
        />
        <circle cx="284" cy="148" r="3" className="ab-ok-dot" />
        <text x="236" y="155" className="ab-tag ab-tag-ok">
          COMPUTE
        </text>
        <text x="236" y="172" className="ab-title">
          EC2
        </text>
      </g>
    </svg>
  )
}

function ObservabilityDiagram({
  step,
  inspectedStep,
  isComplete,
  locale,
  nodeHandlers,
}: DiagramProps) {
  const pt = locale === 'pt'
  const paths = [
    { d: 'M 80 62 V 82', req: 2, cls: '' },
    { d: 'M 80 132 V 152', req: 3, cls: '' },
    { d: 'M 148 176 H 170 V 42 H 188', req: 4, cls: 'ab-edge-metrics' },
    { d: 'M 148 176 H 170 V 108 H 188', req: 4, cls: 'ab-edge-logs' },
    { d: 'M 148 176 H 188', req: 4, cls: 'ab-edge-traces' },
    { d: 'M 296 42 H 312 V 80 H 326', req: 5, cls: 'ab-edge-metrics' },
    { d: 'M 296 108 H 312 V 80 H 326', req: 5, cls: 'ab-edge-logs' },
    { d: 'M 296 176 H 312 V 80 H 326', req: 5, cls: 'ab-edge-traces' },
    { d: 'M 378 108 V 136', req: 6, cls: '' },
  ]
  return (
    <svg
      viewBox="0 0 440 218"
      className="ab-svg"
      role="img"
      aria-label={
        pt
          ? 'Diagrama conceitual de observabilidade e resposta a incidentes'
          : 'Conceptual observability and incident response diagram'
      }
    >
      {/* Connections + Signal Flow */}
      {paths.map((item) => (
        <g key={item.d}>
          <path
            d={item.d}
            className={
              item.cls
                ? `${edgeClass(step, item.req)} ${item.cls}`
                : edgeClass(step, item.req)
            }
            pathLength={1}
          />
          <path d={item.d} className={flowClass(isComplete, item.cls)} />
        </g>
      ))}

      {/* Step 1: Client Request */}
      <g
        className={nodeClass(step, 1, inspectedStep)}
        {...nodeHandlers(1)}
      >
        <rect x="12" y="18" width="136" height="44" rx="6" className="ab-box" />
        <text x="22" y="34" className="ab-tag">
          01 · HTTP
        </text>
        <text x="22" y="50" className="ab-title">
          {pt ? 'Requisição Cliente' : 'Client Request'}
        </text>
      </g>

      {/* Step 2: Application Services */}
      <g
        className={nodeClass(step, 2, inspectedStep)}
        {...nodeHandlers(2)}
      >
        <rect x="12" y="82" width="136" height="50" rx="6" className="ab-box" />
        <text x="22" y="99" className="ab-tag">
          02 · SERVICES
        </text>
        <text x="22" y="116" className="ab-title">
          Orders · Inventory
        </text>
      </g>

      {/* Step 3: Telemetry Collection */}
      <g
        className={nodeClass(step, 3, inspectedStep)}
        {...nodeHandlers(3)}
      >
        <rect
          x="12"
          y="152"
          width="136"
          height="48"
          rx="6"
          className="ab-box"
        />
        <text x="22" y="169" className="ab-tag">
          03 · COLLECT
        </text>
        <text x="22" y="186" className="ab-title">
          Prom · Alloy · OTLP
        </text>
      </g>

      {/* Step 4: Metrics, Logs, Traces */}
      <g
        className={nodeClass(step, 4, inspectedStep)}
        {...nodeHandlers(4)}
      >
        <rect
          x="188"
          y="18"
          width="108"
          height="46"
          rx="6"
          className="ab-box ab-signal-metrics"
        />
        <text x="198" y="35" className="ab-tag ab-text-metrics">
          {pt ? 'MÉTRICAS' : 'METRICS'}
        </text>
        <text x="198" y="51" className="ab-title">
          Prometheus
        </text>

        <rect
          x="188"
          y="85"
          width="108"
          height="46"
          rx="6"
          className="ab-box ab-signal-logs"
        />
        <text x="198" y="102" className="ab-tag ab-text-logs">
          LOGS
        </text>
        <text x="198" y="118" className="ab-title">
          Grafana Loki
        </text>

        <rect
          x="188"
          y="152"
          width="108"
          height="46"
          rx="6"
          className="ab-box ab-signal-traces"
        />
        <text x="198" y="169" className="ab-tag ab-text-traces">
          TRACES
        </text>
        <text x="198" y="185" className="ab-title">
          Grafana Tempo
        </text>
      </g>

      {/* Step 5: Fault Identification */}
      <g
        className={nodeClass(step, 5, inspectedStep)}
        {...nodeHandlers(5)}
      >
        <rect
          x="326"
          y="52"
          width="104"
          height="56"
          rx="6"
          className="ab-box"
        />
        <text x="335" y="70" className="ab-tag">
          05 · TRIAGE
        </text>
        <text x="335" y="86" className="ab-title">
          {pt ? 'Falha / Causa' : 'Fault Triage'}
        </text>
        <text x="335" y="100" className="ab-sub">
          Trace ID
        </text>
      </g>

      {/* Step 6: Recovery Validation */}
      <g
        className={`${nodeClass(step, 6, inspectedStep)} ab-node-ok`}
        {...nodeHandlers(6)}
      >
        <rect
          x="326"
          y="136"
          width="104"
          height="62"
          rx="6"
          className="ab-box ab-box-ok"
        />
        <circle cx="419" cy="148" r="3" className="ab-ok-dot" />
        <text x="335" y="154" className="ab-tag ab-tag-ok">
          06 · VERIFY
        </text>
        <text x="335" y="171" className="ab-title">
          {pt ? 'Recuperação' : 'Recovery'}
        </text>
        <text x="335" y="186" className="ab-sub">
          {pt ? 'Validada' : 'Validated'}
        </text>
      </g>
    </svg>
  )
}

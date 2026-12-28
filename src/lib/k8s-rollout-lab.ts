import type { Project } from './constants'
import type { Locale } from './i18n'

const repository = 'https://github.com/Gnichet5/k8s-rollout-security-lab'
const ciUrl = `${repository}/actions/runs/52203288013`

export function getK8sRolloutLab(locale: Locale): Project {
  const details =
    locale === 'pt'
      ? {
          title: 'Kubernetes Rollout, Safe Rollback & DevSecOps',
          tagline:
            'Manifests Kubernetes v1.31 com Kustomize, Pod Security restricted, NetworkPolicy default-deny e rollout zero-downtime.',
          description:
            'Laboratório Kubernetes v1.31 + Kustomize v5 (base, staging e production) empacotando um serviço HTTP/SQLite retrocompatível (v2 → rollback seguro v1.1 com feature flags e drain em SIGTERM) sob endurecimento DevSecOps e validação estrita com Kubeconform.',
          repositoryLabel: 'Ver código no GitHub',
          ci: { href: ciUrl, label: 'Ver execução do CI' },
          context:
            'Laboratório de Kubernetes e confiabilidade de entrega desenhado para demonstrar rollout sem indisponibilidade, rollback seguro de contrato de dados e endurecimento de containers sem manter clusters pagos ativos.',
          problem:
            'Deploys sem preStop/maxUnavailable=0 geram erros 502/503 durante troca de Pods, rollbacks diretos após novos estados no banco causam HTTP 500 e containers root sem NetworkPolicy ampliam a superfície de ataque.',
          contribution:
            'Implementei o serviço Python zero-dependências com probes /healthz, /readyz (503 no drain de SIGTERM) e /metrics, Dockerfile multi-stage não-root (UID 10001), overlays Kustomize v5 com PSA restricted, PDB, HPA e NetworkPolicy default-deny + allow restrito, além do scanner Python Policy-as-Code (K8S-001..K8S-012) com 16 testes automatizados.',
          flow: 'App v1.1/v2 (UID 10001, read-only) → Kustomize base/staging/production → Kubeconform -strict (K8s v1.31) + scanner K8S-001..012 → RollingUpdate maxUnavailable=0 + preStop + PDB/HPA + NetworkPolicy Zero-Trust.',
          highlights: [
            'Pod Security Admission restricted v1.31: runAsNonRoot (10001), readOnlyRootFilesystem, capabilities.drop ALL, seccomp RuntimeDefault e automountServiceAccountToken=false',
            'Rollout zero-downtime e rollback seguro: RollingUpdate maxUnavailable=0, preStop sleep 5, SIGTERM drenando /readyz para 503 e compatibilidade v2 → v1.1 via feature flag',
            'NetworkPolicy default-deny (Ingress + Egress) combinada com política allow restrita a ingress-nginx, monitoring (:8080) e CoreDNS (:53)',
            'Validado via Docker (--read-only --cap-drop ALL), Kustomize v5.4.3 + Kubeconform v0.6.7 -strict (27/27 recursos válidos), K8S-001..012 e 16/16 testes',
          ],
          outcome:
            'Os 3 overlays (base, staging e production) passaram em Kustomize v5.4.3 + Kubeconform v0.6.7 -strict contra Kubernetes v1.31.0 (27/27 recursos válidos, zero erros), com smoke test real do container endurecido e 16/16 testes automatizados verdes no GitHub Actions a custo cloud $0.',
          competencies: [
            'Kubernetes & Kustomize v5',
            'Pod Security restricted',
            'NetworkPolicy Zero-Trust',
            'Zero-downtime rollout & rollback',
            'DevSecOps Policy-as-Code',
          ],
        }
      : {
          title: 'Kubernetes Rollout, Safe Rollback & DevSecOps',
          tagline:
            'Kubernetes v1.31 manifests with Kustomize, restricted Pod Security, default-deny NetworkPolicy and zero-downtime rollouts.',
          description:
            'Kubernetes v1.31 + Kustomize v5 laboratory (base, staging and production) packaging a backward-compatible HTTP/SQLite service (v2 → safe v1.1 rollback via feature flags and SIGTERM draining) with DevSecOps hardening and strict Kubeconform validation.',
          repositoryLabel: 'View code on GitHub',
          ci: { href: ciUrl, label: 'View CI run' },
          context:
            'A Kubernetes and delivery-reliability lab built to demonstrate zero-downtime rollouts, backward-compatible data rollbacks and container hardening without keeping paid clusters running.',
          problem:
            'Deployments without preStop hooks or maxUnavailable=0 drop in-flight traffic (502/503), naive rollbacks across new persisted states trigger HTTP 500 errors, and root containers without NetworkPolicies widen lateral-movement risk.',
          contribution:
            'I built a zero-dependency Python service exposing /healthz, /readyz (flipping to 503 on SIGTERM drain) and /metrics, a non-root multi-stage Dockerfile (UID 10001), Kustomize v5 overlays with PSA restricted, PDB, HPA and default-deny + scoped NetworkPolicies, plus a Python Policy-as-Code scanner (K8S-001..K8S-012) backed by 16 automated tests.',
          flow: 'App v1.1/v2 (UID 10001, read-only) → Kustomize base/staging/production → Kubeconform -strict (K8s v1.31) + K8S-001..012 scanner → RollingUpdate maxUnavailable=0 + preStop + PDB/HPA + Zero-Trust NetworkPolicy.',
          highlights: [
            'Pod Security Admission restricted v1.31: runAsNonRoot (10001), readOnlyRootFilesystem, capabilities.drop ALL, RuntimeDefault seccomp and automountServiceAccountToken=false',
            'Zero-downtime rollout and safe rollback: RollingUpdate maxUnavailable=0, preStop sleep 5, SIGTERM /readyz draining and v2 → v1.1 feature-flag read compatibility',
            'Default-deny NetworkPolicy (Ingress + Egress) paired with scoped allow rules for ingress-nginx, monitoring (:8080) and CoreDNS (:53)',
            'Validated via Docker (--read-only --cap-drop ALL), Kustomize v5.4.3 + Kubeconform v0.6.7 -strict (27/27 valid resources), K8S-001..012 and 16/16 tests',
          ],
          outcome:
            'All three overlays (base, staging and production) passed Kustomize v5.4.3 + Kubeconform v0.6.7 -strict against Kubernetes v1.31.0 (27/27 valid resources, zero errors), alongside a live hardened container smoke test and 16/16 green tests in GitHub Actions at $0 cloud cost.',
          competencies: [
            'Kubernetes & Kustomize v5',
            'Restricted Pod Security',
            'Zero-Trust NetworkPolicy',
            'Zero-downtime rollout & rollback',
            'DevSecOps Policy-as-Code',
          ],
        }

  return {
    id: 'k8s-rollout-security-lab',
    group: 'devops',
    kind: 'lab',
    year: '2026',
    githubUrl: repository,
    stack: [
      'Kubernetes',
      'Kustomize',
      'Kubeconform',
      'Docker',
      'NetworkPolicy',
      'Policy-as-Code',
    ],
    ...details,
  }
}

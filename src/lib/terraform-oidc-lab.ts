import type { Project } from './constants'
import type { Locale } from './i18n'

const repository = 'https://github.com/Gnichet5/terraform-cicd-oidc-lab'
const ciUrl = `${repository}/actions/runs/52177990308`

export function getTerraformOidcLab(locale: Locale): Project {
  const details =
    locale === 'pt'
      ? {
          title: 'Terraform DevSecOps CI/CD & Keyless OIDC',
          tagline:
            'Infraestrutura AWS modular sem chaves estáticas, com separação de roles plan/apply e Policy-as-Code.',
          description:
            'Laboratório modular em Terraform >= 1.10 com federação OIDC no GitHub Actions, VPC orientada a FinOps (S3 Gateway Endpoint sem NAT ocioso), EC2 via SSM/IMDSv2 e scanner Policy-as-Code em Python.',
          repositoryLabel: 'Ver código no GitHub',
          ci: { href: ciUrl, label: 'Ver execução do CI' },
          context:
            'Laboratório de Infraestrutura como Código e DevSecOps focado em eliminar credenciais AWS estáticas em pipelines CI/CD e validar controles de segurança e custo antes do provisionamento.',
          problem:
            'Chaves IAM estáticas em Secrets, roles compartilhadas entre PR e deploy, NAT Gateways ociosos e regras inseguras de Security Group ou IMDSv1 ampliam custo e risco operacional.',
          contribution:
            'Modelei módulos Terraform (bootstrap OIDC com duas roles independentes, rede VPC com S3 Gateway Endpoint $0/h e compute AL2023 via SSM/IMDSv2/gp3 criptografado), pipeline GitHub Actions em 4 estágios (com detecção de drift) e um scanner Python zero-dependências impondo 11 regras (POL-001..POL-011).',
          flow: 'Pull Request / Main → scanner POL-001..POL-011 + terraform fmt/validate → OIDC STS (plan read-only com lock *.tflock) → aprovação no Environment staging → apply-role → VPC + EC2 via SSM.',
          highlights: [
            'Separação dual-role OIDC: plan-role read-only (escrita S3 restrita apenas a *.tflock) e apply-role travada exclusivamente em environment:staging',
            'State remoto S3 com encrypt = true e locking nativo use_lockfile = true (Terraform 1.10+)',
            'Scanner DevSecOps em Python (POL-001..POL-011) com 13 testes unitários e de mutação negativa',
            'Validado com Terraform v1.10.5 (hashicorp/aws v5.100.0) em Docker e CI verde no GitHub Actions',
          ],
          outcome:
            'Os 3 módulos raiz passaram em terraform fmt -check e terraform validate no container Terraform v1.10.5 e no GitHub Actions (execução pública verde), sem provisionar recursos pagos na AWS. A validação real em Docker também capturou e permitiu corrigir um erro de escape HCL2 em user_data.',
          competencies: [
            'Terraform e IaC modular',
            'Federação AWS IAM OIDC',
            'DevSecOps e Policy-as-Code',
            'FinOps em redes AWS',
            'CI/CD com GitHub Actions',
          ],
        }
      : {
          title: 'Terraform DevSecOps CI/CD & Keyless OIDC',
          tagline:
            'Modular AWS infrastructure with zero static keys, dual-role plan/apply OIDC separation and Policy-as-Code.',
          description:
            'Modular Terraform >= 1.10 laboratory featuring GitHub Actions OIDC federation, FinOps-oriented VPC (zero-cost S3 Gateway Endpoint without an idle NAT Gateway), SSM/IMDSv2 compute and a Python Policy-as-Code scanner.',
          repositoryLabel: 'View code on GitHub',
          ci: { href: ciUrl, label: 'View CI run' },
          context:
            'An Infrastructure as Code and DevSecOps lab focused on removing static AWS credentials from CI/CD pipelines and enforcing security and cost guardrails before provisioning.',
          problem:
            'Static IAM keys in GitHub Secrets, shared roles between pull requests and deployments, idle NAT Gateways and misconfigured security groups or IMDSv1 increase both cost and blast radius.',
          contribution:
            'I built modular Terraform configurations (dual-role OIDC bootstrap, cost-aware VPC with a $0/h S3 Gateway Endpoint and hardened AL2023 compute with SSM, IMDSv2 and encrypted gp3), a 4-stage GitHub Actions workflow with drift detection and a zero-dependency Python scanner enforcing 11 rules (POL-001..POL-011).',
          flow: 'Pull Request / Main → POL-001..POL-011 scanner + terraform fmt/validate → OIDC STS (read-only plan with *.tflock lock) → staging Environment approval → apply-role → VPC + SSM EC2.',
          highlights: [
            'Dual-role OIDC isolation: read-only plan-role (S3 writes scoped strictly to *.tflock) and apply-role pinned exclusively to environment:staging',
            'S3 remote state with encrypt = true and Terraform 1.10+ native locking (use_lockfile = true)',
            'Zero-dependency Python Policy-as-Code scanner (POL-001..POL-011) with 13 unit and negative mutation tests',
            'Validated with Terraform v1.10.5 (hashicorp/aws v5.100.0) in Docker and green GitHub Actions CI',
          ],
          outcome:
            'All three root configurations passed terraform fmt -check and terraform validate under Terraform v1.10.5 in Docker and public GitHub Actions CI without provisioning paid AWS resources. Real Docker validation also caught and resolved an HCL2 heredoc escaping bug in user_data.',
          competencies: [
            'Modular Terraform & IaC',
            'AWS IAM OIDC federation',
            'DevSecOps & Policy-as-Code',
            'AWS networking FinOps',
            'GitHub Actions CI/CD',
          ],
        }

  return {
    id: 'terraform-cicd-oidc-lab',
    group: 'cloud',
    kind: 'lab',
    year: '2026',
    githubUrl: repository,
    stack: [
      'Terraform',
      'AWS IAM OIDC',
      'GitHub Actions',
      'AWS VPC / SSM',
      'Policy-as-Code',
      'Docker',
    ],
    ...details,
  }
}

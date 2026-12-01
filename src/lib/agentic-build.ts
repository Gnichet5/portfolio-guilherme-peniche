import type { Locale } from './i18n'

export type BuildModeId = 'cicd' | 'aws' | 'observability'

export interface BuildModeCopy {
  id: BuildModeId
  shortLabel: string
  label: string
  subtitle: string
  steps: string[]
  doneLabel: string
}

export interface AgenticBuildCopy {
  ariaLabel: string
  simulationBadge: string
  replayLabel: string
  modeListLabel: string
  stepPrefix: string
  modes: Record<BuildModeId, BuildModeCopy>
}

export const buildModeOrder: BuildModeId[] = ['cicd', 'aws', 'observability']

export const agenticBuildCopy: Record<Locale, AgenticBuildCopy> = {
  pt: {
    ariaLabel: 'Simulação ilustrativa de arquitetura em construção progressiva',
    simulationBadge: 'SIMULAÇÃO ILUSTRATIVA',
    replayLabel: 'Reproduzir simulação novamente',
    modeListLabel: 'Modos de visualização de infraestrutura',
    stepPrefix: 'ETAPA',
    modes: {
      cicd: {
        id: 'cicd',
        shortLabel: 'CI/CD',
        label: 'Pipeline CI/CD',
        subtitle: 'Fluxo conceitual de integração, build Docker e validação',
        steps: [
          'Repositórios GitHub acionam a esteira',
          'GitHub Actions inicia o workflow',
          'Checkout das revisões e manifesto de release',
          'Build das aplicações em ambiente isolado',
          'Construção das imagens Docker multi-stage',
          'Testes de integração com Docker Compose',
          'Release validada (fluxo ilustrativo)',
        ],
        doneLabel: 'Fluxo CI/CD concluído (simulação ilustrativa)',
      },
      aws: {
        id: 'aws',
        shortLabel: 'AWS IaC',
        label: 'Infraestrutura AWS',
        subtitle: 'Provisionamento declarativo baseado nos laboratórios AWS',
        steps: [
          'Template CloudFormation define a stack',
          'VPC 10.20.0.0/16 provisionada',
          'Internet Gateway e Route Table associados',
          'Subnet pública 10.20.1.0/24 configurada',
          'Security Group define regras HTTP',
          'IAM Role e Systems Manager vinculados',
          'Instância EC2 pronta (simulação ilustrativa)',
        ],
        doneLabel: 'Topologia AWS provisionada (simulação ilustrativa)',
      },
      observability: {
        id: 'observability',
        shortLabel: 'SRE / Obs.',
        label: 'Observabilidade e SRE',
        subtitle: 'Correlação de sinais baseada no laboratório de SRE',
        steps: [
          'Requisição do cliente entra no fluxo',
          'Serviços da aplicação processam chamadas',
          'Telemetria coletada (Prometheus e Alloy)',
          'Métricas, logs e traces correlacionados',
          'Identificação da falha entre serviços',
          'Validação da recuperação (simulação ilustrativa)',
        ],
        doneLabel: 'Investigação concluída (simulação ilustrativa)',
      },
    },
  },
  en: {
    ariaLabel: 'Illustrative simulation of progressively built infrastructure',
    simulationBadge: 'ILLUSTRATIVE SIMULATION',
    replayLabel: 'Replay simulation',
    modeListLabel: 'Infrastructure visualization modes',
    stepPrefix: 'STAGE',
    modes: {
      cicd: {
        id: 'cicd',
        shortLabel: 'CI/CD',
        label: 'CI/CD Pipeline',
        subtitle: 'Conceptual integration, Docker build and validation flow',
        steps: [
          'GitHub repositories trigger the pipeline',
          'GitHub Actions starts the workflow',
          'Revision checkout and release manifest',
          'Application builds in an isolated runner',
          'Multi-stage Docker image builds',
          'Integration tests with Docker Compose',
          'Validated release (illustrative flow)',
        ],
        doneLabel: 'CI/CD flow complete (illustrative simulation)',
      },
      aws: {
        id: 'aws',
        shortLabel: 'AWS IaC',
        label: 'AWS Infrastructure',
        subtitle: 'Declarative provisioning based on AWS lab architecture',
        steps: [
          'CloudFormation template defines the stack',
          'VPC 10.20.0.0/16 provisioned',
          'Internet Gateway and Route Table attached',
          'Public subnet 10.20.1.0/24 configured',
          'Security Group applies HTTP rules',
          'IAM Role and Systems Manager attached',
          'EC2 instance ready (illustrative simulation)',
        ],
        doneLabel: 'AWS topology provisioned (illustrative simulation)',
      },
      observability: {
        id: 'observability',
        shortLabel: 'SRE / Obs.',
        label: 'Observability & SRE',
        subtitle: 'Signal correlation based on the SRE lab architecture',
        steps: [
          'Client request enters the workflow',
          'Application services handle requests',
          'Telemetry collected (Prometheus & Alloy)',
          'Metrics, logs and traces correlated',
          'Cross-service fault identification',
          'Recovery validation (illustrative simulation)',
        ],
        doneLabel: 'Investigation complete (illustrative simulation)',
      },
    },
  },
}

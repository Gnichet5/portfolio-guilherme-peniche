import type { Project } from './constants'
import type { Locale } from './i18n'

const repository = 'https://github.com/Gnichet5/releaseDiff'
const demoUrl = 'https://gnichet5.github.io/releaseDiff/'
const ciUrl = `${repository}/actions/runs/48689894784`

export function getReleaseDiff(locale: Locale): Project {
  const details =
    locale === 'pt'
      ? {
          tagline: 'A API voltou para a versão estável. E o sistema inteiro?',
          description:
            'Investigue uma falha simulada no checkout de uma loja. Compare três versões da aplicação e descubra, pelo histórico do Git, quais serviços voltaram, quais avançaram e o que ficou diferente da última versão estável.',
          demo: { href: demoUrl, label: 'Investigar o rollback' },
          repositoryLabel: 'Ver código no GitHub',
          ci: { href: ciUrl, label: 'Ver execução do CI' },
          context:
            'Uma loja simulada tem falhas no checkout depois de uma implantação. A equipe publica uma correção e precisa verificar se restaurou a versão estável.',
          problem:
            'Cada serviço tem seu próprio repositório Git. A revisão de um só serviço deixa em aberto o estado dos demais.',
          contribution:
            'Biblioteca e CLI em Python que compara manifestos de release entre repositórios Git. Quando o histórico disponível é insuficiente, a ferramenta indica quais conclusões ficaram em aberto.',
          flow: 'Manifestos de release → histórico do Git → relatório por serviço.',
          highlights: [
            'Comparação de revisões entre serviços',
            'Identificação de commits que entraram ou saíram',
            'Demo interativa com três versões simuladas',
          ],
          outcome:
            'A demo permite inspecionar as comparações no navegador, sem instalação.',
          competencies: ['Análise de histórico Git', 'Desenvolvimento de CLI'],
        }
      : {
          tagline:
            'The API rolled back to the stable version. Did the whole system?',
          description:
            'Investigate a simulated online store checkout failure. Compare three versions of the application and use Git history to find out which services rolled back, which moved forward, and what still differs from the last stable release.',
          demo: { href: demoUrl, label: 'Investigate the rollback' },
          repositoryLabel: 'View code on GitHub',
          ci: { href: ciUrl, label: 'View CI run' },
          context:
            'A simulated store experiences checkout failures after a deployment. The team ships a fix and needs to verify whether it restored the stable version.',
          problem:
            'Each service has its own Git repository. Checking one service leaves the state of the others unresolved.',
          contribution:
            'A Python library and CLI that compares release manifests across Git repositories. When the available history is insufficient, the tool flags which conclusions remain unresolved.',
          flow: 'Release manifests → Git history → per-service report.',
          highlights: [
            'Revision comparisons across services',
            'Identification of commits added or removed',
            'Interactive demo with three simulated releases',
          ],
          outcome:
            'The demo lets visitors inspect the comparisons in a browser without installing anything.',
          competencies: ['Git history analysis', 'CLI development'],
        }

  return {
    id: 'releasediff',
    title: 'ReleaseDiff',
    group: 'devops',
    kind: 'personal',
    githubUrl: repository,
    screenshot: '/releasediff-desktop.png',
    stack: ['Python', 'Git', 'GitHub Actions'],
    ...details,
  }
}

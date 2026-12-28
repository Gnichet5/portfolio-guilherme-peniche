import type { Project } from './constants'
import type { Locale } from './i18n'

const repository = 'https://github.com/Gnichet5/releaseDiff'
const demoUrl = 'https://gnichet5.github.io/releaseDiff/'
const ciUrl = `${repository}/actions/runs/52207818134`

export function getReleaseDiff(locale: Locale): Project {
  const details =
    locale === 'pt'
      ? {
          tagline: 'A API voltou para a versão estável. E o sistema inteiro?',
          description:
            'Biblioteca e CLI Python zero-dependências (v0.3.0) que gera manifestos via snapshot, compara releases entre múltiplos repositórios Git, alerta sobre migrations em commits revertidos e aplica policy gates (--fail-on) em pipelines CI/CD.',
          demo: { href: demoUrl, label: 'Investigar o rollback' },
          repositoryLabel: 'Ver código no GitHub',
          ci: { href: ciUrl, label: 'Ver execução do CI' },
          context:
            'Uma loja simulada tem falhas no checkout depois de uma implantação. A equipe publica uma correção e precisa verificar se restaurou a versão estável e se alguma migration de banco saiu no rollback.',
          problem:
            'Cada serviço tem seu próprio repositório Git. A revisão de um só serviço deixa em aberto o estado dos demais e pode ocultar migrations revertidas mesmo quando as árvores finais coincidem.',
          contribution:
            'Desenvolvi a biblioteca e CLI em Python sem dependências externas (releasediff snapshot e compare), inspeção em lote de ancestralidade Git, detecção de migrations em rollbacks, gates de CI/CD (--fail-on rollback|diverged|migration, exit code 3) e resumos nativos para $GITHUB_STEP_SUMMARY.',
          flow: 'Checkouts Git → releasediff snapshot → releasediff compare (ancestralidade + migrations) → relatório JSON/Markdown + gate CI/CD.',
          highlights: [
            'Geração automática de manifestos v1 (releasediff snapshot) e comparação multi-repositório',
            'Detecção de migrations de banco em commits revertidos mesmo quando as árvores finais são idênticas',
            'Gates nativos de CI/CD (--fail-on rollback|diverged|migration) e resumo para GitHub Actions (--github-summary)',
            '167 testes automatizados verdes em matriz Ubuntu/Windows (Python 3.11 e 3.14) e demo interativa no navegador',
          ],
          outcome:
            'Release v0.3.0 publicada com wheel zero-dependências verificada em 4 ambientes de CI e demo interativa acessível no navegador sem instalação.',
          competencies: [
            'Análise de histórico Git',
            'Engenharia de releases & CI/CD',
            'Desenvolvimento de CLI Python',
          ],
        }
      : {
          tagline:
            'The API rolled back to the stable version. Did the whole system?',
          description:
            'Zero-dependency Python library and CLI (v0.3.0) that snapshots local Git checkouts into v1 manifests, compares multi-repo releases, flags exited database migration commits, and enforces CI/CD policy gates (--fail-on).',
          demo: { href: demoUrl, label: 'Investigate the rollback' },
          repositoryLabel: 'View code on GitHub',
          ci: { href: ciUrl, label: 'View CI run' },
          context:
            'A simulated store experiences checkout failures after a deployment. The team ships a fix and needs to verify whether it restored the stable release and whether any database migration exited during rollback.',
          problem:
            'Each service has its own Git repository. Checking one service leaves sibling services unresolved and can hide exited database migrations even when endpoint Git trees match.',
          contribution:
            'Built the zero-dependency Python library and CLI (releasediff snapshot and compare), batched Git ancestry and migration inspection, repeatable CI/CD policy gates (--fail-on rollback|diverged|migration, exit code 3) and native $GITHUB_STEP_SUMMARY output.',
          flow: 'Git checkouts → releasediff snapshot → releasediff compare (ancestry + migrations) → JSON/Markdown report + CI/CD gate.',
          highlights: [
            'Automated Manifest v1 generation (releasediff snapshot) and multi-repository release diffing',
            'Database migration rollback alerts even when base and target Git trees end up identical',
            'CI/CD policy gates (--fail-on rollback|diverged|migration) and native GitHub Actions step summaries',
            '167 passing tests across Ubuntu/Windows (Python 3.11 & 3.14) plus a browser-based interactive demo',
          ],
          outcome:
            'Published v0.3.0 wheel with zero runtime dependencies verified across a 4-way CI matrix and an interactive browser demo requiring no local install.',
          competencies: [
            'Git history analysis',
            'Release engineering & CI/CD',
            'Python CLI development',
          ],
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

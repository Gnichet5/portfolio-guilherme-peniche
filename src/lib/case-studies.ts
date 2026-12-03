import type { Project } from './constants'
import type { Locale } from './i18n'

type CaseCopy = Pick<
  Project,
  | 'title'
  | 'description'
  | 'context'
  | 'problem'
  | 'contribution'
  | 'flow'
  | 'highlights'
  | 'outcome'
  | 'competencies'
>

type CaseStudy = Pick<Project, 'id' | 'group' | 'kind' | 'stack' | 'githubUrl'> &
  Record<Locale, CaseCopy>

const caseStudies: CaseStudy[] = [
  {
    id: 'aws-ec2',
    group: 'cloud',
    kind: 'lab',
    githubUrl: 'https://github.com/Gnichet5/aws-ec2-networking-lab',
    stack: [
      'AWS EC2',
      'Amazon VPC',
      'Subnet',
      'Internet Gateway',
      'Security Groups',
      'Apache',
      'AWS Systems Manager',
    ],
    pt: {
      title: 'Provisionamento de infraestrutura AWS com EC2',
      description:
        'Provisionamento de uma VPC e de um servidor Apache na AWS, com acesso administrativo via Session Manager.',
      context:
        'Laboratório de redes e computação na AWS para acompanhar o ciclo de vida de uma instância EC2, da criação ao encerramento.',
      problem:
        'Disponibilizar o Apache via HTTP e diagnosticar falhas de conectividade entre o cliente e a instância.',
      contribution:
        'Criei uma VPC com CIDR 10.20.0.0/16 e uma sub-rede 10.20.1.0/24 no ambiente de laboratório. Configurei a conectividade pública, as regras de segurança e o Apache na instância EC2.',
      flow: 'Cliente HTTP → Internet Gateway → sub-rede pública → Security Group → EC2 com Apache. Acesso administrativo via AWS Systems Manager Session Manager.',
      highlights: [
        'Configurei a rota pública e as regras de acesso HTTP.',
        'Usei o Session Manager para o acesso administrativo.',
        'Investiguei timeout e connection refused durante a validação.',
      ],
      outcome:
        'Validei o acesso HTTP ao Apache e encerrei os recursos do laboratório para controlar custos.',
      competencies: [
        'Redes na AWS',
        'Controle de acesso',
        'Diagnóstico de conectividade',
        'Ciclo de vida da infraestrutura',
      ],
    },
    en: {
      title: 'Provisioning AWS infrastructure with EC2',
      description:
        'Provisioned a VPC and an Apache web server on AWS, with administrative access through Session Manager.',
      context:
        'An AWS networking and compute lab covering the lifecycle of an EC2 instance from provisioning to teardown.',
      problem:
        'Make Apache reachable over HTTP and diagnose connectivity failures between the client and the instance.',
      contribution:
        'I created a VPC with CIDR 10.20.0.0/16 and a 10.20.1.0/24 subnet in the lab environment. I configured public connectivity, security rules and Apache on the EC2 instance.',
      flow: 'HTTP client → Internet Gateway → public subnet → security group → EC2 running Apache. Administrative access uses AWS Systems Manager Session Manager.',
      highlights: [
        'Configured the public route and HTTP access rules.',
        'Used Session Manager for administrative access.',
        'Investigated timeout and connection refused errors during validation.',
      ],
      outcome:
        'I verified HTTP access to Apache and tore down the lab resources to control costs.',
      competencies: [
        'AWS networking',
        'Access control',
        'Connectivity troubleshooting',
        'Infrastructure lifecycle',
      ],
    },
  },
  {
    id: 'aws-cloudformation',
    group: 'cloud',
    kind: 'lab',
    githubUrl: 'https://github.com/Gnichet5/aws-cloudformation-iac-lab',
    stack: ['AWS CloudFormation', 'AWS EC2', 'AWS IAM', 'Amazon VPC', 'YAML'],
    pt: {
      title: 'Infraestrutura como código com AWS CloudFormation',
      description:
        'Provisionamento declarativo de rede e evolução de uma stack com Change Set para adicionar um servidor web.',
      context:
        'Laboratório de infraestrutura como código para evoluir uma rede AWS já provisionada pela stack lab-web-iac.',
      problem:
        'Adicionar um servidor web com mudanças previsíveis e reduzir a dependência de configuração manual.',
      contribution:
        'Modelei em YAML a VPC, a sub-rede, o Internet Gateway e a tabela de rotas. Usei o Change Set add-web-server-v1 para adicionar Security Group, IAM Role, Instance Profile e EC2.',
      flow: 'Template YAML → stack lab-web-iac → rede AWS → Change Set add-web-server-v1 → recursos de acesso e EC2 → outputs.',
      highlights: [
        'Mantive a definição da infraestrutura no template para facilitar reprodução e versionamento.',
        'Usei o Change Set para revisar a evolução da stack antes de aplicar as mudanças.',
        'Expus identificadores e endpoints do laboratório nos outputs da stack.',
      ],
      outcome:
        'Provisionei a rede e evoluí a stack pelo CloudFormation, com os recursos descritos no template e identificadores disponíveis nos outputs.',
      competencies: [
        'Infraestrutura como código',
        'Gerenciamento declarativo',
        'IAM',
        'Revisão de mudanças',
      ],
    },
    en: {
      title: 'Infrastructure as code with AWS CloudFormation',
      description:
        'Provisioned a network declaratively and used a change set to add a web server to the stack.',
      context:
        'An infrastructure as code lab extending an AWS network provisioned by the lab-web-iac stack.',
      problem:
        'Add a web server through predictable changes and reduce reliance on manual configuration.',
      contribution:
        'I defined the VPC, subnet, Internet Gateway and route table in YAML. I used the add-web-server-v1 change set to add a security group, IAM role, instance profile and EC2 instance.',
      flow: 'YAML template → lab-web-iac stack → AWS network → add-web-server-v1 change set → access resources and EC2 → outputs.',
      highlights: [
        'Kept the infrastructure definition in a template to support reproducibility and version control.',
        'Used the change set to review stack changes before applying them.',
        'Exposed lab resource identifiers and endpoints through stack outputs.',
      ],
      outcome:
        'I provisioned the network and updated the stack through CloudFormation, with resources defined in the template and identifiers available in the outputs.',
      competencies: [
        'Infrastructure as code',
        'Declarative provisioning',
        'IAM',
        'Change review',
      ],
    },
  },
  {
    id: 'automacao-relatorios-pdf',
    group: 'devops',
    kind: 'professional',
    stack: [
      'Python',
      'Selenium',
      'Microsoft Edge Headless',
      'Chrome DevTools Protocol',
      'Laravel',
      'Symfony Process',
      'Vue 3',
      'Inertia',
      'PostgreSQL',
    ],
    pt: {
      title: 'Automação assíncrona de relatórios PDF',
      description:
        'Geração de relatórios institucionais com gráficos e mapas por uma fila dedicada, com acompanhamento pela interface.',
      context:
        'Evolução da funcionalidade de relatórios do Sistema Integrado SERIN, uma aplicação institucional existente.',
      problem:
        'Permitir a geração de PDFs a partir de páginas autenticadas com gráficos e mapas dinâmicos enquanto o usuário acompanha o processamento pela interface.',
      contribution:
        'Integrei a automação Python ao Laravel com Symfony Process. O Selenium abriu o Microsoft Edge em modo headless, tratou a autenticação e aguardou o conteúdo dinâmico antes de gerar o PDF com Page.printToPDF.',
      flow: 'Vue 3 e Inertia → Laravel responde HTTP 202 Accepted → job ShouldQueue em fila dedicada → Symfony Process executa Python e Selenium → PDF em armazenamento privado. A interface consulta o estado por polling e o download exige autorização.',
      highlights: [
        'Gerenciei os estados de processamento e disponibilizei o download após a conclusão do job.',
        'Isolei a execução dos workers em contas de serviço e mantive os PDFs em armazenamento privado.',
        'Preparei scripts de diagnóstico e documentação operacional para a sustentação.',
      ],
      outcome:
        'A funcionalidade passou a processar os relatórios em segundo plano, com acompanhamento pela interface e acesso autorizado ao PDF.',
      competencies: [
        'Integração de sistemas',
        'Filas e processamento assíncrono',
        'Automação de navegador',
        'Autorização',
        'Sustentação',
      ],
    },
    en: {
      title: 'Asynchronous PDF report automation',
      description:
        'Generated institutional reports with charts and maps through a dedicated queue and tracked progress in the interface.',
      context:
        'An enhancement to reporting in Sistema Integrado SERIN, an existing institutional application.',
      problem:
        'Generate PDFs from authenticated pages with dynamic charts and maps while keeping the interface responsive throughout processing.',
      contribution:
        'I integrated Python automation with Laravel through Symfony Process. Selenium launched Microsoft Edge in headless mode, handled authentication and waited for dynamic content before generating the PDF with Page.printToPDF.',
      flow: 'Vue 3 and Inertia → Laravel returns HTTP 202 Accepted → ShouldQueue job on a dedicated queue → Symfony Process runs Python and Selenium → PDF in private storage. The interface polls for status and downloads require authorization.',
      highlights: [
        'Managed processing states and made the download available when the job completed.',
        'Isolated workers under service accounts and kept PDFs in private storage.',
        'Prepared diagnostic scripts and operational documentation for ongoing support.',
      ],
      outcome:
        'The feature generated reports in the background, with progress tracking in the interface and authorized access to the PDF.',
      competencies: [
        'Systems integration',
        'Queues and background processing',
        'Browser automation',
        'Authorization',
        'Application support',
      ],
    },
  },
  {
    id: 'rollback-compatibilidade',
    group: 'devops',
    kind: 'lab',
    githubUrl: 'https://github.com/Gnichet5/deployment-rollback-lab',
    stack: ['HTTP', 'Feature flags'],
    pt: {
      title: 'Deploy, rollback e compatibilidade de dados',
      description:
        'Validação de rollback em um sistema de pedidos com mudança no conjunto de status.',
      context:
        'Laboratório com múltiplas versões de um sistema de pedidos. A versão v2 introduziu o status EM_SEPARACAO, mantendo a estrutura do banco.',
      problem:
        'Uma versão anterior que desconhecia o novo status podia falhar ao ler pedidos gravados pela v2, mesmo com o mesmo esquema de banco de dados.',
      contribution:
        'Desenvolvi uma versão intermediária v1.1 capaz de ler o novo status e controlei sua escrita por feature flag. Assim, a leitura compatível pôde anteceder a ativação da escrita.',
      flow: 'v1 → v1.1 com leitura compatível → v2 com escrita controlada por feature flag → rollback para v1.1 com os pedidos já gravados.',
      highlights: [
        'Separei a leitura do novo status da permissão para gravá-lo.',
        'Usei a v1.1 como destino de rollback compatível com os dados persistidos.',
        'Comparei os comportamentos entre versões com respostas HTTP 200, 400 e 500.',
      ],
      outcome:
        'Validei a leitura dos pedidos já gravados após o rollback para a v1.1 e reproduzi a falha ao retornar à versão sem suporte ao novo status.',
      competencies: [
        'Compatibilidade retroativa',
        'Contratos de dados',
        'Estratégias de rollback',
        'Engenharia de confiabilidade',
      ],
    },
    en: {
      title: 'Deployment, rollback and data compatibility',
      description:
        'Validated rollback in an order management system after introducing a new order status.',
      context:
        'A lab with multiple versions of an order management system. Version v2 introduced the EM_SEPARACAO status without changing the database schema.',
      problem:
        'An earlier version that did not recognize the new status could fail when reading orders written by v2, even with an unchanged database schema.',
      contribution:
        'I built an intermediate v1.1 release that could read the new status and used a feature flag to control writes. This allowed compatible reads before enabling writes.',
      flow: 'v1 → v1.1 with compatible reads → v2 with writes controlled by a feature flag → rollback to v1.1 with previously stored orders.',
      highlights: [
        'Separated support for reading the new status from permission to write it.',
        'Used v1.1 as a rollback target compatible with persisted data.',
        'Compared behavior across versions using HTTP 200, 400 and 500 responses.',
      ],
      outcome:
        'I verified that previously stored orders remained readable after rollback to v1.1 and reproduced the failure when rolling back to the version without support for the new status.',
      competencies: [
        'Backward compatibility',
        'Data contracts',
        'Rollback strategies',
        'Reliability engineering',
      ],
    },
  },
  {
    id: 'automacao-python-vm',
    group: 'devops',
    kind: 'professional',
    stack: ['Python'],
    pt: {
      title: 'Automação operacional com Python em máquina virtual',
      description:
        'Implantação de uma automação Python para execução agendada e recorrente.',
      context: 'Demanda profissional de automação de uma rotina operacional.',
      problem: 'O processo dependia de acionamento manual para cada execução.',
      contribution:
        'Preparei o ambiente na máquina virtual, implantei a automação Python e configurei a execução agendada.',
      flow: 'Agendamento → execução do script Python na máquina virtual → validação do funcionamento.',
      highlights: [
        'Concentrei as dependências da execução no ambiente da máquina virtual.',
        'Configurei a rotina para rodar de forma recorrente.',
        'Validei o funcionamento no ambiente configurado.',
      ],
      outcome:
        'Validei a execução agendada da automação no ambiente configurado.',
      competencies: [
        'Automação operacional',
        'Administração de ambientes',
        'Implantação',
        'Validação operacional',
      ],
    },
    en: {
      title: 'Operational Python automation on a virtual machine',
      description: 'Deployed Python automation for scheduled, recurring runs.',
      context:
        'A professional assignment to automate a recurring operational process.',
      problem:
        'The process depended on an operator starting each run manually.',
      contribution:
        'I prepared the virtual machine environment, deployed the Python automation and configured the schedule.',
      flow: 'Scheduler → Python script runs on the virtual machine → operational validation.',
      highlights: [
        'Configured runtime dependencies on the virtual machine.',
        'Scheduled the routine to run on a recurring basis.',
        'Validated operation in the configured environment.',
      ],
      outcome:
        'I verified that the automation ran on schedule in the configured environment.',
      competencies: [
        'Operational automation',
        'Environment administration',
        'Deployment',
        'Operational validation',
      ],
    },
  },
  {
    id: 'implantacao-aplicacoes-web',
    group: 'software',
    kind: 'professional',
    stack: ['Windows', 'Laravel', 'Vue.js', 'PostgreSQL'],
    pt: {
      title: 'Preparação de implantação e sustentação de aplicações web',
      description:
        'Preparação de ambientes Windows, configuração de aplicações e bancos de dados e suporte à produção.',
      context:
        'Atuação profissional com aplicações Laravel, Vue e PostgreSQL, incluindo participação na preparação da implantação do Sistema de Gestão de Pleitos.',
      problem:
        'Preparar ambientes e organizar dependências, configuração e documentação para apoiar a implantação e a manutenção das aplicações.',
      contribution:
        'Preparei ambientes Windows, gerenciei dependências, configurei aplicações e bancos de dados, executei migrations e participei de rotinas de backup, manutenção e suporte à produção.',
      flow: 'Ambiente Windows → dependências → configuração da aplicação e do PostgreSQL → migrations → documentação e rotinas operacionais.',
      highlights: [
        'Organizei a preparação do Sistema de Gestão de Pleitos em torno de repositórios separados para frontend, backend e documentação.',
        'Documentei a preparação do ambiente e a configuração das aplicações para implantação.',
        'Apoiei a manutenção de ambientes de produção e as rotinas de backup.',
      ],
      outcome:
        'A preparação da implantação do Sistema de Gestão de Pleitos incluiu a organização do frontend, do backend e da documentação. A atuação em produção descrita se refere à sustentação de aplicações existentes.',
      competencies: [
        'Preparação de ambientes',
        'Gerenciamento de dependências',
        'Migrations e backups',
        'Documentação operacional',
        'Sustentação',
      ],
    },
    en: {
      title: 'Web application deployment preparation and support',
      description:
        'Prepared Windows environments, configured applications and databases, and supported production operations.',
      context:
        'Professional work with Laravel, Vue and PostgreSQL applications, including participation in deployment preparation for Sistema de Gestão de Pleitos.',
      problem:
        'Prepare environments and organize dependencies, configuration and documentation to support application deployment and maintenance.',
      contribution:
        'I prepared Windows environments, managed dependencies, configured applications and databases, ran migrations, and supported backups, maintenance and production operations.',
      flow: 'Windows environment → dependencies → application and PostgreSQL configuration → migrations → documentation and operational routines.',
      highlights: [
        'Organized deployment preparation for Sistema de Gestão de Pleitos around separate frontend, backend and documentation repositories.',
        'Documented environment setup and application configuration for deployment.',
        'Supported maintenance of production environments and backup routines.',
      ],
      outcome:
        'Deployment preparation for Sistema de Gestão de Pleitos covered the frontend, backend and documentation. The production work described here involved supporting existing applications.',
      competencies: [
        'Environment setup',
        'Dependency management',
        'Migrations and backups',
        'Operational documentation',
        'Application support',
      ],
    },
  },
]

export function getCaseStudies(locale: Locale): Project[] {
  return caseStudies.map(({ pt, en, ...project }) => ({
    ...project,
    ...(locale === 'pt' ? pt : en),
  }))
}

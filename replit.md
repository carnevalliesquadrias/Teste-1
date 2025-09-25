# Sistema de Gestão Carnevalli Esquadrias

## Visão Geral
Sistema de gestão empresarial desenvolvido especificamente para a empresa **CARNEVALLI ESQUADRIAS LTDA**, localizada em Nova Prata-RS. O sistema oferece gestão completa de clientes, projetos, materiais, estoque e financeiro para uma empresa especializada em esquadrias de alumínio e madeira.

## Informações da Empresa
- **Razão Social**: CARNEVALLI ESQUADRIAS LTDA
- **CNPJ**: 88.235.288/0001-24
- **Inscrição Estadual**: 0850011930
- **Endereço**: BUARQUE DE MACEDO, 2735 - PAVILHAO, Centro, Nova Prata-RS, CEP: 95320-000
- **Contato**: 
  - Telefone: (54) 3242-2072
  - Email: carnevalli.esquadrias@gmail.com

## Funcionalidades Implementadas

### 1. Gestão de Clientes
- Cadastro de pessoas físicas e jurídicas
- Endereços completos da região de Nova Prata
- Histórico de projetos por cliente

### 2. Gestão de Projetos
- Orçamentos e vendas
- Status de acompanhamento (orçamento → aprovado → produção → concluído → entregue)
- **Geração de PDF**: Sistema completo de geração de orçamentos em PDF seguindo o modelo da empresa
- Produtos específicos para esquadrias (janelas, portas, portões)

### 3. Gestão de Materiais
- Materiais específicos para esquadrias:
  - Perfis de alumínio
  - Vidros temperados
  - Fechaduras e ferragens
  - Madeira angelim
- Controle de estoque e preços

### 4. Financeiro
- Controle de entradas e saídas
- Formas de pagamento com descontos:
  - Dinheiro/PIX: 5% desconto
  - Débito/Boleto: 3% desconto
  - Crédito parcelado: sem desconto

### 5. Relatórios PDF
- Geração de orçamentos profissionais
- Layout padronizado com informações da empresa
- Cálculos automáticos de descontos
- Múltiplas formas de pagamento

## Tecnologias Utilizadas
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **PDF Generation**: jsPDF
- **Icons**: Lucide React

## Arquitetura do Projeto
```
src/
├── components/          # Componentes reutilizáveis
├── contexts/           # Context API para estado global
├── pages/              # Páginas da aplicação
├── config/             # Configurações da empresa
├── utils/              # Utilitários (geração de PDF)
└── assets/             # Recursos estáticos
```

## Dados de Exemplo
O sistema inclui dados realistas para demonstração:
- **Clientes**: Maria dos Santos (PF) e Construtora Prata Verde Ltda (PJ)
- **Projetos**: Janelas residenciais, esquadrias para condomínio, orçamento de portão
- **Materiais**: Perfis de alumínio, vidros, fechaduras, madeira angelim
- **Transações**: Histórico financeiro com entradas e saídas

## Configuração de Deploy
- **Tipo**: Autoscale (ideal para aplicações web estáticas)
- **Build**: `npm run build` (compila TypeScript e otimiza)
- **Run**: `npm run preview` na porta 5000

## Mudanças Recentes (Setembro 2025)
1. ✅ Integração do logotipo da empresa Carnevalli Esquadrias
2. ✅ Atualização das informações da empresa no sistema
3. ✅ Implementação de geração de PDF de orçamentos baseada no modelo real
4. ✅ Atualização dos dados de exemplo com produtos de esquadrias
5. ✅ Configuração para deploy em produção

## Próximos Passos Sugeridos
- Integração com sistema de backup automático
- Relatórios avançados de vendas e margem de lucro
- Sistema de notificações para prazos de entrega
- Integração com fornecedores para cotação automática

## Estrutura de Branding
- **Logo**: Localizado em `/public/carnevalli-logo.png`
- **Cores principais**: Tons de âmbar e laranja (warm)
- **Identidade visual**: Profissional com elementos de madeira e construção
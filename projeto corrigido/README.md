# PIX Checkout

Sistema de checkout com pagamento via PIX para Cadastro de Franqueada.

## Estrutura do Projeto

\`\`\`
/pix_checkout
├── app/
│   ├── page.tsx           # Página inicial com formulário
│   └── pix/
│       └── page.tsx       # Página de pagamento PIX
├── components/
│   ├── ui/                # Componentes shadcn/ui
│   └── payment-form.tsx   # Formulário de pagamento
├── lib/
│   ├── validators.ts      # Schemas de validação (Zod)
│   └── utils.ts           # Utilitários (cn function)
├── public/                # Arquivos estáticos
├── next.config.js
└── package.json
\`\`\`

## Instalação

\`\`\`bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Build para produção
npm run build
\`\`\`

## Funcionalidades

- ✅ Formulário de checkout com validação
- ✅ Order bumps (ofertas adicionais)
- ✅ Geração de código PIX
- ✅ QR Code para pagamento
- ✅ Timer de expiração do pagamento
- ✅ Verificação automática de status do pagamento
- ✅ Design responsivo

## Tecnologias

- Next.js 15
- React 18
- TypeScript
- Tailwind CSS
- Zod (validação)
- React Hook Form
- shadcn/ui components

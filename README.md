# 🐱 Bigodes do Bem — Site Institucional & Adoção Responsável

Landing page _One Page_ desenvolvida para a ONG **Bigodes do Bem**, com foco em divulgação da causa, galeria de gatinhos disponíveis para adoção responsável, arrecadação de doações via Pix e insumos, mapa de localização e envio direto de mensagens para o e-mail da organização.

Acessar site: [gatinhos-six.vercel.app](https://gatinhos-six.vercel.app/)

---

## ✨ Funcionalidades

- **Navegação _One Page_ Responsiva:** Barra de navegação fixa com rolagem suave (`scroll-smooth`) para cada seção e menu adaptado para telas mobile e tablet (`MobileMenu`).
- **Identidade Visual & Favicon SVG:** Logotipo próprio em SVG reutilizável (`Logo.tsx`) e favicon vetorial (`src/app/icon.svg`).
- **Sobre a ONG:** Apresentação da missão e dos três pilares de atuação (resgate, saúde veterinária e adoção responsável).
- **Galeria de Gatinhos:** Cards individuais (`CatCard.tsx`) exibindo foto, idade, sexo, temperamento, status de vacinação/castração e botão de interesse que preenche automaticamente o formulário de contato com o nome do gatinho escolhido.
- **Seção de Doações:** Sugestões de impacto financeiro, botão **Copiar chave Pix** com feedback visual instantâneo, lista de insumos necessários e atalho para combinar entregas.
- **Contato com Envio Direto ao Gmail:** API Route (`/api/contact`) integrada ao **Nodemailer** com sanitização de HTML e envio autenticado via Senha de App do Google.
- **Localização para Visitas:** Exibição de endereço, horários de visitação e mapa interativo incorporado do Google Maps.

---

## 🛠️ Tecnologias Utilizadas

- **[Next.js](https://nextjs.org/)** (App Router)
- **[React](https://react.dev/)**
- **[TypeScript](https://www.typescriptlang.org/)**
- **[Tailwind CSS](https://tailwindcss.com/)**
- **[Lucide React](https://lucide.dev/)** (Ícones)
- **[Nodemailer](https://nodemailer.com/)** (Envio de e-mails via Gmail)

---

## 📁 Estrutura de Pastas

```text
ong-gatinhos/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts        # Endpoint POST para envio de e-mail via Nodemailer
│   │   ├── globals.css             # Estilos globais e scroll-behavior smooth
│   │   ├── icon.svg                # Favicon vetorial da ONG
│   │   ├── layout.tsx              # Layout raiz e metadados SEO
│   │   └── page.tsx                # Página principal orquestrando as seções
│   ├── components/
│   │   ├── AboutSection.tsx        # Seção "Sobre a ONG" e pilares
│   │   ├── CatCard.tsx             # Card individual de cada gatinho
│   │   ├── CatsSection.tsx         # Grade da galeria de adoção
│   │   ├── ContactForm.tsx         # Formulário de contato com pré-preenchimento
│   │   ├── ContactInfo.tsx         # Endereço, horários, telefone e e-mail
│   │   ├── ContactSection.tsx      # Seção completa de contato e localização
│   │   ├── DonationsSection.tsx    # Seção de doações (Pix e insumos)
│   │   ├── Footer.tsx              # Rodapé institucional
│   │   ├── HeroSection.tsx         # Banner principal de abertura
│   │   ├── LocationMap.tsx         # Iframe responsivo do Google Maps
│   │   ├── Logo.tsx                # Componente SVG da marca
│   │   ├── MobileMenu.tsx          # Menu drawer para mobile e tablet
│   │   └── Navbar.tsx              # Barra de navegação fixa
│   └── data/
│       └── cats.ts                 # Dados dos gatinhos, informações da ONG e doações
├── next.config.ts                  # Configuração de imagens externas (Unsplash)
├── package.json
└── README.md
```

---

🚀 Como Executar Localmente

1. Pré-requisitos

- Node.js 18+ instalado
- Uma conta Gmail com Verificação em duas etapas ativada para gerar uma Senha de App

2. Instalação
   Clone o repositório e instale as dependências:

```
git clone https://github.com/esthervbac/ong-gatinhos.git
cd ong-gatinhos
npm install
```

3. Configuração das Variáveis de Ambiente
   Crie um arquivo `.env.local` na raiz do projeto com as credenciais do Gmail que receberá as mensagens do formulário:

```
GMAIL_USER=emaildaong@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
```

4. Iniciar o Servidor de Desenvolvimento

```
npm run dev
```

Acesse http://localhost:3000 no navegador.

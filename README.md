# 💊 Farmácia Gen Frontend

<p align="center">
  Interface web desenvolvida em React + TypeScript para gerenciamento de categorias de uma farmácia.
</p>

---

## 🚀 Tecnologias Utilizadas

<p align="left">

<img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" />
<img src="https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript" />
<img src="https://img.shields.io/badge/Vite-8-purple?style=for-the-badge&logo=vite" />
<img src="https://img.shields.io/badge/TailwindCSS-3-38BDF8?style=for-the-badge&logo=tailwindcss" />
<img src="https://img.shields.io/badge/Axios-API-purple?style=for-the-badge&logo=axios" />
<img src="https://img.shields.io/badge/React_Router-DOM-red?style=for-the-badge&logo=reactrouter" />
<img src="https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow?style=for-the-badge" />

</p>

---

# 📌 Sobre o Projeto

O **Farmácia Gen Frontend** é uma aplicação web desenvolvida utilizando **React + TypeScript**, consumindo uma API REST construída em **NestJS**.

O projeto possui foco no gerenciamento de categorias de uma farmácia através de operações completas de CRUD.

Além da integração com backend, o projeto foi desenvolvido com foco em:

- Componentização
- Organização escalável
- Navegação SPA
- Consumo de API REST
- Experiência visual moderna
- Reaproveitamento de formulários
- Estruturação frontend profissional

---

# ✨ Funcionalidades Implementadas

## 📂 CRUD Completo de Categorias

- ✅ Listagem de categorias
- ✅ Cadastro de categorias
- ✅ Atualização de categorias
- ✅ Exclusão de categorias
- ✅ Busca automática por ID

---

# 🚧 Melhorias Futuras

## 🔐 Autenticação
- Login de usuários
- Cadastro de usuários
- Controle de sessão via JWT
- Rotas privadas

## 🛒 Carrinho de Compras
- Adicionar produtos ao carrinho
- Controle de quantidade
- Persistência de itens
- Finalização de pedidos

## 💊 Produtos
- CRUD completo de produtos
- Busca por nome
- Filtro por categoria
- Controle de estoque

## 🎨 Interface
- Toasts personalizados
- Dark Mode
- Skeleton Loading
- Responsividade avançada
- Melhor experiência visual

## 🧪 Qualidade
- Testes automatizados
- Validação avançada de formulários
- Context API
- Gerenciamento global de estado

---

# 🛠️ Tecnologias e Bibliotecas

| Tecnologia | Função |
|---|---|
| React | Construção da interface |
| TypeScript | Tipagem estática |
| Vite | Ambiente de desenvolvimento |
| Tailwind CSS | Estilização |
| Axios | Requisições HTTP |
| React Router DOM | Gerenciamento de rotas |
| React Loader Spinner | Loading visual |
| React Toastify | Feedback visual |
| Phosphor Icons | Ícones da interface |

---

# 🧠 Conceitos Aplicados

Durante o desenvolvimento foram aplicados conceitos importantes como:

- Componentização
- Hooks (`useState`, `useEffect`)
- Consumo de API REST
- Programação assíncrona
- Reaproveitamento de componentes
- Tipagem com interfaces
- Navegação SPA
- Organização modular
- Estrutura escalável
- Separação de responsabilidades

---

# 📁 Estrutura do Projeto

```bash
├── public/
│   ├── icons.svg
│   └── logo.png
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── categorias/
│   │   │   ├── cardcategorias/
│   │   │   ├── deletarcategoria/
│   │   │   ├── formcategoria/
│   │   │   └── listacategorias/
│   │   │
│   │   ├── footer/
│   │   └── navbar/
│   │
│   ├── models/
│   │   └── Categoria.ts
│   │
│   ├── pages/
│   │   └── home/
│   │
│   ├── services/
│   │   └── Service.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

---

# 🌐 Rotas da Aplicação

| Rota | Descrição |
|---|---|
| `/` | Página inicial |
| `/home` | Página inicial |
| `/categorias` | Listagem de categorias |
| `/cadastrarcategoria` | Cadastro de categoria |
| `/editarcategoria/:id` | Edição de categoria |
| `/deletarcategoria/:id` | Exclusão de categoria |

---

# 🔌 Integração com API

A aplicação consome uma API REST local utilizando Axios.

## Base URL

```ts
http://localhost:4000
```

## Métodos HTTP Utilizados

| Método | Endpoint | Função |
|---|---|---|
| GET | `/categorias` | Buscar categorias |
| GET | `/categorias/:id` | Buscar categoria por ID |
| POST | `/categorias` | Criar categoria |
| PUT | `/categorias` | Atualizar categoria |
| DELETE | `/categorias/:id` | Deletar categoria |

---

# ⚙️ Instalação e Execução

## 📋 Pré-requisitos

Antes de começar, você precisará ter instalado:

- Node.js
- Git
- Backend NestJS rodando na porta `4000`

---

## 🚀 Clone o repositório

```bash
git clone https://github.com/seu-usuario/farmacia_gen_frontend.git
```

---

## 📂 Entre na pasta do projeto

```bash
cd farmacia_gen_frontend
```

---

## 📦 Instale as dependências

```bash
npm install
```

---

## ▶️ Execute o projeto

```bash
npm run dev
```

---

## 🌍 Acesse no navegador

```bash
http://localhost:5173
```

---

# 🔗 Backend da Aplicação

Este frontend depende de uma API REST desenvolvida separadamente em **NestJS**, responsável pelo gerenciamento dos dados da aplicação.

Antes de executar o frontend, é necessário subir o backend localmente.

## 📦 Repositório do Backend

👉 **Farmácia Gen API (NestJS)**  
https://github.com/yguidella/farmacia_gen

---

## ▶️ Como executar o backend

### 1. Clone o repositório

```bash
git clone https://github.com/yguidella/farmacia_gen.git
```

### 2. Entre na pasta do projeto

```bash
cd farmacia_gen
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Certifique-se de configurar corretamente:

- conexão com banco de dados
- credenciais locais
- demais variáveis necessárias no arquivo `.env`

---

### 5. Execute o servidor

```bash
npm run start:dev
```

---

## 🌐 URL utilizada pelo frontend

O frontend está configurado para consumir a API em:

```bash
http://localhost:4000
```

Essa configuração pode ser encontrada em:

```bash
src/services/Service.ts
```

```ts
const api = axios.create({
  baseURL: "http://localhost:4000"
});
```

---

## 🛠️ Tecnologias esperadas no backend

- NestJS
- TypeScript
- TypeORM
- Banco de dados relacional
- API REST
- CORS habilitado para integração com Vite

---

## ⚠️ Importante

Se o backend não estiver rodando corretamente, o frontend poderá apresentar erros como:

- falha ao listar categorias
- erro ao cadastrar ou editar registros
- spinner de carregamento infinito
- erros de conexão (`Network Error`)

# 💻 Exemplos de Uso

## 📌 Buscar Categorias

```ts
await buscar('/categorias', setCategorias);
```

### Resultado esperado:

```bash
Categorias carregadas com sucesso.
```

---

## 📌 Cadastrar Categoria

```ts
await cadastrar('/categorias', categoria, setCategoria);
```

### Resultado esperado:

```bash
Categoria cadastrada com sucesso.
```

---

## 📌 Atualizar Categoria

```ts
await atualizar('/categorias', categoria, setCategoria);
```

### Resultado esperado:

```bash
Categoria atualizada com sucesso.
```

---

## 📌 Deletar Categoria

```ts
await deletar(`/categorias/${id}`);
```

### Resultado esperado:

```bash
Categoria removida com sucesso.
```

---

# 🛡️ Resiliência e Tratamento de Erros

O projeto implementa tratamento básico de erros utilizando blocos `try/catch`.

## Cenários tratados

### ❌ Falha ao buscar categorias

```ts
try {
  await buscar('/categorias', setCategorias);
} catch (error) {
  alert('Erro ao buscar categorias');
}
```

---

### ❌ Falha ao cadastrar categoria

```ts
try {
  await cadastrar('/categorias', categoria, setCategoria);
} catch (error) {
  alert('Erro ao cadastrar a Categoria');
}
```

---

### ❌ Falha ao atualizar categoria

```ts
try {
  await atualizar('/categorias', categoria, setCategoria);
} catch (error) {
  alert('Erro ao atualizar a Categoria');
}
```

---

## Estratégias Utilizadas

- Tratamento de exceções assíncronas
- Validação de campos obrigatórios com `required`
- Loading visual durante carregamento
- Navegação automática após sucesso
- Separação das responsabilidades da camada de serviço

---

# 🔄 Fluxo da Aplicação

```text
Usuário
   ↓
Interface React
   ↓
Service.ts (Axios)
   ↓
API NestJS
   ↓
Banco de Dados
```

---

# 🧪 Testes e Validação

Os testes realizados foram manuais durante o desenvolvimento da interface e integração com a API.

## Cenários validados

- ✅ Cadastro de categoria
- ✅ Atualização de categoria
- ✅ Exclusão de categoria
- ✅ Navegação entre rotas
- ✅ Consumo da API
- ✅ Renderização dinâmica dos cards
- ✅ Funcionamento do loading spinner
- ✅ Busca por ID
- ✅ Atualização automática da interface

## Casos de erro testados

- ❌ Backend offline
- ❌ Endpoint inválido
- ❌ Envio de formulário vazio
- ❌ ID inexistente
- ❌ Falha de comunicação com API

---

# 📚 Aprendizados

Durante o desenvolvimento deste projeto foram aprofundados conhecimentos em:

- React com TypeScript
- Estruturação de aplicações frontend
- Consumo de APIs REST
- CRUD completo
- Organização de componentes
- Hooks do React
- React Router DOM
- Tailwind CSS
- Integração Frontend + Backend
- Programação assíncrona
- Separação de responsabilidades
- Experiência do usuário com feedback visual

---

# 👩‍💻 Desenvolvido por

### Yasmin Guidella

Projeto desenvolvido com foco em aprendizado prático de desenvolvimento frontend moderno utilizando React, TypeScript e integração com APIs REST.

---

Projeto desenvolvido com foco em aprendizado prático de desenvolvimento frontend moderno utilizando React, TypeScript e integração com APIs REST.

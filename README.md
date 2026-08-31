# JS-BACKEND
2ºSemestre 1B




Arquivo 'server.cjs'
# 🚀 API - Lava-Rápido AutoBrilho

## 📌 Sobre o Projeto
O Lava-Rápido "AutoBrilho Car Wash" é um negócio focado em lavar os carros e realizar outros procedimentos estéticos para os carros dos clientes, o site foi criado para facilitar o acesso dos clientes a informações importantes.

## 🛠️ Tecnologias Utilizadas
- Node.js
- Express.js
- Thunder Client (para testes)

## 📡 Endpoints da API (Rotas)
| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/` | Página Inicial |
| `GET` | `/sobre` | Informações sobre o Lava-Rápido |
| `GET` | `/Servicos` | Lista dos serviços, tipos de carro e preços |
| `GET` | `/itens/:tipo` | Mostra os tipos de serviços que são realizados no Lava-Rápido |
| `GET` | `/itens/:categoriaCarro` | Mostra as categorias de carros aceitos no estabelecimento |
| `GET` | `/itens/:preco` | Apresenta os preços de cada serviço disponível |
| `POST`| `/Servicos` | Cadastra um novo serviço via JSON |

## 🧪 Como Rodar e Testar
1. Clone o repositório
2. Execute `npm install`
3. Inicie com `node server.js`
4. Teste as rotas no Thunder Client

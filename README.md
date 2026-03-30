# FastTix — Solução Enterprise para Ticketing e Alta Concorrência

O **FastTix** é uma plataforma de venda de ingressos de última geração, desenvolvida para atender às demandas de eventos de grande porte com tráfego intenso e alta concorrência de compra. O projeto foi concebido sob os pilares de **estabilidade**, **segurança transacional** e **experiência de usuário premium**.

---

## 💎 Proposta de Valor

Diferente de plataformas de e-commerce convencionais, o FastTix implementa mecanismos de controle de inventário em tempo real e uma interface imersiva voltada para a conversão.

* **Infraestrutura Anti-Gargalo:** Utilização de Next.js para renderização híbrida, garantindo tempos de resposta inferiores a 100ms.
* **Segurança de Inventário:** Implementação de *Cart Lock* (reserva temporária) para evitar o *overselling* (vender mais do que o estoque disponível).
* **Experiência Imersiva:** Design *Cyber-Vivid* com foco em usabilidade mobile-first e efeitos visuais de alta fidelidade.

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia | Justificativa Técnica |
| :--- | :--- | :--- |
| **Framework** | Next.js 15+ (App Router) | Otimização de SEO, SSR e roteamento dinâmico assíncrono. |
| **Linguagem** | TypeScript | Garantia de integridade de dados e redução de bugs em tempo de execução. |
| **Estilização** | Tailwind CSS | Design atômico, responsividade fluida e performance de CSS-in-JS nula. |
| **Estado** | Zustand | Gerenciamento de estado global leve e escalável sem a complexidade do Redux. |
| **Ícones** | Lucide React | Biblioteca de vetores leve e consistente com a identidade visual. |

---

## ⚙️ Arquitetura e Integrações

### Camada de API (BFF - Backend for Frontend)
A aplicação utiliza **Route Handlers** nativos para processar lógica sensível no servidor (Node.js), isolando as regras de negócio do cliente:
* **Endpoint de Reserva:** `/api/reservations` valida estoque, cupons e recalcula preços de forma autoritativa.
* **Tratamento de Erros:** Implementação de *Error Boundaries* e interceptores de API para gestão de falhas de rede.

### Lógica Financeira (Tabela Price)
Para o parcelamento no cartão de crédito, o sistema utiliza o sistema de amortização francês para cálculo de juros compostos:

$$PMT = PV \times \frac{i(1+i)^n}{(1+i)^n - 1}$$

> Onde **PMT** é o valor da parcela, **PV** o valor presente (total do pedido), **i** a taxa de juros mensal e **n** o número de períodos (parcelas).

---

## 🌟 Funcionalidades de Destaque

### 1. Vitrine Interativa
* **Hero Slider:** Carrossel dinâmico controlado por estado com auto-play e transições suaves de alta performance.
* **Spotlight Cards:** Efeito de iluminação interativa que reage à posição do cursor, elevando o valor percebido da marca.
* **Moving Background:** Fundo dinâmico com orbes de luz que proporcionam profundidade visual sem comprometer o CLS (Cumulative Layout Shift).

### 2. Fluxo de Checkout Inteligente
* **Sistema de Cupons:** Validação imediata de códigos promocionais com impacto direto no cálculo de subtotal e total.
* **Timer de Reserva:** Contador visual e lógico sincronizado com o estado global para expiração de itens e liberação de estoque.

### 3. Gateway de Pagamento Simulado
* **PIX Dinâmico:** Geração de QR Code e função "Copia e Cola" para pagamentos instantâneos.
* **Smart Credit Card:** Validação visual de dados do cartão e seleção de parcelamento com cálculo de juros em tempo real.

---

## 📂 Organização do Projeto

A estrutura de diretórios segue o padrão de **Clean Architecture** para facilitar a manutenção e escalabilidade:

* `/src/app`: Definição de rotas, layouts e API endpoints.
* `/src/components`: Componentes desacoplados (UI, Feature e Common).
* `/src/hooks`: Lógica de interface reutilizável (timers, queue, cart).
* `/src/services`: Camada de comunicação HTTP pura.
* `/src/store`: Fontes da verdade da aplicação (Zustand).

---

## 🚀 Instalação e Execução

### Pré-requisitos
* Node.js 18.x ou superior.
* NPM ou Yarn.

### Passos
1.  **Instalar dependências:**
    ```bash
    npm install
    ```
2.  **Rodar em modo de desenvolvimento:**
    ```bash
    npm run dev
    ```

---

**Entrega técnica realizada por Fernando Rodrigues** *Desenvolvedor Front-end*
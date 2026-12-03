# OPA CONNECT

Site premium para uma hamburgueria, com identidade editorial/cinematográfica e experiência de pedido.

## Experiência
- Abertura visual cinematográfica e narrativa de marca
- Direção de arte escura com acentos vermelho, dourado e verde
- Scroll suave com Lenis e cenas animadas com GSAP + ScrollTrigger
- Partículas ambientais WebGL com Three.js (com fallback se WebGL não estiver disponível)
- Cardápio filtrável por categorias e cards com microinterações
- Sacola com quantidades, subtotal e formulário de pedido
- Finalização pelo WhatsApp
- Layout responsivo para desktop e celular

## Rodar localmente
1. Instale Node.js 20 ou superior.
2. Clone o repositório e execute `npm install`.
3. Execute `npm run dev`.
4. Abra o endereço local mostrado no terminal.

## Configurações obrigatórias antes de publicar
- Em `src/App.tsx`, substitua o número de demonstração `5532999999999` pelo WhatsApp oficial (DDI + DDD + número).
- Atualize endereço, horário e Instagram na seção “Onde estamos”.
- Revise produtos, preços, descrições e disponibilidade.
- As fotografias atuais são referências externas do Unsplash e podem ser substituídas pelas fotos reais da marca.

## Stack
React, TypeScript, Vite, Framer Motion, GSAP, ScrollTrigger, Lenis, Three.js e Lucide.

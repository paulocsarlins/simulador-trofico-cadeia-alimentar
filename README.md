# 🌿 Simulador Trófico de Cadeia Alimentar

Um simulador interativo e educacional que demonstra a dinâmica de ecossistemas e as relações tróficas entre diferentes organismos em uma cadeia alimentar.

![Simulador em ação](https://img.shields.io/badge/Status-Ativo-success)
![Versão](https://img.shields.io/badge/Versão-1.0.0-blue)
![Licença](https://img.shields.io/badge/Licença-MIT-green)

---

## 📋 Índice

- [Visão Geral](#-visão-geral)
- [Características](#-características)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Instalação e Uso](#-instalação-e-uso)
- [Como Funciona](#-como-funciona)
- [Dinâmica Ecológica](#-dinâmica-ecológica)
- [Interface do Usuário](#-interface-do-usuário)
- [Parâmetros de Simulação](#-parâmetros-de-simulação)
- [Desenvolvimento](#-desenvolvimento)
- [Contribuindo](#-contribuindo)
- [Licença](#-licença)

---

## 🎯 Visão Geral

O **Simulador Trófico de Cadeia Alimentar** é uma aplicação web educacional que permite aos usuários:

- Adicionar diferentes organismos a um ecossistema virtual
- Observar interações predador-presa em tempo real
- Compreender o impacto da falta de recursos na cadeia alimentar
- Visualizar a dinâmica populacional através de animações

### Objetivos Educacionais

- **Ensinar conceitos ecológicos**: Cadeia alimentar, níveis tróficos, dependência alimentar
- **Demonstrar equilíbrio ecológico**: Como populações se regulam naturalmente
- **Ilustrar consequências**: Efeitos da extinção de espécies na cadeia
- **Promover pensamento sistêmico**: Compreensão de sistemas complexos

---

## ✨ Características

### Funcionalidades Principais

- ✅ **Adição Controlada de Organismos**: Limite de 5 organismos por vez
- ✅ **Visualização 1:1**: Cada organismo adicionado é representado por um ícone
- ✅ **Simulação em Tempo Real**: Velocidade lenta (1 segundo por ciclo) para melhor observação
- ✅ **Dinâmica de Fome Progressiva**: Organismos morrem gradualmente sem alimento
- ✅ **Interface Responsiva**: Design moderno com glassmorphism
- ✅ **Ambiente Animado**: Floresta virtual com elementos decorativos
- ✅ **Controles Intuitivos**: Botões compactos para iniciar, pausar e reiniciar
- ✅ **Feedback Visual**: Tooltips com informações ao passar o mouse

### Organismos Disponíveis

| Organismo | Ícone | Nível Trófico | Alimento |
|-----------|-------|---------------|----------|
| **Plantas** | 🌱 | Produtor | Fotossíntese |
| **Coelhos** | 🐰 | Consumidor Primário | Plantas |
| **Cobras** | 🐍 | Consumidor Secundário | Coelhos |
| **Javalis** | 🐗 | Consumidor Terciário | Cobras |

---

## 🛠️ Tecnologias Utilizadas

### Frontend

- **HTML5**: Estrutura semântica da aplicação
- **CSS3**: Estilização avançada com variáveis CSS e animações
- **JavaScript (ES6+)**: Lógica de simulação e interatividade

### Bibliotecas

- **Chart.js 4.4.0**: Biblioteca de gráficos (preparada para uso futuro)
- **Google Fonts (Inter)**: Tipografia moderna e legível

### Técnicas e Padrões

- **Glassmorphism**: Efeito de vidro fosco nos cards
- **CSS Grid & Flexbox**: Layout responsivo
- **Event-Driven Architecture**: Sistema de eventos para interações
- **State Management**: Objeto centralizado para gerenciar estado da simulação

---

## 📁 Estrutura do Projeto

```
simulador-trofico-cadeia-alimentar/
│
├── index.html          # Estrutura HTML principal
├── style.css           # Estilos e animações
├── app.js              # Lógica de simulação
└── README.md           # Documentação (este arquivo)
```

### Descrição dos Arquivos

#### `index.html`
- Estrutura da página
- Painel de controle lateral com cards de organismos
- Área de visualização do ambiente
- Controles de simulação compactos

#### `style.css`
- Variáveis CSS para cores e espaçamentos
- Estilos para glassmorphism
- Animações de nuvens e elementos decorativos
- Layout responsivo com Grid e Flexbox
- Estilos para tooltips e feedback visual

#### `app.js`
- Estado global da simulação
- Configuração de parâmetros ecológicos
- Funções de gerenciamento de organismos
- Lógica de simulação (nascimentos, mortes, predação, fome)
- Atualização de displays e interface
- Sistema de tooltips

---

## 🚀 Instalação e Uso

### Requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Nenhuma instalação adicional necessária

### Passos para Usar

1. **Clone ou baixe o projeto**:
   ```bash
   git clone https://github.com/seu-usuario/simulador-trofico-cadeia-alimentar.git
   ```

2. **Abra o arquivo HTML**:
   - Navegue até a pasta do projeto
   - Abra `index.html` em seu navegador

3. **Comece a simular**:
   - Adicione organismos usando os controles laterais
   - Clique em "▶️ Iniciar" para começar a simulação
   - Observe as interações em tempo real

### Uso Básico

1. **Adicionar Organismos**:
   - Selecione a quantidade (1-5) no campo de entrada
   - Clique no botão "Adicionar" do organismo desejado
   - Os ícones aparecerão no ambiente virtual

2. **Controlar Simulação**:
   - **Iniciar**: Começa a simulação em velocidade lenta
   - **Pausar**: Para a simulação temporariamente
   - **Reiniciar**: Reseta todas as populações e o tempo

3. **Observar Dinâmica**:
   - Veja os números de população atualizarem em tempo real
   - Observe organismos aparecerem e desaparecerem
   - Passe o mouse sobre os organismos para ver informações

---

## 🔬 Como Funciona

### Ciclo de Simulação

A simulação opera em ciclos de 1 segundo (velocidade lenta). A cada ciclo:

1. **Incremento de Tempo**: O contador de ciclos aumenta
2. **Cálculo de Dinâmicas**: Para cada nível trófico:
   - Crescimento/Reprodução
   - Morte natural
   - Predação
   - Fome (se aplicável)
3. **Atualização de Populações**: Valores são arredondados e limitados
4. **Atualização Visual**: Interface reflete as mudanças
5. **Verificação de Colapso**: Se população total = 0, simulação para

### Fluxo de Dados

```
Usuário Adiciona Organismos
         ↓
Estado da Simulação Atualizado
         ↓
Usuário Inicia Simulação
         ↓
Loop de Simulação (1s/ciclo)
         ↓
Cálculos Ecológicos
         ↓
Atualização de Populações
         ↓
Renderização Visual
         ↓
Verificação de Condições de Parada
```

---

## 🌱 Dinâmica Ecológica

### Plantas (Produtores)

**Parâmetros**:
- Taxa de crescimento: 5% por ciclo
- População máxima: 1000
- Consumo: 2 plantas por coelho por ciclo

**Comportamento**:
- Crescem naturalmente a cada ciclo
- São consumidas por coelhos
- Não morrem naturalmente (apenas por consumo)

### Coelhos (Consumidores Primários)

**Parâmetros**:
- Taxa de natalidade: 3% (quando há plantas)
- Taxa de mortalidade: 2% por ciclo
- Alimento necessário: 2 plantas por ciclo
- População máxima: 500

**Comportamento**:
- Reproduzem se houver plantas disponíveis
- Morrem naturalmente a 2% por ciclo
- São predados por cobras (1.5 coelhos por cobra)
- **Fome**: Morrem 1 por ciclo quando não há plantas

### Cobras (Consumidores Secundários)

**Parâmetros**:
- Taxa de natalidade: 2.5% (quando há coelhos)
- Taxa de mortalidade: 1.5% por ciclo
- Alimento necessário: 1.5 coelhos por ciclo
- População máxima: 300

**Comportamento**:
- Reproduzem se houver coelhos disponíveis
- Morrem naturalmente a 1.5% por ciclo
- São predadas por javalis (1 cobra por javali)
- **Fome**: Morrem 1 por ciclo quando não há coelhos

### Javalis (Consumidores Terciários)

**Parâmetros**:
- Taxa de natalidade: 2% (quando há cobras)
- Taxa de mortalidade: 1% por ciclo
- Alimento necessário: 1 cobra por ciclo
- População máxima: 200

**Comportamento**:
- Reproduzem se houver cobras disponíveis
- Morrem naturalmente a 1% por ciclo
- Não têm predadores
- **Fome**: Morrem 1 por ciclo quando não há cobras

### Dinâmica de Fome (Starvation)

A dinâmica de fome é um recurso educacional importante:

- **Morte Gradual**: Organismos morrem um por vez (não instantaneamente)
- **Efeito Cascata**: A extinção de um nível afeta todos os níveis superiores
- **Tempo Observável**: Permite aos usuários ver o processo de colapso
- **Realismo**: Simula a dependência real entre níveis tróficos

**Exemplo de Cascata**:
```
Plantas acabam → Coelhos morrem 1/ciclo
                      ↓
              Coelhos acabam → Cobras morrem 1/ciclo
                                    ↓
                            Cobras acabam → Javalis morrem 1/ciclo
```

---

## 🎨 Interface do Usuário

### Layout Principal

A interface é dividida em duas áreas principais:

#### 1. Painel de Controle (Esquerda)

**Cards de Organismos** (Compactos):
- Ícone do organismo (1.5rem)
- Nome do organismo (1rem)
- Campo de entrada numérica (1-5)
- Botão "Adicionar"
- Display de população atual

**Características**:
- Padding reduzido para compactação
- Efeito hover com deslocamento
- Bordas com glassmorphism
- Todos os 4 cards visíveis sem scroll

#### 2. Área de Visualização (Direita)

**Ambiente Virtual**:
- Fundo gradiente (céu para grama)
- Sol animado no canto superior direito
- Camada de grama decorativa
- Árvores e arbustos
- Organismos posicionados aleatoriamente

**Controles de Simulação** (Abaixo do ambiente):
- Botão Iniciar (verde)
- Botão Pausar (cinza)
- Botão Reiniciar (vermelho)
- Display de tempo decorrido

### Elementos Visuais

#### Cores e Temas

```css
--primary-color: #10b981 (Verde)
--secondary-color: #3b82f6 (Azul)
--accent-color: #8b5cf6 (Roxo)
--bg-primary: #0f172a (Azul escuro)
--bg-card: rgba(255, 255, 255, 0.05) (Glassmorphism)
```

#### Animações

- **Nuvens**: Movimento horizontal contínuo
- **Hover Effects**: Transformações suaves nos cards
- **Fade In**: Aparecimento gradual de elementos
- **Tooltips**: Aparecem ao passar o mouse sobre organismos

### Responsividade

- **Desktop**: Layout em grid (painel lateral + visualização)
- **Tablet/Mobile**: Layout em coluna única
- **Breakpoint**: 1024px

---

## ⚙️ Parâmetros de Simulação

### Configuração Global

```javascript
const simulation = {
    speed: 1,              // Velocidade (1 = lenta, 1000ms/ciclo)
    timeElapsed: 0,        // Tempo decorrido em ciclos
    populations: {...},    // Populações atuais
    history: {...}         // Histórico para gráficos futuros
};
```

### Configuração de Organismos

Cada organismo tem os seguintes parâmetros configuráveis:

```javascript
{
    icon: '🌱',           // Ícone emoji
    name: 'Plantas',      // Nome exibido
    color: '#10b981',     // Cor para gráficos
    growthRate: 0.05,     // Taxa de crescimento
    birthRate: 0.03,      // Taxa de natalidade
    deathRate: 0.02,      // Taxa de mortalidade
    foodRequired: 2,      // Alimento necessário
    maxPopulation: 1000   // População máxima
}
```

### Ajustando Parâmetros

Para modificar o comportamento da simulação, edite o objeto `organismConfig` em `app.js`:

**Exemplo**: Tornar coelhos mais prolíficos
```javascript
rabbit: {
    // ...
    birthRate: 0.05,  // Aumentado de 0.03 para 0.05
    // ...
}
```

---

## 💻 Desenvolvimento

### Estrutura do Código JavaScript

#### 1. Estado Global
```javascript
const simulation = { ... };
const organismConfig = { ... };
```

#### 2. Inicialização
```javascript
document.addEventListener('DOMContentLoaded', () => {
    initializeChart();
    attachEventListeners();
    updateAllDisplays();
});
```

#### 3. Gerenciamento de Eventos
```javascript
function attachEventListeners() {
    // Botões de adicionar organismos
    // Controles de simulação
    // Tooltips
}
```

#### 4. Lógica de Simulação
```javascript
function simulationStep() {
    // Dinâmica de plantas
    // Dinâmica de coelhos
    // Dinâmica de cobras
    // Dinâmica de javalis
    // Verificação de colapso
}
```

#### 5. Atualização de Interface
```javascript
function updateAllDisplays() {
    updatePopulationDisplay();
    updateEnvironmentDisplay();
    updateTimeDisplay();
}
```

### Adicionando Novos Organismos

Para adicionar um novo organismo à simulação:

1. **Adicione ao HTML** (`index.html`):
```html
<div class="organism-control" data-organism="novo">
    <div class="organism-header">
        <span class="organism-icon">🦊</span>
        <span class="organism-name">Raposas</span>
    </div>
    <!-- ... resto do card -->
</div>
```

2. **Configure no JavaScript** (`app.js`):
```javascript
const simulation = {
    populations: {
        // ...
        novo: 0
    }
};

const organismConfig = {
    // ...
    novo: {
        icon: '🦊',
        name: 'Raposas',
        color: '#ff6b6b',
        birthRate: 0.025,
        deathRate: 0.015,
        foodRequired: 1,
        maxPopulation: 250
    }
};
```

3. **Adicione lógica na função** `simulationStep()`:
```javascript
// NOVO DYNAMICS
let novoBirths = 0;
if (currentPop.prey > preyConsumption) {
    novoBirths = currentPop.novo * organismConfig.novo.birthRate;
}
// ... resto da lógica
```

### Melhorias Futuras

#### Funcionalidades Planejadas

- [ ] Gráfico de dinâmica populacional em tempo real
- [ ] Diferentes biomas (floresta, deserto, oceano)
- [ ] Eventos aleatórios (secas, doenças, migrações)
- [ ] Animações mais elaboradas

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Siga estes passos:

1. **Fork o projeto**
2. **Crie uma branch** para sua feature:
   ```bash
   git checkout -b feature/nova-funcionalidade
   ```
3. **Commit suas mudanças**:
   ```bash
   git commit -m 'Adiciona nova funcionalidade'
   ```
4. **Push para a branch**:
   ```bash
   git push origin feature/nova-funcionalidade
   ```
5. **Abra um Pull Request**

### Diretrizes de Contribuição

- Mantenha o código limpo e bem documentado
- Siga os padrões de código existentes
- Teste suas alterações antes de submeter
- Atualize a documentação quando necessário
- Seja respeitoso e construtivo nos comentários

---

## 📝 Licença

Este projeto está licenciado sob a **MIT License**.

```
MIT License

Copyright (c) 2025 Simulador Trófico de Cadeia Alimentar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 Agradecimentos

- **Chart.js**: Pela excelente biblioteca de gráficos
- **Google Fonts**: Pela tipografia Inter
- **Comunidade Open Source**: Por inspiração e recursos

---

## 📚 Recursos Educacionais

### Conceitos Ecológicos Abordados

1. **Cadeia Alimentar**: Sequência linear de organismos
2. **Níveis Tróficos**: Posição na cadeia (produtor, consumidor)
3. **Predação**: Relação predador-presa
4. **Competição**: Disputa por recursos limitados
5. **Equilíbrio Ecológico**: Estabilidade populacional
6. **Colapso de Ecossistema**: Extinção em cascata

### Material Complementar

- [Ecologia Básica - Khan Academy](https://www.khanacademy.org/science/biology/ecology)
- [Cadeias Alimentares - National Geographic](https://www.nationalgeographic.org/encyclopedia/food-chain/)
- [Dinâmica Populacional - Britannica](https://www.britannica.com/science/population-ecology)

---

## 🎓 Uso Educacional

### Para Professores

Este simulador pode ser usado em aulas de:
- **Biologia**: Ecologia, cadeias alimentares
- **Ciências**: Meio ambiente, sustentabilidade
- **Matemática**: Modelagem, taxas de crescimento
- **Computação**: Simulações, programação

### Atividades Sugeridas

1. **Experimento Básico**: Adicione todos os organismos e observe
2. **Teste de Fome**: Adicione apenas consumidores (sem plantas)
3. **Equilíbrio**: Encontre proporções que mantêm populações estáveis
4. **Predição**: Preveja o que acontecerá antes de iniciar
5. **Análise**: Discuta por que certas populações crescem ou diminuem

---

## 📊 Estatísticas do Projeto

- **Linhas de Código**: ~450 (JavaScript) + ~700 (CSS) + ~160 (HTML)
- **Tamanho Total**: ~50KB (sem dependências)
- **Navegadores Suportados**: Chrome, Firefox, Safari, Edge (últimas versões)
- **Performance**: 60 FPS em dispositivos modernos

---

**Desenvolvido com 💚 para educação e aprendizado sobre ecologia**

*Versão 1.0.0 - Novembro 2025*

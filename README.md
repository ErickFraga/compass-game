# Compass Game

Um jogo multiplayer baseado em Socket.IO onde jogadores tentam adivinhar valores em uma escala usando dicas.

## Funcionalidades

### ✅ Implementado

- **Sistema de Salas**: Criação e entrada em salas com código
- **Lobby**: Lista de jogadores, renomeação, compartilhamento de sala
- **Jogo Completo**: Turnos com fases bem definidas
- **Interface Responsiva**: Design moderno com Tailwind CSS

### 🎮 Fluxo do Jogo

1. **Lobby**: Host inicia o jogo quando há pelo menos 2 jogadores
2. **Mesa**: Jogadores são redirecionados para `/table`
3. **Fases do Turno**:
   - **WAITING_HINT**: Doador vê o segredo e envia dica
   - **COLLECTING_GUESSES**: Demais jogadores ajustam dial e confirmam
   - **REVEALING**: Revelação do alvo e pontuação
   - **SCORING**: Próximo turno

### 🎯 Componentes Principais

- **Dial**: Controle circular para palpites (modo interativo/readonly)
- **TurnHeader**: Tema atual e doador destacado
- **HintPanel**: Interface para doador enviar dicas
- **ProgressBar**: Progresso dos palpites em tempo real
- **PlayersList**: Lista de jogadores com status

### 🔧 Tecnologias

- **Frontend**: React 19 + TypeScript + Vite
- **Estado**: Zustand para gerenciamento global
- **Estilização**: Tailwind CSS
- **Comunicação**: Socket.IO Client
- **Roteamento**: React Router DOM

## Como Jogar

1. **Entrar na Sala**:
   - Acesse `/join/CODIGO` ou crie uma nova sala
   - Digite seu nome e entre

2. **No Lobby**:
   - Aguarde outros jogadores
   - Host clica "Começar Jogo" quando há 2+ jogadores

3. **Na Mesa**:
   - **Se você é o doador**: Clique "Ver Segredo" → digite dica → envie
   - **Se você não é o doador**: Ajuste o dial → confirme palpite
   - **Host**: Pode forçar revelação ou avançar turno

4. **Pontuação**:
   - Quanto mais próximo do alvo, mais pontos
   - Bandas de pontuação: Verde (5pts), Amarelo (3pts), Azul (1pt)

## Desenvolvimento

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

## Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Dial.tsx        # Controle circular principal
│   ├── TurnHeader.tsx  # Header do turno
│   ├── HintPanel.tsx   # Painel de dicas
│   └── ProgressBar.tsx # Barra de progresso
├── pages/              # Páginas da aplicação
│   ├── Home.tsx        # Página inicial
│   ├── Join.tsx        # Entrar em sala
│   ├── Lobby.tsx       # Lobby da sala
│   └── Table.tsx       # Mesa de jogo
├── store/              # Gerenciamento de estado
│   └── useGameStore.ts # Store principal com Zustand
├── sockets/            # Configuração de sockets
│   └── socket.ts       # Cliente Socket.IO
└── types.ts            # Tipos TypeScript
```

## Estado Global

O store (`useGameStore`) gerencia:

- **Conexão**: Socket, status de conexão
- **Sala**: Código, snapshot, jogadores
- **Jogo**: Fase, tema, doador, segredo, dica
- **Cliente**: Meu palpite, status de envio, progresso

## Eventos Socket.IO

### Cliente → Servidor
- `game:start` - Iniciar jogo (host)
- `turn:requestSecret` - Solicitar segredo (doador)
- `turn:submitHint` - Enviar dica (doador)
- `turn:submitGuess` - Enviar palpite
- `turn:reveal` - Forçar revelação (host)
- `turn:next` - Próximo turno (host)

### Servidor → Cliente
- `turn:started` - Novo turno iniciado
- `turn:secret` - Segredo enviado (privado)
- `hint:posted` - Dica publicada
- `turn:phase` - Mudança de fase
- `guess:progress` - Progresso dos palpites
- `turn:revealed` - Alvo revelado
- `score:update` - Atualização de pontuação

## Próximos Passos

- [ ] Notificações toast
- [ ] Sons e efeitos visuais
- [ ] Histórico de turnos
- [ ] Estatísticas de jogo
- [ ] Temas personalizáveis
- [ ] Modo offline/desconexão

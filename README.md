# Compass Game

Um jogo multiplayer de palpite baseado em compasso, onde jogadores tentam adivinhar valores entre "Doce" e "Salgado".

## Funcionalidades

### MVP Offline (Original)
- Jogo single-player com dial interativo
- Sistema de pontuação baseado em distância
- Interface responsiva com Tailwind CSS

### Lobby + Salas (Nova Implementação)
- Sistema de salas multiplayer via Socket.IO
- Lobby com lista de jogadores em tempo real
- Persistência de sessão com localStorage
- Renomeação de jogadores em tempo real
- Status de conexão dos jogadores

## Tecnologias

- **Frontend**: React 19 + TypeScript + Vite
- **Estilização**: Tailwind CSS
- **Estado**: Zustand
- **Roteamento**: React Router DOM
- **WebSocket**: Socket.IO Client
- **Validação**: Zod

## Estrutura do Projeto

```
src/
├── components/
│   ├── Dial.tsx              # Componente do compasso (MVP)
│   ├── Panel.tsx             # Painel de resultados (MVP)
│   ├── Game.tsx              # Jogo single-player (MVP)
│   ├── RoomHeader.tsx        # Header da sala com código
│   └── PlayersList.tsx       # Lista de jogadores
├── pages/
│   ├── Home.tsx              # Página inicial (criar/entrar sala)
│   └── Lobby.tsx             # Lobby da sala
├── store/
│   └── useGameStore.ts       # Estado global com Zustand
├── sockets/
│   └── socket.ts             # Configuração do Socket.IO
├── types.ts                  # Tipos TypeScript
└── lib/
    ├── angles.ts             # Utilitários de ângulos
    └── scoring.ts            # Sistema de pontuação
```

## Configuração

1. **Instalar dependências**:
   ```bash
   yarn install
   ```

2. **Configurar variáveis de ambiente**:
   ```bash
   # .env
   VITE_SOCKET_URL=http://localhost:3333
   ```

3. **Executar em desenvolvimento**:
   ```bash
   yarn dev
   ```

## Rotas

- `/` - Página inicial (criar/entrar sala)
- `/lobby` - Lobby da sala
- `/game` - Jogo single-player (MVP original)

## Funcionalidades do Lobby

### Criação de Sala
- Jogador insere nome e clica em "Criar Sala"
- Sistema gera código único da sala
- Jogador é definido como host

### Entrada em Sala
- Jogador insere nome e código da sala
- Sistema valida código e adiciona jogador
- Todos os jogadores veem atualização em tempo real

### Persistência
- `playerName` - Nome do jogador
- `resumeToken` - Token para reconexão
- `roomCode` - Código da sala atual

### Funcionalidades em Tempo Real
- Lista de jogadores atualizada automaticamente
- Status de conexão (online/offline)
- Renomeação de jogadores
- Identificação do host

## Aceitação

✅ **Criar sala**: Abrir web, inserir nome, clicar "Criar sala" → ver código e usuário na lista

✅ **Entrar sala**: Em outro navegador/aba, inserir nome, digitar código e clicar "Entrar" → ambos veem lista atualizada

✅ **Renomeação**: Se renomear, todos veem em tempo real

✅ **Desconexão**: Se um fechar aba, outro vê jogador como desconectado

✅ **Reconexão**: Se reabrir, app chama `room:resume` e volta automaticamente

## Próximos Passos

- [ ] Integração com backend Socket.IO
- [ ] Implementação do jogo multiplayer
- [ ] Sistema de pontuação em tempo real
- [ ] Histórico de partidas

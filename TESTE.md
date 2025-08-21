# Guia de Teste - Compass Game

## Pré-requisitos

1. **Backend Socket.IO**: Certifique-se de que o servidor backend está rodando em `http://localhost:3333`
2. **Frontend**: O projeto deve estar rodando em `http://localhost:5173`

## Cenários de Teste

### 1. Criar Sala

**Passos:**
1. Abrir `http://localhost:5173` no navegador
2. Inserir um nome (ex: "João")
3. Clicar em "Criar Sala"

**Resultado Esperado:**
- Redirecionamento para `/lobby`
- Código da sala exibido no header
- Lista de jogadores mostrando "João" como host
- Status "Conectado" no header

### 2. Entrar em Sala Existente

**Passos:**
1. Abrir nova aba/incógnito em `http://localhost:5173`
2. Inserir outro nome (ex: "Maria")
3. Inserir o código da sala criada anteriormente
4. Clicar em "Entrar na Sala"

**Resultado Esperado:**
- Redirecionamento para `/lobby`
- Lista de jogadores atualizada com "João" e "Maria"
- "João" marcado como host
- "Maria" marcada como "Você"

### 3. Renomeação em Tempo Real

**Passos:**
1. Na aba de "Maria", alterar o nome para "Maria Silva"
2. Clicar em "Renomear"

**Resultado Esperado:**
- Nome atualizado em ambas as abas
- Mudança refletida instantaneamente

### 4. Teste de Desconexão

**Passos:**
1. Fechar a aba de "Maria"
2. Observar a aba de "João"

**Resultado Esperado:**
- "Maria Silva" aparece como "Offline" na lista
- Status de conexão permanece "Conectado" para "João"

### 5. Teste de Reconexão

**Passos:**
1. Reabrir `http://localhost:5173` na aba fechada
2. Aguardar o carregamento

**Resultado Esperado:**
- Redirecionamento automático para `/lobby`
- "Maria Silva" volta a aparecer como "Online"
- Dados da sala restaurados automaticamente

### 6. Teste de Validações

**Passos:**
1. Tentar criar sala sem nome
2. Tentar entrar em sala sem código
3. Tentar entrar em sala com código inválido

**Resultado Esperado:**
- Mensagens de erro apropriadas
- Botões desabilitados quando necessário

## Funcionalidades do Host

### Botão "Começar Jogo"

**Teste:**
1. Como host, verificar se o botão "Começar Jogo" aparece
2. Verificar se está desabilitado com menos de 2 jogadores
3. Verificar se fica habilitado com 2+ jogadores

**Resultado Esperado:**
- Botão só aparece para o host
- Desabilitado com 1 jogador
- Habilitado com 2+ jogadores
- Placeholder alert ao clicar

## Teste de Persistência

### localStorage

**Verificar se os dados são salvos:**
1. Abrir DevTools → Application → Local Storage
2. Verificar se existem as chaves:
   - `playerName`
   - `resumeToken`
   - `roomCode`

### Reconexão Automática

**Teste:**
1. Recarregar a página no lobby
2. Verificar se volta automaticamente para a sala

## Observações

- **Socket.IO**: O projeto está configurado para conectar em `http://localhost:3333`
- **MVP Original**: Ainda acessível em `/game`
- **Responsividade**: Testar em diferentes tamanhos de tela
- **Performance**: Verificar se não há vazamentos de memória nos listeners do socket

## Problemas Comuns

1. **Erro de conexão**: Verificar se o backend está rodando
2. **Não reconecta**: Verificar localStorage e resumeToken
3. **Interface travada**: Verificar se o socket está conectado
4. **Erros de TypeScript**: Executar `yarn build` para verificar

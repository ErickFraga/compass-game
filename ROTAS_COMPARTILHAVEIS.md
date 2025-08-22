# Rotas Compartilháveis - Compass Game

## Implementação de URLs Compartilháveis para Salas

### Mudanças Implementadas

#### 1. Estrutura de Rotas Atualizada
- **Antes**: `/lobby` (rota fixa)
- **Depois**: 
  - `/join/:roomCode` (página para entrar em sala via link)
  - `/lobby/:roomCode` (lobby da sala)

#### 2. Funcionalidades Adicionadas

##### Nova Página de Entrada (`/join/:roomCode`)
- Página específica para usuários que acessam um link compartilhado
- Campo para inserir o nome antes de entrar na sala
- Validação do código da sala
- Botão para voltar à página inicial

##### Compartilhamento de Links Melhorado
- Links agora apontam para `/join/CODIGO` em vez de `/lobby/CODIGO`
- Nova seção no lobby para compartilhar o link da sala
- Botão "Compartilhar" que:
  - Usa a API `navigator.share()` em dispositivos móveis
  - Copia o link para a área de transferência em desktop
  - Exibe o link completo para cópia manual

##### URL Dinâmica
- O link da sala é exibido em um campo de texto somente leitura
- Formato: `https://seudominio.com/join/CODIGO-DA-SALA`

#### 3. Componentes Modificados

##### `src/App.tsx`
```typescript
// Novas rotas
<Route path="/join/:roomCode" element={<Join />} />
<Route path="/lobby/:roomCode" element={<Lobby />} />
```

##### `src/pages/Join.tsx` (NOVO)
- Página específica para entrada em sala via link compartilhado
- Campo para inserir nome do jogador
- Validação e tratamento de erros
- Navegação para o lobby após entrada bem-sucedida

##### `src/pages/Lobby.tsx`
- Removida lógica de entrada automática
- Adicionada verificação se usuário está na sala correta
- Links de compartilhamento agora apontam para `/join/CODIGO`
- Redirecionamento para página Join se código da URL não corresponder

##### `src/pages/Home.tsx`
- Atualizada navegação para incluir o código da sala na URL
- `createRoom()` agora navega para `/lobby/CODIGO`
- `joinRoom()` agora navega para `/lobby/CODIGO`

##### `src/store/useGameStore.ts`
- Corrigido o armazenamento do `roomCode` para usar `resp.snapshot.code`
- Garantido que o código da sala seja salvo corretamente no localStorage

#### 4. Fluxo de Uso Melhorado

1. **Criar Sala**:
   - Usuário cria uma sala na página inicial
   - Sistema gera um código único (ex: ABC123)
   - Usuário é redirecionado para `/lobby/ABC123`

2. **Compartilhar Sala**:
   - No lobby, o usuário vê o link completo da sala: `/join/ABC123`
   - Clica em "Compartilhar" para copiar ou compartilhar o link
   - Link pode ser enviado por WhatsApp, email, etc.

3. **Entrar via Link**:
   - Outro usuário recebe o link `/join/ABC123`
   - Acessa o link e vê a página de entrada
   - Insere seu nome no campo
   - Clica em "Entrar na Sala"
   - É redirecionado para `/lobby/ABC123`

#### 5. Benefícios

- **Experiência Melhorada**: Usuários informam o nome antes de entrar na sala
- **Validação Adequada**: Verificação do código da sala antes da entrada
- **Fluxo Claro**: Separação entre entrada e lobby
- **Facilidade de Compartilhamento**: Links diretos para entrada em salas
- **Compatibilidade**: Funciona em desktop e mobile
- **Fallback**: Sistema de cópia manual quando `navigator.share()` não está disponível

#### 6. Considerações Técnicas

- URLs são case-sensitive, mas o sistema normaliza para maiúsculas
- Validação de códigos de sala é feita no servidor
- Verificação de correspondência entre URL e sala atual
- Tratamento de erros com redirecionamento apropriado
- Separação clara entre entrada e lobby

#### 7. Estrutura de URLs

- `/` - Página inicial
- `/join/ABC123` - Página para entrar na sala ABC123
- `/lobby/ABC123` - Lobby da sala ABC123
- `/game` - Página do jogo (futuro)

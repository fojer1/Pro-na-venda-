# Especificação de Segurança Firestore — PRO NA VENDA

## 1. Invariantes de Dados
1. Todo o acesso a dados pessoais (`/users/{userId}/private/info`) e progresso da academia (`/academyProgress/{userId}`) exige autenticação válida com e-mail verificado (`request.auth != null && request.auth.token.email_verified == true`).
2. Um aluno só pode ler (`get`) ou escrever (`create`, `update`) os documentos cujo `{userId}` e campo `uid` correspondam exatamente a `request.auth.uid`.
3. Todas as consultas de listagem em coleção (`allow list`) são bloqueadas por defeito para impedir enumeração de utilizadores ou dados pessoais.
4. Campos imutáveis (`uid`, `createdAt`, `email`) não podem ser alterados após criação; `createdAt` e `updatedAt` têm de coincidir exatamente com `request.time`.
5. Todos os campos de texto e listas possuem limites de tamanho explícitos e validação de chaves estrita (`hasAll` + `hasOnly` na criação; `affectedKeys().hasOnly(...)` na atualização).

## 2. Os 12 Payloads Maliciosos ("Dirty Dozen")
1. **Acesso não autenticado** a `/users/uid1/private/info` -> `PERMISSION_DENIED`.
2. **Utilizador com e-mail não verificado** (`email_verified: false`) a criar progresso -> `PERMISSION_DENIED`.
3. **Spoofing de identidade na criação**: `uid` do payload diferente de `request.auth.uid` -> `PERMISSION_DENIED`.
4. **Leitura cruzada de PII**: utilizador `uid2` tenta `get` em `/users/uid1/private/info` -> `PERMISSION_DENIED`.
5. **Listagem de coleção**: qualquer tentativa de `list` em `/academyProgress` ou `/users/uid1/private` -> `PERMISSION_DENIED`.
6. **Shadow Update / Ghost Field**: envio de campo não autorizado (ex.: `isAdmin: true`) na criação ou atualização -> `PERMISSION_DENIED`.
7. **Mutação de campo imutável**: tentativa de alterar `uid`, `email` ou `createdAt` numa atualização -> `PERMISSION_DENIED`.
8. **Timestamp forjado pelo cliente**: envio de data manual em vez de `request.time` -> `PERMISSION_DENIED`.
9. **Resource Poisoning em ID**: `userId` com mais de 128 caracteres ou caracteres inválidos (`../`) -> `PERMISSION_DENIED`.
10. **Payload de lista sem limites**: `completedLessonIds` com mais de 40 elementos ou `history` com mais de 50 elementos -> `PERMISSION_DENIED`.
11. **Value Poisoning de tipo**: `totalScore` enviado como string, negativo ou acima de `2000` -> `PERMISSION_DENIED`.
12. **Eliminação direta**: tentativa de `delete` em `/users/{userId}/private/info` ou `/academyProgress/{userId}` -> `PERMISSION_DENIED`.

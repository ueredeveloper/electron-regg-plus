# REGG+

Aplicativo desktop (Electron, para Windows) de registro e outorga de recursos hídricos.
Os requisitos das telas estão em [REQUIREMENTS.md](REQUIREMENTS.md).

## Rodar o programa

É preciso ter [Node.js](https://nodejs.org) (testado com a versão 22) e [Git](https://git-scm.com).

Na primeira vez:

```powershell
git clone https://github.com/ueredeveloper/electron-regg-plus.git
cd electron-regg-plus
npm install
```

Nas demais:

```powershell
npm start
```

> **Cuidado:** não há ambiente de testes. Mesmo em desenvolvimento, o programa usa o backend no Azure: o que for salvo ou excluído vai para lá.

Alterações em `renderer/` recarregam a janela automaticamente. Depois de alterar `services/` ou `utils/`, feche o programa e rode `npm start` de novo.

## Enviar alterações para o GitHub

```powershell
git pull                              # traz o que há de novo no GitHub
git status                            # mostra os arquivos alterados
git add .                             # seleciona todas as alterações
git restore --staged services/json    # retira os logs da seleção
git status                            # confira o que vai ser enviado
git commit -m "fix: descreva a alteração"
git push
```

Comece a mensagem com `feat:` (novidade), `fix:` (correção), `refactor:` (reorganização) ou `chore:` (manutenção).

> **Nunca envie:**
> - `services/json/`: respostas do backend gravadas durante o desenvolvimento, que podem conter dados pessoais. Parte desses arquivos ainda é versionada, por isso o `git restore` acima os retira.
> - `.env`: contém o token do GitHub.

O `git push` envia só o código. Para entregar o programa aos usuários, publique uma versão.

## Publicar uma nova versão

### Preparação (só uma vez por computador)

Crie um token do GitHub com permissão de escrita no repositório (*Contents: Read and write*) e salve-o em um arquivo `.env` na raiz do projeto:

```
GH_TOKEN=seu_token
```

### Passo a passo

1. Teste com `npm start` e envie as alterações, como na seção anterior.
2. Aumente a versão (por exemplo, de 1.0.11 para 1.0.12):

   ```powershell
   npm version patch --no-git-tag-version
   ```

3. Envie a nova versão, trocando `1.0.12` pelo número mostrado no passo 2:

   ```powershell
   git add package.json package-lock.json
   git commit -m "1.0.12"
   git push
   ```

4. Gere o executável e publique:

   ```powershell
   npm run dist
   ```

   > Este comando **publica imediatamente**. Não o use apenas para testar.

5. Confira se a versão apareceu em [Releases](https://github.com/ueredeveloper/electron-regg-plus/releases), com o arquivo `.exe`.

### Gerar o executável sem publicar

```powershell
npx electron-builder --win portable --x64 --publish never
```

O arquivo fica na pasta `dist/`.

## Estrutura do projeto

| Caminho | Conteúdo |
|---|---|
| `main.js` | Processo principal: janela, autenticação e atualizações |
| `preload.js` | Ponte entre a interface e o processo principal |
| `renderer/` | Interface (HTML, CSS e JavaScript) |
| `renderer/templates/` | Modelos dos documentos |
| `services/` | Comunicação com o backend |
| `utils/` | Funções auxiliares |
| `build.js` | Geração e publicação do executável |

## Problemas comuns

| Problema | Solução |
|---|---|
| `Cannot find module ...` ou `electron` não reconhecido | Rode `npm install` |
| `npm` bloqueado no PowerShell ("execução de scripts foi desabilitada") | Use `npm.cmd` no lugar de `npm`, ou o Prompt de Comando |
| `npm version` falha com `Git working directory not clean` | Use a opção `--no-git-tag-version`, como no passo 2 |
| `git push` rejeitado (`fetch first`) | Rode `git pull` e tente de novo |
| `npm run dist` falha com erro 401, 403 ou falta de `GH_TOKEN` | Confira o `.env` e se o token expirou |
| `npm run dist` termina, mas o `.exe` não aparece em Releases | Verifique se a versão foi aumentada (passo 2) |

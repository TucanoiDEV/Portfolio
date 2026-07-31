# Builds jogáveis (Unity WebGL)

Coloque aqui as exportações **WebGL** da Unity. Um build detectado nesta pasta
vira um player jogável na página do projeto, com barra de carregamento no estilo
do site e botão de tela cheia.

## Como publicar um jogo

### 1. Exportar da Unity

`File > Build Settings > WebGL > Build`

Em **Player Settings > Publishing Settings**:

| Opção                      | Valor recomendado                          |
| -------------------------- | ------------------------------------------ |
| Compression Format         | `Brotli` (ou `Gzip`)                        |
| Decompression Fallback     | **desmarcado**                              |
| Data Caching               | marcado                                     |

> O site já envia os cabeçalhos `Content-Encoding` corretos para `.br` e `.gz`
> (ver `next.config.ts`), então o fallback de descompressão não é necessário e só
> aumentaria o tamanho do build.

### 2. Copiar a pasta

Copie o conteúdo exportado para `public/builds/<nome>/`:

```
public/builds/neverland/
  Build/
    neverland.loader.js
    neverland.data.br
    neverland.framework.js.br
    neverland.wasm.br
  TemplateData/
  index.html
```

O nome dos arquivos dentro de `Build/` não importa — o site descobre o loader
sozinho e aceita as variantes `.br`, `.gz` e `.unityweb`.

### 3. Ligar ao projeto

Em `src/lib/content.ts`, aponte o campo `webgl` para o nome da pasta:

```ts
{
  slug: "neverland",
  title: "Neverland",
  webgl: "neverland",   // ← pasta em public/builds/
  ...
}
```

Pronto. A página do projeto ganha a seção "Jogue agora" e o card recebe o selo
`▶ JOGÁVEL`.

## Limites que importam

- **GitHub recusa arquivos acima de 100 MB.** Builds de Unity passam disso com
  facilidade. Se o seu `.data` for grande, reduza texturas/áudio ou publique o
  jogo no itch.io e use o campo `links` do projeto.
- O download só começa depois que o visitante clica em **Iniciar** — ninguém
  gasta 40 MB só por rolar a página.
- Se o site não achar o `Build/`, mas existir um `index.html`, o player cai para
  um `<iframe>` com o template da própria Unity. Funciona, só não fica com a
  identidade visual do site.

## Executáveis (.exe, .apk, .zip)

Não coloque executáveis aqui — eles inflam o repositório e o deploy.
Publique-os como **release no GitHub**:

```bash
gh release create v1.0.0 ./Build/MeuJogo.zip --title "v1.0.0" --notes "Primeira versão"
```

A página do projeto lista automaticamente todos os assets das releases, já
identificando Windows, macOS, Linux e Android, com tamanho e contagem de
downloads.

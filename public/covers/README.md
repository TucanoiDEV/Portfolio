# Capas dos projetos

Sem capa própria, cada projeto usa a arte-chave da sua seção (`public/art/`) com
um recorte e um tom levemente diferentes, para os cards não ficarem clonados.
Assim que houver um print real, ele passa a valer.

## Como usar

1. Salve a imagem aqui, de preferência **1200×675** (16:9), `.jpg` ou `.webp`.
2. Aponte o campo `cover` do projeto em `src/lib/content.ts`:

```ts
{
  slug: "neverland",
  cover: "/covers/neverland.jpg",
  ...
}
```

Uma capa própria também vira a prévia do link quando o projeto é compartilhado
em redes sociais.

## O que funciona bem

- Print do jogo rodando, não da janela do editor.
- Imagem escura ou com bastante contraste — o card escurece a arte em repouso e
  a revela no hover, e imagens muito claras brigam com o resto da página.
- Nada de texto importante nas bordas: o card corta a imagem para 16:9 e aplica
  um leve zoom no hover.

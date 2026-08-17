# Imagens do site — CTA Advogados

## Já incluídas (logo oficial fornecida)

A partir do arquivo `logo.jpeg` enviado, foram gerados os seguintes
arquivos com fundo removido (PNG transparente), já em uso no header,
rodapé, monograma da seção "Quem Somos" e favicon:

| Arquivo                  | Uso                                            |
|---------------------------|-------------------------------------------------|
| logo-full-padded.png      | Lockup completo (monograma + nome) — header/rodapé |
| logo-full.png             | Mesma arte, sem padding extra — uso geral / OG image |
| logo-mark.png             | Apenas o monograma "CTA" — versão compacta mobile e marca d'água da seção Quem Somos |
| favicon.png                | Monograma sobre fundo vinho-escuro — ícone do site |

Se receber uma versão em maior resolução ou outras variações (ex.: em
branco, para uso sobre fundos vinho/carvão específicos), basta
substituir estes arquivos mantendo os mesmos nomes.

## Ainda pendentes (placeholders elegantes em uso)

O site usa placeholders visuais (blocos em vinho/carvão) até que os
arquivos reais sejam adicionados nesta pasta:

| Arquivo               | Uso                                   | Proporção sugerida |
|------------------------|----------------------------------------|---------------------|
| hero-office.webp       | Imagem de fundo do Hero                | 16:9 ou mais larga  |
| partner-01.webp        | Foto do sócio 1 (seção Equipe)         | 3:4 (retrato)       |
| partner-02.webp        | Foto do sócio 2 (seção Equipe)         | 3:4 (retrato)       |
| partner-03.webp        | Foto do sócio 3 (seção Equipe)         | 3:4 (retrato)       |
| og-cover.webp          | Imagem de compartilhamento dedicada (1200x630) — opcional, hoje o og:image usa logo-full.png |

Formatos recomendados: WebP ou AVIF, com fallback quando necessário.
Sempre defina `width`/`height` ou `aspect-ratio` para evitar layout shift.

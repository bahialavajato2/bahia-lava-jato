# Site do Lava Rápido do Lek

Site de página única (HTML, CSS e JavaScript puro), pronto para o GitHub Pages.

## Estrutura
```
lava-rapido-lek/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/script.js
    ├── images/   (logo.svg, hero.svg, galeria-1..6.svg — imagens de exemplo)
    └── icons/    (favicon.svg)
```

## 1. Colocar o número do WhatsApp
Abra `assets/js/script.js` e troque, na primeira linha de código:
```js
const WHATSAPP_NUMBER = "5511999999999";
```
pelo seu número: 55 + DDD + número, só dígitos (ex.: `5519991234567`).
Preços, textos dos serviços e mensagens também ficam nesse arquivo.

## 2. Trocar a logo
Salve sua logo em `assets/images/` (ex.: `logo.png`). Depois, no `index.html`, troque
`assets/images/logo.svg` por `assets/images/logo.png` (aparece 2 vezes: cabeçalho e rodapé).
Para o ícone da aba do navegador, troque `assets/icons/favicon.svg` (ou aponte para um .png).

## 3. Trocar as imagens
- **Principal:** substitua `assets/images/hero.svg` por uma foto leve (ex.: `hero.jpg`, até ~200 KB) e atualize o nome em `index.html` (classe `hero__img`).
- **Galeria:** coloque suas fotos em `assets/images/` (formato 4:3, até ~150 KB cada) e edite a lista `GALLERY` em `assets/js/script.js`. Pode ter mais ou menos de 6 fotos.
- Depois de usar fotos reais, apague a frase "Imagens ilustrativas" na seção Nosso trabalho (`index.html`).

## 4. Publicar no GitHub Pages
1. Crie uma conta em github.com e clique em **New repository**. Nome sugerido: `lava-rapido-lek`, visibilidade **Public**.
2. Clique em **uploading an existing file** e envie o conteúdo da pasta (`index.html`, `README.md` e a pasta `assets`). Clique em **Commit changes**.
3. Vá em **Settings → Pages**. Em **Branch**, escolha `main` e a pasta `/ (root)`, e clique em **Save**.
4. Aguarde 1 a 2 minutos. O site ficará em `https://SEUUSUARIO.github.io/lava-rapido-lek/`.
5. Para atualizar, envie os arquivos alterados novamente (**Add file → Upload files**).

Todos os caminhos são relativos, então o site funciona nesse endereço com subpasta.

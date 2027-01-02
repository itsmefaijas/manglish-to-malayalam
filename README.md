# Manglish to Malayalam

Type Malayalam the way most of us chat, in English letters, and get proper Malayalam script as you type. Works offline in the browser, with a cheat sheet and a Malayalam → Manglish converter for the other direction.

**Live demo:** https://itsmefaijas.github.io/manglish-to-malayalam/

## How it types

| You type | You get |
| --- | --- |
| `ente naaTTil` | എന്റെ നാട്ടിൽ |
| `malayaaLam` | മലയാളം |
| `undu` | ഉണ്ട് |
| `sukhamaaNO?` | സുഖമാണോ? |
| `nandhi` | നന്ദി |

- Capitals pick the second letter of a pair: `l`/`L` ല/ള, `n`/`N` ന/ണ, `r`/`R` ര/റ, `e`/`E` എ/ഏ, `o`/`O` ഒ/ഓ
- Word-final consonants become chillu (ൻ ൺ ൽ ൾ ർ ം); a final `u` becomes ് (can be turned off)
- `{English}` keeps words as typed; `_` stops letters joining
- Copy or share the result on WhatsApp, or save it as a `.txt` file
- Type straight in Malayalam: each word turns into Malayalam as you press space
- "Or did you mean" suggestions for letters people mix up (n/N, l/L, r/R, t/th, d/dh, e/E, o/O)
- My words: your own spellings and names (for example `manakkatha` → മനക്കഥ), saved on your device
- Malayalam digits (൧൨൩) as an option
- Quote card: turn the text into a square picture for Instagram or WhatsApp status

## Use the library

```js
const Manglish = require('./manglish.js');
Manglish.toMalayalam('ente amma'); // 'എന്റെ അമ്മ'
Manglish.toManglish('അമ്മ');      // 'amma'
```

## Run locally

Open `index.html`. Tests: `node --test`.

## License

MIT © Faijas · AutoTechServe

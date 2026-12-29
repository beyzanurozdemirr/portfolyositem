# Beyza Nur Özdemir | Portfolyo

React (Create React App), styled-components, Framer Motion, Three.js ve Lenis ile hazırlanmış kişisel portföy sitesi.

## Çalıştırma

```bash
npm install
npm start        # http://localhost:3000
npm test         # testler
npm run build    # yayın sürümü (build/ klasörü)
```

## İçeriği güncelleme

| Ne değişecek | Dosya |
| --- | --- |
| İsim, tanıtım, okul bilgisi, iletişim | `src/data/profile.js` |
| Projeler ve ekran görüntüleri | `src/data/projects.js`, `src/assets/projects/` |
| Yetenekler | `src/data/skills.js` |
| Renk paleti | `src/styles/GlobalStyle.js` |

Yetenekler bölümündeki teknoloji ağı, `projects.js` içindeki `graph` alanlarından kendiliğinden çizilir.

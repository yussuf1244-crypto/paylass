# Konum Paylaşımı

Bu klasörde üç parça var:

- `index.html` — Büyük "Yenile" butonu olan sayfa. Tıklanınca tarayıcıdan konum alır ve `/api/konum` adresine gönderir.
- `admin.html` — Gönderilen konumların listelendiği sayfa.
- `netlify/functions/konum.js` — Konumları alıp saklayan ve listeleyen sunucu fonksiyonu. Veri saklamak için Netlify Blobs kullanır, ayrı bir veritabanı kurmaya gerek yok.

## Yayınlama (önerilen: Git ile bağlama)

1. Bu klasörü bir GitHub deposuna yükleyin.
2. Netlify'de "Add new site" → "Import an existing project" ile bu depoyu seçin.
3. Build command'i boş bırakın, publish directory'yi `.` (kök dizin) olarak bırakın — `netlify.toml` zaten bunu belirtiyor.
4. Deploy olunca Netlify, `package.json`'daki `@netlify/blobs` paketini otomatik kurar.

Deploy tamamlandığında:
- `https://siteadiniz.netlify.app/` → buton sayfası
- `https://siteadiniz.netlify.app/admin.html` → liste sayfası
- `https://siteadiniz.netlify.app/api/konum` → fonksiyon (GET: liste döner, POST: yeni konum ekler)

## Alternatif: Netlify CLI ile (Git olmadan)

```bash
npm install
npm install -g netlify-cli
netlify deploy --prod
```

## Notlar

- `index.html` ve `admin.html` aynı siteden `/api/konum`'a istek attığı için CORS sorunu yaşanmaz.
- Konumlar Netlify Blobs'ta saklanır; yeni bir deploy yapıldığında silinmez.
- Şu an kayıtları silme özelliği yok. İstersen fonksiyona bir `DELETE` metodu ekleyip admin sayfasına "sil" butonu da koyabilirim.

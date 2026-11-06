ოფლაინ რეჟიმის გასაძლიერებლად ჩადეთ ამ საქაღალდეში შემდეგი 4 ფაილი (სახელები ზუსტად ასე):

  pdf.min.js              https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js
  pdf.worker.min.js       https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js
  mammoth.browser.min.js  https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js
  jszip.min.js            https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js

Put the four files above (exact names) in this folder to make Word / PowerPoint / PDF import work fully offline.
If they are missing, the app downloads them from the CDN on first use and the service worker caches them.

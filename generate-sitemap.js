const fs = require('fs');
const { SitemapStream, streamToPromise } = require('sitemap');
const { promisify } = require('util');
const writeFileAsync = promisify(fs.writeFile);

const generateSitemap = async () => {
  const links = [
    { url: '/', changefreq: 'daily', priority: 1.0 },
    { url: '/about', changefreq: 'monthly', priority: 0.8 },
    // Adicione aqui as outras rotas do seu site
  ];

  const stream = new SitemapStream({ hostname: 'https://www.embravor.com.br' });
  const sitemap = await streamToPromise(readable.from(links).pipe(stream)).then((data) => data.toString());

  await writeFileAsync('./public/sitemap.xml', sitemap);
  console.log('Sitemap gerado com sucesso!');
};

generateSitemap().catch((error) => {
  console.error('Erro ao gerar o sitemap:', error);
});

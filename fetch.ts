import https from 'https';

const req = https.get('https://en.wikipedia.org/w/api.php?action=query&titles=File:F-16_Fighting_Falcon_in_flight.jpg&prop=imageinfo&iiprop=url&format=json', (res) => {
  let data = '';
  res.on('data', (d) => data += d);
  res.on('end', () => {
    const json = JSON.parse(data);
    const pages = json.query.pages;
    const pageId = Object.keys(pages)[0];
    const url = pages[pageId].imageinfo[0].url;
    console.log(url);
  });
});
req.on('error', console.error);

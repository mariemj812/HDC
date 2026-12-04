const fs = require('fs');
const https = require('https');

const url = "https://docs.google.com/spreadsheets/d/1NoWQ2qQwiX-q6EUBkwTKwuDQKeNIEHzeBRY4dpmQInE/export?format=csv";

https.get(url, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const lines = data.split('\n').filter(l => l.trim() !== '');
    // Shift header off
    lines.shift();
    
    // Naive CSV parse (handle quotes if possible, otherwise simple split)
    const jsonArray = lines.map(line => {
      // split by comma but preserve quotes if needed
      // Simple regex for CSV split handling quotes:
      const arr = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
      const name = arr[0] ? arr[0].replace(/"/g, '').trim() : "";
      const description = arr[1] ? arr[1].replace(/"/g, '').trim() : "";
      const imageUrl = arr[2] ? arr[2].replace(/"/g, '').trim() : "";
      
      const safe_name = name.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase() + ".png";
      
      return {
        name,
        description,
        originalUrl: imageUrl,
        image: `/images/products/${safe_name}`
      };
    }).filter(i => i.name && i.name !== '');
    
    const dir = './src/data';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(`${dir}/products.json`, JSON.stringify(jsonArray, null, 2));
    console.log("Written products.json");
  });
}).on('error', err => {
  console.log("Error: " + err.message);
});

const fs = require('fs');

let about = fs.readFileSync('src/pages/About.tsx', 'utf8');
about = about.replace(/const items = \[\s*\{ lines: \["Inventory", "Control"\], img: Images\.img \},\s*\{ lines: \["Vertically", "Integrated", "Partnerships"\], img: Images\.img \},\s*\{ lines: \["Logistics"\], img: Images\.img \},\s*\{ lines: \["Product", "Lifecycle", "Management"\], img: Images\.img \},\s*\{ lines: \["Procurement"\], img: Images\.img \},\s*\{ lines: \["Preferential", "Pricing &", "Lead-Times"\], img: Images\.img \},\s*\{ lines: \["Demand", "Management"\], img: Images\.img \}\s*\];/, `const items = [
    { lines: ["Inventory", "Control"], img: Images.img2 },
    { lines: ["Vertically", "Integrated", "Partnerships"], img: Images.img3 },
    { lines: ["Logistics"], img: Images.img4 },
    { lines: ["Product", "Lifecycle", "Management"], img: Images.img5 },
    { lines: ["Procurement"], img: Images.img6 },
    { lines: ["Preferential", "Pricing &", "Lead-Times"], img: Images.img7 },
    { lines: ["Demand", "Management"], img: Images.img8 }
  ];`);
fs.writeFileSync('src/pages/About.tsx', about);


let family = fs.readFileSync('src/pages/Family.tsx', 'utf8');
let imageIdxs = [9, 10, 11, 12, 13, 14];
let i = 0;
family = family.replace(/image: Images\.img,/g, () => `image: Images.img${imageIdxs[i++]},`);
fs.writeFileSync('src/pages/Family.tsx', family);

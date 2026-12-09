import fs from "fs"; import sharp from "sharp";
const W=1200,H=630;
const photo = await sharp({create:{width:W,height:H,channels:3,background:"#06392A"}}).composite([{input:await sharp("public/images/home/children-together.webp").resize(700,H,{fit:"cover",position:"centre"}).toBuffer(),left:500,top:0}]).png().toBuffer();
const wm = fs.readFileSync("public/icons/logo-wordmark.svg","utf8").replace(/fill="#06392A"/g,'fill="#F5EBE2"').replace(/width="[\d.]+" height="[\d.]+"/,'width="260" height="76"').replace(/preserveAspectRatio="none"/,'');
const mk = fs.readFileSync("public/icons/logo-mark.svg","utf8").replace(/fill="#06392A"/g,'fill="#F5FF92"').replace(/width="[\d.]+" height="[\d.]+"/,'width="84" height="85"').replace(/preserveAspectRatio="none"/,'');
console.log(/fill="#/.test(mk), (mk.match(/fill="[^"]*"/g)||[]).slice(0,3));
const overlay = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0.42" stop-color="#06392A" stop-opacity="1"/><stop offset="0.56" stop-color="#06392A" stop-opacity="0.55"/><stop offset="0.72" stop-color="#06392A" stop-opacity="0.12"/><stop offset="1" stop-color="#06392A" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>
<text x="72" y="330" font-family="Georgia, serif" font-weight="bold" font-size="54" fill="#F5EBE2">One Act of Kindness</text>
<text x="72" y="400" font-family="Georgia, serif" font-weight="bold" font-size="54" fill="#F5EBE2">Can Create a Lifetime</text>
<text x="72" y="470" font-family="Georgia, serif" font-weight="bold" font-size="54" fill="#F5EBE2">of Impact.</text>
<text x="72" y="556" font-family="Arial, sans-serif" font-size="26" fill="#F5FF92" letter-spacing="3">HUMAN &amp; ANIMAL WELFARE  ·  SPARSHTRUST.ORG</text></svg>`);
await sharp(photo).composite([{input:overlay},{input:Buffer.from(mk),left:72,top:70},{input:Buffer.from(wm),left:176,top:76}]).jpeg({quality:88,mozjpeg:true}).toFile("public/og-default.jpg");

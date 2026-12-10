const I=n=>`/images/${n}.jpg`;
export const products=[
{id:"blue-set",name:"Royal Blue Watch & Bracelet",note:"Blue dial, butterfly Cuban bracelet",price:240000,img:I("blue-watch-set"),cat:"Sets",badge:"Best seller"},
{id:"watch-chain",name:"Watch & Cuban Chain Set",note:"Square watch, two chains and a cross",price:560000,img:I("watch-chain-set"),cat:"Sets"},
{id:"pave-gift",name:"Pavé Roman Watch Gift Box",note:"Iced watch with a matching bangle",price:310000,img:I("pave-watch-bangle"),cat:"Sets",badge:"Gift"},
{id:"midnight",name:"Midnight Square Watch",note:"Black dial in a fully iced case",price:275000,img:I("black-dial-square"),cat:"Watches"},
{id:"rainbow",name:"Rainbow Baguette Watch",note:"Colour numerals on a pavé dial",price:980000,img:I("rainbow-baguette-watch"),cat:"Watches",badge:"New"},
{id:"glacier",name:"Glacier Round Watch",note:"Pavé dial, iced bracelet",price:690000,img:I("pave-round-watch"),cat:"Watches"},
{id:"frost-baguette",name:"Baguette Frost Watch",note:"Baguette-set band, square case",price:1150000,img:I("baguette-iced-watch"),cat:"Watches"},
{id:"cushion",name:"Cushion-Case Ice Watch",note:"Large stones, walnut gift box",price:720000,img:I("cushion-ice-watch"),cat:"Watches",badge:"New"},
{id:"prong-cuban",name:"Prong Cuban Chain",note:"Heavy two-row pavé links",price:640000,img:I("cuban-prong-chain"),cat:"Chains",badge:"Best seller"},
{id:"iced-cuban",name:"Iced Cuban Choker",note:"Pavé links with a box clasp",price:620000,img:I("cuban-choker"),cat:"Chains"},
{id:"infinity",name:"Infinity Link Chain",note:"Figure-eight links, fully iced",price:590000,img:I("infinity-chain"),cat:"Chains",badge:"New"},
{id:"rose-stack",name:"Rose Gold Tennis Stack",note:"Brilliant stones, stacked for presence",price:890000,img:I("rose-gold-stack"),cat:"Chains"},
{id:"halo-bracelet",name:"Halo Tennis Bracelet",note:"Cushion halos, one by one",price:380000,img:I("bracelet-halo"),cat:"Bracelets"},
{id:"kite",name:"Kite Pavé Studs",note:"Micro-set, sharp at every angle",price:145000,img:I("kite-studs"),cat:"Earrings"},
{id:"halo-stud",name:"Frost Halo Stud",note:"A centre stone in a crown of light",price:168000,img:I("halo-stud"),cat:"Earrings",badge:"Best seller"}];
products.push({id:"teardrop",name:"Teardrop & Pearl Pendant",note:"Sterling silver, baroque pearl",price:210000,img:I("pendant"),cat:"Chains"},
{id:"soiree",name:"Soirée Set",note:"Drop earrings, Y-necklace and bracelet",price:340000,img:I("soiree-set"),cat:"Sets"});
export const cats=[{n:"Watches",i:I("cushion-ice-watch")},{n:"Chains",i:I("cuban-prong-chain")},{n:"Bracelets",i:I("bracelet-halo")},{n:"Earrings",i:I("kite-studs")},{n:"Sets",i:I("watch-chain-set")}];
export const heroA=["blue-watch-set","crystal-dial-watch","watch-chain-set","pave-watch-bangle","black-dial-square","rainbow-baguette-watch","pave-round-watch","baguette-iced-watch","square-pave-watch","cushion-ice-watch"].map(I);
export const heroB=["cuban-prong-chain","bracelet-halo","kite-studs","cuban-choker","halo-stud","infinity-chain","rose-gold-stack","watch-chain-set"].map(I);

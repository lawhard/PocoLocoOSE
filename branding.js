'use strict';
// A method describes the mark. The separate offers table identifies who can apply it.
const techniques = {
 'UV DTF': {
   title:'UV DTF', slug:'uv-dtf', material:'Amber glass', look:'amber',
   intro:'UV DTF stands for ultraviolet direct-to-film. It’s a full-color transfer for smooth, hard surfaces. A printer uses ultraviolet light to cure ink on a carrier film. Pressure sticks the design to the object, leaving a slightly raised mark when you peel the film away.',
   prep:'Order ready-made transfers of the seal at its final size. Clean and dry the surface, press the design down firmly, then peel the carrier back slowly. No heat press is needed.',
   idea:'Use an ivory seal above the product name on amber shower bottles. On a mug, keep the mark low on the outside, clear of the drinking edge.',
   check:'Try one through the normal cleaning routine. Check the edges for lifting. Hand-wash decorated mugs unless the transfer maker specifies otherwise.',
   examples:['b0','t10','b12'], ref:['Transfer instructions','https://ninjatransfers.com/pages/uv-dtf-stickers-application-instructions']
 },
 Laser: {
   title:'Laser engraving', slug:'laser', material:'Walnut', look:'walnut',
   intro:'A focused beam changes or removes a thin layer of the surface. The same seal can look dark on wood, frosted on glass or bright where a metal coating is removed.',
   prep:'Start with a single-color vector file. Check that the laser supports the exact material and finish. Bare brass, coated metal and glass need different equipment or processes.',
   idea:'Engrave the full seal under a hanger hook. On a narrow pen barrel, use just the interlocking PL so the letters stay legible.',
   check:'Make one test mark on a matching offcut or a hidden spot. If the lettering fills in, simplify the artwork before repeating the job.',
   examples:['c0','d0','t5'], ref:['Material compatibility','https://www.epiloglaser.com/assets/downloads/e-brochures/0822-englishbrochure-web04.pdf#page=3']
 },
 Embroidery: {
   title:'Embroidery', slug:'embroidery', material:'Pine canvas', look:'canvas',
   intro:'A machine sews the design directly into fabric. The thread gives a raised, textured finish that works particularly well on robes, towels and canvas.',
   prep:'Digitize the artwork into stitches at the intended size. Use a compatible file such as PES for the Brother machine. Stabilize the fabric and use a topper on deep towel loops.',
   idea:'Stitch warm ivory thread just above a dark towel border. Keep the stitches off the part guests use against their faces.',
   check:'Wash and dry the sample. Look for puckering, shrinking or letters buried in the pile. Switch to the PL monogram for a small corner.',
   examples:['b9','o10','v1'], ref:['Digitizing artwork','https://www.brother-usa.com/p/design-letter-software/BE1']
 },
 Stamp: {
   title:'Ink stamping', slug:'stamping', material:'Natural paper', look:'paper',
   intro:'A raised rubber stamp picks up ink and transfers the design to paper or fabric. One stamp can mark a short run of welcome notes, envelopes or packaging.',
   prep:'Use a bold, one-color seal. Pick an ink made for the surface and follow its drying or curing instructions. Press straight down on a firm surface.',
   idea:'Stamp the envelope flap in dark brown before inserting a card. Wrap a sewing kit with a stamped kraft band instead of marking the case.',
   check:'Rub the dry sample with a clean cloth and stack two pieces together to check for transfer. Launder a fabric sample before committing to a full run.',
   examples:['d8','d4','o2']
 },
 Deboss: {
   title:'Leather debossing', slug:'debossing', material:'Saddle leather', look:'leather',
   intro:'A die presses the seal into the leather, leaving a recessed impression. A blind deboss uses no ink or foil, so the shadows and leather grain define the design.',
   prep:'Use a custom die with open space around each letter. Vegetable-tanned tooling leather can take a damp impression. Check a finished bridle leather with the maker before choosing heat or pressure.',
   idea:'Press the seal into flat coasters or a loose boot jack overlay before assembly. On a valet tray, open the corners and mark the center.',
   check:'Try the die on a scrap from the same hide. Inspect the small ring lettering once the leather has dried and the impression has settled.',
   examples:['x0','t4','c5'], ref:['Leather stamping basics','https://www.weaverleathersupply.com/collections/leather-stamping-carving-tools']
 },
 Patch: {
   title:'Patches & tags', slug:'patches', material:'Twill patch', look:'patch',
   intro:'Make the mark on a separate piece of cloth or leather, then sew it on or loop it around a strap. This gives the seal a neat edge on chunky or awkward materials.',
   prep:'Embroider a cotton label or stamp a leather tag. Leave space around the design for stitching or a loop. Match the tag’s care requirements to the item.',
   idea:'Sew a small twill patch onto the hem of a waffle throw. Use a removable tag on a dry bag so the waterproof shell stays intact.',
   check:'Fold the item as housekeeping will. Make sure the seal shows, the backing feels soft and the corners stay flat after cleaning.',
   examples:['c8','v0','o8']
 },
 Stencil: {
   title:'Stenciling & paint', slug:'stencils', material:'Painted wood', look:'paint',
   intro:'A stencil masks the surface so paint lands only in the open parts of the design. A maker can also paint the mark by hand on an irregular surface or small charm.',
   prep:'Choose a bold silhouette with small connecting bridges to hold the centers of letters in place. Secure the stencil and apply light coats of paint suited to the surface.',
   idea:'Use a large PL on a coir mat. For cornhole, mark the bare deck before applying an even finish across the playing surface.',
   check:'Try a corner to check for bleed. Inspect the outline from several feet away. On a game board, test how the bags slide after the finish cures.',
   examples:['e9','e0','o6']
 },
 Print: {
   title:'Custom printing', slug:'printing', material:'Postcard stock', look:'print',
   intro:'The supplier reproduces your artwork on the finished piece. Full-color printing can combine a ranch photograph, lettering and the seal. The exact production process depends on the item.',
   prep:'Start with the supplier’s template. Extend a background photograph past the trim line and keep the seal inside the safe area. Use a high-resolution image or a vector file as requested.',
   idea:'Print the gate on a postcard and keep the seal on the writing side. For playing cards, put one identical, centered design on every back.',
   check:'Review a proof at actual size. Check the crop, legibility and orientation on both sides. For a logo mat, the printed design is molded into the rubber.',
   examples:['d6','g0','e1']
 },
 Screen: {
   title:'Screen printing', slug:'screen-printing', material:'Cotton cloth', look:'screen',
   intro:'The printer pushes ink through a patterned mesh screen. Each ink color usually needs its own screen, so a single bold color can keep setup costs down.',
   prep:'Send a clean vector seal, a print width, an ink color and a placement. Ask for the minimum per design and the setup charge per color and side.',
   idea:'Print a cream seal in one corner of a folded bandana or center a pine-green mark between the handles of a canvas tote.',
   check:'Review the proof on the actual fabric color. Ask for a wash test on a sample. For a curved item, a printer may use a flexible pad to transfer the ink instead.',
   examples:['o5','o2','o9']
 },
 Textile: {
   title:'Fabric DTF', slug:'fabric-dtf', material:'Cotton canvas', look:'fabric',
   intro:'Fabric direct-to-film uses heat and pressure to bond a printed design to a textile. The adhesive activates under a heat press. UV DTF uses a pressure-applied decal for rigid surfaces.',
   prep:'Send artwork with a transparent background at final size. Confirm that the seller applies the transfer to the bag. A sheet of loose transfers still needs pressing.',
   idea:'Ask for a printed seal on the flat face of a laundry bag. Leave a gap around pockets and seams so the press can make even contact.',
   check:'Feel the sample for stiffness, then wash and flex it. Check that fine lines remain attached and that the fabric has no press marks.',
   examples:['b6','o2'], ref:['Fabric transfer guide','https://www.transferexpress.com/ultracolor-max']
 },
 Direct: {
   title:'Direct UV printing', slug:'direct-uv', material:'Finished board', look:'board',
   intro:'The supplier prints ink straight onto the object and cures it with ultraviolet light. The design forms on the surface itself, so there is no carrier film to apply later.',
   prep:'Use the maker’s layout for each face. Send vector artwork or a high-resolution file and specify whether the natural wood should show through behind the seal.',
   idea:'Order two paddle faces in deep green with an ivory seal. On a board set, keep the artwork clear of the hole and use a matching design on the pair.',
   check:'Review both faces in the proof. Confirm whether the price covers both sides and whether a clear finish is included on the playing surface.',
   examples:['v3','e10']
 }
};
const methods=Object.fromEntries(Object.entries(techniques).map(([key,t])=>[key,t.title]));
// Optional customization never changes the merchandise price or the blank minimum.
const included=(method,note,url)=>({included:true,methods:[method],note,url});
const optional=(methods,min,note,url,links=[])=>({included:false,methods,min,note,url,links});
const games=optional(['Laser'],10,'A logo run starts at 10 games with a separate quote and proof. The $4 engraving option on a single game covers text only.','https://www.creativecrafthouse.com/collections/corporate-gifts');
const offers={
 d0:included('Laser','One engraved area is included. Send vector artwork and request a free mockup. Engraving the reverse adds $3.'),
 d3:included('Laser','One engraved area is included. A second side adds $3. Ask for a free mockup of the maple barrel.'),
 d11:included('Laser','One engraved area is included. The spine costs $5 more and the back costs $10 more.'),
 d10:included('Laser','A vector logo is engraved at no extra charge. Vector conversion is $15 if needed. A blind impression requires a separate die, usually $100–150. Request a proof before ordering.'),
 b5:included('Laser','Choose the custom logo option. The supplier laser engraves the leather and provides a mockup.'),
 c6:included('Laser','Choose “Your design” and upload the seal. Engraving is included. The maker does not specify the engraving tool.'),
 d12:included('Laser','The $41 price already includes the $5 logo engraving charge. A redraw may cost extra.'),
 d6:included('Print','The matte postcard run includes a printed back and up to 25 different front designs.'),
 g0:included('Print','Custom card backs are included. Use the seller’s template and keep the seal inside the safe area.'),
 g1:included('Print','Select a single-image back to repeat the same design on the whole deck.'),
 g2:included('Print','The custom backs and case are included. Request a free mockup before production.'),
 v3:included('Direct','The maker prints both faces of the paddles directly with UV ink. Approve both sides of the design.'),
 o5:included('Screen','The cotton selection includes screen printing and setup at 50 pieces. Check the fabric before approving a full-color alternative.'),
 o9:included('Screen','The 50-bag price includes printing and setup. Approve the mockup and confirm screen or pad printing.'),
 e1:included('Print','The supplier sends a digital proof, then molds the printed logo into the rubber mat.'),
 g3:games,g4:games,
 d8:optional(['Print'],null,'Choose “Brand it with Custom Printing” on the order form. Confirm the run size and price in the designer. The $4 pack is unprinted.'),
 t14:optional([],null,'Use “Customize & Add to Cart” on the glass listing. Confirm the application method, minimum and price there. The case price is for plain glass.'),
 o6:optional(['Stencil'],null,'Ask the maker to paint the seal on a wooden charm or the hat itself. The standard design add-ons do not price a custom logo.'),
 o2:optional(['Screen','Textile'],24,'Use the matching TF255 custom tote page. A one-color front print on natural canvas starts at $8.85 each. Screen printing requires 24 per design. Fabric DTF requires 24 total and at least six per design.','https://www.floursacktowels.com/products/custom-square-market-tote-bag-tf255'),
 b6:optional(['Textile','Screen','Embroidery'],12,'Buy the bag and matching decoration service. Fabric DTF starts at 12 bags. Screen printing and embroidery start at 24. Confirm setup and the final per-bag charge.','https://www.bagzdepot.com/products/custom-dtf-full-color-printing-services-for-apparel-bags',[
 ['Screen printing','https://www.bagzdepot.com/products/screen-print-dtg-and-embroidery-services'],
 ['Embroidery','https://www.bagzdepot.com/products/custom-embroidery-services-for-apparel-hats-bags']]),
 v2:optional(['Embroidery'],null,'Order through L.L.Bean for Business for an embroidered logo. The retail monogram is text only. Confirm the olive trim and quantity. Setup starts at $75 for a new logo of up to 10,000 stitches, plus stitching.','https://www.llbeanbusiness.com/bags-and-totes/boat-and-totes/boat-and-tote-bag.html',[
 ['Embroidery fees','https://www.llbeanbusiness.com/personalization-fees.html']]),
 v0:optional(['Screen','Print','Embroidery'],20,'The maker’s promotional line lists $34.35 each at 20 plus $68.75 setup for the standard one-color location. Ask about pricing for embroidery or digital printing.','https://picnicpromotions.com/products/market-waxed-canvas-tote-with-leatherette-handles'),
 o13:optional(['Screen'],10,'Choose the printed set. Ten sets with a one-color mark on one side of both paddles cost $13.75 each plus a $35 screen charge, or $172.50 total.','https://www.minisportsballs.com/product/CMSB-WPBS/Pickleball-Sets%2C-Wooden.html'),
 o12:optional([],1,'Baca offers a separate custom marker for $16.99. Select brass and confirm how to send the seal and how the design will be applied.','https://www.bacagolfshop.com/product-page/custom-ball-marker'),
 e9:optional([],1,'The finished custom set is a separate $289.95 listing with two boards and eight plain bags. Submit the design for each board there.','https://www.customcorntoss.com/shop/customized-cornhole-sets'),
 e10:optional(['Direct'],1,'The finished professional pair is a separate $349.99 listing with direct UV printing and a clear finish. Bags are optional.','https://cornholeace.com/products/custom-cornhole-board-set-professional')
};
for(const id of ['d0','d3','d11'])offers[id].links=[['Artwork instructions','https://laserlabcustom.com/pages/send-your-artwork']];
const inHouse=x=>x.method==='Supplier'?'':x.method==='Stamp'&&['x0','x1','c5','t4','y0','t6'].includes(x.id)?'Deboss':x.method;
const providerLabels={supplier:'Supplier branding',included:'Supplier · included',extra:'Supplier · separate',house:'In-house'};
const supplierList=stock.filter(x=>offers[x.id]);
const withPrice=supplierList.filter(x=>offers[x.id].included);
const serviceUrl=x=>offers[x.id]?.url||x.url;
const offerMethods=x=>offers[x.id]?.methods||[];
const methodName=(m,x)=>x?.id==='c6'&&m==='Laser'?'Engraving':methods[m];
function brandMatch(x,f){
 const a=offers[x.id],m=f.method,home=inHouse(x);
 const ranch=!!home&&(!m||home===m),vendor=!!a&&(!m||a.methods.includes(m));
 switch(f.provider){
 case 'supplier': return vendor;
 case 'included': return vendor&&a.included;
 case 'extra': return vendor&&!a.included;
 case 'house': return ranch;
 default: return vendor||ranch;
 }
}

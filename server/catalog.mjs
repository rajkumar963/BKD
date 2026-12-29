// Shelf copy for the sample catalog. Values already stored in MongoDB always win over these.
export const aisles = [
  ['Fruits & Vegetables', '#eaf3dc'], ['Dairy & Bakery', '#fff0d5'], ['Atta, Rice & Dal', '#f4ead8'],
  ['Snacks & Munchies', '#ffeadb'], ['Beverages', '#fcf0cc'], ['Masala & Spices', '#fae5dc'],
  ['Personal Care', '#eee7f6'], ['Home Care', '#e1f0ef'],
  ['Baby Care', '#e3effb'], ['Pet Care', '#fdebcb'], ['Health & First Aid', '#dcf2ef']
];

const COOL_DRY = 'Keep in a cool, dry place in an airtight container once opened.';
const FRIDGE = 'Keep refrigerated and use soon after opening.';
const HOME = 'Store upright in a cool place, away from children and direct sunlight.';

// id, aisle, name, size, price, mrp, type, diet, keywords, description, highlights, storage
const rows = [
  [0,0,'Vine Tomatoes','500 g',26,32,'Fresh vegetable','veg','tamatar tomato','Ripe red tomatoes with a balance of sweetness and tang. Good for everyday gravies, chutneys and salads.',['Firm, juicy and ripe','Suits curries and salads','Loose produce, weighed at the store'],'Keep at room temperature until ripe, then refrigerate.'],
  [1,1,'Full Cream Milk','1 L',68,68,'Fresh milk','veg','doodh dudh','Rich full cream milk for chai, coffee, kheer and setting curd at home.',['Creamy taste and texture','Good for setting curd','Works well in tea and desserts'],FRIDGE],
  [2,2,'Basmati Rice','1 kg',139,160,'Long grain rice','veg','chawal chaawal biryani pulao','Fragrant long grain rice that cooks up light and separate. Made for pulao, biryani and jeera rice.',['Long, slender grains','Naturally aromatic','Soak for 20–30 minutes before cooking'],COOL_DRY],
  [3,3,'Classic Potato Chips','100 g',45,50,'Salted snack','veg','aloo wafers crisps namkeen','Thin, crisp potato chips with a simple salted finish. Open a pack for movie night or tiffin breaks.',['Light and crunchy','Classic salted flavour','Easy to share'],'Reseal after opening to keep the chips crisp.'],
  [4,4,'Orange Juice','750 ml',99,120,'Fruit beverage','veg','santra juice drink','A bright, citrusy drink for breakfast or a midday pause. Serve well chilled.',['Refreshing citrus taste','Best served cold','Shake well before pouring'],FRIDGE],
  [5,5,'Ground Turmeric','100 g',38,44,'Ground spice','veg','haldi powder masala','Warm, earthy haldi that gives dals, sabzis and curries their golden colour.',['Deep golden colour','Fine, even grind','An everyday masala dabba staple'],COOL_DRY],
  [6,6,'Lavender Handwash','250 ml',85,99,'Liquid handwash',null,'hand wash soap sabun','A soft lathering handwash with a calm lavender fragrance, in a pump bottle for the basin.',['Handy pump bottle','Lavender fragrance','Rinses off easily'],HOME],
  [7,7,'Liquid Laundry Detergent','1 L',189,210,'Laundry liquid',null,'washing kapde surf clothes','Liquid detergent that dissolves readily in water, for bucket or machine wash.',['For bucket and machine wash','Dissolves without residue','Follow the dosage on the pack'],HOME],
  [8,0,'Bananas','6 pieces',48,55,'Fresh fruit','veg','kela banana','Naturally sweet bananas for breakfast bowls, shakes and quick snacks.',['No prep needed','Great in shakes','Sold as a bunch of six'],'Keep at room temperature, away from other fruit.'],
  [9,1,'Sliced Sandwich Bread','400 g',40,45,'Sliced bread','veg','double roti pav toast','Soft, evenly sliced bread for sandwiches, toast and bread pakora.',['Even slices','Toasts to a golden finish','Good for tiffin sandwiches'],'Keep sealed in a cool, dry place. Check the date on the pack.'],
  [10,2,'Whole Wheat Atta','5 kg',225,250,'Wheat flour','veg','aata gehu flour chapati roti','Whole wheat flour for soft everyday rotis, parathas and puris.',['Kneads into a soft dough','For roti, paratha and puri','Family size pack'],COOL_DRY],
  [11,3,'Butter Biscuits','200 g',49,60,'Biscuits','veg','cookies biskut','Crisp, buttery biscuits that hold up to a quick dip in hot chai.',['Buttery and crisp','A natural partner for chai','Good for guests'],COOL_DRY],
  [12,4,'Assam Black Tea','250 g',125,145,'Loose leaf tea','veg','chai patti chaipatti','Strong, malty Assam tea leaves for a full-bodied cup of milky chai.',['Bold colour and body','Made for milk and masala chai','Loose leaf pack'],COOL_DRY],
  [13,5,'Whole Cumin Seeds','100 g',52,60,'Whole spice','veg','jeera zeera','Aromatic jeera for tempering dal, rice and sabzi. Roast and crush it for raita.',['Whole seeds','Crackles well in hot oil','Roast and grind for raita'],COOL_DRY],
  [14,6,'Rose Bath Soap','100 g',38,45,'Bathing bar',null,'sabun gulab','A gentle rose-scented bathing bar for the daily shower.',['Rose fragrance','Rich lather','Single 100 g bar'],'Keep on a drained soap dish so the bar lasts longer.'],
  [15,7,'Lemon Dishwashing Liquid','500 ml',89,105,'Dishwash liquid',null,'bartan utensils nimbu dish','Lemon-scented dishwash gel for greasy pans, steel utensils and glassware.',['Cuts through everyday grease','Fresh lemon scent','A little goes on a wet sponge'],HOME],
  [16,0,'Fresh Carrots','500 g',29,35,'Fresh vegetable','veg','gajar carrot','Crunchy orange carrots for salads, sabzi, pulao and gajar ka halwa.',['Crisp and sweet','Eat raw or cooked','Loose produce, weighed at the store'],'Refrigerate in a breathable bag. Wash just before use.'],
  [17,1,'Fresh Paneer','200 g',82,90,'Cottage cheese','veg','panir cottage cheese','Soft, fresh paneer that keeps its shape in gravies, tikkas and bhurji.',['Soft, even texture','Good for curry and tikka','Soak in warm water before cooking'],FRIDGE],
  [18,2,'Split Moong Dal','500 g',68,75,'Pulses','veg','mung daal lentil khichdi','Split yellow moong that cooks quickly into a light dal, khichdi or cheela batter.',['Quick to cook','Light everyday dal','Rinse well before use'],COOL_DRY],
  [19,3,'Roasted Peanuts','200 g',48,55,'Nuts','veg','moongfali mungfali groundnut','Crunchy roasted peanuts for snacking, chaat and poha.',['Roasted and crunchy','Adds bite to poha and chaat','Contains peanuts'],COOL_DRY],
  [20,4,'Tender Coconut','1 piece',65,65,'Fresh coconut','veg','nariyal pani daab','A fresh green coconut with naturally sweet water inside.',['Naturally refreshing','Chill before serving','Sold per piece'],'Refrigerate and use soon after opening.'],
  [21,5,'Red Chilli Powder','100 g',47,55,'Ground spice','veg','lal mirch mirchi','Bright red chilli powder that brings heat and colour to curries and marinades.',['Vivid red colour','Adds heat to curries','Fine grind'],COOL_DRY],
  [22,6,'Floral Shampoo','180 ml',119,135,'Shampoo',null,'hair wash baal','A light floral shampoo for regular hair washing.',['Floral fragrance','Easy to rinse','Flip-top bottle'],HOME],
  [23,7,'Kitchen Scrub Sponges','Pack of 2',35,40,'Cleaning tools',null,'scrubber bartan sponge','Two-sided sponges: a scrubbing face for stuck-on food and a soft face for glassware.',['Two sides, two uses','Holds lather well','Pack of two'],'Rinse and air dry after each use.'],
  [24,0,'Potatoes','1 kg',30,38,'Fresh vegetable','veg','aloo alu potato','All-purpose potatoes for aloo sabzi, parathas, tikki and fries.',['Works in almost every sabzi','Boil, fry or roast','Loose produce, weighed at the store'],'Store in a dark, airy place, away from onions.'],
  [25,0,'Red Apples','4 pieces',129,150,'Fresh fruit','veg','seb apple','Crisp red apples with a sweet, juicy bite. Easy to pack for school or office.',['Crisp and juicy','Tiffin friendly','Sold as a set of four'],'Refrigerate to keep crisp. Wash before eating.'],
  [26,0,'Green Capsicum','250 g',28,35,'Fresh vegetable','veg','shimla mirch bell pepper','Glossy green capsicum for stir-fries, pizza toppings and stuffed shimla mirch.',['Crunchy and mild','For stir-fries and stuffing','Loose produce, weighed at the store'],'Refrigerate unwashed in the crisper drawer.'],
  [27,0,'Broccoli','1 piece',59,75,'Fresh vegetable','veg','hari gobhi','A compact head of green broccoli for soups, pasta and quick garlic stir-fries.',['Tight green florets','Steam, roast or stir-fry','One head, about 250–300 g'],'Refrigerate and use within a few days.'],
  [28,0,'Fresh Lemons','4 pieces',22,28,'Fresh fruit','veg','nimbu neebu lime','Juicy lemons for nimbu pani, dal, chaat and marinades.',['Plenty of juice','For drinks and dressing','Sold as a set of four'],'Refrigerate for longer freshness.'],
  [29,0,'Blueberries','125 g',179,210,'Fresh fruit','veg','berry berries','Sweet-tart blueberries to scatter over oats, curd or pancakes.',['Ready to eat after rinsing','Good with curd and oats','One 125 g punnet'],'Refrigerate and rinse just before eating.'],
  [30,1,'Farm Eggs','6 pieces',54,60,'Eggs','egg','anda ande egg','A half-dozen eggs for omelettes, bhurji, baking and egg curry.',['Pack of six','For breakfast and baking','Contains egg'],'Refrigerate with the pointed end down.'],
  [31,1,'Fresh Curd','400 g',38,42,'Curd','veg','dahi yogurt yoghurt raita','Smooth, thick dahi to have with parathas or whisk into raita, kadhi and lassi.',['Thick and smooth','For raita, kadhi and lassi','Resealable tub'],FRIDGE],
  [32,1,'Salted Butter','100 g',58,62,'Butter','veg','makhan makkhan','Creamy salted butter for hot toast, pav bhaji and parathas.',['Creamy and salted','Spreads easily when softened','100 g block'],FRIDGE],
  [33,1,'Plain Bagels','Pack of 2',70,85,'Bakery','veg','bread bun','Chewy plain bagels. Slice, toast and top with butter, paneer or egg.',['Chewy with a golden crust','Best sliced and toasted','Pack of two'],'Keep sealed and use by the date on the pack.'],
  [34,2,'Toor Dal','500 g',84,95,'Pulses','veg','arhar tur daal lentil sambar','Split toor dal for homestyle tadka dal and sambar.',['Cooks soft and creamy','For tadka dal and sambar','Rinse and soak before cooking'],COOL_DRY],
  [35,2,'Kabuli Chana','500 g',78,90,'Pulses','veg','chole chickpea chickpeas chhole','Large white chickpeas for chole, hummus and chaat.',['Large, even grains','Soak overnight before cooking','For chole and salads'],COOL_DRY],
  [36,2,'Rajma','500 g',86,99,'Pulses','veg','kidney beans razma','Red kidney beans for a slow-cooked bowl of rajma chawal.',['Deep red beans','Soak overnight and boil thoroughly','A Sunday lunch favourite'],COOL_DRY],
  [37,2,'White Sugar','1 kg',46,52,'Sugar','veg','cheeni chini shakkar','Fine white sugar crystals for chai, sweets and baking.',['Dissolves quickly','For tea, sweets and baking','1 kg pack'],COOL_DRY],
  [38,3,'Choco Chip Cookies','150 g',65,75,'Cookies','veg','chocolate biscuit biscuits','Golden cookies studded with chocolate chips. Have them with a glass of cold milk.',['Chocolate chips throughout','Crisp edges','A lunchbox treat'],COOL_DRY],
  [39,3,'Salted Crackers','150 g',40,48,'Crackers','veg','biscuit namkeen saltine','Light, flaky crackers with a touch of salt. Top with cheese or eat them plain.',['Light and flaky','Good with dips and cheese','Not sweet'],COOL_DRY],
  [40,3,'Seedless Raisins','200 g',89,110,'Dried fruit','veg','kishmish munakka dry fruit','Plump dark raisins for kheer, pulao, trail mixes and snacking.',['Naturally sweet','No seeds','For kheer, pulao and baking'],COOL_DRY],
  [41,3,'Namkeen Mixture','200 g',55,65,'Namkeen','veg','bhujia sev chivda farsan','A crunchy, spiced namkeen mix to pass around with evening chai.',['Crunchy and spiced','A chai-time classic','Good on bhel and chaat'],'Reseal tightly after opening to keep it crunchy.'],
  [42,4,'Roasted Coffee Beans','200 g',245,280,'Whole bean coffee','veg','kaapi coffee','Dark, aromatic roasted beans. Grind just before brewing for the fullest flavour.',['Whole beans, not ground','For filter, press or moka pot','Rich roasted aroma'],COOL_DRY],
  [43,4,'Green Tea','25 bags',99,125,'Tea bags','veg','hari chai','Light, grassy green tea in single-serve bags.',['25 tea bags','Steep for 2–3 minutes','Enjoy without milk'],COOL_DRY],
  [44,4,'Mango Drink','600 ml',38,40,'Fruit beverage','veg','aam mango juice','A sweet, pulpy mango drink that brings back summer afternoons.',['Mango flavour','Best served cold','Shake before opening'],FRIDGE],
  [45,4,'Packaged Drinking Water','1 L',20,20,'Drinking water','veg','pani paani mineral bottle','Sealed drinking water for travel, office and guests.',['Sealed bottle','Easy to carry','Recycle the bottle after use'],'Store away from direct sunlight and strong odours.'],
  [46,5,'Coriander Powder','100 g',34,40,'Ground spice','veg','dhaniya dhania','Mild, citrusy dhaniya powder that builds the base of most Indian gravies.',['Mild and fragrant','Thickens gravies','Fine grind'],COOL_DRY],
  [47,5,'Garam Masala','100 g',68,80,'Blended spice','veg','masala powder','A warming blend to stir in at the end of cooking curries, chole and rajma.',['Warm and aromatic','Add at the end of cooking','A pinch is enough'],COOL_DRY],
  [48,5,'Black Pepper','50 g',72,85,'Spice','veg','kali mirch','Bold, sharp kali mirch for eggs, soups, salads and kadha.',['Sharp and warming','For soups, eggs and salads','Sprinkle to finish a dish'],COOL_DRY],
  [49,5,'Iodised Salt','1 kg',24,28,'Salt','veg','namak','Free-flowing iodised salt for daily cooking.',['Contains added iodine','Free flowing','1 kg pack'],COOL_DRY],
  [50,6,'Mint Toothpaste','150 g',89,105,'Toothpaste',null,'dant manjan paste brush','A cool mint toothpaste for morning and night brushing.',['Fresh mint flavour','For daily use','Flip-top tube'],HOME],
  [51,6,'Neem Face Wash','100 ml',115,140,'Face wash',null,'facewash skin','A foaming neem face wash to rinse away dust and oil at the end of the day.',['With neem','Foams lightly','Avoid contact with eyes'],HOME],
  [52,6,'Coconut Hair Oil','200 ml',96,110,'Hair oil',null,'nariyal tel champi baal','Light coconut oil for a weekly champi or a few drops after washing.',['Coconut aroma','For hair massage','May solidify in winter'],'Store in a cool place. Warm the bottle gently if the oil sets.'],
  [53,6,'Body Lotion','200 ml',149,180,'Moisturiser',null,'cream skin moisturizer','A soft everyday lotion that helps with dry skin through the Delhi winter.',['Smooth, non-greasy feel','For daily use','For external use only'],HOME],
  [54,7,'Floor Cleaner','1 L',129,155,'Floor cleaner',null,'pocha phenyl mop','A fresh-smelling liquid for mopping tile, marble and stone floors.',['Dilute in a bucket of water','For tile, marble and stone','Fresh fragrance'],HOME],
  [55,7,'Glass Cleaner Spray','500 ml',95,110,'Glass cleaner',null,'sheesha window mirror colin','A trigger spray for mirrors, windows and glass tabletops.',['Easy trigger spray','Wipe with a dry cloth','For glass and mirrors'],HOME],
  [56,7,'Garbage Bags','30 bags',75,90,'Bin liners',null,'dustbin kachra bin bag','Medium bin liners for kitchen and bathroom dustbins.',['30 medium bags','Tear off one at a time','Fits most household bins'],'Keep away from children. Store dry.'],
  [57,7,'Aluminium Foil','9 m roll',85,99,'Kitchen wrap',null,'silver foil roti wrap paper','Kitchen foil to keep rotis soft and tiffins neat.',['Keeps food covered','9 metre roll','Do not use in a microwave'],'Store in a dry drawer.'],
  [66,8,'Baby Diaper Pants','20 pieces',249,299,'Diapers',null,'nappy nappies langot pampers','Soft pull-up diaper pants in size M, with a stretchy waistband for wriggly babies.',['Size M','Pull-up style','Check the weight range on the pack'],'Keep in a dry place. Reseal the pack after opening.'],
  [67,8,'Baby Wipes','72 wipes',99,125,'Wipes',null,'wet tissue','Soft, moist wipes for nappy changes and sticky hands.',['72 wipes in a pack','Soft on skin','Do not flush'],'Close the lid firmly so the wipes stay moist.'],
  [68,8,'Baby Shampoo','200 ml',145,170,'Baby bath',null,'hair wash bachcha','A mild shampoo for little heads and quick bath times.',['Mild lather','For regular use','For external use only'],HOME],
  [69,8,'Baby Powder','200 g',119,140,'Baby skin care',null,'talcum talc','A soft, lightly scented powder for after bath time.',['Light fragrance','Shake into your hand first','Keep away from the face'],HOME],
  [70,9,'Dog Food, Chicken & Rice','1.2 kg',329,380,'Dry dog food',null,'kutta puppy kibble pet','Crunchy dry food for adult dogs, with chicken and rice.',['For adult dogs','Dry kibble','Keep fresh water nearby'],COOL_DRY],
  [71,9,'Cat Food, Ocean Fish','1 kg',299,350,'Dry cat food',null,'billi kitten kibble pet','Small crunchy bites with an ocean fish flavour for adult cats.',['For adult cats','Small, easy bites','Keep fresh water nearby'],COOL_DRY],
  [72,9,'Dog Treat Biscuits','400 g',149,180,'Dog treats',null,'kutta snacks pet','Bone-shaped biscuits for training and good behaviour.',['Bone-shaped','Handy for training','A treat, not a full meal'],COOL_DRY],
  [73,9,'Pet Shampoo','200 ml',189,220,'Pet grooming',null,'dog cat bath kutta billi','A gentle shampoo for bath day at home.',['For pets only','Rinse thoroughly','Avoid eyes and ears'],HOME],
  [74,10,'Washable Bandages','20 strips',45,50,'First aid',null,'band aid bandaid plaster patti','Adhesive strips for small cuts and grazes.',['20 strips','Washable','Clean the wound before use'],'Store in a cool, dry place.'],
  [75,10,'Hand Sanitiser','200 ml',85,100,'Hand hygiene',null,'sanitizer','A quick-drying hand sanitiser for travel and the front door.',['No water needed','Flammable, keep away from flame','For external use only'],'Keep away from heat, flame and children.'],
  [76,10,'Face Masks','10 pieces',49,70,'Protective mask',null,'mask 3 ply','Three-layer disposable masks for dusty commutes and high-pollution days.',['3 ply','Single use','Pack of 10'],'Store dry and sealed.'],
  [77,10,'Absorbent Cotton Roll','100 g',58,65,'First aid',null,'rui cotton wool','A soft cotton roll for first aid and everyday care.',['Soft and absorbent','Tear off what you need','100 g roll'],'Store dry and sealed.']
];

// Extra pack sizes share the description and photo of their parent product.
const packs = [
  [58,1,'500 ml',35,35], [59,2,'5 kg',659,780], [60,10,'10 kg',435,495], [61,7,'2 L',355,410],
  [62,12,'500 g',239,280], [63,8,'12 pieces',92,110], [64,34,'1 kg',162,185], [65,5,'200 g',72,86]
];

const image = id => (id < 8 ? '/assets/item-' : '/media/item-') + id + '.webp';
const base = rows.map(([id, aisle, name, size, price, mrp, type, diet, keywords, description, highlights, storage]) => ({
  id, category: aisles[aisle][0], name, size, price, mrp, tint: aisles[aisle][1],
  image: image(id), categoryImage: '/assets/aisle-' + aisle + '.webp',
  type, diet, keywords, description, highlights, storage, parent: null
}));

export const products = [...base, ...packs.map(([id, parent, size, price, mrp]) => ({
  ...base.find(p => p.id === parent), id, size, price, mrp, parent
}))];

// Latitude and longitude of each store, in the same order. They set the delivery charge.
// Points marked approx. are the locality, not the door: replace them with the exact pin.
const positions = [
  [28.7071, 77.0834], [28.6885, 77.0710], [28.6820, 77.0576], [28.6571, 77.1417], [28.6457, 77.1220], // Rajouri Garden approx.
  [28.6467, 77.0227], [28.6695, 77.0559], [28.7158, 77.0743], [28.6964, 77.0578], [28.7454, 77.1043], // Pooth Kalan approx.
  [28.7078, 77.0686], [28.7472, 77.1981], [28.6338, 77.0486], [28.7246, 77.0588], [28.6823, 77.0297], // Rohini Sector 21, Rajiv Nagar approx.
  [28.6203, 77.0450], [28.6471, 77.0286], [28.7051, 77.2670], [28.6798, 77.0927], [28.6950, 77.0450], [28.8615, 77.0863] // all six approx.
];

// name, address, phone, landmark. Source: https://www.baniyaindia.com/our-stores.php (December 2026)
export const stores = [
  ['Budh Vihar','E-254-255, Main Kanjhawala Road, Krishan Vihar, Delhi 110086','8448187201','Main Kanjhawala Road'],
  ['Sultan Puri','Khasra No. 576, Abhimanyu Complex, Friends Enclave, Sultanpuri Road, Delhi 110086','8448187202','Abhimanyu Complex'],
  ['Nangloi','A-41/A, Rajendra Park, Main Rohtak Road, Nangloi, New Delhi 110041','8448187203','Rajendra Park'],
  ['Moti Nagar','Plot No. 31, DLF Industrial Area, Moti Nagar, New Delhi 110015','9311844277','Metro Pillar No. 313'],
  ['Rajouri Garden','C-33, Ground Floor, Block C, Rajouri Garden, Delhi 110027','8448997630','Rajouri Garden'],
  ['Chanchal Park','Kh. No. 7/22/1 & 7/22/2, Village Tilangpur Kotla, New Delhi 110041','8448187205','Village Tilangpur Kotla'],
  ['Kunwar Singh Nagar','Plot No. 5, 6, 7, 8, Block A-2, Kunwar Singh Nagar, Nangloi, New Delhi 110041','8448187207','Kunwar Singh Nagar'],
  ['Pooth Kalan','Plot No. 4, Khasra No. 48/A, Village Pooth, New Delhi 110086','8448187208','Village Pooth'],
  ['Kirari','Block L, Karan Singh Market, Prem Nagar II, New Delhi 110086','8448187209','Karan Singh Market'],
  ['Shahbad Daulatpur','Khasra No. 426, Ground Floor, Shahbad Daulatpur, New Delhi 110042','9311844276','Near Hanuman Mandir'],
  ['Rohini Sector 21','Karan Vihar Phase V, Sector 20-21 (Dividing Road), Rohini, Sultan Puri, Delhi','9311844279','Near City Palace'],
  ['Burari','Kh. No. 777, Ground Floor, Village Burari, Delhi 110084','9311844278','Opposite Vashishta Dharam Kanta'],
  ['Vikas Nagar','Plot No. 4, Maharani Enclave, Rajan Vihar, Uttam Nagar, Delhi','9717804433','Near Raghubir Singh Modern School'],
  ['Rajiv Nagar','Khasra No. 103/13, Kanjhawala Road, Rajiv Nagar, Delhi 110086','9717804455','Near Delhi Heritage School'],
  ['Mundka','Plot at Kh. No. 247, Mundka Industrial Area, Village Mundka, New Delhi 110041','8448997634','Near Mundka Metro Station'],
  ['Nawada','373, Ground and First Floor, Main Road, Uttam Nagar, Nawada, New Delhi 110059','8448997633','Nawada Metro Station, Pillar No. 725'],
  ['Chanchal Park 2','Plot No. 4, Kh. No. 10/5, Chanchal Park Bus Stand, Kotla Vihar Phase 2, Tilangpur Kotla, Delhi 110043','8448997635','Opposite CNG pump'],
  ['Bhajanpura','E-1, Ground Floor, Main Wazirabad Road, Chand Bagh, Bhajanpura, Delhi 110094','8448997636','Opposite petrol pump'],
  ['Paschim Vihar','487/35, Ground and First Floor, National Market, Peera Garhi, Paschim Vihar, Delhi 110087','8448997637','Near Govt. School, Aggarwal Sweets red light'],
  ['Agar Nagar, Kirari','Khasra No. 194, Main Mubarakpur Road, Inder Enclave, Prem Nagar, Delhi 110086','8448997631','Near Haridas Vatika'],
  ['Narela','House No. U-45, U-47 & U-48, Ground Floor, Railway Road, Narela, Delhi 110040','8448997639','Safiabad Chowk']
].map(([name, address, phone, landmark], id) => ({ id, name, address, phone, landmark, hours: '11 am–10 pm', lat: positions[id][0], lng: positions[id][1] }));

// Short addresses from the first version, replaced at startup only if nobody has edited them.
export const earlierAddresses = [
  'Main Kanjhawala Road, Krishan Vihar', 'Abhimanyu Complex, Friends Enclave', 'A-41/A, Rajendra Park, Main Rohtak Road',
  '31, DLF Industrial Area, Metro Pillar 313', 'C-33, Ground Floor, Block C'
];

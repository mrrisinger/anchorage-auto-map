/* ---------------- DATA ----------------
   Shared by index.html (map) and stats.html (summary stats).
   This is the ONLY file you need to touch to add shops or update
   ADAS calibration status. */
const places = [
// ---- AUTO BODY ----
{id:"classic-dowling", name:"Classic Collision – Dowling", cat:"body", chain:"classic", phone:"907-563-3344", addr:"1730 E Dowling Rd, Anchorage, AK 99507", site:"https://classiccollision.com/locations/classic-collision-midtown-anchorage/", lat:61.165802, lng:-149.8503134},
{id:"classic-homer", name:"Classic Collision – Homer Dr (Southside)", cat:"body", chain:"classic", phone:"907-565-4100", addr:"7700 Homer Dr, Anchorage, AK 99518", site:"https://classiccollision.com/locations/classic-collision-southside-anchorage/", lat:61.1508473, lng:-149.8577262},
{id:"classic-5th", name:"Classic Collision – 5th Ave", cat:"body", chain:"classic", phone:"907-646-5875", addr:"821 E 5th Ave, Anchorage, AK 99501", site:"https://classiccollision.com/locations/classic-collision-5th-ave/", lat:61.2177496, lng:-149.8686515},
{id:"classic-gambell802", name:"Classic Collision – Gambell (802)", cat:"body", chain:"classic", phone:"907-274-1078", addr:"802 Gambell St, Anchorage, AK 99501", site:"https://classiccollision.com/", lat:61.214466, lng:-149.8724105},
{id:"classic-sullivan", name:"Classic Collision – Sullivan Arena (1550 Gambell)", cat:"body", chain:"classic", phone:"907-272-9579", addr:"1550 Gambell St, Anchorage, AK 99501", site:"https://classiccollision.com/locations/classic-collision-sullivan-arena/", lat:61.2066575, lng:-149.8717026},
{id:"payless-collision", name:"Payless Collision", cat:"body", chain:null, phone:"907-261-8999", addr:"625 Gambell St, Anchorage, AK 99501", site:"https://paylessak.com/", lat:61.2162013, lng:-149.8701792},
{id:"a1-autobody", name:"A1 Auto Body", cat:"body", chain:null, phone:"907-868-8839", addr:"2361 Cinnabar Loop, Anchorage, AK 99507", site:"https://www.a1autobody.com/", lat:61.1481496, lng:-149.8375971},
{id:"lithia-autobody", name:"Lithia Auto Body Express", cat:"body", chain:null, phone:"907-561-6222", addr:"4904 Old Seward Hwy Ste 400, Anchorage, AK 99503", site:"https://www.lithiabodyshopak.com/", lat:61.1749836, lng:-149.8694682},
{id:"markels-collision", name:"Markel's Collision Center", cat:"body", chain:null, phone:"907-562-6255", addr:"2400 E 63rd Ave, Anchorage, AK 99507", site:null, lat:61.1632045, lng:-149.8373623},
{id:"ss-paint-body", name:"S&S Paint & Body", cat:"body", chain:null, phone:"907-344-7777", addr:"1326 E 74th Ave, Anchorage, AK 99518", site:"https://www.snspaintandautobody.com/", lat:61.153023, lng:-149.8574914},
{id:"chaz-south", name:"Chaz Limited Collision Express South", cat:"body", chain:"chaz", phone:"907-550-2500", addr:"6210 Old Seward Hwy, Anchorage, AK 99518", site:"https://www.chazltd.com/", lat:61.164171, lng:-149.8667878},
{id:"chaz-eagleriver", name:"Chaz Limited Collision Express Eagle River", cat:"body", chain:"chaz", phone:"907-615-2550", addr:"12621 Old Glenn Hwy, Eagle River, AK 99577", site:"https://www.chazltd.com/", lat:61.3345268, lng:-149.5634999},
{id:"tnt-bodyworks", name:"Street Custom – TNT Bodyworks", cat:"body", chain:null, phone:"907-522-1868", addr:"5550 Camelot Dr, Anchorage, AK 99504", site:null, lat:61.2202566, lng:-149.7763014},
{id:"glacier-autoworks", name:"Glacier Autoworks", cat:"body", chain:null, phone:"907-696-1226", addr:"17220 S Juanita Loop, Eagle River, AK 99577", site:null, lat:61.335569, lng:-149.561265},
{id:"dannys-body-paint", name:"Danny's Body & Paint", cat:"body", chain:null, phone:"907-522-7888", addr:"8900 King St, Anchorage, AK 99515", site:null, lat:61.1399154, lng:-149.8796539},
{id:"swickard-bodyshop", name:"Swickard Anchorage Body Shop", cat:"body", chain:null, phone:"907-279-9641", addr:"1300 E 5th Ave, Anchorage, AK 99501", site:"https://www.swickardanchorage.com/", lat:61.2170712, lng:-149.8574756},
{id:"denali-dent", name:"Denali Dent Repair, LLC", cat:"body", chain:null, phone:"907-268-8989", addr:"5650 Old Seward Hwy B, Anchorage, AK 99518", site:"https://www.denalidentrepair.com/", lat:61.1694753, lng:-149.8684748},
{id:"dent-dude", name:"Dent Dude", cat:"body", chain:null, phone:"907-350-8095", addr:"5941 Arctic Blvd, Anchorage, AK 99518", site:"https://thedentdude.com/", lat:61.1667547, lng:-149.89747},
{id:"dream-rides", name:"Dream Rides Auto Body Shop", cat:"body", chain:null, phone:"907-240-0022", addr:"4700 Gambell St Unit 103, Anchorage, AK 99503", site:null, lat:61.1779973, lng:-149.8717961},
{id:"salazar-autobody", name:"Salazar Autobody", cat:"body", chain:null, phone:"907-891-6557", addr:"5901 Arctic Blvd Unit L, Anchorage, AK 99518", site:null, lat:61.1671293, lng:-149.8970464},
{id:"precision-paint", name:"Precision Paint", cat:"body", chain:null, phone:"907-632-4523", addr:"5650 Old Seward Hwy A, Anchorage, AK 99518", site:null, lat:61.1694753, lng:-149.8684748},

// ---- GLASS ----
{id:"anchorage-autoglass", name:"Anchorage Auto Glass", cat:"glass", chain:null, phone:"907-903-3778", addr:"720 W 58th Ave Ste B, Anchorage, AK 99518", site:"https://www.akautoglass.com/", lat:61.1684093, lng:-149.8961606},
{id:"tims-autoglass", name:"Tim's Auto Glass", cat:"glass", chain:null, phone:"907-538-7679", addr:"1307 E 74th Ave #4, Anchorage, AK 99518", site:"https://timsautoglassak.com/", lat:61.1535357, lng:-149.8584545},
{id:"denali-autoglass", name:"Denali Auto Glass Replacement", cat:"glass", chain:null, phone:"907-306-4303", addr:"7560 Briarwood St, Anchorage, AK 99518", site:"https://anchorageautoglass.org/", lat:61.152461, lng:-149.860854},
{id:"todds-autoglass", name:"Todd's Auto Glass", cat:"glass", chain:null, phone:"907-854-5277", addr:"7821 King St #4, Anchorage, AK 99518", site:"https://www.toddsautoglass.com/", lat:61.1496658, lng:-149.877137},
{id:"speedy-brayton", name:"Speedy Glass – Brayton Dr", cat:"glass", chain:"speedy", phone:"907-272-1435", addr:"6511 Brayton Dr, Anchorage, AK 99507", site:"https://speedyglass.com/location/anchorage-brayton-dr/", lat:61.1617815, lng:-149.8545026},
{id:"speedy-4th", name:"Speedy Glass – 4th Ave", cat:"glass", chain:"speedy", phone:"907-274-5509", addr:"2351 E 4th Ave, Anchorage, AK 99501", site:"https://speedyglass.com/location/anchorage-east-fourth/", lat:61.2188234, lng:-149.8362894},
{id:"speedy-huffman", name:"Speedy Glass – Huffman Rd", cat:"glass", chain:"speedy", phone:"907-345-2343", addr:"1215 Huffman Rd, Anchorage, AK 99515", site:"https://speedyglass.com/location/anchorage-huffman/", lat:61.1097083, lng:-149.8598589},
{id:"speedy-eagleriver", name:"Speedy Glass – Eagle River", cat:"glass", chain:"speedy", phone:"907-694-7640", addr:"12108 Business Blvd, Eagle River, AK 99577", site:"https://speedyglass.com/location/eagle-river/", lat:61.3300399, lng:-149.5713465},
{id:"novus-glass", name:"NOVUS Glass of Anchorage", cat:"glass", chain:null, phone:"907-344-3672", addr:"8515 Corbin Dr, Anchorage, AK 99507", site:"https://www.novusglass.com/en-us/shop/anchorage/", lat:61.1434589, lng:-149.8494412},
{id:"badger-glass", name:"Badger Glass", cat:"glass", chain:null, phone:"907-522-3927", addr:"5611 Silverado Way Ste C, Anchorage, AK 99518", site:"https://badgerglassak.com/", lat:61.1699856, lng:-149.8873012},
{id:"safelite-oldseward", name:"Safelite AutoGlass – Old Seward", cat:"glass", chain:"safelite", phone:"907-331-3740", addr:"5650 Old Seward Hwy Ste D&E, Anchorage, AK 99518", site:"https://www.safelite.com/stores/anchorage-old-seward", lat:61.1693597, lng:-149.86851},
{id:"safelite-northernlights", name:"Safelite AutoGlass – Northern Lights", cat:"glass", chain:"safelite", phone:"907-312-5874", addr:"1650 W Northern Lights Blvd Ste 3, Anchorage, AK 99517", site:"https://www.safelite.com/stores/anchorage-northern-lights", lat:61.194338, lng:-149.9169415},
{id:"baltazars-tireshop", name:"Baltazar's Tire Shop / Alaska Auto Glass", cat:"glass", chain:null, phone:"907-332-3893", addr:"1435 Muldoon Rd, Anchorage, AK 99504", site:"https://www.baltazarstireshop.com/", lat:61.2078482, lng:-149.7324444},
{id:"mobile-autoglass", name:"Mobile Autoglass Services", cat:"glass", chain:null, phone:"907-215-6025", addr:"1147 E Dowling Rd, Anchorage, AK 99518", site:null, lat:61.167082, lng:-149.8607052},

// ---- DEALERSHIPS ----
{id:"kendall-toyota", name:"Kendall Toyota of Anchorage", cat:"dealer", chain:"kendall", phone:"907-313-6980", addr:"6930 Old Seward Hwy, Anchorage, AK 99518", site:"https://www.kendalltoyotaofanchorage.com/", lat:61.1577202, lng:-149.8663602},
{id:"continental-subaru", name:"Continental Subaru", cat:"dealer", chain:"continental", phone:"907-563-2277", addr:"4900 Old Seward Hwy, Anchorage, AK 99503", site:"https://www.continental-subaru.com/", lat:61.1757035, lng:-149.8690889},
{id:"continental-honda", name:"Continental Honda", cat:"dealer", chain:"continental", phone:"907-563-2277", addr:"5001 Old Seward Hwy, Anchorage, AK 99503", site:"https://www.continental-honda.com/", lat:61.1754254, lng:-149.8669156},
{id:"kendall-ford", name:"Kendall Ford of Anchorage", cat:"dealer", chain:"kendall", phone:"866-591-3517", addr:"1950 Gambell St, Anchorage, AK 99501", site:"https://www.kendallfordanchorage.com/", lat:61.2027163, lng:-149.8701743},
{id:"continental-mazda", name:"Continental Mazda", cat:"dealer", chain:"continental", phone:"907-563-2277", addr:"4800 Old Seward Hwy, Anchorage, AK 99503", site:"https://www.continental-mazda.com/", lat:61.177, lng:-149.869},
{id:"lithia-kia", name:"Lithia Kia of Anchorage", cat:"dealer", chain:null, phone:"907-202-9779", addr:"4434 Old Seward Hwy, Anchorage, AK 99503", site:"https://www.lithiakiaanchorage.com/", lat:61.1802858, lng:-149.8690101},
{id:"continental-nissan", name:"Continental Nissan of Anchorage", cat:"dealer", chain:"continental", phone:"907-563-2277", addr:"5115 Old Seward Hwy, Anchorage, AK 99503", site:"https://www.continental-nissan.com/", lat:61.1743011, lng:-149.8662522},
{id:"lithia-hyundai", name:"Lithia Hyundai of Anchorage", cat:"dealer", chain:null, phone:"907-202-9778", addr:"5400 Old Seward Hwy, Anchorage, AK 99518", site:"https://www.lithiahyundaianchorage.com/", lat:61.1718883, lng:-149.8695814},
{id:"mercedes-benz", name:"Mercedes-Benz of Anchorage", cat:"dealer", chain:null, phone:"907-265-7560", addr:"1000 E 6th Ave, Anchorage, AK 99501", site:"https://www.mbofanchorage.com/", lat:61.2162524, lng:-149.8642928},
{id:"bmw-anchorage", name:"BMW of Anchorage", cat:"dealer", chain:null, phone:"907-205-4754", addr:"730 E 5th Ave, Anchorage, AK 99501", site:"https://www.bmwofanchorage.com/", lat:61.2173979, lng:-149.8695348},
{id:"kendall-lexus", name:"Kendall Lexus of Alaska", cat:"dealer", chain:"kendall", phone:"855-981-5464", addr:"6930 Old Seward Hwy, Anchorage, AK 99518", site:"https://www.kendalllexusofalaska.com/", lat:61.1572, lng:-149.8657864},
{id:"audi-anchorage", name:"Audi Anchorage", cat:"dealer", chain:null, phone:"907-278-2834", addr:"6115 Old Seward Hwy, Anchorage, AK 99518", site:"https://www.audiofanchorage.com/", lat:61.1657926, lng:-149.8665003},
{id:"anchorage-cdjr", name:"Anchorage Chrysler Dodge Jeep Ram", cat:"dealer", chain:null, phone:"844-713-5270", addr:"2601 E 5th Ave, Anchorage, AK 99501", site:"https://www.anchoragechryslercenter.com/", lat:61.2177959, lng:-149.832575},
{id:"swickard-dealer", name:"Swickard Anchorage (Chevrolet/Buick/GMC)", cat:"dealer", chain:null, phone:"907-279-9641", addr:"1300 E 5th Ave, Anchorage, AK 99501", site:"https://www.swickardanchorage.com/", lat:61.2170712, lng:-149.8574756},
{id:"chevy-south", name:"Chevrolet of South Anchorage", cat:"dealer", chain:null, phone:"907-205-5569", addr:"9100 Old Seward Hwy, Anchorage, AK 99515", site:"https://www.anchoragechevrolet.com/", lat:61.1380846, lng:-149.8666732},
{id:"affordable-usedcars", name:"Affordable Used Cars", cat:"dealer", chain:null, phone:"907-274-2277", addr:"929 E 8th Ave, Anchorage, AK 99501", site:"https://affordableusedcarsanchorage.com/", lat:61.2147595, lng:-149.866064},
{id:"united-autosales", name:"United Auto Sales", cat:"dealer", chain:null, phone:"907-561-1718", addr:"6505 Old Seward Hwy, Anchorage, AK 99518", site:"https://www.akunitedauto.com/", lat:61.1614805, lng:-149.8634966},
{id:"payless-carsales", name:"Payless Car Sales", cat:"dealer", chain:null, phone:"907-677-2886", addr:"731 E 5th Ave, Anchorage, AK 99501", site:"https://www.paylesssales.com/", lat:61.2178588, lng:-149.8698433},
{id:"dependable-usedcars", name:"Dependable Used Cars", cat:"dealer", chain:null, phone:"907-344-4337", addr:"10100 Old Seward Hwy, Anchorage, AK 99515", site:"https://www.dependablecarsanchorageak.com/", lat:61.1287928, lng:-149.8649902},
{id:"kendall-usedsuperstore", name:"Kendall Used Superstore", cat:"dealer", chain:"kendall", phone:"907-290-3803", addr:"6930 Old Seward Hwy, Anchorage, AK 99518", site:"https://www.kendallusedsuperstore.com/", lat:61.1574083, lng:-149.8666081},
{id:"carway", name:"carway", cat:"dealer", chain:null, phone:"907-206-2277", addr:"6607 Old Seward Hwy, Anchorage, AK 99518", site:"https://www.carwayak.com/", lat:61.1606025, lng:-149.8631896},
{id:"patriot-autosales", name:"Patriot Auto Sales", cat:"dealer", chain:null, phone:"907-891-0281", addr:"5740 Old Seward Hwy, Anchorage, AK 99518", site:"https://www.patriotautobrokers.com/", lat:61.1684055, lng:-149.8692441},
{id:"vitos-autosales", name:"Vito's Auto Sales", cat:"dealer", chain:null, phone:"907-277-3336", addr:"149 Muldoon Rd, Anchorage, AK 99504", site:"https://www.vitosautosalesak.com/", lat:61.2234628, lng:-149.7324847},
{id:"alaska-statewide", name:"Alaska Statewide Auto Sales", cat:"dealer", chain:null, phone:"907-903-5439", addr:"9004 Hartzell Rd, Anchorage, AK 99507", site:"https://akstatewideautosales.com/", lat:61.1390671, lng:-149.8479987},
{id:"lybergers", name:"Lyberger's Car & Truck Sales", cat:"dealer", chain:null, phone:"907-349-3343", addr:"9530 Old Seward Hwy, Anchorage, AK 99515", site:"https://www.lybergersak.com/", lat:61.1341406, lng:-149.8654472},
{id:"downtown-autosales", name:"Downtown Auto Sales", cat:"dealer", chain:null, phone:"907-280-8181", addr:"636 Ingra St, Anchorage, AK 99501", site:null, lat:61.215862, lng:-149.867263},
{id:"national-autosales", name:"National Auto Sales", cat:"dealer", chain:null, phone:"907-231-7971", addr:"719 E 11th Ave, Anchorage, AK 99501", site:"https://alaskanationalauto.com/", lat:61.2119184, lng:-149.8700113},
{id:"delta-carconnection", name:"Delta Car Connection", cat:"dealer", chain:null, phone:"907-563-3353", addr:"1941 E Dowling Rd, Anchorage, AK 99507", site:"https://www.deltacarconnection.com/", lat:61.166676, lng:-149.8474962},

// ---- GENERAL AUTO REPAIR ----
{id:"eagle-river-automotive", name:"Eagle River Automotive", cat:"general", chain:null, phone:"907-694-4999", addr:"16907 Hanson Dr, Eagle River, AK 99577", site:"https://eagleriverautomotive.com/", lat:61.3279215, lng:-149.5672966},
{id:"frontier-service-automotive", name:"Frontier Service Automotive", cat:"general", chain:null, phone:"907-696-7827", addr:"12007 Spring Brook Dr, Eagle River, AK 99577", site:null, lat:61.3315014, lng:-149.5540525},
{id:"sp-certified-carcare", name:"S&P Certified Car Care", cat:"general", chain:null, phone:"907-696-6951", addr:"12711 Old Glenn Hwy, Eagle River, AK 99577", site:"https://spcertifiedcarcare.com/", lat:61.3352338, lng:-149.5635541},
{id:"general-parts-service", name:"General Parts & Service", cat:"general", chain:null, phone:"907-278-1914", addr:"2200 Spar Ave, Anchorage, AK 99501", site:null, lat:61.222386, lng:-149.841303},
{id:"deans-automotive", name:"Dean's Automotive Service Center", cat:"general", chain:null, phone:"907-276-5731", addr:"1131 E 7th Ave, Anchorage, AK 99501", site:null, lat:61.215671, lng:-149.8621142},
{id:"specialty-truck-auto", name:"Specialty Truck & Auto", cat:"general", chain:null, phone:"907-349-1637", addr:"8225 Hartzell Rd, Anchorage, AK 99507", site:"http://www.specialtytruckandauto.com/", lat:61.1462857, lng:-149.848922},
{id:"bigos-automotive", name:"Big O's Automotive", cat:"general", chain:null, phone:"907-272-5461", addr:"2401 E 4th Ave, Anchorage, AK 99501", site:"https://www.bigoauto.com/", lat:61.218607, lng:-149.836426},
{id:"apex-auto-service", name:"Apex Auto Service", cat:"general", chain:null, phone:"907-332-2739", addr:"8050 King St, Anchorage, AK 99518", site:"https://apexautoak.com/", lat:61.1476663, lng:-149.878104},
{id:"arctic-import-repair", name:"Arctic Import Repair", cat:"general", chain:null, phone:"907-277-3399", addr:"512 W International Airport Rd, Anchorage, AK 99518", site:"https://www.arcticimport.com/", lat:61.17355, lng:-149.8908838},
{id:"jsun-auto-repair", name:"J-Sun Auto Repair", cat:"general", chain:null, phone:"907-727-1209", addr:"701 W Potter Dr, Anchorage, AK 99518", site:null, lat:61.170981, lng:-149.895855},
{id:"aa-theshop-anchorage", name:"A&A The Shop – Anchorage", cat:"general", chain:null, phone:"907-562-3919", addr:"4617 Old Seward Hwy, Anchorage, AK 99503", site:"https://aatheshop.com/", lat:61.1789927, lng:-149.8682933},
{id:"pioneer-automotive", name:"Pioneer Automotive", cat:"general", chain:null, phone:"907-277-0723", addr:"1304 Airport Heights Dr, Anchorage, AK 99508", site:"https://www.pioneerautomotive-ak.com/", lat:61.2095575, lng:-149.8234869},
{id:"aa-theshop-eagleriver", name:"A&A The Shop – Eagle River", cat:"general", chain:null, phone:"907-696-2096", addr:"11135 Ashley Park Ln, Eagle River, AK 99577", site:"https://aatheshop.com/locations/eagle-river/", lat:61.3211127, lng:-149.5680246},
{id:"midas-eagleriver", name:"Midas – Eagle River", cat:"general", chain:null, phone:"907-290-5511", addr:"12450 Old Glenn Hwy, Eagle River, AK 99577", site:"https://www.midas.com/store/ak/eagle-river/12450-old-glenn-highway-99577?shopnum=6997", lat:61.3328326, lng:-149.5651851}
];

/* ---------------- ADAS CALIBRATION STATUS ----------------
   This is the ONLY block you need to touch as you make calls.
   Add one line per confirmed location: "id": "in-house" or "id": "sublet".
   Anything not listed here shows as "unconfirmed" automatically.
   Find the id in the DATA block above (first field on each line).
   Example:
     "todds-autoglass": "in-house",
     "speedy-brayton": "sublet",
------------------------------------------------------------- */
const ADAS_STATUS = {
  // "place-id": "in-house",
  // "place-id": "sublet",
  "payless-collision": "sublet",
  "payless-carsales": "sublet",
  "todds-autoglass": "in-house",
  "tims-autoglass": "in-house",
  "speedy-brayton": "in-house",
  "speedy-4th": "in-house",
  "safelite-oldseward": "in-house",
  "safelite-northernlights": "in-house",
  "badger-glass": "in-house",
  "anchorage-autoglass": "in-house",
  "speedy-huffman": "in-house",
  "dent-dude": "sublet",
  "glacier-autoworks": "sublet",
  "chaz-eagleriver": "sublet",
  "eagle-river-automotive": "sublet",
  "frontier-service-automotive": "sublet",
  "sp-certified-carcare": "sublet",
};

const CAT_LABEL = {body:"Auto Body / Collision", glass:"Windshield / Glass", dealer:"Dealership", general:"General Auto Repair"};
const CAT_COLOR = {body:'#e0703a', glass:'#4fa8d8', dealer:'#4f9d6c', general:'#a878d8'};
const CHAIN_LABEL = {
  classic:"Classic Collision", chaz:"Chaz Limited Collision Express",
  speedy:"Speedy Glass", safelite:"Safelite AutoGlass",
  continental:"Continental Auto Group", kendall:"Kendall Auto Group"
};
const ADAS_LABEL = {'in-house':'ADAS: In-house', 'sublet':'ADAS: Sublets', 'unconfirmed':'ADAS: Unconfirmed'};
const ADAS_COLOR = {'in-house':'#39d98a', 'sublet':'#f2a93b', 'unconfirmed':'#8fa3ac'};

/* Every place gets a resolved .adas status as soon as this file loads,
   so any page can read p.adas without re-deriving it. */
places.forEach(p=>{ p.adas = ADAS_STATUS[p.id] || 'unconfirmed'; });

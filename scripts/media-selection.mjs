// Curated media from the client's source folder (docs/), renamed for search and described for alt text.
// `project` links a picture to a case study slug; `suburb` feeds captions and area pages.

const ROOT = 'docs/Innertech Website 2026 /Website Photos And Videos/Proyect Photos';
const NEW = `${ROOT}/New Photos`;
const OLD = `${ROOT}/Old website photos`;

export const photos = [
  // Kohimarama — 6 Hopkins Crescent
  { id: 'kohimarama-sliding-gate', src: `${NEW}/6 Hopkins Crescent /Innertech Gate Fabrication 6 Hopkins Crescent Kohimarama Mission Bay2.jpeg`, project: 'kohimarama-hopkins-crescent', suburb: 'Kohimarama', alt: 'Black aluminium sliding gate with vertical slats at a Kohimarama home' },
  { id: 'kohimarama-gate-closed', src: `${NEW}/6 Hopkins Crescent /Innertech Gate Fabrication 6 Hopkins Crescent Kohimarama Mission Bay4.jpeg`, project: 'kohimarama-hopkins-crescent', suburb: 'Kohimarama', alt: 'Closed black slatted driveway gate beside a new lawn in Kohimarama' },
  { id: 'kohimarama-gate-motor', src: `${NEW}/6 Hopkins Crescent /Innertech Gate Fabrication 6 Hopkins Crescent Kohimarama Mission Bay7.jpeg`, project: 'kohimarama-hopkins-crescent', suburb: 'Kohimarama', alt: 'Sliding gate motor installed on its plinth beside the gate track' },
  { id: 'kohimarama-driveway', src: `${NEW}/6 Hopkins Crescent /Innertech Gate Fabrication 6 Hopkins Crescent Kohimarama Mission Bay6.jpeg`, project: 'kohimarama-hopkins-crescent', suburb: 'Kohimarama', alt: 'Driveway view of an automated black gate and modern house in Kohimarama' },

  // Epsom — Manukau Road
  { id: 'epsom-sliding-gate', src: `${NEW}/539 Manukau Rd, Epsom/Innertech Gate fabrication and automation Manukau Epsom Auckland 1.jpeg`, project: 'epsom-manukau-road', suburb: 'Epsom', alt: 'Bronze aluminium sliding gate between stone walls on Manukau Road, Epsom' },
  { id: 'epsom-gate-detail', src: `${NEW}/539 Manukau Rd, Epsom/Innertech Gate fabrication and automation Manukau Epsom Auckland 5.jpeg`, project: 'epsom-manukau-road', suburb: 'Epsom', alt: 'Automated bronze sliding gate closing across a driveway in Epsom' },
  { id: 'epsom-gate-letterboxes', src: `${NEW}/539 Manukau Rd, Epsom/Innertech Gate fabrication and automation Manukau Epsom Auckland 7.jpeg`, project: 'epsom-manukau-road', suburb: 'Epsom', alt: 'Sliding gate beside a stone wall with letterboxes on Manukau Road' },

  // Bombay — Paparata Road
  { id: 'bombay-swing-gate', src: `${NEW}/273 Paparata Road Bombay/273 Paparata Road Bombay5.jpeg`, project: 'bombay-paparata-road', suburb: 'Bombay', alt: 'Black arched swing gate between white posts on a rural Bombay driveway' },
  { id: 'bombay-gate-autumn', src: `${NEW}/273 Paparata Road Bombay/273 Paparata Road Bombay2.jpeg`, project: 'bombay-paparata-road', suburb: 'Bombay', alt: 'Automated rural swing gate under autumn trees in Bombay' },
  { id: 'bombay-gate-wide', src: `${NEW}/273 Paparata Road Bombay/273 Paparata Road Bombay7.jpeg`, project: 'bombay-paparata-road', suburb: 'Bombay', alt: 'Wide view of a black rural swing gate and post-and-rail fence' },

  // Everglade Primary School
  { id: 'everglade-school-gate', src: `${NEW}/Everglade Primary School/Innertech Everglade Gate Automation PS Project Auckland-12.jpeg`, project: 'everglade-primary-school', suburb: 'Manurewa', alt: 'Automated sliding gate at Everglade Primary School at sunrise' },
  { id: 'everglade-school-carpark', src: `${NEW}/Everglade Primary School/Innertech Everglade Gate Automation PS Project Auckland-15.jpeg`, project: 'everglade-primary-school', suburb: 'Manurewa', alt: 'School car park gate open on a clear morning at Everglade Primary School' },
  { id: 'everglade-gate-fabrication', src: `${NEW}/Everglade Primary School/Innertech Everglade Gate Automation PS Project Auckland-10.jpeg`, project: 'everglade-primary-school', suburb: 'Manurewa', alt: 'Galvanised gate frame being built in the fabrication workshop' },
  { id: 'everglade-gate-motor', src: `${NEW}/Everglade Primary School/Innertech Everglade Gate Automation PS Project Auckland-6.jpeg`, project: 'everglade-primary-school', suburb: 'Manurewa', alt: 'Green sliding gate with its motor at the school boundary' },
  { id: 'everglade-pedestrian-gate', src: `${NEW}/Everglade Primary School/Innertech Everglade Gate Automation PS Project Auckland-8.jpeg`, project: 'everglade-primary-school', suburb: 'Manurewa', alt: 'Black pedestrian gate and timber screen at the school entrance' },

  // Mangere — Hancocks, Tidal Road
  { id: 'mangere-pedestrian-gate', src: `${NEW}/Hancocks Tidal Rd/Innertech Gate fabrication and automation Mangare Auckland 1.webp`, project: 'mangere-tidal-road', suburb: 'Māngere', alt: 'Black security pedestrian gates set in a timber-clad entry in Māngere' },

  // Freemans Bay — Franklin Mews
  { id: 'freemans-bay-control-board', src: `${NEW}/Ice Security - Automation 115 Franklin Road (Franklin Mews)/Franklin Road, Freemans Bay3.jpeg`, project: 'freemans-bay-franklin-mews', suburb: 'Freemans Bay', alt: 'Gate motor control board being wired during an automation upgrade' },
  { id: 'freemans-bay-gate-wheel', src: `${NEW}/Ice Security - Automation 115 Franklin Road (Franklin Mews)/Franklin Road, Freemans Bay1.jpeg`, project: 'freemans-bay-franklin-mews', suburb: 'Freemans Bay', alt: 'Close view of a sliding gate wheel running on its track' },

  // Earlier work
  { id: 'slatted-gate-sea-view', src: `${OLD}/IMG_2293.jpeg`, suburb: 'Auckland', alt: 'Black slatted gate opening onto a driveway with a view to the sea' },
  { id: 'slatted-gate-coastal-home', src: `${OLD}/IMG_2297.jpeg`, suburb: 'Auckland', alt: 'Black horizontal-slat sliding gate at a coastal Auckland home' },
  { id: 'slatted-gate-landscaped', src: `${OLD}/IMG_2300.jpeg`, suburb: 'Auckland', alt: 'Low black slatted gate and fence across a landscaped driveway' },
  { id: 'slatted-gate-modern-home', src: `${OLD}/IMG_2301.jpeg`, suburb: 'Auckland', alt: 'Automated black slatted sliding gate in front of a modern home' },
  { id: 'horizontal-slat-gate', src: `${OLD}/IMG_0394.jpeg`, suburb: 'Auckland', alt: 'Black horizontal-slat sliding gate across a concrete driveway' },
  { id: 'apartment-pedestrian-gate', src: `${OLD}/IMG_0839.jpeg`, suburb: 'Auckland', alt: 'Pedestrian gate with access control at an apartment building' },
  { id: 'townhouse-sliding-gate', src: `${OLD}/IMG_0919.jpeg`, suburb: 'Auckland', alt: 'Dark slatted sliding gate in front of a townhouse garage' },
  { id: 'modern-house-gate', src: `${OLD}/IMG_6783.jpg`, suburb: 'Auckland', alt: 'Slatted gate and fence below a contemporary black-clad house' },
  { id: 'white-double-swing-gate', src: `${OLD}/47.jpg`, suburb: 'Auckland', alt: 'White double swing gates with arched tops on a brick driveway' },
  { id: 'white-sliding-gate', src: `${OLD}/unnamed-3.jpg`, suburb: 'Auckland', alt: 'White picket-style sliding gate with its motor on a new driveway' },
  { id: 'papakura-gate', src: `${OLD}/Papakura.jpg`, suburb: 'Papakura', alt: 'Long black slatted sliding gate in front of a brick home in Papakura' },
  { id: 'video-intercom-keypad', src: `${OLD}/IMG_0417.jpeg`, suburb: 'Auckland', alt: 'Video intercom with keypad mounted on a gate pillar' },
  { id: 'intercom-panel', src: `${OLD}/image.jpeg.jpg`, suburb: 'Auckland', alt: 'Video intercom and keypad set into a rendered gate post' },
  { id: 'keypad-remotes', src: `${OLD}/38.a.jpg`, suburb: 'Auckland', alt: 'Gate keypad and remote controls laid out before programming' }
];

export const videos = [
  { id: 'remuera-aluminium-stock', src: `${NEW}/John Gilbert - 10 Burwood Crescent, Remuera/Innertech Gate fabrication and automation Remuera Auckland-1.MOV`, project: 'remuera-burwood-crescent', suburb: 'Remuera', alt: 'Aluminium lengths racked and ready for fabricating a Remuera gate' },
  { id: 'remuera-gate-frames', src: `${NEW}/John Gilbert - 10 Burwood Crescent, Remuera/Innertech Gate fabrication and automation Remuera Auckland.MOV`, project: 'remuera-burwood-crescent', suburb: 'Remuera', alt: 'Powder-coated gate frames stacked for delivery to a Remuera site' }
];

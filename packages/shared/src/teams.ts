/**
 * The FBS: 138 teams by ESPN's abbreviations and ids, in their 2026 conferences (ESPN's
 * standings). A school is the name ("Ohio State"); the mascot is kept for matching video titles.
 * Regenerate from ESPN's standings when conferences change (realignment comes every summer).
 */
export type Conference = 'ACC' | 'American' | 'Big 12' | 'Big Ten' | 'Conference USA' | 'Independent' | 'MAC' | 'Mountain West' | 'Pac-12' | 'SEC' | 'Sun Belt';

export const CONFERENCES: readonly Conference[] = ['ACC', 'American', 'Big 12', 'Big Ten', 'Conference USA', 'Independent', 'MAC', 'Mountain West', 'Pac-12', 'SEC', 'Sun Belt'];

export interface Team {
  abbr: string;
  espnId: string;
  /** Empty: the school is the name. */
  city: string;
  /** The school: "Ohio State", "Miami (OH)". */
  name: string;
  mascot: string;
  conf: Conference;
  /** Every other way the team is written, for matching video titles ("Ohio State Buckeyes"). */
  aliases: string[];
  market: string;
}

const t = (abbr: string, espnId: string, school: string, mascot: string, conf: Conference, aliases: string[] = []): Team => ({
  abbr,
  espnId,
  city: '',
  name: school,
  mascot,
  conf,
  aliases,
  market: '',
});

export const TEAMS: readonly Team[] = [
  t('AFA', '2005', 'Air Force', 'Falcons', 'Mountain West', ['Air Force Falcons']),
  t('AKR', '2006', 'Akron', 'Zips', 'MAC', ['Akron Zips']),
  t('ALA', '333', 'Alabama', 'Crimson Tide', 'SEC', ['Alabama Crimson Tide']),
  t('APP', '2026', 'App State', 'Mountaineers', 'Sun Belt', ['App State Mountaineers']),
  t('ARIZ', '12', 'Arizona', 'Wildcats', 'Big 12', ['Arizona Wildcats']),
  t('ASU', '9', 'Arizona State', 'Sun Devils', 'Big 12', ['Arizona St', 'Arizona State Sun Devils']),
  t('ARK', '8', 'Arkansas', 'Razorbacks', 'SEC', ['Arkansas Razorbacks']),
  t('ARST', '2032', 'Arkansas State', 'Red Wolves', 'Sun Belt', ['Arkansas St', 'Arkansas State Red Wolves']),
  t('ARMY', '349', 'Army', 'Black Knights', 'American', ['Army Black Knights']),
  t('AUB', '2', 'Auburn', 'Tigers', 'SEC', ['Auburn Tigers']),
  t('BYU', '252', 'BYU', 'Cougars', 'Big 12', ['BYU Cougars']),
  t('BALL', '2050', 'Ball State', 'Cardinals', 'MAC', ['Ball State Cardinals']),
  t('BAY', '239', 'Baylor', 'Bears', 'Big 12', ['Baylor Bears']),
  t('BOIS', '68', 'Boise State', 'Broncos', 'Pac-12', ['Boise St', 'Boise State Broncos']),
  t('BC', '103', 'Boston College', 'Eagles', 'ACC', ['Boston College Eagles']),
  t('BGSU', '189', 'Bowling Green', 'Falcons', 'MAC', ['Bowling Green Falcons']),
  t('BUFF', '2084', 'Buffalo', 'Bulls', 'MAC', ['Buffalo Bulls']),
  t('CAL', '25', 'California', 'Golden Bears', 'ACC', ['California Golden Bears']),
  t('CMU', '2117', 'Central Michigan', 'Chippewas', 'MAC', ['C Michigan', 'Central Michigan Chippewas']),
  t('CLT', '2429', 'Charlotte', '49ers', 'American', ['Charlotte 49ers']),
  t('CIN', '2132', 'Cincinnati', 'Bearcats', 'Big 12', ['Cincinnati Bearcats']),
  t('CLEM', '228', 'Clemson', 'Tigers', 'ACC', ['Clemson Tigers']),
  t('CCU', '324', 'Coastal Carolina', 'Chanticleers', 'Sun Belt', ['Coastal', 'Coastal Carolina Chanticleers']),
  t('COLO', '38', 'Colorado', 'Buffaloes', 'Big 12', ['Colorado Buffaloes']),
  t('CSU', '36', 'Colorado State', 'Rams', 'Pac-12', ['Colorado St', 'Colorado State Rams']),
  t('DEL', '48', 'Delaware', 'Blue Hens', 'Conference USA', ['Delaware Blue Hens']),
  t('DUKE', '150', 'Duke', 'Blue Devils', 'ACC', ['Duke Blue Devils']),
  t('ECU', '151', 'East Carolina', 'Pirates', 'American', ['East Carolina Pirates']),
  t('EMU', '2199', 'Eastern Michigan', 'Eagles', 'MAC', ['E Michigan', 'Eastern Michigan Eagles']),
  t('FLA', '57', 'Florida', 'Gators', 'SEC', ['Florida Gators']),
  t('FAU', '2226', 'Florida Atlantic', 'Owls', 'American', ['FAU', 'Florida Atlantic Owls']),
  t('FIU', '2229', 'Florida International', 'Panthers', 'Conference USA', ['FIU', 'Florida International Panthers']),
  t('FSU', '52', 'Florida State', 'Seminoles', 'ACC', ['Florida St', 'Florida State Seminoles']),
  t('FRES', '278', 'Fresno State', 'Bulldogs', 'Pac-12', ['Fresno St', 'Fresno State Bulldogs']),
  t('UGA', '61', 'Georgia', 'Bulldogs', 'SEC', ['Georgia Bulldogs']),
  t('GASO', '290', 'Georgia Southern', 'Eagles', 'Sun Belt', ['GA Southern', 'Georgia Southern Eagles']),
  t('GAST', '2247', 'Georgia State', 'Panthers', 'Sun Belt', ['Georgia St', 'Georgia State Panthers']),
  t('GT', '59', 'Georgia Tech', 'Yellow Jackets', 'ACC', ['Georgia Tech Yellow Jackets']),
  t('HAW', '62', 'Hawai\'i', 'Rainbow Warriors', 'Mountain West', ['Hawai\'i Rainbow Warriors']),
  t('HOU', '248', 'Houston', 'Cougars', 'Big 12', ['Houston Cougars']),
  t('ILL', '356', 'Illinois', 'Fighting Illini', 'Big Ten', ['Illinois Fighting Illini']),
  t('IU', '84', 'Indiana', 'Hoosiers', 'Big Ten', ['Indiana Hoosiers']),
  t('IOWA', '2294', 'Iowa', 'Hawkeyes', 'Big Ten', ['Iowa Hawkeyes']),
  t('ISU', '66', 'Iowa State', 'Cyclones', 'Big 12', ['Iowa State Cyclones']),
  t('JXST', '55', 'Jacksonville State', 'Gamecocks', 'Conference USA', ['Jacksonville State Gamecocks', 'Jax State']),
  t('JMU', '256', 'James Madison', 'Dukes', 'Sun Belt', ['James Madison Dukes']),
  t('KU', '2305', 'Kansas', 'Jayhawks', 'Big 12', ['Kansas Jayhawks']),
  t('KSU', '2306', 'Kansas State', 'Wildcats', 'Big 12', ['Kansas St', 'Kansas State Wildcats']),
  t('KENN', '338', 'Kennesaw State', 'Owls', 'Conference USA', ['Kennesaw St', 'Kennesaw State Owls']),
  t('KENT', '2309', 'Kent State', 'Golden Flashes', 'MAC', ['Kent State Golden Flashes']),
  t('UK', '96', 'Kentucky', 'Wildcats', 'SEC', ['Kentucky Wildcats']),
  t('LSU', '99', 'LSU', 'Tigers', 'SEC', ['LSU Tigers']),
  t('LIB', '2335', 'Liberty', 'Flames', 'Conference USA', ['Liberty Flames']),
  t('UL', '309', 'Louisiana', 'Ragin\' Cajuns', 'Sun Belt', ['Louisiana Ragin\' Cajuns']),
  t('LT', '2348', 'Louisiana Tech', 'Bulldogs', 'Sun Belt', ['Louisiana Tech Bulldogs']),
  t('LOU', '97', 'Louisville', 'Cardinals', 'ACC', ['Louisville Cardinals']),
  t('MRSH', '276', 'Marshall', 'Thundering Herd', 'Sun Belt', ['Marshall Thundering Herd']),
  t('MD', '120', 'Maryland', 'Terrapins', 'Big Ten', ['Maryland Terrapins']),
  t('MASS', '113', 'Massachusetts', 'Minutemen', 'MAC', ['Massachusetts Minutemen', 'UMass']),
  t('MEM', '235', 'Memphis', 'Tigers', 'American', ['Memphis Tigers']),
  t('MIA', '2390', 'Miami', 'Hurricanes', 'ACC', ['Miami Hurricanes']),
  t('M-OH', '193', 'Miami (OH)', 'RedHawks', 'MAC', ['Miami (OH) RedHawks', 'Miami OH']),
  t('MICH', '130', 'Michigan', 'Wolverines', 'Big Ten', ['Michigan Wolverines']),
  t('MSU', '127', 'Michigan State', 'Spartans', 'Big Ten', ['Michigan St', 'Michigan State Spartans']),
  t('MTSU', '2393', 'Middle Tennessee', 'Blue Raiders', 'Conference USA', ['MTSU', 'Middle Tennessee Blue Raiders']),
  t('MINN', '135', 'Minnesota', 'Golden Gophers', 'Big Ten', ['Minnesota Golden Gophers']),
  t('MSST', '344', 'Mississippi State', 'Bulldogs', 'SEC', ['Mississippi St', 'Mississippi State Bulldogs']),
  t('MIZ', '142', 'Missouri', 'Tigers', 'SEC', ['Missouri Tigers']),
  t('MOST', '2623', 'Missouri State', 'Bears', 'Conference USA', ['Missouri St', 'Missouri State Bears']),
  t('NCSU', '152', 'NC State', 'Wolfpack', 'ACC', ['NC State Wolfpack']),
  t('NAVY', '2426', 'Navy', 'Midshipmen', 'American', ['Navy Midshipmen']),
  t('NEB', '158', 'Nebraska', 'Cornhuskers', 'Big Ten', ['Nebraska Cornhuskers']),
  t('NEV', '2440', 'Nevada', 'Wolf Pack', 'Mountain West', ['Nevada Wolf Pack']),
  t('UNM', '167', 'New Mexico', 'Lobos', 'Mountain West', ['New Mexico Lobos']),
  t('NMSU', '166', 'New Mexico State', 'Aggies', 'Conference USA', ['New Mexico St', 'New Mexico State Aggies']),
  t('UNC', '153', 'North Carolina', 'Tar Heels', 'ACC', ['North Carolina Tar Heels']),
  t('NDSU', '2449', 'North Dakota State', 'Bison', 'Mountain West', ['N Dakota St', 'North Dakota State Bison']),
  t('UNT', '249', 'North Texas', 'Mean Green', 'American', ['North Texas Mean Green']),
  t('NIU', '2459', 'Northern Illinois', 'Huskies', 'Mountain West', ['N Illinois', 'Northern Illinois Huskies']),
  t('NU', '77', 'Northwestern', 'Wildcats', 'Big Ten', ['Northwestern Wildcats']),
  t('ND', '87', 'Notre Dame', 'Fighting Irish', 'Independent', ['Notre Dame Fighting Irish']),
  t('OHIO', '195', 'Ohio', 'Bobcats', 'MAC', ['Ohio Bobcats']),
  t('OSU', '194', 'Ohio State', 'Buckeyes', 'Big Ten', ['Ohio State Buckeyes']),
  t('OU', '201', 'Oklahoma', 'Sooners', 'SEC', ['Oklahoma Sooners']),
  t('OKST', '197', 'Oklahoma State', 'Cowboys', 'Big 12', ['Oklahoma St', 'Oklahoma State Cowboys']),
  t('ODU', '295', 'Old Dominion', 'Monarchs', 'Sun Belt', ['Old Dominion Monarchs']),
  t('MISS', '145', 'Ole Miss', 'Rebels', 'SEC', ['Ole Miss Rebels']),
  t('ORE', '2483', 'Oregon', 'Ducks', 'Big Ten', ['Oregon Ducks']),
  t('ORST', '204', 'Oregon State', 'Beavers', 'Pac-12', ['Oregon St', 'Oregon State Beavers']),
  t('PSU', '213', 'Penn State', 'Nittany Lions', 'Big Ten', ['Penn State Nittany Lions']),
  t('PITT', '221', 'Pittsburgh', 'Panthers', 'ACC', ['Pitt', 'Pittsburgh Panthers']),
  t('PUR', '2509', 'Purdue', 'Boilermakers', 'Big Ten', ['Purdue Boilermakers']),
  t('RICE', '242', 'Rice', 'Owls', 'American', ['Rice Owls']),
  t('RUTG', '164', 'Rutgers', 'Scarlet Knights', 'Big Ten', ['Rutgers Scarlet Knights']),
  t('SMU', '2567', 'SMU', 'Mustangs', 'ACC', ['SMU Mustangs']),
  t('SAC', '16', 'Sacramento State', 'Hornets', 'MAC', ['Sacramento St', 'Sacramento State Hornets']),
  t('SHSU', '2534', 'Sam Houston', 'Bearkats', 'Conference USA', ['Sam Houston Bearkats']),
  t('SDSU', '21', 'San Diego State', 'Aztecs', 'Pac-12', ['San Diego St', 'San Diego State Aztecs']),
  t('SJSU', '23', 'San José State', 'Spartans', 'Mountain West', ['San José St', 'San José State Spartans']),
  t('USA', '6', 'South Alabama', 'Jaguars', 'Sun Belt', ['South Alabama Jaguars']),
  t('SC', '2579', 'South Carolina', 'Gamecocks', 'SEC', ['South Carolina Gamecocks']),
  t('USF', '58', 'South Florida', 'Bulls', 'American', ['South Florida Bulls']),
  t('USM', '2572', 'Southern Miss', 'Golden Eagles', 'Sun Belt', ['Southern Miss Golden Eagles']),
  t('STAN', '24', 'Stanford', 'Cardinal', 'ACC', ['Stanford Cardinal']),
  t('SYR', '183', 'Syracuse', 'Orange', 'ACC', ['Syracuse Orange']),
  t('TCU', '2628', 'TCU', 'Horned Frogs', 'Big 12', ['TCU Horned Frogs']),
  t('TEM', '218', 'Temple', 'Owls', 'American', ['Temple Owls']),
  t('TENN', '2633', 'Tennessee', 'Volunteers', 'SEC', ['Tennessee Volunteers']),
  t('TEX', '251', 'Texas', 'Longhorns', 'SEC', ['Texas Longhorns']),
  t('TA&M', '245', 'Texas A&M', 'Aggies', 'SEC', ['Texas A&M Aggies']),
  t('TXST', '326', 'Texas State', 'Bobcats', 'Pac-12', ['Texas St', 'Texas State Bobcats']),
  t('TTU', '2641', 'Texas Tech', 'Red Raiders', 'Big 12', ['Texas Tech Red Raiders']),
  t('TOL', '2649', 'Toledo', 'Rockets', 'MAC', ['Toledo Rockets']),
  t('TROY', '2653', 'Troy', 'Trojans', 'Sun Belt', ['Troy Trojans']),
  t('TULN', '2655', 'Tulane', 'Green Wave', 'American', ['Tulane Green Wave']),
  t('TLSA', '202', 'Tulsa', 'Golden Hurricane', 'American', ['Tulsa Golden Hurricane']),
  t('UAB', '5', 'UAB', 'Blazers', 'American', ['UAB Blazers']),
  t('UCF', '2116', 'UCF', 'Knights', 'Big 12', ['UCF Knights']),
  t('UCLA', '26', 'UCLA', 'Bruins', 'Big Ten', ['UCLA Bruins']),
  t('CONN', '41', 'UConn', 'Huskies', 'Independent', ['UConn Huskies']),
  t('ULM', '2433', 'UL Monroe', 'Warhawks', 'Sun Belt', ['UL Monroe Warhawks']),
  t('UNLV', '2439', 'UNLV', 'Rebels', 'Mountain West', ['UNLV Rebels']),
  t('USC', '30', 'USC', 'Trojans', 'Big Ten', ['USC Trojans']),
  t('UTEP', '2638', 'UTEP', 'Miners', 'Mountain West', ['UTEP Miners']),
  t('UTSA', '2636', 'UTSA', 'Roadrunners', 'American', ['UTSA Roadrunners']),
  t('UTAH', '254', 'Utah', 'Utes', 'Big 12', ['Utah Utes']),
  t('USU', '328', 'Utah State', 'Aggies', 'Pac-12', ['Utah State Aggies']),
  t('VAN', '238', 'Vanderbilt', 'Commodores', 'SEC', ['Vanderbilt Commodores']),
  t('UVA', '258', 'Virginia', 'Cavaliers', 'ACC', ['Virginia Cavaliers']),
  t('VT', '259', 'Virginia Tech', 'Hokies', 'ACC', ['Virginia Tech Hokies']),
  t('WAKE', '154', 'Wake Forest', 'Demon Deacons', 'ACC', ['Wake Forest Demon Deacons']),
  t('WASH', '264', 'Washington', 'Huskies', 'Big Ten', ['Washington Huskies']),
  t('WSU', '265', 'Washington State', 'Cougars', 'Pac-12', ['Washington St', 'Washington State Cougars']),
  t('WVU', '277', 'West Virginia', 'Mountaineers', 'Big 12', ['West Virginia Mountaineers']),
  t('WKU', '98', 'Western Kentucky', 'Hilltoppers', 'Conference USA', ['Western KY', 'Western Kentucky Hilltoppers']),
  t('WMU', '2711', 'Western Michigan', 'Broncos', 'MAC', ['W Michigan', 'Western Michigan Broncos']),
  t('WIS', '275', 'Wisconsin', 'Badgers', 'Big Ten', ['Wisconsin Badgers']),
  t('WYO', '2751', 'Wyoming', 'Cowboys', 'Mountain West', ['Wyoming Cowboys']),
];

const byAbbr = new Map(TEAMS.map((x) => [x.abbr, x]));
const byEspn = new Map(TEAMS.map((x) => [x.espnId, x]));
export const team = (abbr: string): Team | undefined => byAbbr.get(abbr);
export const teamByEspnId = (id: string): Team | undefined => byEspn.get(id);

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[.'’]/g, '').toLowerCase().trim();
const byName = new Map<string, string>();
for (const x of TEAMS) for (const n of [x.name, `${x.name} ${x.mascot}`, ...x.aliases]) byName.set(norm(n), x.abbr);
/** A team from any way it is written ("Ohio State", "Ohio State Buckeyes", "Miami (OH)"). */
export const teamByName = (name: string): string | undefined => byName.get(norm(name));

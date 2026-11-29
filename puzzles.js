// ---------------------------------------------------------------------------
// HOW TO ADD A PUZZLE
// ---------------------------------------------------------------------------
// Add one entry to PUZZLE_ENTRIES per date, inserted in chronological
// position so the list stays newest-to-oldest — for a new future date this
// normally means prepending it at the very top, not appending to the end.
// Do not reorder or remove existing entries otherwise. After editing, run
// `python3 scripts/validate_puzzles.py` and resolve every reported error
// (warnings do not block) before publishing.
//
// Each entry needs:
//   date  — "YYYY-MM-DD"
//   theme — display name, title case (e.g. "Under the Sea")
//   row   — six comma-separated items:
//             • Items 1–5 are the five puzzle words.
//             • Item 6 is the final word (no asterisks).
//
// Asterisk rules:
//   • Write the word normally, then place * immediately after each
//     circled letter.  The * is stripped to get the answer.
//   • Exactly 6 asterisks total must appear across items 1–5.
//   • Bonus letters collected in word order (left-to-right within each
//     word) must be an anagram of the final word.
//   • Repeated letters are allowed everywhere.
//
// Example:
//   row: "MU*SSEL, OYSTER*, TRENC*H*, MARLI*N, SPON*GE, URCHIN"
//   MU*SSEL  → MUSSEL,  circled U  (index 1)
//   OYSTER*  → OYSTER,  circled R  (index 5)
//   TRENC*H* → TRENCH,  circled C (index 4) and H (index 5)
//   MARLI*N  → MARLIN,  circled I  (index 4)
//   SPON*GE  → SPONGE,  circled N  (index 3)
//   Bonus: U, R, C, H, I, N → URCHIN ✓
//
// Testing:
//   ?date=YYYY-MM-DD   preview any puzzle date. NOT side-effect-free: it can
//                      still write that date's saved game state, emit
//                      analytics, and affect completion/achievement records.
//   ?reset             clear saved progress for the active date
//
// WORD_LIST (wordlist.js) gates valid wrong guesses.
// Puzzle answers and the final word are always accepted even if absent
// from WORD_LIST — no need to duplicate them there.
//
// PUZZLE_ENTRIES is an ordered list (newest-to-oldest) so duplicate dates
// remain individually inspectable in source and in the validator. game.js
// consumes entries in order to build PUZZLE_ROWS, so — matching plain
// JavaScript object-literal semantics — a later entry for the same date
// overwrites an earlier one at runtime.
//
// Historical note preserved from the prior inline comment on the
// 2026-05-24 "Around the House" entry (marker derivation, not itself
// authored data): CLOSET[4]=E, FRIDGE[3]=D,[4]=G, CARPET[1]=A,
// PANTRY[2]=N, SHOWER[5]=R → GARDEN.
//
// PUZZLE_PUBLISHING_RANGE and PUZZLE_ENTRIES below are written as strict
// JSON values (double-quoted keys/strings, no comments, no trailing
// commas) so scripts/validate_puzzles.py can parse them without
// executing JavaScript.
// ---------------------------------------------------------------------------

const PUZZLE_PUBLISHING_RANGE = {
  "start": "2026-10-02",
  "end": "2026-12-14"
};

const PUZZLE_ENTRIES = [
  { "date": "2026-12-14", "theme": "Laying Down a Track", "row": "STER*EO*, MIXING, R*E*TAKE, D*UBBED, BAC*KUP, RECORD" },
  { "date": "2026-12-13", "theme": "Cornered on the Chessboard", "row": "GAMBIT*, PINNED*, F*ORKED, THRE*A*T, RE*SIGN, DEFEAT" },
  { "date": "2026-12-12", "theme": "Inside an Ear of Corn", "row": "HUSK*E*D, SILKEN*, GOL*DEN, STAR*CH, POPPE*D, KERNEL" },
  { "date": "2026-12-11", "theme": "A Question with a Twist", "row": "CL*EVE*R, TR*ICKY, ASKI*NG, SOLVED*, HID*DEN, RIDDLE" },
  { "date": "2026-12-10", "theme": "A Close-Fitting Necklace", "row": "VELVE*T, BEADED, BUC*K*LE, TH*R*O*AT, FASTEN, CHOKER" },
  { "date": "2026-12-09", "theme": "Dessert in a Glass Bowl", "row": "SPONGE*, F*RUI*T*Y, SHER*RY, DOL*LOP, CHERRY, TRIFLE" },
  { "date": "2026-12-08", "theme": "Bringing the Herd Home", "row": "L*ARIA*T, HER*DED, DR*IVEN, FENC*ED, CLO*SED, CORRAL" },
  { "date": "2026-12-07", "theme": "A Portrait Sitting", "row": "POSI*NG, S*EAT*ED, FIGUR*E, ST*ROKE, FRA*MED, ARTIST" },
  { "date": "2026-12-06", "theme": "Man Overboard", "row": "MAYDAY, THR*OWN, S*OAKE*D, C*AU*GHT, HAULE*D, RESCUE" },
  { "date": "2026-12-05", "theme": "Beside the Yule Log", "row": "TINSE*L, WREATH*, MA*NT*EL, H*EATED, CINDER*, HEARTH" },
  { "date": "2026-12-04", "theme": "Beyond the Arctic Treeline", "row": "MU*SKOX, LICHEN*, A*RCT*IC, FRIGID*, BAR*REN, TUNDRA" },
  { "date": "2026-12-03", "theme": "Along the Fault Line", "row": "R*UM*BLE, SHAKE*N, MO*T*ION, STR*AIN, QUAKED, TREMOR" },
  { "date": "2026-12-02", "theme": "Caught in a Downpour", "row": "CL*OUDY, RAINE*D*, POU*RED, SODDE*N, G*UTTER, DELUGE" },
  { "date": "2026-12-01", "theme": "Running a Program", "row": "SO*U*RCE, SYNT*AX, T*YP*ING, RETU*RN, BINARY, OUTPUT" },
  { "date": "2026-11-30", "theme": "A Substitution Code", "row": "SE*CR*ET, SYMBOL, ENC*ODE, P*AI*RED, SWITCH*, CIPHER" },
  { "date": "2026-11-29", "theme": "At the Shipping Counter", "row": "MA*IL*ER, STR*ING, P*ADDED, PAC*KED, WE*IGHT, PARCEL" },
  { "date": "2026-11-28", "theme": "Learning by Heart", "row": "RE*CITE, REPLAY*, COM*M*IT, R*ETAIN, FO*RGET, MEMORY" },
  { "date": "2026-11-27", "theme": "Drawing a Bow", "row": "A*RCHER, QUIVE*R, AIMING*, ST*R*UNG, CENT*ER, TARGET" },
  { "date": "2026-11-26", "theme": "A Dancer on Pointe", "row": "POINT*E*, A*RCHED, GL*IDED, L*IFTED, RIB*BON, BALLET" },
  { "date": "2026-11-25", "theme": "Singing the Same Note", "row": "CHO*RUS*, TU*NING, I*NHALE, LISTEN*, TIMIN*G, UNISON" },
  { "date": "2026-11-24", "theme": "On the Dirt Diamond", "row": "RUN*N*ER, SIN*G*LE, TRI*PLE, STRI*KE, UMPIRE, INNING" },
  { "date": "2026-11-23", "theme": "Through Passport Control", "row": "AR*RIVE, D*EPART, QUEUE*D, AB*RO*AD, PER*MIT, BORDER" },
  { "date": "2026-11-22", "theme": "Counting the Till", "row": "NICKE*L, C*OPPER, DOLLA*R, TEN*DER, CH*ARG*E, CHANGE" },
  { "date": "2026-11-21", "theme": "Breaking the Tape", "row": "SPRI*N*T, COURS*E, BREATH*, F*ASTER, STRI*DE, FINISH" },
  { "date": "2026-11-20", "theme": "Lock and Key", "row": "KEYWA*Y, INS*ERT, TURNE*D, S*EC*URE, LOC*KED, ACCESS" },
  { "date": "2026-11-19", "theme": "Homes Beneath Our Feet", "row": "B*ADGER, GOPHER*, MAR*MO*T, W*OMBAT, PU*FFIN, BURROW" },
  { "date": "2026-11-18", "theme": "In the Seed Tray", "row": "TR*OWEL, S*U*NLIT, P*OTTED, ROO*TED, WARMT*H, SPROUT" },
  { "date": "2026-11-17", "theme": "Casting from the Bank", "row": "BA*ITED, HOOKE*D, R*EEL*ED, WADING*, TAN*GLE, ANGLER" },
  { "date": "2026-11-16", "theme": "One More Song", "row": "BO*WING, RE*PE*AT, REC*ALL, DEMAN*D, CLAMOR*, ENCORE" },
  { "date": "2026-11-15", "theme": "Laundry Day", "row": "TUMBLE*, BLEA*CH, S*OILED, R*OTATE, W*H*ITEN, WASHER" },
  { "date": "2026-11-14", "theme": "Fourteen Lines", "row": "S*TAN*ZA, RHYME*D, PO*ETRY, OCT*AVE, EN*DING, SONNET" },
  { "date": "2026-11-13", "theme": "Signed and Sealed", "row": "WR*IT*ER, POST*AL, FOL*DED, MAILE*D, SIGNE*D, LETTER" },
  { "date": "2026-11-12", "theme": "At the Water's Edge", "row": "MOOR*ED, MARINA*, DO*CKED, AB*OAR*D, ASH*ORE, HARBOR" },
  { "date": "2026-11-11", "theme": "Addressing the Crowd", "row": "P*ODIUM, ORATOR, S*POKE*N, SC*RIPT, PH*RASE*, SPEECH" },
  { "date": "2026-11-10", "theme": "Leaving the Launchpad", "row": "LA*UNC*H, MODULE*, IGN*ITE, T*HRUS*T, FUELED, ASCENT" },
  { "date": "2026-11-09", "theme": "Keeping Honeybees", "row": "P*OLLEN, NECTA*R, FORA*GE, SMOKER*, STI*CKY*, APIARY" },
  { "date": "2026-11-08", "theme": "Between the Covers", "row": "AU*THOR, EDITO*R, JACKE*T, V*EL*LUM, M*ARGIN, VOLUME" },
  { "date": "2026-11-07", "theme": "At the Potter's Wheel", "row": "POTTE*R, S*MOOTH, GL*AZE*D, CURV*ED, S*HAPED, VESSEL" },
  { "date": "2026-11-06", "theme": "Wedding Vows", "row": "P*LEDGE, FIANCE*, KIS*S*ED, PASTO*R, COU*PLE, SPOUSE" },
  { "date": "2026-11-05", "theme": "Tea for Two", "row": "O*OLONG, KET*T*LE, TEACUP*, SA*UCER, INFUSE*, TEAPOT" },
  { "date": "2026-11-04", "theme": "Savanna Wildlife", "row": "ZEBRAS*, HYEN*AS, I*MP*ALA, JACKAL*, BA*BOON, PLAINS" },
  { "date": "2026-11-03", "theme": "Bistro Dining", "row": "B*OOTHS, WAI*TER*, S*ALADS, ST*EAKS, BO*TTLE, BISTRO" },
  { "date": "2026-11-02", "theme": "Murder Mystery", "row": "ALIBIS, SLEU*TH, M*OTIVE, COR*PSE*, D*AGGER*, MURDER" },
  { "date": "2026-11-01", "theme": "Garage Workshop", "row": "JIG*SA*W, DR*ILLS, SANDE*R, CLA*MPS, G*LOVES, GARAGE" },
  { "date": "2026-10-31", "theme": "Haunted House", "row": "GHOS*TS, ZOM*BIE*, C*A*SKET, SPIDER*, SKULLS, SCREAM" },
  { "date": "2026-10-30", "theme": "Church Service", "row": "C*H*OIRS, H*YMNAL, SER*MON, U*SHERS, C*ANDLE, CHURCH" },
  { "date": "2026-10-29", "theme": "Horse Stable", "row": "SA*DDL*E, B*RIDLE, HALT*ER, HORSE*S, GROOMS*, STABLE" },
  { "date": "2026-10-28", "theme": "Bridge Construction", "row": "G*IRD*ER, AR*CHE*S, RI*VETS, PYLONS, B*RICKS, BRIDGE" },
  { "date": "2026-10-27", "theme": "Cold Spell", "row": "IC*ICL*E, FL*URRY, FROS*TS, H*EATER, SKI*ING, CHILLS" },
  { "date": "2026-10-26", "theme": "Police Patrol", "row": "SI*RENS, BADGE*S, RADIO*S, P*ATROL*, C*RIMES, POLICE" },
  { "date": "2026-10-25", "theme": "Running Stream", "row": "M*INNOW, PE*BBLE, RA*PIDS*, OT*TERS, R*USHES, STREAM" },
  { "date": "2026-10-24", "theme": "Picnic Lunch", "row": "N*AP*KIN, C*HEESE, JUI*C*ES, FRUI*TS, BREADS, PICNIC" },
  { "date": "2026-10-23", "theme": "Autumn Harvest", "row": "ACORN*S, LEA*VES, APPLES, SQU*ASH, NU*T*M*EG, AUTUMN" },
  {
    "date": "2026-10-22",
    "theme": "Toy Box",
    "row": "RAT*TLE, CO*WB*O*Y*, BLOCKS, BOX*CAR, DOMINO, TOYBOX"
  },
  {
    "date": "2026-10-21",
    "theme": "Museum Exhibit",
    "row": "S*TATU*E*, RELICS, PLAQU*E, M*OSAIC, M*URALS, MUSEUM"
  },
  {
    "date": "2026-10-20",
    "theme": "Roadside Repair",
    "row": "WHE*ELS, P*LI*ER*S, BR*A*KES, CABLES, FENDER, REPAIR"
  },
  {
    "date": "2026-10-19",
    "theme": "Urban Rail",
    "row": "TR*ACKS, TRAI*N*S, TUNNEL, SI*G*NAL, D*EPOTS, RIDING"
  },
  {
    "date": "2026-10-18",
    "theme": "Hair Styling",
    "row": "BARBE*R, CURL*ER, CUT*TER, S*HAVER, DRY*ERS*, STYLES"
  },
  {
    "date": "2026-10-17",
    "theme": "Snow Day",
    "row": "MI*TTE*N, S*LEIGH*, PAR*KAS, BEANIE, SHOV*EL, SHIVER"
  },
  {
    "date": "2026-10-16",
    "theme": "Hotel Room",
    "row": "T*O*WE*LS*, SHEETS, MIR*R*OR, REMOTE, HANGER, RESORT"
  },
  {
    "date": "2026-10-15",
    "theme": "Ocean Life",
    "row": "W*HA*LE*S*, SHAR*KS, MANT*AS, MUSSEL, CORALS, WATERS"
  },
  {
    "date": "2026-10-14",
    "theme": "Birthday Party",
    "row": "B*A*NNE*R, PINATA, PRIZES*, GUES*TS, CH*EERS, BASHES"
  },
  {
    "date": "2026-10-13",
    "theme": "Moving Day",
    "row": "C*RA*TES, TRU*CK*S, P*ACKER, MOVERS, TEN*ANT, UNPACK"
  },
  {
    "date": "2026-10-12",
    "theme": "Lawn Care",
    "row": "M*O*W*ERS, WEEDER, EDG*I*N*G, SPRAYS, RAKING, MOWING"
  },
  {
    "date": "2026-10-11",
    "theme": "Dental Visit",
    "row": "MOL*ARS, BRAC*ES, EN*AMEL, C*AVI*TY, CANI*NE, CLINIC"
  },
  {
    "date": "2026-10-10",
    "theme": "Dance Rehearsal",
    "row": "DA*NCE*R, T*IG*HTS*, TUTORS*, TANGOS, RHYTHM, STAGES"
  },
  {
    "date": "2026-10-09",
    "theme": "Backyard Dinner",
    "row": "GR*I*LLS, KE*BABS, ON*ION*S, PLATES, D*RINKS, DINNER"
  },
  {
    "date": "2026-10-08",
    "theme": "Art Studio",
    "row": "IN*KING, PA*S*TEL, EA*SELS, SKETC*H, SILV*ER, CANVAS"
  },
  {
    "date": "2026-10-07",
    "theme": "Sports Tournament",
    "row": "SO*CCER*, T*ENNIS, P*ADDLE, SKATER, H*OCKEY*, TROPHY"
  },
  {
    "date": "2026-10-06",
    "theme": "Diner Brunch",
    "row": "B*U*R*GER, QUIC*H*E, HASHES, PAN*INI, CREPES, BRUNCH"
  },
  {
    "date": "2026-10-05",
    "theme": "Photo Studio",
    "row": "T*RIP*O*D, S*TRO*BE, FILTER, SH*ADOW, FAMILY, PHOTOS"
  },
  {
    "date": "2026-10-04",
    "theme": "Farmers' Market",
    "row": "BA*NANA, MEL*ONS*, T*URNIP, OL*IVES*, GRAPES, STALLS"
  },
  {
    "date": "2026-10-03",
    "theme": "Hand Sewing",
    "row": "NEEDLE, T*H*READ, FABRI*C*, BUT*TON, S*POOLS, STITCH"
  },
  {
    "date": "2026-10-02",
    "theme": "Home Office",
    "row": "LAP*T*O*P, TABLE*T, C*HECK*S, PAPERS, DEVICE, POCKET"
  }
];

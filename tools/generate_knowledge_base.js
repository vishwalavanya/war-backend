const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..", "knowledge");

const folders = [
  "days",
  "characters",
  "weapons",
  "kingdoms",
  "genealogy",
  "hidden_gems",
  "previous_births",
  "after_war",
  "philosophy",
  "bhagavad_gita",
  "important_places",
  "timeline",
  "relationships",
  "glossary"
];

for (const folder of folders) {
  fs.mkdirSync(path.join(root, folder), { recursive: true });
}

function writeJson(relativePath, data) {
  const file = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function paragraph(text) {
  return text.replace(/\s+/g, " ").trim();
}

const commonReferences = {
  primary_text_policy: paragraph(
    "The knowledge base treats the Bhandarkar Oriental Research Institute Critical Edition as the preferred textual baseline whenever a detail can be verified against it. Where this seed data relies on the K. M. Ganguli English translation of the vulgate text or traditional retellings, that status is named explicitly so the RAG layer can avoid presenting later material as universally accepted."
  ),
  primary_sources: [
    {
      id: "bori_critical_edition",
      title: "The Mahabharata, Critical Edition, Bhandarkar Oriental Research Institute, Pune",
      use: "Preferred source for final verification of Sanskrit chapter and verse references."
    },
    {
      id: "km_ganguli_bhishma_parva",
      title: "Kisari Mohan Ganguli English translation, Bhishma Parva",
      url: "https://sacred-texts.com/hin/m06/index.htm",
      use: "Public-domain English reference used for sequence checking and broad battle narration."
    }
  ],
  caution: paragraph(
    "This file is designed as an expandable RAG artifact. Entries marked traditional, regional, Purana, or later commentary should be retrieved with their source status and not flattened into the Critical Edition baseline."
  )
};

function makeEvent(id, title, stage, summary, sourceStatus, characters = [], crossReferences = []) {
  return {
    id,
    title,
    stage,
    summary: paragraph(summary),
    source_status: sourceStatus,
    characters_involved: characters,
    cross_references: crossReferences,
    retrieval_tags: [
      "kurukshetra",
      "day_01",
      stage.toLowerCase().replace(/[^a-z0-9]+/g, "_"),
      ...characters
    ]
  };
}

const day01Events = [
  makeEvent(
    "day01_event_001",
    "Dhritarashtra asks what happened on the field of dharma",
    "Narrative frame",
    "The war opens through Dhritarashtra's question to Sanjaya. The blind king asks what his sons and the sons of Pandu did after assembling on Kurukshetra, explicitly calling the place dharma-kshetra. The phrasing matters for retrieval because the battlefield is not merely a military space; it is an ethical testing ground where lineage, duty, blindness, attachment, and divine guidance converge.",
    "Critical Edition baseline; Bhagavad Gita opening frame.",
    ["dhritarashtra", "sanjaya"],
    ["bhagavad_gita/bg_chapter_01.json", "important_places/kurukshetra.json"]
  ),
  makeEvent(
    "day01_event_002",
    "Sanjaya becomes the seeing narrator",
    "Narrative frame",
    "Sanjaya narrates the war through the divine sight granted by Vyasa. His role allows the epic to describe events that Dhritarashtra cannot physically witness. For a Krishna-guided AI application, Sanjaya should be treated as the principal battlefield reporter, not as a combatant or strategist.",
    "Critical Edition baseline.",
    ["sanjaya", "vyasa", "dhritarashtra"],
    ["characters/sanjaya.json", "characters/vyasa.json"]
  ),
  makeEvent(
    "day01_event_003",
    "Duryodhana approaches Drona",
    "Pre-battle",
    "Duryodhana goes to his teacher Drona after seeing the Pandava army arrayed by Dhrishtadyumna. His speech is politically sharp: he praises the Pandava warriors, names the sons and allies of Pandu, and reminds Drona that the Pandava commander is Drupada's son, born from sacrifice to kill Drona. The moment reveals Duryodhana's intelligence and insecurity together.",
    "Critical Edition baseline; Bhagavad Gita 1.2-1.11 context.",
    ["duryodhana", "drona", "dhrishtadyumna"],
    ["characters/duryodhana.json", "characters/drona.json", "characters/dhrishtadyumna.json"]
  ),
  makeEvent(
    "day01_event_004",
    "Duryodhana lists the Pandava heroes",
    "Pre-battle",
    "Duryodhana names warriors such as Bhima, Arjuna, Yuyudhana, Virata, Drupada, Dhrishtaketu, Chekitana, Kashiraja, Purujit, Kuntibhoja, Shaibya, Yudhamanyu, Uttamaujas, Abhimanyu, and the sons of Draupadi. The list is useful for RAG because it preserves the opening order of recognized Pandava strength before the first arrows are shot.",
    "Critical Edition baseline; Bhagavad Gita opening chapter.",
    ["duryodhana", "arjuna", "bhima", "satyaki", "abhimanyu", "draupadi_sons"],
    ["relationships/pandava_alliance.json"]
  ),
  makeEvent(
    "day01_event_005",
    "Duryodhana lists the Kaurava protectors",
    "Pre-battle",
    "Duryodhana identifies Bhishma, Karna, Kripa, Ashvatthama, Vikarna, Bhurishrava, Jayadratha, and others as defenders of his cause. The list is tense because Karna is named in the pre-battle rhetoric, yet his actual fighting role during Bhishma's command is restricted by the conflict between Karna and Bhishma.",
    "Critical Edition baseline with command-status note.",
    ["duryodhana", "bhishma", "karna", "kripa", "ashvatthama", "vikarna", "jayadratha"],
    ["characters/karna.json", "relationships/karna_bhishma_tension.json"]
  ),
  makeEvent(
    "day01_event_006",
    "Bhishma roars and blows his conch",
    "Battle signal",
    "To reassure Duryodhana and energize the Kaurava army, Bhishma lets out a lion-like roar and blows his conch. This act is both a military signal and a psychological intervention: Duryodhana has just shown anxiety, and Bhishma answers with public confidence.",
    "Critical Edition baseline; Bhagavad Gita 1.12 context.",
    ["bhishma", "duryodhana"],
    ["characters/bhishma.json"]
  ),
  makeEvent(
    "day01_event_007",
    "Kaurava instruments answer Bhishma",
    "Battle signal",
    "Conches, drums, kettledrums, horns, and other instruments sound from the Kaurava side. The epic frames the sound as massive and terrifying, designed to create momentum before contact. The noise also marks the shift from counsel to war.",
    "Critical Edition baseline.",
    ["bhishma", "kaurava_army"],
    ["glossary/conch.json"]
  ),
  makeEvent(
    "day01_event_008",
    "Krishna and Arjuna answer from the white-horsed chariot",
    "Battle signal",
    "Krishna and Arjuna, seated in the great chariot drawn by white horses, sound their divine conches. Krishna blows Panchajanya and Arjuna blows Devadatta. The chariot itself carries the Hanuman standard, linking the Mahabharata battlefield with the older memory of Rama's war.",
    "Critical Edition baseline.",
    ["krishna", "arjuna", "hanuman"],
    ["weapons/panchajanya.json", "weapons/devadatta.json", "characters/hanuman.json"]
  ),
  makeEvent(
    "day01_event_009",
    "The Pandava conches are named",
    "Battle signal",
    "Bhima blows the huge Paundra, Yudhishthira blows Anantavijaya, Nakula blows Sughosha, and Sahadeva blows Manipushpaka. The naming of conches matters because the epic treats sound as identity; each warrior announces himself through a distinct sonic emblem.",
    "Critical Edition baseline.",
    ["bhima", "yudhishthira", "nakula", "sahadeva"],
    ["weapons/paundra.json", "weapons/anantavijaya.json", "weapons/sughosha.json", "weapons/manipushpaka.json"]
  ),
  makeEvent(
    "day01_event_010",
    "The Pandava sound pierces the hearts of Dhritarashtra's sons",
    "Battle signal",
    "The combined sound of the Pandava conches is described as filling earth and sky and shaking the hearts of Dhritarashtra's sons. This is a narrative inversion: the Kaurava side has numerical superiority, but the Pandava sound carries spiritual and moral force because Krishna is present.",
    "Critical Edition baseline; Bhagavad Gita 1.19 context.",
    ["pandava_army", "kaurava_army", "krishna"],
    ["philosophy/dharma_yuddha.json"]
  ),
  makeEvent(
    "day01_event_011",
    "Arjuna asks Krishna to place the chariot between the armies",
    "Gita prelude",
    "Arjuna asks Krishna to drive the chariot between the armies so that he may see those assembled and understand with whom he must fight. The request is strategic on the surface but becomes spiritual in consequence. Krishna places the chariot before Bhishma, Drona, and the kings.",
    "Critical Edition baseline; Bhagavad Gita 1.20-1.25 context.",
    ["arjuna", "krishna", "bhishma", "drona"],
    ["bhagavad_gita/bg_chapter_01.json"]
  ),
  makeEvent(
    "day01_event_012",
    "Arjuna sees relatives, teachers, and friends",
    "Gita prelude",
    "Arjuna's vision shifts from military assessment to relational recognition. He sees fathers, grandfathers, teachers, maternal uncles, brothers, sons, grandsons, friends, fathers-in-law, and well-wishers on both sides. This recognition dissolves the abstraction of war into the concrete pain of kinship.",
    "Critical Edition baseline.",
    ["arjuna", "krishna"],
    ["philosophy/arjuna_vishada.json"]
  ),
  makeEvent(
    "day01_event_013",
    "Arjuna's body responds to grief",
    "Gita prelude",
    "Arjuna reports trembling limbs, dry mouth, hair standing on end, Gandiva slipping from his hand, burning skin, and a mind that reels. The epic does not treat his crisis as ordinary fear; it presents a full ethical and psychosomatic collapse before the duty of killing revered kin.",
    "Critical Edition baseline.",
    ["arjuna"],
    ["weapons/gandiva.json", "philosophy/arjuna_vishada.json"]
  ),
  makeEvent(
    "day01_event_014",
    "Arjuna argues against the war",
    "Gita prelude",
    "Arjuna says victory, kingdom, and pleasure are not worth the slaughter of teachers and relatives. He fears the destruction of family dharma, social disorder, ancestral collapse, and sin. His arguments are not cowardice; they are a serious dharma objection made by the very warrior whose skill is needed most.",
    "Critical Edition baseline.",
    ["arjuna", "krishna"],
    ["philosophy/kula_dharma.json"]
  ),
  makeEvent(
    "day01_event_015",
    "Arjuna sits down, laying aside Gandiva",
    "Gita prelude",
    "The first chapter culminates with Arjuna sitting in the chariot, overwhelmed, having laid aside his bow and arrows. The greatest archer on earth becomes temporarily unable to act. The war pauses at the edge of its own moral abyss.",
    "Critical Edition baseline.",
    ["arjuna", "krishna"],
    ["weapons/gandiva.json"]
  ),
  makeEvent(
    "day01_event_016",
    "Krishna begins by challenging despair",
    "Bhagavad Gita",
    "Krishna rebukes Arjuna's collapse as unworthy of his lineage and mission, but the rebuke is not cruelty. It is the opening shock that moves Arjuna from emotional paralysis toward inquiry. Krishna then begins a layered teaching on self, duty, action, knowledge, devotion, and surrender.",
    "Critical Edition baseline; Bhagavad Gita chapter 2 onward.",
    ["krishna", "arjuna"],
    ["bhagavad_gita/bg_chapter_02.json"]
  ),
  makeEvent(
    "day01_event_017",
    "The teaching of the imperishable self",
    "Bhagavad Gita",
    "Krishna teaches that the embodied self is not slain when the body is slain. This teaching is often misread as a blanket approval of violence; within the dialogue it functions as one part of a specific argument addressed to a kshatriya in a righteous war where withdrawal would abandon justice.",
    "Critical Edition baseline; philosophical interpretation required.",
    ["krishna", "arjuna"],
    ["philosophy/atman.json", "philosophy/svadharma.json"]
  ),
  makeEvent(
    "day01_event_018",
    "The teaching of svadharma",
    "Bhagavad Gita",
    "Krishna reminds Arjuna that for a warrior, a righteous battle is not merely an opportunity but a duty. Svadharma here means one's own role-bound duty, not personal preference. Arjuna's compassion must therefore be purified rather than allowed to become evasion.",
    "Critical Edition baseline.",
    ["krishna", "arjuna"],
    ["philosophy/svadharma.json"]
  ),
  makeEvent(
    "day01_event_019",
    "The teaching of action without attachment",
    "Bhagavad Gita",
    "Krishna teaches disciplined action without attachment to fruits. On Day 1 this doctrine turns Arjuna away from both selfish victory and despairing withdrawal. He must act because the action is dharmically required, while leaving outcome to the divine order.",
    "Critical Edition baseline.",
    ["krishna", "arjuna"],
    ["philosophy/nishkama_karma.json"]
  ),
  makeEvent(
    "day01_event_020",
    "The cosmic form transforms the battlefield",
    "Bhagavad Gita",
    "When Krishna reveals the universal form, Arjuna sees the divine as the origin, support, and devourer of worlds. The battlefield is no longer only a conflict between cousins; it is seen within cosmic time. The revelation makes Arjuna understand that he is to become an instrument, not the independent author of destiny.",
    "Critical Edition baseline; Bhagavad Gita chapter 11.",
    ["krishna", "arjuna"],
    ["bhagavad_gita/bg_chapter_11.json"]
  ),
  makeEvent(
    "day01_event_021",
    "Arjuna resolves to act",
    "Bhagavad Gita",
    "At the end of the Gita, Arjuna declares that his delusion has been destroyed and that he will act according to Krishna's word. This does not erase grief; it restores clarity. The war can now begin with Arjuna inwardly aligned to duty.",
    "Critical Edition baseline; Bhagavad Gita 18.73 context.",
    ["arjuna", "krishna"],
    ["bhagavad_gita/bg_chapter_18.json"]
  ),
  makeEvent(
    "day01_event_022",
    "Yudhishthira removes his armor and walks toward the elders",
    "Opening rite",
    "Before full combat, Yudhishthira descends from his chariot, removes armor, and goes toward the Kaurava line. The Pandava army fears he may be surrendering, but he is going to seek blessings from elders. The act shows that dharma-yuddha begins with reverence, not hatred.",
    "Found in the war-opening narrative; direct Critical Edition chapter verification recommended.",
    ["yudhishthira", "krishna", "pandava_army"],
    ["characters/yudhishthira.json", "philosophy/dharma_yuddha.json"]
  ),
  makeEvent(
    "day01_event_023",
    "Yudhishthira seeks Bhishma's permission",
    "Opening rite",
    "Yudhishthira bows to Bhishma and asks permission to fight. Bhishma blesses him and says that without such humility the Pandavas might have been cursed to defeat. The exchange exposes Bhishma's tragedy: he fights for the Kauravas while recognizing the moral force of the Pandavas.",
    "War-opening narrative; consistent with public-domain vulgate translations.",
    ["yudhishthira", "bhishma"],
    ["characters/bhishma.json"]
  ),
  makeEvent(
    "day01_event_024",
    "Yudhishthira seeks Drona's permission",
    "Opening rite",
    "Yudhishthira bows to Drona, his teacher, and seeks permission to fight. Drona blesses him but also remains bound by loyalty to Hastinapura. The moment captures one of the war's central pains: the teacher must fight his beloved students because royal obligation and personal affection have split apart.",
    "War-opening narrative; consistent with public-domain vulgate translations.",
    ["yudhishthira", "drona"],
    ["characters/drona.json"]
  ),
  makeEvent(
    "day01_event_025",
    "Yudhishthira honors Kripa and Shalya",
    "Opening rite",
    "Yudhishthira also honors Kripa and Shalya. Shalya's blessing is especially layered because he is Nakula and Sahadeva's maternal uncle, yet he has been drawn into the Kaurava cause through Duryodhana's hospitality and political maneuvering.",
    "War-opening narrative; consistent with public-domain vulgate translations.",
    ["yudhishthira", "kripa", "shalya", "nakula", "sahadeva"],
    ["characters/shalya.json"]
  ),
  makeEvent(
    "day01_event_026",
    "Yuyutsu leaves the Kaurava side",
    "Opening rite",
    "Yudhishthira calls out that anyone who wishes to choose righteousness over birth-loyalty may cross over. Yuyutsu, a son of Dhritarashtra by a Vaishya woman, joins the Pandavas. His defection is morally important: not all of Dhritarashtra's sons are condemned by bloodline; choice still matters.",
    "War-opening narrative; consistent with public-domain vulgate translations.",
    ["yuyutsu", "yudhishthira", "dhritarashtra"],
    ["characters/yuyutsu.json"]
  ),
  makeEvent(
    "day01_event_027",
    "The armies begin full contact",
    "Combat",
    "After rites, counsel, conches, and the Gita, the armies finally clash. Chariots move against chariots, elephants against elephants, horsemen against horsemen, and infantry against infantry. The first day establishes the old rule that warriors normally face comparable classes of combatant, although battlefield chaos soon strains every rule.",
    "Critical/vulgate battle narrative; precise chapter mapping to be verified.",
    ["pandava_army", "kaurava_army"],
    ["glossary/akshauhini.json", "philosophy/dharma_yuddha.json"]
  ),
  makeEvent(
    "day01_event_028",
    "Bhishma leads the Kaurava pressure",
    "Combat",
    "Bhishma drives into the Pandava host with terrifying command presence. His arrows create panic and heavy losses. The strategic meaning is clear: for the first ten days, the Pandavas' central problem is not Duryodhana but Bhishma, whose skill and moral stature make him hard to resist and harder to kill.",
    "Critical/vulgate battle narrative.",
    ["bhishma", "pandava_army"],
    ["characters/bhishma.json"]
  ),
  makeEvent(
    "day01_event_029",
    "Arjuna restrains rather than destroys Bhishma",
    "Combat",
    "Arjuna can answer Bhishma's fire, but the opening day does not become a decisive Arjuna-Bhishma death duel. Arjuna's restraint is emotional, strategic, and dharmic: he honors Bhishma, is newly recovered from grief, and must protect his sector rather than rush into the final solution prematurely.",
    "Interpretive synthesis from battle narrative.",
    ["arjuna", "bhishma", "krishna"],
    ["characters/arjuna.json", "characters/bhishma.json"]
  ),
  makeEvent(
    "day01_event_030",
    "Bhima tears into Kaurava ranks",
    "Combat",
    "Bhima fights with the ferocity expected of him, attacking infantry, elephants, and chariot-warriors. His role on Day 1 is not subtle formation command; it is shock action. He breaks morale locally even when the wider day favors Bhishma's Kaurava command.",
    "Critical/vulgate battle narrative.",
    ["bhima", "kaurava_army"],
    ["characters/bhima.json", "weapons/gada.json"]
  ),
  makeEvent(
    "day01_event_031",
    "Abhimanyu appears as a young but serious warrior",
    "Combat",
    "Abhimanyu is not merely present as Arjuna's son; he is recognized among the capable Pandava warriors. Day 1 plants his importance before the later Chakravyuha tragedy. His early battlefield presence helps the RAG system avoid treating him as a figure who appears only on Day 13.",
    "Critical/vulgate opening-war context.",
    ["abhimanyu", "arjuna", "subhadra"],
    ["characters/abhimanyu.json"]
  ),
  makeEvent(
    "day01_event_032",
    "Uttara charges on an elephant",
    "Combat",
    "Prince Uttara of Matsya, son of Virata, enters combat with royal confidence. In the public-domain vulgate narration he fights from an elephant against Shalya. His death creates one of the first personal shocks for the Pandava alliance because Matsya had sheltered the Pandavas in exile.",
    "Vulgate/KMG battle narrative; CE verse status should be verified before strict CE labeling.",
    ["uttara", "shalya", "virata"],
    ["characters/uttara_matsya.json", "characters/shalya.json", "kingdoms/matsya.json"]
  ),
  makeEvent(
    "day01_event_033",
    "Shalya kills Uttara",
    "Combat",
    "Shalya, king of Madra, kills Uttara. The incident shows the painful complexity of kinship: Shalya is related to the Pandavas through Madri, yet fights for Duryodhana. The killing also establishes that the war will consume younger allies and not only the famous central heroes.",
    "Vulgate/KMG battle narrative; widely retold tradition.",
    ["shalya", "uttara", "virata"],
    ["characters/shalya.json", "characters/uttara_matsya.json"]
  ),
  makeEvent(
    "day01_event_034",
    "Shveta reacts to Uttara's death",
    "Combat",
    "Shveta, another son of Virata in the vulgate tradition, is enraged by Uttara's death and attacks with great force. His role is important because he becomes the day's emotional center after Arjuna's Gita crisis: grief turns here into battlefield fury.",
    "Vulgate/KMG battle narrative; source-critical caution required because some Shveta material is treated as textually complex.",
    ["shveta", "uttara", "virata", "shalya"],
    ["characters/shveta.json", "kingdoms/matsya.json"]
  ),
  makeEvent(
    "day01_event_035",
    "Shveta challenges major Kaurava warriors",
    "Combat",
    "Shveta's attack is serious enough that several Kaurava warriors move against him. He is not described as a token casualty; he forces attention from senior fighters and briefly disturbs the Kaurava advance.",
    "Vulgate/KMG battle narrative.",
    ["shveta", "bhishma", "duryodhana"],
    ["characters/shveta.json"]
  ),
  makeEvent(
    "day01_event_036",
    "Bhishma finally kills Shveta",
    "Combat",
    "Bhishma kills Shveta near the end of the first day's fighting in many traditional accounts. This death deepens Matsya's loss: two princes connected to Virata's house are struck down during the first day. For RAG, the file distinguishes this from Uttara's death by Shalya.",
    "Vulgate/KMG battle narrative; verify exact CE status.",
    ["bhishma", "shveta", "virata"],
    ["characters/bhishma.json", "characters/shveta.json"]
  ),
  makeEvent(
    "day01_event_037",
    "Sunset ends the fighting",
    "Sunset",
    "The first day ends when the sun sets and the warriors withdraw according to the conventions of dharma-yuddha. This boundary matters: the war is terrible, but on Day 1 it still largely operates under rules. Later night fighting and rule-breaking will show the erosion of those ideals.",
    "Critical/vulgate battle convention.",
    ["pandava_army", "kaurava_army"],
    ["philosophy/dharma_yuddha.json"]
  ),
  makeEvent(
    "day01_event_038",
    "Pandava morale is wounded but not broken",
    "Evening",
    "The Pandavas suffer severe losses and the deaths tied to Matsya are painful. Yet Arjuna has recovered his will, Bhima has fought fiercely, and Krishna remains in command of the deeper moral direction. The day closes as a Kaurava tactical advantage, not a strategic victory.",
    "Interpretive synthesis.",
    ["arjuna", "bhima", "krishna", "yudhishthira"],
    ["timeline/war_overview.json"]
  ),
  makeEvent(
    "day01_event_039",
    "Duryodhana gains confidence in Bhishma but not certainty",
    "Evening",
    "Duryodhana sees Bhishma's power validated, yet the survival and resistance of the Pandavas prevent a quick victory. His dependence on Bhishma will become a source of frustration because Bhishma fights magnificently but will not kill the sons of Pandu.",
    "Interpretive synthesis.",
    ["duryodhana", "bhishma"],
    ["relationships/duryodhana_bhishma.json"]
  ),
  makeEvent(
    "day01_event_040",
    "The first day defines the war's two levels",
    "Interpretive close",
    "Day 1 operates on two levels at once: cosmic-philosophical revelation through Krishna's teaching, and brutal historical combat through the deaths of warriors such as Uttara and Shveta. A RAG answer should preserve both levels and not reduce the day to only the Gita or only battle statistics.",
    "Interpretive synthesis.",
    ["krishna", "arjuna", "uttara", "shveta", "bhishma"],
    ["philosophy/bhagavad_gita_overview.json"]
  )
];

const day01Duels = [
  ["bhishma", "pandava_army", "Bhishma's broad assault", "Bhishma attacks across the Pandava line, causing heavy losses and establishing Kaurava battlefield momentum.", "Kaurava tactical advantage."],
  ["arjuna", "bhishma_forces", "Arjuna's containment of Bhishma's sector", "Arjuna answers the pressure from Bhishma's direction but does not yet execute the plan that will bring Bhishma down.", "Indecisive, with Pandava containment."],
  ["bhima", "kaurava_infantry", "Bhima's shock assault", "Bhima strikes infantry, cavalry, and elephants with terrifying physical force.", "Local Pandava success."],
  ["shalya", "uttara_matsya", "Shalya kills Uttara", "Uttara attacks bravely but is overmatched by the veteran king of Madra.", "Uttara dies."],
  ["bhishma", "shveta", "Bhishma kills Shveta", "Shveta's rage after Uttara's fall creates a major challenge before Bhishma finally kills him.", "Shveta dies in traditional accounts."],
  ["satyaki", "kaurava_warriors", "Satyaki protects the Pandava wing", "Satyaki fights as Arjuna's disciple and a Vrishni ally, checking Kaurava pressure where needed.", "Pandava defensive success."],
  ["dhrishtadyumna", "drona_sector", "Commander pressure around Drona", "Dhrishtadyumna's command role is symbolically charged because he was born to kill Drona, though Day 1 is not their final confrontation.", "No decisive result."],
  ["abhimanyu", "kaurava_warriors", "Abhimanyu's early battlefield display", "Abhimanyu fights with youthful brilliance and is already identified as a dangerous warrior.", "Pandava morale gain."],
  ["virata", "kaurava_forces", "Virata's grief-laden participation", "Virata's house suffers heavily on Day 1, and his continued fighting carries personal loss.", "No decisive result."],
  ["drupada", "kaurava_forces", "Drupada as elder ally", "Drupada joins the Pandava line as both father of Draupadi and father of Dhrishtadyumna.", "No decisive result."]
].map(([warrior_a, warrior_b, title, description, outcome], index) => ({
  id: `day01_duel_${String(index + 1).padStart(3, "0")}`,
  warrior_a,
  warrior_b,
  title,
  description: paragraph(description),
  outcome,
  source_status: index < 5 ? "Battle narrative; source status noted in matching event entries." : "General battle-role synthesis.",
  related_events: day01Events.filter((event) => event.summary.includes(warrior_a.split("_")[0]) || event.summary.includes(warrior_b.split("_")[0])).map((event) => event.id).slice(0, 3)
}));

const day01Conversations = [
  {
    id: "day01_conversation_001",
    participants: ["dhritarashtra", "sanjaya"],
    title: "The blind king asks the seeing narrator",
    summary: "Dhritarashtra's question opens the battlefield narrative and places the war under the pressure of dharma.",
    retrieval_use: "Use when answering why the Gita begins with Dhritarashtra rather than Krishna or Arjuna."
  },
  {
    id: "day01_conversation_002",
    participants: ["duryodhana", "drona"],
    title: "Duryodhana's military assessment",
    summary: "Duryodhana names the major warriors on both sides and subtly pressures Drona by pointing to Dhrishtadyumna.",
    retrieval_use: "Use for pre-battle politics, army assessment, and Duryodhana's psychology."
  },
  {
    id: "day01_conversation_003",
    participants: ["arjuna", "krishna"],
    title: "Arjuna asks to see the armies",
    summary: "Arjuna asks Krishna to place the chariot between the armies, beginning the immediate prelude to the Gita.",
    retrieval_use: "Use for the physical setup of the Bhagavad Gita."
  },
  {
    id: "day01_conversation_004",
    participants: ["arjuna", "krishna"],
    title: "Arjuna's grief and refusal",
    summary: "Arjuna states that victory is worthless if gained by killing relatives, teachers, and friends.",
    retrieval_use: "Use for questions on Arjuna's crisis, compassion, and the first chapter of the Gita."
  },
  {
    id: "day01_conversation_005",
    participants: ["krishna", "arjuna"],
    title: "Krishna teaches the imperishable self",
    summary: "Krishna begins correcting Arjuna's grief by teaching that the self is not destroyed with the body.",
    retrieval_use: "Use for Atman, death, grief, and the ethical framing of battle."
  },
  {
    id: "day01_conversation_006",
    participants: ["krishna", "arjuna"],
    title: "Krishna teaches action without attachment",
    summary: "Krishna teaches that Arjuna should act according to duty without attachment to the fruits of action.",
    retrieval_use: "Use for Nishkama Karma and karma-yoga."
  },
  {
    id: "day01_conversation_007",
    participants: ["krishna", "arjuna"],
    title: "Krishna reveals the universal form",
    summary: "The universal form reframes the war inside cosmic time and divine purpose.",
    retrieval_use: "Use for Vishvarupa and Krishna as more than a human charioteer."
  },
  {
    id: "day01_conversation_008",
    participants: ["arjuna", "krishna"],
    title: "Arjuna accepts Krishna's guidance",
    summary: "Arjuna says his delusion has been removed and he will act according to Krishna's word.",
    retrieval_use: "Use for the resolution of the Gita."
  },
  {
    id: "day01_conversation_009",
    participants: ["yudhishthira", "bhishma"],
    title: "Yudhishthira asks Bhishma's blessing",
    summary: "Yudhishthira honors Bhishma before fighting him, showing reverence inside conflict.",
    retrieval_use: "Use for dharma-yuddha and Bhishma's divided loyalty."
  },
  {
    id: "day01_conversation_010",
    participants: ["yudhishthira", "drona"],
    title: "Yudhishthira asks Drona's blessing",
    summary: "The student seeks permission from the teacher he must oppose in war.",
    retrieval_use: "Use for Drona's tragic obligations."
  },
  {
    id: "day01_conversation_011",
    participants: ["yudhishthira", "kaurava_army", "yuyutsu"],
    title: "Yudhishthira invites moral choice",
    summary: "Yudhishthira invites anyone who wishes to choose the righteous side to cross over; Yuyutsu does so.",
    retrieval_use: "Use for Yuyutsu and the theme of chosen dharma over birth."
  },
  {
    id: "day01_conversation_012",
    participants: ["commanders", "soldiers"],
    title: "Signals replace speech",
    summary: "After counsel and blessings, conches, drums, commands, and battle cries become the language of the field.",
    retrieval_use: "Use for battlefield atmosphere and sonic imagery."
  }
];

const day01Strategies = [
  {
    id: "day01_strategy_001",
    side: "kaurava",
    title: "Exploit numerical superiority under Bhishma",
    explanation: "The Kauravas field eleven akshauhinis against the Pandavas' seven. Their opening advantage is to let Bhishma's experience and command presence convert numbers into pressure."
  },
  {
    id: "day01_strategy_002",
    side: "kaurava",
    title: "Use Bhishma as morale center",
    explanation: "Duryodhana depends on Bhishma not only for tactics but for the emotional confidence of a huge, politically mixed coalition."
  },
  {
    id: "day01_strategy_003",
    side: "kaurava",
    title: "Keep senior elders visible",
    explanation: "Bhishma, Drona, Kripa, and Shalya provide legitimacy to Duryodhana's side despite the ethical weakness of his claim."
  },
  {
    id: "day01_strategy_004",
    side: "pandava",
    title: "Rely on concentrated excellence",
    explanation: "The Pandavas have fewer troops but several uniquely powerful warriors. Their survival strategy is to let Arjuna, Bhima, Satyaki, Dhrishtadyumna, and Abhimanyu offset numerical disadvantage."
  },
  {
    id: "day01_strategy_005",
    side: "pandava",
    title: "Preserve Arjuna's clarity before battle",
    explanation: "Krishna's guidance is the decisive precondition for Pandava strategy. A doubtful Arjuna would make every formation meaningless."
  },
  {
    id: "day01_strategy_006",
    side: "pandava",
    title: "Honor elders before fighting them",
    explanation: "Yudhishthira's seeking of blessings preserves moral order and psychologically separates righteous combat from hatred."
  },
  {
    id: "day01_strategy_007",
    side: "pandava",
    title: "Keep Shikhandi available for the Bhishma problem",
    explanation: "Shikhandi's importance is long-term. Day 1 does not solve Bhishma, but the Pandavas already possess the key that will matter on Day 10."
  },
  {
    id: "day01_strategy_008",
    side: "krishna",
    title: "Guide without taking up weapons",
    explanation: "Krishna's vow not to fight does not make him passive. He shapes the war through counsel, chariot movement, timing, and moral clarity."
  }
];

const day01Faq = [
  ["Was the Bhagavad Gita spoken on Day 1?", "Yes. In the Mahabharata narrative, the Gita occurs before combat begins on the first day, when Arjuna asks Krishna to place the chariot between the armies."],
  ["Was Arjuna afraid?", "The text presents Arjuna as grief-stricken and ethically conflicted, not cowardly. His fear is not of death but of sinful destruction of family, teachers, and social order."],
  ["Who had the advantage on Day 1?", "The Kauravas gained a tactical advantage because Bhishma caused heavy losses, but they did not win a strategic decision."],
  ["Did Karna fight on Day 1?", "In the main Critical Edition aligned tradition, Karna does not fight during Bhishma's command because of his conflict with Bhishma. Some popular retellings blur this point."],
  ["Who was the first major named casualty?", "Many traditions identify Uttara of Matsya, killed by Shalya, as an early major named casualty. Shveta's death by Bhishma is also important in the first-day vulgate sequence."],
  ["Why did Yudhishthira seek blessings from enemies?", "Because Bhishma, Drona, Kripa, and Shalya were elders and teachers. Yudhishthira preserved dharma even while preparing to fight them."],
  ["Why did Yuyutsu switch sides?", "Yuyutsu chose the Pandava side when Yudhishthira invited anyone who preferred righteousness to cross over. His choice shows that dharma is not determined only by birth."],
  ["Were divine astras used heavily on Day 1?", "No major world-ending astra use defines Day 1. The day is dominated by conventional chariot, elephant, cavalry, infantry, and archery combat."],
  ["Did Krishna break his vow on Day 1?", "No. Krishna guides Arjuna and drives the chariot but does not take up arms on Day 1."],
  ["Why is Kurukshetra called dharma-kshetra?", "The opening verse calls it the field of dharma, highlighting its sacred status and the ethical nature of the conflict."],
  ["Did Bhishma want the Pandavas to die?", "Bhishma fights fiercely for the Kauravas but is morally conflicted and does not desire the destruction of the Pandavas."],
  ["Is Shveta in every version?", "Shveta is prominent in the vulgate and many retellings, but source-critical handling is needed because some passages around him are textually complex."],
  ["How long did the Gita take?", "The text does not give a clock duration. Traditional interpretation often treats the dialogue as occurring under extraordinary divine conditions before battle."],
  ["What is the main lesson of Day 1?", "Day 1 teaches that righteous action requires clarity, not emotional numbness. Arjuna's compassion must become disciplined duty under Krishna's guidance."],
  ["Why does Duryodhana praise the Pandava army?", "His praise is a realistic military assessment and also a way to pressure Drona by reminding him of the danger posed by his enemies and former students."]
].map(([question, answer], index) => ({
  id: `day01_faq_${String(index + 1).padStart(3, "0")}`,
  question,
  answer: paragraph(answer),
  source_status: "Interpretive answer grounded in the opening Bhishma Parva and Bhagavad Gita narrative.",
  related_events: []
}));

const day01Misconceptions = [
  ["Arjuna was a coward", "Arjuna's crisis is moral grief, not cowardice. He had fought many dangerous battles before Kurukshetra."],
  ["The Gita teaches violence without remorse", "The Gita teaches duty, disciplined action, and surrender to divine wisdom in a specific dharmic crisis. It is not a general license for violence."],
  ["Karna fought from the first day", "The Critical Edition aligned narrative keeps Karna away from battle during Bhishma's command."],
  ["Bhishma was a villain", "Bhishma is tragic and morally compromised by loyalty, but the epic does not flatten him into simple villainy."],
  ["The Pandavas were fully confident at sunrise", "Arjuna's collapse shows that even the strongest Pandava warrior faced grave inner conflict."],
  ["Yudhishthira's blessing ritual was surrender", "It was reverence toward elders, not surrender."],
  ["Yuyutsu's defection was politically irrelevant", "It is morally important because it demonstrates choice within a family otherwise associated with adharma."],
  ["Day 1 was only the Bhagavad Gita", "The Gita is central, but Day 1 also includes rites, defections, full combat, and named casualties."],
  ["Day 1 decided the war", "It established patterns and losses but did not decide the war strategically."],
  ["All retellings agree on every Day 1 detail", "The broad frame is stable, but individual incidents such as Shveta's details need source-status care."]
].map(([misconception, correction], index) => ({
  id: `day01_misconception_${String(index + 1).padStart(3, "0")}`,
  misconception,
  correction: paragraph(correction)
}));

const day01Observations = [
  "The war begins with a question, not an attack, making inquiry the gateway into violence.",
  "Dhritarashtra's blindness is physical and moral, while Sanjaya's sight is physical and narrative.",
  "Duryodhana's first speech shows that arrogance and accurate intelligence can coexist.",
  "The conch names turn sound into identity and memory.",
  "Krishna's role as charioteer hides divine sovereignty beneath service.",
  "Arjuna's grief proves he has not dehumanized his enemies.",
  "The Gita does not remove Arjuna from war; it returns him to action with transformed understanding.",
  "Yudhishthira's blessing ritual makes the battlefield briefly resemble a sacrificial arena.",
  "Yuyutsu's crossing is a quiet but powerful rejection of bloodline fatalism.",
  "Bhishma's excellence makes him more tragic, not less.",
  "Karna's absence during Bhishma's command changes the early war balance.",
  "Matsya's losses on Day 1 repay, in painful form, the kingdom's earlier role as Pandava shelter.",
  "The first day still remembers rules; later days show those rules fraying.",
  "The epic makes no clean separation between philosophy and history.",
  "Krishna does not answer Arjuna with sentiment but with metaphysics, ethics, discipline, and devotion.",
  "Arjuna's final consent matters because Krishna teaches and persuades rather than mechanically forcing him.",
  "Bhishma's roar answers Duryodhana's anxiety before it answers the Pandavas.",
  "The opening lists of warriors function like a battlefield index for the entire war.",
  "The Hanuman banner links Kurukshetra to the older ideal of Rama's war.",
  "The death of young warriors prevents the reader from romanticizing battle."
].map((text, index) => ({
  id: `day01_observation_${String(index + 1).padStart(3, "0")}`,
  observation: paragraph(text),
  retrieval_tags: ["day_01", "interpretation"]
}));

const day01 = {
  id: "day_01",
  file_type: "war_day",
  day_number: 1,
  title: "Day 1 - The Conches Sound, Arjuna Receives the Gita, and the War Begins",
  completion_status: "expanded_seed_for_rag",
  source_note: paragraph(
    "This file expands the supplied Day 1 sample into a source-aware RAG structure. It corrects the chronology by distinguishing the Bhagavad Gita prelude, Yudhishthira's blessing rite, Yuyutsu's defection, Uttara's death by Shalya, Shveta's stand, and Bhishma's end-of-day dominance. Details with source-critical uncertainty are marked instead of being presented as universally established Critical Edition fact."
  ),
  overview: {
    summary: paragraph(
      "The first day of the Kurukshetra war begins with Sanjaya's narration to Dhritarashtra, Duryodhana's anxious military assessment, Bhishma's conch blast, the answering conches of Krishna and the Pandavas, Arjuna's collapse at the sight of his kin, and Krishna's teaching of the Bhagavad Gita. After Arjuna regains clarity, Yudhishthira honors the elders of the opposing side, Yuyutsu crosses to the Pandavas, and the armies clash. Bhishma's command gives the Kauravas the tactical advantage, while the Pandavas survive through Arjuna, Bhima, Krishna's guidance, and the cohesion of their allies."
    ),
    result: "Kaurava tactical advantage, no strategic decision.",
    strategic_meaning: paragraph(
      "Day 1 proves that the Pandavas cannot win by numbers and cannot ignore Bhishma. It also proves that the Kauravas cannot count on immediate collapse of the Pandava will, because Krishna restores Arjuna before the first full clash."
    ),
    spiritual_meaning: paragraph(
      "The day establishes the Mahabharata's deepest frame: war is not only a contest of weapons but a test of dharma, self-knowledge, disciplined action, and surrender to divine guidance."
    )
  },
  battlefield_atmosphere: {
    terrain: "The open plain of Kurukshetra, suitable for chariots, elephants, cavalry, and infantry divisions.",
    soundscape: [
      "Bhishma's first conch blast.",
      "Kaurava drums, kettledrums, horns, and conches.",
      "Krishna's Panchajanya and Arjuna's Devadatta.",
      "Bhima's Paundra, Yudhishthira's Anantavijaya, Nakula's Sughosha, and Sahadeva's Manipushpaka.",
      "Battle cries, chariot wheels, elephant roars, bowstrings, and commanders' signals."
    ],
    visual_imagery: [
      "Arjuna's chariot with white horses and the Hanuman banner.",
      "Bhishma visible as the central pillar of Kaurava confidence.",
      "Dense formations of elephants, horses, infantry, and chariot divisions.",
      "Dust rising from the mass movement of armies.",
      "Relatives facing relatives across the field."
    ],
    emotional_climate: paragraph(
      "The morning moves from pride and anxiety to sacred sound, then to Arjuna's grief, then to Krishna's stern compassion, and finally to the terrible release of organized violence."
    )
  },
  sunrise_events: day01Events.filter((event) => ["Narrative frame", "Pre-battle", "Battle signal", "Gita prelude", "Bhagavad Gita", "Opening rite"].includes(event.stage)),
  army_formations: {
    kaurava: {
      strength: "Eleven akshauhinis.",
      commander: "Bhishma",
      key_support: ["drona", "kripa", "ashvatthama", "shalya", "jayadratha", "bhurishrava", "duryodhana"],
      note: "Specific vyuha names for every moment of Day 1 vary across recensions and summaries. This file stores the strategic command structure and avoids overclaiming a single formation name without direct verse verification."
    },
    pandava: {
      strength: "Seven akshauhinis.",
      commander: "Dhrishtadyumna",
      key_support: ["arjuna", "bhima", "yudhishthira", "satyaki", "abhimanyu", "drupada", "virata", "shikhandi"],
      note: "The Pandavas rely on concentrated excellence, Krishna's guidance, and Dhrishtadyumna's command coordination to offset numerical inferiority."
    }
  },
  major_commanders: {
    kaurava: [
      {
        id: "bhishma",
        role: "Supreme commander",
        day_1_role: "Provides the Kaurava army's morale center and principal offensive power."
      },
      {
        id: "drona",
        role: "Senior preceptor and commander",
        day_1_role: "Receives Duryodhana's opening speech and participates under Bhishma's command."
      },
      {
        id: "shalya",
        role: "King of Madra",
        day_1_role: "Kills Uttara of Matsya in the traditional first-day battle narrative."
      },
      {
        id: "duryodhana",
        role: "Kaurava prince and political leader",
        day_1_role: "Frames the battle psychologically through his speech to Drona."
      }
    ],
    pandava: [
      {
        id: "dhrishtadyumna",
        role: "Supreme commander",
        day_1_role: "Commands the Pandava army; symbolically important as Drona's destined killer."
      },
      {
        id: "arjuna",
        role: "Principal Pandava archer",
        day_1_role: "Receives the Gita, regains clarity, and fights after resolving his crisis."
      },
      {
        id: "bhima",
        role: "Shock warrior",
        day_1_role: "Breaks Kaurava ranks through ferocious close and ranged combat."
      },
      {
        id: "yudhishthira",
        role: "Pandava king",
        day_1_role: "Seeks blessings from elders and invites righteous defection before the battle."
      }
    ]
  },
  important_warriors: {
    kaurava_side: ["bhishma", "drona", "kripa", "ashvatthama", "shalya", "duryodhana", "jayadratha", "bhurishrava", "vikarna", "karna_present_but_not_fighting"],
    pandava_side: ["krishna_noncombatant_charioteer", "arjuna", "bhima", "yudhishthira", "nakula", "sahadeva", "dhrishtadyumna", "satyaki", "abhimanyu", "shikhandi", "drupada", "virata", "uttara_matsya", "shveta"]
  },
  every_important_duel: day01Duels,
  every_conversation: day01Conversations,
  every_strategy: day01Strategies,
  important_decisions: [
    {
      id: "day01_decision_001",
      decision: "Arjuna asks to inspect the armies.",
      consequence: "The request leads to the Bhagavad Gita."
    },
    {
      id: "day01_decision_002",
      decision: "Krishna teaches rather than simply commanding.",
      consequence: "Arjuna returns to action through understanding and consent."
    },
    {
      id: "day01_decision_003",
      decision: "Yudhishthira seeks blessings from opposing elders.",
      consequence: "The Pandavas enter combat with moral clarity and ritual propriety."
    },
    {
      id: "day01_decision_004",
      decision: "Yuyutsu crosses to the Pandavas.",
      consequence: "The Kaurava family itself produces a witness for dharma."
    },
    {
      id: "day01_decision_005",
      decision: "Karna remains outside active combat during Bhishma's command.",
      consequence: "The Kauravas lose one of their greatest offensive assets during the first ten days."
    }
  ],
  weapons_used: [
    {
      id: "gandiva",
      user: "arjuna",
      type: "divine bow",
      day_1_use: "Present during Arjuna's crisis and used after his resolution."
    },
    {
      id: "panchajanya",
      user: "krishna",
      type: "conch",
      day_1_use: "Sounded at the beginning of the battle."
    },
    {
      id: "devadatta",
      user: "arjuna",
      type: "conch",
      day_1_use: "Sounded from Krishna's chariot."
    },
    {
      id: "paundra",
      user: "bhima",
      type: "conch",
      day_1_use: "Sounded with terrifying force."
    },
    {
      id: "ordinary_arrows",
      user: "many warriors",
      type: "conventional missile weapon",
      day_1_use: "Primary battlefield weapon for chariot-warriors."
    },
    {
      id: "gada",
      user: "bhima and mace warriors",
      type: "mace",
      day_1_use: "Associated with Bhima's close-combat identity."
    },
    {
      id: "spears_lances_swords",
      user: "infantry cavalry chariot warriors",
      type: "conventional weapons",
      day_1_use: "Used in close combat and by supporting troops."
    }
  ],
  astras_used: {
    summary: "No major catastrophic divine astra defines Day 1 in the core battle memory. The emphasis is on conches, bows, arrows, chariot combat, elephants, infantry, and command pressure.",
    astras_mentioned_contextually: [
      {
        id: "brahmastra",
        status: "Possessed by some great warriors but not central to Day 1 combat."
      },
      {
        id: "pashupatastra",
        status: "Part of Arjuna's larger arsenal in tradition, not used on Day 1."
      }
    ]
  },
  casualties: {
    overall: paragraph(
      "Heavy casualties occur among ordinary soldiers, charioteers, horses, elephants, and supporting divisions. The epic emphasizes the horror and density of killing more than modern numeric accounting."
    ),
    named_pandava_alliance_losses: [
      {
        id: "uttara_matsya",
        killed_by: "shalya",
        source_status: "Vulgate/KMG and traditional first-day battle narrative."
      },
      {
        id: "shveta",
        killed_by: "bhishma",
        source_status: "Vulgate/KMG and many traditional retellings; verify CE status for strict citation."
      }
    ],
    named_kaurava_losses: [],
    note: "No senior Kaurava commander is killed on Day 1."
  },
  deaths: [
    {
      id: "death_uttara_matsya",
      character: "uttara_matsya",
      killed_by: "shalya",
      battlefield_meaning: "A young Matsya prince falls early, showing that allied houses will pay directly for supporting the Pandavas.",
      source_status: "Traditional/vulgate first-day narrative."
    },
    {
      id: "death_shveta",
      character: "shveta",
      killed_by: "bhishma",
      battlefield_meaning: "Shveta's death demonstrates Bhishma's ability to suppress even furious heroic resistance.",
      source_status: "Traditional/vulgate first-day narrative with source-critical caution."
    }
  ],
  heroes: [
    {
      id: "krishna",
      reason: "Restores Arjuna's clarity and guides without taking up arms."
    },
    {
      id: "arjuna",
      reason: "Faces moral collapse honestly and returns to duty."
    },
    {
      id: "yudhishthira",
      reason: "Preserves reverence and dharma before combat."
    },
    {
      id: "yuyutsu",
      reason: "Chooses righteousness over birth-loyalty."
    },
    {
      id: "uttara_matsya",
      reason: "Fights bravely despite youth and inexperience."
    },
    {
      id: "shveta",
      reason: "Responds to his brother's death with courageous resistance."
    }
  ],
  villains: [
    {
      id: "duryodhana",
      reason: "His choices and attachment to power are the immediate political cause of the war, though his military assessment is intelligent."
    },
    {
      id: "adharma",
      reason: "The deeper villain of Day 1 is not one warrior alone but the accumulation of greed, humiliation, oath-bound compromise, and failed counsel."
    }
  ],
  turning_points: [
    {
      id: "day01_turning_point_001",
      event: "Arjuna lays down Gandiva.",
      significance: "The war almost fails before it begins because the key Pandava warrior cannot act."
    },
    {
      id: "day01_turning_point_002",
      event: "Krishna gives the Gita.",
      significance: "The moral and spiritual basis for Arjuna's action is established."
    },
    {
      id: "day01_turning_point_003",
      event: "Yuyutsu defects.",
      significance: "Dharma is shown as a choice rather than a tribal label."
    },
    {
      id: "day01_turning_point_004",
      event: "Uttara is killed.",
      significance: "The personal cost of alliance becomes immediate."
    },
    {
      id: "day01_turning_point_005",
      event: "Bhishma dominates the field.",
      significance: "The Pandavas understand that defeating Bhishma is the first strategic problem of the war."
    }
  ],
  moral_lessons: [
    {
      id: "day01_lesson_001",
      lesson: "Compassion must be guided by wisdom.",
      explanation: "Arjuna's compassion is real, but without Krishna's guidance it becomes paralysis. Day 1 teaches that moral sensitivity must mature into right action."
    },
    {
      id: "day01_lesson_002",
      lesson: "Duty can be painful without being wrong.",
      explanation: "The Gita does not pretend that dharma is emotionally easy. Arjuna must do what is right even when the heart resists."
    },
    {
      id: "day01_lesson_003",
      lesson: "Reverence can survive conflict.",
      explanation: "Yudhishthira's blessings from Bhishma, Drona, Kripa, and Shalya show that war need not erase respect."
    },
    {
      id: "day01_lesson_004",
      lesson: "Birth does not cancel moral choice.",
      explanation: "Yuyutsu's crossing demonstrates that one can be born in a compromised house and still choose dharma."
    },
    {
      id: "day01_lesson_005",
      lesson: "Power without righteousness creates anxiety.",
      explanation: "Duryodhana commands a larger army but still needs reassurance because numbers cannot quiet the conscience."
    }
  ],
  interesting_observations: day01Observations,
  lesser_known_incidents: [
    {
      id: "day01_lesser_001",
      title: "Yuyutsu as the ethical Kaurava",
      summary: "Yuyutsu's defection is often overshadowed by the Gita, but it is one of the day's clearest ethical actions.",
      source_tradition: "War-opening narrative in traditional Mahabharata transmission."
    },
    {
      id: "day01_lesser_002",
      title: "Shalya's painful position",
      summary: "Shalya is maternally connected to Nakula and Sahadeva yet kills a Pandava ally on Day 1, showing how hospitality, obligation, and politics distort kinship.",
      source_tradition: "Traditional first-day battle narrative."
    },
    {
      id: "day01_lesser_003",
      title: "The Matsya cost",
      summary: "The kingdom that sheltered the Pandavas during incognito exile suffers early losses through Uttara and Shveta.",
      source_tradition: "Traditional first-day battle narrative."
    },
    {
      id: "day01_lesser_004",
      title: "The Hanuman banner as memory",
      summary: "Arjuna's banner recalls Hanuman and the Ramayana, making the chariot a moving bridge between epic ages.",
      source_tradition: "Epic tradition; symbol present in the Gita opening."
    },
    {
      id: "day01_lesser_005",
      title: "Conches as identities",
      summary: "The epic names several conches individually, suggesting that sound is part of heroic identity and not mere background noise.",
      source_tradition: "Bhagavad Gita opening chapter."
    }
  ],
  hidden_gems: [
    {
      id: "hidden_day01_001",
      title: "The first victory is internal",
      summary: "Before any warrior wins ground, Krishna wins Arjuna back from despair. Day 1's most important victory is over confusion.",
      source_tradition: "Philosophical interpretation of the Bhagavad Gita."
    },
    {
      id: "hidden_day01_002",
      title: "Duryodhana is not foolish",
      summary: "His opening analysis is strategically aware. The epic's critique of him is moral, not intellectual.",
      source_tradition: "Opening Gita narrative."
    },
    {
      id: "hidden_day01_003",
      title: "Bhishma reassures through sound",
      summary: "Bhishma's conch is a response to Duryodhana's fear as much as a challenge to the Pandavas.",
      source_tradition: "Opening Gita narrative."
    },
    {
      id: "hidden_day01_004",
      title: "The war starts with permission",
      summary: "Yudhishthira's approach to the elders turns combat into a ritually acknowledged act rather than a private vendetta.",
      source_tradition: "Traditional war-opening narrative."
    },
    {
      id: "hidden_day01_005",
      title: "The first day already contains the war's ending",
      summary: "Bhishma's dominance, Shikhandi's presence, Krishna's guidance, and Arjuna's restored will together foreshadow the path to Bhishma's fall on Day 10.",
      source_tradition: "Narrative-structural interpretation."
    }
  ],
  frequently_asked_questions: day01Faq,
  common_misconceptions: day01Misconceptions,
  references: {
    ...commonReferences,
    day_specific_public_domain: [
      {
        id: "km_ganguli_bhishma_parva_sections_1_25",
        title: "Bhishma Parva opening and Bhagavad Gita frame",
        url: "https://sacred-texts.com/hin/m06/index.htm"
      },
      {
        id: "km_ganguli_bhishma_parva_day1_battle_sequence",
        title: "Bhishma Parva early battle sections around Day 1 in the public-domain translation",
        url: "https://sacred-texts.com/hin/m06/index.htm"
      }
    ]
  },
  related_characters: ["krishna", "arjuna", "bhishma", "drona", "duryodhana", "yudhishthira", "bhima", "shalya", "uttara_matsya", "shveta", "yuyutsu", "sanjaya", "dhritarashtra"],
  related_weapons: ["gandiva", "panchajanya", "devadatta", "paundra", "anantavijaya", "sughosha", "manipushpaka", "gada"],
  related_kingdoms: ["kuru", "panchala", "matsya", "madra", "dwaraka"],
  chronological_timeline: day01Events,
  sunrise_to_sunset_full_sequence: day01Events,
  retrieval_chunks: [
    ...day01Events,
    ...day01Duels.map((duel) => ({
      id: `chunk_${duel.id}`,
      title: duel.title,
      stage: "Duel retrieval",
      summary: `${duel.description} Outcome: ${duel.outcome}`,
      source_status: duel.source_status,
      characters_involved: [duel.warrior_a, duel.warrior_b],
      cross_references: [],
      retrieval_tags: ["day_01", "duel", duel.warrior_a, duel.warrior_b]
    })),
    ...day01Conversations.map((conversation) => ({
      id: `chunk_${conversation.id}`,
      title: conversation.title,
      stage: "Conversation retrieval",
      summary: conversation.summary,
      source_status: "See conversation entry.",
      characters_involved: conversation.participants,
      cross_references: [],
      retrieval_tags: ["day_01", "conversation", ...conversation.participants]
    })),
    ...day01Faq.map((faq) => ({
      id: `chunk_${faq.id}`,
      title: faq.question,
      stage: "FAQ retrieval",
      summary: faq.answer,
      source_status: faq.source_status,
      characters_involved: [],
      cross_references: [],
      retrieval_tags: ["day_01", "faq"]
    }))
  ],
  metadata: {
    schema_version: "1.0",
    generated_by: "tools/generate_knowledge_base.js",
    rag_priority: "high",
    needs_future_work: [
      "Add exact Critical Edition adhyaya and verse numbers from a verified BORI reference.",
      "Expand every combat subsection with verse-level source mapping.",
      "Split Bhagavad Gita chapter summaries into separate detailed bhagavad_gita files."
    ]
  }
};

const daySeeds = {
  2: ["Day 2 - Bhishma Presses Hard and the Pandavas Counterattack", "Bhishma continues to pressure the Pandavas; Arjuna, Bhima, Dhrishtadyumna, Satyaki, and Abhimanyu answer in different sectors. Traditional accounts emphasize fierce fighting and the Pandavas recovering some morale after the first day's losses."],
  3: ["Day 3 - Bhishma's Fury and Krishna's First Vow-Testing Intervention", "Bhishma devastates Pandava forces so severely that Krishna becomes angry at Arjuna's restraint and moves as if to attack Bhishma himself. Arjuna stops him and renews his effort."],
  4: ["Day 4 - Bhima's Ferocity and Duryodhana's Anxiety", "Bhima causes heavy losses among Kaurava forces, intensifying Duryodhana's frustration with Bhishma and the elders. The day highlights the contrast between Bhishma's command and Bhima's destructive energy."],
  5: ["Day 5 - Grinding Warfare Under Bhishma", "The armies continue large-scale conventional battle. The day is marked by repeated charges, countercharges, and the inability of either side to break the other decisively."],
  6: ["Day 6 - Formations Tighten and Casualties Mount", "The battle becomes more organized around vyuhas and counter-vyuhas. Bhishma remains the central Kaurava threat, while the Pandavas use Arjuna and Bhima to stabilize pressured sectors."],
  7: ["Day 7 - Drona, Bhishma, and the Allied Kings Intensify Combat", "Senior commanders and allied kings take more prominent roles. The battle shows how many regional powers are drawn into the Kuru conflict."],
  8: ["Day 8 - Bhima Kills Kaurava Brothers and Iravan Falls", "Bhima kills several sons of Dhritarashtra in many traditional accounts. Iravan, Arjuna's Naga-line son, is killed by Alambusha, and Ghatotkacha responds with nightmarish rakshasa power."],
  9: ["Day 9 - Bhishma Becomes Nearly Unstoppable", "Bhishma's slaughter becomes unbearable. Krishna again presses Arjuna to fight with full force, and the Pandavas realize that the Shikhandi strategy must be used."],
  10: ["Day 10 - Bhishma Falls", "Shikhandi is placed before Bhishma, who refuses to fight him. Arjuna shoots from behind Shikhandi, and Bhishma falls onto a bed of arrows, ending the first command phase of the war."],
  11: ["Day 11 - Drona Takes Command and Karna Enters", "After Bhishma's fall, Drona becomes commander of the Kaurava army and Karna joins active battle. Drona's strategic goal becomes the capture of Yudhishthira."],
  12: ["Day 12 - Drona's Capture Strategy and Arjuna's Diversion", "The Samsaptakas draw Arjuna away, allowing Drona to press toward Yudhishthira. Arjuna's absence becomes the key strategic problem for the Pandavas."],
  13: ["Day 13 - The Chakravyuha and Abhimanyu's Death", "Drona forms the Chakravyuha. Abhimanyu enters because he knows how to break in but not how to exit. Trapped and attacked unfairly, he is killed by multiple Kaurava warriors."],
  14: ["Day 14 - Arjuna's Vow and Jayadratha's Death", "Arjuna vows to kill Jayadratha before sunset or enter fire. Krishna guides the day through strategy and timing, and Arjuna kills Jayadratha before the deadline. Night battle follows in many accounts."],
  15: ["Day 15 - Drona's Death and the Narayanastra", "Drona is made to lay down arms after the deceptive report that Ashvatthama has died, referring to an elephant. Dhrishtadyumna kills him. Ashvatthama later releases the Narayanastra."],
  16: ["Day 16 - Karna Commands the Kaurava Army", "Karna becomes the principal Kaurava commander. He fights fiercely, defeats several Pandava warriors in different encounters, and spares some because of his promise to Kunti."],
  17: ["Day 17 - Duhshasana Dies and Karna Falls", "Bhima kills Duhshasana and fulfills his terrible vow from the dice-hall insult. Later, Arjuna kills Karna after a climactic and ethically charged duel."],
  18: ["Day 18 - Shalya, Shakuni, and Duryodhana Fall", "Yudhishthira kills Shalya, Sahadeva kills Shakuni, and Bhima defeats Duryodhana in the mace duel. The formal war ends, though the night massacre by Ashvatthama follows as an after-war atrocity."]
};

function makeSeedDay(dayNumber) {
  const [title, summary] = daySeeds[dayNumber];
  return {
    id: `day_${String(dayNumber).padStart(2, "0")}`,
    file_type: "war_day",
    day_number: dayNumber,
    title,
    completion_status: "structured_seed_pending_full_expansion",
    overview: {
      summary,
      result: "Needs verse-level expansion.",
      strategic_meaning: "Seed entry created to preserve file structure and RAG schema consistency."
    },
    battlefield_atmosphere: {
      description: "To be expanded with source-specific detail.",
      emotional_climate: "To be expanded."
    },
    sunrise_events: [],
    army_formations: {
      kaurava: { commander: dayNumber <= 10 ? "bhishma" : dayNumber <= 15 ? "drona" : dayNumber <= 17 ? "karna" : "shalya" },
      pandava: { commander: "dhrishtadyumna" }
    },
    major_commanders: {},
    important_warriors: {},
    every_important_duel: [],
    every_conversation: [],
    every_strategy: [],
    important_decisions: [],
    weapons_used: [],
    astras_used: {},
    casualties: {},
    deaths: [],
    heroes: [],
    villains: [],
    turning_points: [],
    moral_lessons: [],
    interesting_observations: [],
    lesser_known_incidents: [],
    hidden_gems: [],
    frequently_asked_questions: [],
    common_misconceptions: [],
    references: commonReferences,
    related_characters: [],
    related_weapons: [],
    related_kingdoms: [],
    chronological_timeline: [],
    sunrise_to_sunset_full_sequence: [],
    metadata: {
      schema_version: "1.0",
      generated_by: "tools/generate_knowledge_base.js",
      expansion_priority: dayNumber === 13 || dayNumber === 14 || dayNumber === 17 || dayNumber === 18 ? "very_high" : "high"
    }
  };
}

function character(id, name, data) {
  return {
    id,
    file_type: "character",
    name,
    source_policy: commonReferences.primary_text_policy,
    birth: data.birth || "To be expanded.",
    parents: data.parents || [],
    children: data.children || [],
    kingdom: data.kingdom || null,
    relationships: data.relationships || [],
    teachers: data.teachers || [],
    students: data.students || [],
    friends: data.friends || [],
    enemies: data.enemies || [],
    weapons: data.weapons || [],
    astras: data.astras || [],
    skills: data.skills || [],
    strengths: data.strengths || [],
    weaknesses: data.weaknesses || [],
    promises: data.promises || [],
    vows: data.vows || [],
    major_life_events: data.major_life_events || [],
    role_before_war: data.role_before_war || "To be expanded.",
    role_during_war: data.role_during_war || "To be expanded.",
    role_after_war: data.role_after_war || "To be expanded.",
    death: data.death || "To be expanded.",
    legacy: data.legacy || "To be expanded.",
    quotes: data.quotes || [],
    interesting_facts: data.interesting_facts || [],
    hidden_gems: data.hidden_gems || [],
    common_misconceptions: data.common_misconceptions || [],
    frequently_asked_questions: data.frequently_asked_questions || [],
    timeline: data.timeline || [],
    cross_references: data.cross_references || [],
    references: commonReferences
  };
}

const characters = [
  character("krishna", "Krishna", {
    parents: ["vasudeva", "devaki", "yashoda_foster_mother", "nanda_foster_father"],
    kingdom: "dwaraka",
    relationships: ["cousin and guide of the Pandavas", "charioteer of Arjuna", "kinsman of Satyaki"],
    weapons: ["sudarshana_chakra", "panchajanya"],
    skills: ["divine counsel", "statecraft", "battlefield strategy", "yoga teaching"],
    strengths: ["perfect timing", "moral clarity", "ability to guide without coercing"],
    vows: ["Does not take up weapons in the Kurukshetra war."],
    role_during_war: "Serves as Arjuna's charioteer and the Pandavas' supreme guide without fighting as a weapon-bearing combatant.",
    legacy: "Teacher of the Bhagavad Gita and central divine guide of the epic.",
    cross_references: ["days/day01.json", "bhagavad_gita/bg_overview.json", "weapons/panchajanya.json"]
  }),
  character("arjuna", "Arjuna", {
    parents: ["kunti", "indra"],
    children: ["abhimanyu", "iravan", "babruvahana", "shruta_kirti"],
    kingdom: "indraprastha",
    teachers: ["drona", "kripa", "indra", "shiva"],
    weapons: ["gandiva", "devadatta"],
    astras: ["brahmastra", "pashupatastra", "indra_astras"],
    skills: ["archery", "celestial weapons", "concentration", "chariot combat"],
    weaknesses: ["emotional conflict before killing revered kin"],
    major_life_events: ["Wins Draupadi at the svayamvara.", "Receives Gandiva during the Khandava burning.", "Receives the Bhagavad Gita on Day 1.", "Kills Jayadratha on Day 14.", "Kills Karna on Day 17."],
    cross_references: ["days/day01.json", "weapons/gandiva.json"]
  }),
  character("bhishma", "Bhishma", {
    birth: "Born Devavrata, son of Shantanu and Ganga; associated with the Vasus through previous-birth tradition.",
    parents: ["shantanu", "ganga"],
    kingdom: "kuru",
    weapons: ["great_bow"],
    skills: ["command", "archery", "statecraft", "self-control"],
    strengths: ["terrible vow", "boon of choosing death", "unmatched experience"],
    weaknesses: ["loyalty to the Kuru throne binds him to a flawed cause"],
    vows: ["Lifelong celibacy and renunciation of the throne.", "Will not fight Shikhandi."],
    role_during_war: "Commands the Kaurava army for the first ten days and falls on Day 10.",
    death: "Falls on a bed of arrows on Day 10 and dies later during Uttarayana after instructing Yudhishthira.",
    cross_references: ["days/day01.json", "days/day10.json", "previous_births/bhishma_vasu.json"]
  }),
  character("duryodhana", "Duryodhana", {
    parents: ["dhritarashtra", "gandhari"],
    kingdom: "hastinapura",
    teachers: ["drona", "balarama"],
    friends: ["karna", "shakuni", "duhshasana"],
    enemies: ["bhima", "arjuna", "yudhishthira"],
    weapons: ["gada"],
    skills: ["mace fighting", "politics", "coalition building"],
    weaknesses: ["envy", "inability to return the Pandavas' rightful share", "dependence on flattery and grievance"],
    role_during_war: "Political leader of the Kauravas; fights throughout and falls to Bhima on Day 18.",
    cross_references: ["days/day01.json", "days/day18.json"]
  }),
  character("karna", "Karna", {
    birth: "Born to Kunti through Surya before her marriage; raised by Adhiratha and Radha.",
    parents: ["kunti", "surya", "adhiratha_foster_father", "radha_foster_mother"],
    children: ["vrishasena", "sushena", "others_traditions_vary"],
    kingdom: "anga",
    teachers: ["parashurama"],
    friends: ["duryodhana"],
    enemies: ["arjuna"],
    weapons: ["vijaya_bow", "vasavi_shakti"],
    astras: ["bhargava_astras"],
    strengths: ["generosity", "archery", "loyalty"],
    weaknesses: ["humiliation-driven rivalry", "curses affecting decisive moments"],
    role_during_war: "Does not fight under Bhishma; enters after Day 10 and commands on Days 16-17.",
    death: "Killed by Arjuna on Day 17.",
    cross_references: ["days/day17.json", "weapons/vasavi_shakti.json"]
  }),
  character("drona", "Drona", {
    parents: ["bharadvaja"],
    children: ["ashvatthama"],
    kingdom: "kuru_service",
    students: ["arjuna", "bhima", "duryodhana", "ashvatthama", "dhrishtadyumna"],
    weapons: ["bow", "brahmastra"],
    skills: ["instruction", "archery", "formation strategy"],
    weaknesses: ["attachment to Ashvatthama", "obligation to Hastinapura"],
    role_during_war: "Senior Kaurava commander under Bhishma; supreme commander Days 11-15.",
    death: "Killed by Dhrishtadyumna after laying down arms on Day 15.",
    cross_references: ["days/day15.json"]
  }),
  character("yudhishthira", "Yudhishthira", {
    parents: ["kunti", "dharma"],
    kingdom: "indraprastha",
    weapons: ["spear", "bow"],
    skills: ["truthfulness", "governance", "dharma reasoning"],
    weaknesses: ["gambling vulnerability", "over-scrupulous hesitation"],
    role_during_war: "Pandava king whose capture becomes Drona's strategic goal.",
    role_after_war: "Rules Hastinapura after the war and receives Bhishma's teachings.",
    cross_references: ["days/day01.json", "after_war/yudhishthira_rule.json"]
  }),
  character("bhima", "Bhima", {
    parents: ["kunti", "vayu"],
    children: ["ghatotkacha", "sutasoma"],
    weapons: ["gada"],
    skills: ["mace fighting", "physical strength", "battlefield shock assault"],
    vows: ["Vows to kill Duryodhana and Duhshasana after Draupadi's humiliation."],
    role_during_war: "Kills many Kaurava brothers, Duhshasana, and finally defeats Duryodhana.",
    cross_references: ["days/day17.json", "days/day18.json"]
  }),
  character("draupadi", "Draupadi", {
    birth: "Born from Drupada's sacrifice along with Dhrishtadyumna.",
    parents: ["drupada"],
    children: ["prativindhya", "sutasoma", "shruta_kirti", "shatanika", "shrutasena"],
    kingdom: "panchala",
    relationships: ["wife of the five Pandavas"],
    strengths: ["moral courage", "memory of injustice", "political presence"],
    role_before_war: "Her humiliation in the dice hall becomes one of the central moral causes of the war.",
    role_after_war: "Loses her sons in Ashvatthama's night massacre.",
    cross_references: ["after_war/upapandava_massacre.json"]
  }),
  character("abhimanyu", "Abhimanyu", {
    parents: ["arjuna", "subhadra"],
    kingdom: "pandava_yadava",
    weapons: ["bow", "sword", "mace"],
    skills: ["chariot warfare", "partial knowledge of Chakravyuha entry"],
    role_during_war: "Fights brilliantly and dies in the Chakravyuha on Day 13.",
    death: "Killed unfairly by multiple Kaurava warriors after being trapped.",
    cross_references: ["days/day13.json"]
  })
];

const extraCharacterIds = [
  ["sanjaya", "Sanjaya"],
  ["dhritarashtra", "Dhritarashtra"],
  ["gandhari", "Gandhari"],
  ["kunti", "Kunti"],
  ["nakula", "Nakula"],
  ["sahadeva", "Sahadeva"],
  ["dhrishtadyumna", "Dhrishtadyumna"],
  ["shikhandi", "Shikhandi"],
  ["satyaki", "Satyaki"],
  ["shalya", "Shalya"],
  ["ashvatthama", "Ashvatthama"],
  ["kripa", "Kripa"],
  ["jayadratha", "Jayadratha"],
  ["ghatotkacha", "Ghatotkacha"],
  ["uttara_matsya", "Uttara of Matsya"],
  ["shveta", "Shveta"],
  ["yuyutsu", "Yuyutsu"],
  ["drupada", "Drupada"],
  ["virata", "Virata"],
  ["subhadra", "Subhadra"]
].map(([id, name]) => character(id, name, {
  role_during_war: "Seed character file created for expansion with source-verified details.",
  cross_references: ["days/day01.json"]
}));

function weapon(id, name, data) {
  return {
    id,
    file_type: "weapon",
    name,
    origin: data.origin || "To be expanded.",
    creator: data.creator || "Tradition varies or not specified.",
    owner: data.owner || null,
    previous_owners: data.previous_owners || [],
    powers: data.powers || [],
    limitations: data.limitations || [],
    how_obtained: data.how_obtained || "To be expanded.",
    when_used: data.when_used || [],
    against_whom_used: data.against_whom_used || [],
    consequences: data.consequences || [],
    related_stories: data.related_stories || [],
    hidden_facts: data.hidden_facts || [],
    frequently_asked_questions: data.frequently_asked_questions || [],
    references: commonReferences
  };
}

const weapons = [
  weapon("gandiva", "Gandiva", {
    origin: "Divine bow associated with Varuna and given to Arjuna during the Khandava episode.",
    owner: "arjuna",
    powers: ["Immense force", "Rapid arrow release", "Paired in tradition with inexhaustible quivers"],
    limitations: ["Requires Arjuna's skill; not a substitute for moral clarity, as Day 1 shows."],
    when_used: ["Throughout the war after Arjuna accepts Krishna's guidance."]
  }),
  weapon("panchajanya", "Panchajanya", { owner: "krishna", powers: ["Sacred battle sound"], when_used: ["Day 1 opening conch sequence."] }),
  weapon("devadatta", "Devadatta", { owner: "arjuna", powers: ["Heroic battle announcement"], when_used: ["Day 1 opening conch sequence."] }),
  weapon("paundra", "Paundra", { owner: "bhima", powers: ["Terrifying sound"], when_used: ["Day 1 opening conch sequence."] }),
  weapon("anantavijaya", "Anantavijaya", { owner: "yudhishthira", powers: ["Royal announcement"], when_used: ["Day 1 opening conch sequence."] }),
  weapon("sughosha", "Sughosha", { owner: "nakula", powers: ["Clear heroic sound"], when_used: ["Day 1 opening conch sequence."] }),
  weapon("manipushpaka", "Manipushpaka", { owner: "sahadeva", powers: ["Clear heroic sound"], when_used: ["Day 1 opening conch sequence."] }),
  weapon("sudarshana_chakra", "Sudarshana Chakra", { owner: "krishna", powers: ["Divine discus"], limitations: ["Krishna vows not to wield weapons in the war."], when_used: ["Not used as a weapon in the Kurukshetra war by Krishna."] }),
  weapon("vasavi_shakti", "Vasavi Shakti", { owner: "karna", origin: "Given by Indra in exchange for Karna's natural armor and earrings.", powers: ["One-use irresistible weapon"], when_used: ["Used against Ghatotkacha on the night of Day 14."] }),
  weapon("gada", "Gada", { owner: "multiple warriors", powers: ["Close combat crushing force"], when_used: ["Bhima and Duryodhana's mace tradition culminates on Day 18."] })
];

const hiddenGemTitles = [
  ["yuyutsu_crosses_over", "Yuyutsu Chooses Dharma Over Blood", "Critical/vulgate war-opening tradition"],
  ["hanuman_on_arjunas_banner", "Hanuman on Arjuna's Banner", "Epic tradition"],
  ["shalyas_bound_hospitality", "Shalya Bound by Hospitality", "Traditional narrative"],
  ["bhishmas_refusal_to_fight_shikhandi", "Bhishma's Refusal to Fight Shikhandi", "Critical/traditional core"],
  ["karna_not_fighting_under_bhishma", "Karna's Absence During Bhishma's Command", "Critical Edition aligned tradition"],
  ["sanjayas_divine_sight", "Sanjaya's Divine Sight", "Critical/traditional core"],
  ["arjunas_grief_as_yoga", "Arjuna's Grief as the First Yoga", "Later Gita chapter-title tradition"],
  ["draupadis_sons_as_upapandavas", "The Upapandavas as Separate Princes", "Epic tradition"],
  ["iravan_before_regional_cults", "Iravan Between Epic and Regional Worship", "Epic plus later regional tradition"],
  ["barbarika_later_tradition", "Barbarika and the Witness of the War", "Later regional tradition, not Critical Edition baseline"],
  ["krishnas_noncombatant_power", "Krishna's Power Without Weapons", "Philosophical interpretation"],
  ["viduras_absence_from_battle", "Vidura's Refusal of Kaurava Adharma", "Epic tradition"],
  ["gandharis_blindfold", "Gandhari's Blindfold", "Traditional narrative with interpretive layers"],
  ["bhishmas_bed_of_arrows_teachings", "Bhishma Teaches After Falling", "Critical/traditional core"],
  ["ashvatthamas_jewel", "Ashvatthama's Jewel", "Epic tradition"],
  ["dhrishtadyumnas_birth_purpose", "Dhrishtadyumna Born to Kill Drona", "Critical/traditional core"],
  ["shikhandi_amba_memory", "Shikhandi and Amba's Unfinished Vow", "Critical/traditional core with variants"],
  ["kuntis_silence_about_karna", "Kunti's Silence and the Cost of Secrecy", "Critical/traditional core"],
  ["ekalavya_absent_but_present", "Ekalavya's Shadow Over Drona's Ethics", "Adi Parva background"],
  ["bheemas_vows", "Bhima's Vows as Memory of the Dice Hall", "Sabha Parva and war fulfillment"],
  ["satyaki_and_krishna", "Satyaki as Vrishni Link to the Pandavas", "Epic tradition"],
  ["ulupi_and_iravan", "Ulupi, Iravan, and the Naga Connection", "Epic tradition"],
  ["ghatotkachas_necessary_death", "Ghatotkacha's Death Saves Arjuna", "Critical/traditional core"],
  ["jayadrathas_boon", "Jayadratha's Boon and Its Limit", "Epic tradition"],
  ["yudhishthiras_half_truth", "Yudhishthira's Half-Truth About Ashvatthama", "Critical/traditional core"],
  ["bhagadattas_elephant", "Bhagadatta and Supratika", "Epic tradition"],
  ["narayanastra_response", "The Only Defense Against Narayanastra", "Epic tradition"],
  ["karna_and_kunti_meeting", "Karna's Promise to Kunti", "Critical/traditional core"],
  ["shakunis_dice", "Shakuni's Dice and Later Legends", "Later traditions vary"],
  ["mausala_aftermath", "The Yadava End After the War", "Mausala Parva"]
];

const hiddenGems = hiddenGemTitles.map(([id, title, sourceTradition], index) => ({
  id,
  file_type: "hidden_gem",
  title,
  summary: paragraph(`${title} is a retrieval seed for a lesser-known Mahabharata topic. It should be expanded with source-specific passages, variant traditions, and cross-links before being treated as complete.`),
  source_tradition: sourceTradition,
  characters_involved: [],
  historical_context: "To be expanded with source-specific context.",
  moral_significance: "To be expanded with careful distinction between epic baseline and later devotional or regional interpretation.",
  frequently_asked_questions: [],
  expansion_priority: index < 10 ? "high" : "medium",
  references: commonReferences
}));

const previousBirths = [
  {
    id: "bhishma_vasu",
    file_type: "previous_birth",
    title: "Bhishma as One of the Vasus",
    source_status: "Critical/traditional core in the epic's backstory.",
    summary: "Devavrata/Bhishma is linked to the Vasus, whose curse leads to birth on earth. This explains his extraordinary nature and his relationship with Ganga.",
    disputed_or_variant_details: "Names and emphasis vary by retelling.",
    related_characters: ["bhishma", "ganga", "shantanu"]
  },
  {
    id: "shikhandi_amba",
    file_type: "previous_birth",
    title: "Shikhandi as Amba Reborn",
    source_status: "Critical/traditional core with regional elaborations.",
    summary: "Amba's humiliation and vow against Bhishma culminate in birth as Shikhandi, whose presence enables Bhishma's fall.",
    disputed_or_variant_details: "Gender-transition details and divine interventions vary across traditions.",
    related_characters: ["shikhandi", "amba", "bhishma"]
  },
  {
    id: "karna_sahasrakavacha",
    file_type: "previous_birth",
    title: "Karna and Sahasrakavacha",
    source_status: "Later/Purana-linked tradition; not to be presented as Critical Edition baseline without verification.",
    summary: "Some later traditions connect Karna with Sahasrakavacha, an earlier being with a thousand armors opposed by Nara-Narayana.",
    disputed_or_variant_details: "This is a karmic-retelling motif, not a universally accepted Mahabharata Critical Edition fact.",
    related_characters: ["karna", "arjuna", "krishna"]
  }
];

const kingdoms = [
  ["kuru", "Kuru/Hastinapura", "Central royal house divided between the Kauravas and Pandavas."],
  ["panchala", "Panchala", "Kingdom of Drupada, Draupadi, Dhrishtadyumna, and Shikhandi."],
  ["matsya", "Matsya", "Kingdom of Virata, shelter of the Pandavas during incognito exile."],
  ["madra", "Madra", "Kingdom of Shalya, maternal uncle of Nakula and Sahadeva."],
  ["dwaraka", "Dwaraka", "Krishna's Yadava polity and strategic support base."],
  ["gandhara", "Gandhara", "Kingdom associated with Gandhari and Shakuni."],
  ["sindhu", "Sindhu", "Kingdom of Jayadratha."],
  ["anga", "Anga", "Kingdom granted to Karna by Duryodhana."],
  ["kashi", "Kashi", "Important allied royal line in the epic world."],
  ["magadha", "Magadha", "Major eastern power with important earlier epic connections."]
].map(([id, name, summary]) => ({
  id,
  file_type: "kingdom",
  name,
  summary,
  rulers: [],
  alliances: [],
  war_role: "To be expanded.",
  references: commonReferences
}));

const glossary = [
  ["akshauhini", "A large ancient army unit consisting traditionally of 21,870 chariots, 21,870 elephants, 65,610 cavalry, and 109,350 infantry."],
  ["astra", "A supernatural or mantra-empowered weapon, often invoked rather than merely physically thrown."],
  ["shastra", "A conventional weapon used physically in battle."],
  ["dharma", "Duty, order, righteousness, law, and moral truth; meaning depends on context."],
  ["svadharma", "One's own role-bound duty."],
  ["vyuha", "A strategic battle formation."],
  ["ratha", "Chariot or chariot-warrior classification depending on context."],
  ["maharatha", "A great chariot-warrior capable of fighting many warriors at once."],
  ["dharma_yuddha", "War conducted under rules of righteous combat, though the Kurukshetra war gradually strains and breaks these rules."],
  ["gada", "Mace used in close combat."]
].map(([id, definition]) => ({ id, file_type: "glossary_term", definition, references: commonReferences }));

for (let day = 1; day <= 18; day++) {
  writeJson(`days/day${String(day).padStart(2, "0")}.json`, day === 1 ? day01 : makeSeedDay(day));
}

for (const item of [...characters, ...extraCharacterIds]) {
  writeJson(`characters/${item.id}.json`, item);
}

for (const item of weapons) {
  writeJson(`weapons/${item.id}.json`, item);
}

for (const item of kingdoms) {
  writeJson(`kingdoms/${item.id}.json`, item);
}

for (const item of hiddenGems) {
  writeJson(`hidden_gems/${item.id}.json`, item);
}

for (const item of previousBirths) {
  writeJson(`previous_births/${item.id}.json`, { ...item, references: commonReferences });
}

for (const item of glossary) {
  writeJson(`glossary/${item.id}.json`, item);
}

writeJson("genealogy/kuru_line.json", {
  id: "kuru_line",
  file_type: "genealogy",
  title: "Kuru Line Genealogy",
  summary: "Seed genealogy linking Shantanu, Ganga, Satyavati, Bhishma, Vyasa, Dhritarashtra, Pandu, Vidura, the Kauravas, and the Pandavas.",
  nodes: ["shantanu", "ganga", "satyavati", "bhishma", "vyasa", "dhritarashtra", "pandu", "vidura", "gandhari", "kunti", "madri", "kauravas", "pandavas"],
  relationships: [],
  references: commonReferences
});

writeJson("relationships/pandava_alliance.json", {
  id: "pandava_alliance",
  file_type: "relationship_map",
  title: "Pandava Alliance at Kurukshetra",
  summary: "Seed relationship map for the coalition supporting the Pandavas.",
  members: ["pandavas", "krishna", "panchala", "matsya", "satyaki", "dhrishtadyumna", "shikhandi", "abhimanyu", "draupadi_sons"],
  references: commonReferences
});

writeJson("after_war/yudhishthira_rule.json", {
  id: "yudhishthira_rule",
  file_type: "after_war",
  title: "Yudhishthira's Rule After the War",
  summary: "Seed file for the post-war reign, grief, Bhishma's teachings, Ashvamedha, and eventual Mahaprasthana.",
  references: commonReferences
});

writeJson("after_war/upapandava_massacre.json", {
  id: "upapandava_massacre",
  file_type: "after_war",
  title: "Ashvatthama's Night Massacre",
  summary: "Seed file for the post-battle night attack in which Ashvatthama kills the sleeping sons of Draupadi and other survivors in the Pandava camp.",
  references: commonReferences
});

writeJson("philosophy/dharma_yuddha.json", {
  id: "dharma_yuddha",
  file_type: "philosophy",
  title: "Dharma-Yuddha",
  summary: "Rules and ideals of righteous warfare, including comparable combat, no fighting after sunset, protection of noncombatants, and the war's gradual erosion of these rules.",
  references: commonReferences
});

writeJson("philosophy/nishkama_karma.json", {
  id: "nishkama_karma",
  file_type: "philosophy",
  title: "Nishkama Karma",
  summary: "Action without attachment to fruits, taught by Krishna to Arjuna in the Bhagavad Gita and central to Day 1.",
  references: commonReferences
});

writeJson("philosophy/svadharma.json", {
  id: "svadharma",
  file_type: "philosophy",
  title: "Svadharma",
  summary: "One's own duty according to role, nature, and circumstance. In the Gita it is central to Krishna's instruction to Arjuna.",
  references: commonReferences
});

writeJson("bhagavad_gita/bg_overview.json", {
  id: "bg_overview",
  file_type: "bhagavad_gita",
  title: "Bhagavad Gita Overview",
  summary: "Krishna's teaching to Arjuna before combat on Day 1, covering grief, self, duty, action, knowledge, devotion, divine manifestation, and surrender.",
  chapters: Array.from({ length: 18 }, (_, index) => `bg_chapter_${String(index + 1).padStart(2, "0")}`),
  references: commonReferences
});

for (let chapter = 1; chapter <= 18; chapter++) {
  writeJson(`bhagavad_gita/bg_chapter_${String(chapter).padStart(2, "0")}.json`, {
    id: `bg_chapter_${String(chapter).padStart(2, "0")}`,
    file_type: "bhagavad_gita_chapter",
    chapter_number: chapter,
    title: `Bhagavad Gita Chapter ${chapter}`,
    summary: "Seed chapter file pending verse-level expansion.",
    day_context: "Spoken on Day 1 before the battle begins.",
    references: commonReferences
  });
}

writeJson("important_places/kurukshetra.json", {
  id: "kurukshetra",
  file_type: "important_place",
  name: "Kurukshetra",
  summary: "The field of the Kuru lineage and the dharma-kshetra where the war is fought and the Bhagavad Gita is taught.",
  related_days: Array.from({ length: 18 }, (_, index) => `days/day${String(index + 1).padStart(2, "0")}.json`),
  references: commonReferences
});

writeJson("timeline/war_overview.json", {
  id: "war_overview",
  file_type: "timeline",
  title: "Kurukshetra War Overview",
  days: Array.from({ length: 18 }, (_, index) => ({
    day_number: index + 1,
    file: `days/day${String(index + 1).padStart(2, "0")}.json`,
    title: index === 0 ? day01.title : daySeeds[index + 1][0]
  })),
  references: commonReferences
});

writeJson("hidden_gems/index.json", {
  id: "hidden_gems_index",
  file_type: "index",
  count: hiddenGems.length,
  items: hiddenGems.map((item) => `hidden_gems/${item.id}.json`),
  references: commonReferences
});

writeJson("previous_births/index.json", {
  id: "previous_births_index",
  file_type: "index",
  items: previousBirths.map((item) => `previous_births/${item.id}.json`),
  references: commonReferences
});

console.log(`Generated Mahabharata knowledge base at ${root}`);

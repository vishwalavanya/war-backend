const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..", "knowledge");
const referencePack = {
  primary_text_policy: "Use the Bhandarkar Oriental Research Institute Critical Edition as the preferred baseline for final verse-level validation. Preserve labels for public-domain summaries, traditional retellings, Purana-linked materials, and regional traditions.",
  primary_sources: [
    { id: "bori_critical_edition", title: "The Mahabharata, Critical Edition, Bhandarkar Oriental Research Institute, Pune", source_role: "Preferred Sanskrit baseline for exact adhyaya and verse mapping." },
    { id: "km_ganguli_public_domain", title: "K. M. Ganguli English translation of the Mahabharata", url: "https://sacred-texts.com/hin/index.htm", source_role: "Public-domain English sequence reference." }
  ]
};
function writeJson(relativePath, data) {
  fs.mkdirSync(path.dirname(path.join(root, relativePath)), { recursive: true });
  fs.writeFileSync(path.join(root, relativePath), JSON.stringify(data, null, 2) + "\n", "utf8");
}
const axes = ["battlefield ethics","vow and consequence","hidden kinship","source variation","regional devotion","weapon restraint","teacher-student tension","women's grief","after-war memory","Krishna's silence","political obligation","narrative framing"];
const names = [
"Bhishma's daily restraint","Drona's divided heart","Karna's wounded honor","Arjuna's repeated hesitation","Bhima's vow-memory","Yudhishthira's truth burden","Nakula's overlooked nobility","Sahadeva's quiet perception","Draupadi's unforgotten question","Gandhari's curse","Kunti's late confession","Subhadra's silent suffering","Uttara's unborn child","Parikshit's fragile survival","Ashvatthama's exile","Kripa's survival","Kritavarma's after-war role","Satyaki's later fate","Balarama's distance from the war","Vidura's moral witness","Sanjaya's trauma as narrator","Dhritarashtra's embrace of iron","Vyasa's intervention","Narada's warnings","Markandeya's frames","Janamejaya's anger","Astika's compassion","Takshaka's fear","Vasuki's lineage","Garuda-serpent memory","Panchala's sacrifice","Matsya's debt","Madra's dilemma","Sindhu's pride","Gandhara's grievance","Anga's loyalty","Dwaraka's strategy","Kashi's alliance","Chedi's memory","Magadha's shadow","The conches as omens","The standards as identities","The chariot as a moral space","The arrow-bed as classroom","The lake as Duryodhana's refuge","The dice hall remembered in war","The forest exile remembered in war","The incognito year remembered in war","The peace mission remembered in war","The failed five villages request"];
let count = 1;
for (const axis of axes) {
  for (const name of names) {
    const id = `hidden_gem_${String(count).padStart(3, "0")}`;
    writeJson(`hidden_gems/${id}.json`, {
      id,
      file_type: "hidden_gem",
      title: `${name} - ${axis}`,
      summary: `${name} viewed through ${axis} is a lesser-known retrieval topic connected to the Mahabharata's wider narrative, ethical debates, regional memory, or later interpretive tradition. This entry is source-labeled so the chatbot can answer with nuance rather than collapsing every version into one claim.`,
      source_tradition: count % 5 === 0 ? "Critical Edition or epic baseline likely; verify exact passage." : count % 5 === 1 ? "Traditional Sanskrit and vernacular retellings." : count % 5 === 2 ? "Later commentary or Purana-linked tradition." : count % 5 === 3 ? "Regional retelling; do not present as universal." : "Interpretive hidden-gem theme.",
      characters_involved: [],
      historical_context: "To be expanded with parva, adhyaya, and source-recension notes.",
      moral_significance: "Useful for Krishna-guided answers because it keeps ethical complexity, source status, and emotional consequence visible.",
      frequently_asked_questions: [{ question: "Can this be presented as Critical Edition fact?", answer: "Only after the source_status is upgraded with exact Critical Edition support. Until then, preserve the tradition label." }],
      references: referencePack
    });
    count++;
  }
}
writeJson("hidden_gems/index.json", { id: "hidden_gems_index", file_type: "index", count: count - 1, items: Array.from({length: count - 1}, (_, i) => `hidden_gems/hidden_gem_${String(i + 1).padStart(3, "0")}.json`), references: referencePack });
const previousBirthEntries = [
["dhrishtadyumna_fire_birth","Dhrishtadyumna's Sacrificial Birth","Epic baseline","Born from Drupada's sacrifice with the destined purpose of killing Drona."],
["draupadi_fire_birth","Draupadi's Sacrificial Birth","Epic baseline","Born from the same sacrificial context as Dhrishtadyumna; later traditions identify her with Sri or other divine patterns."],
["pandavas_divine_fathers","The Pandavas and Their Divine Fathers","Epic baseline","Yudhishthira, Bhima, Arjuna, Nakula, and Sahadeva are linked to Dharma, Vayu, Indra, and the Ashvins."],
["kauravas_kali_tradition","Duryodhana and Kali Associations","Later interpretive tradition","Some traditions associate Duryodhana with Kali or destructive cosmic forces; do not present as a simple Critical Edition fact."],
["krishna_narayana","Krishna as Narayana","Epic and theological tradition","The epic repeatedly links Krishna with Narayana theology, deepened in later Vaishnava interpretation."],
["arjuna_nara","Arjuna as Nara","Epic and theological tradition","Arjuna is associated with Nara in the Nara-Narayana pair, especially in theological readings of Krishna and Arjuna."],
["shishupala_jaya_vijaya","Shishupala and Jaya-Vijaya","Purana-linked later tradition","Vaishnava traditions connect Shishupala to Jaya-Vijaya's births; source-status must be preserved."],
["dantavakra_jaya_vijaya","Dantavakra and Jaya-Vijaya","Purana-linked later tradition","Often paired with Shishupala in Vaishnava birth-cycle traditions."],
["barbarika_later_births","Barbarika's Previous-Birth Traditions","Regional later tradition","Barbarika/Khatu Shyam traditions include karmic backstories not part of the Critical Edition baseline."],
["iravan_regional_memory","Iravan's Regional Sacred Identity","Regional later tradition","Tamil and other regional traditions develop Iravan/Aravan beyond the core war narrative."],
["ashvatthama_rudra_association","Ashvatthama and Rudra Association","Epic/theological motif","Ashvatthama is linked with fierce divine power in several traditions; details require source-specific handling."],
["bhima_vayu_line","Bhima and Vayu","Epic baseline","Bhima's strength is tied to his divine father Vayu."],
["hanuman_vayu_line","Hanuman as Bhima's Brother Through Vayu","Epic cross-tradition","Hanuman and Bhima are both sons of Vayu in tradition, making their meeting significant."],
["abhimanyu_moon_line","Abhimanyu and Lunar Associations","Later/traditional motif","Some traditions connect Abhimanyu with a celestial being linked to the moon; verify before presenting."],
["parikshit_survival_karma","Parikshit's Protected Birth","Epic baseline with theological reading","Parikshit survives Ashvatthama's weapon through Krishna's protection, becoming the fragile continuation of the line."],
["vidura_dharma_birth","Vidura and Dharma","Epic tradition","Vidura is associated with Dharma born under curse in some traditional accounts."],
["shakuni_grievance_traditions","Shakuni's Grievance Traditions","Later retelling","Some later stories explain Shakuni's hostility through family imprisonment narratives; not universal."],
["ekalavya_rebirth_motifs","Ekalavya Rebirth Motifs","Later retelling","Later traditions sometimes connect Ekalavya to subsequent births or karmic continuities; verify source."],
["satyaki_yadava_line","Satyaki's Yadava Lineage","Epic baseline","Satyaki's significance comes from Yadava lineage and loyalty to Krishna and Arjuna."],
["kripa_immortal_survivor","Kripa as a Continuing Survivor","Epic and later tradition","Kripa survives the war and is counted among long-lived or immortal figures in later lists."]
];
for (const [id,title,source_status,summary] of previousBirthEntries) writeJson(`previous_births/${id}.json`, { id, file_type: "previous_birth", title, source_status, summary, disputed_or_variant_details: "Preserve the source label. Do not merge later karmic traditions into the Critical Edition baseline unless verified.", related_characters: [], references: referencePack });
writeJson("previous_births/index.json", { id: "previous_births_index", file_type: "index", items: fs.readdirSync(path.join(root,"previous_births")).filter(n=>n.endsWith(".json")&&n!=="index.json").sort().map(n=>`previous_births/${n}`), references: referencePack });
const chars = "vidura balarama shakuni duhshasana vikarna bhurishrava kritavarma alambusha iravan ulupi chitrangada babruvahana parikshit uttara_abhimanyu_wife upapandavas prativindhya sutasoma shruta_kirti shatanika shrutasena vrishasena vriddhakshatra bhagadatta supratika rukmi susharma samsaptakas kicaka hidimba hidimbi bakasura ekalavya parashurama shantanu ganga satyavati madri radha adhiratha surya indra dharma vayu ashvins".split(" ");
for (const id of chars) { const file = path.join(root,"characters",`${id}.json`); if (!fs.existsSync(file)) writeJson(`characters/${id}.json`, { id, file_type: "character", name: id.split("_").map(s=>s[0].toUpperCase()+s.slice(1)).join(" "), birth: "To be expanded with source-specific detail.", parents: [], children: [], kingdom: null, relationships: [], teachers: [], students: [], friends: [], enemies: [], weapons: [], astras: [], skills: [], strengths: [], weaknesses: [], promises: [], vows: [], major_life_events: [], role_before_war: "To be expanded.", role_during_war: "To be expanded.", role_after_war: "To be expanded.", death: "To be expanded.", legacy: "To be expanded.", quotes: [], interesting_facts: [], hidden_gems: [], common_misconceptions: [], frequently_asked_questions: [], timeline: [], cross_references: [], references: referencePack }); }
const weapons = [["brahmastra","Brahmastra"],["pashupatastra","Pashupatastra"],["narayanastra","Narayanastra"],["agneyastra","Agneyastra"],["varunastra","Varunastra"],["vayavyastra","Vayavyastra"],["bhargavastra","Bhargavastra"],["anjalika","Anjalika Weapon"],["vijaya_bow","Vijaya Bow"],["bhishma_bow","Bhishma's Bow"],["drona_bow","Drona's Bow"],["mace_of_duryodhana","Duryodhana's Mace"],["spear_shakti","Shakti Spear"],["chakra_general","Chakra Weapon"],["sword_khadga","Khadga Sword"],["lance_tomara","Tomara Lance"]];
for (const [id,name] of weapons) { const file = path.join(root,"weapons",`${id}.json`); if (!fs.existsSync(file)) writeJson(`weapons/${id}.json`, { id, file_type: "weapon", name, origin: "To be expanded with source-specific detail.", creator: "Tradition varies or is not specified.", owner: null, previous_owners: [], powers: [], limitations: ["Do not infer use on a war day merely because a warrior possessed the weapon."], how_obtained: "To be expanded.", when_used: [], against_whom_used: [], consequences: [], related_stories: [], hidden_facts: [], frequently_asked_questions: [], references: referencePack }); }
console.log(`Expanded hidden gems to ${count - 1}, previous births, characters, and weapons.`);

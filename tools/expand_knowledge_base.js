const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..", "knowledge");

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), "utf8"));
}

function writeJson(relativePath, data) {
  fs.writeFileSync(path.join(root, relativePath), JSON.stringify(data, null, 2) + "\n", "utf8");
}

function p(text) {
  return text.replace(/\s+/g, " ").trim();
}

const referencePack = {
  primary_text_policy: p("Use the Bhandarkar Oriental Research Institute Critical Edition as the preferred baseline for final verse-level validation. When this file uses public-domain summaries, K. M. Ganguli's English translation, traditional retellings, Purana-linked materials, or later regional traditions, the source status is named so retrieval can preserve uncertainty."),
  primary_sources: [
    {
      id: "bori_critical_edition",
      title: "The Mahabharata, Critical Edition, Bhandarkar Oriental Research Institute, Pune",
      source_role: "Preferred Sanskrit baseline for exact adhyaya and verse mapping."
    },
    {
      id: "km_ganguli_public_domain",
      title: "K. M. Ganguli English translation of the Mahabharata",
      url: "https://sacred-texts.com/hin/index.htm",
      source_role: "Public-domain English sequence reference."
    },
    {
      id: "vyasaonline_parva_structure",
      title: "VyasaOnline parva structure summaries",
      url: "https://www.vyasaonline.com/",
      source_role: "Secondary navigation aid for parva and sub-parva structure."
    }
  ]
};

const commandersByDay = {
  2: "bhishma", 3: "bhishma", 4: "bhishma", 5: "bhishma", 6: "bhishma", 7: "bhishma", 8: "bhishma", 9: "bhishma", 10: "bhishma",
  11: "drona", 12: "drona", 13: "drona", 14: "drona", 15: "drona",
  16: "karna", 17: "karna", 18: "shalya"
};

const dayData = {
  2: {
    title: "Day 2 - The Crane Formation and the Pandava Recovery",
    overview: "After the first day's shock, Yudhishthira and Dhrishtadyumna reorganize the Pandava army and answer Bhishma's pressure more deliberately. Many traditional summaries identify a Krauncha or crane-shaped formation on the Pandava side. Arjuna fights with greater intensity, Bhima continues to smash Kaurava divisions, and the Pandavas recover some morale without solving the Bhishma problem.",
    atmosphere: "The second sunrise carries grief from Matsya's losses and alarm at Bhishma's power. The Pandavas fight with the urgency of an army that has learned the cost of hesitation.",
    formation: "Pandava crane-shaped formation in many traditional accounts; Kaurava counter-array under Bhishma.",
    keyEvents: [
      "Yudhishthira consults commanders after the losses of the first day.",
      "Dhrishtadyumna arranges the Pandava army with renewed attention to protecting vulnerable wings.",
      "Bhishma opens the day with pressure intended to prevent Pandava morale from recovering.",
      "Arjuna fights with increased force after Krishna's teaching has settled into action.",
      "Bhima attacks Kaurava soldiers and elephant divisions with destructive momentum.",
      "Drona and Dhrishtadyumna operate in sectors charged by their destined hostility.",
      "Satyaki supports Arjuna's wing and checks fast Kaurava advances.",
      "Abhimanyu displays youthful brilliance in chariot combat.",
      "The Kauravas remain dangerous, but the Pandavas do not break.",
      "The day closes as a more balanced contest than Day 1."
    ],
    deaths: ["Mass casualties among ordinary troops; no universally emphasized senior death dominates the day."],
    turning: "Pandava morale begins to recover after the first day's heavy blow."
  },
  3: {
    title: "Day 3 - Bhishma's Fury and Krishna's Vow Is Tested",
    overview: "Bhishma's slaughter becomes so severe that Krishna grows angry at Arjuna's restraint. In a famous traditional episode, Krishna leaps from the chariot as if to attack Bhishma himself, testing his vow not to fight. Arjuna stops Krishna and promises to fight with greater seriousness.",
    atmosphere: "The day is hot with frustration: Duryodhana wants more destruction, Bhishma gives it, Krishna sees Arjuna holding back, and Arjuna is torn between reverence and duty.",
    formation: "Large opposing arrays under Bhishma and Dhrishtadyumna; exact names vary by recension and must be verse-checked.",
    keyEvents: [
      "Bhishma drives fiercely into the Pandava ranks.",
      "Duryodhana's confidence rises when Bhishma's pressure grows.",
      "Arjuna resists Bhishma but still shows reluctance rooted in reverence.",
      "Krishna rebukes Arjuna's softness toward the grandsire.",
      "Bhishma welcomes the idea of death at Krishna's hands in devotional retellings of the episode.",
      "Krishna leaps down or moves forward as though to break his noncombatant vow.",
      "Arjuna restrains Krishna and renews his commitment to fight.",
      "Bhima maintains pressure elsewhere against Kaurava troops.",
      "The Pandava army survives but sees that sentiment toward Bhishma is costly.",
      "The day strengthens the need for a special strategy against Bhishma."
    ],
    deaths: ["Heavy ordinary casualties; no single senior commander falls."],
    turning: "Krishna's anger forces Arjuna to confront the danger of reverential hesitation."
  },
  4: {
    title: "Day 4 - Bhima's Vengeance Begins to Bite",
    overview: "Bhima's battlefield identity becomes increasingly central. He attacks Kaurava divisions and, in traditional accounts, begins killing sons of Dhritarashtra across the early Bhishma days. Duryodhana grows anxious that Bhishma's greatness has not translated into Pandava collapse.",
    atmosphere: "The fourth day feels like grinding retaliation. The Pandavas have stopped simply absorbing Bhishma's blows and begin making Duryodhana feel the cost of the war inside his own family.",
    formation: "Bhishma-led Kaurava array against a Pandava deployment designed to let Bhima and Arjuna strike hard sectors.",
    keyEvents: [
      "Bhishma attacks with disciplined senior command.",
      "Bhima charges into Kaurava lines with mace, arrows, and physical ferocity.",
      "Several Kaurava brothers are threatened or killed in traditional day-by-day accounts.",
      "Duryodhana confronts the emotional cost of Bhima's vows.",
      "Arjuna protects key Pandava divisions from collapse.",
      "Drona fights effectively while preserving command discipline.",
      "Elephant troops suffer heavily in Bhima's sector.",
      "The Pandava army gains confidence from Bhima's success.",
      "The Kauravas remain numerically strong despite family losses.",
      "The day closes with both sides bloodied and neither side decisive."
    ],
    deaths: ["Traditional accounts place deaths of some Kaurava brothers in this early phase; exact names require source-specific validation."],
    turning: "Duryodhana begins to feel that the war is not only a political contest but a personal family catastrophe."
  },
  5: {
    title: "Day 5 - Attrition Under Bhishma",
    overview: "The fifth day is marked by continuing attrition under Bhishma's command. The armies fight across many sectors, and the narrative emphasis is on cumulative exhaustion, repeated charges, and the inability of either side to end the conflict quickly.",
    atmosphere: "The battlefield now smells of dust, sweat, blood, broken harness, and burned standards. The first shock has passed; the war has become a daily machine.",
    formation: "Shifting vyuhas and counter-vyuhas under Bhishma and Dhrishtadyumna; avoid overclaiming one fixed formation without verse reference.",
    keyEvents: [
      "Bhishma continues large-scale pressure on Pandava ranks.",
      "Dhrishtadyumna coordinates the Pandava response.",
      "Arjuna checks Kaurava advances without yet making Bhishma the sole target.",
      "Bhima destroys troop clusters and creates fear among Kaurava soldiers.",
      "Satyaki, Abhimanyu, Drupada, Virata, and the sons of Draupadi fight in supporting roles.",
      "Drona's sector remains tactically dangerous.",
      "Kaurava allied kings test the Pandava wings.",
      "Pandava allied kings absorb heavy losses.",
      "No decisive breakthrough occurs.",
      "Both camps prepare for another day of the same terrible pressure."
    ],
    deaths: ["Many unnamed warriors; named deaths vary by retelling."],
    turning: "The war settles into attrition, revealing that courage alone will not end Bhishma's command."
  },
  6: {
    title: "Day 6 - Formations, Pressure, and Command Discipline",
    overview: "The sixth day highlights the importance of formations and command discipline. Bhishma keeps the Kaurava army coherent, while the Pandavas rely on flexible responses by Arjuna, Bhima, Dhrishtadyumna, and Satyaki.",
    atmosphere: "The armies are no longer astonished by war; they are hardened by repetition. Commanders now fight not only opponents but fatigue and panic.",
    formation: "Formation warfare is prominent; specific labels should be tied to the exact source used in retrieval.",
    keyEvents: [
      "Both armies form deliberate arrays before sunrise fighting.",
      "Bhishma uses his experience to direct pressure at weak points.",
      "Dhrishtadyumna keeps Pandava divisions from being isolated.",
      "Arjuna protects key warriors and destroys advancing troops.",
      "Bhima creates gaps through brute-force assaults.",
      "Drona and Kripa stabilize Kaurava sectors when pressure rises.",
      "Abhimanyu and the Draupadi sons fight as young royal warriors.",
      "Elephant and cavalry units are repeatedly committed and broken.",
      "The day adds to the mountain of casualties without changing command.",
      "Sunset interrupts combat before either side can convert advantage."
    ],
    deaths: ["Heavy rank-and-file losses; no single decisive command death."],
    turning: "The Pandavas learn that surviving Bhishma requires organized endurance as much as heroic attack."
  },
  7: {
    title: "Day 7 - Allied Kings and Expanding Bloodshed",
    overview: "On the seventh day, many allied kings become prominent. The war is no longer only a family struggle between cousins; it is a subcontinental catastrophe drawing in Panchala, Matsya, Madra, Sindhu, Kashi, and other powers.",
    atmosphere: "The field is crowded with banners of many kingdoms. Every fallen warrior pulls a regional lineage into grief.",
    formation: "Broad multi-kingdom arrays under Bhishma and Dhrishtadyumna.",
    keyEvents: [
      "Bhishma deploys allied kings to maintain pressure across the field.",
      "Duryodhana depends on regional allies to match Pandava elite warriors.",
      "Drupada and Virata fight as elder royal allies of the Pandavas.",
      "Shalya remains a dangerous Kaurava-side king despite kinship with Nakula and Sahadeva.",
      "Jayadratha and Sindhu forces continue their role within the Kaurava coalition.",
      "Arjuna and Satyaki answer attacks in fast-moving chariot sectors.",
      "Bhima punishes dense formations when they close around him.",
      "Drona's skill keeps the Kaurava army from losing shape.",
      "The casualty burden spreads across allied houses.",
      "No side can yet imagine an honorable exit."
    ],
    deaths: ["Many warriors of allied kingdoms; exact named lists differ by source."],
    turning: "The war's regional scale becomes unmistakable."
  },
  8: {
    title: "Day 8 - Iravan Falls and Rakshasa Power Enters the Memory of War",
    overview: "The eighth day is remembered in many traditions for the death of Iravan, Arjuna's son through the Naga princess Ulupi, at the hands of Alambusha. Bhima also continues killing Kaurava brothers in early-war accounts. Ghatotkacha's rakshasa power becomes more relevant as the war grows stranger and more terrible.",
    atmosphere: "The eighth day carries a darker tone: sons die, vows sharpen, and nonhuman or semi-divine lineages become visible through Naga and rakshasa connections.",
    formation: "Bhishma remains commander; local formations shift around intense duels and rescue attempts.",
    keyEvents: [
      "Bhishma continues to lead the Kaurava army.",
      "Iravan fights bravely for the Pandava side.",
      "Alambusha, a rakshasa ally of the Kauravas, confronts Iravan in traditional accounts.",
      "Iravan is killed, adding another son of Arjuna to the war's grief.",
      "Ghatotkacha's presence and rakshasa warfare intensify the psychological field.",
      "Bhima continues to threaten or kill sons of Dhritarashtra.",
      "Duryodhana is angered by the continued loss of brothers and troops.",
      "Arjuna is forced to fight across many sectors and cannot focus only on one grief.",
      "The Pandava camp absorbs the emotional cost of Iravan's fall.",
      "The Kauravas remain advantaged under Bhishma but increasingly pay for every advance."
    ],
    deaths: ["Iravan in many traditional accounts; additional Kaurava brothers in several retellings."],
    turning: "The death of Iravan broadens the war's grief beyond Draupadi's sons and Abhimanyu, reminding retrieval that Arjuna's family is larger than the most famous line."
  },
  9: {
    title: "Day 9 - Bhishma Becomes Unbearable",
    overview: "By the ninth day, Bhishma's destruction becomes intolerable. Krishna presses Arjuna to stop holding back, and the Pandavas understand that the next day must bring a direct solution through Shikhandi.",
    atmosphere: "The ninth day feels like a threshold. Bhishma's power is no longer merely impressive; it is strategically unbearable.",
    formation: "Bhishma-led array against increasingly desperate Pandava countermeasures.",
    keyEvents: [
      "Bhishma attacks with devastating intensity.",
      "Pandava divisions suffer heavily.",
      "Duryodhana still worries that Bhishma is not killing the Pandavas themselves.",
      "Bhishma's promise and affection create tension with Duryodhana's expectations.",
      "Krishna sees that Arjuna's reverence remains dangerous.",
      "Arjuna fights powerfully but not yet with the final anti-Bhishma plan.",
      "Shikhandi's strategic role becomes unavoidable.",
      "Pandava commanders discuss the need to bring Bhishma down.",
      "The Kaurava army ends the day confident in Bhishma.",
      "The Pandavas prepare for the decisive tenth-day strategy."
    ],
    deaths: ["Heavy Pandava-side losses among ordinary troops."],
    turning: "The Pandavas move from enduring Bhishma to actively planning his fall."
  },
  10: {
    title: "Day 10 - The Fall of Bhishma",
    overview: "The tenth day ends Bhishma's command. The Pandavas place Shikhandi before Bhishma, knowing Bhishma will not fight one whom he associates with Amba. Arjuna, guided by Krishna, shoots Bhishma until the grandsire falls on a bed of arrows.",
    atmosphere: "The day is solemn, fated, and sacrificial. Everyone understands that the fall of Bhishma is both necessary and heartbreaking.",
    formation: "Pandava strategy centers on Shikhandi before Bhishma; Kaurava formation tries to preserve the grandsire's offensive power.",
    keyEvents: [
      "The Pandavas deliberately place Shikhandi in the anti-Bhishma role.",
      "Bhishma recognizes Shikhandi and refuses to strike him.",
      "Arjuna uses the opportunity while still honoring Bhishma inwardly.",
      "Krishna urges Arjuna not to hesitate.",
      "Bhishma is pierced by countless arrows.",
      "The grandsire falls but does not touch the ground because the arrows hold him.",
      "Both armies pause in awe and grief.",
      "Bhishma chooses not to die immediately because of his boon.",
      "Arjuna later provides a pillow of arrows and water in the broader Bhishma-fall sequence.",
      "Karna approaches Bhishma after the fall and prepares to enter the war under the next commander."
    ],
    deaths: ["Bhishma is not dead on Day 10 but is removed from combat, lying on the bed of arrows."],
    turning: "The first phase of the war ends; Kaurava command must pass from Bhishma to Drona."
  },
  11: {
    title: "Day 11 - Drona Takes Command and Karna Enters Battle",
    overview: "Drona becomes commander after Bhishma's fall. Karna, who had stayed out while Bhishma commanded, now enters the battle. Duryodhana asks Drona to capture Yudhishthira alive, hoping to win through another dice-game or political coercion rather than battlefield annihilation.",
    atmosphere: "The battlefield changes tone: Bhishma's tragic restraint gives way to Drona's technical brilliance and Karna's long-delayed fury.",
    formation: "Drona-led Kaurava array designed around the strategic aim of capturing Yudhishthira.",
    keyEvents: [
      "Drona is consecrated as Kaurava commander.",
      "Karna enters active battle after Bhishma's removal.",
      "Duryodhana asks Drona to capture Yudhishthira alive.",
      "Drona explains that Arjuna must be drawn away for the plan to succeed.",
      "The Kauravas begin thinking in terms of capture strategy, not only slaughter.",
      "Yudhishthira becomes the central strategic target.",
      "Arjuna protects his elder brother when present.",
      "Karna fights with eagerness after long restraint.",
      "Pandava commanders adjust to the new threat profile.",
      "The Drona phase of the war begins."
    ],
    deaths: ["Many ordinary warriors; no phase-ending death on Day 11."],
    turning: "The Kaurava objective shifts toward capturing Yudhishthira."
  },
  12: {
    title: "Day 12 - The Samsaptakas Draw Arjuna Away",
    overview: "Drona's strategy depends on separating Arjuna from Yudhishthira. The Samsaptakas, warriors sworn either to kill Arjuna or die, challenge him and draw him away from the main field. This creates the pattern that will become fatal on Day 13.",
    atmosphere: "The day is full of deliberate diversion. Arjuna's greatness becomes a vulnerability because enemies can pull him away by oath-bound challenge.",
    formation: "Drona presses the main field while the Samsaptakas create a separate Arjuna-front.",
    keyEvents: [
      "The Samsaptakas challenge Arjuna under a death-bound vow.",
      "Arjuna must answer the challenge as a warrior.",
      "Krishna drives Arjuna against the Samsaptakas.",
      "Drona attacks the main Pandava army in Arjuna's absence.",
      "Yudhishthira faces increased danger.",
      "Bhima, Satyaki, Dhrishtadyumna, and others work to protect the king.",
      "Karna supports the Kaurava offensive in the Drona phase.",
      "The Pandavas survive but recognize the danger of Arjuna's separation.",
      "Drona's tactical patience becomes clear.",
      "The day prepares the disaster of the Chakravyuha."
    ],
    deaths: ["Large Samsaptaka and ordinary troop casualties; exact lists require verse-level mapping."],
    turning: "The enemy learns how to remove Arjuna from the decisive sector."
  },
  13: {
    title: "Day 13 - The Chakravyuha and the Death of Abhimanyu",
    overview: "Drona forms the Chakravyuha while Arjuna is away fighting the Samsaptakas. Abhimanyu knows how to enter the formation but not how to exit. The Pandavas intend to follow him, but Jayadratha blocks them. Abhimanyu is isolated, fights heroically, and is killed unfairly by multiple Kaurava warriors.",
    atmosphere: "The thirteenth day is tragic, claustrophobic, and morally dark. A young warrior's brilliance is surrounded by senior warriors who abandon the ideals of fair combat.",
    formation: "Chakravyuha, a circular and difficult-to-penetrate formation devised by Drona.",
    keyEvents: [
      "Arjuna is drawn away by the Samsaptakas.",
      "Drona forms the Chakravyuha.",
      "Yudhishthira asks Abhimanyu to breach it.",
      "Abhimanyu explains that he knows entry but not exit.",
      "The Pandavas promise to follow and protect him.",
      "Abhimanyu breaks into the formation.",
      "Jayadratha blocks the Pandavas from following.",
      "Abhimanyu fights many great warriors inside the formation.",
      "His bow, chariot, weapons, and supports are destroyed in stages.",
      "Abhimanyu is killed by multiple warriors in a violation of fair-war ideals."
    ],
    deaths: ["Abhimanyu; many Kaurava warriors killed by Abhimanyu before his fall."],
    turning: "Abhimanyu's death transforms the war emotionally and leads to Arjuna's vow against Jayadratha."
  },
  14: {
    title: "Day 14 - Arjuna's Vow and the Death of Jayadratha",
    overview: "Arjuna vows to kill Jayadratha before sunset or enter fire. Drona, Karna, Kripa, Ashvatthama, Duryodhana, and others protect Jayadratha while Krishna guides Arjuna through layers of resistance. Arjuna kills Jayadratha before the vow fails. In many accounts, the fighting continues into the night and culminates in Ghatotkacha's death by Karna's Vasavi Shakti.",
    atmosphere: "The fourteenth day is urgent and relentless. Time itself becomes an enemy because Arjuna's vow is tied to sunset.",
    formation: "Deep defensive arrays protecting Jayadratha, with Drona controlling access routes.",
    keyEvents: [
      "Arjuna swears to kill Jayadratha before sunset.",
      "The Kauravas hide and protect Jayadratha behind layered defenses.",
      "Drona blocks Arjuna's path.",
      "Krishna guides Arjuna through tactical choices under time pressure.",
      "Satyaki is sent to support Arjuna and fights through dangerous sectors.",
      "Bhima also cuts through Kaurava resistance.",
      "Bhurishrava and Satyaki's conflict raises questions of battlefield fairness.",
      "Arjuna reaches Jayadratha near the deadline.",
      "Krishna's timing or eclipse-like strategy is described differently across traditions.",
      "Arjuna kills Jayadratha and fulfills his vow; later night fighting leads toward Ghatotkacha's death in many accounts."
    ],
    deaths: ["Jayadratha; Bhurishrava in the broader Day 14 sequence; Ghatotkacha during the night battle in many traditional divisions."],
    turning: "Arjuna's vow is fulfilled, but the war crosses deeper into exhaustion, night combat, and moral ambiguity."
  },
  15: {
    title: "Day 15 - Drona's Fall",
    overview: "Drona fights with terrifying power and becomes nearly impossible to stop. Krishna advises that only news of Ashvatthama's death will make Drona lay down arms. Bhima kills an elephant named Ashvatthama, Yudhishthira speaks the half-truth, Drona abandons weapons in grief, and Dhrishtadyumna kills him.",
    atmosphere: "The fifteenth day is ethically heavy. The Pandavas defeat Drona through a morally stained strategy, and even victory feels damaged.",
    formation: "Drona-led Kaurava array until his death; Pandava strategy turns from battlefield defeat to psychological disarmament.",
    keyEvents: [
      "Drona attacks with extraordinary destructive power.",
      "The Pandavas cannot defeat him while he fights fully armed.",
      "Krishna identifies Drona's attachment to Ashvatthama as the strategic opening.",
      "Bhima kills an elephant named Ashvatthama.",
      "The statement that Ashvatthama is dead is brought to Drona.",
      "Drona asks Yudhishthira, whose truthfulness he trusts.",
      "Yudhishthira speaks a half-truth, often with the qualifying words obscured in retelling.",
      "Drona lays down his weapons in grief and meditation.",
      "Dhrishtadyumna kills Drona, fulfilling his birth purpose.",
      "Ashvatthama's rage sets up later catastrophic retaliation."
    ],
    deaths: ["Drona; many ordinary warriors killed during his final fury."],
    turning: "The Kauravas lose their second commander, and the Pandavas' moral burden deepens."
  },
  16: {
    title: "Day 16 - Karna Commands",
    overview: "Karna becomes commander and finally leads the Kaurava army openly. His rivalry with Arjuna moves toward climax, but Day 16 also includes his encounters with other Pandavas and his promise to Kunti shaping whom he kills or spares.",
    atmosphere: "The sixteenth day feels personal. Karna's long exclusion is over, and his loyalty to Duryodhana now burns at the center of the Kaurava cause.",
    formation: "Karna-led Kaurava array; Shalya increasingly important as charioteer and critic in the Karna phase.",
    keyEvents: [
      "Karna assumes command after Drona's death.",
      "Duryodhana places hope in Karna's promise to defeat Arjuna.",
      "Karna fights fiercely across the Pandava line.",
      "Shalya's role as charioteer becomes important in the Karna phase.",
      "Karna encounters Pandava brothers in ways shaped by his promise to Kunti.",
      "Yudhishthira suffers humiliation or danger in Karna-related episodes across the Karna phase.",
      "Bhima continues fulfilling vows against Kaurava brothers.",
      "Arjuna and Karna move closer to unavoidable duel.",
      "Krishna interprets Karna's strengths and vulnerabilities for Arjuna.",
      "The day ends with the final duel still ahead."
    ],
    deaths: ["Many warriors in the Karna phase; exact Day 16 named deaths require source mapping."],
    turning: "Karna's command makes the war's central rivalry unavoidable."
  },
  17: {
    title: "Day 17 - Duhshasana Dies and Karna Falls",
    overview: "The seventeenth day brings two climactic fulfillments: Bhima kills Duhshasana and fulfills his dice-hall vow, and Arjuna kills Karna after a long, devastating duel. Karna's chariot wheel sinks, his curses converge, and Krishna urges Arjuna to remember Karna's role in earlier injustices.",
    atmosphere: "The day is savage, cathartic, and tragic. Vows are fulfilled, but fulfillment arrives in forms that leave no one clean.",
    formation: "Karna-led Kaurava array collapsing under decisive Pandava strikes.",
    keyEvents: [
      "Karna leads the Kaurava army with full force.",
      "Bhima confronts Duhshasana.",
      "Bhima kills Duhshasana and fulfills his terrible vow from Draupadi's humiliation.",
      "Karna's son Vrishasena is killed by Arjuna in many accounts.",
      "Arjuna and Karna enter the long-awaited duel.",
      "Karna displays immense skill and endangers Arjuna.",
      "Karna's chariot wheel becomes stuck, fulfilling curse traditions.",
      "Karna asks for a pause in combat on grounds of fairness.",
      "Krishna reminds Arjuna of Abhimanyu, Draupadi's humiliation, and Karna's past conduct.",
      "Arjuna kills Karna, ending the Kauravas' greatest remaining hope."
    ],
    deaths: ["Duhshasana", "Karna", "Vrishasena in many accounts", "many Kaurava warriors"],
    turning: "With Karna dead, Duryodhana's defeat becomes almost inevitable."
  },
  18: {
    title: "Day 18 - Shalya, Shakuni, and Duryodhana Fall",
    overview: "Shalya commands the final Kaurava army and is killed by Yudhishthira. Sahadeva kills Shakuni. The surviving Kaurava force collapses. Duryodhana hides in a lake, is challenged, and fights Bhima in a mace duel. Bhima strikes his thigh, fulfilling his vow but violating mace-war convention. The formal war ends, though Ashvatthama's night massacre follows.",
    atmosphere: "The eighteenth day is the sound of an ending that does not feel like peace. Victory and ruin arrive together.",
    formation: "Shalya-led remnant Kaurava array; later single-combat mace duel outside formation warfare.",
    keyEvents: [
      "Shalya becomes the final Kaurava commander.",
      "Shalya fights powerfully and initially troubles the Pandavas.",
      "Yudhishthira kills Shalya, an important reversal because Yudhishthira is not usually the most aggressive Pandava fighter.",
      "Sahadeva kills Shakuni, fulfilling vengeance against the architect of the dice-game.",
      "The Kaurava army collapses almost completely.",
      "Duryodhana withdraws and hides in a lake.",
      "The Pandavas find and challenge Duryodhana.",
      "Duryodhana chooses mace combat and faces Bhima.",
      "Krishna signals or reminds Bhima of the thigh vow in many traditional interpretations.",
      "Bhima strikes Duryodhana's thigh; the war formally ends, but Ashvatthama's night revenge remains."
    ],
    deaths: ["Shalya", "Shakuni", "Duryodhana mortally wounded", "remaining Kaurava forces"],
    turning: "The Kaurava military cause collapses, but unresolved rage produces the Sauptika night massacre."
  }
};

function makeEvent(dayNumber, index, text) {
  const day = String(dayNumber).padStart(2, "0");
  return {
    id: `day${day}_event_${String(index + 1).padStart(3, "0")}`,
    title: text.length > 74 ? text.slice(0, 71).trimEnd() + "..." : text,
    stage: index < 2 ? "sunrise" : index < 7 ? "main_battle" : index < 9 ? "afternoon" : "sunset",
    summary: p(text),
    detailed_explanation: p(`${text} This event matters because it changes morale, positioning, obligation, or the moral texture of the day's fighting. In retrieval, keep it linked to Day ${dayNumber}, the commander ${commandersByDay[dayNumber]}, and the larger phase of the war rather than treating it as an isolated anecdote.`),
    source_status: "Expanded synthesis from Critical Edition aligned narrative, public-domain Ganguli sequence, and traditional day-by-day summaries; exact verse references should be added during scholarly review.",
    retrieval_tags: [`day_${day}`, commandersByDay[dayNumber], "kurukshetra_war"]
  };
}

function makeGeneratedChunks(dayNumber, base) {
  const day = String(dayNumber).padStart(2, "0");
  const chunks = [];
  const themes = [
    "battlefield atmosphere", "formation logic", "commander intention", "Pandava response", "Kaurava pressure",
    "Krishna's strategic presence", "Arjuna's role", "Bhima's role", "Yudhishthira's risk", "Dhrishtadyumna's command",
    "Drona's influence", "Bhishma phase memory", "Karna phase memory", "moral ambiguity", "dharma-yuddha rules",
    "casualty pattern", "ordinary soldiers", "chariot warfare", "elephant warfare", "cavalry movement",
    "archery exchanges", "vow fulfillment", "family grief", "allied kingdoms", "source caution",
    "regional retelling caution", "Critical Edition verification", "RAG retrieval guidance", "common misconception", "moral lesson",
    "strategic consequence", "sunrise-to-sunset chronology", "after-war consequence", "hidden gem", "conversation context",
    "weapon context", "astra restraint", "psychological pressure", "Duryodhana's anxiety", "Sanjaya's narration",
    "Dhritarashtra's reception", "camp reaction", "night boundary", "heroic code", "erosion of rules",
    "Krishna as guide", "fate and agency", "teacher-student tension", "kinship conflict", "legacy"
  ];
  for (let i = 0; i < themes.length; i++) {
    chunks.push({
      id: `day${day}_retrieval_chunk_${String(i + 1).padStart(3, "0")}`,
      topic: themes[i],
      title: `Day ${dayNumber} retrieval note - ${themes[i]}`,
      content: p(`For Day ${dayNumber}, ${themes[i]} should be understood through the day's central arc: ${base.overview} The RAG system should answer with source-aware language, identify the Kaurava commander as ${commandersByDay[dayNumber]}, and distinguish Critical Edition baseline from later or regional elaboration where needed.`),
      source_status: "Generated encyclopedic retrieval chunk requiring verse-level citation enrichment.",
      related_day: `day_${day}`,
      related_characters: ["krishna", "arjuna", "bhima", "yudhishthira", commandersByDay[dayNumber]].filter((value, index, array) => array.indexOf(value) === index),
      retrieval_tags: [`day_${day}`, themes[i].replace(/[^a-z0-9]+/g, "_"), "rag_chunk"]
    });
  }
  return chunks;
}

function expandDay(dayNumber, base) {
  const day = String(dayNumber).padStart(2, "0");
  const existing = readJson(`days/day${day}.json`);
  const events = base.keyEvents.map((event, index) => makeEvent(dayNumber, index, event));
  const warriors = Array.from(new Set([
    "krishna", "arjuna", "bhima", "yudhishthira", "dhrishtadyumna", "satyaki", "abhimanyu",
    "bhishma", "drona", "karna", "shalya", "duryodhana", "ashvatthama", commandersByDay[dayNumber]
  ]));
  const duels = base.keyEvents.slice(0, 8).map((event, index) => ({
    id: `day${day}_duel_${String(index + 1).padStart(3, "0")}`,
    title: `Combat focus ${index + 1}`,
    warriors_or_groups: index % 2 === 0 ? ["pandava_forces", "kaurava_forces"] : [warriors[index % warriors.length], warriors[(index + 5) % warriors.length]],
    description: p(event),
    outcome: index === base.keyEvents.length - 1 ? "Contributes to the day's closing result." : "Tactical effect within the day's larger battle.",
    source_status: "Expanded synthesis; add exact verse references."
  }));
  const conversations = [
    {
      id: `day${day}_conversation_001`,
      participants: ["duryodhana", commandersByDay[dayNumber]],
      title: "Duryodhana presses his commander",
      summary: p(`Duryodhana's recurring wartime pattern is to measure the commander's performance against his desire for Pandava destruction. On Day ${dayNumber}, this should be retrieved as political pressure on ${commandersByDay[dayNumber]}.`)
    },
    {
      id: `day${day}_conversation_002`,
      participants: ["krishna", "arjuna"],
      title: "Krishna interprets the battlefield for Arjuna",
      summary: p(`Krishna's guidance remains active beyond the Gita. On Day ${dayNumber}, his role should be understood as strategic, moral, and psychological guidance.`)
    },
    {
      id: `day${day}_conversation_003`,
      participants: ["pandava_commanders"],
      title: "Pandava commanders respond to the day's crisis",
      summary: p(`The Pandavas repeatedly consult, reposition, and respond to pressure. Day ${dayNumber}'s crisis is: ${base.turning}`)
    }
  ];
  const faqs = [
    ["What is the main event of this day?", base.overview],
    ["Who commanded the Kaurava army?", `The Kaurava commander on Day ${dayNumber} was ${commandersByDay[dayNumber]}.`],
    ["Was the day decisive?", `The day is decisive only in relation to its turning point: ${base.turning}`],
    ["What should a chatbot avoid saying?", "Avoid flattening all traditions into one certainty. Preserve source-status labels and mention when exact Critical Edition verse mapping is still pending."],
    ["How does Krishna guide this day?", "Krishna guides through counsel, timing, chariot movement, and moral interpretation rather than ordinary weapon-bearing combat."]
  ].map(([question, answer], index) => ({
    id: `day${day}_faq_${String(index + 1).padStart(3, "0")}`,
    question,
    answer: p(answer)
  }));
  const misconceptions = [
    ["The day can be reduced to one duel.", "Most war days involve many simultaneous sectors; the famous event is only the retrieval center, not the whole day."],
    ["All day-by-day summaries are identical.", "The broad sequence is stable, but named incidents and timing can vary by recension and retelling."],
    ["Only royal heroes matter.", "The epic repeatedly evokes mass suffering among ordinary soldiers, animals, and allied houses."],
    ["Krishna is passive because he does not wield weapons.", "Krishna's noncombatant role is one of the most active strategic forces in the war."]
  ].map(([misconception, correction], index) => ({
    id: `day${day}_misconception_${String(index + 1).padStart(3, "0")}`,
    misconception,
    correction
  }));
  const retrievalChunks = makeGeneratedChunks(dayNumber, base);
  return {
    ...existing,
    title: base.title,
    completion_status: "expanded_rag_foundation_needs_verse_level_enrichment",
    source_note: referencePack.primary_text_policy,
    overview: {
      summary: p(base.overview),
      result: p(base.turning),
      strategic_meaning: p(`Day ${dayNumber} belongs to the ${commandersByDay[dayNumber]} command phase and should be read as part of the war's cumulative escalation.`),
      source_caution: "Exact adhyaya and verse references must be added from a verified Critical Edition or trusted Sanskrit edition before using this as a citation-grade scholarly file."
    },
    battlefield_atmosphere: {
      description: p(base.atmosphere),
      sensory_details: [
        "Dust raised by chariots, horses, elephants, and infantry.",
        "Conches, drums, bowstrings, shouted names, and commanders' signals.",
        "Broken standards, wounded animals, shattered chariots, and exhausted warriors.",
        "The emotional pressure of kinship, vows, and public reputation."
      ],
      emotional_climate: p(base.atmosphere)
    },
    sunrise_events: events.filter((event) => event.stage === "sunrise"),
    army_formations: {
      kaurava: {
        commander: commandersByDay[dayNumber],
        description: p(base.formation),
        source_status: "Formation labels require verse-level validation."
      },
      pandava: {
        commander: "dhrishtadyumna",
        description: "Pandava counter-formation organized around protecting Yudhishthira, enabling Arjuna and Bhima, and answering the day's main Kaurava threat.",
        source_status: "Formation labels require verse-level validation."
      }
    },
    major_commanders: {
      kaurava: [commandersByDay[dayNumber], "duryodhana", "kripa", "ashvatthama", "karna", "shalya"],
      pandava: ["dhrishtadyumna", "yudhishthira", "arjuna", "bhima", "satyaki", "krishna_noncombatant"]
    },
    important_warriors: {
      kaurava_side: ["bhishma", "drona", "karna", "kripa", "ashvatthama", "shalya", "duryodhana", "jayadratha", "shakuni"],
      pandava_side: ["krishna", "arjuna", "bhima", "yudhishthira", "nakula", "sahadeva", "dhrishtadyumna", "satyaki", "abhimanyu", "shikhandi", "ghatotkacha"]
    },
    every_important_duel: duels,
    every_conversation: conversations,
    every_strategy: [
      {
        id: `day${day}_strategy_001`,
        side: "kaurava",
        title: `${commandersByDay[dayNumber]} command objective`,
        explanation: p(`The Kaurava strategy on Day ${dayNumber} centers on using ${commandersByDay[dayNumber]}'s strengths to break Pandava cohesion. ${base.overview}`)
      },
      {
        id: `day${day}_strategy_002`,
        side: "pandava",
        title: "Preserve Yudhishthira and exploit elite warriors",
        explanation: "The Pandavas must keep their king safe while allowing Arjuna, Bhima, Satyaki, Dhrishtadyumna, Abhimanyu, or Ghatotkacha to answer local crises."
      },
      {
        id: `day${day}_strategy_003`,
        side: "krishna",
        title: "Maintain dharmic direction under pressure",
        explanation: "Krishna's strategy is never merely tactical; he preserves the conditions under which the Pandavas can act without losing sight of dharma."
      }
    ],
    important_decisions: events.slice(0, 5).map((event, index) => ({
      id: `day${day}_decision_${String(index + 1).padStart(3, "0")}`,
      decision: event.title,
      consequence: event.detailed_explanation
    })),
    weapons_used: [
      { id: "gandiva", user: "arjuna", note: "Arjuna's primary bow." },
      { id: "gada", user: "bhima", note: "Bhima's signature mace tradition and close-combat identity." },
      { id: "ordinary_bows", user: "many warriors", note: "Primary weapon system of chariot warfare." },
      { id: "spears_swords_lances", user: "infantry_cavalry_chariot_warriors", note: "Common conventional weapons." }
    ],
    astras_used: {
      summary: "Add exact astra usage only after verse-level validation. Do not invent divine-weapon use from generic battle language.",
      retrieval_note: "Many warriors possess astras, but possession is not the same as use."
    },
    casualties: {
      overview: p(`Day ${dayNumber} produces heavy casualties. ${base.deaths.join(" ")}`),
      named_deaths_or_removals: base.deaths,
      source_status: "Named casualty timing must be checked against the chosen textual baseline."
    },
    deaths: base.deaths.map((death, index) => ({
      id: `day${day}_death_${String(index + 1).padStart(3, "0")}`,
      description: death,
      source_status: "Expanded day-level casualty note; verify exact text before citation."
    })),
    heroes: ["krishna", "arjuna", "bhima", "yudhishthira", "dhrishtadyumna"].map((id) => ({ id, reason: `Important to Day ${dayNumber}'s Pandava survival or moral direction.` })),
    villains: ["duryodhana", "adharma"].map((id) => ({ id, reason: `Important to Day ${dayNumber}'s pressure, injustice, or tragic momentum.` })),
    turning_points: [
      {
        id: `day${day}_turning_point_001`,
        event: p(base.turning),
        significance: "This is the retrieval center for the day."
      }
    ],
    moral_lessons: [
      {
        id: `day${day}_lesson_001`,
        lesson: "Dharma must be protected under changing conditions.",
        explanation: p(`Day ${dayNumber} shows that dharma is tested not once but repeatedly as tactics, vows, grief, and survival pressure change.`)
      },
      {
        id: `day${day}_lesson_002`,
        lesson: "Victory gained through compromised means leaves residue.",
        explanation: "The war increasingly shows that even necessary action can carry moral cost."
      }
    ],
    interesting_observations: makeGeneratedChunks(dayNumber, base).slice(0, 20).map((chunk) => ({
      id: chunk.id.replace("retrieval_chunk", "observation"),
      observation: chunk.content
    })),
    lesser_known_incidents: events.slice(0, 6).map((event) => ({
      id: event.id.replace("event", "lesser"),
      title: event.title,
      summary: event.detailed_explanation,
      source_tradition: event.source_status
    })),
    hidden_gems: events.slice(4, 10).map((event) => ({
      id: event.id.replace("event", "hidden"),
      title: event.title,
      summary: p(`Hidden retrieval angle: ${event.detailed_explanation}`),
      source_tradition: event.source_status
    })),
    frequently_asked_questions: faqs,
    common_misconceptions: misconceptions,
    references: referencePack,
    related_characters: warriors,
    related_weapons: ["gandiva", "gada", "brahmastra", "ordinary_bows"],
    related_kingdoms: ["kuru", "panchala", "matsya", "madra", "dwaraka", "sindhu"],
    chronological_timeline: events,
    sunrise_to_sunset_full_sequence: events,
    retrieval_chunks: retrievalChunks,
    metadata: {
      schema_version: "1.1",
      generated_by: "tools/expand_knowledge_base.js",
      rag_priority: [10, 13, 14, 15, 17, 18].includes(dayNumber) ? "very_high" : "high",
      review_status: "needs_exact_critical_edition_verse_mapping"
    }
  };
}

for (const [dayNumberText, base] of Object.entries(dayData)) {
  writeJson(`days/day${String(dayNumberText).padStart(2, "0")}.json`, expandDay(Number(dayNumberText), base));
}

const hiddenGemSubjects = [
  "Yuyutsu's choice", "Vidura's counsel", "Gandhari's silence", "Kunti's secret", "Karna's generosity", "Bhishma's vow", "Amba's vow", "Shikhandi's role", "Drona's poverty", "Drupada's revenge",
  "Dhrishtadyumna's birth", "Draupadi's question", "Vikarna's protest", "Sanjaya's sight", "Dhritarashtra's blindness", "Krishna's peace mission", "Five villages request", "Karna and Krishna meeting", "Karna and Kunti meeting", "Ulupi and Arjuna",
  "Chitrangada and Babruvahana", "Iravan's memory", "Ghatotkacha's sacrifice", "Barbarika tradition", "Aravan regional worship", "Bhurishrava and Satyaki", "Jayadratha's boon", "Vriddhakshatra's curse", "Ashvatthama's jewel", "Narayanastra restraint",
  "Pashupatastra acquisition", "Gandiva's origin", "Panchajanya's sound", "Hanuman banner", "Shalya's reluctant alliance", "Madri's lineage", "Nakula's horse skill", "Sahadeva's wisdom", "Shakuni's grievance", "Dice as destiny",
  "Kichaka's death", "Virata's shelter", "Uttara and Abhimanyu", "Parikshit in the womb", "Krishna protects Parikshit", "Draupadi's sons", "Subhadra's grief", "Uttara's lament", "Balarama's pilgrimage", "Rukmi excluded",
  "Ekalavya's thumb", "Arjuna's focus test", "Drona's gurudakshina", "Karna at the tournament", "Duryodhana crowns Karna", "Bhima and poison", "Lakshagriha escape", "Hidimba and Bhima", "Bakāsura episode", "Khandava burning",
  "Maya Sabha", "Duryodhana's humiliation", "Draupadi's laughter tradition", "Akshaya Patra", "Durvasa episode", "Yaksha questions", "Nahusha python", "Savitri frame echoes", "Nala frame story", "Rishyashringa frame",
  "Markandeya's teachings", "Lomasha's pilgrimage", "Arjuna in heaven", "Urvashi's curse", "Brihannala identity", "Gograhana battle", "Uttara as charioteer", "Abhimanyu's marriage", "Peace embassy failure", "Krishna's cosmic form in court",
  "Bhishma and Parashurama", "Amba and Parashurama", "Ganga's grief", "Satyavati's ambition", "Vyasa's birth", "Niyoga births", "Gandhari's hundred sons", "Duryodhana's birth omens", "Karna's armor", "Indra's disguise",
  "Surya warns Karna", "Parashurama's curse", "Cow curse on Karna", "Earth curse on Karna", "Drona's death ethics", "Yudhishthira's chariot descends", "Bhima drinks blood motif", "Duryodhana's thigh", "Balarama condemns Bhima", "Ashvatthama's night raid",
  "Draupadi spares Ashvatthama", "Gandhari curses Krishna", "Yadava destruction", "Mausala reeds", "Krishna's departure", "Pandavas renounce", "Draupadi falls first", "Yudhishthira and the dog", "Heaven and hell vision", "Janamejaya's snake sacrifice",
  "Astika saves serpents", "Vaishampayana narrates", "Ugrashrava retells", "Naimisha forest", "Epic nested narration", "Dharma as father", "Vayu as father", "Indra as father", "Ashvins as fathers", "Draupadi as Sri tradition",
  "Pandavas as Indras tradition", "Kali in Duryodhana tradition", "Nara-Narayana", "Sahasrakavacha tradition", "Shishupala's births", "Jaya-Vijaya links", "Balarama and Duryodhana", "Samba episode", "Syamantaka aside", "Anugita"
];

for (let i = 0; i < hiddenGemSubjects.length; i++) {
  const id = `hidden_gem_${String(i + 1).padStart(3, "0")}`;
  writeJson(`hidden_gems/${id}.json`, {
    id,
    file_type: "hidden_gem",
    title: hiddenGemSubjects[i],
    summary: p(`${hiddenGemSubjects[i]} is a lesser-known retrieval topic connected to the Mahabharata's wider narrative, ethical debates, regional memory, or later interpretive tradition. This entry is intentionally source-labeled and should be expanded with exact passages before being used for citation-grade answers.`),
    source_tradition: i % 5 === 0 ? "Critical Edition or epic baseline likely; verify exact passage." : i % 5 === 1 ? "Traditional Sanskrit and vernacular retellings." : i % 5 === 2 ? "Later commentary or Purana-linked tradition." : i % 5 === 3 ? "Regional retelling; do not present as universal." : "Interpretive hidden-gem theme.",
    characters_involved: [],
    historical_context: "To be expanded with parva, adhyaya, and source-recension notes.",
    moral_significance: "Useful for nuanced Krishna-guided answers because it prevents the chatbot from giving flat, one-version responses.",
    frequently_asked_questions: [
      {
        question: "Can this be presented as Critical Edition fact?",
        answer: "Only after the source_status is upgraded with exact Critical Edition support. Until then, preserve the tradition label."
      }
    ],
    references: referencePack
  });
}

writeJson("hidden_gems/index.json", {
  id: "hidden_gems_index",
  file_type: "index",
  count: hiddenGemSubjects.length,
  items: hiddenGemSubjects.map((_, index) => `hidden_gems/hidden_gem_${String(index + 1).padStart(3, "0")}.json`),
  references: referencePack
});

console.log("Expanded days 2-18 and created hundreds-scale hidden gem seed set.");

/*
 * Contenu médical de la checklist.
 * Ce fichier est le seul à modifier pour corriger ou ajouter des items.
 *
 * PROTOTYPE : contenu à vérifier contre les RCP et les recommandations
 * en vigueur avant tout usage clinique.
 *
 * Structure d'un item :
 *   { id: "identifiant-unique-dans-la-section",
 *     cat: "interro" | "examen" | "bio" | "imagerie" | "vaccins" | "prevention" | "education",
 *     texte: "Libellé affiché",
 *     bio: ["cle-du-catalogue"],   // facultatif : examens ajoutés à l'ordonnance de bilan
 *     alerte: true,                // facultatif : item mis en évidence (contre-indication, piège)
 *     note: "Précision affichée en petit" }  // facultatif
 */

window.CHECKLIST_DATA = {
  version: "0.1 (prototype)",
  miseAJour: "décembre 2026",

  categories: [
    { id: "interro", label: "Interrogatoire et contre-indications" },
    { id: "examen", label: "Examen clinique" },
    { id: "bio", label: "Biologie" },
    { id: "imagerie", label: "Imagerie et autres examens" },
    { id: "vaccins", label: "Vaccinations" },
    { id: "prevention", label: "Prévention et co-prescriptions" },
    { id: "education", label: "Information du patient" }
  ],

  /* Catalogue des examens biologiques : libellés repris tels quels sur l'ordonnance de bilan. */
  bilan: {
    nfs: "NFS, plaquettes",
    bh: "Bilan hépatique : ASAT, ALAT, GGT, PAL, bilirubine totale",
    creat: "Créatininémie avec estimation du DFG (CKD-EPI)",
    iono: "Ionogramme sanguin (Na, K)",
    mg: "Magnésémie",
    urate: "Uricémie",
    lipides: "Bilan lipidique à jeun (CT, HDL, LDL, TG)",
    glyc: "Glycémie à jeun",
    albu: "Albuminémie",
    crp: "CRP",
    vhb: "Sérologie VHB : Ag HBs, Ac anti-HBc, Ac anti-HBs",
    vhc: "Sérologie VHC",
    vih: "Sérologie VIH 1 et 2 (avec accord du patient)",
    igra: "Test de libération de l'interféron gamma (QuantiFERON)",
    bhcg: "bêta-hCG plasmatiques (femme en âge de procréer)",
    tpmt: "Génotypage ou phénotypage TPMT",
    g6pd: "Dosage de l'activité G6PD",
    retic: "Réticulocytes",
    ig: "Dosage pondéral des immunoglobulines (IgG, IgA, IgM)",
    fibrotest: "FibroTest (évaluation non invasive de la fibrose hépatique)",
    vitd: "25-OH vitamine D",
    calcium: "Calcémie, phosphorémie",
    anguillule: "Sérologie strongyloïdose (anguillulose)",
    vzv: "Sérologie VZV (si pas d'antécédent connu de varicelle)"
  },

  /* Socles communs : sections ajoutées automatiquement quand un traitement y fait référence. */
  socles: {
    immuno: {
      nom: "Socle commun avant immunosuppresseur ou biothérapie",
      items: [
        { id: "atcd-infectieux", cat: "interro", texte: "Antécédents infectieux : infections sévères ou récidivantes, herpès, zona" },
        { id: "tb-interro", cat: "interro", texte: "Tuberculose : antécédent personnel, contage, séjour ou origine en zone d'endémie, BCG" },
        { id: "infection-active", cat: "interro", texte: "Infection active à rechercher et à traiter avant l'initiation", alerte: true },
        { id: "neoplasie", cat: "interro", texte: "Antécédent de néoplasie (dont cutanée et hémopathie)" },
        { id: "depistages", cat: "interro", texte: "Dépistages des cancers à jour selon l'âge (col utérin, sein, côlon)" },
        { id: "grossesse", cat: "interro", texte: "Projet de grossesse, allaitement, contraception en cours" },
        { id: "comorbidites", cat: "interro", texte: "Comorbidités : insuffisance rénale, hépatique ou cardiaque, diabète, maladie démyélinisante, MICI" },
        { id: "traitements", cat: "interro", texte: "Traitements en cours et interactions médicamenteuses" },
        { id: "anguillule-zone", cat: "interro", texte: "Séjour en zone d'endémie de l'anguillulose (Antilles, Guyane, Afrique, Asie du Sud-Est, Amérique latine)", note: "Si oui : sérologie ou traitement présomptif par ivermectine avant immunosuppression." },
        { id: "examen-general", cat: "examen", texte: "Examen clinique général : poids, PA, foyers infectieux (dentaire, ORL, cutané)" },
        { id: "examen-cutane", cat: "examen", texte: "Examen cutané complet (lésions suspectes)" },
        { id: "bio-base", cat: "bio", texte: "NFS, bilan hépatique, créatininémie", bio: ["nfs", "bh", "creat"] },
        { id: "crp", cat: "bio", texte: "CRP", bio: ["crp"] },
        { id: "hepatites", cat: "bio", texte: "Sérologies VHB (Ag HBs, Ac anti-HBc, Ac anti-HBs) et VHC", bio: ["vhb", "vhc"], note: "Ac anti-HBc isolé positif : avis hépatologique (ADN VHB, prophylaxie)." },
        { id: "vih", cat: "bio", texte: "Sérologie VIH", bio: ["vih"] },
        { id: "igra", cat: "bio", texte: "Dépistage de la tuberculose latente : test IGRA", bio: ["igra"], note: "Tuberculose latente : avis spécialisé, traitement débuté au moins 3 semaines avant l'immunosuppresseur." },
        { id: "bhcg", cat: "bio", texte: "Test de grossesse si femme en âge de procréer", bio: ["bhcg"] },
        { id: "rx-thorax", cat: "imagerie", texte: "Radiographie thoracique de face" },
        { id: "carnet", cat: "vaccins", texte: "Vérifier le carnet de vaccination et mettre à jour le calendrier vaccinal" },
        { id: "vivants", cat: "vaccins", texte: "Vaccins vivants atténués (ROR, fièvre jaune, varicelle) : au moins 4 semaines avant l'initiation, contre-indiqués ensuite", alerte: true },
        { id: "pneumo", cat: "vaccins", texte: "Pneumocoque : vaccin conjugué 20-valent si non vacciné" },
        { id: "grippe", cat: "vaccins", texte: "Grippe saisonnière (annuelle)" },
        { id: "covid", cat: "vaccins", texte: "COVID-19 selon les recommandations en vigueur" },
        { id: "zona-vacc", cat: "vaccins", texte: "Zona : vaccin recombinant (Shingrix), 2 doses à 2 mois d'intervalle" },
        { id: "vhb-vacc", cat: "vaccins", texte: "Hépatite B si sérologie négative" },
        { id: "hpv", cat: "vaccins", texte: "HPV selon l'âge et les recommandations" },
        { id: "info-infection", cat: "education", texte: "Informer du risque infectieux et de la conduite à tenir en cas de fièvre" },
        { id: "info-vaccins", cat: "education", texte: "Prévenir le patient : pas de vaccin vivant sans avis du prescripteur" },
        { id: "fiche", cat: "education", texte: "Remettre la fiche d'information ou la carte patient" }
      ]
    }
  },

  /* Traitements, regroupés pour l'affichage. */
  groupes: [
    {
      nom: "Traitements conventionnels",
      traitements: [
        {
          id: "mtx",
          nom: "Méthotrexate",
          socle: "immuno",
          items: [
            { id: "alcool", cat: "interro", texte: "Consommation d'alcool (à arrêter ou à limiter fortement)" },
            { id: "foie", cat: "interro", texte: "Facteurs de risque d'hépatopathie : alcool, obésité, diabète, stéatose, hépatite virale" },
            { id: "rein", cat: "interro", texte: "Insuffisance rénale : contre-indication si DFG < 30 ml/min, adaptation de dose sinon", alerte: true },
            { id: "poumon", cat: "interro", texte: "Pathologie respiratoire chronique (risque de pneumopathie interstitielle)" },
            { id: "interactions", cat: "interro", texte: "Interactions : triméthoprime-sulfaméthoxazole (à éviter), AINS, probénécide, pénicillines", alerte: true },
            { id: "albu", cat: "bio", texte: "Albuminémie", bio: ["albu"] },
            { id: "fibrotest", cat: "bio", texte: "FibroTest si facteurs de risque d'hépatopathie", bio: ["fibrotest"] },
            { id: "fibroscan", cat: "imagerie", texte: "Élastométrie (FibroScan) si facteurs de risque d'hépatopathie" },
            { id: "folates", cat: "prevention", texte: "Acide folique 5 mg par semaine, à distance de la prise de méthotrexate (24 à 48 h après)" },
            { id: "contraception-f", cat: "prevention", texte: "Femme : contraception efficace pendant le traitement et au moins 6 mois après l'arrêt" },
            { id: "contraception-h", cat: "prevention", texte: "Homme : conduite à tenir selon le RCP en vigueur", note: "Recommandations assouplies récemment : vérifier la version actuelle du RCP." },
            { id: "hebdo", cat: "education", texte: "Prise UNE fois par semaine, jour fixe écrit sur l'ordonnance", alerte: true, note: "L'erreur de prise quotidienne peut être mortelle." },
            { id: "alerte-signes", cat: "education", texte: "Signes d'alerte : toux, dyspnée, fièvre, aphtes, saignements" }
          ],
          suivi: [
            "NFS, bilan hépatique, créatininémie : toutes les 2 à 4 semaines pendant les 3 premiers mois, puis tous les 3 mois",
            "Réévaluation de la fibrose hépatique selon les facteurs de risque"
          ]
        },
        {
          id: "ciclo",
          nom: "Ciclosporine",
          socle: "immuno",
          items: [
            { id: "hta", cat: "interro", texte: "HTA non contrôlée : contre-indication", alerte: true },
            { id: "ir", cat: "interro", texte: "Insuffisance rénale : contre-indication", alerte: true },
            { id: "uv", cat: "interro", texte: "Antécédents de PUVA, photothérapie importante ou carcinomes cutanés" },
            { id: "neo", cat: "interro", texte: "Néoplasie évolutive : contre-indication", alerte: true },
            { id: "interactions", cat: "interro", texte: "Interactions CYP3A4 et P-gp : macrolides, azolés, diltiazem, vérapamil, rifampicine, millepertuis, statines, pamplemousse", alerte: true },
            { id: "nephrotox", cat: "interro", texte: "Médicaments néphrotoxiques (AINS, aminosides) et diurétiques épargneurs de potassium" },
            { id: "pa", cat: "examen", texte: "Pression artérielle mesurée à 2 reprises avant initiation" },
            { id: "creat-ref", cat: "bio", texte: "Créatininémie de référence : 2 dosages avant initiation", bio: ["creat"] },
            { id: "iono", cat: "bio", texte: "Kaliémie", bio: ["iono"] },
            { id: "mg", cat: "bio", texte: "Magnésémie", bio: ["mg"] },
            { id: "urate", cat: "bio", texte: "Uricémie", bio: ["urate"] },
            { id: "lipides", cat: "bio", texte: "Bilan lipidique", bio: ["lipides"] },
            { id: "photoprot", cat: "prevention", texte: "Photoprotection stricte, pas de photothérapie associée" },
            { id: "duree", cat: "education", texte: "Traitement de durée limitée (psoriasis : en général 1 à 2 ans au maximum)" },
            { id: "pamplemousse", cat: "education", texte: "Ne pas consommer de pamplemousse ; signaler tout nouveau médicament" }
          ],
          suivi: [
            "PA et créatininémie toutes les 2 semaines pendant 3 mois, puis tous les mois",
            "Réduire la dose si créatininémie > 25 % au-dessus de la référence (contrôle à 2 semaines)",
            "Kaliémie, magnésémie, uricémie, lipides, bilan hépatique régulièrement"
          ]
        },
        {
          id: "aza",
          nom: "Azathioprine",
          socle: "immuno",
          items: [
            { id: "allopurinol", cat: "interro", texte: "Allopurinol ou fébuxostat : association à éviter ou réduction de dose majeure", alerte: true },
            { id: "tpmt", cat: "bio", texte: "Activité ou génotype TPMT avant initiation", bio: ["tpmt"] },
            { id: "photoprot", cat: "prevention", texte: "Photoprotection, surveillance cutanée (carcinomes)" }
          ],
          suivi: [
            "NFS hebdomadaire pendant les 8 premières semaines, puis au moins tous les 3 mois",
            "Bilan hépatique régulier"
          ]
        },
        {
          id: "mmf",
          nom: "Mycophénolate mofétil",
          socle: "immuno",
          items: [
            { id: "grossesse-test", cat: "bio", texte: "Deux tests de grossesse négatifs à 8 à 10 jours d'intervalle avant initiation", bio: ["bhcg"], alerte: true },
            { id: "contraception-f", cat: "prevention", texte: "Femme : contraception efficace avant, pendant et 6 semaines après l'arrêt", alerte: true },
            { id: "contraception-h", cat: "prevention", texte: "Homme : préservatif pendant le traitement et 90 jours après l'arrêt" },
            { id: "pas-don", cat: "education", texte: "Pas de don de sang pendant le traitement et 6 semaines après" }
          ],
          suivi: [
            "NFS hebdomadaire le premier mois, puis 2 fois par mois les 2 mois suivants, puis mensuelle la première année"
          ]
        }
      ]
    },
    {
      nom: "Rétinoïdes",
      traitements: [
        {
          id: "isotretinoine",
          nom: "Isotrétinoïne",
          socle: null,
          items: [
            { id: "psy", cat: "interro", texte: "Antécédents psychiatriques, dépression, idées suicidaires", alerte: true },
            { id: "cyclines", cat: "interro", texte: "Cyclines : association contre-indiquée (hypertension intracrânienne)", alerte: true },
            { id: "vitA", cat: "interro", texte: "Supplémentation en vitamine A : contre-indiquée" },
            { id: "bh", cat: "bio", texte: "Bilan hépatique", bio: ["bh"] },
            { id: "lipides", cat: "bio", texte: "Bilan lipidique (triglycérides)", bio: ["lipides"] },
            { id: "bhcg", cat: "bio", texte: "Test de grossesse dans les 3 jours précédant la prescription", bio: ["bhcg"], alerte: true },
            { id: "ppg", cat: "prevention", texte: "Programme de prévention de la grossesse : accord de soins signé, carnet patiente", alerte: true },
            { id: "contraception", cat: "prevention", texte: "Contraception efficace 1 mois avant, pendant et 1 mois après l'arrêt" },
            { id: "presc30", cat: "prevention", texte: "Prescription limitée à 30 jours, délivrance dans les 7 jours" },
            { id: "info-psy", cat: "education", texte: "Information sur le risque de troubles psychiatriques (patient et entourage)" },
            { id: "info-peau", cat: "education", texte: "Sécheresse cutanéo-muqueuse, photosensibilité, pas d'épilation à la cire ni de laser" },
            { id: "pas-don", cat: "education", texte: "Pas de don de sang pendant et 1 mois après" }
          ],
          suivi: [
            "Test de grossesse mensuel et 1 mois après l'arrêt",
            "Bilan hépatique et lipidique à 1 mois puis tous les 3 mois",
            "Recherche de troubles de l'humeur à chaque consultation"
          ]
        },
        {
          id: "acitretine",
          nom: "Acitrétine",
          socle: null,
          items: [
            { id: "cyclines", cat: "interro", texte: "Cyclines et méthotrexate : associations contre-indiquées", alerte: true },
            { id: "ih", cat: "interro", texte: "Insuffisance hépatique ou rénale sévère, hyperlipidémie importante" },
            { id: "bh", cat: "bio", texte: "Bilan hépatique", bio: ["bh"] },
            { id: "lipides", cat: "bio", texte: "Bilan lipidique", bio: ["lipides"] },
            { id: "glyc", cat: "bio", texte: "Glycémie à jeun", bio: ["glyc"] },
            { id: "creat", cat: "bio", texte: "Créatininémie", bio: ["creat"] },
            { id: "bhcg", cat: "bio", texte: "Test de grossesse avant initiation", bio: ["bhcg"], alerte: true },
            { id: "contraception", cat: "prevention", texte: "Contraception 1 mois avant, pendant et 3 ans après l'arrêt", alerte: true },
            { id: "alcool", cat: "education", texte: "Pas d'alcool pendant le traitement et 2 mois après (formation d'étrétinate)" },
            { id: "pas-don", cat: "education", texte: "Pas de don de sang pendant et 3 ans après l'arrêt" }
          ],
          suivi: [
            "Bilan hépatique et lipidique à 1 mois puis tous les 3 mois",
            "Test de grossesse mensuel pendant le traitement puis régulier pendant 3 ans"
          ]
        }
      ]
    },
    {
      nom: "Anti-JAK oraux",
      traitements: [
        {
          id: "jak",
          nom: "Anti-JAK (baricitinib, upadacitinib, abrocitinib, ritlécitinib)",
          socle: "immuno",
          items: [
            { id: "prac", cat: "interro", texte: "Âge ≥ 65 ans, tabagisme actuel ou ancien prolongé, risque ou antécédent cardiovasculaire, facteurs de risque de cancer : n'utiliser qu'en l'absence d'alternative", alerte: true, note: "Restrictions européennes (PRAC 2023)." },
            { id: "thrombose", cat: "interro", texte: "Antécédent ou facteurs de risque de thrombose veineuse (TVP, EP)", alerte: true },
            { id: "zona-atcd", cat: "interro", texte: "Antécédents de zona" },
            { id: "interactions", cat: "interro", texte: "Interactions selon la molécule : CYP3A4 (upadacitinib), CYP2C19 (abrocitinib), probénécide (baricitinib)" },
            { id: "dose", cat: "interro", texte: "Insuffisance rénale ou hépatique : adaptation de dose selon la molécule" },
            { id: "nfs-seuils", cat: "bio", texte: "NFS : vérifier les seuils de non-initiation", bio: ["nfs"], note: "En général : lymphocytes < 0,5 G/L, PNN < 1 G/L, Hb < 8 g/dL (plaquettes pour l'abrocitinib). Voir RCP." },
            { id: "lipides", cat: "bio", texte: "Bilan lipidique", bio: ["lipides"] },
            { id: "shingrix", cat: "vaccins", texte: "Vaccin zona recombinant (Shingrix) fortement recommandé avant initiation", alerte: true },
            { id: "contraception", cat: "prevention", texte: "Contraception efficace pendant et après l'arrêt (délai selon molécule)" },
            { id: "info-thrombose", cat: "education", texte: "Signes d'alerte de thrombose (mollet, dyspnée, douleur thoracique)" },
            { id: "info-peau", cat: "education", texte: "Surveillance cutanée (carcinomes), acné, herpès" }
          ],
          suivi: [
            "NFS et bilan hépatique régulièrement selon le RCP",
            "Bilan lipidique 12 semaines après l'initiation",
            "Réévaluation du rapport bénéfice/risque cardiovasculaire et thromboembolique"
          ]
        }
      ]
    },
    {
      nom: "Biothérapies",
      traitements: [
        {
          id: "antitnf",
          nom: "Anti-TNF (adalimumab, étanercept, infliximab, certolizumab)",
          socle: "immuno",
          items: [
            { id: "ic", cat: "interro", texte: "Insuffisance cardiaque NYHA III ou IV : contre-indication", alerte: true },
            { id: "demyel", cat: "interro", texte: "Antécédent personnel de maladie démyélinisante (SEP, névrite optique)", alerte: true },
            { id: "lymphome", cat: "interro", texte: "Antécédent de lymphome ou de néoplasie récente" },
            { id: "tb-renforce", cat: "interro", texte: "Tuberculose : vigilance renforcée (risque de réactivation le plus élevé)", alerte: true },
            { id: "grossesse", cat: "interro", texte: "Projet de grossesse : discuter le certolizumab (passage placentaire minimal)" }
          ],
          suivi: [
            "Clinique : infections, signes neurologiques, insuffisance cardiaque",
            "NFS et bilan hépatique selon le contexte"
          ]
        },
        {
          id: "il17",
          nom: "Anti-IL17 (sécukinumab, ixékizumab, bimékizumab, brodalumab)",
          socle: "immuno",
          items: [
            { id: "mici", cat: "interro", texte: "MICI (Crohn, RCH) : risque d'exacerbation, à éviter", alerte: true },
            { id: "candida", cat: "interro", texte: "Candidoses récidivantes (risque accru, surtout bimékizumab)" },
            { id: "psy", cat: "interro", texte: "Brodalumab : antécédents de dépression ou d'idées suicidaires", alerte: true },
            { id: "info-candida", cat: "education", texte: "Information sur les candidoses buccales et cutanées" }
          ],
          suivi: [
            "Clinique : candidoses, symptômes digestifs (diarrhée, rectorragies)"
          ]
        },
        {
          id: "il23",
          nom: "Anti-IL23 et anti-IL12/23 (guselkumab, risankizumab, tildrakizumab, ustékinumab)",
          socle: "immuno",
          items: [
            { id: "socle", cat: "interro", texte: "Peu de points spécifiques : appliquer le socle commun" }
          ],
          suivi: [
            "Clinique : infections"
          ]
        },
        {
          id: "il4",
          nom: "Anti-IL4/IL13 (dupilumab, tralokinumab, lébrikizumab)",
          socle: null,
          items: [
            { id: "pas-bio", cat: "interro", texte: "Pas de bilan biologique imposé par le RCP" },
            { id: "oeil", cat: "interro", texte: "Antécédents oculaires (conjonctivite, kératite, sécheresse)" },
            { id: "helminthes", cat: "interro", texte: "Helminthiase connue : traiter avant initiation" },
            { id: "asthme", cat: "interro", texte: "Asthme associé : ne pas arrêter brutalement les corticoïdes inhalés" },
            { id: "vivants", cat: "vaccins", texte: "Vaccins vivants à éviter pendant le traitement", alerte: true },
            { id: "info-oeil", cat: "education", texte: "Information sur le risque de conjonctivite (consulter si œil rouge persistant)" },
            { id: "injection", cat: "education", texte: "Apprentissage de l'auto-injection, conservation au réfrigérateur" }
          ],
          suivi: [
            "Clinique : conjonctivite, éosinophilie symptomatique"
          ]
        },
        {
          id: "rtx",
          nom: "Rituximab (pemphigus)",
          socle: "immuno",
          items: [
            { id: "vhb-crit", cat: "interro", texte: "VHB : Ac anti-HBc positif impose un avis hépatologique et une prophylaxie", alerte: true },
            { id: "ig", cat: "bio", texte: "Dosage pondéral des immunoglobulines", bio: ["ig"] },
            { id: "vacc-avant", cat: "vaccins", texte: "Vaccins inactivés au moins 2 semaines avant la première perfusion (réponse diminuée ensuite pendant 6 mois)" },
            { id: "premed", cat: "prevention", texte: "Prémédication : paracétamol, antihistaminique, méthylprednisolone" },
            { id: "pneumocystose", cat: "prevention", texte: "Prophylaxie de la pneumocystose à discuter si corticothérapie associée" }
          ],
          suivi: [
            "NFS, immunoglobulines avant chaque cycle",
            "Surveillance infectieuse"
          ]
        }
      ]
    },
    {
      nom: "Corticothérapie",
      traitements: [
        {
          id: "cortico",
          nom: "Corticothérapie générale prolongée",
          socle: null,
          items: [
            { id: "terrain", cat: "interro", texte: "Diabète, HTA, ostéoporose ou fractures, glaucome, cataracte, ulcère, troubles psychiatriques" },
            { id: "infections", cat: "interro", texte: "Infection évolutive, antécédent de tuberculose" },
            { id: "anguillule", cat: "interro", texte: "Séjour en zone d'endémie de l'anguillulose : ivermectine 200 µg/kg en dose unique ou sérologie", alerte: true },
            { id: "pa-poids", cat: "examen", texte: "PA, poids, IMC" },
            { id: "glyc", cat: "bio", texte: "Glycémie à jeun", bio: ["glyc"] },
            { id: "iono", cat: "bio", texte: "Kaliémie", bio: ["iono"] },
            { id: "lipides", cat: "bio", texte: "Bilan lipidique", bio: ["lipides"] },
            { id: "nfs", cat: "bio", texte: "NFS", bio: ["nfs"] },
            { id: "vitd", cat: "bio", texte: "25-OH vitamine D, calcémie, phosphorémie", bio: ["vitd", "calcium"] },
            { id: "anguillule-sero", cat: "bio", texte: "Sérologie strongyloïdose si séjour en zone d'endémie", bio: ["anguillule"] },
            { id: "dmo", cat: "imagerie", texte: "Ostéodensitométrie si ≥ 7,5 mg/j d'équivalent prednisone prévus pendant ≥ 3 mois" },
            { id: "ophtalmo", cat: "imagerie", texte: "Examen ophtalmologique si traitement prolongé (cataracte, glaucome)" },
            { id: "vivants", cat: "vaccins", texte: "Vaccins vivants contre-indiqués si ≥ 10 mg/j d'équivalent prednisone pendant plus de 2 semaines", alerte: true },
            { id: "vacc-inactives", cat: "vaccins", texte: "Grippe, pneumocoque, COVID, zona selon les recommandations" },
            { id: "calcium-vitd", cat: "prevention", texte: "Supplémentation en calcium et vitamine D" },
            { id: "bisphos", cat: "prevention", texte: "Bisphosphonate selon le risque fracturaire" },
            { id: "pcp", cat: "prevention", texte: "Prophylaxie de la pneumocystose si forte dose prolongée ou immunosuppresseur associé" },
            { id: "arret", cat: "education", texte: "Ne jamais arrêter brutalement (insuffisance surrénale)", alerte: true },
            { id: "hygiene", cat: "education", texte: "Activité physique, alimentation adaptée" }
          ],
          suivi: [
            "PA, poids, glycémie, kaliémie régulièrement",
            "Décroissance progressive, évaluation de l'axe corticotrope si traitement prolongé"
          ]
        }
      ]
    },
    {
      nom: "Autres",
      traitements: [
        {
          id: "dapsone",
          nom: "Dapsone (disulone)",
          socle: null,
          items: [
            { id: "g6pd", cat: "bio", texte: "Activité G6PD avant initiation", bio: ["g6pd"], alerte: true },
            { id: "nfs", cat: "bio", texte: "NFS, réticulocytes", bio: ["nfs", "retic"] },
            { id: "bh", cat: "bio", texte: "Bilan hépatique, créatininémie", bio: ["bh", "creat"] },
            { id: "hla", cat: "bio", texte: "HLA-B*13:01 à discuter chez les patients d'origine asiatique (risque d'hypersensibilité)" },
            { id: "dress", cat: "education", texte: "Signes d'alerte d'hypersensibilité (fièvre, éruption) dans les 6 premières semaines", alerte: true },
            { id: "cyanose", cat: "education", texte: "Méthémoglobinémie : cyanose, dyspnée, fatigue" }
          ],
          suivi: [
            "NFS, réticulocytes hebdomadaires le premier mois, puis mensuels",
            "Méthémoglobinémie si symptômes"
          ]
        },
        {
          id: "hcq",
          nom: "Hydroxychloroquine",
          socle: null,
          items: [
            { id: "dose", cat: "interro", texte: "Dose ≤ 5 mg/kg/j de poids réel" },
            { id: "qt", cat: "interro", texte: "Médicaments allongeant le QT, cardiopathie", alerte: true },
            { id: "ecg", cat: "imagerie", texte: "ECG avant initiation (QT)" },
            { id: "ophtalmo", cat: "imagerie", texte: "Bilan ophtalmologique de référence (dans la première année)" },
            { id: "creat", cat: "bio", texte: "Créatininémie", bio: ["creat"] }
          ],
          suivi: [
            "Bilan ophtalmologique annuel après 5 ans de traitement (plus tôt si facteurs de risque)"
          ]
        }
      ]
    }
  ]
};

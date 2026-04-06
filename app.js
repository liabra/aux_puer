// ══════════════════════════════════════════════
//  AP FORMATION v2 — Contenu officiel DEAP
//  Source : objectif-auxiliaire-puericulture.fr
// ══════════════════════════════════════════════

const CURRICULUM = [
  // ════════════ BLOC 1 ════════════
  {
    id: 'm1', month: 'Bloc 1 — Module 1', name: 'Accompagnement & vie quotidienne',
    icon: '🌱', color: '#e8a87c', colorLight: 'rgba(232,168,124,0.12)',
    lessons: [
      {
        id: 'l1_1', title: 'Développement psychomoteur de l\'enfant', tag: 'Module 1',
        desc: 'Motricité, cognition, affectif, social — de 0 à 6 ans.',
        quizId: 'q1_1',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Pourquoi le connaître ?</div>
<div class="lesson-text"><p>L'AP observe l'enfant au quotidien. Elle doit repérer ce qui est <strong>normal</strong> pour chaque âge et alerter l'infirmière puéricultrice en cas d'anomalie. Elle n'a pas à diagnostiquer, mais à <em>surveiller et transmettre</em>.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Développement moteur</div>
<div class="key-point"><div class="key-point-icon">👶</div><div class="key-point-text"><strong>0–3 mois :</strong> Réflexes primitifs (succion, Moro, grasping). Tonicité axiale progressive — soulève la tête en ventral.</div></div>
<div class="key-point"><div class="key-point-icon">🤲</div><div class="key-point-text"><strong>4–6 mois :</strong> Contrôle de tête solide. Premières tentatives de retournement. Préhension volontaire en rateau.</div></div>
<div class="key-point"><div class="key-point-icon">🧸</div><div class="key-point-text"><strong>6–9 mois :</strong> Assis sans soutien. Pince pouce-index. Déplacement à 4 pattes.</div></div>
<div class="key-point"><div class="key-point-icon">🚶</div><div class="key-point-text"><strong>9–12 mois :</strong> Debout avec aide, puis sans. Premiers pas vers 12 mois.</div></div>
<div class="key-point"><div class="key-point-icon">🏃</div><div class="key-point-text"><strong>12–24 mois :</strong> Marche maîtrisée. Manipulation fine (cubes, encastrements).</div></div></div>
<div class="lesson-section"><div class="lesson-section-title">Développement cognitif (Piaget)</div>
<div class="info-card"><h4>Stade sensori-moteur (0–2 ans)</h4><ul><li>0–8 mois : explore par les sens, comprend la causalité (pleurer = attention)</li><li>12–24 mois : manipulation intentionnelle de l'environnement</li></ul></div>
<div class="info-card"><h4>Stade préopératoire (2–7 ans)</h4><ul><li>Développement du langage et de la pensée symbolique</li><li>Raisonnement intuitif basé sur l'apparence</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Développement affectif & social</div>
<div class="key-point"><div class="key-point-icon">❤️</div><div class="key-point-text"><strong>0–6 mois :</strong> Attachement primaire à la figure parentale. Premiers sourires sociaux.</div></div>
<div class="key-point"><div class="key-point-icon">😰</div><div class="key-point-text"><strong>6–12 mois :</strong> Angoisse du 8e mois (séparation). Attachement sécure ou insécure selon la qualité des soins.</div></div>
<div class="key-point"><div class="key-point-icon">🤝</div><div class="key-point-text"><strong>12–24 mois :</strong> Jeux parallèles (côte à côte sans interaction). Premières frustrations exprimées.</div></div>
<div class="key-point"><div class="key-point-icon">👫</div><div class="key-point-text"><strong>2–3 ans :</strong> Période du "non". Jeux coopératifs débutants. Identification et nomination des émotions.</div></div>
<div class="key-point"><div class="key-point-icon">🏫</div><div class="key-point-text"><strong>3–6 ans :</strong> Socialisation à l'école. Amitiés, compréhension des règles, empathie naissante.</div></div></div>
<div class="lesson-section"><div class="lesson-section-title">Rôle de l'AP</div>
<div class="info-card" style="border-left-color:var(--accent2)"><h4>4 missions clés</h4><ul><li>Observer et respecter le rythme individuel de chaque enfant</li><li>Stimuler par des activités adaptées à l'âge</li><li>Détecter les retards ou anomalies → alerter l'équipe</li><li>Collaborer avec l'équipe pluridisciplinaire</li></ul></div></div>`
      },
      {
        id: 'l1_2', title: 'Développement psychosocial — Erikson', tag: 'Module 1',
        desc: 'Les 8 stades de développement de l\'identité tout au long de la vie.',
        quizId: 'q1_2',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Définition</div>
<div class="lesson-text"><p>Erikson a identifié <strong>8 stades psychosociaux</strong> qui jalonnent la vie, chacun centré sur un conflit à résoudre entre deux pôles opposés. La résolution positive de chaque stade renforce la personnalité.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Les stades de 0 à 18 ans</div>
<div class="info-card"><h4>Stade 1 — Confiance vs Méfiance (0–18 mois)</h4><p>Si les parents apportent chaleur et affection constante → l'enfant fait confiance au monde. Sinon → méfiance de base. <strong>Rôle AP : être prévisible, bienveillante, stable.</strong></p></div>
<div class="info-card"><h4>Stade 2 — Autonomie vs Doute/Honte (18 mois–3 ans)</h4><p>L'enfant explore avec l'appui parental. Les encouragements → autonomie. La surprotection ou le manque d'encouragement → doute.</p></div>
<div class="info-card"><h4>Stade 3 — Initiative vs Culpabilité (3–5 ans)</h4><p>L'enfant imite les adultes, expérimente, pose des questions. La culpabilité apparaît comme nouvelle émotion.</p></div>
<div class="info-card"><h4>Stade 4 — Créativité vs Infériorité (5–12 ans)</h4><p>Investissement scolaire. Si encouragé → industrie et persévérance. Si moqué → sentiment d'infériorité.</p></div>
<div class="info-card"><h4>Stade 5 — Identité vs Confusion (12–18 ans)</h4><p>Crise d'identité de l'adolescent. Construction de l'image de soi, questionnement sur l'avenir.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Stades adultes (pour culture générale)</div>
<div class="table-wrap"><table>
<tr><th>Stade</th><th>Âge</th><th>Conflit</th></tr>
<tr><td>6</td><td>18–40 ans</td><td>Intimité vs Isolement</td></tr>
<tr><td>7</td><td>40–65 ans</td><td>Générativité vs Stagnation</td></tr>
<tr><td>8</td><td>&gt; 65 ans</td><td>Intégrité vs Désespoir</td></tr>
</table></div></div>`
      },
      {
        id: 'l1_3', title: 'Droits de l\'enfant & environnement familial', tag: 'Module 1',
        desc: 'CIDE, droits fondamentaux, famille, culture.',
        quizId: 'q1_3',
        content: `
<div class="lesson-section"><div class="lesson-section-title">La Convention Internationale des Droits de l'Enfant (CIDE)</div>
<div class="lesson-text"><p>Adoptée par l'ONU en <strong>1989</strong>, la CIDE est le texte de référence. Elle s'applique à tous les enfants jusqu'à la majorité.</p></div>
<div class="key-point"><div class="key-point-icon">🛡️</div><div class="key-point-text"><strong>Droit à la protection</strong> contre toute forme de violence, d'exploitation, de négligence ou de maltraitance (physique, psychologique, sexuelle).</div></div>
<div class="key-point"><div class="key-point-icon">📚</div><div class="key-point-text"><strong>Droit à l'éducation</strong> — obligation scolaire dès 3 ans en France. Accès à un enseignement de qualité, adapté aux besoins.</div></div>
<div class="key-point"><div class="key-point-icon">🏥</div><div class="key-point-text"><strong>Droit à la santé</strong> — soins adéquats, vaccinations, alimentation saine, accès aux soins spécialisés.</div></div>
<div class="key-point"><div class="key-point-icon">🪪</div><div class="key-point-text"><strong>Droit à l'identité</strong> — être enregistré dès la naissance, porter un nom, connaître ses parents.</div></div>
<div class="key-point"><div class="key-point-icon">🗣️</div><div class="key-point-text"><strong>Droit à la liberté d'expression</strong> — opinions prises en compte selon l'âge et la maturité.</div></div></div>
<div class="lesson-section"><div class="lesson-section-title">L'environnement de l'enfant</div>
<div class="info-card"><h4>Le groupe familial — 1er milieu de socialisation</h4><ul><li>Famille nucléaire, monoparentale, recomposée, élargie</li><li>Influence sur la sécurité affective, la socialisation, les valeurs</li></ul></div>
<div class="info-card"><h4>L'environnement culturel</h4><p>Les croyances et valeurs culturelles influencent l'éducation, la discipline et le rôle de l'enfant. L'AP respecte les choix culturels des familles dans la limite de la sécurité de l'enfant.</p></div></div>`
      }
    ]
  },
  {
    id: 'm1b', month: 'Bloc 1 — Module 1 bis', name: 'Activités d\'éveil & vie sociale',
    icon: '🎨', color: '#f9a825', colorLight: 'rgba(249,168,37,0.12)',
    lessons: [
      {
        id: 'l1b_1', title: 'Le jeu dans le développement de l\'enfant', tag: 'Module 1 bis',
        desc: 'Types de jeux, rôles développementaux, rôle de l\'AP.',
        quizId: 'q1b_1',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Définition & importance</div>
<div class="lesson-text"><p>Le jeu est une <strong>activité spontanée, libre et souvent agréable</strong>. C'est un besoin fondamental — il est le "travail" de l'enfant. Il contribue à son épanouissement physique, intellectuel, émotionnel et social.</p></div>
<div class="key-point"><div class="key-point-icon">🎯</div><div class="key-point-text"><strong>Jeu libre :</strong> l'enfant décide des règles. Favorise créativité et autonomie.</div></div>
<div class="key-point"><div class="key-point-icon">📋</div><div class="key-point-text"><strong>Jeu dirigé :</strong> organisé par un adulte. Structure des apprentissages spécifiques.</div></div></div>
<div class="lesson-section"><div class="lesson-section-title">Les 5 types de jeux</div>
<div class="info-card"><h4>🏃 Jeux moteurs</h4><p>Courir, sauter, grimper, manipuler. Développent la motricité globale et fine, la coordination et l'équilibre.</p></div>
<div class="info-card"><h4>🎭 Jeux symboliques</h4><p>Faire semblant, imiter (dînette, docteur). Développent l'imagination, le langage et la résolution de problèmes sociaux. Apparaissent vers 18 mois–2 ans.</p></div>
<div class="info-card"><h4>🧩 Jeux éducatifs / cognitifs</h4><p>Mémory, dominos, puzzles. Renforcent concentration, mémoire, logique — essentiels pour les apprentissages scolaires.</p></div>
<div class="info-card"><h4>🪞 Jeux d'imitation</h4><p>Mimer les adultes. Développent la compréhension des rôles sociaux et des relations humaines.</p></div>
<div class="info-card"><h4>🤝 Jeux de coopération</h4><p>Objectif commun à plusieurs. Développent communication, empathie, respect des règles et partage.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Rôle de l'AP</div>
<div class="info-card" style="border-left-color:var(--accent2)"><h4>Posture de l'AP face au jeu</h4><ul><li><strong>Stimuler sans imposer</strong> : proposer des activités variées, adaptées à l'âge</li><li><strong>Observer</strong> les besoins et intérêts de l'enfant pour adapter</li><li><strong>Garantir la sécurité</strong> : matériel adapté à l'âge, environnement sûr</li><li><strong>Ne pas diriger</strong> : accompagner, soutenir les initiatives de l'enfant</li></ul></div></div>`
      },
      {
        id: 'l1b_2', title: 'Créativité, imagination & stimulation sensorielle', tag: 'Module 1 bis',
        desc: 'Soutenir l\'expression créative et les 5 sens à chaque âge.',
        quizId: 'q1b_2',
        content: `
<div class="lesson-section"><div class="lesson-section-title">La créativité</div>
<div class="lesson-text"><p>La créativité = capacité à générer des idées nouvelles, à utiliser son imagination. Elle contribue au développement <strong>cognitif</strong> (pensée critique), <strong>émotionnel</strong> (extérioriser les émotions), et <strong>social</strong> (coopération).</p></div>
<div class="key-point"><div class="key-point-icon">🖌️</div><div class="key-point-text">Activités artistiques (dessin, peinture, modelage) → motricité fine + expression personnelle.</div></div>
<div class="key-point"><div class="key-point-icon">🏠</div><div class="key-point-text">Créations libres sans contrainte (carton = maison, bâton = épée) → inventivité et pensée divergente.</div></div></div>
<div class="lesson-section"><div class="lesson-section-title">La stimulation sensorielle</div>
<div class="info-card"><h4>Les 5 types de stimulations</h4><ul><li><strong>Visuelle :</strong> mobiles colorés, livres contrastés, formes, couleurs</li><li><strong>Auditive :</strong> comptines, berceuses, instruments, bruits quotidiens</li><li><strong>Tactile :</strong> textures variées, pâte à modeler, sable, eau</li><li><strong>Gustative :</strong> introduction des saveurs lors de la diversification</li><li><strong>Olfactive :</strong> odeurs douces ou marquées, reconnaissance des aliments</li></ul></div>
<div class="table-wrap"><table>
<tr><th>Âge</th><th>Stimulations prioritaires</th></tr>
<tr><td>0–6 mois</td><td>Mobile coloré, comptines, caresses, massage bébé</td></tr>
<tr><td>6–12 mois</td><td>Bac sensoriel, jouets de textures variées</td></tr>
<tr><td>1–3 ans</td><td>Jeux de rôle, chansons avec gestes, exploration libre</td></tr>
</table></div></div>
<div class="lesson-section"><div class="lesson-section-title">Rôle de l'AP</div>
<div class="info-card" style="border-left-color:var(--success)"><h4>Principes clés</h4><ul><li>Varier les stimuli, alterner stimulation et calme (éviter la sur-stimulation)</li><li>Observer les réactions (plaisir ou inconfort) et adapter</li><li>Favoriser la répétition pour ancrer les apprentissages</li><li>Valoriser les créations sans jugement sur le résultat</li></ul></div></div>`
      }
    ]
  },
  {
    id: 'm2', month: 'Bloc 1 — Module 2', name: 'Repérage & prévention des risques',
    icon: '⚠️', color: '#ef5350', colorLight: 'rgba(239,83,80,0.12)',
    lessons: [
      {
        id: 'l2_1', title: 'Syndrome du bébé secoué (SBS)', tag: 'Module 2',
        desc: 'Définition, signes cliniques, complications, rôle AP.',
        quizId: 'q2_1',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Définition</div>
<div class="lesson-text"><p>Aussi appelé <strong>traumatisme crânien non accidentel (TCNA)</strong>. Survient quand un bébé est violemment secoué, le plus souvent tenu sous les aisselles. La tête se balance rapidement → le cerveau heurte les parois du crâne. Touche surtout les <strong>moins de 6 mois</strong>. Cause : adulte exaspéré par les pleurs.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Signes cliniques</div>
<div class="info-card" style="border-left-color:#eb5757"><h4>⚠️ Signes après secouement</h4><ul><li>Irritabilité inhabituelle</li><li>Somnolence anormale</li><li>Vomissements</li><li>Difficultés respiratoires</li><li>Tremblements, convulsions</li><li>Hématomes sur un nourrisson non déambulant (→ ALERT)</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Complications</div>
<div class="info-card" style="border-left-color:#eb5757"><h4>🔴 Gravité — chiffres clés</h4><ul><li><strong>1 bébé sur 10</strong> décède</li><li><strong>75%</strong> des survivants gardent des séquelles lourdes :</li><li>Retard psychomoteur, troubles cognitifs, épilepsie, cécité, surdité</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Rôle de l'AP</div>
<div class="info-card" style="border-left-color:var(--accent2)"><h4>5 axes d'intervention</h4><ul><li><strong>Prévention :</strong> sensibiliser les parents aux dangers + techniques de gestion du stress</li><li><strong>Observation attentive :</strong> surveiller signes physiques et comportementaux</li><li><strong>Transmission :</strong> informer IMMÉDIATEMENT l'équipe médicale si signes suspects</li><li><strong>Collaboration :</strong> avec services sociaux si suspicion de maltraitance</li><li><strong>Soutien aux familles :</strong> aide, ressources, accompagnement émotionnel</li></ul></div></div>`
      },
      {
        id: 'l2_2', title: 'Maltraitance infantile', tag: 'Module 2',
        desc: 'Définitions OMS, 4 types de violence, rôle de l\'AP.',
        quizId: 'q2_2',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Définition (OMS)</div>
<div class="lesson-text"><p>"La maltraitance de l'enfant s'entend de toutes les formes de mauvais traitements physiques et/ou affectifs, de sévices sexuels, de négligence [...] entraînant un préjudice réel ou potentiel pour la santé de l'enfant, sa survie, son développement ou sa dignité."</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Les 4 types de violence (OMS)</div>
<div class="info-card"><h4>1. Violence physique</h4><p>Usage de la force causant blessure : frapper, mordre, brûler, étrangler, secouer, empoisonner...</p></div>
<div class="info-card"><h4>2. Violence psychologique</h4><p>Comportement de l'adulte qui entrave le développement intellectuel, affectif et social. Peut entraîner dépression, agressivité, tentative de suicide.</p></div>
<div class="info-card"><h4>3. Négligence</h4><p>Inattention chronique aux besoins fondamentaux : hygiène, alimentation, logement, habillement, soins médicaux, sécurité.</p></div>
<div class="info-card"><h4>4. Violence sexuelle</h4><p>Toute atteinte sexuelle avec violence, contrainte, menace ou surprise. Inclut actes sans contact physique direct.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Cas particulier : Syndrome de Münchausen par procuration</div>
<div class="info-card" style="border-left-color:#eb5757"><h4>Définition</h4><p>L'enfant est victime d'une maladie <strong>inventée ou fabriquée</strong> par les parents, entraînant hospitalisations et interventions inutiles.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Rôle de l'AP</div>
<div class="info-card" style="border-left-color:var(--accent)"><h4>4 axes</h4><ul><li><strong>Identifier :</strong> cohérence entre l'anamnèse et les lésions, éliminer pathologies pouvant simuler la maltraitance</li><li><strong>Transmettre :</strong> tout constat → cadre de santé → direction → signalement si nécessaire</li><li><strong>Repérer les facteurs de risque :</strong> enfant, famille, couple, tissu social</li><li><strong>Protéger :</strong> alliance thérapeutique, projet d'aide, protocole d'intervention</li></ul></div>
<div class="info-card" style="border-left-color:#eb5757"><h4>⚖️ Obligation légale</h4><p>Ne rien faire = non-assistance à personne en danger (délit). L'AP ne gère jamais seule. Elle signale TOUJOURS à sa hiérarchie.</p></div></div>`
      },
      {
        id: 'l2_3', title: 'Les pleurs & l\'hypothermie du nourrisson', tag: 'Module 2',
        desc: 'Décoder les pleurs, prévenir l\'hypothermie.',
        quizId: 'q2_3',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Les pleurs — communication du nourrisson</div>
<div class="lesson-text"><p>Les pleurs <strong>ne sont pas un caprice ni une manipulation</strong>. C'est le seul moyen du nourrisson de signaler un besoin non satisfait (faim, douleur, froid, besoin de contact, insécurité...). Un bébé en bonne santé peut pleurer <strong>2 à 3 heures par jour</strong>.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Types de pleurs</div>
<div class="info-card"><h4>Classification des pleurs</h4><ul><li>Faim, coliques (10–15% des bébés)</li><li>Douleur ressentie</li><li>Fatigue / besoin de dormir</li><li>Insécurité, séparation, transitions</li><li>Peur de l'inconnu</li><li>Contraintes et refus (habillage, interruption d'activité)</li><li>Colère et frustration (désir insatisfait)</li><li>Pleurs de décharge (expression émotionnelle)</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Réponses aux pleurs</div>
<div class="info-card" style="border-left-color:var(--success)"><h4>Que faire ?</h4><ul><li>Vérifier : couche, faim, température, douleur, fièvre</li><li>Bercer, prendre dans les bras (ne rend pas "capricieux")</li><li>Environnement calme, lumière baissée</li><li>Massage doux du ventre, bruit blanc, musique douce</li><li>Tétée, bain chaud (37°C)</li><li>Si à bout de nerfs : poser le bébé en sécurité et reprendre son calme</li></ul></div>
<div class="info-card" style="border-left-color:#eb5757"><h4>Consulter si :</h4><ul><li>Pleurs incessants pour la 1ère fois sans raison apparente</li><li>Bébé semble souffrir</li><li>Fièvre associée</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">L'hypothermie</div>
<div class="lesson-text"><p>Température corporelle < 35°C. Les nouveau-nés sont <strong>particulièrement vulnérables</strong> car leur système de thermorégulation est immature.</p></div>
<div class="info-card"><h4>Signes chez l'enfant</h4><ul><li>Chair de poule, peau froide et grise/marbrée</li><li>Lèvres bleues, extrémités gelées</li><li>Somnolence, désorientation, difficultés respiratoires</li></ul></div>
<div class="info-card" style="border-left-color:var(--accent)"><h4>Rôle AP</h4><ul><li>Mesurer la température et identifier les signes</li><li>Couvrir adéquatement, augmenter la température de la pièce</li><li>Proposer des boissons chaudes (enfant plus grand)</li><li>Éduquer l'entourage (signes, risques, causes)</li></ul></div></div>`
      }
    ]
  },
  // ════════════ BLOC 2 ════════════
  {
    id: 'm3', month: 'Bloc 2 — Module 3', name: 'Évaluation de l\'état clinique',
    icon: '🩺', color: '#c77dff', colorLight: 'rgba(199,125,255,0.12)',
    lessons: [
      {
        id: 'l3_1', title: 'La douleur chez l\'enfant', tag: 'Module 3',
        desc: 'Composantes, évaluation, traitements non-médicamenteux et médicamenteux.',
        quizId: 'q3_1',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Définition & droit</div>
<div class="lesson-text"><p>La douleur = "expérience sensorielle et émotionnelle désagréable associée à un dommage tissulaire réel ou potentiel."<br><strong>Article L.1110-5 CSP :</strong> Toute personne a le droit de recevoir des soins visant à soulager sa douleur — elle doit être en toute circonstance <em>prévenue, évaluée, prise en compte et traitée</em>.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Les 3 composantes de la douleur</div>
<div class="key-point"><div class="key-point-icon">📍</div><div class="key-point-text"><strong>Sensori-discriminative :</strong> localisation, type, intensité.</div></div>
<div class="key-point"><div class="key-point-icon">😢</div><div class="key-point-text"><strong>Affectivo-comportementale :</strong> émotion, aspect désagréable, anxiété, stress.</div></div>
<div class="key-point"><div class="key-point-icon">🧠</div><div class="key-point-text"><strong>Cognitivo-comportementale :</strong> anticipation, mémoire, mimiques, posture.</div></div></div>
<div class="lesson-section"><div class="lesson-section-title">Évaluation — outils selon l'âge</div>
<div class="table-wrap"><table>
<tr><th>Outil</th><th>Âge / Usage</th></tr>
<tr><td>EVA (Échelle Visuelle Analogique)</td><td>Référence — dès que l'enfant peut l'utiliser</td></tr>
<tr><td>Planche de visages</td><td>Dès 4 ans — choisir le visage qui correspond</td></tr>
<tr><td>Dessin du bonhomme</td><td>4–5 ans — colorier la zone douloureuse</td></tr>
<tr><td>ENS (Échelle Numérique)</td><td>Enfant sachant classer de 1 à 10</td></tr>
</table></div></div>
<div class="lesson-section"><div class="lesson-section-title">Signes cliniques</div>
<div class="info-card"><h4>Selon l'âge</h4><ul><li><strong>&lt; 2 ans :</strong> pleurs, cris, agitation, sueurs</li><li><strong>2–6 ans :</strong> + protection de la zone douloureuse</li><li><strong>&gt; 6 ans :</strong> expression influencée par la culture familiale, recherche de contrôle. L'expression faciale reste très fiable.</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Traitements</div>
<div class="info-card" style="border-left-color:var(--success)"><h4>Non médicamenteux</h4><ul><li>&lt; 2 ans : bercement, portage, massage, succion, solution sucrée</li><li>≥ 2 ans : application froid/chaud, respiration, distraction, musique, jeu</li></ul></div>
<div class="info-card"><h4>Médicamenteux (sur prescription)</h4><ul><li><strong>Niveau 1 :</strong> Paracétamol (15 mg/kg, dès naissance), Ibuprofène (≥ 3 mois)</li><li><strong>Niveau 2 :</strong> Tramadol (≥ 3 ans), Codéine (après 12 ans)</li><li><strong>Niveau 3 :</strong> Morphine orale ou injectable</li><li>⚠️ Aspirine JAMAIS chez l'enfant (syndrome de Reye)</li></ul></div></div>`
      },
      {
        id: 'l3_2', title: 'Maladies infectieuses infantiles', tag: 'Module 3',
        desc: 'Roséole, Pieds-Mains-Bouche, Bronchiolite — signes, traitement, rôle AP.',
        quizId: 'q3_2',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Roséole infantile (6e maladie)</div>
<div class="info-card"><h4>Caractéristiques</h4><ul><li>Virus : HHV-6. 90% avant 2 ans (pic 7–13 mois)</li><li>Transmission : sécrétions nasales et gorge</li></ul></div>
<div class="info-card"><h4>Signes cliniques</h4><ul><li>Fièvre élevée pendant 3–4 jours (peut inquiéter)</li><li>Irritabilité, ganglions gonflés</li><li>Puis éruption rosée (taches) quand la fièvre tombe</li></ul></div>
<div class="info-card" style="border-left-color:var(--success)"><h4>Traitement</h4><p>Symptomatique uniquement : paracétamol pour la fièvre. Pas d'antibiotiques (viral).</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Syndrome Pieds-Mains-Bouche</div>
<div class="info-card"><h4>Caractéristiques</h4><ul><li>Virus : entérovirus Coxsackie. 6 mois–4 ans.</li><li>Contagieux dès l'incubation, ~1 semaine. Guérison en 7–10 jours.</li></ul></div>
<div class="info-card"><h4>Signes (après 3–7 j d'incubation)</h4><ul><li>Fièvre modérée, douleur buccale, perte d'appétit</li><li>Puis taches rouges : paumes des mains (95%), pieds, autour des ongles</li></ul></div>
<div class="info-card" style="border-left-color:#eb5757"><h4>Complications rares</h4><p>Déshydratation, méningite, onychomadèse (chute des ongles). Risque cardiaque fœtal si femme enceinte.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Bronchiolite du nourrisson</div>
<div class="info-card"><h4>Épidémiologie — enjeu de santé publique</h4><ul><li>Touche <strong>1 nourrisson sur 3</strong> de moins de 2 ans chaque hiver</li><li>Causée à <strong>80%</strong> par le VRS (Virus Respiratoire Syncytial)</li><li>~50 000 consultations urgences, 20 000 hospitalisations/an</li></ul></div>
<div class="info-card"><h4>Signes cliniques</h4><ul><li>Rhinopharyngite, toux sèche, agitation</li><li>Respiration rapide et soufflante</li><li>Encombrement bronchique</li></ul></div>
<div class="info-card" style="border-left-color:var(--accent)"><h4>Traitements préventifs</h4><ul><li><strong>BEYFORTUS (nirsévimab) :</strong> 1 injection avant épidémie — TOUS les nourrissons</li><li><strong>SYNAGIS (palivizumab) :</strong> mensuel pendant épidémie — nourrissons à risque élevé</li><li>Pas de traitement curatif spécifique — symptomatique</li></ul></div></div>`
      }
    ]
  },
  {
    id: 'm4', month: 'Bloc 2 — Module 4', name: 'Soins adaptés & nouveau-né',
    icon: '🍼', color: '#4db6ac', colorLight: 'rgba(77,182,172,0.12)',
    lessons: [
      {
        id: 'l4_1', title: 'Examens et premiers soins du nouveau-né', tag: 'Module 4',
        desc: 'Score d\'Apgar, examens physiques, dépistages, soins en maternité.',
        quizId: 'q4_1',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Le score d'Apgar</div>
<div class="lesson-text"><p>Réalisé à 0, 3, 5 et 10 minutes de vie. Évalue l'adaptation du nouveau-né à la vie extra-utérine sur 5 critères, notés 0–2 chacun.</p></div>
<div class="table-wrap"><table>
<tr><th>Critère</th><th>0</th><th>1</th><th>2</th></tr>
<tr><td>Apparence (couleur)</td><td>Bleu/blanc</td><td>Rose/extrém. bleues</td><td>Rose partout</td></tr>
<tr><td>Pouls</td><td>Absent</td><td>&lt; 100/min</td><td>≥ 100/min</td></tr>
<tr><td>Grimace (réactivité)</td><td>Absente</td><td>Grimace</td><td>Cri, toux</td></tr>
<tr><td>Activité (tonus)</td><td>Flasque</td><td>Fléchissement</td><td>Mouvements actifs</td></tr>
<tr><td>Respiration</td><td>Absente</td><td>Irrégulière</td><td>Cri vigoureux</td></tr>
</table></div>
<div class="info-card"><h4>Interprétation</h4><ul><li><strong>0–3 :</strong> Danger grave → réanimation immédiate</li><li><strong>4–6 :</strong> Surveillance, possible O2 supplémentaire</li><li><strong>7–10 :</strong> Bon état général ✓</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Examens physiques en maternité</div>
<div class="info-card"><h4>Examens neurologiques</h4><ul><li>Réflexes archaïques : grasping, Moro, succion, marche automatique → disparaissent vers 4 mois</li><li>Tonus passif (membres fléchis) et actif (maintien de la tête)</li></ul></div>
<div class="info-card"><h4>Examens physiques complets</h4><ul><li>Mensurations : poids (surveillé chaque jour), taille, périmètre crânien</li><li>Organes, cœur, poumons, abdomen</li><li>Pied bot, hanches (test de Barlow), colonne vertébrale</li><li>Vue (suivi visuel), audition (OAE)</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Dépistages obligatoires</div>
<div class="info-card" style="border-left-color:var(--accent)"><h4>2 dépistages systématiques</h4><ul><li><strong>Test de Guthrie :</strong> prise de sang au talon → phénylcétonurie, hypothyroïdie, mucoviscidose, drépanocytose, hyperplasie surrénales</li><li><strong>OAE :</strong> oreillette dans le conduit → détecte les troubles auditifs</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Premiers soins en salle d'accouchement</div>
<div class="info-card"><h4>Séquence des soins</h4><ul><li>Peau-à-peau immédiat avec la mère — séchage avec linge chaud</li><li>Cordon coupé à 10–15 cm, clampé 24–36h puis soin</li><li>Prévention hypothermie : bonnet, gants, chaussons, couverture</li><li>Vitamine K → prévention du risque hémorragique</li><li>Pose des bracelets d'identification</li><li>Mise au sein ou biberon à 1–2h (prévention hypoglycémie)</li></ul></div></div>`
      },
      {
        id: 'l4_2', title: 'Surveillance de l\'enfant perfusé', tag: 'Module 4',
        desc: 'Voies d\'abord, risques, surveillance et communication.',
        quizId: 'q4_2',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Les voies de perfusion</div>
<div class="table-wrap"><table>
<tr><th>Voie</th><th>Site</th><th>Indications principales</th></tr>
<tr><td>Veineuse périphérique (VVP)</td><td>Main, avant-bras, pied, crâne</td><td>Hydratation, médicaments courants</td></tr>
<tr><td>Veineuse centrale</td><td>Jugulaire, sous-clavière (bloc op.)</td><td>Traitements multiples, débit important</td></tr>
<tr><td>Chambre implantable</td><td>Posée par chirurgien</td><td>Traitement long (chimio, etc.)</td></tr>
<tr><td>Sous-cutanée</td><td>Abdomen, sous-claviculaire</td><td>Apport hydrique (rare chez l'enfant)</td></tr>
<tr><td>Intra-osseuse</td><td>Tibia, humérus (urgence)</td><td>Arrêt cardio-resp., état de choc, impossibilité VVP</td></tr>
</table></div></div>
<div class="lesson-section"><div class="lesson-section-title">Risques liés à la perfusion</div>
<div class="info-card" style="border-left-color:#eb5757"><h4>Complications à connaître</h4><ul><li>Obstruction du cathéter</li><li>Extravasation (passage de produit dans les tissus)</li><li>Thrombose veineuse</li><li>Infection locale → lymphangite → septicémie</li><li>Réaction allergique aux médicaments</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Surveillance par l'AP (par délégation)</div>
<div class="info-card" style="border-left-color:var(--accent2)"><h4>3 axes de surveillance</h4><ul><li><strong>Dispositif :</strong> quantité de liquide, débit régulier, tubulure non coudée, pas de bulles ni reflux</li><li><strong>Site d'insertion :</strong> rougeur, douleur, œdème, chaleur, fuite</li><li><strong>État général :</strong> sueurs, frissons, éruption, fièvre → prévenir l'IDE IMMÉDIATEMENT</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Communication</div>
<div class="info-card"><h4>Qui informer, de quoi ?</h4><ul><li><strong>À l'enfant :</strong> ne jamais manipuler la perfusion (cathéter, tubulure, pompe)</li><li><strong>Aux parents :</strong> signes à surveiller (douleur, rougeur, fuite, alarme pompe)</li><li><strong>À l'équipe :</strong> tout signe anormal → prévenir l'IDE sans délai</li></ul></div></div>`
      }
    ]
  },
  {
    id: 'm5', month: 'Bloc 2 — Module 5', name: 'Mobilité & prévention des chutes',
    icon: '🦺', color: '#ff8a65', colorLight: 'rgba(255,138,101,0.12)',
    lessons: [
      {
        id: 'l5_1', title: 'Prévention des chutes chez l\'enfant et la personne âgée', tag: 'Module 5',
        desc: 'Facteurs de risque, conséquences, contention.',
        quizId: 'q5_1',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Chutes chez l'enfant</div>
<div class="info-card"><h4>📊 Chiffres clés</h4><ul><li>4 500 hospitalisations d'enfants (0–14 ans) pour chute en 2018</li><li>1ère cause d'hospitalisation traumatologique entre 0 et 14 ans</li><li>Principale cause de traumatisme cérébral chez les jeunes</li></ul></div>
<div class="info-card"><h4>Chutes les plus fréquentes</h4><ul><li><strong>0–3 ans :</strong> lit, table à langer, chaise haute, escaliers, bras d'un adulte</li><li><strong>4–6 ans :</strong> jeux de plein air, toboggan, grimpeurs</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Chutes chez la personne âgée</div>
<div class="info-card"><h4>📊 Chiffres</h4><ul><li>35% des 65–79 ans chutent chaque année</li><li>55% des + 90 ans</li><li>1ère cause de mortalité accidentelle chez les + 65 ans</li><li>76 000 fractures du col du fémur/an en France</li></ul></div>
<div class="info-card"><h4>Facteurs de risque</h4><ul><li>Troubles de l'équilibre et de la marche</li><li>Troubles visuels, médicaments sédatifs</li><li>Démence, antécédents de chutes, faiblesse musculaire</li><li>Environnement : sols glissants, objets encombrants, mauvais éclairage</li></ul></div>
<div class="info-card" style="border-left-color:#eb5757"><h4>Syndrome post-chute</h4><p>Perte de confiance → retrait social, anxiété en position debout, hypertonie des membres, inhibition psychomotrice. <strong>Rhabdomyolyse</strong> si restée longtemps au sol.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">La contention</div>
<div class="info-card"><h4>3 types</h4><ul><li><strong>Physique (manuelle) :</strong> maintien par force physique</li><li><strong>Mécanique :</strong> matériel limitant les mouvements</li><li><strong>Chimique :</strong> sédatifs, neuroleptiques (prescription médicale)</li></ul></div>
<div class="info-card" style="border-left-color:#eb5757"><h4>Contre-indications ABSOLUES</h4><ul><li>Punition, humiliation ou domination</li><li>Pour pallier le manque de personnel</li><li>Si la contention met en danger le patient</li></ul></div></div>`
      }
    ]
  },
  // ════════════ BLOC 3 ════════════
  {
    id: 'm6', month: 'Bloc 3 — Module 6', name: 'Communication & relation de soins',
    icon: '💬', color: '#64b5f6', colorLight: 'rgba(100,181,246,0.12)',
    lessons: [
      {
        id: 'l6_1', title: 'Les outils et techniques de communication', tag: 'Module 6',
        desc: 'Toucher, négociation, médiation, écoute active, empathie.',
        quizId: 'q6_1',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Les outils de communication</div>
<div class="info-card"><h4>Le toucher</h4><ul><li><strong>Relationnel :</strong> hors soins techniques, visées thérapeutiques — soulager, rassurer, mettre en confiance. Toujours négocier avant d'entrer dans la sphère intime.</li><li><strong>De soin :</strong> geste technique prescrit. L'AP entre dans l'intimité du patient — exige respect et explication préalable.</li></ul></div>
<div class="info-card"><h4>La négociation</h4><p>"Rechercher à plusieurs une solution satisfaisant les besoins de chacun." Elle est présente dans toute relation de soin. L'AP doit maîtriser la négociation pour convaincre ou impliquer l'enfant/la famille dans les soins.</p></div>
<div class="info-card"><h4>La médiation</h4><p>Outil pour désamorcer les situations tendues. Un tiers impartial facilite la résolution. Objectifs : reconsidérer la situation, rétablir la stabilité, maintenir la relation soignant-soigné.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Communication non verbale</div>
<div class="key-point"><div class="key-point-icon">👀</div><div class="key-point-text"><strong>Regard :</strong> contact visuel prolongé = intérêt. Contact évité = gêne. Toujours maintenir le contact visuel avec le patient.</div></div>
<div class="key-point"><div class="key-point-icon">🤫</div><div class="key-point-text"><strong>Silence :</strong> peut signifier l'écoute, la réflexion, la douleur ou le mécontentement. À respecter.</div></div>
<div class="key-point"><div class="key-point-icon">📐</div><div class="key-point-text"><strong>Proxémie :</strong> 4 distances (intime, personnelle, sociale, publique). Adapter selon le contexte de soin.</div></div></div>
<div class="lesson-section"><div class="lesson-section-title">Communication verbale</div>
<div class="info-card"><h4>Techniques essentielles</h4><ul><li><strong>Reformulation :</strong> redire avec d'autres mots ce qui vient d'être dit → valide la compréhension</li><li><strong>Écoute active :</strong> silences respectés, attention aux détails, non-jugement, pas d'anticipation</li><li><strong>Empathie :</strong> écoute totale sans influence, ni identification — être avec l'autre sans se perdre</li><li><strong>Feedback :</strong> retour d'information (positif ou négatif) → clarifie la communication</li><li><strong>Congruence :</strong> aligner verbal, visuel et vocal — quand les 3 portent le même message, on est convaincant</li><li><strong>Adaptabilité :</strong> adapter sa communication à l'interlocuteur (âge, culture, émotion)</li></ul></div></div>`
      }
    ]
  },
  {
    id: 'm7', month: 'Bloc 3 — Module 7', name: 'Encadrement & formation des pairs',
    icon: '🎓', color: '#81c784', colorLight: 'rgba(129,199,132,0.12)',
    lessons: [
      {
        id: 'l7_1', title: 'Encadrement des stagiaires & portfolio', tag: 'Module 7',
        desc: 'Acteurs, étapes de l\'encadrement, évaluation, outils.',
        quizId: 'q7_1',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Les acteurs de l'encadrement</div>
<div class="table-wrap"><table>
<tr><th>Acteur</th><th>Rôle</th></tr>
<tr><td>L'apprenant</td><td>Acteur de sa propre formation. Rythme unique, autonomie à développer.</td></tr>
<tr><td>Maître de stage</td><td>Répartit les apprenants, garant de la qualité, communicant avec l'IFAP.</td></tr>
<tr><td>Tuteur / référent</td><td>Transmission quotidienne, guidance, mise à disposition de ressources, évaluation mi et fin de stage.</td></tr>
<tr><td>Professionnels de proximité</td><td>Encadrement au plus proche, organisation des apprentissages.</td></tr>
</table></div></div>
<div class="lesson-section"><div class="lesson-section-title">Les étapes de l'encadrement</div>
<div class="info-card"><h4>5 étapes</h4><ol><li><strong>Accueil :</strong> entretien d'entrée, présentation équipe/structure/livret d'accueil</li><li><strong>Définition des objectifs :</strong> personnels + institutionnels, selon compétences à valider</li><li><strong>Organisation :</strong> planification des activités de l'apprenant</li><li><strong>Encadrement quotidien :</strong> terrain, questionnement, retours réflexifs</li><li><strong>Évaluation :</strong> mi-stage (axes de progression) + fin de stage (validation des compétences)</li></ol></div></div>
<div class="lesson-section"><div class="lesson-section-title">Les outils</div>
<div class="info-card" style="border-left-color:var(--accent)"><h4>Le Portfolio</h4><p>Suivi de l'apprenant : stages, objectifs, compétences validées ou en cours. Toujours sur lui. Il sert à personnaliser l'encadrement, faire le lien théorie-pratique, fixer des objectifs adaptés.</p></div>
<div class="info-card"><h4>Les référentiels DEAP</h4><ul><li><strong>Activités :</strong> 5 domaines d'activités (DA)</li><li><strong>Formation :</strong> 5 blocs de compétences, 10 modules</li><li><strong>Compétences :</strong> 11 compétences à valider</li></ul></div></div>`
      }
    ]
  },
  // ════════════ BLOC 4 ════════════
  {
    id: 'm8', month: 'Bloc 4 — Module 8', name: 'Hygiène & prévention des infections',
    icon: '🧼', color: '#4ecdc4', colorLight: 'rgba(78,205,196,0.12)',
    lessons: [
      {
        id: 'l8_1', title: 'Précautions standard & complémentaires', tag: 'Module 8',
        desc: 'Les 7 PS, précautions Air/Gouttelettes/Contact.',
        quizId: 'q8_1',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Précautions Standard (PS)</div>
<div class="lesson-text"><p>À appliquer pour <strong>TOUT patient</strong>, quel que soit son statut infectieux. But : réduire la transmission de micro-organismes lors de contacts directs ou indirects.</p></div>
<div class="info-card"><h4>Les 7 recommandations PS</h4><ul><li><strong>1. Hygiène des mains :</strong> SHA avant/après tout soin, lavage si mains souillées. Pas de bijoux.</li><li><strong>2. Gants :</strong> non stériles (soins courants), stériles (gestes invasifs). 1 gant = 1 soin = 1 patient.</li><li><strong>3. EPI :</strong> surblouse, masque, lunettes si risque de projection (1 tablier = 1 soin)</li><li><strong>4. Matériel souillé :</strong> conteneur OPCT pour piquants/coupants. Ne jamais recapuchonner les aiguilles.</li><li><strong>5. Surfaces :</strong> nettoyage + désinfection si contamination par liquide biologique</li><li><strong>6. Transport prélèvements :</strong> emballage étanche et fermé</li><li><strong>7. Prévention AES :</strong> conduite à tenir connue, collecteur d'aiguilles au soin</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Précautions complémentaires</div>
<div class="info-card"><h4>AIR — particules &lt; 5μ restant en suspension</h4><p>Pour : tuberculose, rougeole, varicelle...</p><ul><li>Chambre individuelle</li><li>Masque FFP2 pour le soignant avant entrée</li><li>Masque chirurgical pour le patient lors des sorties</li></ul></div>
<div class="info-card"><h4>GOUTTELETTES — particules &gt; 5μ, courte distance</h4><p>Pour : grippe, coqueluche, bronchiolite VRS, méningocoque...</p><ul><li>Chambre individuelle, sorties limitées</li><li>Masque chirurgical soignant (entrée chambre) + patient (sorties)</li><li>SHA à chaque sortie de chambre</li></ul></div>
<div class="info-card"><h4>CONTACT — transmission par les mains et surfaces</h4><p>Pour : BMR, BHRe, Clostridium difficile, gale, herpès...</p><ul><li>Chambre individuelle</li><li>Surblouse + gants lors des soins directs</li><li>SHA à chaque sortie de chambre</li></ul></div></div>`
      }
    ]
  },
  // ════════════ BLOC 5 ════════════
  {
    id: 'm9', month: 'Bloc 5 — Module 9', name: 'Transmissions & dossier patient',
    icon: '📋', color: '#a5d6a7', colorLight: 'rgba(165,214,167,0.12)',
    lessons: [
      {
        id: 'l9_1', title: 'Les transmissions & le dossier patient', tag: 'Module 9',
        desc: 'Transmissions écrites (DAR, MTVED), orales, dossier médical.',
        quizId: 'q9_1',
        content: `
<div class="lesson-section"><div class="lesson-section-title">Définition & enjeux</div>
<div class="lesson-text"><p>Les transmissions = ensemble de moyens pour faire passer les informations entre membres de l'équipe soignante afin <strong>d'assurer la continuité des soins</strong>. La transmission est un <strong>document légal</strong>.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Transmissions écrites</div>
<div class="info-card"><h4>Structure DAR (Données — Actions — Résultats)</h4><ul><li><strong>D — Données :</strong> observations objectives ou subjectives du soignant</li><li><strong>A — Actions :</strong> soins réalisés en réponse au problème identifié</li><li><strong>R — Résultats :</strong> effet des actions (amélioration, stable, aggravation)</li></ul></div>
<div class="info-card"><h4>Macro-cible d'admission — MTVED</h4><ul><li><strong>M — Maladie/Mode d'entrée :</strong> urgence ou programmé, symptômes, diagnostic</li><li><strong>T — Traitement :</strong> antérieur, actuel, régime, interventions</li><li><strong>V — Vécu :</strong> ressenti du patient sur son hospitalisation</li><li><strong>E — Environnement :</strong> habitat, famille, vie sociale, soins à domicile</li><li><strong>D — Devenir :</strong> projet de sortie, placement, rééducation</li></ul></div></div>
<div class="lesson-section"><div class="lesson-section-title">Le dossier patient</div>
<div class="info-card"><h4>3 sous-dossiers</h4><ul><li><strong>Administratif :</strong> identité, couverture sociale, autorisations</li><li><strong>Médical :</strong> diagnostics, prescriptions, comptes rendus (médecins/sages-femmes)</li><li><strong>Paramédical (soins infirmiers) :</strong> observations AS/AP/IDE, diagramme de soins</li></ul></div>
<div class="info-card" style="border-left-color:var(--accent2)"><h4>Droit des patients (Loi 4 mars 2002)</h4><p>Tout patient a le droit de consulter son dossier. Le dossier est un document légal. Toute note doit être <strong>datée, signée, factuelle et sans jugement de valeur</strong>.</p></div></div>`
      }
    ]
  },
  {
    id: 'm10', month: 'Bloc 5 — Module 10', name: 'Équipe pluri-pro & qualité des soins',
    icon: '🏥', color: '#ef9a9a', colorLight: 'rgba(239,154,154,0.12)',
    lessons: [
      {
        id: 'l10_1', title: 'Équipe pluriprofessionnelle & qualité', tag: 'Module 10',
        desc: 'Rôles de chaque professionnel, RCP, gestion des risques.',
        quizId: 'q10_1',
        content: `
<div class="lesson-section"><div class="lesson-section-title">L'équipe pluriprofessionnelle</div>
<div class="lesson-text"><p>Ensemble de personnes <strong>complémentaires</strong> dont les rôles sont différents mais <strong>tous essentiels</strong> pour la meilleure prise en charge du patient.</p></div>
<div class="table-wrap"><table>
<tr><th>Professionnel</th><th>Rôle clé</th></tr>
<tr><td>Médecin pédiatre</td><td>Diagnostic, prescription, décision thérapeutique</td></tr>
<tr><td>Infirmière puéricultrice</td><td>Soins infirmiers, coordination, éducation familiale</td></tr>
<tr><td>Auxiliaire de puériculture</td><td>Soins quotidiens, éveil, surveillance, transmissions</td></tr>
<tr><td>Psychologue</td><td>Soutien psychique enfant et famille</td></tr>
<tr><td>Kinésithérapeute</td><td>Rééducation motrice, kiné respiratoire</td></tr>
<tr><td>Assistante sociale</td><td>Accompagnement social, aide aux familles, signalements</td></tr>
<tr><td>Orthophoniste</td><td>Troubles de la communication écrite et orale</td></tr>
<tr><td>Cadre de santé</td><td>Management, plannings, coordination de l'équipe</td></tr>
</table></div></div>
<div class="lesson-section"><div class="lesson-section-title">Actions de l'équipe pluripro</div>
<div class="info-card"><h4>RCP — Réunion de Concertation Pluriprofessionnelle</h4><p>Différents professionnels se réunissent pour prendre la meilleure décision pour le patient selon l'état de la science.</p></div>
<div class="info-card"><h4>ETP — Éducation Thérapeutique du Patient</h4><p>Aide le patient à acquérir les compétences pour gérer sa maladie chronique. Mise en œuvre en équipe.</p></div>
<div class="info-card"><h4>PPS — Programme Personnalisé de Santé</h4><p>Document remis au patient après la RCP, récapitulant la proposition thérapeutique.</p></div></div>
<div class="lesson-section"><div class="lesson-section-title">Rôle de l'AP dans l'équipe</div>
<div class="info-card" style="border-left-color:var(--accent)"><h4>L'AP est le professionnel le plus proche du patient au quotidien</h4><ul><li>Prévention et évaluation des risques</li><li>Activités d'information et d'éducation du patient/famille</li><li>Réalisation de soins et surveillance en collaboration avec l'IDE</li><li>Fonction d'alerte et de transmission à l'équipe</li><li>Hiérarchiquement sous la responsabilité de l'IDE et du médecin</li></ul></div></div>`
      }
    ]
  }
];

// ══════════════════════════════════════════════
//  QUIZ DATA — 10 modules × ~7 questions
// ══════════════════════════════════════════════
const QUIZZES = {
  q1_1: { title: 'Quiz — Développement psychomoteur', questions: [
    { q: 'À quel âge le bébé tient-il assis SANS appui ?', answers: ['4 mois','6 mois','9 mois','12 mois'], correct: 2, explanation: '<strong>9 mois</strong> en moyenne. À 6 mois il tient assis avec appui. La pince pouce-index apparaît aussi vers 9 mois.' },
    { q: 'Le "sourire social" (réponse volontaire à un visage) apparaît vers :', answers: ['1 mois','3 mois','6 mois','9 mois'], correct: 1, explanation: '<strong>3 mois.</strong> Avant, il peut y avoir un "sourire réflexe" mais ce n\'est pas encore un signe social intentionnel.' },
    { q: 'Selon Piaget, le stade "sensori-moteur" dure de :', answers: ['0 à 2 ans','2 à 7 ans','7 à 12 ans','0 à 6 mois'], correct: 0, explanation: '<strong>0 à 2 ans.</strong> L\'enfant explore le monde par les sens et les actions. Le stade préopératoire suit (2–7 ans).' },
    { q: 'L\'angoisse du 8e mois correspond à :', answers: ['Peur des bruits forts','Anxiété de séparation d\'avec la figure parentale','Refus de manger','Pleurs nocturnes systématiques'], correct: 1, explanation: 'L\'<strong>anxiété de séparation</strong> (angoisse du 8e mois) = l\'enfant pleure quand il est séparé de ses parents. C\'est un signe d\'attachement sain.' },
    { q: 'Les réflexes archaïques (Moro, grasping…) disparaissent vers :', answers: ['1 mois','4 mois','8 mois','12 mois'], correct: 1, explanation: '<strong>4 mois.</strong> Leur persistance au-delà serait un signe neurologique à évaluer.' },
    { q: 'La pensée "symbolique" (utiliser un objet pour représenter autre chose) apparaît dans le stade :', answers: ['Sensori-moteur','Préopératoire (2–7 ans)','Opératoire concret','Formel'], correct: 1, explanation: '<strong>Stade préopératoire (2–7 ans)</strong>. C\'est aussi la période du langage, des jeux symboliques et de la pensée intuitive.' },
    { q: 'Quel est le rôle principal de l\'AP face au développement d\'un enfant ?', answers: ['Établir un diagnostic de retard','Observer, stimuler et transmettre à l\'équipe si anomalie','Prescrire une rééducation','Informer directement les parents des pathologies'], correct: 1, explanation: 'L\'AP <strong>observe, stimule et transmet.</strong> Elle ne diagnostique pas. Si elle repère une anomalie, elle la signale à l\'infirmière puéricultrice ou au médecin.' }
  ]},
  q1_2: { title: 'Quiz — Erikson & stades psychosociaux', questions: [
    { q: 'Le stade "Confiance vs Méfiance" d\'Erikson concerne :', answers: ['0 à 18 mois','18 mois à 3 ans','3 à 5 ans','5 à 12 ans'], correct: 0, explanation: '<strong>0 à 18 mois.</strong> Si les parents apportent chaleur et sécurité → confiance de base. Sinon → méfiance chronique.' },
    { q: 'La "période du NON" correspond au stade :', answers: ['Confiance vs Méfiance','Autonomie vs Doute (18 mois–3 ans)','Initiative vs Culpabilité','Créativité vs Infériorité'], correct: 1, explanation: '<strong>Autonomie vs Doute (18 mois–3 ans).</strong> L\'enfant explore et s\'affirme. Les encouragements renforcent l\'autonomie.' },
    { q: 'Entre 5 et 12 ans, l\'enfant est dans le stade :', answers: ['Initiative vs Culpabilité','Intimité vs Isolement','Créativité vs Infériorité','Identité vs Confusion'], correct: 2, explanation: '<strong>Créativité vs Infériorité.</strong> Si encouragé → persévérance et industrie. Si moqué → sentiment d\'infériorité et isolement.' },
    { q: 'La "crise d\'identité" adolescente correspond au stade :', answers: ['Intimité vs Isolement','Générativité vs Stagnation','Identité vs Confusion (12–18 ans)','Intégrité vs Désespoir'], correct: 2, explanation: '<strong>Identité vs Confusion (12–18 ans).</strong> L\'adolescent cherche qui il est, comment les autres le perçoivent, construit son image de soi.' },
    { q: 'Combien de stades Erikson a-t-il identifié ?', answers: ['4','6','8','10'], correct: 2, explanation: '<strong>8 stades</strong>, de la naissance à la vieillesse. Chacun présente un conflit à résoudre pour renforcer la personnalité.' }
  ]},
  q1_3: { title: 'Quiz — Droits de l\'enfant', questions: [
    { q: 'En quelle année la Convention Internationale des Droits de l\'Enfant a-t-elle été adoptée ?', answers: ['1979','1989','1999','2002'], correct: 1, explanation: '<strong>1989.</strong> La CIDE (ONU) est le texte de référence international pour les droits de l\'enfant jusqu\'à la majorité.' },
    { q: 'En France, l\'obligation scolaire commence à :', answers: ['3 ans','5 ans','6 ans','7 ans'], correct: 0, explanation: '<strong>3 ans</strong> depuis 2019 (loi pour une école de la confiance). Auparavant, elle commençait à 6 ans.' },
    { q: 'Le test de Guthrie permet de dépister :', answers: ['Les troubles auditifs','La phénylcétonurie, hypothyroïdie, mucoviscidose, drépanocytose','Les malformations cardiaques','La cataracte congénitale'], correct: 1, explanation: '<strong>Phénylcétonurie, hypothyroïdie, hyperplasie surrénales, drépanocytose, mucoviscidose.</strong> Réalisé par prise de sang au talon dans les premiers jours de vie.' },
    { q: 'Un enfant a le droit d\'exprimer son opinion. Selon la CIDE, cette opinion doit être :', answers: ['Toujours suivie','Ignorée avant 12 ans','Prise en compte selon son âge et sa maturité','Communiquée uniquement aux parents'], correct: 2, explanation: 'La CIDE précise que les opinions des enfants doivent être <strong>prises en compte en fonction de leur âge et maturité</strong> — pas automatiquement suivies, mais écoutées.' },
    { q: 'L\'AP respecte les choix culturels des familles :', answers: ['Toujours et sans limite','Dans la limite de la sécurité et du bien-être de l\'enfant','Seulement si validés par un médecin','Jamais, le protocole prime toujours'], correct: 1, explanation: 'L\'AP respecte les choix culturels <strong>dans la limite de la sécurité de l\'enfant.</strong> La culture est respectée — jamais au détriment du bien-être ou de la sécurité.' }
  ]},
  q1b_1: { title: 'Quiz — Le jeu', questions: [
    { q: 'Le jeu symbolique (faire semblant) apparaît principalement vers :', answers: ['6 mois','12 mois','18 mois–2 ans','5 ans'], correct: 2, explanation: '<strong>18 mois–2 ans.</strong> C\'est un excellent indicateur du développement cognitif et social (jouer à la dînette, être docteur...).' },
    { q: 'Les jeux de coopération développent principalement :', answers: ['La motricité fine','La communication, le partage et le respect des règles','Le langage verbal','La créativité individuelle'], correct: 1, explanation: '<strong>Communication, partage, empathie, règles.</strong> Les jeux coopératifs sont essentiels pour les compétences sociales.' },
    { q: 'Quelle est la posture idéale de l\'AP face au jeu de l\'enfant ?', answers: ['Diriger le jeu pour l\'optimiser','Stimuler sans imposer, observer et sécuriser','Laisser faire sans intervenir','Choisir les jouets à la place de l\'enfant'], correct: 1, explanation: '<strong>Stimuler sans imposer.</strong> L\'AP propose, observe, adapte et sécurise — sans imposer ni diriger. Elle respecte les initiatives de l\'enfant.' },
    { q: 'Les jeux "éducatifs et cognitifs" (mémory, puzzles) développent surtout :', answers: ['La motricité globale','La concentration, la mémoire et la logique','La créativité libre','Le langage oral'], correct: 1, explanation: '<strong>Concentration, mémoire, logique, résolution de problèmes.</strong> Essentiels pour les apprentissages scolaires futurs.' },
    { q: 'Le "jeu dirigé" se distingue du "jeu libre" car :', answers: ['Il est interdit avant 3 ans','Il est organisé et encadré par un adulte','Il n\'a pas d\'objectif précis','Il est exclusivement moteur'], correct: 1, explanation: '<strong>Jeu dirigé = organisé par un adulte</strong>, avec un objectif pédagogique. Le jeu libre = l\'enfant choisit seul les règles → créativité et autonomie.' }
  ]},
  q1b_2: { title: 'Quiz — Créativité & stimulation sensorielle', questions: [
    { q: 'La stimulation sensorielle favorise en premier lieu :', answers: ['La discipline','La découverte et l\'apprentissage par les sens','La compétition entre enfants','La mémorisation des consignes'], correct: 1, explanation: 'La stimulation sensorielle est à la <strong>base de la compréhension du monde.</strong> Elle stimule le développement cognitif, émotionnel et social.' },
    { q: 'Pour un nourrisson de 0–6 mois, quelle stimulation est prioritaire ?', answers: ['Pâte à modeler','Mobiles colorés et comptines douces','Jeux de rôles','Instruments de musique complexes'], correct: 1, explanation: '<strong>Mobiles colorés et comptines douces.</strong> À cet âge : stimuli visuels forts (contrastes), voix douce, caresses, massage bébé.' },
    { q: 'L\'AP valorise les créations de l\'enfant :', answers: ['Seulement quand le résultat est beau','Sans jugement, en mettant l\'accent sur le processus','En les comparant avec celles des autres enfants','En les corrigeant pour qu\'elles s\'améliorent'], correct: 1, explanation: 'L\'AP valorise <strong>le processus, pas le résultat.</strong> L\'important est l\'expression, l\'exploration et la confiance en soi.' },
    { q: 'La sur-stimulation chez l\'enfant peut provoquer :', answers: ['Un meilleur développement','De l\'inconfort et des pleurs','Une plus grande autonomie','Un endormissement rapide'], correct: 1, explanation: '<strong>Inconfort, pleurs, stress.</strong> L\'AP doit varier les stimuli ET alterner avec des moments de calme pour ne pas déborder les capacités d\'intégration du nourrisson.' }
  ]},
  q2_1: { title: 'Quiz — Syndrome du bébé secoué', questions: [
    { q: 'Le syndrome du bébé secoué touche principalement :', answers: ['Les enfants de 2 à 4 ans','Les nourrissons de moins de 6 mois','Les adolescents','Les enfants de 1 à 3 ans'], correct: 1, explanation: '<strong>Moins de 6 mois,</strong> car la tête est lourde (1/4 de la taille totale) et le cou est hypotonique. Le cerveau heurte les parois du crâne lors des secousses.' },
    { q: 'Quel signe DOIT alerter l\'AP chez un nourrisson non déambulant ?', answers: ['Selles vertes','Hématomes ou ecchymoses','Refus du biberon un soir','Régurgitations fréquentes'], correct: 1, explanation: '<strong>Hématomes ou ecchymoses chez un bébé qui ne se déplace pas seul</strong> = signal d\'alarme fort pour suspicion de maltraitance. À signaler immédiatement.' },
    { q: 'En France, le taux de décès chez les bébés victimes de secouements est d\'environ :', answers: ['1 sur 100','1 sur 10','1 sur 3','1 sur 2'], correct: 1, explanation: '<strong>1 bébé sur 10 décède.</strong> 75% des survivants gardent des séquelles lourdes à vie (handicap moteur, épilepsie, troubles cognitifs, cécité).' },
    { q: 'Face à une suspicion de SBS, l\'AP doit :', answers: ['Attendre d\'être sûre avant de signaler','Confronter directement les parents','Informer IMMÉDIATEMENT l\'équipe médicale et ne pas gérer seule','Contacter elle-même le procureur'], correct: 2, explanation: '<strong>Informer IMMÉDIATEMENT l\'équipe médicale.</strong> L\'AP ne gère jamais seule. C\'est l\'équipe médicale (médecin, cadre) qui décide du signalement judiciaire.' },
    { q: 'Le rôle PRÉVENTIF de l\'AP face au SBS consiste à :', answers: ['Surveiller uniquement les bébés à risque','Sensibiliser les parents aux dangers + techniques de gestion du stress','Interdire aux parents de prendre le bébé','Proposer toujours un sédatif'], correct: 1, explanation: '<strong>Sensibiliser les parents</strong> aux dangers du secouement ET aux techniques pour gérer le stress et la frustration face aux pleurs.' }
  ]},
  q2_2: { title: 'Quiz — Maltraitance infantile', questions: [
    { q: 'Selon l\'OMS, combien de types de violences envers l\'enfant existent-ils ?', answers: ['2','3','4','6'], correct: 2, explanation: '<strong>4 types :</strong> violence physique, violence psychologique, négligence, violence sexuelle.' },
    { q: 'Le syndrome de Münchausen par procuration se caractérise par :', answers: ['Des secousses répétées','Une maladie inventée ou fabriquée par les parents','Des violences physiques visibles','Une négligence alimentaire'], correct: 1, explanation: '<strong>Maladie inventée ou simulée par les parents</strong> → hospitalisations inutiles, interventions médicales non nécessaires. Forme insidieuse de maltraitance.' },
    { q: 'Face à une suspicion de maltraitance, ne pas agir est :', answers: ['Acceptable si incertaine','Interdit par la loi (non-assistance à personne en danger)','Recommandé pour protéger la relation avec la famille','Laissé à l\'appréciation de l\'AP'], correct: 1, explanation: '<strong>Interdit par la loi.</strong> La non-assistance à personne en danger est un délit. L\'AP doit toujours signaler à sa hiérarchie, même en cas de doute.' },
    { q: 'La violence psychologique peut conduire l\'enfant à :', answers: ['De meilleures performances scolaires','La dépression, l\'agressivité ou une tentative de suicide','Une indifférence totale','Un développement accéléré'], correct: 1, explanation: '<strong>Dépression, agressivité, tentative de suicide.</strong> La violence psychologique entrave le développement intellectuel, affectif et social de façon durable.' },
    { q: 'L\'AP signale une suspicion de maltraitance à :', answers: ['Directement au procureur','Sa hiérarchie immédiate (infirmière, cadre de santé)','Les parents de l\'enfant','Un autre parent d\'élève'], correct: 1, explanation: '<strong>À sa hiérarchie immédiate.</strong> La chaîne est : AP → infirmière/cadre → direction → procureur si nécessaire. L\'AP ne gère jamais seule.' }
  ]},
  q2_3: { title: 'Quiz — Pleurs & Hypothermie', questions: [
    { q: 'Un bébé en bonne santé peut pleurer environ :', answers: ['15 minutes par jour','30 minutes maximum','2 à 3 heures par jour','Seulement si en douleur'], correct: 2, explanation: '<strong>2 à 3 heures par jour</strong> est normal pour un nourrisson en bonne santé. Les pleurs sont le principal outil de communication du bébé.' },
    { q: 'Les pleurs du nourrisson sont :', answers: ['Un caprice à ignorer','Un moyen de communication et d\'expression d\'un besoin','Une habitude à corriger rapidement','Sans signification avant 3 mois'], correct: 1, explanation: '<strong>Moyen de communication.</strong> Ils ne sont pas un caprice. Répondre aux pleurs du bébé ne le rend pas "capricieux" — cela renforce la sécurité affective.' },
    { q: 'L\'hypothermie est définie par une température buccale inférieure à :', answers: ['36°C','35°C','37°C','34°C'], correct: 1, explanation: '<strong>35°C</strong> (température buccale). Le corps perd de la chaleur plus vite qu\'il n\'en produit. Les nouveau-nés sont très vulnérables (thermorégulation immature).' },
    { q: 'Chez un nourrisson, lèvres bleues + peau grise + somnolence excessive évoquent :', answers: ['Une bronchiolite débutante','Des signes d\'hypothermie','Une crise de douleur','Une hypoglycémie'], correct: 1, explanation: '<strong>Signes d\'hypothermie</strong> : lèvres bleues, peau froide/grise/marbrée, somnolence anormale. À signaler immédiatement et à couvrir.' },
    { q: 'Face à un enfant présentant des signes d\'hypothermie, l\'AP :', answers: ['Attend que le médecin constate lui-même','Mesure la température, couvre l\'enfant, augmente la chaleur de la pièce, signale à l\'équipe','Donne des médicaments de sa propre initiative','Place l\'enfant au bain froid'], correct: 1, explanation: '<strong>Mesure, couvre, réchauffe l\'environnement et signale.</strong> L\'AP ne prescrit pas — elle agit sur les mesures non médicamenteuses et transmet à l\'équipe.' }
  ]},
  q3_1: { title: 'Quiz — La douleur chez l\'enfant', questions: [
    { q: 'L\'article L.1110-5 du Code de Santé Publique stipule que la douleur doit être :', answers: ['Tolérée si liée à un soin','En toute circonstance prévenue, évaluée, prise en compte et traitée','Signalée seulement si le patient le demande','Traitée uniquement sur prescription'], correct: 1, explanation: '<strong>En toute circonstance prévenue, évaluée, prise en compte et traitée</strong> — c\'est un droit fondamental du patient, quel que soit son âge.' },
    { q: 'L\'EVA (Échelle Visuelle Analogique) est :', answers: ['Réservée aux adultes','La méthode de référence pour évaluer l\'intensité de la douleur chez l\'enfant','Uniquement pour la douleur chronique','Une échelle basée sur les larmes'], correct: 1, explanation: 'L\'<strong>EVA est la méthode de référence</strong> pour évaluer l\'intensité de la douleur. D\'autres outils (planche de visages, dessin) la complètent selon l\'âge.' },
    { q: 'L\'Ibuprofène est contre-indiqué chez l\'enfant en cas de :', answers: ['Fièvre isolée','Varicelle (risque de surinfection grave)','Otite','Angine'], correct: 1, explanation: 'L\'<strong>ibuprofène est contre-indiqué lors de la varicelle</strong> car il augmente le risque de surinfection bactérienne grave (fasciite nécrosante).' },
    { q: 'Pourquoi l\'aspirine est-elle formellement contre-indiquée chez l\'enfant ?', answers: ['Mauvais goût','Risque de syndrome de Reye (encéphalopathie + insuffisance hépatique)','Trop fort dosage','Interaction avec les vaccins'], correct: 1, explanation: '<strong>Syndrome de Reye :</strong> association aspirine + infection virale → atteinte cérébrale et hépatique potentiellement mortelle. Contre-indiquée strictement avant 15 ans en cas de fièvre.' },
    { q: 'Chez un nourrisson, un soin non médicamenteux efficace contre la douleur légère est :', answers: ['Un bain chaud à 42°C','La succion (tétine, sein) + solution sucrée à 30%','La restriction d\'alimentation 2h avant','L\'immobilisation forcée'], correct: 1, explanation: '<strong>Succion et solution sucrée</strong> (saccharose 30%) ont un effet antalgique prouvé chez le nourrisson. C\'est un soin validé scientifiquement.' },
    { q: 'Les antalgiques de niveau 3 sont :', answers: ['Le paracétamol','L\'ibuprofène','Les morphines (orale ou injectable)','Le tramadol'], correct: 2, explanation: '<strong>Niveau 3 = morphines.</strong> Pour les douleurs intenses. Sur prescription stricte. L\'AP peut les administrer par délégation, après formation.' }
  ]},
  q3_2: { title: 'Quiz — Maladies infectieuses', questions: [
    { q: 'La bronchiolite est causée à 80% par :', answers: ['La bactérie pneumocoque','Le VRS (Virus Respiratoire Syncytial)','Un allergène','L\'adénovirus'], correct: 1, explanation: '<strong>VRS à 80%.</strong> Très contagieux, il circule en automne-hiver et touche 1 nourrisson sur 3 de moins de 2 ans chaque année.' },
    { q: 'Le BEYFORTUS (nirsévimab) contre la bronchiolite s\'administre :', answers: ['Tous les mois pendant l\'épidémie, aux nourrissons à risque uniquement','En une seule injection avant l\'épidémie, à TOUS les nourrissons','Par voie orale deux fois par jour','Dès les premiers signes de bronchiolite'], correct: 1, explanation: '<strong>1 injection unique avant l\'épidémie pour TOUS les nourrissons.</strong> Le SYNAGIS (palivizumab) est mensuel et réservé aux nourrissons les plus vulnérables.' },
    { q: 'La roséole (6e maladie) : quand apparaît l\'éruption cutanée ?', answers: ['Au début de la fièvre','Pendant la fièvre élevée','Quand la fièvre tombe (J4-J5)','Après traitement antibiotique'], correct: 2, explanation: '<strong>Quand la fièvre tombe.</strong> Paradoxalement, l\'apparition de l\'éruption rosée marque la guérison, pas une aggravation.' },
    { q: 'Le syndrome Pieds-Mains-Bouche nécessite :', answers: ['Des antibiotiques en urgence','Un traitement symptomatique uniquement (pas de traitement spécifique)','Une hospitalisation systématique','Un isolement strict de 4 semaines'], correct: 1, explanation: '<strong>Traitement symptomatique uniquement.</strong> Paracétamol pour la douleur et la fièvre, pas d\'antibiotiques (viral). Guérison spontanée en 7–10 jours.' },
    { q: 'Une complication rare mais grave du syndrome Pieds-Mains-Bouche est :', answers: ['L\'appendicite','La méningite virale','La leucémie','L\'asthme'], correct: 1, explanation: '<strong>Méningite virale</strong> (et encéphalite) sont des complications rares mais graves à connaître. Aussi : onychomadèse (chute des ongles) et déshydratation.' }
  ]},
  q4_1: { title: 'Quiz — Nouveau-né & soins en maternité', questions: [
    { q: 'Un score d\'Apgar entre 7 et 10 signifie :', answers: ['Réanimation immédiate nécessaire','Surveillance rapprochée','Bon état général','Score impossible'], correct: 2, explanation: '<strong>7–10 = bon état général.</strong> 4–6 = surveillance accrue possible. 0–3 = réanimation immédiate.' },
    { q: 'La Vitamine K est administrée au nouveau-né pour prévenir :', answers: ['Le rachitisme','Le risque hémorragique','L\'hypoglycémie','L\'hypothermie'], correct: 1, explanation: '<strong>Risque hémorragique.</strong> La Vitamine K est essentielle à la coagulation. Elle est donnée à la naissance, puis J3 et J30 si allaitement maternel.' },
    { q: 'La Vitamine D est administrée jusqu\'à quel âge en prévention du rachitisme ?', answers: ['3 mois','12 mois','18 à 24 mois','5 ans'], correct: 2, explanation: '<strong>18 à 24 mois.</strong> La vitamine D prévient le rachitisme. Elle est donnée une fois par jour, en gouttes.' },
    { q: 'Le premier bain du nouveau-né est de préférence réalisé :', answers: ['Immédiatement après la naissance','Après 24 heures de vie','À J3','Avant la sortie de maternité seulement'], correct: 1, explanation: '<strong>Après 24 heures de vie.</strong> Le bébé est emmailloté dans un lange et savonné dans l\'eau. L\'objectif est aussi de montrer les bons gestes aux deux parents.' },
    { q: 'La désobstruction rhino-pharyngée (DRP) chez le nouveau-né doit être réalisée :', answers: ['Après les repas','Avant les repas (pour éviter les régurgitations)','Uniquement si fièvre','Jamais sans prescription'], correct: 1, explanation: '<strong>Avant les repas</strong> pour éviter les régurgitations. Elle sert à fluidifier et évacuer les sécrétions nasales et faciliter la respiration et la tétée.' }
  ]},
  q4_2: { title: 'Quiz — Enfant perfusé', questions: [
    { q: 'La voie intra-osseuse est utilisée principalement :', answers: ['Pour les nourrissons de routine','En urgence vitale quand la VVP est impossible','Pour l\'alimentation parentérale','Pour les traitements au long cours'], correct: 1, explanation: '<strong>Urgence vitale</strong> (arrêt cardio-respiratoire, état de choc) quand aucune voie veineuse n\'est possible. Le réseau intra-médullaire ne se collabe pas lors du choc.' },
    { q: 'L\'extravasation lors d\'une perfusion correspond à :', answers: ['Une infection au site d\'insertion','Le passage de produit intraveineux dans les tissus environnants','Une occlusion du cathéter','Une allergie médicamenteuse'], correct: 1, explanation: '<strong>Passage du produit dans les tissus</strong> autour de la veine. Peut causer des lésions graves si le produit est irritant. Signe : gonflement, douleur, rougeur au point de ponction.' },
    { q: 'Si l\'AP observe une alarme sur la pompe à perfusion, elle doit :', answers: ['L\'éteindre et continuer','Prévenir l\'IDE immédiatement','Attendre que la prochaine infirmière arrive','Augmenter le débit pour compenser'], correct: 1, explanation: '<strong>Prévenir l\'IDE immédiatement.</strong> L\'AP surveille par délégation — elle ne régule pas elle-même la pompe. Toute alarme = transmission urgente à l\'IDE.' },
    { q: 'Pour ne jamais recapuchonner une aiguille après usage, on utilise :', answers: ['Ses deux mains avec précaution','Un conteneur OPCT (objets piquants/coupants/tranchants)','Une pince spéciale réservée aux médecins','On la pose sur un plateau jusqu\'à la fin du soin'], correct: 1, explanation: '<strong>Conteneur OPCT.</strong> Ne jamais recapuchonner = règle absolue de prévention des AES (accidents d\'exposition au sang). Déposer immédiatement dans le conteneur.' }
  ]},
  q5_1: { title: 'Quiz — Prévention des chutes & contention', questions: [
    { q: 'La première cause d\'hospitalisation traumatologique chez l\'enfant de 0–14 ans est :', answers: ['Les accidents de voiture','Les chutes','Les intoxications','Les brûlures'], correct: 1, explanation: '<strong>Les chutes.</strong> 4 500 hospitalisations pédiatriques pour chute en 2018. Principale cause de traumatisme cérébral chez le jeune enfant.' },
    { q: 'Après une première chute, le risque de rechute dans l\'année est multiplié par :', answers: ['2','5','20','100'], correct: 2, explanation: 'Par <strong>20.</strong> Ce chiffre souligne l\'importance de la prévention APRÈS la première chute, notamment chez la personne âgée.' },
    { q: 'La fracture du col du fémur est la principale complication de la chute chez la personne âgée. Elle nécessite souvent une chirurgie avec une mortalité de :', answers: ['5% dans l\'année','12% dans l\'année','23% dans l\'année','50% dans l\'année'], correct: 2, explanation: '<strong>23% de mortalité dans l\'année suivant l\'opération.</strong> 76 000 fractures du col du fémur par an en France.' },
    { q: 'La contention mécanique est contre-indiquée dans tous les cas suivants SAUF :', answers: ['Pour punir','Pour pallier le manque de personnel','Comme dernier recours sur prescription, durée limitée, pour éviter un danger grave','Pour faciliter les soins de routine'], correct: 2, explanation: 'La contention mécanique n\'est légale que comme <strong>dernier recours, sur prescription, pour une durée limitée</strong>, quand la sécurité l\'exige absolument. Jamais punitive.' },
    { q: 'Le "syndrome post-chute" se caractérise par :', answers: ['Une fracture osseuse','Une perte de confiance, retrait social et inhibition psychomotrice','Un gain d\'autonomie compensatoire','Une augmentation de l\'activité physique'], correct: 1, explanation: '<strong>Syndrome post-chute :</strong> peur de retomber → retrait social, anxiété au passage debout, hypertonie, inhibition psychomotrice. Cercle vicieux à prévenir.' }
  ]},
  q6_1: { title: 'Quiz — Communication', questions: [
    { q: 'L\'écoute active selon Rogers implique :', answers: ['Parler beaucoup pour montrer son intérêt','Répondre rapidement pour rassurer','Présence totale, reformulation, non-jugement, respect des silences','Prendre des notes en permanence'], correct: 2, explanation: '<strong>Présence, reformulation, non-jugement, respect des silences.</strong> L\'écoute active ne consiste pas à parler mais à recevoir pleinement ce que dit l\'autre.' },
    { q: 'La "congruence" en communication désigne :', answers: ['Être d\'accord avec le patient','L\'alignement entre le verbal, le visuel et le vocal','La capacité à reformuler','L\'empathie profonde'], correct: 1, explanation: '<strong>Alignement verbal-visuel-vocal.</strong> Quand les mots, le corps et la voix portent le même message, on est convaincant. La non-congruence génère de la méfiance.' },
    { q: 'La reformulation en communication sert à :', answers: ['Corriger les erreurs du patient','Vérifier et valider la compréhension mutuelle du message','Gagner du temps','Éviter les silences inconfortables'], correct: 1, explanation: '<strong>Vérifier la compréhension mutuelle.</strong> Redire avec d\'autres termes ce qui vient d\'être dit confirme qu\'on a bien compris — et montre l\'intérêt porté.' },
    { q: 'La proxémie étudie :', answers: ['Les expressions faciales','Les distances sociales entre individus dans la communication','La gestuelle des mains','Le débit de parole'], correct: 1, explanation: '<strong>Les distances sociales.</strong> 4 zones : intime, personnelle, sociale, publique. Dans les soins, l\'AP entre régulièrement dans la zone intime → toujours négocier avant.' },
    { q: 'La médiation dans les soins implique obligatoirement :', answers: ['Un accord entre les deux parties','L\'intervention d\'un tiers impartial et indépendant','La présence d\'un médecin','Une décision judiciaire'], correct: 1, explanation: '<strong>Tiers impartial.</strong> La médiation ne peut fonctionner que si le médiateur est neutre, indépendant des parties et inscrit dans la confidentialité.' }
  ]},
  q7_1: { title: 'Quiz — Encadrement des stagiaires', questions: [
    { q: 'Le "portfolio" de l\'étudiant AP est :', answers: ['Un classeur de fiches de cours','L\'outil de suivi de l\'apprenant (stages, objectifs, compétences validées)','Un document rempli uniquement par le tuteur','Un examen blanc'], correct: 1, explanation: '<strong>Outil de suivi.</strong> L\'apprenant le complète lui-même, il doit toujours l\'avoir avec lui. Il personnalise l\'encadrement et fait le lien théorie-pratique.' },
    { q: 'L\'évaluation "à mi-stage" vise à :', answers: ['Sanctionner les mauvaises pratiques','Déterminer les axes de progression pour la 2e partie du stage','Valider définitivement les compétences','Réorienter l\'étudiant vers un autre service'], correct: 1, explanation: '<strong>Axes de progression.</strong> L\'évaluation mi-stage est formative : elle identifie les forces et les points à développer pour la suite du stage.' },
    { q: 'Le référentiel DEAP comprend combien de blocs de compétences ?', answers: ['3','5','7','10'], correct: 1, explanation: '<strong>5 blocs de compétences</strong> avec 10 modules et 11 compétences à valider.' },
    { q: 'L\'apprenant est considéré comme :', answers: ['Passif — il reçoit les savoirs','Acteur de sa propre formation','Responsable uniquement en fin de cursus','Exclusivement évalué par l\'IFAP'], correct: 1, explanation: '<strong>Acteur de sa formation.</strong> Il a son propre rythme, ses valeurs, doit développer son autonomie et s\'impliquer dans les soins et les évaluations.' }
  ]},
  q8_1: { title: 'Quiz — Hygiène & précautions', questions: [
    { q: 'Les précautions standard s\'appliquent :', answers: ['Uniquement aux patients infectés','Aux patients immunodéprimés uniquement','À TOUT patient, quel que soit son statut infectieux','Seulement en service de réanimation'], correct: 2, explanation: '<strong>TOUT patient, TOUT le temps.</strong> Le statut infectieux d\'un patient n\'est pas toujours connu. Les PS protègent les soignants ET les patients.' },
    { q: 'La règle "1 gant = 1 soin = 1 patient" signifie :', answers: ['On garde les mêmes gants toute la journée','On change les gants entre deux patients ou deux activités différentes','On utilise des gants uniquement pour les soins invasifs','On peut réutiliser les gants après désinfection'], correct: 1, explanation: '<strong>Changer entre deux patients ou activités.</strong> Un gant utilisé pour un soin ne doit jamais être réutilisé — risque majeur de transmission croisée.' },
    { q: 'Les précautions "GOUTTELETTES" sont indiquées pour :', answers: ['Tuberculose et varicelle','Grippe, coqueluche, méningocoque, bronchiolite VRS','Clostridium difficile et BMR','Hépatite B et C'], correct: 1, explanation: '<strong>Grippe, coqueluche, méningocoque, VRS.</strong> Transmission par gouttelettes (à courte distance). Masque chirurgical soignant à l\'entrée de la chambre.' },
    { q: 'En précautions "AIR", le soignant doit porter :', answers: ['Un masque chirurgical standard','Un masque FFP2 (avant l\'entrée dans la chambre)','Un casque intégral','Des lunettes de protection seules'], correct: 1, explanation: '<strong>Masque FFP2</strong> (et non chirurgical) — les particules &lt; 5 microns restent en suspension dans l\'air et peuvent traverser un masque chirurgical.' },
    { q: 'La SHA (Solution Hydro-Alcoolique) doit être utilisée :', answers: ['Une fois par heure','Avant et après CHAQUE contact de soin','Seulement si les mains sont visiblement souillées','Uniquement en cas d\'isolement septique'], correct: 1, explanation: '<strong>Avant et après chaque contact de soin.</strong> C\'est la mesure n°1 contre les infections nosocomiales. Plus efficace que le savon sur mains non visiblement souillées.' }
  ]},
  q9_1: { title: 'Quiz — Transmissions & dossier patient', questions: [
    { q: 'La structure "DAR" signifie :', answers: ['Diagnostic, Action, Résultat','Données, Actions, Résultats','Dossier, Actes, Réponse','Danger, Alerte, Rapport'], correct: 1, explanation: '<strong>Données, Actions, Résultats.</strong> Structure des transmissions ciblées écrites. D = ce qu\'on observe, A = ce qu\'on fait, R = l\'effet sur le patient.' },
    { q: 'La macro-cible d\'admission MTVED — la lettre "V" correspond à :', answers: ['Vaccinations','Vécu du patient (ressenti sur son hospitalisation)','Voie d\'abord','Vigilance'], correct: 1, explanation: '<strong>Vécu :</strong> ressenti verbal du patient sur son entrée en institution. La dimension psychologique est intégrée dès l\'admission.' },
    { q: 'Le dossier patient est :', answers: ['Uniquement consulté par les médecins','Un document légal que tout patient peut consulter (loi du 4 mars 2002)','Confidentiel même pour le patient','Détruit après la sortie'], correct: 1, explanation: '<strong>Document légal accessible au patient</strong> (loi du 4 mars 2002). Il assure la continuité des soins, la traçabilité et la coordination entre professionnels.' },
    { q: 'Une note dans le dossier patient doit être :', answers: ['Anonymous pour protéger le soignant','Datée, signée, factuelle et sans jugement de valeur','Rédigée uniquement par les infirmières','Supprimée si le patient le demande'], correct: 1, explanation: '<strong>Datée, signée, factuelle, sans jugement.</strong> On écrit ce qu\'on OBSERVE, pas ce qu\'on interprète. C\'est un document légal pouvant être utilisé en justice.' },
    { q: 'La transmission orale doit obligatoirement se faire :', answers: ['En présence du patient','Dans un lieu fermé, avec vocabulaire professionnel et sans jugement de valeur','Devant les familles pour la transparence','Via téléphone portable personnel'], correct: 1, explanation: '<strong>Lieu fermé, vocabulaire pro, sans jugement.</strong> Confidentialité et respect du secret professionnel s\'appliquent aussi aux transmissions orales.' }
  ]},
  q10_1: { title: 'Quiz — Équipe pluripro & qualité', questions: [
    { q: 'L\'AP est positionnée hiérarchiquement sous la responsabilité de :', answers: ['L\'assistante sociale','L\'infirmière et le médecin','Le cadre de santé uniquement','Elle est totalement autonome'], correct: 1, explanation: '<strong>L\'infirmière et le médecin.</strong> L\'AP réalise certains soins en délégation, toujours sous la responsabilité et le contrôle de l\'IDE.' },
    { q: 'La RCP (Réunion de Concertation Pluriprofessionnelle) vise à :', answers: ['Répartir les tâches ménagères de l\'unité','Prendre la meilleure décision pour le patient selon l\'état de la science','Former les nouveaux stagiaires','Gérer les conflits entre soignants'], correct: 1, explanation: '<strong>Meilleure décision pour le patient.</strong> Différents professionnels se concertent pour proposer la prise en charge la plus adaptée.' },
    { q: 'L\'ETP (Éducation Thérapeutique du Patient) aide le patient à :', answers: ['Accepter sa maladie sans agir','Acquérir les compétences pour gérer sa maladie chronique','Réduire ses consultations médicales','Choisir son traitement seul'], correct: 1, explanation: '<strong>Acquérir les compétences de gestion de sa maladie chronique.</strong> L\'ETP est une démarche pluriprofessionnelle, centrée sur l\'autonomie du patient.' },
    { q: 'Le rôle CENTRAL de l\'AP dans l\'équipe pluripro est :', answers: ['Prescrire les examens complémentaires','Être le professionnel le plus proche du patient au quotidien et assurer la surveillance et les transmissions','Décider du projet de soin','Gérer le dossier médical'], correct: 1, explanation: 'L\'AP est <strong>au plus proche du patient au quotidien.</strong> Elle observe, surveille, transmet et alerte — c\'est sa position privilégiée qui la rend indispensable à l\'équipe.' },
    { q: 'Le PPS (Programme Personnalisé de Santé) est remis au patient :', answers: ['À l\'admission','Après la RCP, comme synthèse de la proposition thérapeutique','À la sortie uniquement','Par l\'assistante sociale'], correct: 1, explanation: '<strong>Après la RCP.</strong> Le PPS récapitule la proposition thérapeutique issue de la concertation pluriprofessionnelle et doit être remis au patient.' }
  ]}
};

// ══════════════════════════════════════════════
//  STATE
// ══════════════════════════════════════════════
function loadState() { try { return JSON.parse(localStorage.getItem('ap_state_v2') || '{}'); } catch { return {}; } }
function saveState(s) { localStorage.setItem('ap_state_v2', JSON.stringify(s)); }

let STATE = loadState();
if (!STATE.completedLessons) STATE.completedLessons = [];
if (!STATE.quizScores) STATE.quizScores = {};
if (!STATE.sessions) STATE.sessions = 0;
if (!STATE.streak) STATE.streak = 0;
if (!STATE.lastDate) STATE.lastDate = null;

const today = new Date().toDateString();
if (STATE.lastDate !== today) {
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  STATE.streak = STATE.lastDate === yesterday ? STATE.streak + 1 : (STATE.lastDate ? 1 : 0);
  STATE.sessions++;
  STATE.lastDate = today;
  saveState(STATE);
}

// ══════════════════════════════════════════════
//  NAVIGATION
// ══════════════════════════════════════════════
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}
function setNav(activeId) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (activeId) document.getElementById(activeId)?.classList.add('active');
}

// ══════════════════════════════════════════════
//  HOME
// ══════════════════════════════════════════════
function renderHome() {
  const totalLessons = CURRICULUM.reduce((a, m) => a + m.lessons.length, 0);
  const done = STATE.completedLessons.length;
  const pct = Math.round((done / totalLessons) * 100);

  document.getElementById('global-pct').textContent = pct + '%';
  const offset = 314 - (pct / 100) * 314;
  document.getElementById('main-ring').style.strokeDashoffset = offset;
  document.getElementById('stat-sessions').textContent = STATE.sessions;
  document.getElementById('stat-quizzes').textContent = Object.keys(STATE.quizScores).length;
  document.getElementById('stat-streak').textContent = STATE.streak + '🔥';

  const list = document.getElementById('modules-list');
  list.innerHTML = '';
  CURRICULUM.forEach(mod => {
    const total = mod.lessons.length;
    const completed = mod.lessons.filter(l => STATE.completedLessons.includes(l.id)).length;
    const modPct = Math.round((completed / total) * 100);
    const card = document.createElement('div');
    card.className = 'module-card';
    card.style.setProperty('--module-color', mod.color);
    card.style.setProperty('--module-color-light', mod.colorLight);
    card.innerHTML = `
      <div class="module-header">
        <div class="module-icon">${mod.icon}</div>
        <div class="module-info">
          <div class="module-month">${mod.month}</div>
          <div class="module-name">${mod.name}</div>
          <div class="module-progress-bar"><div class="module-progress-fill" style="width:${modPct}%"></div></div>
        </div>
      </div>
      <div class="module-meta">
        <span class="module-lessons">${completed}/${total} leçons</span>
        <span class="module-pct">${modPct}%</span>
      </div>`;
    card.onclick = () => showModuleLessons(mod);
    list.appendChild(card);
  });
}

function showModuleLessons(mod) {
  document.getElementById('lesson-topbar-title').textContent = mod.name;
  document.getElementById('lesson-topbar-progress').textContent = '';
  const content = document.getElementById('lesson-content');
  content.innerHTML = `
    <div class="lesson-hero" style="border-bottom:none;">
      <div class="lesson-tag" style="background:${mod.colorLight};color:${mod.color}">${mod.month}</div>
      <h1 class="lesson-title">${mod.icon} ${mod.name}</h1>
      <p class="lesson-desc">Sélectionnez une leçon pour commencer.</p>
    </div>
    <div style="padding:0 24px 24px;">
      ${mod.lessons.map((l, i) => {
        const done = STATE.completedLessons.includes(l.id);
        const qScore = STATE.quizScores[l.quizId];
        return `<div onclick="showLesson('${mod.id}','${l.id}')" style="background:var(--surface);border-radius:14px;padding:18px;margin-bottom:12px;border:1px solid rgba(255,255,255,0.06);cursor:pointer;border-left:3px solid ${done ? '#6fcf97' : mod.color};">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:36px;height:36px;border-radius:10px;background:${done ? 'rgba(111,207,151,0.15)' : mod.colorLight};display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">${done ? '✅' : (i + 1)}</div>
            <div style="flex:1;"><div style="font-size:15px;font-weight:500;margin-bottom:3px;">${l.title}</div><div style="font-size:12px;color:var(--text-muted);">${l.desc}</div></div>
          </div>
          ${qScore !== undefined ? `<div style="margin-top:8px;font-size:12px;color:${qScore >= 7 ? '#6fcf97' : '#e8a87c'};">Quiz : ${qScore}/${QUIZZES[l.quizId]?.questions.length || 10} ✓</div>` : ''}
        </div>`;
      }).join('')}
    </div>`;
  showScreen('lesson-screen');
}

// ══════════════════════════════════════════════
//  LESSON
// ══════════════════════════════════════════════
function showLesson(modId, lessonId) {
  const mod = CURRICULUM.find(m => m.id === modId);
  const lesson = mod.lessons.find(l => l.id === lessonId);
  const idx = mod.lessons.indexOf(lesson);
  document.getElementById('lesson-topbar-title').textContent = lesson.tag;
  document.getElementById('lesson-topbar-progress').textContent = `${idx + 1}/${mod.lessons.length}`;
  const content = document.getElementById('lesson-content');
  content.innerHTML = `
    <div class="lesson-hero">
      <div class="lesson-tag" style="background:${mod.colorLight};color:${mod.color}">${lesson.tag}</div>
      <h1 class="lesson-title">${lesson.title}</h1>
      <p class="lesson-desc">${lesson.desc}</p>
    </div>
    <div class="lesson-body fade-in">
      ${lesson.content}
      <button class="quiz-btn" onclick="startQuiz('${lesson.quizId}','${modId}','${lessonId}')">🎯 Faire le quiz de cette leçon</button>
    </div>`;
  showScreen('lesson-screen');
  window.scrollTo(0, 0);
}

// ══════════════════════════════════════════════
//  QUIZ
// ══════════════════════════════════════════════
let currentQuiz = null, currentQ = 0, score = 0, currentModId = '', currentLessonId = '';

function startQuiz(quizId, modId, lessonId) {
  const quiz = QUIZZES[quizId];
  if (!quiz) return;
  currentQuiz = quiz; currentQ = 0; score = 0; currentModId = modId; currentLessonId = lessonId;
  showScreen('quiz-screen'); setNav('');
  renderQuestion();
}

function renderQuestion() {
  const q = currentQuiz.questions[currentQ];
  const total = currentQuiz.questions.length;
  document.getElementById('quiz-q-count').textContent = `Question ${currentQ + 1}/${total}`;
  document.getElementById('quiz-score-live').textContent = `Score : ${score}`;
  document.getElementById('quiz-progress-fill').style.width = `${(currentQ / total) * 100}%`;
  document.getElementById('quiz-results').classList.remove('show');
  document.getElementById('quiz-content').innerHTML = `
    <p class="quiz-question">${q.q}</p>
    <div id="answers">${q.answers.map((a, i) => `<button class="answer-btn" onclick="selectAnswer(${i})">${a}</button>`).join('')}</div>
    <div class="explanation" id="explanation"></div>
    <button class="next-btn" id="next-btn" onclick="${currentQ + 1 < currentQuiz.questions.length ? 'nextQuestion()' : 'showResults()'}">${currentQ + 1 < currentQuiz.questions.length ? 'Question suivante →' : 'Voir mon résultat 🎉'}</button>`;
}

function selectAnswer(idx) {
  const q = currentQuiz.questions[currentQ];
  const btns = document.querySelectorAll('.answer-btn');
  btns.forEach(b => b.disabled = true);
  btns[idx].classList.add(idx === q.correct ? 'correct' : 'wrong');
  if (idx !== q.correct) btns[q.correct].classList.add('reveal');
  if (idx === q.correct) score++;
  document.getElementById('quiz-score-live').textContent = `Score : ${score}`;
  const expl = document.getElementById('explanation');
  expl.innerHTML = (idx === q.correct ? '✅ ' : '❌ ') + q.explanation;
  expl.classList.add('show');
  document.getElementById('next-btn').classList.add('show');
}

function nextQuestion() { currentQ++; renderQuestion(); }

function showResults() {
  const total = currentQuiz.questions.length;
  const pct = Math.round((score / total) * 100);
  document.getElementById('quiz-content').innerHTML = '';
  document.getElementById('quiz-progress-fill').style.width = '100%';
  let emoji, title, sub;
  if (pct >= 90) { emoji = '🏆'; title = 'Excellent !'; sub = 'Parfaite maîtrise de ce chapitre !'; }
  else if (pct >= 70) { emoji = '🌟'; title = 'Très bien !'; sub = 'Relisez les points manqués.'; }
  else if (pct >= 50) { emoji = '💪'; title = 'En bonne voie'; sub = 'Relisez la leçon et refaites le quiz.'; }
  else { emoji = '📖'; title = 'À revoir !'; sub = 'Relisez attentivement la leçon.'; }

  STATE.quizScores[currentQuiz.title] = score;
  if (currentLessonId && pct >= 50 && !STATE.completedLessons.includes(currentLessonId))
    STATE.completedLessons.push(currentLessonId);
  saveState(STATE);

  const results = document.getElementById('quiz-results');
  const quizId = Object.keys(QUIZZES).find(k => QUIZZES[k] === currentQuiz);
  results.innerHTML = `
    <div class="result-emoji">${emoji}</div>
    <h2 class="result-title">${title}</h2>
    <p class="result-sub">${sub}</p>
    <div class="result-score">${score}/${total}</div>
    <div class="result-actions">
      <button class="btn-primary" onclick="startQuiz('${quizId}','${currentModId}','${currentLessonId}')">🔄 Refaire le quiz</button>
      <button class="btn-secondary" onclick="showScreen('home');setNav('nav-home');renderHome()">← Retour à l'accueil</button>
    </div>`;
  results.classList.add('show');
}

// ══════════════════════════════════════════════
//  PROGRESS
// ══════════════════════════════════════════════
function renderProgress() {
  const container = document.getElementById('progress-content');
  container.innerHTML = '';
  CURRICULUM.forEach(mod => {
    const total = mod.lessons.length;
    const completed = mod.lessons.filter(l => STATE.completedLessons.includes(l.id)).length;
    const pct = Math.round((completed / total) * 100);
    const div = document.createElement('div');
    div.className = 'progress-module';
    div.innerHTML = `
      <div class="pm-header"><span class="pm-name">${mod.icon} ${mod.name}</span><span class="pm-score" style="color:${mod.color}">${pct}%</span></div>
      <div class="pm-bar"><div class="pm-fill" style="width:${pct}%;background:${mod.color}"></div></div>
      <div class="pm-lessons">${mod.lessons.map((l, i) => {
        const done = STATE.completedLessons.includes(l.id);
        const qScore = STATE.quizScores[l.quizId];
        const cls = done ? 'done' : (qScore !== undefined ? 'partial' : 'pending');
        return `<div class="lesson-dot ${cls}" title="${l.title}">${i + 1}</div>`;
      }).join('')}</div>`;
    container.appendChild(div);
  });
}

// ══════════════════════════════════════════════
//  PWA INSTALL
// ══════════════════════════════════════════════
let deferredPrompt;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); deferredPrompt = e;
  document.getElementById('install-banner').classList.add('show');
});
document.getElementById('install-btn').addEventListener('click', async () => {
  if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; }
  document.getElementById('install-banner').classList.remove('show');
});
document.getElementById('install-close').addEventListener('click', () => document.getElementById('install-banner').classList.remove('show'));

// ══════════════════════════════════════════════
//  INIT
// ══════════════════════════════════════════════
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
renderHome();

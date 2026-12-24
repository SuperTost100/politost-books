---
chapter: 4
title: Limiti e successioni
---

## p1 | Introduzione

Il concetto di limite costituisce il fondamento su cui si costruisce tutta l'analisi matematica: continuità, derivate e integrali si definiscono a partire da esso. Comprendere a fondo questa nozione significa acquisire lo strumento che permette di descrivere rigorosamente il comportamento di una funzione vicino a un punto o all'infinito, superando l'intuizione geometrica con un linguaggio formale e verificabile.

Per affrontare il capitolo è necessario avere familiarità con le [funzioni reali](ref:chapter/3#p2), in particolare con il concetto di dominio, grafico e proprietà elementari come monotonia e periodicità. Sarà inoltre utile ricordare le proprietà algebriche dei numeri reali, essenziali per manipolare le disuguaglianze che compaiono nelle verifiche dirette.

Al termine del percorso lo studente saprà riconoscere e classificare i punti notevoli di un insieme, applicare correttamente la definizione epsilon-delta per verificare un limite, utilizzare i teoremi di unicità, permanenza del segno e confronto per calcolare o stimare limiti senza ricorrere sempre alla definizione. Sarà in grado di studiare la convergenza delle successioni, sfruttare il legame tra sottosuccessioni e limite di funzione, e applicare i criteri del rapporto e della radice per analizzare successioni definite da prodotti, potenze o fattoriali. Questi strumenti, insieme alla gerarchia degli infiniti, prepareranno il terreno per il calcolo dei limiti di funzioni più complesse nei capitoli successivi.

## p2 | Intorni e punti notevoli

In questa sezione introduciamo il linguaggio degli **intorni**, che useremo sistematicamente per formulare la definizione di limite, e classifichiamo i punti notevoli di un sottoinsieme di $\mathbb{R}$: punti interni, isolati, di accumulazione e di frontiera. Si tratta di nozioni puramente topologiche, indipendenti dal concetto di funzione, che servono a descrivere "dove" si può far tendere la variabile $x$ e "come" un insieme è disposto rispetto ai suoi punti.

### Intorni in $\mathbb{R}$

:::definition{id="4.1" title="Intorno"}
Dato $x_0 \in \mathbb{R}$ e $r>0$, si chiama **intorno di centro $x_0$ e raggio $r$** l'intervallo aperto

$$I_r(x_0) = \;\rbrack x_0-r,\, x_0+r\lbrack  \,.$$

:::

Osserviamo che

$$I_r(x_0) = \{x \in \mathbb{R} : x_0-r < x < x_0+r\} = \{x \in \mathbb{R} : -r < x-x_0 < r\} = \{x \in \mathbb{R} : |x-x_0| < r\},$$

quindi un intorno è esattamente l'insieme dei punti che distano da $x_0$ meno di $r$, nel senso del valore assoluto introdotto in [Valore assoluto](ref:chapter/1#p4). Scriveremo semplicemente $I(x_0)$ quando il raggio non è rilevante.

Si definiscono anche l'**intorno destro** $I^+_r(x_0) = \,\rbrack x_0, x_0+r\lbrack $ e l'**intorno sinistro** $I^-_r(x_0) = \,\rbrack x_0-r, x_0\lbrack $. Per $x_0 = +\infty$ (rispettivamente $-\infty$) un intorno è un insieme del tipo $\rbrack M,+\infty\lbrack $ (rispettivamente $\rbrack -\infty,M\lbrack $), con $M \in \mathbb{R}$.

:::mistake{id="4.1"}
Non bisogna confondere la nozione generale di *insieme* con quella di *intorno*: un intorno è sempre un intervallo aperto centrato nel punto (o una semiretta, se $x_0 = \pm\infty$), mentre un insieme qualsiasi $A \subseteq \mathbb{R}$ può avere una forma arbitraria.
:::

### Punti interni, isolati, di accumulazione e di frontiera

Fissiamo un insieme $A \subseteq \mathbb{R}$ e un punto $x_0 \in \mathbb{R}$. Le quattro nozioni seguenti classificano la posizione di $x_0$ rispetto ad $A$, usando come strumento gli intorni appena definiti.

:::definition{id="4.2" title="Punto interno"}
Diciamo che $x_0$ è un **punto interno** ad $A$ se esiste un intorno $I$ di $x_0$ tale che $I \subseteq A$, cioè se esiste $\delta>0$ con $\,\rbrack x_0-\delta, x_0+\delta\lbrack \, \subseteq A$. L'insieme dei punti interni di $A$ si chiama **parte interna** di $A$ e si indica con $\operatorname{int}(A)$; vale sempre $\operatorname{int}(A) \subseteq A$.
:::

:::definition{id="4.3" title="Punto isolato"}
Diciamo che $x_0$ è un **punto isolato** di $A$ se esiste un intorno $I$ di $x_0$ tale che $A \cap I = \{x_0\}$, cioè se $x_0 \in A$ ed esiste un intorno di $x_0$ che non contiene altri punti di $A$. Un insieme $A$ costituito solo da punti isolati si dice **discreto**.
:::

:::definition{id="4.4" title="Punto di accumulazione"}
Diciamo che $x_0$ è un **punto di accumulazione** per $A$ se ogni intorno di $x_0$ contiene almeno un punto di $A$ diverso da $x_0$. In formule, per ogni $r>0$:

$$\left( I_r(x_0) \setminus \{x_0\} \right) \cap A \neq \emptyset.$$

:::

Questa nozione non richiede che $x_0$ appartenga ad $A$: un punto di accumulazione per $A$ può anche stare fuori da $A$. Essa è la condizione essenziale affinché abbia senso scrivere $\lim_{x \to x_0} f(x)$, come vedremo nella prossima sezione.

:::definition{id="4.5" title="Punto di frontiera"}
Diciamo che $x_0$ è un **punto di frontiera** per $A$ se per ogni intorno $I$ di $x_0$ si ha $A \cap I \neq \emptyset$ e $A^c \cap I \neq \emptyset$, cioè ogni intorno di $x_0$ contiene sia punti di $A$ che punti del complementare di $A$. L'insieme dei punti di frontiera si indica con $\operatorname{Fr}(A)$.
:::

:::remark{id="4.1"}
Un punto interno ad $A$ appartiene necessariamente ad $A$ e non può essere di frontiera, perché un suo intorno è interamente contenuto in $A$. Un punto isolato di $A$ è sempre un punto di frontiera (ogni suo intorno contiene punti fuori da $A$) ma non è un punto di accumulazione per $A$: le due nozioni sono in un certo senso complementari rispetto ai punti di $A$ stesso.
:::

:::example{id="4.1"}
Consideriamo $A = \,\rbrack 0,1\lbrack \, \cup \{2\} \subseteq \mathbb{R}$ e classifichiamo alcuni punti notevoli.

- Ogni $x_0 \in \,\rbrack 0,1\lbrack \,$ è un punto interno ad $A$: basta scegliere $\delta < \min\{x_0, 1-x_0\}$ per avere $\,\rbrack x_0-\delta, x_0+\delta[\, \subseteq \,]0,1\lbrack \, \subseteq A$.
- $x_0 = 2$ è un punto isolato di $A$: per $r = 1$ l'intorno $\,\rbrack 1,3\lbrack $ interseca $A$ solo in $\{2\}$.
- $x_0 = 0$ e $x_0 = 1$ sono punti di accumulazione per $A$ (ogni intorno contiene punti di $\,\rbrack 0,1\lbrack \,$ diversi da $x_0$) ma non appartengono ad $A$; sono anche punti di frontiera.
- L'insieme dei punti di accumulazione di $A$ è l'intervallo chiuso $\lbrack 0,1\rbrack $: il punto $2$ non è di accumulazione perché, essendo isolato, esiste un suo intorno privo di altri punti di $A$.
- $\operatorname{Fr}(A) = \{0,1,2\}$: i punti interni $\rbrack 0,1\lbrack $ non sono di frontiera, mentre $0$, $1$ (di accumulazione ma non interni) e $2$ (isolato) lo sono.
:::

:::mistake{id="4.2"}
Uno sbaglio frequente consiste nel credere che un punto di accumulazione debba appartenere all'insieme $A$: non è così, come mostrano $x_0=0$ e $x_0=1$ nell'esempio precedente. Un secondo errore comune è pensare che un punto isolato non possa mai comparire come punto di frontiera: in realtà ogni punto isolato è automaticamente di frontiera, perché un suo intorno piccolo contiene sempre anche punti del complementare di $A$.
:::

Le nozioni di questa sezione sono il presupposto indispensabile per la [Definizione di limite](ref:chapter/4#p3): il limite $\lim_{x\to x_0} f(x)$ si potrà definire solo quando $x_0$ è un punto di accumulazione per il dominio di $f$, condizione che garantisce che esistano punti del dominio arbitrariamente vicini a $x_0$ (diversi da $x_0$ stesso) in cui valutare $f$.

## p3 | Definizione di limite

### Motivazione e definizione generale

Lo studio del comportamento di una funzione $f$ vicino a un punto che non necessariamente appartiene al suo dominio (o "vicino a $\pm\infty$") è il problema centrale di questo capitolo. Perché l'espressione "$x$ che tende a $x_0$" abbia senso, $x_0$ deve essere un punto di accumulazione per $\operatorname{dom} f$, nozione già introdotta nella sezione precedente: ogni intorno di $x_0$ deve contenere punti del dominio diversi da $x_0$ stesso, [testo](ref:chapter/4#p2). Questo è ciò che rende possibile "avvicinarsi" a $x_0$ restando dentro al dominio di $f$.

La definizione di limite, nella sua forma più generale, si esprime in termini di intorni e vale simultaneamente per tutti i casi (punto finito o infinito, limite finito o infinito).

:::definition{id="4.6" title="limite di una funzione"}
Siano $f: \operatorname{dom}(f) \to \mathbb{R}$, $x_0 \in \mathbb{R}^* = \mathbb{R} \cup \{-\infty,+\infty\}$ e $\ell \in \mathbb{R}^*$. Se $x_0$ è reale, supponiamo che sia un punto di accumulazione per $\operatorname{dom}(f)$, cioè che ogni intorno di $x_0$ contenga punti del dominio diversi da $x_0$. Se $x_0=+\infty$, supponiamo che $\operatorname{dom}(f)$ sia non limitato superiormente; se $x_0=-\infty$, supponiamo che sia non limitato inferiormente. Diciamo che $f$ ha limite $\ell$ per $x$ che tende a $x_0$ se e solo se per ogni intorno $I(\ell)$ esiste un intorno $I(x_0)$ tale che, per ogni $x \in \operatorname{dom}(f) \cap I(x_0)$ con $x \neq x_0$, si ha $f(x) \in I(\ell)$. In tal caso scriviamo $\lim_{x\to x_0} f(x) = \ell$.

:::formula{id="4.1" label="Definizione di limite tramite intorni"}
$$\forall I(\ell)\ \exists I(x_0) \text{ tale che } x \in \operatorname{dom}(f) \cap I(x_0),\ x \neq x_0 \implies f(x) \in I(\ell)$$
:::

:::

L'eleganza di questa formulazione sta nel fatto che racchiude in un'unica frase tutti i casi possibili: basta esplicitare cosa significhi "intorno di $x_0$" e "intorno di $\ell$" a seconda che siano numeri reali oppure $\pm\infty$. Nella pratica degli esercizi, però, è indispensabile saper scrivere la definizione esplicitamente, caso per caso, con le disuguaglianze che ne derivano: è questo il contenuto della prossima sottosezione.

### I quattro casi espliciti

Ricordiamo che l'intorno di centro $x_0 \in \mathbb{R}$ e raggio $r>0$ è $I_r(x_0) = \left\rbrack x_0-r, x_0+r\right\lbrack  = \{x \in \mathbb{R} : |x-x_0|<r\}$, mentre l'intorno di $+\infty$ è un insieme del tipo $\left\rbrack M,+\infty\right\lbrack $ e quello di $-\infty$ è $\left\rbrack -\infty,M\right\lbrack $, [testo](ref:chapter/4#p2). Sostituendo queste espressioni nella Definizione 4.6 si ottengono le quattro formulazioni $\varepsilon$-$\delta$ che si usano concretamente.

**Caso 1: $x_0$ finito, $\ell$ finito.** $f$ ha limite finito $\ell$ per $x \to x_0$ se e solo se

:::formula{id="4.2" label="Limite finito, punto finito"}
$$\forall \varepsilon>0\ \exists \delta>0 \text{ tale che } \forall x \in \operatorname{dom}(f),\ 0<|x-x_0|<\delta \implies |f(x)-\ell|<\varepsilon$$
:::

Si noti la condizione $0<|x-x_0|$, che esclude $x=x_0$: il valore (se esiste) che $f$ assume in $x_0$ non ha alcun ruolo nella definizione di limite. Quando $x_0 \in \operatorname{dom}(f)$ e, in più, $\ell = f(x_0)$, questa stessa condizione definisce la continuità di $f$ in $x_0$, nozione che riprenderemo nella sezione dedicata.

**Caso 2: $x_0$ finito, $\ell = +\infty$ (analogamente $\ell=-\infty$).** $f$ diverge positivamente per $x \to x_0$ se e solo se

:::formula{id="4.3" label="Limite infinito, punto finito"}
$$\forall M>0\ \exists \delta>0 \text{ tale che } \forall x \in \operatorname{dom}(f),\ 0<|x-x_0|<\delta \implies f(x)>M$$
:::

Per $\ell=-\infty$ basta sostituire la conclusione con $f(x)<-M$. Un esempio tipico è $f(x)=1/x$ per $x\to 0^+$, che useremo più sotto per illustrare la discontinuità di seconda specie.

**Caso 3: $x_0=+\infty$ (analogamente $x_0=-\infty$), $\ell$ finito.** $f$ ha limite finito $\ell$ per $x \to +\infty$ se e solo se

:::formula{id="4.4" label="Limite finito, punto infinito"}
$$\forall \varepsilon>0\ \exists M>0 \text{ tale che } \forall x \in \operatorname{dom}(f),\ x>M \implies |f(x)-\ell|<\varepsilon$$
:::

**Caso 4: $x_0=+\infty$, $\ell=+\infty$ (e le combinazioni analoghe con segni diversi).** $f$ diverge a $+\infty$ per $x\to+\infty$ se e solo se

:::formula{id="4.5" label="Limite infinito, punto infinito"}
$$\forall M>0\ \exists N>0 \text{ tale che } \forall x \in \operatorname{dom}(f),\ x>N \implies f(x)>M$$
:::

Nell'esempio $f(x)=2^x$ su tutto $\mathbb{R}$, si verifica facilmente che $\lim_{x\to+\infty} 2^x = +\infty$ (caso 4) mentre $\lim_{x\to-\infty} 2^x = 0$ (caso 3, con $\ell=0$).

:::image{src="assets/831bfb75-esponenziale-limiti-re0455a.svg" alt="Grafico di 2 elevato a x con asintoto orizzontale y=0" caption="Fig. 4.1 — La funzione 2ˣ diverge a +infinito per x che tende a +infinito e tende a 0 per x che tende a -infinito"}
:::

### Limiti unilateri

Quando si vuole studiare il comportamento di $f$ avvicinandosi a $x_0$ solo da destra o solo da sinistra, si usano gli intorni destro e sinistro $I^+_r(x_0) = \left\rbrack x_0, x_0+r\right\lbrack $ e $I^-_r(x_0) = \left\rbrack x_0-r, x_0\right\lbrack $ al posto dell'intorno bilatero nella Definizione 4.6. Perché il limite destro sia definito, $x_0$ deve essere punto di accumulazione di $\operatorname{dom}(f)$ da destra: ogni intorno destro di $x_0$ deve contenere punti del dominio. Analogamente, il limite sinistro richiede che $x_0$ sia punto di accumulazione di $\operatorname{dom}(f)$ da sinistra. Si scrive allora

:::formula{id="4.6" label="Limite destro e limite sinistro"}
$$\lim_{x\to x_0^+} f(x) = \ell_1 \qquad \text{e} \qquad \lim_{x\to x_0^-} f(x) = \ell_2$$
:::

Esplicitamente, per il limite destro finito in punto finito, se $x_0$ è punto di accumulazione del dominio da destra, la definizione è $\forall \varepsilon>0\ \exists \delta>0$ tale che, per ogni $x\in\operatorname{dom}(f)$, $x_0<x<x_0+\delta$ implica $|f(x)-\ell_1|<\varepsilon$. Per il limite sinistro finito si richiede invece che $x_0$ sia punto di accumulazione del dominio da sinistra e che $x_0-\delta<x<x_0$. Le condizioni di accumulazione dal lato considerato valgono anche per i limiti infiniti. Per $x_0$ finito, i casi visti sopra (limite finito, $+\infty$ o $-\infty$) si scrivono da destra o da sinistra sostituendo l'intorno bilatero di $x_0$ con quello unilatero opportuno. Per $x_0 = \pm\infty$ la distinzione tra destra e sinistra non ha senso.

Un esempio istruttivo è la funzione con un salto in $x_0=0$, per cui $\lim_{x\to 0^-} f(x) = 0$ mentre $\lim_{x\to 0^+} f(x) = 1$: poiché i due limiti laterali esistono finiti ma sono diversi, $x_0=0$ è un punto di discontinuità di prima specie (o "salto"), argomento che verrà approfondito nella sezione sui punti di discontinuità.

:::image{src="assets/831bfb75-salto-unilateri-r843b6f.svg" alt="Funzione con salto in x=0 tra i valori 0 e 1" caption="Fig. 4.2 — Limite sinistro uguale a 0 e limite destro uguale a 1 in x=0: un punto di discontinuita di salto"}
:::

Un secondo esempio è $f(x) = 1/x$ per $x\neq 0$: si ha $\lim_{x\to 0^-} f(x) = -\infty$ e $\lim_{x\to 0^+} f(x) = +\infty$, entrambi infiniti. Il punto $0$ non appartiene al dominio, ma se si assegna un valore $f(0)$ questo tipo di comportamento caratterizza una discontinuità di seconda specie.

### Verificare un limite con la definizione

Verificare un limite "con la definizione" significa, dato candidato $\ell$ (e dato $x_0$), dimostrare che la proprietà $\varepsilon$-$\delta$ (o $\varepsilon$-$M$, a seconda del caso) è effettivamente soddisfatta per ogni scelta del parametro universale ($\varepsilon$ oppure $M$), esibendo esplicitamente il parametro esistenziale ($\delta$, $M$ o $N$) in funzione di esso.

:::example{id="4.2"}
Verifichiamo che $\displaystyle\lim_{x\to 3} (2x-1) = 5$ usando la Definizione 4.6 nella forma del Caso 1.

Fissiamo $\varepsilon>0$ arbitrario. Vogliamo trovare $\delta>0$ tale che

$$0<|x-3|<\delta \implies |(2x-1)-5|<\varepsilon.$$

Calcoliamo $|(2x-1)-5| = |2x-6| = 2|x-3|$. La condizione da garantire diventa quindi $2|x-3|<\varepsilon$, cioè $|x-3|<\varepsilon/2$. Basta allora scegliere $\delta = \varepsilon/2$: per ogni $x$ con $0<|x-3|<\delta$ si ha

$$|(2x-1)-5| = 2|x-3| < 2\delta = \varepsilon,$$

come richiesto. Poiché $\varepsilon>0$ era arbitrario, la definizione è verificata e il limite è confermato.
:::

:::example{id="4.3"}
Verifichiamo che $\displaystyle\lim_{x\to+\infty} \frac{1}{x} = 0$, usando il Caso 3 (con $x_0=+\infty$, $\ell=0$).

Fissiamo $\varepsilon>0$. Vogliamo $M>0$ tale che $x>M \implies |1/x - 0|<\varepsilon$, cioè $1/x<\varepsilon$ (osservando che per $x>0$ si ha $1/x>0$), ossia $x>1/\varepsilon$. Basta scegliere $M=1/\varepsilon$: per ogni $x>M$ si ha

$$\left|\frac{1}{x}\right| = \frac{1}{x} < \frac{1}{M} = \varepsilon.$$

Questo conclude la verifica.
:::

:::example{id="4.4"}
Verifichiamo che $\displaystyle\lim_{x\to 2} \frac{1}{(x-2)^2} = +\infty$, usando il Caso 2.

Fissiamo $M>0$. Vogliamo $\delta>0$ tale che $0<|x-2|<\delta \implies \dfrac{1}{(x-2)^2}>M$. La disuguaglianza $\dfrac{1}{(x-2)^2}>M$ equivale, per $M>0$, a $(x-2)^2 < 1/M$, cioè $|x-2| < 1/\sqrt{M}$. Basta scegliere $\delta = 1/\sqrt{M}$: per ogni $x$ con $0<|x-2|<\delta$ si ha $(x-2)^2 < \delta^2 = 1/M$, da cui $\dfrac{1}{(x-2)^2} > M$, come richiesto.
:::

Questi tre esempi mostrano il metodo generale: si parte dalla disuguaglianza da garantire sul valore di $f$, la si manipola algebricamente fino a isolare $|x-x_0|$ (o $x$, nel caso di limiti all'infinito), e da questa manipolazione si legge direttamente la scelta di $\delta$ (o di $M$) in funzione del parametro iniziale.

### Errori tipici

Un primo errore frequente è confondere la nozione di intorno con quella di insieme generico: un intorno di $x_0$ deve contenere un intervallo aperto centrato in $x_0$ (o una semiretta, nel caso di $\pm\infty$), non un insieme qualunque che contenga $x_0$.

Un secondo errore è dimenticare la condizione $x \neq x_0$ (cioè $0<|x-x_0|$) nella definizione: il valore di $f$ in $x_0$, se definito, non entra mai nel calcolo del limite, e uno studente che verifica un limite confondendosi con $f(x_0)$ sta in realtà verificando (o smentendo) la continuità, non il limite.

Un terzo errore, tipico quando si cerca $\delta$ in funzione di $\varepsilon$, è non verificare che la maggiorazione trovata valga davvero per ogni $x$ nell'intorno scelto: occorre sempre ripercorrere la catena di disuguaglianze dal basso verso l'alto, partendo da $|x-x_0|<\delta$ e arrivando a $|f(x)-\ell|<\varepsilon$, e non limitarsi a "risolvere" formalmente la disequazione senza controllare i passaggi.

Infine, va ricordato che l'unicità del limite (quando esiste) è un teorema, non una definizione: se $\ell_1$ ed $\ell_2$ soddisfano entrambi la Definizione 4.6 per lo stesso $x_0$, allora necessariamente $\ell_1=\ell_2$; questo risultato, insieme ai teoremi di permanenza del segno e di confronto, sarà dimostrato nella prossima sezione.

## p4 | Teoremi sui limiti

I teoremi che seguono sono gli strumenti fondamentali per lavorare con i limiti dopo averne data la definizione: permettono di dimostrare che il valore del limite è univocamente determinato, di trasferire informazioni di segno dalla funzione al suo limite (e viceversa, in un intorno), e soprattutto di **calcolare** limiti di funzioni che non si sanno trattare direttamente, incastrandole tra due funzioni di cui si conosce già il limite. In tutto ciò che segue $f, g, h$ sono funzioni reali definite su un sottoinsieme $A \subseteq \mathbb{R}$, e $x_0 \in \mathbb{R} \cup \{\pm\infty\}$ è un punto di accumulazione di $A$ (o del dominio in gioco), secondo la nozione introdotta in [Intorni e punti notevoli](ref:chapter/4#p2) e usata nella [Definizione di limite](ref:chapter/4#p3).

### Unicità del limite

:::theorem{id="4.1" title="di unicità del limite"}
Siano $f : \operatorname{dom}(f) \to \mathbb{R}$, $x_0 \in \mathbb{R} \cup \{\pm\infty\}$ un punto di accumulazione per $\operatorname{dom}(f)$, e supponiamo che esistano $l_1, l_2 \in \mathbb{R} \cup \{\pm\infty\}$ entrambi verificanti la definizione di $\lim_{x \to x_0} f(x)$. Allora $l_1 = l_2$.
:::

:::proof
Supponiamo per assurdo che $l_1 \neq l_2$. Esistono allora intorni disgiunti $J_1$ e $J_2$ rispettivamente di $l_1$ e $l_2$: per due valori finiti distinti si possono scegliere intervalli aperti disgiunti; se uno dei valori è infinito, si sceglie una semiretta che non contiene l’altro; se sono $+\infty$ e $-\infty$, si scelgono due semirette disgiunte. Per la definizione di limite esistono intorni $U_1$ e $U_2$ di $x_0$ tali che $f(x) \in J_i$ per ogni $x \in \operatorname{dom}(f) \cap U_i$ con $x \neq x_0$, per $i=1, 2$. L’intersezione $U_1 \cap U_2$ è ancora un intorno di $x_0$. Poiché $x_0$ è punto di accumulazione di $\operatorname{dom}(f)$, esiste $\bar{x} \in \operatorname{dom}(f) \cap U_1 \cap U_2$ con $\bar{x} \neq x_0$. Ne seguirebbe $f(\bar{x}) \in J_1 \cap J_2$, impossibile perché gli intorni sono disgiunti. Dunque $l_1 = l_2$. $\square$
:::

:::remark{id="4.2"}
Questo teorema giustifica la scrittura $\lim_{x \to x_0} f(x) = l$ come uguaglianza tra oggetti ben definiti: se il limite esiste, non ha senso parlare "di un limite" tra più possibili, ne esiste uno solo.
:::

### Permanenza del segno

:::theorem{id="4.2" title="di permanenza del segno"}
Sia $f : \operatorname{dom}(f) \to \mathbb{R}$ e sia $x_0$ punto di accumulazione di $\operatorname{dom}(f)$. Se esiste $\lim_{x \to x_0} f(x) = l > 0$ (eventualmente $l = +\infty$), allora esiste un intorno $I(x_0)$ tale che

$$
f(x) > 0 \qquad \forall x \in \operatorname{dom}(f) \cap I(x_0) \setminus \{x_0\}.
$$

Analogamente, se $l < 0$ (eventualmente $l = -\infty$), esiste un intorno $I(x_0)$ in cui $f(x) < 0$ per ogni $x \neq x_0$.
:::

:::proof
Se $l \in \mathbb{R}$ e $l > 0$, applichiamo la definizione di limite con l’intorno $I_r(l) = \rbrack l-r,l+r\lbrack $, scegliendo $r = \frac{l}{2} > 0$. Poiché $I_r(l) \subseteq \rbrack 0,+\infty\lbrack $, esiste un intorno $U$ di $x_0$ tale che $f(x) \in I_r(l)$ per ogni $x \in \operatorname{dom}(f) \cap U$ con $x \neq x_0$; quindi $f(x) > 0$. Se $l = +\infty$, usiamo come intorno del limite la semiretta $\rbrack 0,+\infty\lbrack $ e otteniamo la stessa conclusione. Per $l < 0$ finito si sceglie un intorno del limite contenuto in $\rbrack -\infty,0\lbrack $; per $l = -\infty$ si usa direttamente tale semiretta. In ogni caso l’intorno $U$ fornito dalla definizione è quello richiesto. $\square$
:::

:::theorem{id="4.3" kind="corollary"}
Sia $f : \operatorname{dom}(f) \to \mathbb{R}$ e $x_0$ punto di accumulazione di $\operatorname{dom}(f)$. Se esiste un intorno $I(x_0)$ tale che $f(x) \geq 0$ per ogni $x \in I(x_0) \cap \operatorname{dom}(f)$, ed esiste $\lim_{x \to x_0} f(x) = l$, allora $l \geq 0$.

Se esistesse $l < 0$, la permanenza del segno darebbe un intorno $U_1$ di $x_0$ nel quale $f(x) < 0$ per ogni $x \in \operatorname{dom}(f) \cap U_1$ con $x \neq x_0$. L’ipotesi fornisce un intorno $U_2$ in cui $f(x) \geq 0$ sui punti del dominio. L’intersezione $U_1 \cap U_2$ è un intorno di $x_0$ e, poiché $x_0$ è punto di accumulazione del dominio, contiene un punto del dominio diverso da $x_0$: lì le due disuguaglianze sarebbero incompatibili. Quindi $l \geq 0$.
:::

:::mistake{id="4.3"}
Molti studenti credono che da $f(x) > 0$ in un intorno di $x_0$ segua $l > 0$ in senso stretto. Questo è falso: il corollario garantisce solo $l \geq 0$. Un controesempio tipico è $f(x) = x^2$ per $x \to 0$: si ha $f(x) > 0$ per ogni $x \neq 0$, ma $\lim_{x \to 0} f(x) = 0$, non strettamente positivo. La disuguaglianza stretta si "indebolisce" passando al limite.
:::

### Limitatezza locale

:::theorem{id="4.4" title="di limitatezza locale"}
Sia $f : \operatorname{dom}(f) \to \mathbb{R}$ e sia $x_0$ punto di accumulazione di $\operatorname{dom}(f)$. Se esiste $\lim_{x \to x_0} f(x) = l \in \mathbb{R}$, allora esiste un intorno $I(x_0)$ tale che $f$ è limitata su $\operatorname{dom}(f) \cap I(x_0)$.
:::

:::proof
Applichiamo la definizione di limite con l’intorno $\rbrack l-1,l+1\lbrack $: esiste un intorno $I(x_0)$ tale che $l-1 < f(x) < l+1$ per ogni $x \in \operatorname{dom}(f) \cap I(x_0)$ con $x \neq x_0$. Su questi punti vale quindi $|f(x)| < |l| + 1$. Se $x_0 \in \operatorname{dom}(f)$ si aggiunge il solo valore $f(x_0)$, e $|f(x)| \le \max\{|l|+1, |f(x_0)|\}$ su tutto $\operatorname{dom}(f) \cap I(x_0)$. $\square$
:::

:::remark{id="4.3"}
L’ipotesi $l \in \mathbb{R}$ è necessaria: $f(x) = 1/x^2$ ha limite $+\infty$ per $x \to 0$ e non è limitata in nessun intorno di $0$. Il viceversa è falso: $f(x) = \sin(1/x)$ è limitata vicino a $0$, ma non ha limite per $x \to 0$.
:::

### Teoremi del confronto

Il primo risultato permette di confrontare i limiti di due funzioni a partire da una disuguaglianza locale tra le funzioni stesse.

:::theorem{id="4.5" title="primo teorema del confronto"}
Siano $f, g : A \to \mathbb{R}$, con $A \subseteq \mathbb{R}$, e $x_0 \in \mathbb{R} \cup \{\pm\infty\}$ punto di accumulazione per $A$. Supponiamo che:

1. esista un intorno $I(x_0)$ tale che $f(x) \leq g(x)$ per ogni $x \in I(x_0) \cap A$;
2. esista $\lim_{x \to x_0} f(x) = l$;
3. esista $\lim_{x \to x_0} g(x) = m$.

Allora $l \leq m$.
:::

:::proof{title="idea"}
Supponiamo per assurdo che $l > m$. Esistono intorni disgiunti $J_l$ di $l$ e $J_m$ di $m$ tali che ogni elemento di $J_l$ sia maggiore di ogni elemento di $J_m$. Questo vale anche se uno o entrambi i limiti sono infiniti, scegliendo intervalli o semirette adeguati. Per la definizione dei due limiti e per l’ipotesi di confronto, esiste un intorno comune $U$ di $x_0$ in cui, per ogni $x \in A \cap U$ con $x \neq x_0$, si ha $f(x) \in J_l$, $g(x) \in J_m$ e $f(x) \leq g(x)$. Poiché $x_0$ è punto di accumulazione di $A$, tale intersezione contiene un punto $\bar{x} \neq x_0$; ma allora ogni elemento di $J_l$ è maggiore di ogni elemento di $J_m$, in contraddizione con $f(\bar{x}) \leq g(\bar{x})$. Pertanto $l \leq m$. $\square$
:::

:::remark{id="4.4"}
Il risultato vale anche se l'ipotesi è una disuguaglianza stretta $f(x) < g(x)$: la conclusione resta comunque $l \leq m$, mai $l < m$. Non si può in generale rafforzare la conclusione.
:::

**Variante per i limiti infiniti.** Siano $f, g : A \to \mathbb{R}$ e $x_0$ come sopra, con $f(x) \leq g(x)$ in un intorno di $x_0$ (escluso al più $x_0$).

- Se $\lim_{x \to x_0} f(x) = +\infty$, allora anche $\lim_{x \to x_0} g(x) = +\infty$.
- Se $\lim_{x \to x_0} g(x) = -\infty$, allora anche $\lim_{x \to x_0} f(x) = -\infty$.

Questa variante è molto utile per stabilire limiti infiniti senza conoscere esplicitamente il valore della funzione più "difficile": basta minorarla (o maggiorarla) con una funzione più semplice che diverge.

:::example{id="4.5"}
Confrontiamo $f(x) = \sin x + 10$ e $g(x) = e^{-x} + 100$ su tutto $\mathbb{R}$. Poiché $\sin x \leq 1$ e $e^{-x} \geq 0$, si ha $f(x) \leq 11 \leq 100 \leq g(x)$ per ogni $x \in \mathbb{R}$, quindi $f(x) \leq g(x)$ ovunque. Se entrambe ammettono limite per $x \to x_0$ (per qualunque $x_0$ fissato), il primo teorema del confronto garantisce che il limite di $f$ non supera mai quello di $g$.
:::

Quando invece una funzione è compresa tra **due** funzioni che tendono allo stesso limite finito, si parla del teorema dei carabinieri.

:::theorem{id="4.6" title="dei carabinieri, o secondo teorema del confronto"}
Siano $A \subseteq \mathbb{R}$ non vuoto, $f, g, h : A \to \mathbb{R}$ e $x_0 \in \mathbb{R} \cup \{\pm\infty\}$ punto di accumulazione per $A$. Supponiamo che:

1. esista un intorno $I(x_0)$ tale che $f(x) \leq g(x) \leq h(x)$ per ogni $x \in A \cap I(x_0) \setminus \{x_0\}$;
2. esistano $\lim_{x \to x_0} f(x) = \lim_{x \to x_0} h(x) = l \in \mathbb{R}$.

Allora esiste anche $\lim_{x \to x_0} g(x) = l$.
:::

:::proof
Fissiamo un intorno $I_\varepsilon(l) = \rbrack l-\varepsilon,l+\varepsilon\lbrack $. Per la definizione di limite applicata a $f$ e a $h$, esistono intorni $U_1$ e $U_2$ di $x_0$ tali che $f(x),h(x) \in I_\varepsilon(l)$ rispettivamente per ogni $x \in A \cap U_1$ e $x \in A \cap U_2$ diversi da $x_0$. Sia $U$ l’intersezione di $U_1$, $U_2$ e dell’intorno in cui vale $f(x) \leq g(x) \leq h(x)$. Per ogni $x \in A \cap U$ con $x \neq x_0$ si ha allora

$$
l - \varepsilon < f(x) \leq g(x) \leq h(x) < l + \varepsilon,
$$

perciò $g(x) \in I_\varepsilon(l)$. Questo prova che $\lim_{x \to x_0} g(x) = l$. $\square$
:::

Intuitivamente, la funzione $g$ è "schiacciata" tra $f$ e $h$: se le due funzioni estreme convergono allo stesso valore, anche quella intermedia è costretta a convergervi.

:::example{id="4.6"}
Calcoliamo $\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right)$. La funzione non ha limite immediato per sostituzione, perché $\sin(1/x)$ oscilla indefinitamente vicino a $x = 0$ e non ha limite. Tuttavia, per ogni $x \neq 0$ vale $-1 \leq \sin(1/x) \leq 1$, quindi, moltiplicando per $x^2 \geq 0$,

$$
-x^2 \leq x^2 \sin\left(\frac{1}{x}\right) \leq x^2 \qquad \forall x \neq 0.
$$

Poiché $\lim_{x \to 0} (-x^2) = \lim_{x \to 0} x^2 = 0$, il teorema dei carabinieri garantisce che

$$
\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right) = 0.
$$

:::

:::image{src="assets/f3b5ae8c-teorema-carabinieri-esempio-r3f0e04.svg" alt="Grafico di x^2 sin(1/x) compreso tra le parabole -x^2 e x^2 vicino a x=0" caption="Fig. 4.3 — La funzione g(x) = x² sin(1/x) è schiacciata tra f(x) = -x² e h(x) = x² in un intorno di x = 0"}
:::

Questa tecnica è esattamente quella alla base della dimostrazione del limite notevole del seno [(6.6)](ref:formula/6.6), ripresa nella sezione sui [Limiti notevoli](ref:chapter/6#p2).

:::mistake{id="4.4"}
Nell'applicare il teorema dei carabinieri si deve controllare che la disuguaglianza $f(x) \leq g(x) \leq h(x)$ valga davvero in un intorno di $x_0$ (eventualmente escluso $x_0$), non su tutto il dominio: basta che valga localmente. È inoltre indispensabile che i due limiti estremi coincidano; se $f$ e $h$ tendono a valori diversi, il teorema non si applica e non si può concludere nulla sul limite di $g$.
:::

## p5 | Limiti di funzioni monotone

### Perché serve un teorema sulle funzioni monotone

In generale un limite può non esistere. Per le funzioni monotone, invece, l'esistenza dei limiti unilateri è garantita, e il loro valore si legge direttamente sull'insieme dei valori assunti dalla funzione. Per le definizioni di funzione crescente e decrescente si veda la sezione [Funzioni limitate e monotone, massimi e minimi](ref:chapter/3#p5). Per l'estremo superiore e inferiore si veda [Maggioranti, minoranti ed estremi](ref:chapter/1#p5).

### Enunciato

:::theorem{id="4.7" title="limiti unilateri delle funzioni monotone"}
Sia $f$ definita e monotona in un intorno destro (rispettivamente sinistro) di $x_0$. Allora esiste il limite destro (rispettivamente sinistro) di $f$ in $x_0$, finito o infinito, ed è un estremo superiore o inferiore dei valori di $f$ su quell'intorno.

Più precisamente, sia $f$ monotona in $\rbrack x_0-r,x_0\lbrack $ e in $\rbrack x_0,x_0+r\lbrack $, con $r>0$. Se $f$ è crescente si ha

$$\lim_{x\to x_0^-} f(x)=\sup_{x\in\,\rbrack x_0-r,\,x_0\lbrack } f(x),\qquad \lim_{x\to x_0^+} f(x)=\inf_{x\in\,\rbrack x_0,\,x_0+r\lbrack } f(x).$$

Se $f$ è decrescente, $\sup$ e $\inf$ si scambiano.
:::

Il motivo è intuitivo. Avvicinandosi a $x_0$ da sinistra, una funzione crescente non può che salire. I suoi valori o restano limitati, e allora si accumulano sul loro estremo superiore, oppure crescono senza limite verso $+\infty$. Il caso $\sup=+\infty$ è incluso, perché gli estremi sono presi in $\mathbb{R}^*$. Lo stesso vale per $x_0=\pm\infty$ con gli intorni di $\pm\infty$.

:::proof{title="limite destro, $f$ crescente"}
Sia $\ell=\inf_{\rbrack x_0,x_0+r\lbrack } f$.

- Se $\ell\in\mathbb{R}$, fissiamo $\varepsilon>0$. Per la caratterizzazione dell'estremo inferiore esiste $x_1\in\,\rbrack x_0,x_0+r\lbrack $ con $f(x_1)<\ell+\varepsilon$. Per $x_0<x<x_1$ la monotonia dà $\ell\le f(x)\le f(x_1)<\ell+\varepsilon$, cioè $|f(x)-\ell|<\varepsilon$ in un intorno destro di $x_0$.
- Se $\ell=-\infty$, per ogni $M$ esiste $x_1$ con $f(x_1)<M$. Per $x_0<x<x_1$ si ha $f(x)\le f(x_1)<M$.

Gli altri casi sono analoghi. □
:::

### Discontinuità delle funzioni monotone

:::theorem{id="4.8" kind="corollary"}
Sia $f$ crescente in un intervallo $I$ e sia $x_0$ interno a $I$. Allora esistono finiti i limiti $\ell_- = \lim_{x\to x_0^-}f(x)$ e $\ell_+ = \lim_{x\to x_0^+}f(x)$, e vale

$$\ell_-\le f(x_0)\le \ell_+.$$

:::

Di conseguenza $f$ è continua in $x_0$ se e solo se $\ell_- = \ell_+$. Se invece $\ell_- < \ell_+$, la discontinuità in $x_0$ è di prima specie, cioè di salto. Le discontinuità eliminabili e quelle di seconda specie non possono quindi comparire. Se $f$ è decrescente, si ha invece $\ell_-\ge f(x_0)\ge\ell_+$; in questo caso la discontinuità è di salto quando $\ell_->\ell_+$. La continuità equivale ancora a $\ell_- = \ell_+$.

Per $x<x_0$ si ha $f(x)\le f(x_0)$, quindi $f(x_0)$ è un maggiorante dei valori a sinistra e $\ell_- = \sup\le f(x_0)$. Analogamente $f(x_0)$ è un minorante dei valori a destra e dunque $f(x_0)\le\inf = \ell_+$. I limiti sono perciò finiti. Se $\ell_- = \ell_+$ il teorema del confronto dà $\lim_{x\to x_0}f(x)=f(x_0)$.

Agli estremi dell'intervallo si considera solo il limite unilatero disponibile, che esiste comunque per il teorema.

:::image{src="assets/212dc628-monotona-salto.svg" alt="Grafico di una funzione crescente con un salto in x = 1" caption="Fig. 4.4 — Funzione crescente con salto in x = 1: il limite sinistro è 1, il limite destro è 2 e il valore f(1) = 1,5 sta in mezzo."}
:::

:::example{id="4.7"}
Sia $f(x)=x$ per $x<1$, $f(1)=\tfrac32$ e $f(x)=x+1$ per $x>1$. La funzione è crescente su $\mathbb{R}$. I limiti unilateri sono

$$\lim_{x\to1^-}f(x)=\sup_{x<1}x=1,\qquad \lim_{x\to1^+}f(x)=\inf_{x>1}(x+1)=2.$$

Vale $1\le f(1)=\tfrac32\le 2$, come previsto dal corollario. Poiché $1\ne2$, in $x=1$ c'è una discontinuità di salto di ampiezza $2-1=1$.
:::

### Errori tipici

:::mistake{id="4.5"}
Credere che il limite di una funzione monotone sia $f(x_0)$. Il teorema riguarda i limiti unilateri, che sono estremi dei valori vicini a $x_0$ e non coincidono necessariamente con $f(x_0)$. Si veda il valore $f(1)=\tfrac32$ nell'esempio.
:::

:::mistake{id="4.6"}
Dimenticare l'ipotesi di monotonia in un intorno del punto. Se $f$ è monotona solo a tratti, il teorema si applica separatamente su ciascun tratto vicino a $x_0$. Per $\sin(1/x)$ vicino a $0$ non si può applicare, e infatti i limiti non esistono.
:::

:::mistake{id="4.7"}
Concludere che una funzione monotona è continua, oppure che il teorema vieti i salti. Il teorema esclude soltanto le discontinuità diverse dal salto.
:::

Per la classificazione generale dei punti di discontinuità si veda [Punti di discontinuità](ref:chapter/5#p3).

## p6 | Algebra dei limiti e forme indeterminate

Dopo aver definito il limite e dimostrato i teoremi di unicità, permanenza del segno e confronto, serve uno strumento per **calcolare** i limiti senza tornare ogni volta alla definizione. Questo strumento è l'algebra dei limiti: se due funzioni hanno limite, anche la loro somma, il prodotto e il quoziente lo hanno, e il limite si ottiene operando sui limiti. Il calcolo ha però dei punti deboli: in alcuni casi i limiti di $f$ e $g$ non bastano a determinare quello di $f+g$, $f\cdot g$ o $f/g$. Sono le **forme indeterminate**.

### Teoremi sull'algebra dei limiti

:::theorem{id="4.9" title="algebra dei limiti"}
Siano $f,g: A\to\mathbb{R}$, con $A\subseteq\mathbb{R}$, e sia $x_0\in\mathbb{R}\cup\{-\infty,+\infty\}$ un punto di accumulazione di $A$. Supponiamo che esistano

$$
\lim_{x\to x_0} f(x)=\ell_1,\qquad \lim_{x\to x_0} g(x)=\ell_2,\qquad \ell_1,\ell_2\in\mathbb{R}^*.
$$

Allora, **purché le operazioni a destra abbiano senso in $\mathbb{R}^*$**, valgono:

:::formula{id="4.7" label="Limite di somma e prodotto"}
$$\lim_{x\to x_0}\big(f(x)+g(x)\big)=\ell_1+\ell_2,\qquad \lim_{x\to x_0}\big(f(x)\cdot g(x)\big)=\ell_1\cdot\ell_2$$
:::

:::formula{id="4.8" label="Limite del quoziente"}
$$\lim_{x\to x_0}\frac{f(x)}{g(x)}=\frac{\ell_1}{\ell_2}\qquad(\ell_2\neq 0)$$
:::

:::

Per il quoziente si richiede inoltre $\ell_2\ne0$. Per $\ell_2=0$ si veda più avanti. La dimostrazione, per $\ell_1,\ell_2$ finiti, si fa con la definizione di limite e la disuguaglianza triangolare. Non la riportiamo, perché il programma non la richiede.

Che cosa significa "avere senso in $\mathbb{R}^*$"? Nei reali estesi si usano le convenzioni seguenti, con $\ell\in\mathbb{R}$:

- $\ell+(\pm\infty)=\pm\infty$, $\ (+\infty)+(+\infty)=+\infty$, $\ (-\infty)+(-\infty)=-\infty$;
- $\ell\cdot(\pm\infty)=\pm\infty$ se $\ell>0$, $\ \mp\infty$ se $\ell<0$; $\ (\pm\infty)\cdot(\pm\infty)$ si calcola con la regola dei segni;
- $\ell/(\pm\infty)=0$ per $\ell\in\mathbb{R}$, e $\pm\infty/\ell=\pm\infty$ (con la regola dei segni) se $\ell\neq0$;
- $\ell/0$ con $\ell\neq0$ vale $\infty$, ma solo con il segno: il limite è $+\infty$ o $-\infty$ se $g\to0$ **con segno costante** (per esempio $g\to0^+$) e il numeratore tende a $\ell\ne0$.

Sono utili anche due fatti sul prodotto con infinitesimi o infiniti: se $f\to0$ e $g$ è limitata allora $f\cdot g\to0$; se $f\to+\infty$ e $\inf g>0$ allora $f\cdot g\to+\infty$.

### Forme indeterminate

Le operazioni che **non** hanno senso in $\mathbb{R}^*$ sono le forme indeterminate:

$$+\infty-\infty,\qquad 0\cdot\infty,\qquad \frac{0}{0},\qquad \frac{\infty}{\infty},\qquad 1^{\infty},\qquad 0^0,\qquad \infty^0.$$

Le ultime tre si ottengono dalle potenze $f^g=e^{g\log f}$ e si riconducono a $0\cdot\infty$.

"Indeterminata" non vuol dire "il limite non esiste". Vuol dire che i soli limiti di $f$ e $g$ non bastano: bisogna studiare le funzioni. Con $x\to+\infty$ si ha infatti:

- $x^2-x\to+\infty-\infty$ e il limite vale $+\infty$;
- $x-x^2$ ha la stessa forma e il limite vale $-\infty$;
- $(x+3)-x$ ha la stessa forma e il limite vale $3$.

:::mistake{id="4.8"}
Scrivere "$\infty-\infty=0$" oppure "$\frac{\infty}{\infty}=1$" oppure "$1^\infty=1$". Sono tutte forme indeterminate, e il loro valore dipende dalle funzioni coinvolte.

Un'altra trappola: $\frac{1}{0}$ **non** è una forma indeterminata, ma bisogna controllare il segno di $g$. Per esempio $\frac1x$ per $x\to0$ non ha limite (i limiti laterali sono $\pm\infty$), mentre $\frac1{x^2}\to+\infty$.
:::

### Funzioni razionali

Per una funzione razionale $\frac{P(x)}{Q(x)}$ si distinguono due casi.

**Caso $x\to\pm\infty$.** Si raccoglie al numeratore e al denominatore la potenza di grado massimo. Se $P$ ha grado $p$ e coefficiente direttivo $a$, e $Q$ ha grado $q$ e coefficiente direttivo $b$, il limite è $a/b$ se $p=q$, è $0$ se $p<q$, ed è $\pm\infty$ se $p>q$, con segno dato dai coefficienti e dal segno di $x^{p-q}$. Questo si basa sul principio di eliminazione dei termini trascurabili, che è trattato in dettaglio in [Infiniti e infinitesimi](ref:chapter/6#p3).

:::example{id="4.8"}
Calcoliamo $\displaystyle\lim_{x\to+\infty}\frac{3x^2-x+1}{2x^2+5}$. È della forma $\frac{\infty}{\infty}$. Raccogliendo $x^2$:

$$
\frac{x^2\left(3-\frac1x+\frac1{x^2}\right)}{x^2\left(2+\frac5{x^2}\right)}=\frac{3-\frac1x+\frac1{x^2}}{2+\frac5{x^2}}\longrightarrow\frac32.
$$

Qui l'ultimo passaggio usa il teorema sull'algebra dei limiti, perché numeratore e denominatore hanno ora limiti finiti con denominatore non nullo.
:::

**Caso $x\to x_0\in\mathbb{R}$.** Se $Q(x_0)\neq0$, il limite è $\frac{P(x_0)}{Q(x_0)}$. Se $P(x_0)=Q(x_0)=0$ (forma $\frac00$) si **scompone** il numeratore e il denominatore, perché entrambi contengono il fattore $(x-x_0)$, e si semplifica.

:::example{id="4.9"}
Calcoliamo $\displaystyle\lim_{x\to1}\frac{x^2-1}{x-1}$. Per $x\neq1$:

$$
\frac{x^2-1}{x-1}=\frac{(x-1)(x+1)}{x-1}=x+1,
$$

quindi il limite vale $1+1=2$. La semplificazione è lecita perché nel limite si considera sempre $x\neq x_0$.
:::

:::example{id="4.10"}
Calcoliamo $\displaystyle\lim_{x\to2}\frac{x+1}{(x-2)^2}$. Il numeratore tende a $3\ne0$ e il denominatore tende a $0$ restando positivo: il limite è $+\infty$. Invece $\displaystyle\lim_{x\to2}\frac{x+1}{x-2}$ non esiste, perché il limite destro è $+\infty$ e il sinistro è $-\infty$.
:::

### Funzioni irrazionali

Con le radici le forme indeterminate si risolvono di solito in due modi.

1. **Razionalizzazione.** Per $\sqrt{a}-\sqrt{b}$ si moltiplica e si divide per $\sqrt a+\sqrt b$, usando $(\sqrt a-\sqrt b)(\sqrt a+\sqrt b)=a-b$.
2. **Raccoglimento del termine dominante** sotto radice, ricordando che $\sqrt{x^2}=|x|$.

:::example{id="4.11"}
Calcoliamo $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+x}-x\right)$, che è della forma $+\infty-\infty$. Razionalizziamo:

$$
\sqrt{x^2+x}-x=\frac{(x^2+x)-x^2}{\sqrt{x^2+x}+x}=\frac{x}{\sqrt{x^2+x}+x}.
$$

Per $x>0$ si ha $\sqrt{x^2+x}=x\sqrt{1+\frac1x}$, quindi

$$
\frac{x}{x\sqrt{1+\frac1x}+x}=\frac{1}{\sqrt{1+\frac1x}+1}\longrightarrow\frac{1}{1+1}=\frac12.
$$

:::

:::example{id="4.12"}
Calcoliamo $\displaystyle\lim_{x\to-\infty}\frac{\sqrt{x^2+1}}{x}$. Per $x<0$ vale $\sqrt{x^2+1}=|x|\sqrt{1+\frac1{x^2}}=-x\sqrt{1+\frac1{x^2}}$. Quindi

$$
\frac{\sqrt{x^2+1}}{x}=-\sqrt{1+\frac1{x^2}}\longrightarrow-1.
$$

:::

:::mistake{id="4.9"}
Scrivere $\sqrt{x^2}=x$ quando $x\to-\infty$. La formula corretta è $\sqrt{x^2}=|x|$, che per $x<0$ vale $-x$. Dimenticarlo cambia il segno del risultato.
:::

### Metodo riassuntivo

Per calcolare un limite:

1. si sostituisce il valore limite e si controlla se compare una forma indeterminata;
2. se non compare, si applica l'algebra dei limiti e si ha il risultato (attenzione ai segni quando il denominatore tende a $0$);
3. se compare, si trasforma l'espressione (scomposizione, razionalizzazione, raccoglimento del termine dominante, termini trascurabili) fino a eliminarla;
4. per altre tecniche si usano i [limiti notevoli](ref:chapter/6#p2) e il [teorema di de l'Hôpital](ref:chapter/7#p5).

:::mistake{id="4.10"}
Calcolare "a pezzi" una forma indeterminata, per esempio sostituire $x\to\infty$ solo in una parte di un'espressione e lasciare il resto. L'algebra dei limiti si applica solo quando **ogni** limite esiste e l'operazione ha senso.
:::

## p7 | Successioni e sottosuccessioni

### Successioni: definizione e comportamento al limite

Una **successione** è un caso particolare di funzione: si tratta di una funzione definita non su un generico sottoinsieme di $\mathbb{R}$, ma sull'insieme dei numeri naturali.

:::formula{id="4.9" label="Definizione di successione"}
$$(a_n)_{n\in\mathbb{N}} \quad\text{è una funzione}\quad a: \mathbb{N} \to \mathbb{R}, \qquad a(n) = a_n$$
:::

Il valore $a_n = a(n)$ si chiama **termine $n$-esimo** della successione. Spesso una successione viene data tramite una formula esplicita (ad esempio $a_n = \frac{1}{n}$ per $n\in\mathbb{N}^+$) oppure tramite una legge ricorsiva, in cui $a_{n+1}$ è espresso in funzione di $a_n$ (e, eventualmente, di qualche termine precedente). Per definire l'esempio su tutta $\mathbb{N}$, occorre assegnare separatamente $a_0$.

Poiché $+\infty$ è l'unico punto di accumulazione di $\mathbb{N}$ in $\mathbb{R}^*$, l'unico limite sensato per una successione è quello per $n \to +\infty$; per questo motivo si scrive semplicemente $\lim_n a_n$ o $a_n \to l$, omettendo l'indicazione $n \to +\infty$.

:::formula{id="4.10" label="Classificazione del limite di una successione"}
$$a_n \to l \in \mathbb{R}^* \quad\Longrightarrow\quad
\begin{cases}
\text{convergente} & \text{se } l \in \mathbb{R} \\
\text{infinitesima} & \text{se } l = 0 \\
\text{divergente positiva} & \text{se } l = +\infty \\
\text{divergente negativa} & \text{se } l = -\infty
\end{cases}$$
:::

Quando una successione non converge né diverge (non ammette limite), si dice che è **oscillante**.

Nello studio delle successioni è utile distinguere tra proprietà che valgono per *quasi tutti* i termini e proprietà che si verificano solo *a tratti*.

:::formula{id="4.11" label="Proprietà definitiva e frequente"}
$$\begin{aligned}
&\text{una proprietà vale \emph{definitivamente} per } (a_n) \iff \exists N \in \mathbb{N} \text{ tale che valga } \forall n \ge N \\
&\text{una proprietà vale \emph{frequentemente} per } (a_n) \iff \forall N \in \mathbb{N}\ \exists n \ge N \text{ per cui vale}
\end{aligned}$$
:::

Queste nozioni permettono di enunciare in modo compatto, ad esempio, la definizione di successione convergente: $a_n \to l$ se e solo se per ogni intorno $I$ di $l$ si ha $a_n \in I$ definitivamente, in perfetta coerenza con la [definizione di limite](ref:chapter/4#p3) già vista per le funzioni.

Tutti i teoremi sui limiti dimostrati per le funzioni — unicità, permanenza del segno, confronto — valgono senza modifiche per le successioni, pensandole come funzioni di dominio $\mathbb{N}$ con $x_0 = +\infty$; non è dunque necessario ridimostrarli (si veda [Teoremi sui limiti](ref:chapter/4#p4)).

### Successioni monotone

Una classe di successioni particolarmente importante, perché il loro comportamento al limite è sempre determinato, è quella delle successioni monotone.

:::formula{id="4.12" label="Successione crescente e decrescente"}
$$\begin{aligned}
(a_n) \text{ è crescente} &\iff a_n \le a_{n+1} \quad \forall n \in \mathbb{N} \\
(a_n) \text{ è decrescente} &\iff a_n \ge a_{n+1} \quad \forall n \in \mathbb{N}
\end{aligned}$$
:::

Se le disuguaglianze sono strette si parla di monotonia in senso stretto.

:::theorem{id="4.10" title="limite delle successioni monotone"}
Sia $(a_n)$ una successione monotona. Allora $(a_n)$ ammette limite (finito o infinito) e

:::formula{id="4.13" label="Limite di una successione monotona"}
$$\lim_{n\to+\infty} a_n =
\begin{cases}
\sup_{n\in\mathbb{N}} a_n & \text{se } (a_n) \text{ è crescente} \\
\inf_{n\in\mathbb{N}} a_n & \text{se } (a_n) \text{ è decrescente}
\end{cases}$$
:::

:::

In particolare, se $(a_n)$ è crescente e superiormente limitata, il limite è finito e coincide con l'estremo superiore dell'insieme dei valori $\{a_n : n \in \mathbb{N}\}$, grazie al [principio dell'estremo superiore](ref:chapter/1#p6); se invece non è limitata superiormente, $a_n \to +\infty$. Il caso decrescente è analogo. Questo risultato è il caso particolare, per $x_0 = +\infty$, del teorema sul limite delle funzioni monotone.

:::example{id="4.13"}
La successione $a_n = \left(1 + \frac{1}{n}\right)^n$, definita per $n\in\mathbb{N}^+$, si dimostra essere crescente e superiormente limitata; per il Teorema 4.10 essa ammette dunque limite finito, che si definisce come il numero $e$:

$$\lim_{n\to+\infty} \left(1+\frac{1}{n}\right)^n = e.$$

:::

Questo limite di successione riguarda soltanto valori agli indici interi e, da solo, non implica i corrispondenti limiti per una variabile reale. Per passare dai limiti notevoli delle successioni a quelli delle funzioni occorrono dimostrazioni specifiche, che si trovano nella sezione [Limiti notevoli](ref:chapter/6#p2).

:::mistake{id="4.11"}
Molti studenti credono che una successione monotona ma non limitata non abbia limite: in realtà il Teorema 4.10 garantisce *sempre* l'esistenza del limite per una successione monotona, eventualmente infinito. Ciò che il teorema non garantisce, in generale, è la finitezza del limite.
:::

### Sottosuccessioni

Data una successione $(a_n)$, si può selezionare un sottoinsieme infinito dei suoi termini, rispettando l'ordine originario: si ottiene così una **sottosuccessione**.

:::formula{id="4.14" label="Sottosuccessione"}
$$\text{Sia } (n_k)_{k\in\mathbb{N}} \text{ strettamente crescente in } \mathbb{N}. \quad (a_{n_k})_{k\in\mathbb{N}} \text{ è detta sottosuccessione di } (a_n)_{n\in\mathbb{N}}.$$
:::

Intuitivamente, una sottosuccessione "scarta" alcuni termini della successione originaria senza alterare l'ordine dei rimanenti; ad esempio $(a_{2k})_k$ è la sottosuccessione dei termini di indice pari.

:::theorem{id="4.11" kind="proposition"}
Se $a_n \to l \in \mathbb{R}^*$, allora ogni sottosuccessione $(a_{n_k})_k$ estratta da $(a_n)$ converge allo stesso limite: $a_{n_k} \to l$.
:::

Questo fatto è lo strumento chiave per dimostrare che una successione **non** ammette limite: basta esibire due sottosuccessioni che convergono a limiti diversi, oppure una sola sottosuccessione che non ha limite.

:::example{id="4.14" title="non esistenza del limite"}
Consideriamo $a_n = (-1)^n$. La sottosuccessione dei termini di indice pari è $a_{2k} = (-1)^{2k} = 1 \to 1$, mentre la sottosuccessione dei termini di indice dispari è $a_{2k+1} = (-1)^{2k+1} = -1 \to -1$. Poiché le due sottosuccessioni convergono a limiti distinti ($1 \ne -1$), per la Proposizione 4.11 la successione $(a_n)$ non può ammettere limite.
:::

Lo stesso principio vale per le funzioni: se $f(x) = \sin(1/x)$ per $x \to 0$, scegliendo $x_n = \frac{1}{2n\pi}$ per $n\in\mathbb{N}^+$ si ottiene $f(x_n) = 0 \to 0$, mentre scegliendo $y_n = \frac{1}{2n\pi + \pi/2}$ per $n\in\mathbb{N}^+$ si ottiene $f(y_n) = 1 \to 1$: dunque $\lim_{x\to 0} \sin(1/x)$ non esiste. Questa equivalenza è garantita dal teorema seguente, che lega limiti di funzione e limiti di successione.

:::theorem{id="4.12" title="caratterizzazione sequenziale del limite"}
Sia $f: \operatorname{dom} f \to \mathbb{R}$ e sia $x_0$ punto di accumulazione di $\operatorname{dom} f$. Allora

:::formula{id="4.15" label="Caratterizzazione sequenziale del limite"}
$$\lim_{x\to x_0} f(x) = l \iff \text{per ogni successione } (x_n) \text{ con } x_n \in \operatorname{dom} f \setminus \{x_0\},\ x_n \to x_0,\ \text{si ha } f(x_n) \to l.$$
:::

:::

In particolare, se si trovano due successioni $x_n \to x_0$ e $y_n \to x_0$ tali che $f(x_n)$ e $f(y_n)$ convergono a limiti diversi, allora $\lim_{x\to x_0} f(x)$ non esiste: è esattamente questa l'idea usata nell'esempio con $\sin(1/x)$.

### Il teorema di Bolzano-Weierstrass

Non ogni successione ammette limite, ma si può sempre dire qualcosa sulle sue sottosuccessioni.

:::theorem{id="4.13" title="estrazione monotona"}
Ogni successione $(a_n)$ a valori reali possiede una sottosuccessione monotona.
:::

:::theorem{id="4.14" title="Bolzano-Weierstrass"}
Ogni successione limitata $(a_n)$ possiede una sottosuccessione convergente.

La dimostrazione combina i due risultati: per il Teorema 4.13 esiste una sottosuccessione $(a_{n_k})$ monotona; essendo $(a_n)$ limitata, anche $(a_{n_k})$ lo è, e per il Teorema 4.10 una successione monotona e limitata converge a un limite finito. $\square$
:::

Il teorema di Bolzano-Weierstrass è utile quando si sa che una successione è limitata e si vuole garantire l'esistenza di una sottosuccessione convergente, senza determinarne il limite. Se l'insieme dei valori della successione è anche infinito, la sua limitatezza garantisce l'esistenza di un punto di accumulazione; un insieme limitato con un solo valore, invece, non ne ha.

:::mistake{id="4.12"}
Il teorema di Bolzano-Weierstrass garantisce l'esistenza di *una* sottosuccessione convergente, non la convergenza della successione intera: una successione limitata può benissimo essere oscillante, come $(-1)^n$, che è limitata ma non converge, pur avendo (ovviamente) sottosuccessioni convergenti (quella dei pari e quella dei dispari).
:::

## p8 | Come viene chiesto all'esame

Questo capitolo è chiesto spesso all'esame. Il tipo più comune è il calcolo dei limiti agli estremi del dominio e degli asintoti, che apre l'esercizio di studio di funzione (il primo esercizio, da 9 punti). Il capitolo compare poi nel secondo esercizio, da circa 5 o 6 punti, come domanda di teoria: un enunciato da ricordare, una dimostrazione breve e qualche limite da calcolare o da discutere. Nel test a risposta multipla ritornano le stesse idee in forma di domande teoriche.

### Limiti agli estremi del dominio e asintoti

**Cosa chiede l'esame.** Il punto (a) dello studio di funzione chiede dominio, simmetrie, limiti agli estremi del dominio e asintoti. Le funzioni sono prodotti di esponenziali e radici, funzioni definite a tratti, composizioni con $\arctan$ o con valori assoluti. I limiti valgono 9 punti insieme al resto dell'esercizio e sono la base per la continuità, la derivabilità e il grafico.

**Metodo.**

1. Determinare il dominio e scrivere gli estremi in cui calcolare i limiti: estremi infiniti, punti esclusi, punti di raccordo se la funzione è definita a tratti. Per i punti esclusi servono i limiti destro e sinistro, come nella [definizione di limite](ref:chapter/4#p3).
2. Sostituire e riconoscere se il limite è determinato oppure è una forma indeterminata, operando nei reali estesi come in [algebra dei limiti](ref:chapter/4#p6).
3. Se c'è una forma indeterminata, raccogliere il termine dominante, razionalizzare oppure ricordare che $\sqrt{x^2}=|x|$, oppure usare i [limiti notevoli](ref:chapter/6#p2) e il confronto tra [infiniti e infinitesimi](ref:chapter/6#p3).
4. Nei limiti con funzioni composte, controllare dove tende l'argomento interno prima di applicare la funzione esterna, come nel [principio di sostituzione](ref:chapter/6#p4).
5. Dedurre gli asintoti: verticali dai limiti infiniti in un punto, orizzontali dai limiti finiti all'infinito, obliqui quando $f(x)/x$ ha limite finito non nullo e $f(x)-mx$ ha limite finito. Poi passare a [continuità](ref:chapter/5#p2) e [studio di funzione](ref:chapter/8#p4).

**Errori tipici.**

- Calcolare solo il limite bilatero in un punto in cui la funzione cambia espressione, o in cui compare $1/x$ in un esponenziale: i limiti laterali vanno controllati separatamente perché possono essere diversi.
- Scrivere $\sqrt{x^2}=x$ invece di $|x|$ quando $x\to-\infty$.
- Dichiarare «forma indeterminata, il limite non esiste» invece di eliminare l'indeterminazione.
- Cercare l'asintoto obliquo senza verificare che $f$ sia un infinito di ordine $1$ rispetto a $x$, oppure dimenticare l'asintoto a $-\infty$ perché si è studiato solo $+\infty$.

**Esempi.**

- Esame del 22 gennaio 2025 - turno 1 - versione 4, esercizio 1: si studia $f(x)=-e^{x/10}\sqrt[5]{x+2}$. Il dominio è tutto $\mathbb{R}$. A $+\infty$ l'esponenziale domina sulla radice, a $-\infty$ l'esponenziale tende a $0$ più velocemente di quanto la radice cresca. Da qui si leggono gli asintoti.
- Esame del 21 giugno 2024 - turno U - versione 1, esercizio 1: la funzione vale $e^{-1/x}x$ per $x>0$ e $0$ per $x\le 0$. I limiti in $0^+$ e a $+\infty$ si ottengono con la sostituzione $t=1/x$ e si discute poi il raccordo in $0$.
- Esame del 25 gennaio 2023 - turno 1, esercizio 1: con $f(x)=\sqrt{x^2+3x}-|x|$ i due limiti agli estremi del dominio si calcolano per razionalizzazione, tenendo conto del segno di $x$ nel valore assoluto.

### Teoremi del confronto e dimostrazioni brevi

**Cosa chiede l'esame.** Nel secondo esercizio si chiede di enunciare il teorema dei carabinieri o un teorema del confronto e di usarlo in una dimostrazione. Tipicamente: una funzione $g$ con $|g(x)|\le |x-x_0|$ è continua in $x_0$; se $|g(x)|\le (x-x_0)^2$ è anche derivabile in $x_0$; oppure se $f\to 0$ e $M$ è la mantissa, allora $f\,M\to 0$. Sono domande da 2 o 3 punti.

**Metodo.**

1. Enunciare il teorema con tutte le ipotesi, per limiti finiti o infiniti, come in [teoremi sui limiti](ref:chapter/4#p4).
2. Individuare la funzione limitata o la disuguaglianza da cui partire. Per $g(x_0)$ si ricava $g(x_0)=0$ dalla disuguaglianza valutata in $x_0$.
3. Costruire le due funzioni che incorniciano l'espressione (per esempio $-|x-x_0|\le g(x)\le |x-x_0|$) e verificare che abbiano lo stesso limite.
4. Tradurre la tesi in un limite: la continuità in $x_0$ come $\lim_{x\to x_0}g(x)=g(x_0)$, la derivabilità come limite del rapporto incrementale $\dfrac{g(x)-g(x_0)}{x-x_0}$, che si maggiora in modulo con $|x-x_0|$. Si veda [derivata e retta tangente](ref:chapter/7#p2).
5. Se la disuguaglianza vale solo definitivamente, scriverlo: il teorema richiede che valga in un intorno del punto.

**Errori tipici.**

- Applicare il confronto con un solo lato per un limite finito: servono due funzioni con lo stesso limite. Un solo lato basta soltanto per i limiti infiniti.
- Dimenticare il valore assoluto, e quindi i due lati della disuguaglianza.
- Per la derivabilità, calcolare il limite di $g(x)$ invece di quello del rapporto incrementale.
- Confondere il confronto tra funzioni con la conservazione di una disuguaglianza *stretta* al limite: al limite la disuguaglianza diventa debole.

**Esempi.**

- Esame del 22 gennaio 2025 - turno 1 - versione 1, esercizio 2: enunciato dei carabinieri, poi continuità e derivabilità di $g$ in $x=-1$ a partire da $|g(x)|\le|x+1|$ e $|g(x)|\le(x+1)^2$; si applicano i punti 2-4 del metodo.
- Esame del 31 gennaio 2018 - Io turno, esercizio 2A: si enuncia un teorema del confronto con limite finito e si mostra che $f(x)M(x)\to 0$ quando $f\to0$, perché $0\le M(x)<1$ e quindi $|f M|\le |f|$.
- Esame del 23 giugno 2016 - Io turno, esercizio 2: si chiede di riconoscere quale teorema permette di calcolare $\lim b_n$ se $a_n\le b_n\le c_n$ e i limiti estremi coincidono, di enunciarlo e di usarlo per successioni con $\cos n\pi$ al numeratore.

### Non esistenza del limite e funzioni limitate

**Cosa chiede l'esame.** Si chiede di dimostrare che un limite non esiste, tipicamente per $M(kx)$ con $M$ la mantissa, oppure di calcolare, se esistono, limiti in cui compare una funzione limitata moltiplicata o sommata a una funzione che tende all'infinito. La stessa idea ritorna nella domanda teorica sul comportamento di $f+g$, $fg$, $f/g$ quando $f$ è limitata e $g\to+\infty$.

**Metodo.**

1. Capire se la parte limitata è davvero irrilevante. Se somma o prodotto con una funzione divergente la domina, si usa il confronto: per esempio $x^6M(2x)+\sqrt[3]{x}\ge\sqrt[3]{x}$ perché $M\ge0$, e il secondo membro tende a $+\infty$.
2. Se la funzione limitata oscilla e moltiplica un termine che non tende a $0$, cercare due successioni $x_n\to\pm\infty$ lungo le quali i valori sono diversi. Per $M(2x)$ bastano $x_n=n/2$ e $x_n'=n/2+1/4$, che danno $0$ e $1/2$.
3. Concludere con la [caratterizzazione sequenziale e le sottosuccessioni](ref:chapter/4#p7): due successioni con limiti diversi escludono l'esistenza del limite, per l'unicità.
4. Per i quozienti, raccogliere il termine dominante e ridursi a un fattore con limite e uno limitato che oscilla, come in [algebra dei limiti](ref:chapter/4#p6).
5. Ricordare le proprietà della mantissa nella sezione sulle [funzioni particolari](ref:chapter/3#p4): $0\le M<1$ e periodicità $1$.

**Errori tipici.**

- Dire che una funzione limitata che oscilla «tende a zero» perché ha un limite medio.
- Concludere che $\dfrac{x(\sin x-2)}{x-2}$ ha limite perché $x/(x-2)\to1$: il fattore $\sin x-2$ oscilla tra $-3$ e $-1$, quindi non c'è limite.
- Scegliere due successioni lungo le quali i valori della funzione hanno lo stesso limite, oppure scegliere argomenti che non tendono al punto richiesto.
- Usare il confronto con una funzione che ha il limite giusto ma che non maggiora o minora davvero.

**Esempi.**

- Esame del 22 gennaio 2025 - turno 2 - versione 1, esercizio 2: dopo la definizione di funzione periodica, si dimostra con due successioni che $\lim_{x\to+\infty}M(2x)$ non esiste e si calcolano due limiti, uno con confronto e uno con la funzione oscillante.
- Esame del 9 febbraio 2021, esercizio 2: con $f$ limitata e $g\to+\infty$ si discute l'esistenza dei limiti di somma, prodotto e quoziente. La somma tende a $+\infty$, il quoziente a $0$, il prodotto può non avere limite.
- Esame del 31 gennaio 2018 - Io turno, esercizio 2B: si mostra che $f+M\to+\infty$ se $f\to+\infty$, poi si calcolano due limiti con $M(2^x)$ a $\pm\infty$; la mantissa si controlla separatamente nei due casi.

### Monotonia, successioni e limiti

**Cosa chiede l'esame.** Domande su funzioni o successioni monotone: dare la definizione di funzione crescente, studiare la monotonia di una composizione, dimostrare che un limite unilatero non può essere $+\infty$ o che $\lim_{x\to1^-}f(x)\le f(1)$ per $f$ crescente, studiare la monotonia di una successione come $\arctan\frac{2n+3}{n+1}$ e determinarne estremo inferiore e superiore.

**Metodo.**

1. Scrivere la definizione di monotonia e usarla sulle disuguaglianze, come in [limiti di funzioni monotone](ref:chapter/4#p5).
2. Per una funzione crescente, il limite destro e il limite sinistro in un punto sono rispettivamente estremo inferiore ed estremo superiore dei valori dal lato corrispondente. Questo dà subito $l_-\le f(x_0)\le l_+$.
3. Fissare $c\in\rbrack 3,5\lbrack $. Per $3<x<c$, la monotonia dà $f(x)\le f(c)$, quindi il limite in $3^+$ non può essere $+\infty$.
4. Per una successione, studiare il segno di $a_{n+1}-a_n$ oppure comporre funzioni monotone, e applicare il teorema sul limite delle [successioni monotone](ref:chapter/4#p7). Una successione limitata non ha per forza limite se non è monotona.
5. Per estremo inferiore e superiore dell'insieme dei valori, confrontare il primo termine con il limite.

**Errori tipici.**

- Invertire il verso della monotonia in una composizione: $g\circ f$ con $f$ crescente e $g$ decrescente è decrescente.
- Dire che una successione limitata ha limite, o che un limite unilatero coincide con il valore della funzione nel punto.
- Scambiare estremo e massimo: l'estremo inferiore di $\{a_n\}$ è un minimo solo se viene assunto.
- Dimostrare con un solo esempio un'affermazione che richiede una dimostrazione generale.

**Esempi.**

- Esame del 13 febbraio 2018, esercizio 2: definizione di funzione crescente, monotonia di $g\circ f$ e dimostrazione che $\lim_{x\to3^+}f(x)\neq+\infty$ se $f$ è crescente su $\rbrack 3,5\lbrack $.
- Esame del 28 gennaio 2016 - IIIo turno, esercizio 2: un controesempio per una funzione decrescente e positiva su $\rbrack 0,1\lbrack $ con limite nullo in $1^-$, poi la dimostrazione di $\lim_{x\to1^-}f(x)\le f(1)$ per $f$ crescente e la discussione di una variante.
- Esame del 30 gennaio 2019 - Io turno, esercizio 2A: definizione di estremo inferiore, monotonia di $a_n=\arctan\frac{2n+3}{n+1}$ e determinazione di minimo ed estremo dell'insieme dei valori.

Una definizione di tipo diverso compare più raramente: l'asintoto obliquo, la relazione di $o$-piccolo con la sua conseguenza sugli esponenziali, o l'ordine di infinitesimo di una successione. Basta la definizione precisa, accompagnata da un controesempio se l'affermazione proposta è falsa.

Le versioni di uno stesso esame cambiano soprattutto segni e costanti: $M(2x)$, $M(3x)$, $M(4x)$, $\sin$ o $\cos$, $x\pm2$. Conviene quindi imparare il metodo di ogni tipo, soprattutto la scelta delle due successioni e l'uso del confronto, e non memorizzare le singole funzioni.

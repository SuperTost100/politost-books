---
chapter: 1
title: Numeri reali
---

## p1 | Introduzione

I numeri reali costituiscono il terreno su cui si edifica tutta l'analisi matematica: limiti, continuità, derivate e integrali trovano senso solo grazie alla struttura particolare di $\mathbb{R}$, che va ben oltre quella di $\mathbb{Q}$. Questo capitolo costruisce gli strumenti concettuali e tecnici indispensabili per affrontare con rigore ogni argomento successivo del corso.

Non sono richieste conoscenze pregresse specifiche: il capitolo parte dagli insiemi numerici di base, assumendo soltanto familiarità con le operazioni aritmetiche elementari e con la logica delle proposizioni, utile per comprendere le dimostrazioni per casi legate al valore assoluto.

Al termine del percorso lo studente saprà collocare correttamente $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$ e $\mathbb{C}$ nella loro gerarchia, manipolare intervalli e disuguaglianze con il valore assoluto. Soprattutto, acquisirà la capacità di determinare maggioranti, minoranti, estremo superiore e inferiore di un sottoinsieme di $\mathbb{R}$, distinguendoli con precisione da massimo e minimo.

Il punto culminante è il principio dell'estremo superiore, conseguenza dell'assioma di completezza: una proprietà che distingue profondamente $\mathbb{R}$ da $\mathbb{Q}$ e che sarà il fondamento invocato più avanti per dimostrare teoremi centrali come l'esistenza degli zeri, il teorema di Weierstrass e la convergenza delle successioni monotone limitate.

## p2 | Insiemi, operazioni sugli insiemi e simboli logici

Tutto il corso di Analisi 1 è scritto nel linguaggio degli insiemi e della logica: domini, immagini, intervalli, estremi e limiti si definiscono con questi strumenti. Questa sezione fissa le operazioni e i simboli che useremo ovunque.

### Insiemi e operazioni

Un **insieme** è una collezione di oggetti, detti **elementi**. Si scrive $x\in A$ se $x$ appartiene ad $A$, e $x\notin A$ altrimenti. Un insieme si descrive elencando gli elementi, come in $\{1,2,3\}$, oppure con una proprietà, come in $\{x\in\mathbb{R} : x^2<4\}$, che si legge "l'insieme degli $x$ reali tali che $x^2<4$". L'insieme senza elementi è l'**insieme vuoto** $\emptyset$.

:::definition{id="1.1" title="inclusione"}
$A\subseteq B$ se e solo se ogni elemento di $A$ appartiene a $B$, cioè $\forall x\in A,\ x\in B$. Si scrive $A\subset B$ se l'inclusione è stretta, cioè $A\subseteq B$ e $A\neq B$. Due insiemi sono uguali se e solo se $A\subseteq B$ e $B\subseteq A$.
:::

:::definition{id="1.2" title="operazioni"}
Siano $A,B$ sottoinsiemi di un insieme ambiente $X$.

- **Unione**: $A\cup B=\{x : x\in A \text{ oppure } x\in B\}$.
- **Intersezione**: $A\cap B=\{x : x\in A \text{ e } x\in B\}$. Se $A\cap B=\emptyset$ gli insiemi si dicono disgiunti.
- **Differenza**: $A\setminus B=\{x : x\in A \text{ e } x\notin B\}$.
- **Complementare**: $A^c=X\setminus A$, cioè gli elementi dell'ambiente che non stanno in $A$.
:::

Il "oppure" della matematica è **inclusivo**: $x\in A\cup B$ vale anche se $x$ sta in entrambi.

:::theorem{id="1.1" kind="proposition" title="leggi di De Morgan"}
Per $A,B\subseteq X$:

:::formula{id="1.1" label="Leggi di De Morgan"}
$$(A\cup B)^c=A^c\cap B^c,\qquad (A\cap B)^c=A^c\cup B^c$$
:::

:::

Si ricordano così: il complementare scambia unione e intersezione.

:::example{id="1.1"}
Siano $A=\lbrack 0,1\rbrack \cup\{2\}$ e $B=\lbrack 1,3\lbrack $ in $X=\mathbb{R}$. Allora:

- $A\cup B=\lbrack 0,3\lbrack $, perché $2\in\lbrack 1,3\lbrack $ e quindi $\{2\}$ è già contenuto in $B$;
- $A\cap B=\{1,2\}$, perché $1$ è l'unico punto di $\lbrack 0,1\rbrack $ comune a $B$ e $2\in B$;
- $A\setminus B=\lbrack 0,1\lbrack $;
- $B\setminus A=\rbrack 1,2\lbrack \,\cup\,\rbrack 2,3\lbrack $;
- $A^c=\rbrack -\infty,0\lbrack \,\cup\,\rbrack 1,2\lbrack \,\cup\,\rbrack 2,+\infty\lbrack $.

Verifica di De Morgan: $(A\cap B)^c=\mathbb{R}\setminus\{1,2\}$. Anche $A^c\cup B^c=A^c\cup\left(\rbrack -\infty,1\lbrack \,\cup\,\lbrack 3,+\infty\lbrack \right)$ dà $\mathbb{R}\setminus\{1,2\}$: infatti $1\in B$ e quindi $1\notin B^c$; inoltre $1\notin A^c$, perciò $1$ non appartiene all’unione. Analogamente, $2\in A$ e $2\in B$, quindi $2\notin A^c$ e $2\notin B^c$; pertanto $2$ non appartiene all’unione. □
:::

### Quantificatori e connettivi

Un **enunciato** è una frase che è vera o falsa. I **connettivi** li combinano:

- $\neg P$ ("non $P$"): vero se e solo se $P$ è falso;
- $P\wedge Q$ ("$P$ e $Q$"): vero se e solo se lo sono entrambi;
- $P\vee Q$ ("$P$ o $Q$"): vero se almeno uno dei due è vero;
- $P\Rightarrow Q$ ("se $P$ allora $Q$"): falso solo quando $P$ è vero e $Q$ è falso;
- $P\Leftrightarrow Q$ ("$P$ se e solo se $Q$"): vero quando $P$ e $Q$ hanno lo stesso valore di verità.

Un enunciato $P(x)$ che dipende da una variabile si trasforma in un enunciato con i **quantificatori**:

- $\forall x\in A,\ P(x)$ ("per ogni $x$ in $A$, $P(x)$"): $P$ vale per tutti gli elementi di $A$;
- $\exists x\in A : P(x)$ ("esiste $x$ in $A$ tale che $P(x)$"): $P$ vale per almeno un elemento di $A$;
- $\exists!\,x\in A : P(x)$: esiste uno e un solo $x$.

:::example{id="1.2"}
"$A$ è limitato superiormente" si scrive $\exists M\in\mathbb{R} : \forall x\in A,\ x\le M$.
:::

### Negazione degli enunciati

La negazione scambia i quantificatori e nega la proprietà:

:::formula{id="1.2" label="Negazione dei quantificatori"}
$$\neg\left(\forall x\in A,\ P(x)\right)\iff \exists x\in A : \neg P(x),\qquad \neg\left(\exists x\in A : P(x)\right)\iff \forall x\in A,\ \neg P(x)$$
:::

Inoltre $\neg(P\wedge Q)\iff(\neg P)\vee(\neg Q)$ e $\neg(P\vee Q)\iff(\neg P)\wedge(\neg Q)$, che sono le leggi di De Morgan in versione logica. Ne segue che "$A$ è illimitato" significa "non limitato inferiormente o non limitato superiormente".

:::example{id="1.3"}
Neghiamo "$A$ è limitato superiormente":

$$
\neg\left(\exists M\in\mathbb{R} : \forall x\in A,\ x\le M\right)\iff \forall M\in\mathbb{R},\ \exists x\in A : x>M.
$$

Passo 1: $\exists$ diventa $\forall$. Passo 2: $\forall x$ diventa $\exists x$. Passo 3: $x\le M$ diventa $x>M$. Dunque $A$ è illimitato superiormente se e solo se per ogni $M$ si trova un elemento di $A$ più grande di $M$.
:::

:::mistake{id="1.1"}
Scambiare l'ordine dei quantificatori. "$\forall x\,\exists y : y>x$" è vera in $\mathbb{R}$ (basta $y=x+1$), mentre "$\exists y : \forall x,\ y>x$" è falsa, perché afferma l'esistenza di un numero maggiore di ogni numero, anche di sé stesso.
:::

:::mistake{id="1.2"}
Negare $x\le M$ scrivendo $x\ge M$: la negazione corretta è $x>M$. Allo stesso modo la negazione di $P\Rightarrow Q$ è $P\wedge\neg Q$, non $\neg P\Rightarrow\neg Q$.
:::

:::remark{id="1.1"}
Nelle definizioni il "se e solo se" ($\Leftrightarrow$) significa che la proprietà definita e la condizione data sono equivalenti. Per un'implicazione $P\Rightarrow Q$ si dice che $P$ è condizione sufficiente per $Q$, e $Q$ condizione necessaria per $P$. Questi simboli saranno usati nelle sezioni su [insiemi numerici](ref:chapter/1#p3) e [estremi](ref:chapter/1#p5).
:::

## p3 | Insiemi numerici e intervalli

### Gli insiemi numerici

Lo studio dell'Analisi Matematica si fonda su una catena di insiemi numerici, ciascuno costruito per risolvere i limiti del precedente. Vale la gerarchia di inclusione

$$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C},$$

"dai numeri naturali fino ai numeri complessi".

- $\mathbb{N} = \{0, 1, 2, 3, \dots\}$ è l'insieme dei **numeri naturali**; si scrive $\mathbb{N}^+ = \mathbb{N} \setminus \{0\}$ per escludere lo zero. In $\mathbb{N}$ non si può sempre sottrarre.
- $\mathbb{Z}$ è l'insieme dei **numeri interi**, che aggiunge a $\mathbb{N}$ gli opposti; in $\mathbb{Z}$ la sottrazione è sempre definita, ma non la divisione.
- $\mathbb{Q}$ è l'insieme dei **numeri razionali**, cioè dei rapporti $\frac{p}{q}$ con $p \in \mathbb{Z}$, $q \in \mathbb{Z} \setminus \{0\}$; in $\mathbb{Q}$ si possono eseguire le quattro operazioni (tranne la divisione per zero), ma non tutte le equazioni algebriche hanno soluzione razionale: ad esempio non esiste $x \in \mathbb{Q}$ tale che $x^2 = 2$.
- $\mathbb{R}$ è l'insieme dei **numeri reali**, che completa $\mathbb{Q}$ aggiungendo i numeri irrazionali. È proprio questa completezza, formalizzata dal principio dell'estremo superiore, a rendere $\mathbb{R}$ l'ambiente naturale dell'Analisi; se ne parlerà in dettaglio in [Principio dell'estremo superiore](ref:chapter/1#p6).
- $\mathbb{C}$ è l'insieme dei **numeri complessi**, della forma $z = a + ib$ con $a, b \in \mathbb{R}$; i numeri reali sono il caso particolare $z = a + i0$. I numeri complessi saranno trattati a partire da [Forma algebrica e operazioni](ref:chapter/2#p2).

Una proprietà fondamentale che lega $\mathbb{Q}$ a $\mathbb{R}$ è la densità.

:::definition{id="1.3"}
Un sottoinsieme $A \subseteq \mathbb{R}$ si dice denso in $\mathbb{R}$ se e solo se ogni intervallo aperto non vuoto contiene almeno un punto di $A$.
:::

L'insieme $\mathbb{Q}$ è denso in $\mathbb{R}$: qualsiasi numero reale può essere approssimato quanto si vuole da un numero razionale, troncandone opportunamente le cifre decimali e controllando così l'errore commesso. Questa proprietà, pur rendendo $\mathbb{Q}$ "fitto" sulla retta reale, non basta a garantire la completezza: tra due razionali possono "mancare" numeri reali (come $\sqrt{2}$), ed è questo il motivo per cui il principio dell'estremo superiore vale in $\mathbb{R}$ ma non in $\mathbb{Q}$, come si vedrà più avanti.

:::mistake{id="1.3"}
Confondere la densità di $\mathbb{Q}$ in $\mathbb{R}$ con l'uguaglianza $\mathbb{Q} = \mathbb{R}$: $\mathbb{Q}$ è denso ma è un sottoinsieme proprio e "più piccolo" (numerabile) di $\mathbb{R}$.
:::

### Intervalli di $\mathbb{R}$

:::definition{id="1.4"}
Un sottoinsieme $I \subseteq \mathbb{R}$ si dice intervallo se e solo se per ogni $a, b \in I$ con $a < b$ si ha

$$
\{x \in \mathbb{R} : a \le x \le b\} \subseteq I,
$$

cioè $I$ "non ha buchi".
:::

In questo libro gli intervalli si indicano sempre con parentesi quadre, mai con la notazione $(a,b)$ usata in altri testi:

- $\lbrack a, b\rbrack  = \{x \in \mathbb{R} : a \le x \le b\}$, intervallo **chiuso**;
- $\rbrack a, b\lbrack  = \{x \in \mathbb{R} : a < x < b\}$, intervallo **aperto**;
- $\lbrack a, b\lbrack  = \{x \in \mathbb{R} : a \le x < b\}$ e $\rbrack a, b\rbrack  = \{x \in \mathbb{R} : a < x \le b\}$, intervalli **semiaperti**.

Gli estremi $a$ e $b$ sono detti rispettivamente estremo sinistro ed estremo destro dell'intervallo; se $a = b$ l'intervallo chiuso $\lbrack a,a\rbrack $ si riduce al singoletto $\{a\}$, mentre gli altri tipi sono vuoti.

Un intervallo può anche essere **illimitato** su uno o entrambi i lati, usando i simboli $-\infty$ e $+\infty$ (che non sono numeri reali, ma elementi di $\mathbb{R}^* = \mathbb{R} \cup \{-\infty, +\infty\}$):

- $\lbrack a, +\infty\lbrack  = \{x \in \mathbb{R} : x \ge a\}$;
- $\rbrack a, +\infty\lbrack  = \{x \in \mathbb{R} : x > a\}$;
- $\rbrack -\infty, b\rbrack  = \{x \in \mathbb{R} : x \le b\}$;
- $\rbrack -\infty, b\lbrack  = \{x \in \mathbb{R} : x < b\}$;
- $\rbrack -\infty, +\infty\lbrack  = \mathbb{R}$.

Accanto agli intervalli illimitati, conviene ricordare la nozione generale di sottoinsieme limitato: $A \subseteq \mathbb{R}$, $A \ne \emptyset$, è limitato superiormente se esiste $M \in \mathbb{R}$ tale che $x \le M$ per ogni $x \in A$, ed è limitato inferiormente se esiste $m \in \mathbb{R}$ tale che $x \ge m$ per ogni $x \in A$; $A$ è limitato se lo è in entrambi i sensi, e illimitato altrimenti. Ad esempio $ \lbrack 2, +\infty\lbrack  $ è illimitato superiormente: per ogni $M \in \mathbb{R}$ esiste sempre un elemento di $\lbrack 2,+\infty\lbrack $ maggiore di $M$. Questi concetti verranno approfonditi, insieme a maggioranti, minoranti, massimo, minimo, estremo superiore ed estremo inferiore, nella sezione [Maggioranti, minoranti ed estremi](ref:chapter/1#p5).

:::example{id="1.4"}
Scriviamo come intervallo l'insieme delle soluzioni di $1 \le x < 5$: si tratta di $\lbrack 1, 5\lbrack $, limitato, chiuso a sinistra e aperto a destra, con $\min = 1$ ma privo di massimo (il punto $5$ non è incluso).
:::

:::mistake{id="1.4"}
Scrivere $\lbrack 1, 5)$ o $(1, 5\rbrack $ mescolando parentesi tonde e quadre: in questo testo la semiapertura si indica sempre spostando la parentesi quadra dal lato chiuso verso l'esterno, cioè $\lbrack 1, 5\lbrack $ e $\rbrack 1, 5\rbrack $, mai con parentesi tonde.
:::

## p4 | Valore assoluto

Il valore assoluto (o modulo) di un numero reale misura la sua distanza dall'origine, indipendentemente dal segno. Compare nella definizione degli intorni, dei limiti e della continuità, nello studio della derivabilità della funzione $f(x)=|x|$ e nella stima degli integrali.

### Definizione e proprietà fondamentali

:::definition{id="1.5"}
Sia $x \in \mathbb{R}$. Si chiama **valore assoluto** (o modulo) di $x$ il numero

$$|x| = \begin{cases} x & \text{se } x \ge 0 \\ -x & \text{se } x < 0 \end{cases}$$

:::

Dalla definizione segue che $|x| \ge 0$ per ogni $x \in \mathbb{R}$, che $|x|=0$ se e solo se $x=0$ e che $|-x|=|x|$. Geometricamente, $|x|$ è la distanza di $x$ dall'origine sulla retta reale; più in generale, $|x-y|$ è la distanza tra $x$ e $y$. Un **intorno** di centro $x_0$ e raggio $r>0$ è l'intervallo aperto $I_r(x_0)=(x_0-r,x_0+r)=\{x\in\mathbb{R}:|x-x_0|<r\}$.

Nella definizione di limite $\lim_{x\to x_0}f(x)=\ell$, quando $x$ si avvicina a $x_0$ nel dominio di $f$ con $x\ne x_0$, si richiede che $|f(x)-\ell|<\varepsilon$ per $|x-x_0|<\delta$; il valore $f(x_0)$ potrebbe non essere definito. Per la continuità in $x_0$, invece, $f(x_0)$ è definito e si richiede $|f(x)-f(x_0)|<\varepsilon$ per $|x-x_0|<\delta$.

Valgono inoltre le seguenti proprietà algebriche, che si verificano distinguendo i casi di segno:

- $|x \cdot y| = |x| \cdot |y|$ per ogni $x, y \in \mathbb{R}$;
- $\left| \dfrac{x}{y} \right| = \dfrac{|x|}{|y|}$ per ogni $x \in \mathbb{R}$, $y \ne 0$;
- $|x|^2 = x^2$, da cui $|x| = \sqrt{x^2}$;
- $-|x| \le x \le |x|$ per ogni $x \in \mathbb{R}$.

Per i numeri complessi restano valide le proprietà del modulo del prodotto e del quoziente. Se $z=a+ib$, il quadrato del modulo è $|z|^2=a^2+b^2=z\bar z$; in generale non è uguale a $z^2$. La disuguaglianza $-|x|\le x\le |x|$ riguarda i numeri reali, perché i numeri complessi non sono ordinati in questo modo.

### La disuguaglianza triangolare

Il risultato più importante riguardante il valore assoluto è la disuguaglianza triangolare, che useremo per stimare somme e differenze.

:::theorem{id="1.2" title="disuguaglianza triangolare"}
Per ogni $x, y \in \mathbb{R}$ si ha

:::formula{id="1.3" label="Disuguaglianza triangolare"}
$$|x + y| \le |x| + |y|$$
:::

:::

:::proof
Dalla proprietà $-|x| \le x \le |x|$ e $-|y| \le y \le |y|$, sommando membro a membro si ottiene

$$-(|x|+|y|) \le x+y \le |x|+|y|,$$

dalle quali segue $|x+y| \le |x|+|y|$, poiché per ogni $a \ge 0$ si ha $|t| \le a \iff -a \le t \le a$. $\square$
:::

Applicando il teorema a $x = a-b$ e $y = b$ si ottiene $|a| \le |a-b| + |b|$, cioè $|a|-|b| \le |a-b|$; scambiando $a$ e $b$ si ha anche $|b|-|a| \le |b-a| = |a-b|$. Combinando le due disuguaglianze si ottiene la forma inversa della disuguaglianza triangolare:

:::formula{id="1.4" label="Disuguaglianza triangolare inversa"}
$$\big||x|-|y|\big| \le |x-y|$$
:::

valida per ogni $x, y \in \mathbb{R}$. Una conseguenza utile nel calcolo degli integrali è che, se $a\le b$ e $f$ è integrabile su $\lbrack a,b\rbrack $, allora $\left|\int_a^b f(x)\,dx\right|\le\int_a^b|f(x)|\,dx$. Il risultato sarà ripreso nel capitolo sugli integrali.

### Equazioni e disequazioni con valore assoluto

Per risolvere equazioni e disequazioni in cui compare uno o più valori assoluti, il metodo generale consiste nell'eliminare il modulo distinguendo i casi secondo il segno dell'argomento, oppure usando le seguenti equivalenze, valide per $a \ge 0$:

$$|f(x)| = a \iff f(x) = a \ \text{ oppure } \ f(x) = -a,$$

$$|f(x)| < a \iff -a < f(x) < a, \qquad |f(x)| > a \iff f(x) < -a \ \text{ oppure } \ f(x) > a.$$

Se al secondo membro compare un'espressione $g(x)$ il cui segno non è noto, occorre distinguere i casi:

- $|f(x)|=g(x)$ richiede $g(x)\ge 0$; sotto questa condizione equivale a $f(x)=g(x)$ oppure $f(x)=-g(x)$.
- $|f(x)|<g(x)$ richiede $g(x)>0$ e allora equivale a $-g(x)<f(x)<g(x)$. Per $|f(x)|\le g(x)$ è necessario $g(x)\ge 0$ e vale l'equivalenza con $-g(x)\le f(x)\le g(x)$.
- $|f(x)|>g(x)$ è sempre vera dove $g(x)<0$; dove $g(x)\ge 0$ equivale a $f(x)<-g(x)$ oppure $f(x)>g(x)$. Analogamente, $|f(x)|\ge g(x)$ è sempre vera dove $g(x)\le 0$; dove $g(x)>0$ equivale a $f(x)\le-g(x)$ oppure $f(x)\ge g(x)$.

:::example{id="1.5"}
Risolviamo la disequazione

$$|2x - 1| \le x + 2.$$

Il membro di sinistra è sempre $\ge 0$, quindi è necessario che $x + 2 \ge 0$, cioè $x \ge -2$. Sotto questa condizione la disequazione equivale al sistema

$$-(x+2) \le 2x-1 \le x+2,$$

che si scompone in due disequazioni:

$$2x - 1 \le x+2 \implies x \le 3,$$

$$2x-1 \ge -(x+2) \implies 3x \ge -1 \implies x \ge -\tfrac{1}{3}.$$

Mettendo insieme le condizioni $x \ge -2$, $x \le 3$ e $x \ge -\tfrac{1}{3}$, l'insieme delle soluzioni è

$$S = \left[-\tfrac{1}{3}, 3\right].$$

:::

:::example{id="1.6"}
Risolviamo ora l'equazione con due valori assoluti

$$|x-1| - |x+2| = 1.$$

I punti in cui gli argomenti si annullano sono $x=1$ e $x=-2$; distinguiamo quindi tre intervalli.

Per $x < -2$: $|x-1| = 1-x$, $|x+2| = -x-2$, e l'equazione diventa $(1-x) - (-x-2) = 3$, che non è mai uguale a $1$: nessuna soluzione in questo intervallo.

Per $-2 \le x < 1$: $|x-1| = 1-x$, $|x+2| = x+2$, e l'equazione diventa $(1-x)-(x+2) = -2x-1 = 1$, da cui $x = -1$, che appartiene all'intervallo considerato.

Per $x \ge 1$: $|x-1| = x-1$, $|x+2| = x+2$, e l'equazione diventa $(x-1)-(x+2) = -3$, mai uguale a $1$: nessuna soluzione.

Quindi l'unica soluzione è $x = -1$.
:::

La funzione $f(x) = |x|$, in particolare, non è derivabile nell'origine: i limiti del rapporto incrementale da destra e da sinistra valgono rispettivamente $1$ e $-1$, finiti ma diversi, e $x=0$ è quindi un punto angoloso, come vedremo nel capitolo sulla derivabilità.

:::image{src="assets/122916aa-grafico-valore-assoluto.svg" alt="Grafico della funzione valore assoluto con punto angoloso nell'origine" caption="Fig. 1.1 — Grafico di f(x) = |x|: le due semirette formano un punto angoloso in x = 0"}
:::

### Errori tipici

:::mistake{id="1.5"}
Scrivere $\sqrt{x^2} = x$ senza condizioni: in realtà $\sqrt{x^2} = |x|$, e l'uguaglianza $\sqrt{x^2}=x$ vale solo se $x \ge 0$.
:::

:::mistake{id="1.6"}
Risolvere $|f(x)|<g(x)$ senza imporre $g(x)>0$, oppure elevare al quadrato prima di controllare il segno di $g(x)$. Se $g(x)\le 0$, la disequazione stretta è falsa; elevarla al quadrato senza questa verifica può introdurre soluzioni spurie.
:::

:::mistake{id="1.7"}
Semplificare $|a+b|$ come $|a|+|b|$: la disuguaglianza triangolare è in generale stretta, e l'uguaglianza $|a+b|=|a|+|b|$ vale se e solo se $a$ e $b$ hanno lo stesso segno (o uno dei due è nullo). Un uso corretto e consapevole di moduli e radici, insieme alle loro proprietà fondamentali, è uno dei requisiti di base richiesti nella prova scritta.
:::

## p5 | Maggioranti, minoranti ed estremi

Dato un sottoinsieme $A \subseteq \mathbb{R}$, una delle prime domande che ci si pone è se i suoi elementi possano crescere o decrescere indefinitamente, oppure se restino confinati entro certi limiti. Questa sezione formalizza l'idea di insieme limitato e introduce gli strumenti — maggioranti, minoranti, massimo, minimo, estremo superiore ed estremo inferiore — che permettono di descrivere con precisione il comportamento "ai bordi" di un insieme di numeri reali.

### Insiemi limitati, maggioranti e minoranti

Sia $A \subseteq \mathbb{R}$, $A \neq \varnothing$.

:::definition{id="1.6"}
$A$ si dice **limitato superiormente** se $\exists M \in \mathbb{R}$ tale che $\forall x \in A$ si ha $x \leq M$. Ogni numero $M$ con questa proprietà si chiama **maggiorante** di $A$.
:::

:::definition{id="1.7"}
$A$ si dice **limitato inferiormente** se $\exists m \in \mathbb{R}$ tale che $\forall x \in A$ si ha $x \geq m$. Ogni numero $m$ con questa proprietà si chiama **minorante** di $A$.
:::

:::definition{id="1.8"}
$A$ si dice **limitato** se è limitato sia superiormente che inferiormente, cioè se esistono $m, M \in \mathbb{R}$ tali che $m \leq x \leq M$ per ogni $x \in A$.
:::

Un insieme che non è limitato si dice **illimitato**. Attenzione: basta che l'insieme sia illimitato da un solo lato (superiormente oppure inferiormente) per dire che è illimitato nel suo complesso; non è necessario che lo sia da entrambi i lati.

Se $A$ non è limitato superiormente, nessun numero reale può fare da maggiorante: per ogni $M \in \mathbb{R}$ esiste sempre qualche $x \in A$ con $x > M$. In questo caso si scrive convenzionalmente $\sup A = +\infty$. Analogamente, se $A$ non è limitato inferiormente si scrive $\inf A = -\infty$.

È importante osservare che un maggiorante (o un minorante) di $A$ non deve necessariamente appartenere ad $A$, e di solito non è unico. Ad esempio, se $A = \lbrack 0,1\rbrack  \cup \{2\}$, sia $M = 2$ sia $M = 250$ sono maggioranti di $A$: infatti ogni elemento di $A$ è $\leq 250$ e anche $\leq 2$. In generale, se $M$ è un maggiorante di $A$, anche ogni $M' > M$ lo è.

:::example{id="1.7"}
L'insieme $A = \lbrack 2, +\infty\lbrack $ è illimitato superiormente: per ogni $M \in \mathbb{R}$, scegliendo $x = \max\{2, M+1\}$ si ha $x \in A$ e $x > M$. È invece limitato inferiormente, e $m=2$ è un minorante.
:::

### Massimo e minimo

Un maggiorante può appartenere o no all'insieme. Quando ciò accade, si parla di massimo.

:::definition{id="1.9"}
$M \in \mathbb{R}$ è il **massimo** di $A$ (si scrive $M = \max A$) se e solo se:
1. $M$ è un maggiorante di $A$, cioè $x \leq M$ per ogni $x \in A$;
2. $M \in A$.

Analogamente, $m \in \mathbb{R}$ è il **minimo** di $A$ (si scrive $m = \min A$) se e solo se $m$ è un minorante di $A$ e $m \in A$.
:::

Riprendendo l'esempio $A = \lbrack 0,1\rbrack  \cup \{2\}$: $M = 2$ è un maggiorante che appartiene ad $A$, quindi $M = \max A$; invece $M = 250$, pur essendo un maggiorante, non appartiene ad $A$ e dunque non è il massimo. Il minimo di $A$ è $m = 0$, che è un minorante appartenente ad $A$.

Non tutti gli insiemi limitati possiedono massimo o minimo: ad esempio $A = \,\rbrack 0,1\lbrack \,$ è limitato (ogni elemento è compreso tra $0$ e $1$) ma non ha né massimo né minimo, perché $0$ e $1$ non appartengono ad $A$ e, per ogni elemento $x \in A$, si può sempre trovare un elemento di $A$ più vicino ai bordi. Serve quindi una nozione più fine, che catturi il comportamento "al limite" anche quando massimo e minimo non esistono: è l'estremo superiore e l'estremo inferiore.

:::mistake{id="1.8"}
Confondere maggiorante con massimo. Un maggiorante è un qualunque numero reale che domina l'insieme dall'alto (e non è unico, né deve appartenere ad $A$); il massimo, se esiste, è l'unico maggiorante che appartiene ad $A$. Molti studenti scrivono "$M = \max A$" quando in realtà $M$ è soltanto uno dei maggioranti.
:::

### Caratterizzazione degli estremi

Tra tutti i maggioranti di un insieme limitato superiormente, ce n'è uno privilegiato: il più piccolo. Questo numero si chiama estremo superiore.

:::definition{id="1.10"}
Sia $A \subseteq \mathbb{R}$, $A \neq \varnothing$, limitato superiormente. $M \in \mathbb{R}$ è l'**estremo superiore** di $A$ (si scrive $M = \sup A$) se $M$ è il minimo dei maggioranti di $A$. Se $M \in A$, allora $\sup A = \max A$.

In modo del tutto analogo, se $A$ è limitato inferiormente, l'**estremo inferiore** $\inf A$ è il massimo dei minoranti di $A$; se $\inf A \in A$, allora $\inf A = \min A$.
:::

La definizione "minimo dei maggioranti" è corretta ma poco maneggevole nella pratica degli esercizi. È molto più utile la seguente caratterizzazione equivalente, formulata con un $\varepsilon$ arbitrario.

:::formula{id="1.5" label="Caratterizzazione dell'estremo superiore"}
$$M = \sup A \iff \begin{cases} \forall x \in A, \quad x \leq M \\ \forall \varepsilon > 0 \ \exists x \in A \ \text{tale che} \ M - \varepsilon < x \end{cases}$$
:::

La prima condizione dice che $M$ è un maggiorante di $A$. La seconda dice che $M$ è il più piccolo dei maggioranti: comunque si scelga una quantità positiva $\varepsilon$, anche piccolissima, il numero $M - \varepsilon$ non è più un maggiorante, perché esiste almeno un elemento di $A$ che lo supera. In altre parole, nessun numero più piccolo di $M$ può fare da maggiorante: l'insieme $A$ si "avvicina" a $M$ quanto si vuole.

In modo simmetrico si caratterizza l'estremo inferiore.

:::formula{id="1.6" label="Caratterizzazione dell'estremo inferiore"}
$$m = \inf A \iff \begin{cases} \forall x \in A, \quad x \geq m \\ \forall \varepsilon > 0 \ \exists x \in A \ \text{tale che} \ x < m + \varepsilon \end{cases}$$
:::

Anche qui, la seconda condizione esprime il fatto che $m$ è il più grande dei minoranti: se si somma a $m$ una quantità positiva $\varepsilon$, si supera sempre qualche elemento di $A$, per cui nessun numero maggiore di $m$ può essere un minorante.

:::example{id="1.8"}
Verifichiamo che $\sup A = 1$ per $A = \,\rbrack 0,1\lbrack \,$.

Intanto $1$ è un maggiorante, perché $x < 1$ per ogni $x \in A$ (quindi in particolare $x \leq 1$). Verifichiamo la seconda condizione: fissato un arbitrario $\varepsilon > 0$, dobbiamo trovare $x \in A$ tale che $1 - \varepsilon < x$. Se $\varepsilon \geq 1$, basta prendere un qualunque $x \in A$, ad esempio $x = \tfrac{1}{2}$, perché $1 - \varepsilon \leq 0 < \tfrac12$. Se $0 < \varepsilon < 1$, possiamo scegliere

$$
x = 1 - \frac{\varepsilon}{2},
$$

che soddisfa $0 < x < 1$ (quindi $x \in A$) e $1 - \varepsilon < x$. In entrambi i casi esiste l'elemento richiesto, dunque la seconda condizione è verificata per ogni $\varepsilon > 0$, e si conclude $\sup A = 1$. Si noti che $1 \notin A$: l'estremo superiore esiste anche quando il massimo non esiste.

Con un ragionamento analogo si verifica che $\inf A = 0$, e nemmeno questo valore appartiene ad $A$: anche in questo caso minimo ed estremo inferiore non coincidono.
:::

:::example{id="1.9"}
Consideriamo la successione $a_n = \dfrac{n}{n+1}$ per $n \in \mathbb{N}$, e studiamo $A = \{a_n : n \in \mathbb{N}\}$.

Poiché $a_n = 1 - \dfrac{1}{n+1}$, si ha $a_n < 1$ per ogni $n$, e $a_n$ cresce al crescere di $n$: il più piccolo elemento è $a_0 = 0$, che quindi è il minimo di $A$ (e coincide con $\inf A$). L'insieme è limitato superiormente da $M = 1$, e si verifica facilmente la caratterizzazione con $\varepsilon$: fissato $\varepsilon > 0$, basta scegliere $n$ sufficientemente grande da avere $\dfrac{1}{n+1} < \varepsilon$, cioè $n > \dfrac{1}{\varepsilon} - 1$; per un tale $n$ si ha $a_n = 1 - \dfrac{1}{n+1} > 1 - \varepsilon$. Dunque $\sup A = 1$. Poiché nessun termine della successione raggiunge mai il valore $1$, l'insieme non ha massimo.
:::

:::mistake{id="1.9"}
Nella verifica della condizione con $\varepsilon$, dimenticare che $\varepsilon$ deve essere arbitrario e trovare l'elemento $x \in A$ solo per qualche valore particolare di $\varepsilon$ (ad esempio solo per $\varepsilon = 0{,}1$). La dimostrazione è completa solo se si esibisce, per ogni $\varepsilon > 0$ generico, un elemento $x \in A$ che soddisfa la disuguaglianza richiesta, come fatto negli esempi precedenti.
:::

Osserviamo infine che sup e inf, quando esistono finiti, sono unici: se $M_1$ e $M_2$ fossero entrambi estremo superiore di $A$, ciascuno sarebbe il minimo dei maggioranti, quindi $M_1 \leq M_2$ e $M_2 \leq M_1$, da cui $M_1 = M_2$.

L'esistenza dell'estremo superiore per ogni insieme non vuoto e limitato superiormente di numeri reali non è un fatto ovvio: è un risultato fondamentale, legato alla struttura completa di $\mathbb{R}$, che viene enunciato e discusso nella prossima sezione come [principio dell'estremo superiore](ref:chapter/1#p6).

## p6 | Principio dell'estremo superiore

Nella sezione precedente abbiamo visto come, per un insieme $A \subseteq \mathbb{R}$ limitato superiormente, l'estremo superiore $\sup A$ sia il minimo dei maggioranti, caratterizzato dalla proprietà {{formula:1.5}} (ragionamento analogo per $\inf A$, caratterizzato da {{formula:1.6}}). Resta però da chiarire una domanda cruciale, finora data per scontata negli esempi svolti: un insieme limitato superiormente **ammette sempre** un estremo superiore? La risposta è affermativa in $\mathbb{R}$, ma non in $\mathbb{Q}$, e questa differenza è proprio ciò che rende $\mathbb{R}$ l'ambiente naturale dell'Analisi Matematica.

### L'assioma di completezza (Dedekind)

La proprietà che garantisce l'esistenza dell'estremo superiore si chiama **assioma di continuità**, o **assioma di Dedekind**, ed è uno degli assiomi che caratterizzano $\mathbb{R}$ fra tutti i campi ordinati. Esso afferma che, se $A$ e $B$ sono sottoinsiemi non vuoti di $\mathbb{R}$ tali che ogni elemento di $A$ è minore o uguale a ogni elemento di $B$, allora esiste un numero reale $c$ tale che $x \le c \le M$ per ogni $x \in A$ e ogni $M \in B$. Questo è esattamente ciò che manca a $\mathbb{Q}$: come vedremo, esistono separazioni di $\mathbb{Q}$ che non hanno nessun elemento separatore razionale.

### Teorema 5.1 (Principio dell'estremo superiore e dell'estremo inferiore)

Sia $A \subseteq \mathbb{R}$, $A \ne \emptyset$.

- Se $A$ è limitato superiormente, allora $A$ ammette estremo superiore, cioè esiste $\sup A \in \mathbb{R}$.
- Se $A$ è limitato inferiormente, allora $A$ ammette estremo inferiore, cioè esiste $\inf A \in \mathbb{R}$.

:::formula{id="1.7" label="Principio dell'estremo superiore"}
$$A \subseteq \mathbb{R},\ A \ne \emptyset,\ A \text{ limitato superiormente} \implies \exists \sup A \in \mathbb{R}$$
:::

Questo risultato segue dall'assioma di continuità di Dedekind, cioè l'assioma di completezza di $\mathbb{R}$ implica il principio dell'estremo superiore.

:::proof{title="del caso superiormente limitato"}
Sia $A$ limitato superiormente, cosicché esiste $M \in \mathbb{R}$ tale che $x \le M$ per ogni $x \in A$. Indichiamo con

$$
M_A = \{M \in \mathbb{R} : M \text{ è maggiorante di } A\}.
$$

Per costruzione $A$ e $M_A$ sono insiemi separati, cioè $x \le M$ per ogni $x \in A$ e ogni $M \in M_A$. Per l'assioma di Dedekind esiste allora $c \in \mathbb{R}$ tale che

$$
x \le c \le M \qquad \forall x \in A,\ \forall M \in M_A.
$$

Dalla prima disuguaglianza, $c$ è un maggiorante di $A$. Dalla seconda, $c$ è minore o uguale a ogni altro maggiorante di $A$, dunque $c$ è il più piccolo dei maggioranti, cioè $c = \sup A$. $\quad\square$
:::

La dimostrazione per l'estremo inferiore è analoga, scambiando il ruolo di maggioranti e minoranti.

:::remark{id="1.2"}
Il teorema garantisce l'**esistenza** di $\sup A$ e $\inf A$, ma non fornisce un metodo per calcolarli: per questo si continua a usare la caratterizzazione con $\varepsilon$ vista nella sezione precedente, oppure si identifica l'estremo per via diretta quando l'insieme è descritto da una formula semplice.
:::

### Perché il principio fallisce in $\mathbb{Q}$

L'insieme $\mathbb{Q}$ è denso in $\mathbb{R}$: ogni intervallo aperto $\rbrack a,b\lbrack $ contiene almeno un punto di $\mathbb{Q}$, poiché ogni numero reale può essere approssimato quanto si vuole da un numero razionale arrotondandolo a un numero sufficiente di cifre decimali, con errore controllato. Tuttavia la densità non basta a garantire la completezza: $\mathbb{Q}$, con l'ordine usuale, **non** verifica l'assioma di Dedekind, e dunque il principio dell'estremo superiore può fallire se ci si limita a lavorare dentro $\mathbb{Q}$.

:::example{id="1.10"}
Consideriamo l'insieme

$$
A = \{x \in \mathbb{Q} : x^2 < 2\}.
$$

$A$ è un sottoinsieme non vuoto di $\mathbb{Q}$ (contiene ad esempio $x=1$) ed è limitato superiormente in $\mathbb{Q}$ (ogni razionale $M > \sqrt2$, come $M=2$, è un maggiorante). Se $A$ ammettesse un estremo superiore $c \in \mathbb{Q}$, dovrebbe essere necessariamente $c^2 = 2$, poiché:

- se fosse $c^2 < 2$, si potrebbe costruire un razionale $c' > c$ con $c'^2 < 2$ ancora in $A$, contraddicendo la minimalità di $c$ come maggiorante;
- se fosse $c^2 > 2$, si potrebbe trovare un razionale $c'' < c$ che resta maggiorante di $A$, contraddicendo la minimalità di $c$.

Ma non esiste alcun numero razionale $c$ con $c^2 = 2$ (è il classico risultato sull'irrazionalità di $\sqrt2$). Dunque $A$, benché limitato superiormente in $\mathbb{Q}$, **non ammette estremo superiore in $\mathbb{Q}$**: il "candidato" naturale, $\sqrt2$, semplicemente non appartiene a $\mathbb{Q}$. In $\mathbb{R}$, invece, lo stesso insieme (visto come sottoinsieme di $\mathbb{R}$) ammette estremo superiore, ed è esattamente $\sup A = \sqrt2$, in accordo con il Teorema 5.1.
:::

Questo esempio mostra concretamente perché serve un assioma apposito (quello di Dedekind) per passare da $\mathbb{Q}$ a $\mathbb{R}$: $\mathbb{R}$ si può pensare come il "completamento" di $\mathbb{Q}$, ottenuto riempiendo esattamente i buchi come quello appena descritto.

### Errore tipico

Uno sbaglio frequente è confondere la densità di $\mathbb{Q}$ in $\mathbb{R}$ con la completezza: il fatto che tra due razionali qualsiasi ce ne sia sempre un altro (e quindi infiniti altri) non implica che ogni sottoinsieme limitato di $\mathbb{Q}$ abbia un estremo superiore razionale. Densità e completezza sono proprietà distinte: $\mathbb{Q}$ ha la prima ma non la seconda, mentre $\mathbb{R}$ ha entrambe. Un altro errore comune è pensare che il principio dell'estremo superiore serva a *calcolare* $\sup A$: il teorema afferma solo che $\sup A$ esiste come numero reale, non fornisce una formula; il calcolo effettivo richiede l'analisi diretta dell'insieme o l'uso della caratterizzazione con $\varepsilon$.

Il principio dell'estremo superiore e inferiore sarà lo strumento fondamentale per dimostrare, più avanti, risultati come il teorema di esistenza degli zeri e il teorema di Weierstrass per le funzioni continue (si vedano le sezioni [Teorema di esistenza degli zeri](ref:chapter/5#p4) e [Teorema di Weierstrass](ref:chapter/5#p5)), oltre a garantire la buona definizione di limiti di successioni monotone limitate.

## p7 | Come viene chiesto all'esame

Questo capitolo è chiesto a volte all'esame. Il tipo di esercizio più frequente è il calcolo di $\sup$, $\inf$, $\max$ e $\min$ di un insieme definito da una formula o da una successione. Compare in genere come primo sottopunto, spesso insieme a una definizione, in un esercizio della prova scritta di più punti. Il valore assoluto entra quasi sempre dentro lo studio di una funzione. Le domande di teoria sul capitolo (completezza, definizioni, affermazioni da discutere) possono comparire nel test al calcolatore o nei sottopunti iniziali di un esercizio scritto.

### Estremi di un insieme dato da una formula o da una successione

**Cosa chiede l'esame.** Si assegna un insieme del tipo $A=\{a_n : n\in\mathbb{N}\}$, oppure $A=\{4/n-2 : n\in\mathbb{Z},\ n\neq 0\}\cup\{10\}$, e si chiede di determinare, se esistono e motivando, $\sup A$, $\inf A$, $\max A$ e $\min A$. Talvolta si prosegue con l'immagine di $A$ tramite una funzione $g$, di cui si cercano di nuovo gli estremi.

**Metodo.**

1. Elencare i primi elementi dell'insieme e capire come si comporta la formula: per le successioni si studia la monotonia, per gli insiemi con $n\in\mathbb{Z}$ si separano i casi $n>0$ e $n<0$ (si veda [Maggioranti, minoranti ed estremi](ref:chapter/1#p5)).
2. Trovare un candidato maggiorante e un candidato minorante, cioè il valore massimo e minimo raggiunto o il limite verso cui l'insieme si accumula.
3. Controllare se il candidato appartiene all'insieme: se sì è massimo (o minimo), altrimenti è solo estremo superiore (o inferiore).
4. Se il candidato non appartiene all'insieme, giustificare con la caratterizzazione con $\varepsilon$ ({{formula:1.5}} e {{formula:1.6}}) che nessun numero più piccolo, rispettivamente più grande, è maggiorante, rispettivamente minorante.
5. Per l'immagine $g(A)$, usare la monotonia o la simmetria di $g$ per determinare gli estremi: confrontare tutti i valori di $g$ sugli elementi di $A$, compresi gli eventuali valori assunti agli estremi finiti inclusi, con i limiti di $g$ ai punti di accumulazione di $A$.

**Errori tipici.**

- Dichiarare «massimo» un valore verso cui l'insieme tende ma che non assume mai.
- Dimenticare di separare gli indici negativi da quelli positivi quando $n\in\mathbb{Z}$.
- Prendere l'estremo di una successione dal limite senza controllare se i termini si avvicinano da sopra o da sotto.
- Rispondere senza motivazione: l'esame chiede esplicitamente di motivare, e un valore corretto non giustificato vale poco.

**Esempi.**

- Esame del 29 gennaio 2020, esercizio 2A e 2C: l'insieme è l'unione di $\{4/n-2\}$ (nella versione C, $\{4/n\}$) con $\{10\}$ al variare di $n\in\mathbb{Z}\setminus\{0\}$. Si separano $n>0$ e $n<0$: $10$ è il massimo, il minimo si ottiene per $n=-1$, mentre il valore verso cui i termini si accumulano per $|n|\to+\infty$ non è assunto.
- Esame del 30 gennaio 2019, esercizio 2A: la successione $a_n=\arctan\frac{2n+3}{n+1}$ è decrescente perché l'argomento vale $2+\frac{1}{n+1}$. Il massimo è $a_0$, mentre l'estremo inferiore è il limite $\arctan 2$, che non è assunto e quindi non è minimo.

### Definizioni e affermazioni teoriche

**Cosa chiede l'esame.** Nei sottopunti iniziali si chiede di scrivere una definizione (insieme limitato, estremo inferiore, punto di massimo assoluto e relativo, funzione derivabile) o di enunciare la proprietà di completezza di $\mathbb{R}$. In alcuni casi si propone un'affermazione da discutere, vera o falsa, come «un insieme è limitato se e solo se ha un numero finito di elementi».

**Metodo.**

1. Riportare la definizione con tutti i quantificatori nell'ordine corretto, rileggendo [Insiemi, operazioni sugli insiemi e simboli logici](ref:chapter/1#p2).
2. Per $\sup$ e $\inf$ scrivere la definizione come minimo dei maggioranti, rispettivamente massimo dei minoranti, eventualmente con la forma equivalente con $\varepsilon$ ([Maggioranti, minoranti ed estremi](ref:chapter/1#p5)).
3. Per la completezza enunciare il principio dell'estremo superiore con tutte le ipotesi: insieme non vuoto e superiormente limitato ([Principio dell'estremo superiore](ref:chapter/1#p6)).
4. Per un'affermazione da discutere cercare subito un controesempio: per i limitati basta un intervallo come $\lbrack 0,1\rbrack $, che è limitato e ha infiniti elementi (si veda [Insiemi numerici e intervalli](ref:chapter/1#p3)).

**Errori tipici.**

- Dimenticare l'ipotesi «non vuoto» o «limitato» nell'enunciato della completezza.
- Confondere insieme limitato con insieme finito.
- Scrivere la definizione di massimo relativo senza specificare un intorno del punto.

**Esempi.**

- Esame del 27 gennaio 2021, esercizio 2: si chiede la definizione di insieme limitato e di discutere l'affermazione sui numeri finiti di elementi. La si confuta con un controesempio, poi si descrive l'insieme degli zeri di $x^5\sin\frac{1}{x^4}$ cercando i valori in cui $\sin$ si annulla.
- Esame del 29 gennaio 2020, esercizio 2A: la definizione di estremo inferiore e l'enunciato della completezza aprono l'esercizio, poi si applicano all'insieme del sottopunto successivo.

### Valore assoluto dentro lo studio di funzione

**Cosa chiede l'esame.** Una funzione contiene un modulo, per esempio $\sqrt{x^2+3x}-|x|$ oppure $1-\left|\frac{1}{x^2-5x+6}\right|$. Si chiedono dominio, simmetrie, limiti e asintoti, continuità e derivabilità con classificazione dei punti di non derivabilità, monotonia ed eventualmente estremi. Talvolta si chiede di trovare massimi e minimi senza usare la derivata, ragionando sul grafico del modulo.

**Metodo.**

1. Studiare il segno dell'argomento del modulo e riscrivere $f$ a tratti, come in [Valore assoluto](ref:chapter/1#p4).
2. Calcolare limiti e asintoti separatamente nei rami in cui il modulo diventa $\pm$ il suo argomento ([Algebra dei limiti e forme indeterminate](ref:chapter/4#p6)).
3. Derivare ciascun ramo e studiare i punti di raccordo con le derivate unilatere: dove il modulo si annulla si cerca un punto angoloso, una cuspide o un punto liscio ([Punti di non derivabilità](ref:chapter/7#p3)).
4. Se $g$ è continua in $x_0$ e $g(x_0)=0$, la funzione $g(x)\,|x-x_0|$ è derivabile in $x_0$ e ha derivata nulla: il rapporto incrementale è $g(x)\operatorname{sgn}(x-x_0)$ e tende a zero ([Derivata e retta tangente](ref:chapter/7#p2)).
5. Per massimi e minimi senza derivata, disegnare il grafico dell'argomento e riflettere verso l'alto la parte negativa: gli zeri del modulo sono minimi assoluti, e gli estremi dell'intervallo vanno sempre confrontati ([Funzioni limitate e monotone, massimi e minimi](ref:chapter/3#p5)).

**Errori tipici.**

- Dichiarare non derivabile ogni punto in cui compare un modulo.
- Derivare $|x-x_0|$ senza distinguere i due lati e senza ricordare che il valore assoluto non è derivabile nel punto in cui si annulla.
- Dimenticare che dopo la riflessione i punti agli estremi dell'intervallo sono candidati a massimo e minimo.
- Concludere che un punto con derivata nulla è estremo senza studiare il segno attorno ad esso.

**Esempi.**

- Esame del 7 febbraio 2025, esercizio 2: $f(x)=(e^x\tan x)\,|x-\pi|$ in $x_0=\pi$. Poiché $\tan\pi=0$, il fattore regolare si annulla in $\pi$ e $f$ è derivabile con $f'(\pi)=0$. Il punto però non è di estremo, perché vicino a $\pi$ la funzione si comporta come $(x-\pi)|x-\pi|$, che cambia segno.
- Esame del 13 settembre 2024, esercizio 2: i punti di massimo e minimo di $f(x)=|x^2+2x|$ su $\lbrack -5,1\rbrack $ si trovano senza derivata, riflettendo la parte negativa della parabola e classificando assoluti e relativi, estremi dell'intervallo compresi.
- Esame del 25 gennaio 2023, esercizio 1: lo studio di $\sqrt{x^2+3x}-|x|$ richiede dominio, simmetrie e limiti per $x\to\pm\infty$ trattando i due segni di $x$.
- Esame del 25 gennaio 2024, esercizio 1: la funzione $|x+2|^{|x+2|}$ si riscrive in forma esponenziale per studiare la continuità e la derivabilità nel punto $x=-2$.

### Estremi di una funzione e limitatezza

**Cosa chiede l'esame.** Dopo lo studio di una funzione si chiede se è limitata, o di determinarne $\sup$ e $\inf$ su un intervallo o su tutto il dominio. Se $F(x)=\int_0^x f(t)\,dt$ è crescente su un dominio con estremo destro $+\infty$, il suo estremo superiore è il limite per $x\to+\infty$.

**Metodo.**

1. Determinare monotonia e punti critici con lo studio del segno della derivata ([Studio di funzione completo](ref:chapter/8#p4)).
2. Confrontare i valori nei punti critici con i limiti agli estremi del dominio.
3. Un valore assunto è massimo (o minimo) solo se è maggiore (o minore) o uguale a tutti gli altri valori della funzione; un limite non assunto è $\sup$ (o $\inf$) solo dopo aver verificato che costituisca un maggiorante (o minorante) di tutti i valori della funzione. Se la funzione tende a $\pm\infty$ l'estremo è infinito, secondo le convenzioni per $\mathbb{R}^*$.
4. Per $F(x)=\int_0^x f(t)\,dt$ usare il segno di $f$ per la monotonia e il teorema fondamentale del calcolo ([Teorema fondamentale del calcolo integrale](ref:chapter/9#p4)). Se $F$ è crescente su un dominio con estremo destro $+\infty$, calcolare $\lim_{x\to+\infty}F(x)$ come integrale improprio; nel caso generale confrontare i valori nei punti critici, quelli agli estremi inclusi e i limiti agli estremi del dominio.

**Errori tipici.**

- Chiamare «massimo» il limite a $+\infty$ di una funzione crescente limitata.
- Studiare solo i punti critici trascurando i limiti agli estremi del dominio.
- Dimenticare la composizione quando la funzione è $F(x^5)$ o $e^{f(x)}$: la monotonia di $x^5$ e di $e^t$ va richiamata esplicitamente.

**Esempi.**

- Esame del 10 settembre 2019, esercizio 2: si calcola $\int_0^{+\infty}\frac{3}{3e^3+e^{t+3}}\,dt$, si mostra che $F(x^5)$ è crescente perché l'integrando è positivo e $x^5$ è crescente, e l'estremo superiore coincide con il valore dell'integrale improprio, che non viene assunto.
- Esame del 1 febbraio 2017, esercizio 1: dopo lo studio di $f(x)=1-\left|\frac{1}{x^2-5x+6}\right|$, la funzione $g=e^{f}$ eredita limiti e monotonia da $f$ perché l'esponenziale è crescente.
- Esame del 22 gennaio 2025, esercizio 1 (tutte le versioni): funzioni del tipo $e^{x/6}\sqrt[3]{x+3}$ o $-e^{x/10}\sqrt[5]{x+2}$, con dominio, limiti, asintoti, continuità e derivabilità. La radice di indice dispari è derivabile ovunque tranne nel punto in cui il radicando si annulla, dove c'è una tangente verticale.

Le versioni di una stessa prova differiscono solo per segni e costanti, quindi conviene allenare il metodo e non memorizzare una singola funzione. Per gli insiemi con $\sup$ e $\inf$, scrivete sempre la motivazione: elenco dei termini, candidato, appartenenza o no, e verifica con $\varepsilon$.

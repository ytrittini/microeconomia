CONTENIDOS_ETAPA_5.md
# CONTENIDOS_ETAPA_5

Página: fundamentos-matematicos.qmd

## Fórmulas esenciales

### Beneficio económico

\[
\pi(q)=IT(q)-CT(q)
\]

En competencia perfecta:

\[
IT(q)=Pq
\]

\[
\pi(q)=Pq-CT(q)
\]

### Costos

\[
CT(q)=CF+CV(q)
\]

\[
CFMe(q)=\frac{CF}{q}
\]

\[
CVMe(q)=\frac{CV(q)}{q}
\]

\[
CTMe(q)=\frac{CT(q)}{q}=CFMe(q)+CVMe(q)
\]

\[
CMg(q)=\frac{dCT(q)}{dq}
\]

### Regla de producción en competencia perfecta

\[
P=CMg(q^*)
\]

La firma produce donde el precio iguala al costo marginal, siempre que opere en el tramo relevante y cubra al menos sus costos variables.

### Condición de cierre

\[
P < \min CVMe(q) \Rightarrow q^*=0
\]

Si el precio no cubre el costo variable medio mínimo, la firma cierra en el corto plazo.

### Oferta individual de corto plazo

La oferta de la firma competitiva es el tramo creciente de \(CMg\) por encima de \(\min CVMe\).

### Oferta de mercado con firmas idénticas

Si cada firma tiene oferta inversa:

\[
P=c+dq_i
\]

y hay \(n\) firmas idénticas:

\[
P=c+\frac{d}{n}Q
\]

### Monopolio con demanda lineal

Demanda inversa:

\[
P(Q)=a-bQ
\]

Ingreso total:

\[
IT(Q)=P(Q)Q=aQ-bQ^2
\]

Ingreso marginal:

\[
IMg(Q)=a-2bQ
\]

Condición de maximización:

\[
IMg(Q_m)=CMg(Q_m)
\]

Precio monopólico:

\[
P_m=P(Q_m)
\]

Cantidad competitiva de referencia:

\[
P(Q_c)=CMg(Q_c)
\]

Pérdida irrecuperable de eficiencia aproximada:

\[
PIE=\frac{(P_m-CMg(Q_m))(Q_c-Q_m)}{2}
\]

## Ejercicios resueltos sugeridos

### Ejercicio resuelto 1 — Oferta individual y oferta de mercado

Fuente base: Repaso Control 4.

Una firma tiene:

\[
CT(q)=20+2q+q^2
\]

1. Calcule \(CMg(q)\).
2. Obtenga la oferta individual.
3. Si hay 100 firmas idénticas, obtenga la oferta de mercado.

Respuesta esperada:
\[
CMg(q)=2+2q
\]

\[
P=2+2q \Rightarrow q(P)=\frac{P-2}{2}
\]

\[
Q=100\frac{P-2}{2}=50(P-2)
\]

\[
P=2+\frac{1}{50}Q
\]

### Ejercicio resuelto 2 — Cierre de corto plazo

Fuente base: Control 4 P2022.

Una firma tiene:

\[
CT(q)=q^2+5q+50
\]

\[
CMg(q)=2q+5
\]

Enfrenta \(P=15\).

1. Encuentre \(q^*\).
2. Calcule el beneficio.
3. Determine si debe cerrar.

Respuesta esperada:
\[
15=2q+5 \Rightarrow q^*=5
\]

\[
IT=15\cdot 5=75
\]

\[
CT=5^2+5(5)+50=100
\]

\[
\pi=75-100=-25
\]

Aunque tiene pérdidas, no debe cerrar si cubre costos variables. Como \(CV(q)=q^2+5q\), entonces:

\[
CV(5)=50
\]

\[
IT=75>CV=50
\]

No conviene cerrar.

### Ejercicio resuelto 3 — Monopolio, precio, cantidad, PIE y beneficio

Fuente base: Control 4 P2013.

Demanda:

\[
P=400-2Q
\]

Costo total:

\[
CT=3Q^2+20
\]

Costo marginal:

\[
CMg=6Q
\]

Ingreso marginal:

\[
IMg=400-4Q
\]

1. Equilibrio monopólico.
2. Precio monopólico.
3. Cantidad competitiva de referencia.
4. PIE.
5. Beneficio económico.

Respuesta esperada:
\[
400-4Q=6Q
\]

\[
Q_m=40
\]

\[
P_m=400-2(40)=320
\]

Cantidad competitiva:

\[
400-2Q=6Q
\]

\[
Q_c=50
\]

Precio relevante para el triángulo:

\[
IMg(40)=400-4(40)=240
\]

\[
PIE=\frac{(320-240)(50-40)}{2}=400
\]

\[
\pi=P_mQ_m-CT(Q_m)
\]

\[
\pi=320(40)-[3(40)^2+20]=7980
\]

## Ejercicios propuestos

1. Demanda monopólica: \(P=100-2Q\). Obtenga \(IT\) e \(IMg\).
2. Industria con 25 firmas idénticas y oferta individual \(P=5+3q\). Si \(P=17\), calcule producción individual, producción total y excedente agregado de productores.
3. Mercado competitivo de largo plazo con \(CT(q)=4q^3-16q^2+60q\). Encuentre el costo medio y el precio de largo plazo.
4. Explique por qué una firma con pérdidas puede seguir produciendo en el corto plazo.
5. Explique por qué un monopolista con demanda lineal no produce en el tramo inelástico.

Todas las respuestas deben quedar ocultas con `<details>`.

Fuente oficial: carpeta material_estudio
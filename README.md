<p align="center">
  <img src="assets/logo.png" alt="Project symbol" width="140" />
</p>

# whereis1ce

<p align="center">
  <a href="#english">English</a> •
  <a href="#español">Español</a> •
  <a href="#português">Português</a>
</p>

---

## English

### Manifesto of People's Self-Protection

We believe communities have the right to protect one another through information, solidarity, and collective memory.

When institutions fail to protect the vulnerable, people organize.
When violence is normalized, people document.
When fear is used as control, people build networks of care.

`whereis1ce` is a civic tool for anti-racist, anti-fascist, anti-nazi community defense.
It is not a weapon for persecution.
It is not a platform for hate.
It is not a tool for violence.

It is for people who choose dignity over silence.
It is for neighborhoods that refuse disappearance.
It is for collective safety, mutual aid, and human rights.

### Language Navigation

- [Go to English](#english)
- [Go to Español](#español)
- [Go to Português](#português)

### What this project is

`whereis1ce` is a community geolocated alert platform for area-level reporting:

- enforcement activity
- checkpoints
- rights violations
- community support points

### Political and social purpose

- Anti-racist civic organization
- Anti-fascist and anti-nazi resistance
- Community self-protection and transparency
- Rights documentation and collective memory

### Legal notice

This repository is technical/informational content and **not legal advice**.
Laws vary by country, state, and locality.

### Legal framing (summary)

Brazil:

- Constitutional protections for expression and information
- Equality and human dignity as core constitutional values
- LGPD principles: minimization, transparency, accountability

United States:

- First Amendment relevance for public-interest speech without direct operational interference
- Platform design avoids personal identification and keeps area-level granularity

### Mandatory safeguards

1. No doxxing
2. No threats, harassment, or violence calls
3. Area-level reporting only
4. Moderation/removal flow required
5. Explicit human-rights and civic-transparency purpose

### Technical stack

- Vite + React + TypeScript
- Firebase Firestore
- Mapbox GL JS
- React Router
- i18next (`en`, `es`, `pt`)

### Implemented features

- Real-time public alerts
- Anonymous alert creation
- Radius circle + visible numbered flag markers
- Long-press map gesture to start report at pressed point
- Location autocomplete search
- Responsive glassmorphism UI with light/dark theme

### Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Build:

```bash
npm run build
```

Deploy:

```bash
firebase deploy
```

### Firestore rules (current)

- `read`: public
- `create`: public
- `update/delete`: blocked

---

## Español

### Manifiesto de Autoprotección de los Pueblos

Creemos que los pueblos tienen derecho a cuidarse con información, solidaridad y memoria colectiva.

Cuando las instituciones no protegen a quienes más lo necesitan, la comunidad se organiza.
Cuando la violencia se vuelve rutina, la comunidad documenta.
Cuando el miedo se usa como control, la comunidad crea redes de apoyo.

`whereis1ce` es una herramienta cívica de defensa comunitaria antirracista, antifascista y antinazi.
No es una plataforma para persecución.
No es una plataforma para odio.
No es una herramienta de violencia.

Es para quienes eligen dignidad en lugar de silencio.
Es para barrios que se niegan a desaparecer.
Es para la seguridad colectiva, la ayuda mutua y los derechos humanos.

### Navegación de idioma

- [Ir a English](#english)
- [Ir a Español](#español)
- [Ir a Português](#português)

### Qué es este proyecto

`whereis1ce` es una plataforma comunitaria de alertas geolocalizadas por zona:

- actividad de fiscalización
- controles
- violaciones de derechos
- puntos de apoyo comunitario

### Finalidad política y social

- Organización cívica antirracista
- Resistencia antifascista y antinazi
- Autoprotección comunitaria y transparencia
- Documentación de derechos y memoria colectiva

### Aviso legal

Este repositorio es contenido técnico/informativo y **no constituye asesoría legal**.
Las leyes varían según país, estado y municipio.

### Marco legal (resumen)

Brasil:

- Protección constitucional de expresión e información
- Igualdad y dignidad humana como ejes
- LGPD: minimización, transparencia y responsabilidad

EE. UU.:

- Relevancia de la Primera Enmienda para discurso de interés público sin interferencia operativa directa
- Diseño por zona sin identificación personal

### Salvaguardas obligatorias

1. Prohibido doxxing
2. Prohibido amenazas, acoso o llamados a violencia
3. Reporte por zona
4. Flujo de moderación/remoción obligatorio
5. Finalidad explícita de derechos humanos y transparencia cívica

### Stack técnico

- Vite + React + TypeScript
- Firebase Firestore
- Mapbox GL JS
- React Router
- i18next (`en`, `es`, `pt`)

### Funcionalidades implementadas

- Alertas públicos en tiempo real
- Creación anónima de alertas
- Círculo de radio + marcadores visibles con bandera y número
- Long-press para iniciar reporte en el punto presionado
- Búsqueda de ubicaciones con autocomplete
- UI glassmórfica responsive con modo claro/oscuro

### Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Build:

```bash
npm run build
```

Deploy:

```bash
firebase deploy
```

### Reglas Firestore (actual)

- `read`: público
- `create`: público
- `update/delete`: bloqueado

---

## Português

### Manifesto de Autoproteção dos Povos

Acreditamos que os povos têm o direito de se proteger por meio de informação, solidariedade e memória coletiva.

Quando as instituições falham em proteger os mais vulneráveis, o povo se organiza.
Quando a violência vira rotina, o povo documenta.
Quando o medo é usado como controle, o povo constrói redes de cuidado.

`whereis1ce` é uma ferramenta cívica de defesa comunitária antirracista, antifascista e antinazista.
Não é plataforma para perseguição.
Não é plataforma para ódio.
Não é ferramenta para violência.

É para quem escolhe dignidade em vez de silêncio.
É para territórios que se recusam a desaparecer.
É para segurança coletiva, apoio mútuo e direitos humanos.

### Navegação de idioma

- [Ir para English](#english)
- [Ir para Español](#español)
- [Ir para Português](#português)

### O que é este projeto

`whereis1ce` é uma plataforma comunitária de alertas geolocalizados em nível de área:

- atividade de fiscalização
- checkpoints
- violações de direitos
- pontos de apoio comunitário

### Finalidade política e social

- Organização cívica antirracista
- Resistência antifascista e antinazista
- Autoproteção comunitária e transparência
- Documentação de direitos e memória coletiva

### Aviso jurídico

Este repositório é conteúdo técnico/informativo e **não substitui aconselhamento jurídico**.
As leis variam por país, estado e município.

### Base jurídica (resumo)

Brasil:

- Proteções constitucionais de expressão e informação
- Igualdade e dignidade humana como fundamentos
- LGPD: minimização, transparência e responsabilidade

EUA:

- Relevância da Primeira Emenda para discurso de interesse público sem interferência operacional direta
- Design por área sem identificação pessoal

### Salvaguardas obrigatórias

1. Proibido doxxing
2. Proibido ameaça, assédio ou incitação à violência
3. Reporte por área
4. Fluxo obrigatório de moderação/remoção
5. Finalidade explícita de direitos humanos e transparência cívica

### Stack técnico

- Vite + React + TypeScript
- Firebase Firestore
- Mapbox GL JS
- React Router
- i18next (`en`, `es`, `pt`)

### Funcionalidades implementadas

- Alertas públicos em tempo real
- Criação anônima de alertas
- Círculo de raio + marcadores visíveis com bandeira e número
- Long-press para iniciar alerta no ponto pressionado
- Busca com autocomplete
- UI glassmórfica responsiva com modo claro/escuro

### Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Build:

```bash
npm run build
```

Deploy:

```bash
firebase deploy
```

### Regras Firestore (atual)

- `read`: público
- `create`: público
- `update/delete`: bloqueado

---

## Additional Legal-Political Docs

- `docs/legal-politico-pt.md`
- `docs/legal-political-en.md`
- `docs/legal-politico-es.md`

## License

See `LICENSE`.

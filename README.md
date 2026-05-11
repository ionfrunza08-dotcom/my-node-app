# My Node App

Proiect Node.js cu CI/CD complet prin GitHub Actions.

## Ce face automat GitHub Actions?

La fiecare `git push`, GitHub rulează automat:
1. **ESLint** — verifică calitatea codului
2. **Teste** — rulează toate testele (Node.js built-in test runner)
3. **Build** — simulează procesul de build

Testele rulează pe **Node 20 și Node 22** în paralel.

## Pornire rapidă

```bash
# Instaleaza dependintele
npm install

# Ruleaza aplicatia
npm start

# Ruleaza testele local
npm test

# Ruleaza linting local
npm run lint
```

## Structura proiectului

```
my-node-app/
├── .github/
│   └── workflows/
│       └── ci.yml          ← GitHub Actions (CI/CD)
├── src/
│   ├── index.js            ← Entry point
│   └── calculator.js       ← Logica aplicatiei
├── tests/
│   └── calculator.test.js  ← Teste automate
├── eslint.config.js        ← Configurare ESLint
├── package.json
└── .gitignore
```

## Cum pui pe GitHub

```bash
# 1. Initializeaza git (o singura data)
git init
git add .
git commit -m "Initial commit"

# 2. Creaza repo pe github.com, apoi:
git remote add origin https://github.com/USER/REPO.git
git branch -M main
git push -u origin main
```

După push, mergi la **GitHub → tab Actions** și vei vedea CI-ul rulând! ✅

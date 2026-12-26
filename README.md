# 🛒 SauceDemo UI Automation

![Tests](https://github.com/AbhishekChaudhary0004/sauce_demo_automation/actions/workflows/playwright.yml/badge.svg)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

End-to-end UI test framework for the [SauceDemo](https://www.saucedemo.com) shopping site.

## ✨ Features
- 🧱 Page Object Model
- 🔧 Custom fixtures
- 📊 Data-driven tests
- 📸 Screenshots and traces on failure
- 🚀 GitHub Actions CI

## ✅ Test Coverage
| Module | What is tested |
|---|---|
| Login | Valid, locked user, wrong password, empty username |
| Products | Sorting by name and price, cart badge |
| Cart | Add and remove product |
| Checkout | Complete order, missing first name |

## 📁 Structure
## 📁 Structure
```
sauce_demo_automation/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── data/
│   ├── constrants.js
│   └── users.js
├── fixtures/
│   └── test.js
├── pages/
│   ├── loginpage.js
│   ├── inventory.js
│   ├── cartPage.js
│   └── checkoutPage.js
├── tests/
│   ├── login.spec.js
│   ├── inventory.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
├── docs/
│   └── report.png
├── .gitignore
├── package.json
├── playwright.config.js
└── README.md
```

## ▶️ Run Locally
```bash
npm ci
npx playwright install chromium
npx playwright test
npx playwright show-report
```

## 📷 Test Report
![Report](docs/report.png)
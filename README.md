# E2E E-Commerce Automation - Cypress

Proyecto de automatización end-to-end para pruebas de aplicaciones de e-commerce utilizando Cypress y el patrón Page Object Model (POM).

## Descripción

Este proyecto implementa una suite completa de pruebas automatizadas para [Sauce Demo](https://www.saucedemo.com/), una aplicación de e-commerce de demostración. Las pruebas cubren flujos críticos del usuario desde el inicio de sesión hasta la finalización de la compra.

### Características

- **Page Object Model (POM)**: Arquitectura modular y mantenible
- **Smoke Tests**: Validación de funcionalidades básicas críticas
- **Regression Tests**: Pruebas exhaustivas con datos de fixtures
- **Custom Commands**: Comandos reutilizables de Cypress
- **Data-Driven Testing**: Uso de fixtures para pruebas con múltiples datos

## 🏗️ Estructura del Proyecto

```
e2e-ecommerce-automation/
├── cypress/
│   ├── e2e/
│   │   ├── smoke.cy.js          # Suite de pruebas smoke
│   │   └── regression.cy.js     # Suite de pruebas de regresión
│   ├── fixtures/
│   │   └── sauceData.json       # Datos de prueba
│   └── support/
│       ├── pages/               # Page Objects
│       │   ├── InventoryPage.js
│       │   ├── CartPage.js
│       │   ├── CheckoutStepOne.js
│       │   ├── CheckoutStepTwo.js
│       │   └── CheckoutComplete.js
│       ├── commands.js          # Custom commands
│       └── e2e.js               # Configuración global
├── cypress.config.js
└── package.json
```

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/PaoloDuenas/e2e-ecommerce-automation.git
cd e2e-ecommerce-automation
```

2. Instalar dependencias:
```bash
npm install
```

## Ejecución de Pruebas

### Modo Interactivo (Cypress UI)
```bash
npx cypress open
```

### Modo Headless
```bash
# Ejecutar todas las pruebas
npx cypress run

# Ejecutar solo smoke tests
npx cypress run --spec "cypress/e2e/smoke.cy.js"

# Ejecutar solo regression tests
npx cypress run --spec "cypress/e2e/regression.cy.js"
```

## Cobertura de Pruebas

### Smoke Tests
- Carga de la página de inventario
- Agregar producto al carrito
- Completar flujo de checkout
- Validar mensaje de confirmación

### Regression Tests
- Agregar productos específicos desde fixtures
- Validar lógica de precios
- Verificar información de checkout
- Flujo completo de compra con múltiples productos

## Tecnologías

- **Cypress** v15.7.0 - Framework de testing E2E
- **JavaScript** - Lenguaje de programación
- **Page Object Model** - Patrón de diseño

## Mejores Prácticas Implementadas

✅ Separación de responsabilidades con Page Objects  
✅ Comandos personalizados reutilizables  
✅ Data-driven testing con fixtures  
✅ Hooks para setup y teardown  
✅ Uso de intercepts para manejo de requests  
✅ Selectores robustos (data-test, IDs)  

## Autor

**Paolo** - [GitHub Profile](https://github.com/PaoloDuenas)

## Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub

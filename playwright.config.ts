import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";

// 1. ІНІЦІАЛІЗАЦІЯ СЕРЕДОВИЩА
// Надійно підключаємо .env файл, щоб конфіг бачив паролі та URL
dotenv.config({ path: path.resolve(__dirname, ".env") });

export default defineConfig({
  // 2. ГЛОБАЛЬНІ НАЛАШТУВАННЯ (Global Settings)
  testDir: "./tests", // Вказуємо папку, де лежать наші тести і сетапи
  fullyParallel: true, // Запускаємо тести паралельно (економить час)

  // Забороняє test.only на CI. Якщо ти випадково закомітиш test.only,
  // GitHub Actions впаде з помилкою, щоб ти не пропустив інші тести.
  forbidOnly: !!process.env.CI,

  // Кількість перезапусків (Retries), якщо тест впав:
  // На CI (GitHub) робимо 2 перезапуски (бо бувають мікро-глюки мережі).
  // Локально ставимо 0, щоб тест одразу падав і ми йшли його дебажити.
  retries: process.env.CI ? 2 : 0,

  // Кількість потоків (Workers):
  // На CI краще 1 (або 50%), щоб не перевантажити безкоштовний сервер GitHub.
  // Локально (undefined) Playwright сам забере всі вільні ядра твого процесора.
  workers: process.env.CI ? 1 : undefined,

  reporter: "html", // Генерувати красивий HTML звіт після прогону

  // 3. СПІЛЬНІ НАЛАШТУВАННЯ ДЛЯ ВСІХ ТЕСТІВ (Shared `use` Options)
  use: {
    // Базовий URL. Тепер у тестах можна писати просто page.goto('/cart')
    baseURL: process.env.SAUCE_URL,

    // Зберігати "сліди" (Traces) ТІЛЬКИ якщо тест впав.
    // Це супер економить пам'ять, порівняно з 'on'.
    trace: "retain-on-failure",

    // Робити скріншот ТІЛЬКИ при падінні.
    screenshot: "only-on-failure",

    // Відео можна вимкнути, бо є trace, який набагато інформативніший.
    video: "off",
    testIdAttribute: 'data-test',
  },

  // 4. ПРОЕКТИ (Projects - Розподіл обов'язків)
  projects: [
    // Технічний проект: Запускається першим, логіниться і створює user.json
    {
      name: "setup",
      testMatch: /.*\.setup\.ts/,
    },

    // Основний робочий проект
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        storageState: ".auth/user.json", // Беремо готові куки
      },
      dependencies: ["setup"], // Кажемо: "Чекай, поки setup не закінчить роботу"
    },

    // Для кросбраузерності можна розкоментувати Firefox чи Safari (WebKit),
    // вказавши їм таку ж залежність від 'setup'.
    /*
    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        storageState: '.auth/user.json',
      },
      dependencies: ['setup'],
    },
    */
  ],
});

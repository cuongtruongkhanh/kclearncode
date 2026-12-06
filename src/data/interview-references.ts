// Các câu chung chỉ có một bản trả lời; mục công ty dẫn đến câu gốc.
export const companyReferences: Record<string, number[]> = {
  'X. Phỏng vấn Fsoft - IVS': [25, 26, 31, 32, 33],
  'XI. Phỏng vấn Niteco': [18, 19, 20, 21, 22, 23, 24, 31, 33, 39, 82, 96],
  'XII. Phỏng vấn Bosch': [4, 18, 24, 29, 31, 32, 81, 88, 102, 119],
  'XIII. Phỏng vấn Positive Thinking': [16, 24],
  'XIV. Phỏng vấn Globant': [17, 31, 33, 35, 39, 40, 41],
  'XV. Phỏng vấn NAB': [35, 37, 90],
  'XVII. Phỏng vấn LINE': [2, 4, 9, 10, 92],
};

export const additionalSources: Record<string, { title: string; url: string }> = {
  'Tương tác với Shadow DOM trong Selenium như thế nào?': { title: 'Selenium — Finding web elements', url: 'https://www.selenium.dev/documentation/webdriver/elements/finders/' },
  'Trong TestNG, @BeforeTest hay @BeforeClass chạy trước?': { title: 'TestNG — Annotations', url: 'https://testng.org/annotations.html' },
  'SpecFlow hooks và NUnit có vai trò gì?': { title: 'Reqnroll — SpecFlow end-of-life', url: 'https://reqnroll.net/news/2025/01/specflow-end-of-life-has-been-announced/' },
  'Đọc metrics và đặt điều kiện pass/fail trong k6 thế nào?': { title: 'Grafana k6 — Built-in metrics', url: 'https://grafana.com/docs/k6/latest/using-k6/metrics/reference/' },
};

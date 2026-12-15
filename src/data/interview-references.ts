// Các câu chung chỉ có một bản trả lời; mục công ty dẫn đến câu gốc.
export const companyReferences: Record<string, number[]> = {
  'X. Phỏng vấn Fsoft - IVS': [26, 27, 32, 33, 34],
  'XI. Phỏng vấn Niteco': [19, 20, 21, 22, 23, 24, 25, 32, 34, 40, 83, 97],
  'XII. Phỏng vấn Bosch': [4, 19, 25, 30, 32, 33, 82, 89, 103, 120],
  'XIII. Phỏng vấn Positive Thinking': [17, 25],
  'XIV. Phỏng vấn Globant': [18, 32, 34, 36, 40, 41, 42],
  'XV. Phỏng vấn NAB': [36, 38, 91],
  'XVII. Phỏng vấn LINE': [2, 4, 9, 10, 93],
};

export const additionalSources: Record<string, { title: string; url: string }> = {
  'Tương tác với Shadow DOM trong Selenium như thế nào?': { title: 'Selenium — Finding web elements', url: 'https://www.selenium.dev/documentation/webdriver/elements/finders/' },
  'Trong TestNG, @BeforeTest hay @BeforeClass chạy trước?': { title: 'TestNG — Annotations', url: 'https://testng.org/annotations.html' },
  'SpecFlow hooks và NUnit có vai trò gì?': { title: 'Reqnroll — SpecFlow end-of-life', url: 'https://reqnroll.net/news/2025/01/specflow-end-of-life-has-been-announced/' },
  'Đọc metrics và đặt điều kiện pass/fail trong k6 thế nào?': { title: 'Grafana k6 — Built-in metrics', url: 'https://grafana.com/docs/k6/latest/using-k6/metrics/reference/' },
};

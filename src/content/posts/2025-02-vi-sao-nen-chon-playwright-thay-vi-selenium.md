---
title: "Vì sao nên chọn Playwright thay vì Selenium?"
description: "So sánh Playwright và Selenium qua auto-waiting, locator, debug và CI; kèm ví dụ thực tế và tiêu chí lựa chọn cho dự án kiểm thử web."
pubDate: 2025-02-08
updatedDate: 2026-12-21
categories: ["playwright"]
tags: ["playwright", "selenium", "automation", "e2e-testing", "typescript"]
heroImage: "/images/posts/vi-sao-nen-chon-playwright-thay-vi-selenium/hero-screenshot-2025-02-08-at-4.16.33-in-the-afternoon.png"
draft: false
wpId: 285
wpSlug: "%f0%9f%8f%86-vi-sao-nen-chon-playwright-thay-vi-selenium"
---

Một bộ test tự động có giá trị khi nhóm phát triển tin tưởng vào kết quả và có thể tìm ra nguyên nhân thất bại nhanh chóng. Viết được thao tác click hay nhập liệu mới chỉ là bước đầu; chi phí thực sự nằm ở việc duy trì bộ test khi giao diện, dữ liệu và môi trường liên tục thay đổi.

**Với một dự án kiểm thử web mới, đặc biệt khi nhóm sử dụng TypeScript, Playwright là lựa chọn đáng ưu tiên đánh giá.** Cơ chế chờ, API thao tác và công cụ chẩn đoán lỗi giúp giảm nhiều phần việc phải tự tổ chức. Tuy nhiên, chuyển từ Selenium sang Playwright chỉ có ý nghĩa khi lợi ích đó lớn hơn chi phí chuyển đổi.

Bài viết này phân tích những khác biệt có ảnh hưởng trực tiếp đến công việc hằng ngày, kèm ví dụ và tiêu chí để lựa chọn phù hợp.

<section class="reading-guide" aria-label="Hướng dẫn đọc bài so sánh Playwright và Selenium">
<nav class="reading-toc" aria-labelledby="muc-luc">
<h2 id="muc-luc">Mục lục</h2>

1. [So sánh đúng phạm vi trước khi chọn công cụ](#so-sanh-pham-vi)
2. [Auto-waiting: giảm công sức đồng bộ với giao diện](#auto-waiting)
3. [Locator thể hiện ý định và dễ bảo trì hơn](#locator)
4. [API thao tác ngắn gọn nhưng vẫn cần hiểu đúng](#api-thao-tac)
5. [Trace Viewer giúp tìm nguyên nhân test thất bại](#trace-viewer)
6. [Cô lập phiên và kiểm soát dữ liệu kiểm thử](#co-lap-du-lieu)
7. [Chạy song song và đa trình duyệt: đo trên dự án thực tế](#chay-song-song)
8. [Khi nào nên chọn Playwright, khi nào nên giữ Selenium?](#lua-chon-cong-cu)
9. [Kết luận](#ket-luan)

</nav>

Chọn một mục để đi đến nội dung cần đọc. Nhấn vào tiêu đề từng phần để đóng hoặc mở nội dung.

<p data-section-controls hidden>
<button type="button" data-expand-all>Mở tất cả</button>
<button type="button" data-collapse-all>Thu gọn tất cả</button>
</p>

<details data-section id="so-sanh-pham-vi" open>
<summary><h2>1. So sánh đúng phạm vi trước khi chọn công cụ</h2></summary>

Cần phân biệt **Playwright**, thư viện điều khiển trình duyệt, với **Playwright Test**, test runner dành cho JavaScript/TypeScript. Những tính năng như cấu hình workers, reporter và retry trong bài thuộc Playwright Test. Playwright cũng hỗ trợ Python, Java và .NET, nhưng cách tích hợp với framework kiểm thử khác nhau theo ngôn ngữ. Vì vậy, dùng Java hay Python không tự động đồng nghĩa với việc phải chọn Selenium. Xem [các ngôn ngữ được Playwright hỗ trợ](https://playwright.dev/docs/languages).

Ở phía Selenium, nên đánh giá cả bộ công cụ đang sử dụng: WebDriver kết hợp với JUnit, TestNG hoặc pytest, hệ thống báo cáo và hạ tầng chạy test. So sánh một thư viện điều khiển trình duyệt với toàn bộ test runner mà bỏ qua các thành phần này dễ dẫn đến kết luận thiếu công bằng.

| Tiêu chí | Playwright / Playwright Test | Selenium và framework đi kèm |
| --- | --- | --- |
| Đồng bộ với giao diện | Tự chờ điều kiện thao tác; assertion kiểm tra lại trong thời gian cho phép | Chủ động thiết kế explicit wait phù hợp |
| Tổ chức bộ test | Playwright Test tích hợp fixtures, workers và reporter | Linh hoạt ghép với framework và công cụ của nhóm |
| Điều tra lỗi | Trace Viewer giúp xem lại diễn biến test | Chất lượng chẩn đoán phụ thuộc hệ thống log, ảnh và báo cáo đã tích hợp |
| Chạy song song | Cấu hình workers trong Playwright Test | Kết hợp framework chạy test và hạ tầng như Grid |
| Chi phí áp dụng | Hấp dẫn khi bắt đầu bộ test mới | Có lợi khi bộ test và hạ tầng hiện tại đã vận hành tốt |

</details>

<details data-section id="auto-waiting" open>
<summary><h2>2. Auto-waiting: giảm công sức đồng bộ với giao diện</h2></summary>

Giao diện web thường xuất hiện từng phần: nút đã có trong DOM nhưng còn bị lớp loading che, hoặc dữ liệu vẫn đang tải. Nếu test thao tác quá sớm, cùng một kịch bản có thể lúc thành công, lúc thất bại — thường được gọi là *flaky test*.

Trước khi thực hiện `click()`, Playwright kiểm tra các điều kiện như phần tử hiển thị, ổn định, nhận được sự kiện và đang được bật. Với assertion như `toHaveText()`, công cụ kiểm tra lại cho đến khi đạt điều kiện hoặc hết timeout. Cách làm này giảm nhu cầu tự viết các đoạn chờ lặp lại. Xem [cơ chế auto-waiting](https://playwright.dev/docs/actionability).

```typescript
// Giả sử page đã mở trang chỉnh sửa hồ sơ.
await page.getByRole('button', { name: 'Lưu thay đổi', exact: true }).click();
await expect(page.getByRole('status')).toHaveText('Đã lưu thay đổi');
```

Thành công của thao tác click chưa chứng minh dữ liệu đã lưu. Assertion phía sau mới xác nhận trạng thái mà người dùng cần nhìn thấy. Auto-waiting cũng không tự giải quyết dữ liệu sai, dịch vụ backend lỗi hoặc các test cùng sửa một tài khoản.

Selenium có explicit wait để xử lý việc đồng bộ. Nhóm cần chọn điều kiện phù hợp và áp dụng nhất quán; không nên thay bằng thời gian ngủ cố định, vì dễ vừa làm chậm test vừa không đủ chờ ở môi trường CI. Tài liệu [Waiting Strategies của Selenium](https://www.selenium.dev/documentation/webdriver/waits/) giải thích rõ các lựa chọn này.

</details>

<details data-section id="locator" open>
<summary><h2>3. Locator thể hiện ý định và dễ bảo trì hơn</h2></summary>

Một selector dài phụ thuộc vào cấu trúc HTML có thể hỏng khi nhóm frontend chỉ thêm một thẻ bao ngoài. Playwright cung cấp locator theo vai trò, nhãn và test ID để mô tả phần tử sát với mục đích của test hơn.

```typescript
await page.getByLabel('Email', { exact: true }).fill('qa@example.com');
await page.getByRole('button', { name: 'Đăng nhập', exact: true }).click();
```

Nên ưu tiên role và label khi giao diện có tên truy cập rõ ràng. Với phần tử khó định danh, nhóm có thể thống nhất `data-testid` làm hợp đồng giữa frontend và automation. Locator vẫn cần đủ cụ thể: nếu có nhiều nút cùng tên, hãy giới hạn trong form, hộp thoại hoặc khu vực tương ứng.

Đây là một cách tổ chức test có thể áp dụng rộng hơn, không phải đặc quyền của Playwright. Lợi thế nằm ở các API có sẵn giúp nhóm duy trì cách viết nhất quán. Xem [hướng dẫn locators](https://playwright.dev/docs/locators).

</details>

<details data-section id="api-thao-tac" open>
<summary><h2>4. API thao tác ngắn gọn nhưng vẫn cần hiểu đúng</h2></summary>

Các ví dụ dưới đây dùng Playwright TypeScript và Selenium Python để minh họa API tương ứng, không dùng số dòng giữa hai ngôn ngữ làm thước đo hiệu năng. Giả sử trang đã mở và các phần tử Selenium đã được tìm thấy, chờ sẵn sàng.

### Checkbox: đặt trạng thái mong muốn

```typescript
const agreement = page.getByRole('checkbox', { name: 'Tôi đồng ý' });
await agreement.check();
await expect(agreement).toBeChecked();
// Dùng agreement.uncheck() khi cần bỏ chọn.
```

```python
if not agreement.is_selected():
    agreement.click()
assert agreement.is_selected()
```

`check()` thể hiện rõ ý định “đảm bảo đã chọn”, tránh việc click vô tình bỏ chọn một checkbox đang bật.

### Nhập liệu: thay thế nội dung hiện có

```typescript
await page.getByLabel('Họ và tên', { exact: true }).fill('Nguyễn Minh An');
```

```python
name_input.clear()
name_input.send_keys("Nguyễn Minh An")
```

`fill()` phù hợp khi cần đặt giá trị cho ô nhập liệu. Nếu chức năng phụ thuộc vào sự kiện bàn phím ở từng ký tự, hãy cân nhắc `pressSequentially()` và kiểm tra đúng hành vi đó.

### Hover và dropdown

```typescript
await page.getByRole('button', { name: 'Sản phẩm', exact: true }).hover();
await page.getByLabel('Quốc gia', { exact: true }).selectOption('VN');
```

```python
from selenium.webdriver.common.action_chains import ActionChains
from selenium.webdriver.support.ui import Select

ActionChains(driver).move_to_element(products_button).perform()
Select(country_select).select_by_value("VN")
```

`selectOption()` và `Select` dành cho phần tử HTML `<select>`. Với dropdown tự xây bằng `div`, `button` hoặc `listbox`, cần mở danh sách rồi chọn mục bằng locator tương ứng. Tham khảo [API Locator của Playwright](https://playwright.dev/docs/api/class-locator).

</details>

<details data-section id="trace-viewer" open>
<summary><h2>5. Trace Viewer giúp tìm nguyên nhân test thất bại</h2></summary>

Một thông báo timeout thường chưa đủ để biết lỗi đến từ selector, giao diện hay dữ liệu. Trace Viewer cho phép xem lại từng bước, snapshot DOM, hoạt động mạng và thông tin liên quan trong lần chạy đã ghi trace. Điều này đặc biệt hữu ích khi lỗi chỉ xuất hiện trên CI. Xem [hướng dẫn Trace Viewer](https://playwright.dev/docs/trace-viewer-intro).

Ví dụ cấu hình Playwright Test:

```typescript
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries: process.env.CI ? 1 : 0,
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
});
```

Thay `baseURL` bằng địa chỉ ứng dụng cần kiểm thử. Với cấu hình này, trace được ghi ở lần retry đầu tiên; chạy local không bật retry nên cũng không tự có trace theo chế độ đó. Khi điều tra lỗi local, có thể chạy `npx playwright test --trace on`.

Retry giúp thu thập thêm thông tin nhưng không nên được dùng để che lỗi không ổn định. Nhóm vẫn cần theo dõi những test thất bại lần đầu rồi thành công khi chạy lại.

</details>

<details data-section id="co-lap-du-lieu" open>
<summary><h2>6. Cô lập phiên và kiểm soát dữ liệu kiểm thử</h2></summary>

Playwright Test mặc định tạo browser context riêng cho mỗi test, tách cookie và bộ nhớ trình duyệt giữa các test. Điều này giúp hạn chế việc test trước làm ảnh hưởng trạng thái đăng nhập của test sau. Tuy nhiên, browser context không tách dữ liệu ở backend: hai test dùng cùng tài khoản vẫn có thể ghi đè giỏ hàng hoặc hồ sơ của nhau. Xem [test isolation](https://playwright.dev/docs/browser-contexts).

Khi kiểm tra riêng hành vi giao diện, có thể mock phản hồi API để tạo tình huống xác định. Ví dụ sau giả định ứng dụng gọi `/api/products` và hiển thị thông báo khi danh sách rỗng:

```typescript
import { test, expect } from '@playwright/test';

test('hiển thị thông báo khi chưa có sản phẩm', async ({ page }) => {
  await page.route('**/api/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ items: [] }),
    });
  });

  await page.goto('/products');
  await expect(page.getByText('Chưa có sản phẩm', { exact: true })).toBeVisible();
});
```

Đăng ký route trước khi mở trang để bắt được request. Đường dẫn, cấu trúc JSON và thông báo phải khớp ứng dụng thực tế; đoạn test sử dụng `baseURL` từ cấu hình phía trên.

Mock giúp kiểm tra UI độc lập, nhưng test này không xác nhận API thật hoạt động đúng. Vẫn cần các luồng tích hợp chạy với backend thật. Xem [hướng dẫn mock API](https://playwright.dev/docs/mock/). Selenium cũng có các khả năng theo dõi và tương tác với trình duyệt qua [WebDriver BiDi](https://www.selenium.dev/documentation/webdriver/bidi/); cần kiểm tra tính năng cụ thể theo binding và trình duyệt trước khi so sánh.

</details>

<details data-section id="chay-song-song" open>
<summary><h2>7. Chạy song song và đa trình duyệt: đo trên dự án thực tế</h2></summary>

Playwright Test hỗ trợ chạy nhiều worker. Theo mặc định, các file test có thể chạy song song, còn các test trong cùng file chạy tuần tự; có thể thay đổi bằng cấu hình phù hợp. Tăng số worker chỉ có ích khi máy CI đủ tài nguyên và dữ liệu test được tách biệt. Xem [cơ chế parallelism](https://playwright.dev/docs/test-parallel).

Selenium cũng có thể chạy song song khi kết hợp framework kiểm thử và hạ tầng thực thi phù hợp. Bạn có thể xem hướng dẫn [chạy test song song với Selenium Java + TestNG và Playwright TypeScript](/posts/chay-parallel-selenium-java-testng-playwright-typescript/).

Về phạm vi trình duyệt, Playwright hỗ trợ Chromium, Firefox và WebKit, đồng thời có thể dùng các channel Chrome và Edge. **Chạy WebKit không đồng nghĩa đã kiểm thử đầy đủ Safari trên thiết bị Apple thực tế.** Hãy xác định rõ yêu cầu hỗ trợ trình duyệt, hệ điều hành và thiết bị trước khi thiết kế ma trận kiểm thử. Xem [các trình duyệt Playwright hỗ trợ](https://playwright.dev/docs/browsers).

Không nên kết luận Playwright luôn nhanh hơn chỉ từ kiến trúc giao tiếp. Một phép so sánh hữu ích cần cùng kịch bản, dữ liệu, số worker, tài nguyên CI và mức thu thập báo cáo. Hãy đo cả thời gian chạy lẫn tỷ lệ lỗi không ổn định và thời gian điều tra lỗi.

</details>

<details data-section id="lua-chon-cong-cu" open>
<summary><h2>8. Khi nào nên chọn Playwright, khi nào nên giữ Selenium?</h2></summary>

**Ưu tiên thử nghiệm Playwright** nếu đang xây bộ test web mới, nhóm quen TypeScript và muốn sử dụng chung một hệ thống fixtures, assertions, báo cáo và trace. Công cụ cũng đáng cân nhắc khi nhóm đang tốn nhiều công sức duy trì các đoạn chờ hoặc thiếu thông tin để điều tra lỗi CI.

**Tiếp tục đầu tư vào Selenium** nếu bộ test hiện tại đáng tin cậy, hạ tầng đã đáp ứng tốt và nhóm có nhiều thư viện dùng lại. Yêu cầu trình duyệt hoặc môi trường đặc thù cũng cần được kiểm chứng trước khi chuyển đổi. Một công cụ mới không tự động bù được chi phí viết lại hàng trăm kịch bản.

Nếu còn phân vân, hãy thực hiện một đợt thử nghiệm có giới hạn:

1. Chọn một nhóm kịch bản đại diện: đăng nhập, biểu mẫu, bảng dữ liệu và một luồng thường lỗi trên CI.
2. Triển khai bằng Playwright với dữ liệu độc lập và assertion theo kết quả nghiệp vụ.
3. Chạy lặp lại trên cùng điều kiện hạ tầng với bộ Selenium hiện tại.
4. So sánh thời gian viết, thời gian chạy, số lần thất bại không do sản phẩm và công sức điều tra.
5. Chỉ mở rộng khi kết quả cho thấy lợi ích rõ ràng; có thể duy trì hai bộ test trong giai đoạn chuyển tiếp.

</details>

<details data-section id="ket-luan" open>
<summary><h2>Kết luận</h2></summary>

Lý do thuyết phục để chọn Playwright nằm ở trải nghiệm xây dựng và vận hành bộ test: ít mã đồng bộ lặp lại, API diễn đạt rõ ý định và thông tin debug tập trung. Những lợi ích này đặc biệt phù hợp với dự án web mới sử dụng TypeScript.

Quyết định cuối cùng nên dựa trên yêu cầu trình duyệt, năng lực đội ngũ và số liệu từ chính dự án. Bộ test tốt là bộ test cung cấp phản hồi đáng tin cậy với chi phí duy trì hợp lý — dù được xây bằng Playwright hay Selenium.

</details>
</section>

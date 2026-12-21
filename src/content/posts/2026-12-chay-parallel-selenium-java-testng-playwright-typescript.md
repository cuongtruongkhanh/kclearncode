---
title: "Chạy test song song với Selenium Java + TestNG và Playwright TypeScript"
description: "Hướng dẫn cấu hình parallel bằng testng.xml và Playwright workers, quản lý WebDriver riêng, phân biệt DataProvider và tránh xung đột dữ liệu khi chạy test."
pubDate: 2026-12-21
categories: ["Selenium", "playwright", "Java"]
tags: ["automation", "parallel-testing", "testng", "playwright", "typescript"]
heroImage: "/images/posts/parallel-testing/hero.svg"
heroImageAlt: "Sơ đồ ba test chạy tuần tự trong 12 giây và chạy song song trên hai worker trong 7 giây, thời gian minh họa."
draft: false
---

Khi bộ test tự động ngày càng lớn, chạy từng test lần lượt khiến thời gian chờ kết quả kéo dài. **Parallel testing — chạy test song song — phân phối các test độc lập cho nhiều thread hoặc worker để thực thi cùng lúc.**

Bài viết này hướng dẫn cấu hình Selenium Java với TestNG và Playwright TypeScript. Ngoài cách bật parallel, chúng ta sẽ tìm hiểu cách tách browser, quản lý dữ liệu và tránh những lỗi chỉ xuất hiện khi nhiều test chạy đồng thời.

<section class="reading-guide" aria-label="Hướng dẫn chạy test song song">
<nav class="reading-toc" aria-labelledby="muc-luc">
<h2 id="muc-luc">Mục lục</h2>

1. [Chạy test song song hoạt động như thế nào?](#parallel-hoat-dong)
2. [Selenium Java + TestNG: cấu hình XML và WebDriver](#selenium-testng)
3. [Phân biệt parallel="methods" và parallel = true](#parallel-dataprovider)
4. [Playwright TypeScript: workers và fullyParallel](#playwright-typescript)
5. [So sánh Selenium + TestNG và Playwright](#so-sanh)
6. [Những lỗi thường gặp khi chạy parallel](#loi-thuong-gap)
7. [Checklist trước khi chạy và tài liệu tham khảo](#checklist)

</nav>

Nhấn mũi tên cạnh tiêu đề để đóng hoặc mở từng phần. Chọn một mục trong mục lục để đi thẳng đến nội dung cần đọc.

<p data-section-controls hidden>
<button type="button" data-expand-all>Mở tất cả</button>
<button type="button" data-collapse-all>Thu gọn tất cả</button>
</p>

<details data-section id="parallel-hoat-dong" open>
<summary><h2>1. Chạy test song song hoạt động như thế nào?</h2></summary>

Giả sử bộ test có ba công việc:

| Test | Thời gian giả định |
|---|---:|
| Đăng nhập | 5 giây |
| Tìm kiếm | 3 giây |
| Giỏ hàng | 4 giây |

Nếu chạy tuần tự, tổng thời gian khoảng **12 giây**. Với hai thread hoặc worker, một lịch chạy có thể là:

```text
Worker 1: Đăng nhập [0–5 giây]
Worker 2: Tìm kiếm  [0–3 giây] → Giỏ hàng [3–7 giây]
```

Tổng thời gian khi đó khoảng **7 giây**. Worker hoàn thành sớm sẽ nhận test tiếp theo, không cần đợi worker còn lại.

Đây là ví dụ lý tưởng, không phải thứ tự chạy được đảm bảo. Thời gian thực tế còn phụ thuộc vào khởi động browser, CPU, RAM, tốc độ mạng và khả năng xử lý của ứng dụng.

Chạy song song cũng không làm các dòng lệnh bên trong một test chạy cùng lúc. Các bước mở trang, nhập dữ liệu và kiểm tra kết quả vẫn thực hiện theo thứ tự của test đó.

</details>

<details data-section id="selenium-testng" open>
<summary><h2>2. Selenium Java + TestNG: cấu hình XML và WebDriver</h2></summary>

Selenium cung cấp API điều khiển browser. **TestNG chịu trách nhiệm tổ chức và phân phối các test vào thread.**

Ví dụ dưới đây dành cho project đã có Java, Maven, Chrome và các dependency `org.seleniumhq.selenium:selenium-java`, `org.testng:testng`. Các dependency dùng cho test nên đặt trong scope `test` và được cố định phiên bản phù hợp với project.

### Cấu trúc project

```text
selenium-parallel/
├── pom.xml
├── testng.xml
└── src/test/java/tests/
    ├── BaseTest.java
    └── ExampleTest.java
```

### Bước 1: Cấu hình testng.xml

```xml
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">

<suite name="Parallel Suite" parallel="methods" thread-count="2">
    <test name="Example Tests">
        <classes>
            <class name="tests.ExampleTest"/>
        </classes>
    </test>
</suite>
```

Hai thuộc tính này làm hai việc khác nhau:

| Thuộc tính | Ý nghĩa |
|---|---|
| `parallel="methods"` | Chọn đơn vị phân chia là từng method có annotation `@Test` |
| `thread-count="2"` | Cấu hình pool gồm hai thread cho cách chạy này |

Nếu có mười method độc lập, TestNG phân phối chúng cho hai thread; không tạo mười thread chạy cùng lúc. Các method có thể thuộc cùng class hoặc khác class.

TestNG còn hỗ trợ các chế độ sau:

| Giá trị `parallel` | Cách phân chia công việc |
|---|---|
| `methods` | Chạy song song các method `@Test` |
| `classes` | Chạy song song các class; method trong cùng class chạy trên cùng thread |
| `tests` | Chạy song song các khối `<test>` trong XML |
| `instances` | Chạy song song các instance của test class |

**Lưu ý:** `parallel="tests"` nói đến thẻ `<test>` trong XML, không phải annotation `@Test`. Nếu suite chỉ có một khối `<test>`, chế độ này không làm các method bên trong tự chạy song song. Xem [tài liệu TestNG](https://testng.org/documentation.html).

### Bước 2: Tạo WebDriver riêng cho từng test

Khi các method chạy đồng thời trên cùng một instance của class, dùng chung một field `WebDriver` có thể gây xung đột. Test này có thể điều hướng hoặc đóng browser mà test khác đang sử dụng.

Tạo `BaseTest.java` để quản lý driver theo thread:

```java
package tests;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;

public abstract class BaseTest {

    private final ThreadLocal<WebDriver> drivers = new ThreadLocal<>();

    @BeforeMethod
    public void setUp() {
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new");
        drivers.set(new ChromeDriver(options));
    }

    protected WebDriver driver() {
        return drivers.get();
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        WebDriver currentDriver = drivers.get();
        try {
            if (currentDriver != null) {
                currentDriver.quit();
            }
        } finally {
            drivers.remove();
        }
    }
}
```

- `@BeforeMethod` tạo browser mới trước mỗi test.
- `ThreadLocal` lưu driver riêng cho thread đang chạy.
- `@AfterMethod(alwaysRun = true)` dọn dẹp kể cả khi test thất bại.
- `remove()` xóa tham chiếu driver khỏi thread sau khi sử dụng.

```text
Thread 1 → setUp → Browser A → Test A → quit → remove
Thread 2 → setUp → Browser B → Test B → quit → remove
```

`ThreadLocal` không tự biến một driver dùng chung thành thread-safe. Mỗi lần thiết lập test vẫn phải tạo driver riêng. [Tài liệu Selenium về quản lý thread](https://www.selenium.dev/documentation/webdriver/support_features/thread_guard/) cũng lưu ý rằng ThreadGuard không thay thế việc dùng ThreadLocal để quản lý driver khi chạy parallel.

### Bước 3: Viết các test độc lập

Tạo `ExampleTest.java`:

```java
package tests;

import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class ExampleTest extends BaseTest {

    @Test
    public void titleShouldBeCorrect() {
        printThread("titleShouldBeCorrect");
        driver().get("https://example.com");
        Assert.assertEquals(driver().getTitle(), "Example Domain");
    }

    @Test
    public void headingShouldBeVisible() {
        printThread("headingShouldBeVisible");
        driver().get("https://example.com");
        Assert.assertTrue(
            driver().findElement(By.tagName("h1")).isDisplayed()
        );
    }

    @Test
    public void headingShouldHaveCorrectText() {
        printThread("headingShouldHaveCorrectText");
        driver().get("https://example.com");
        Assert.assertEquals(
            driver().findElement(By.tagName("h1")).getText(),
            "Example Domain"
        );
    }

    private void printThread(String testName) {
        System.out.printf(
            "%s | Thread: %s%n",
            testName,
            Thread.currentThread().getName()
        );
    }
}
```

Mỗi test tự mở trang và kiểm tra kết quả. Không test nào cần trạng thái do test trước để lại. Log tên thread giúp quan sát việc phân phối test.

### Bước 4: Chạy suite bằng Maven

Thêm plugin sau vào phần `<build><plugins>` trong `pom.xml` hiện có. Nếu đã có plugin Surefire, cập nhật cấu hình của nó thay vì khai báo trùng.

Ví dụ cố định **Maven Surefire 3.5.4**, phiên bản có hỗ trợ cách cấu hình TestNG `suiteXmlFiles` dưới đây. Khi nâng cấp plugin, cần đối chiếu hướng dẫn tích hợp TestNG của phiên bản đích. [Tài liệu Maven Surefire 3.5.4](https://maven.apache.org/surefire-archives/surefire-3.5.4/maven-surefire-plugin/examples/testng.html)

```xml
<build>
    <plugins>
        <plugin>
            <groupId>org.apache.maven.plugins</groupId>
            <artifactId>maven-surefire-plugin</artifactId>
            <version>3.5.4</version>
            <configuration>
                <suiteXmlFiles>
                    <suiteXmlFile>testng.xml</suiteXmlFile>
                </suiteXmlFiles>
            </configuration>
        </plugin>
    </plugins>
</build>
```

Chạy từ thư mục chứa `pom.xml`:

```bash
mvn clean test
```

Bạn cũng có thể chạy trực tiếp `testng.xml` dưới dạng TestNG suite trong IDE có hỗ trợ TestNG. Chạy riêng một method trong IDE không tự động áp dụng cấu hình XML này.

Nếu cần browser chạy trên nhiều máy, dùng Selenium Grid và `RemoteWebDriver`. TestNG vẫn điều phối việc chạy đồng thời; Grid cung cấp các browser session từ xa. Chạy song song trên máy local không bắt buộc có Grid.

</details>

<details data-section id="parallel-dataprovider" open>
<summary><h2>3. Phân biệt parallel="methods" và parallel = true</h2></summary>

Tên thuộc tính giống nhau nhưng kiểu giá trị và nơi cấu hình khác nhau:

| Cú pháp | Nơi sử dụng | Mục đích |
|---|---|---|
| `parallel="methods"` | File `testng.xml` | Chạy song song các method |
| `@DataProvider(parallel = true)` | Java annotation | Chạy song song các bộ dữ liệu của test |

Ví dụ sau đặt trong một class kế thừa `BaseTest` ở phần trên. Bổ sung import `org.testng.annotations.DataProvider`, `org.testng.annotations.Test` và `org.testng.Assert`:

```java
@DataProvider(name = "pages", parallel = true)
public Object[][] pages() {
    return new Object[][] {
        {"https://example.com", "Example Domain"},
        {"https://example.org", "Example Domain"}
    };
}

@Test(dataProvider = "pages")
public void titleShouldMatch(String url, String expectedTitle) {
    driver().get(url);
    Assert.assertEquals(driver().getTitle(), expectedTitle);
}
```

Ở đây, **cùng một method** `titleShouldMatch()` được gọi với hai bộ dữ liệu. Các lần gọi có thể chạy đồng thời, mỗi lần có browser riêng nhờ vòng đời trong `BaseTest`.

DataProvider có cấu hình pool riêng trong XML:

```xml
<suite name="Data Suite" data-provider-thread-count="2">
    <!-- Khai báo test và class -->
</suite>
```

Không nên mặc định `thread-count` giới hạn cả DataProvider. Nếu kết hợp nhiều cơ chế parallel, cần kiểm tra các pool đang được cấu hình. Xem [tài liệu TestNG DataProvider](https://testng.org/parameters.html).

Một trường hợp khác là lặp lại cùng method nhiều lần:

```java
@Test(invocationCount = 6, threadPoolSize = 3)
public void repeatedTest() {
    // Chạy tổng cộng 6 lần, sử dụng pool gồm 3 thread
}
```

`invocationCount` quy định số lần gọi; `threadPoolSize` quy định số thread cho các lần gọi đó. Đây không phải cách bật parallel cho mọi method trong project.

</details>

<details data-section id="playwright-typescript" open>
<summary><h2>4. Playwright TypeScript: workers và fullyParallel</h2></summary>

Playwright Test tích hợp sẵn test runner và cơ chế chạy song song. Nếu bắt đầu project mới, chạy:

```bash
npm init playwright@latest
```

Chọn TypeScript và cài browser khi được hỏi. Lệnh tạo cấu hình cùng test mẫu. Xem [hướng dẫn cài đặt Playwright](https://playwright.dev/docs/intro).

### Bước 1: Cấu hình playwright.config.ts

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  use: {
    browserName: 'chromium',
    headless: true,
  },
});
```

Playwright sử dụng **worker process độc lập**, khác với các thread trong cùng JVM của ví dụ TestNG.

- Mặc định: các file test có thể chạy song song; các test trong cùng file chạy tuần tự.
- `fullyParallel: true`: cho phép chạy song song cả các test trong cùng file.
- `workers: 2`: giới hạn tối đa hai worker process.

### Bước 2: Viết test với fixture page

Tạo `tests/example.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test('title should be correct', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Example Domain');
});

test('heading should be visible', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(
    page.getByRole('heading', { name: 'Example Domain' })
  ).toBeVisible();
});

test('heading should have correct text', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page.locator('h1')).toHaveText('Example Domain');
});
```

Fixture `page` cung cấp trang trong browser context riêng cho từng test. Context tách trạng thái như cookie và local storage; browser process có thể được tái sử dụng giữa các test. Vì vậy, bạn không cần tự viết cơ chế `ThreadLocal` như ví dụ Selenium.

### Bước 3: Chạy test

```bash
npx playwright test
```

Ghi đè số worker khi chạy:

```bash
npx playwright test --workers=4
```

Để kiểm tra một lỗi có liên quan đến parallel hay không, thử chạy với một worker:

```bash
npx playwright test --workers=1
```

### Chỉ bật parallel trong một file

Nếu chưa muốn bật `fullyParallel` cho toàn project, có thể bỏ tùy chọn đó và thêm cấu hình vào file cần chạy song song:

```typescript
import { test, expect } from '@playwright/test';

test.describe.configure({ mode: 'parallel' });

test('first test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Example Domain');
});

test('second test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page.locator('h1')).toBeVisible();
});
```

Các test parallel không nên dựa vào biến toàn cục hoặc trạng thái do test khác tạo. Không giả định `beforeAll` chỉ chạy đúng một lần cho toàn bộ quá trình thực thi song song: các test ở chế độ parallel chạy các hook liên quan riêng cho chúng. Xem [tài liệu Playwright Parallelism](https://playwright.dev/docs/test-parallel).

</details>

<details data-section id="so-sanh" open>
<summary><h2>5. So sánh Selenium + TestNG và Playwright</h2></summary>

| Nội dung | Selenium Java + TestNG | Playwright TypeScript |
|---|---|---|
| Bộ điều phối | TestNG | Playwright Test |
| File cấu hình chính | `testng.xml` | `playwright.config.ts` |
| Parallel trong cùng class/file | `parallel="methods"` | `fullyParallel: true` |
| Giới hạn trong ví dụ | `thread-count="2"` | `workers: 2` |
| Đơn vị thực thi | Thread trong JVM | Worker process |
| Tách browser state | Driver riêng cho từng test | Fixture page và context riêng |
| Lệnh chạy | `mvn clean test` | `npx playwright test` |

Thread của TestNG và worker process của Playwright có cơ chế khác nhau. Cùng đặt giá trị `4` không có nghĩa hai bộ công cụ sử dụng cùng lượng tài nguyên hoặc đạt cùng tốc độ. Hãy đo trên chính bộ test và môi trường chạy của bạn.

</details>

<details data-section id="loi-thuong-gap" open>
<summary><h2>6. Những lỗi thường gặp khi chạy parallel</h2></summary>

### Dùng chung browser hoặc page

Trong Selenium, dùng chung `static WebDriver` có thể khiến các test điều khiển cùng browser. Trong Playwright, tự chia sẻ một page giữa nhiều test cũng làm mất khả năng cách ly. Mỗi test cần driver hoặc context riêng và vòng đời dọn dẹp rõ ràng.

### Dùng chung dữ liệu có thể thay đổi

Hai browser độc lập vẫn có thể xung đột nếu cùng sửa giỏ hàng của một tài khoản hoặc cùng xóa một bản ghi. Với test có thao tác ghi, hãy tạo dữ liệu riêng cho từng test hoặc phân bổ tài khoản riêng.

**Browser context chỉ tách trạng thái phía trình duyệt; nó không tách dữ liệu trên server.**

### Phụ thuộc thứ tự chạy

Một chuỗi như sau khó chạy parallel an toàn:

```text
Test A tạo tài khoản
    ↓
Test B sửa tài khoản do A tạo
    ↓
Test C xóa tài khoản đó
```

Mỗi test nên tự chuẩn bị dữ liệu cần thiết. Nếu đang kiểm tra trọn vẹn luồng tạo → sửa → xóa, có thể đặt các bước trong cùng một test. Cấu hình parallel không loại bỏ được các quan hệ phụ thuộc có thật.

### Tăng số worker quá cao

Nhiều browser đồng thời có thể làm CPU và RAM quá tải, khiến test chậm hơn hoặc timeout. Bắt đầu với hai worker hoặc thread, đo thời gian và tài nguyên, rồi tăng dần. CI thường cần cấu hình khác máy cá nhân.

### Dùng thời gian chờ cố định

`Thread.sleep()` hoặc `page.waitForTimeout()` dễ thiếu ổn định khi tải hệ thống thay đổi. Với Selenium, ưu tiên explicit wait cho điều kiện cần kiểm tra. Với Playwright, tận dụng locator và assertion có cơ chế chờ phù hợp.

### Ghi đè screenshot, file tải xuống hoặc báo cáo

Nếu nhiều test cùng ghi vào `screenshot.png`, kết quả có thể bị ghi đè. Tạo tên hoặc thư mục riêng theo test và lần thực thi. Với Playwright, có thể dùng `testInfo.outputPath()` để lấy đường dẫn output dành cho test.

</details>

<details data-section id="checklist" open>
<summary><h2>7. Checklist trước khi chạy và tài liệu tham khảo</h2></summary>

- Mỗi test tự chuẩn bị dữ liệu và không dựa vào thứ tự chạy.
- Mỗi test có driver hoặc browser context riêng.
- Tài khoản, bản ghi và file output không xung đột khi test chạy đồng thời.
- Browser và dữ liệu tạm được dọn dẹp cả khi test thất bại.
- Bắt đầu với hai thread/worker và đo trước khi tăng.
- Chạy đúng suite hoặc file cấu hình đã thiết lập.

Chạy parallel hiệu quả bắt đầu từ test độc lập. Khi mỗi test tự chuẩn bị dữ liệu, quản lý trạng thái riêng và dọn dẹp sau khi hoàn thành, điều chỉnh `thread-count` hoặc `workers` sẽ giúp rút ngắn thời gian phản hồi của bộ test.

### Đọc thêm từ tài liệu chính thức

- [TestNG: cấu hình parallel và thread pool](https://testng.org/documentation.html)
- [TestNG: DataProvider](https://testng.org/parameters.html)
- [Selenium: ThreadGuard và ThreadLocal](https://www.selenium.dev/documentation/webdriver/support_features/thread_guard/)
- [Selenium Grid](https://www.selenium.dev/documentation/grid/)
- [Maven Surefire 3.5.4: chạy TestNG suite XML](https://maven.apache.org/surefire-archives/surefire-3.5.4/maven-surefire-plugin/examples/testng.html)
- [Playwright: cài đặt](https://playwright.dev/docs/intro)
- [Playwright: parallelism](https://playwright.dev/docs/test-parallel)

</details>
</section>

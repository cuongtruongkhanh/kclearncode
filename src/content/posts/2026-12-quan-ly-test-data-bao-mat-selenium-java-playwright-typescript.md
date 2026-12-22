---
title: "Quản lý test data bảo mật với Selenium Java và Playwright TypeScript"
description: "Phân loại 5 nhóm test data, chọn nơi lưu, lấy secrets bằng AWS SDK và quản lý vòng đời dữ liệu bằng TestNG, Playwright fixture với ví dụ code."
pubDate: 2026-12-22
categories: ["Selenium", "playwright", "Java"]
tags: ["automation", "test-data", "security", "testng", "typescript"]
heroImage: "/images/posts/test-data/hero.svg"
heroImageAlt: "Năm nhóm dữ liệu automation: dataset, dữ liệu động, cấu hình, secrets và dữ liệu phát sinh; đi qua test runner với quyền truy cập và vòng đời riêng."
draft: false
---

Khi bắt đầu viết automation, chúng ta thường đặt tài khoản vào một file Excel, tạo vài biến dùng chung rồi chạy test. Cách này có thể đủ cho một bản demo. Nhưng khi khách hàng yêu cầu bảo mật dữ liệu, hoặc bộ test bắt đầu chạy song song trên CI, câu hỏi sẽ khác: **dữ liệu nằm ở đâu, ai được đọc, được lấy lúc nào và có còn sót lại trong report không?**

Bài viết này chia test data thành năm nhóm và minh họa cách xử lý trên Selenium Java + TestNG và Playwright TypeScript. AWS Secrets Manager được dùng làm ví dụ cụ thể; nếu khách hàng dùng Azure Key Vault, bạn có thể thay lớp đọc secret mà giữ nguyên cách tổ chức test.

Các đoạn code là mẫu tích hợp cho project hiện có, không phải một ứng dụng demo chạy độc lập. Ví dụ Java dùng Java 17+, Selenium 4, TestNG, Jackson 2 và AWS SDK for Java 2.x. Ví dụ TypeScript dùng Playwright Test và AWS SDK for JavaScript v3. Hãy cố định phiên bản dependency theo project, không tự động lấy phiên bản mới nhất trong CI.

<section class="reading-guide" aria-label="Hướng dẫn quản lý test data bảo mật">
<nav class="reading-toc" aria-labelledby="muc-luc">
<h2 id="muc-luc">Mục lục</h2>

1. [Phân loại data trước khi chọn nơi lưu](#phan-loai-data)
2. [Data cố định: tách dataset khỏi logic test](#data-co-dinh)
3. [Cấu hình môi trường: đọc sớm và kiểm tra trước khi chạy](#cau-hinh-moi-truong)
4. [Secrets: lấy lúc chạy bằng danh tính của runner](#secrets)
5. [Data động: factory tạo input, API tạo trạng thái](#data-dong)
6. [Data phát sinh: giữ trong phạm vi từng test](#data-phat-sinh)
7. [Đưa lên CI: dữ liệu an toàn đến đâu phụ thuộc cả pipeline](#ci-pipeline)
8. [Chọn cách xử lý theo vòng đời dữ liệu](#vong-doi-du-lieu)

</nav>

Nhấn mũi tên cạnh tiêu đề để đóng hoặc mở từng phần. Chọn một mục trong mục lục để đi thẳng đến nội dung cần đọc.

<p data-section-controls hidden>
<button type="button" data-expand-all>Mở tất cả</button>
<button type="button" data-collapse-all>Thu gọn tất cả</button>
</p>

<details data-section id="phan-loai-data" open>
<summary><h2>1. Phân loại data trước khi chọn nơi lưu</h2></summary>

| Loại data | Ví dụ | Nơi lưu | Cách lấy |
|---|---|---|---|
| Data cố định | Input validation, expected message | Repository nếu không nhạy cảm; kho private nếu nhạy cảm | Đọc file hoặc API có xác thực |
| Data động | User, đơn hàng mới | Input trong bộ nhớ; bản ghi trong backend test | Factory + API tạo dữ liệu |
| Cấu hình môi trường | Base URL, timeout | Config và biến môi trường CI | Đọc, kiểm tra rồi truyền vào test |
| Secrets | Password, API token | Secret Manager của khách hàng | SDK + danh tính được cấp quyền |
| Data phát sinh | User ID, order ID, session token | Context riêng của từng test | Nhận từ API/UI và truyền trực tiếp |

Đây là phân loại theo mục đích sử dụng. **Mức độ nhạy cảm là một chiều phân loại khác:** một file JSON cố định vẫn có thể chứa thông tin cá nhân; token phát sinh sau khi đăng nhập vẫn là secret.

Không nên mặc định “đưa vào biến môi trường là bảo mật”. Biến môi trường là cách truyền cấu hình vào process. Chúng vẫn có thể bị lộ qua debug, process dump hoặc một bước CI không đáng tin cậy.

</details>

<details data-section id="data-co-dinh" open>
<summary><h2>2. Data cố định: tách dataset khỏi logic test</h2></summary>

Với input giả lập không nhạy cảm, dùng JSON trong repository để dễ review và version cùng code. Ví dụ `email-cases.json`:

```json
[
  { "id": "missing-at", "email": "abc.example.com", "expected": "Email không hợp lệ" },
  { "id": "missing-domain", "email": "abc@", "expected": "Email không hợp lệ" }
]
```

### Selenium Java: đọc JSON bằng DataProvider

Đặt file tại `src/test/resources/data/email-cases.json`. Project cần `com.fasterxml.jackson.core:jackson-databind` bên cạnh Selenium và TestNG. Ví dụ dùng package mặc định cho gọn; mỗi public class đặt trong file cùng tên.

```java
import com.fasterxml.jackson.databind.ObjectMapper;
import org.testng.annotations.DataProvider;
import java.io.InputStream;
import java.util.Arrays;

public class EmailData {
    public record EmailCase(String id, String email, String expected) {}

    @DataProvider(name = "invalidEmails", parallel = true)
    public static Object[][] invalidEmails() throws Exception {
        try (InputStream input = EmailData.class.getResourceAsStream(
                "/data/email-cases.json")) {
            if (input == null) {
                throw new IllegalStateException("Thiếu email-cases.json");
            }
            EmailCase[] cases = new ObjectMapper()
                .readValue(input, EmailCase[].class);
            return Arrays.stream(cases)
                .map(item -> new Object[] { item })
                .toArray(Object[][]::new);
        }
    }
}
```

Trong test, nhận `EmailData.EmailCase` làm tham số và dùng `data.email()`, `data.expected()`. Không đặt WebDriver dùng chung trong DataProvider. Ví dụ test đầy đủ nằm ở phần cuối bài.

TestNG hỗ trợ cung cấp nhiều bộ tham số qua `@DataProvider`. Tuy nhiên, runner có thể đưa tham số vào report; vì vậy **không truyền nguyên object chứa password hoặc dữ liệu khách hàng làm tham số test**. Với dataset nhạy cảm, chỉ truyền mã scenario không nhạy cảm rồi lấy dữ liệu trong thân test. [Tài liệu TestNG](https://testng.org/parameters.html)

### Playwright TypeScript: tạo test từ dataset

Đặt JSON tại `tests/data/email-cases.json`, bật `resolveJsonModule` trong `tsconfig.json` của project TypeScript.

```typescript
import { test, expect } from '@playwright/test';
import cases from './data/email-cases.json';

for (const data of cases) {
  test(`email validation: ${data.id}`, async ({ page }) => {
    await page.goto('/register');
    await page.getByLabel('Email', { exact: true }).fill(data.email);
    await page.getByRole('button', { name: 'Đăng ký' }).click();
    await expect(page.getByTestId('email-error')).toHaveText(data.expected);
  });
}
```

URL, locator và expected message là quy ước của ứng dụng minh họa. Mỗi case cần ID duy nhất, không chứa thông tin cá nhân. Playwright hỗ trợ tạo các test từ dataset theo cách này. [Parameterized tests](https://playwright.dev/docs/test-parameterize)

### Nếu dataset cố định là dữ liệu nhạy cảm?

Lưu dataset trong database test hoặc object storage private do khách hàng quản lý, có mã hóa, phân quyền và audit. Repository chỉ giữ mã như `customer-with-active-contract`; khi chạy, test gọi API nội bộ để lấy đúng bản ghi được cấp.

Ưu tiên dữ liệu tổng hợp. Nếu cần dữ liệu lấy từ production, việc xử lý ẩn danh và quyền sử dụng phải theo chính sách khách hàng. Đổi tên nhưng giữ nguyên số điện thoại hoặc nội dung giao dịch chưa đủ để coi dataset là an toàn.

</details>

<details data-section id="cau-hinh-moi-truong" open>
<summary><h2>3. Cấu hình môi trường: đọc sớm và kiểm tra trước khi chạy</h2></summary>

Trong ví dụ này, CI cung cấp bốn giá trị:

```text
BASE_URL=https://staging.example.com
DATA_API_URL=https://test-data.staging.example.com
AWS_REGION=ap-southeast-1
TEST_SECRET_ID=automation/staging/data-api
```

Đây là địa chỉ và tên tham chiếu minh họa, không phải credentials. API test data là dịch vụ riêng của dự án, cần tồn tại trước khi chạy các ví dụ tiếp theo. Hệ thống CI nên giới hạn URL/môi trường được phép để tránh chạy nhầm production hoặc gửi token đến host ngoài dự kiến.

### Java: cấu hình bất biến

```java
public record TestConfig(
    String baseUrl, String dataApiUrl, String region, String secretId
) {
    public static String required(String name) {
        String value = System.getenv(name);
        if (value == null || value.isBlank()) {
            throw new IllegalStateException("Thiếu cấu hình: " + name);
        }
        return value;
    }

    public static TestConfig load() {
        return new TestConfig(
            required("BASE_URL"), required("DATA_API_URL"),
            required("AWS_REGION"), required("TEST_SECRET_ID")
        );
    }
}
```

### TypeScript: dùng chung cho runner và helper

File `support/config.ts`:

```typescript
function required(name: string): string {
  const value = process.env[name];
  if (!value?.trim()) throw new Error(`Thiếu cấu hình: ${name}`);
  return value;
}

export const config = Object.freeze({
  baseURL: required('BASE_URL'),
  dataApiURL: required('DATA_API_URL'),
  region: required('AWS_REGION'),
  secretId: required('TEST_SECRET_ID'),
});
```

File `playwright.config.ts`:

```typescript
import { defineConfig } from '@playwright/test';
import { config } from './support/config';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: config.baseURL,
    trace: 'off',
    screenshot: 'off',
    video: 'off',
  },
});
```

Tắt các artifact tự động là lựa chọn trong ví dụ có dữ liệu nhạy cảm này. Nếu team cần bật để debug, hãy xác định dữ liệu được phép ghi, người được tải và thời hạn lưu. Cấu hình trên không vô hiệu hóa log do code hoặc reporter khác tự tạo.

</details>

<details data-section id="secrets" open>
<summary><h2>4. Secrets: lấy lúc chạy bằng danh tính của runner</h2></summary>

Secret được quản lý trong AWS Secrets Manager, ở dạng JSON có trường `apiToken`. Token này chỉ được phép gọi API test data của staging.

Luồng truy cập:

```text
CI runner → danh tính cloud ngắn hạn → Secret Manager
                                         ↓
                                  apiToken trong RAM
                                         ↓
                                   API test data
```

Runner trên AWS có thể dùng IAM role. CI bên ngoài có thể dùng OIDC để nhận quyền ngắn hạn; trên máy cá nhân dùng phiên SSO được cấp quyền. Việc cấu hình identity phải làm trước: SDK không tự tạo quyền truy cập. Không thêm access key dài hạn vào code để “chữa” lỗi thiếu credentials.

Giới hạn role ở `secretsmanager:GetSecretValue` trên đúng secret ARN; nếu dùng customer-managed KMS key, cần quyền `kms:Decrypt` phù hợp. Với OIDC, giới hạn trust theo repository và branch/environment được phép. [AWS GetSecretValue](https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html), [GitHub OIDC](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-cloud-providers)

### Java: AWS SDK v2

Thêm dependency `software.amazon.awssdk:secretsmanager` và quản lý phiên bản bằng AWS SDK BOM của project. Nếu dùng SSO local, bổ sung các module SSO theo cấu hình SDK của bạn.

File `SecretProvider.java`:

```java
import com.fasterxml.jackson.databind.ObjectMapper;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.secretsmanager.SecretsManagerClient;
import software.amazon.awssdk.services.secretsmanager.model.GetSecretValueRequest;

public final class SecretProvider {
    private SecretProvider() {}

    public static String apiToken(TestConfig config) throws Exception {
        try (var client = SecretsManagerClient.builder()
                .region(Region.of(config.region())).build()) {
            String raw = client.getSecretValue(GetSecretValueRequest.builder()
                .secretId(config.secretId()).build()).secretString();
            if (raw == null) {
                throw new IllegalStateException("Secret phải là JSON dạng chuỗi");
            }
            com.fasterxml.jackson.databind.JsonNode root;
            try {
                root = new ObjectMapper().readTree(raw);
            } catch (com.fasterxml.jackson.core.JsonProcessingException e) {
                // Không đính kèm raw secret hoặc lỗi parser chứa nội dung nguồn.
                throw new IllegalStateException("Secret không đúng JSON");
            }
            var token = root == null ? null : root.get("apiToken");
            if (token == null || !token.isTextual()
                    || token.asText().isBlank()) {
                throw new IllegalStateException("Secret thiếu apiToken hợp lệ");
            }
            return token.asText();
        }
    }
}
```

Client dùng cơ chế tìm credentials mặc định của SDK. Code không đọc hoặc in access key. Tham khảo cách gọi chính thức tại [AWS SDK for Java](https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets-java-sdk.html).

### TypeScript: AWS SDK v3

Thêm `@aws-sdk/client-secrets-manager` vào dev dependencies của project test và commit lockfile. File `support/secrets.ts`:

```typescript
import {
  SecretsManagerClient, GetSecretValueCommand,
} from '@aws-sdk/client-secrets-manager';
import { config } from './config';

export async function getApiToken(): Promise<string> {
  const client = new SecretsManagerClient({ region: config.region });
  try {
    const result = await client.send(new GetSecretValueCommand({
      SecretId: config.secretId,
    }));
    if (!result.SecretString) throw new Error('Secret phải là chuỗi JSON');

    let value: unknown;
    try {
      value = JSON.parse(result.SecretString);
    } catch {
      throw new Error('Secret không đúng JSON');
    }
    if (typeof value !== 'object' || value === null ||
        !('apiToken' in value) || typeof value.apiToken !== 'string' ||
        !value.apiToken.trim()) {
      throw new Error('Secret thiếu apiToken hợp lệ');
    }
    return value.apiToken;
  } finally {
    client.destroy();
  }
}
```

Đây là mẫu đọc `SecretString` qua SDK v3; không hỗ trợ `SecretBinary`. [AWS SDK for JavaScript](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/javascript_secrets-manager_code_examples.html)

Các ví dụ đọc secret theo lần cần dùng để dễ theo dõi. Với suite lớn, có thể cache trong bộ nhớ theo worker với TTL phù hợp và xử lý rotation. Không ghi secret xuống file cache. Giữ trong RAM giảm việc lưu ra đĩa nhưng không bảo đảm xóa sạch chuỗi khỏi bộ nhớ của Java/Node.js.

</details>

<details data-section id="data-dong" open>
<summary><h2>5. Data động: factory tạo input, API tạo trạng thái</h2></summary>

Giả sử dự án có API nội bộ với contract sau. Đây là API minh họa do team backend/test tooling triển khai, không có sẵn trong Selenium hoặc Playwright:

| Request | Contract |
|---|---|
| `POST /test-support/customers` | Nhận `{email, runId}`, trả `201` và `{id, email}` |
| `DELETE /test-support/customers/{id}` | Trả `204`; `404` nghĩa là đã được xóa |

API nhận `Authorization: Bearer ...`, chỉ hoạt động trong môi trường test. Backend phải kiểm tra quyền sở hữu dữ liệu của identity/run, giới hạn quyền xóa và có TTL cho bản ghi test. Không chỉ dựa vào `runId` do client gửi để quyết định quyền.

### Java: factory và API client

File `CustomerInput.java`:

```java
import java.util.UUID;

public record CustomerInput(String email, String runId) {
    public static CustomerInput fresh() {
        String runId = UUID.randomUUID().toString();
        return new CustomerInput("qa-" + runId + "@example.com", runId);
    }
}
```

File `CustomerApi.java`, dùng HTTP client của Java 17:

```java
import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.URI;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.net.http.*;
import java.time.Duration;

public final class CustomerApi {
    public record Customer(String id, String email) {}
    private final HttpClient http = HttpClient.newBuilder()
        .connectTimeout(Duration.ofSeconds(10)).build();
    private final ObjectMapper json = new ObjectMapper();
    private final String baseUrl;
    private final String token;

    public CustomerApi(String baseUrl, String token) {
        this.baseUrl = baseUrl.replaceAll("/+$", "");
        this.token = token;
    }

    private HttpRequest.Builder request(String path) {
        return HttpRequest.newBuilder(URI.create(baseUrl + path))
            .timeout(Duration.ofSeconds(20))
            .header("Authorization", "Bearer " + token);
    }

    public Customer create(CustomerInput input) throws Exception {
        var req = request("/test-support/customers")
            .header("Content-Type", "application/json")
            .POST(HttpRequest.BodyPublishers.ofString(json.writeValueAsString(input)))
            .build();
        var res = http.send(req, HttpResponse.BodyHandlers.ofString());
        if (res.statusCode() != 201) {
            throw new IllegalStateException("Create customer: HTTP " + res.statusCode());
        }
        Customer customer;
        try {
            customer = json.readValue(res.body(), Customer.class);
        } catch (com.fasterxml.jackson.core.JsonProcessingException e) {
            throw new IllegalStateException("Customer response không đúng schema");
        }
        if (customer == null || customer.id() == null || customer.id().isBlank()
                || !input.email().equals(customer.email())) {
            throw new IllegalStateException("Customer response không hợp lệ");
        }
        return customer;
    }

    public void delete(String id) throws Exception {
        String pathId = URLEncoder.encode(id, StandardCharsets.UTF_8)
            .replace("+", "%20");
        var res = http.send(request("/test-support/customers/" + pathId)
            .DELETE().build(), HttpResponse.BodyHandlers.discarding());
        if (res.statusCode() != 204 && res.statusCode() != 404) {
            throw new IllegalStateException("Delete customer: HTTP " + res.statusCode());
        }
    }
}
```

Không ghi response body vào lỗi để tránh rò rỉ dữ liệu. Với hệ thống thực, bổ sung mã tương quan không nhạy cảm để tra cứu log phía server.

### TypeScript: đóng gói vòng đời bằng fixture

File `support/fixtures.ts` dưới đây dùng `fetch` của Node.js để chuẩn bị dữ liệu. Token không được gắn vào browser context hoặc các request UI. Dù vậy, team vẫn cần kiểm soát logging/instrumentation bên ngoài helper.

```typescript
import { randomUUID } from 'node:crypto';
import { test as base, expect } from '@playwright/test';
import { config } from './config';
import { getApiToken } from './secrets';

type Customer = { id: string; email: string };

export const test = base.extend<{ customer: Customer }>({
  customer: async ({}, use) => {
    const token = await getApiToken();
    const runId = randomUUID();
    const email = `qa-${runId}@example.com`;
    const url = `${config.dataApiURL.replace(/\/+$/, '')}/test-support/customers`;
    const headers = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };

    const response = await fetch(url, {
      method: 'POST', headers, redirect: 'error',
      signal: AbortSignal.timeout(20_000),
      body: JSON.stringify({ email, runId }),
    });
    if (response.status !== 201) {
      throw new Error(`Create customer: HTTP ${response.status}`);
    }
    let value: unknown;
    try { value = await response.json(); }
    catch { throw new Error('Customer response không đúng JSON'); }

    if (typeof value !== 'object' || value === null ||
        !('id' in value) || typeof value.id !== 'string' || !value.id.trim() ||
        !('email' in value) || value.email !== email) {
      throw new Error('Customer response không hợp lệ');
    }
    const customer: Customer = { id: value.id, email };
    try {
      await use(customer);
    } finally {
      const cleanup = await fetch(`${url}/${encodeURIComponent(customer.id)}`, {
        method: 'DELETE', headers, redirect: 'error',
        signal: AbortSignal.timeout(20_000),
      });
      if (![204, 404].includes(cleanup.status)) {
        throw new Error(`Delete customer: HTTP ${cleanup.status}`);
      }
    }
  },
});

export { expect };
```

Fixture mặc định có scope theo test, nên mỗi test cần `customer` sẽ được cấp một bản ghi riêng. Phần sau `use()` chịu trách nhiệm teardown. [Playwright fixtures](https://playwright.dev/docs/test-fixtures)

`finally` không bảo đảm chạy khi runner bị kill hoặc máy bị mất kết nối. Cũng có trường hợp POST đã tạo bản ghi nhưng client không nhận được response hoặc response sai schema. Vì vậy backend cần TTL/dọn theo run; khi muốn retry POST tự động, phải thiết kế idempotency key và cơ chế tra cứu kết quả trước. UUID chỉ giúp tránh trùng dữ liệu, không tự giải quyết request được gửi hai lần.

</details>

<details data-section id="data-phat-sinh" open>
<summary><h2>6. Data phát sinh: giữ trong phạm vi từng test</h2></summary>

Sau khi API trả về `customerId`, hãy giữ ID trong biến local hoặc fixture. Không lưu vào biến `static currentCustomerId`, file JSON dùng chung hoặc một hàng Excel mà nhiều worker cùng sửa.

### Selenium Java: test dùng dữ liệu riêng và cleanup có kiểm soát

Ví dụ sau dùng các helper ở trên. Browser và customer đều thuộc một lần chạy test. Trang `/customers/{id}` được giả định truy cập được trong môi trường demo; nếu ứng dụng yêu cầu đăng nhập, cần bổ sung bước xác thực được cấp quyền trước khi mở trang.

File `CustomerTest.java`:

```java
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.annotations.Test;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

public class CustomerTest {
    @Test
    public void showsCreatedCustomer() throws Throwable {
        TestConfig config = TestConfig.load();
        var api = new CustomerApi(config.dataApiUrl(), SecretProvider.apiToken(config));
        var customer = api.create(CustomerInput.fresh());
        WebDriver driver = null;
        Throwable failure = null;

        try {
            driver = new ChromeDriver();
            String pathId = URLEncoder.encode(customer.id(), StandardCharsets.UTF_8)
                .replace("+", "%20");
            driver.get(config.baseUrl().replaceAll("/+$", "") + "/customers/" + pathId);
            new WebDriverWait(driver, Duration.ofSeconds(10)).until(browser ->
                browser.findElement(By.cssSelector("[data-testid='customer-email']"))
                    .getText().equals(customer.email()));
        } catch (Throwable error) {
            failure = error;
        } finally {
            try { if (driver != null) driver.quit(); }
            catch (Throwable error) {
                if (failure == null) failure = error;
                else failure.addSuppressed(error);
            }
            try { api.delete(customer.id()); }
            catch (Throwable error) {
                if (failure == null) failure = error;
                else failure.addSuppressed(error);
            }
        }
        if (failure != null) throw failure;
    }
}
```

Phần xử lý lỗi hơi dài để giữ lỗi test ban đầu và vẫn thử cả hai bước cleanup. Trong framework thật, có thể đưa lifecycle này vào helper dùng lại. Không cần `ThreadLocal` cho customer ở đây vì dữ liệu đã là biến local.

Với dataset email ở phần 2, test hoàn chỉnh có thể viết như sau trong file `EmailTest.java`:

```java
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.annotations.Test;
import java.time.Duration;

public class EmailTest {
    @Test(dataProvider = "invalidEmails", dataProviderClass = EmailData.class)
    public void rejectsInvalidEmail(EmailData.EmailCase data) {
        WebDriver driver = new ChromeDriver();
        try {
            driver.get(TestConfig.required("BASE_URL").replaceAll("/+$", "") + "/register");
            driver.findElement(By.name("email")).sendKeys(data.email());
            driver.findElement(By.cssSelector("button[type='submit']")).click();
            new WebDriverWait(driver, Duration.ofSeconds(10)).until(browser ->
                browser.findElement(By.cssSelector("[data-testid='email-error']"))
                    .getText().equals(data.expected()));
        } finally {
            driver.quit();
        }
    }
}
```

### Playwright: lấy data từ fixture

File `tests/customer.spec.ts`:

```typescript
import { test, expect } from '../support/fixtures';

test('hiển thị khách hàng vừa tạo', async ({ page, customer }) => {
  await page.goto(`/customers/${encodeURIComponent(customer.id)}`);
  await expect(page.getByTestId('customer-email')).toHaveText(customer.email);
});
```

Khi test kết thúc, fixture xóa đúng customer của test đó. Khi retry, fixture tạo dữ liệu mới. Nếu nhiều test cùng sửa trạng thái tài khoản đăng nhập, bạn còn cần tài khoản riêng hoặc cơ chế cấp phát tài khoản; chỉ tách customer chưa đủ.

Browser context riêng không tách database backend. Tương tự, `storageState` có thể chứa cookie/token dùng để giả danh tài khoản, nên không commit hoặc upload file này như artifact thông thường. [Playwright authentication](https://playwright.dev/docs/auth)

</details>

<details data-section id="ci-pipeline" open>
<summary><h2>7. Đưa lên CI: dữ liệu an toàn đến đâu phụ thuộc cả pipeline</h2></summary>

Một pipeline phù hợp với cách tổ chức trên sẽ:

1. Chạy code từ nguồn được tin cậy trên runner được phép truy cập môi trường test.
2. Xác thực cloud bằng role/OIDC, chỉ cấp quyền đọc secret và dataset cần dùng.
3. Truyền config không nhạy cảm, rồi chạy TestNG hoặc Playwright.
4. Tạo dữ liệu riêng cho mỗi test, cleanup sau test và có tác vụ TTL phía server.
5. Chỉ xuất report đã kiểm soát nội dung, giới hạn quyền tải và thời gian lưu.

Không cấp secrets cho job chạy code từ pull request không tin cậy. Secret masking của CI là lớp hỗ trợ, không thể bảo đảm lọc mọi biến thể dữ liệu trong log, ảnh hoặc trace. Với yêu cầu dữ liệu không được rời hạ tầng khách hàng, cần runner và nơi lưu artifact trong phạm vi được khách hàng cho phép.

Trước khi áp dụng, hãy thử cả trường hợp thiếu quyền đọc secret, API tạo dữ liệu trả lỗi, test thất bại, cleanup thất bại và chạy nhiều worker. Kiểm tra report thực tế để chắc rằng password, token và dữ liệu khách hàng không bị ghi lại.

</details>

<details data-section id="vong-doi-du-lieu" open>
<summary><h2>8. Chọn cách xử lý theo vòng đời dữ liệu</h2></summary>

Data cố định không nhạy cảm có thể đi cùng code. Data động cần factory và cơ chế tạo/dọn rõ ràng. Config phải được kiểm tra trước khi chạy. Secrets cần kho chuyên dụng và danh tính truy cập có giới hạn. Data phát sinh thuộc về từng test, với token/cookie được bảo vệ như secrets.

Selenium Java và Playwright TypeScript khác nhau ở cách tổ chức lifecycle, nhưng cùng cần trả lời một câu hỏi: **mỗi lần chạy được phép lấy dữ liệu nào, dùng trong bao lâu và để lại những gì sau khi kết thúc?**

</details>
</section>

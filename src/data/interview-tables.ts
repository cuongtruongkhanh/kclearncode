type TableAnswer = {
  intro: string;
  headers: [string, string, string];
  rows: [string, string, string][];
  note: string;
};

// Key by question title so tables remain attached to the right answer when numbering changes.
export const interviewTables: Record<string, TableAnswer> = {
  'POM, Design Pattern, Factory và Singleton khác nhau như thế nào?': {
    intro: 'Design Pattern là cách tổ chức giải pháp cho vấn đề thiết kế lặp lại. POM, Factory và Singleton giải quyết các nhu cầu khác nhau trong framework.',
    headers: ['Khái niệm', 'Vai trò', 'Ví dụ hoặc lưu ý'],
    rows: [
      ['Design Pattern', 'Khái niệm chung về giải pháp thiết kế có thể tái sử dụng.', 'Không phải tên một thư viện cụ thể.'],
      ['Page Object Model', 'Gom locator và hành vi theo page hoặc component.', 'LoginPage giúp test diễn đạt thao tác đăng nhập theo nghiệp vụ.'],
      ['Factory', 'Tập trung logic tạo đối tượng.', 'Tạo ChromeDriver hoặc RemoteWebDriver theo cấu hình.'],
      ['Singleton', 'Kiểm soát một instance trong phạm vi thiết kế.', 'Có thể dùng cho cấu hình bất biến; không mặc định phù hợp với WebDriver.'],
    ],
    note: 'Một static driver dùng chung dễ gây xung đột khi chạy song song, nên thường cần driver riêng theo test hoặc thread. Chọn pattern theo vấn đề cần giải quyết thay vì áp dụng chỉ để framework có đủ tên gọi.',
  },
  'Test Plan gồm gì? Phân biệt Scope, Approach và Strategy.': {
    intro: 'Test Plan tổ chức một đợt kiểm thử với mục tiêu, phạm vi, nguồn lực, trách nhiệm, môi trường, dữ liệu, lịch trình và đầu ra. Các khái niệm bên trong cần được phân biệt rõ.',
    headers: ['Khái niệm', 'Ý nghĩa', 'Ví dụ với checkout'],
    rows: [
      ['Scope', 'Kiểm thử phần nào và loại trừ phần nào.', 'Bao gồm thanh toán và hoàn tiền.'],
      ['Approach', 'Cách kiểm thử: tầng, kỹ thuật, manual, automation và ưu tiên.', 'Ưu tiên API, contract và một số luồng E2E quan trọng.'],
      ['Strategy', 'Định hướng và nguyên tắc kiểm thử.', 'Ưu tiên rủi ro mất tiền, trừ tiền trùng và sai quyền.'],
      ['Plan', 'Cụ thể hóa cách thực hiện cho dự án hoặc release.', 'Ai kiểm tra, khi nào, dữ liệu nào và tiêu chí hoàn thành.'],
    ],
    note: 'Kế hoạch còn cần entry/exit criteria, quản lý bug, rủi ro, phương án dự phòng và cách báo cáo. Tiêu chí kết thúc phải gắn rủi ro và người chấp nhận; pass rate cao chưa đủ để kết luận sẵn sàng release. Chủ đề này cũng có trong ghi chú NAB.',
  },
  'Agile khác V-model như thế nào? Quy trình test trong sprint ra sao?': {
    intro: 'V-model nhấn mạnh quan hệ giữa hoạt động phát triển và tầng kiểm thử tương ứng. Agile nhấn mạnh phát triển lặp, tăng dần và phản hồi thường xuyên.',
    headers: ['Tiêu chí', 'V-model', 'Agile'],
    rows: [
      ['Tổ chức', 'Liên kết các hoạt động phát triển với kiểm thử tương ứng.', 'Phát triển theo vòng lặp và increment.'],
      ['Chuẩn bị test', 'Lập kế hoạch sớm và truy vết yêu cầu.', 'QA tham gia từ refinement đến hoàn thành increment.'],
      ['Phản hồi', 'Gắn với các hoạt động xác minh và kiểm thử trong mô hình.', 'Nhận phản hồi thường xuyên qua kiểm thử, review và retrospective.'],
    ],
    note: 'Trong sprint, tôi làm rõ acceptance criteria, ước lượng, thiết kế test cùng dev, chuẩn bị dữ liệu, test API/UI, retest và regression theo Definition of Done. Agile không có nghĩa bỏ tài liệu hoặc dồn test về cuối; V-model cũng không đồng nghĩa tuyệt đối không thể điều chỉnh yêu cầu.',
  },
  'Selenium WebDriver, Selenium Grid và BrowserStack khác nhau thế nào?': {
    intro: 'Ba tên gọi thuộc các vai trò khác nhau: điều khiển browser, điều phối session và cung cấp hạ tầng kiểm thử cloud.',
    headers: ['Thành phần', 'Vai trò', 'Điều cần quản lý'],
    rows: [
      ['WebDriver', 'API điều khiển trình duyệt.', 'Vòng đời driver, locator, wait và context.'],
      ['Selenium Grid', 'Điều phối session trên nhiều máy hoặc browser để chạy từ xa, song song.', 'Node, công suất, phiên bản, log và số session.'],
      ['BrowserStack', 'Dịch vụ cloud cung cấp browser hoặc thiết bị theo sản phẩm, gói sử dụng.', 'Access key, tunnel, giới hạn session và chi phí.'],
    ],
    note: 'BrowserStack không phải tên khác của Grid. Khi dùng RemoteWebDriver, cần endpoint và capabilities phù hợp; mỗi worker vẫn có driver và dữ liệu riêng, còn concurrency phải nằm trong khả năng hạ tầng được cấp.',
  },
  'Function declaration và function expression trong JavaScript khác nhau thế nào?': {
    intro: 'Sự khác biệt chính là cách khai báo và thời điểm hàm có thể được gọi. Cần phân biệt hoisting của biến với việc biến đã nhận giá trị function hay chưa.',
    headers: ['Tiêu chí', 'Function declaration', 'Function expression'],
    rows: [
      ['Ví dụ', 'function sum(a, b) { return a + b; }', 'const sum = function(a, b) { return a + b; };'],
      ['Khởi tạo', 'Trong scope thông thường, khai báo hàm được hoist.', 'Giá trị hàm được gán khi dòng khởi tạo chạy.'],
      ['Gọi trước khai báo', 'Có thể gọi trong scope thông thường.', 'let/const gặp temporal dead zone; var có giá trị undefined trước khi gán.'],
      ['Sử dụng', 'Khai báo hàm có tên.', 'Có thể có tên hoặc ẩn danh, thường dùng làm callback.'],
    ],
    note: 'Arrow function là dạng có quy tắc this và arguments riêng, không nên xem mọi function expression đều là arrow function. Thống nhất phong cách và đặt tên callback khi điều đó giúp việc debug rõ ràng hơn.',
  },
  'So sánh Selenium Java và Playwright TypeScript khi làm dự án.': {
    intro: 'Nên so sánh theo yêu cầu sản phẩm, môi trường và kỹ năng đội. Tốc độ hay độ ổn định không chỉ do công cụ mà còn phụ thuộc cách thiết kế test.',
    headers: ['Tiêu chí', 'Selenium Java', 'Playwright TypeScript'],
    rows: [
      ['Thực thi', 'WebDriver kết hợp runner như TestNG hoặc JUnit.', 'Thường dùng Playwright Test với fixture và assertion có retry.'],
      ['Đồng bộ', 'Dùng các cơ chế wait; Selenium Manager hỗ trợ quản lý driver.', 'Auto-wait cho nhiều thao tác; vẫn cần chờ trạng thái nghiệp vụ.'],
      ['Browser', 'Browser và driver được hỗ trợ, gồm Safari.', 'Chromium, Firefox và WebKit; WebKit không đồng nghĩa Safari thật.'],
      ['CI và song song', 'Phụ thuộc runner, cấu hình và hạ tầng.', 'Có khả năng chạy CI, song song và thu trace.'],
    ],
    note: 'Làm PoC trên auth, popup, download, iframe và browser matrix thực tế, tính cả chi phí chuyển đổi cùng kỹ năng đội. Mobile emulation không thay thế thiết bị thật hoặc native app; nếu cần native, phải đánh giá công cụ và hạ tầng phù hợp.',
  },
  'Phân biệt AI và Automation Testing truyền thống.': {
    intro: 'Automation truyền thống thực hiện các bước và assertion rõ ràng. AI bổ sung khả năng sinh, phân tích và đánh giá nội dung, nhưng cần kiểm chứng sai số.',
    headers: ['Tiêu chí', 'Automation truyền thống', 'AI hỗ trợ kiểm thử'],
    rows: [
      ['Cách làm', 'Chạy bước và điều kiện được lập trình.', 'Sinh code, hiểu ngôn ngữ, phân tích hình ảnh hoặc ngữ nghĩa.'],
      ['Đầu vào', 'Quy tắc, dữ liệu và expected result cụ thể.', 'Context, ví dụ và tiêu chí đánh giá chất lượng.'],
      ['Đặc điểm', 'Thuận lợi cho kiểm tra xác định và truy vết.', 'Linh hoạt nhưng có sai số, đầu ra có thể biến thiên.'],
      ['Bảo trì', 'Cập nhật theo thay đổi sản phẩm.', 'Quản lý thêm model, prompt, dataset và đánh giá biến thiên.'],
    ],
    note: 'Có thể dùng AI gợi ý ca hoặc phân tích failure, trong khi assertion xác định kiểm tra tiền, tồn kho và quyền truy cập. Không phải mọi automation đều dùng AI, và một công cụ AI không tự thay thế test runner hoặc trách nhiệm kiểm chứng của tester.',
  },
  'Làm thế nào để xác định mức độ nghiêm trọng của lỗi (Bug Severity)?': {
    intro: 'Xác định mức độ nghiêm trọng của lỗi (severity) dựa trên mức ảnh hưởng hoặc thiệt hại khi lỗi xảy ra. Cần xem chức năng bị ảnh hưởng, phạm vi người dùng, rủi ro dữ liệu hoặc bảo mật và có cách khắc phục tạm thời hay không. Có thể tham khảo thang sau và thống nhất tiêu chí với đội dự án.',
    headers: ['Mức độ', 'Định nghĩa', 'Ví dụ'],
    rows: [
      ['S1 — Critical (Nghiêm trọng)', 'Dịch vụ cốt lõi không thể sử dụng, mất dữ liệu nghiêm trọng hoặc lộ thông tin bảo mật.', 'Toàn bộ website ngừng hoạt động; dữ liệu riêng tư của người dùng bị lộ.'],
      ['S2 — High (Cao)', 'Chức năng quan trọng bị hỏng và không có cách thay thế hợp lý.', 'Tác giả không thể xuất bản bất kỳ bài viết nào.'],
      ['S3 — Medium (Trung bình)', 'Chức năng bị hạn chế nhưng người dùng vẫn hoàn thành công việc bằng cách thay thế khả thi.', 'Không tải được ảnh ở một định dạng được hỗ trợ, nhưng định dạng khác vẫn hoạt động.'],
      ['S4 — Low (Thấp)', 'Lỗi nhỏ về giao diện hoặc trải nghiệm, ít ảnh hưởng đến chức năng.', 'Sai khoảng cách, lỗi chính tả thông thường hoặc biểu tượng hơi lệch.'],
    ],
    note: 'Khi ghi bug, cần nêu tác động, phạm vi, workaround, bước tái hiện, kết quả mong đợi và thực tế cùng bằng chứng. Lỗi hiếm gặp vẫn có thể nghiêm trọng nếu làm mất dữ liệu. Severity thể hiện mức ảnh hưởng, còn priority thể hiện cần sửa sớm đến đâu: lỗi giao diện nhỏ trên trang ra mắt có thể severity thấp nhưng priority cao. S1–S4 là quy ước tham khảo, không phải thang bắt buộc cho mọi dự án.',
  },
  'Có những loại kiểm thử (Test Type) nào?': {
    intro: 'Có thể phân loại kiểm thử theo đặc tính chất lượng hoặc mục tiêu cần xác nhận. Các nhóm thường gặp có thể đối chiếu như sau.',
    headers: ['Loại kiểm thử', 'Mục tiêu', 'Ví dụ'],
    rows: [
      ['Functional', 'Kiểm tra hệ thống thực hiện đúng nghiệp vụ.', 'Đăng nhập, tính tiền và phân quyền đúng yêu cầu.'],
      ['Non-functional', 'Đánh giá hiệu năng, bảo mật, khả năng sử dụng, tiếp cận, tương thích và độ tin cậy.', 'Đánh giá độ trễ khi nhiều người dùng truy cập.'],
      ['Retest / Confirmation', 'Xác nhận một lỗi cụ thể đã được sửa.', 'Chạy lại ca từng bị lỗi áp dụng coupon.'],
      ['Regression', 'Kiểm tra thay đổi có làm hỏng chức năng cũ hay không.', 'Kiểm tra tính tiền sau khi thêm loại coupon.'],
      ['Smoke', 'Kiểm tra nhanh chức năng cốt lõi để quyết định có thể test tiếp.', 'Xác nhận mở ứng dụng, đăng nhập và truy cập luồng chính.'],
      ['Sanity', 'Kiểm tra hẹp sau một thay đổi nhỏ, theo quy ước của đội.', 'Kiểm tra phần chỉnh sửa và các hành vi gần nhất.'],
    ],
    note: 'Cần phân biệt mục tiêu kiểm thử với test level như unit, system, UAT và kỹ thuật thiết kế test như phân vùng tương đương hoặc giá trị biên. Cách dùng tên gọi smoke và sanity nên được thống nhất trong đội.',
  },
  'Phân biệt Test Level, Test Type và Test Technique.': {
    intro: 'Ba khái niệm mô tả ba khía cạnh khác nhau của cùng một hoạt động kiểm thử. Một test case có thể được xác định đồng thời theo cả ba.',
    headers: ['Khái niệm', 'Trả lời câu hỏi nào?', 'Ví dụ'],
    rows: [
      ['Test Level', 'Kiểm thử ở cấp nào: component/unit, tích hợp thành phần, system, tích hợp hệ thống hay acceptance?', 'Kiểm tra trường tuổi trên toàn ứng dụng là system level.'],
      ['Test Type', 'Kiểm tra mục tiêu hoặc đặc tính gì: chức năng, hiệu năng, bảo mật…?', 'Xác nhận quy tắc nhập tuổi là functional testing.'],
      ['Test Technique', 'Thiết kế ca kiểm thử bằng cách nào?', 'Chọn 17, 18 và 19 quanh ngưỡng 18 là phân tích giá trị biên.'],
    ],
    note: 'Ví dụ trên vừa thuộc system level, vừa có mục tiêu functional, vừa dùng boundary value analysis. Các kỹ thuật khác gồm phân vùng tương đương, bảng quyết định, chuyển trạng thái và kiểm tra độ phủ câu lệnh hoặc nhánh.',
  },
  'Interruption Testing thuộc Functional Testing hay Non-functional Testing?': {
    intro: 'Interruption Testing thường gắn với độ tin cậy và khả năng phục hồi, nhưng cách phân loại chính xác phụ thuộc mục tiêu của từng ca kiểm thử.',
    headers: ['Góc nhìn', 'Điều cần xác nhận', 'Ví dụ'],
    rows: [
      ['Non-functional', 'Khả năng phục hồi, độ ổn định và trải nghiệm sau gián đoạn.', 'Ứng dụng khôi phục kết nối trong thời gian cho phép.'],
      ['Functional', 'Quy tắc nghiệp vụ cụ thể vẫn được thực hiện đúng.', 'Giỏ hàng giữ đúng sản phẩm sau cuộc gọi; retry không tạo đơn trùng.'],
    ],
    note: 'Khi phỏng vấn, nên giải thích mục tiêu và expected result trước khi phân loại. Không cần gắn mọi tình huống gián đoạn vào duy nhất một nhóm; cùng một sự kiện mất mạng có thể dẫn đến cả hai loại kiểm tra.',
  },
  'Checkout API cần bao nhiêu tầng kiểm thử?': {
    intro: 'Không có số tầng bắt buộc cho Checkout API. Một cách tổ chức thực tế là kết hợp bốn lớp kiểm tra bổ sung nhau từ logic nhỏ đến toàn luồng.',
    headers: ['Lớp kiểm tra', 'Phạm vi', 'Ví dụ'],
    rows: [
      ['Unit / Component', 'Logic nhỏ, cô lập phụ thuộc ngoài.', 'Tổng tiền, thuế, giảm giá và làm tròn.'],
      ['Integration', 'Phối hợp giữa các thành phần.', 'Checkout với database, tồn kho, payment và message broker; timeout và hoàn tác.'],
      ['Contract', 'Thỏa thuận giao tiếp giữa consumer và provider.', 'Schema, trường bắt buộc, kiểu dữ liệu và hành vi response hoặc event.'],
      ['End-to-end', 'Hành trình mua hàng quan trọng xuyên hệ thống.', 'Từ giỏ hàng đến thanh toán và xác nhận đơn.'],
    ],
    note: 'Security, performance, concurrency và recovery là các mục tiêu kiểm thử xuyên lớp, không phải số tầng cố định phải cộng thêm. Chọn phạm vi theo kiến trúc và rủi ro thực tế của hệ thống.',
  },
  'Phân bổ test case theo Test Pyramid như thế nào?': {
    intro: 'Test Pyramid hướng đến nhiều test nhỏ, nhanh ở tầng thấp và ít test toàn luồng ở tầng cao. Mỗi tầng chịu trách nhiệm phát hiện những rủi ro phù hợp.',
    headers: ['Tầng', 'Cách phân bổ', 'Ví dụ checkout'],
    rows: [
      ['Unit', 'Nhiều test cho logic riêng lẻ; chạy nhanh và dễ tìm nguyên nhân.', 'Các tổ hợp coupon và quy tắc làm tròn.'],
      ['Integration / API', 'Kiểm tra giao tiếp, dữ liệu và quy tắc qua ranh giới thành phần.', 'Tích hợp payment, database và tồn kho.'],
      ['E2E / UI', 'Ít test tập trung hành trình quan trọng; thường chậm và tốn bảo trì.', 'Một số luồng mua hàng tiêu biểu.'],
    ],
    note: 'Chọn tầng thấp nhất vẫn phát hiện được rủi ro cần kiểm tra, tránh lặp mọi tổ hợp qua UI. Không có tỷ lệ 70/20/10 bắt buộc; phân bổ cần phù hợp kiến trúc, thời gian phản hồi CI và chi phí bảo trì.',
  },
  'Áp dụng 4 tính chất của OOP trong Automation Framework như thế nào?': {
    intro: 'Bốn tính chất OOP giúp tổ chức framework rõ trách nhiệm và giảm phụ thuộc. Có thể giải thích từng tính chất bằng một ví dụ gần với công việc automation.',
    headers: ['Tính chất', 'Cách áp dụng', 'Ví dụ'],
    rows: [
      ['Encapsulation — Đóng gói', 'Giấu locator và chi tiết thao tác trong Page Object.', 'Test gọi loginAs() thay vì tự thao tác từng phần tử.'],
      ['Inheritance — Kế thừa', 'Chia sẻ vòng đời chung khi có quan hệ cha con phù hợp.', 'LoginTest extends BaseTest để dùng setup và teardown.'],
      ['Abstraction — Trừu tượng', 'Định nghĩa hợp đồng thay vì để bên sử dụng phụ thuộc chi tiết.', 'Interface cho API client hoặc reporter.'],
      ['Polymorphism — Đa hình', 'Dùng nhiều implementation qua cùng hợp đồng.', 'ChromeDriver và FirefoxDriver đều được dùng qua WebDriver.'],
    ],
    note: 'Không cần áp dụng đủ bốn tính chất vào mọi lớp. Khi các khả năng độc lập như báo cáo, dữ liệu và API client cần kết hợp, composition thường giúp tránh cây kế thừa quá sâu và BaseTest chứa quá nhiều trách nhiệm.',
  },
  'Phân biệt Overloading và Overriding.': {
    intro: 'Overloading và overriding đều liên quan phương thức nhưng giải quyết hai nhu cầu khác nhau. Điểm dễ phân biệt nhất là danh sách tham số và thời điểm lựa chọn phương thức.',
    headers: ['Tiêu chí', 'Overloading', 'Overriding'],
    rows: [
      ['Ý nghĩa', 'Cùng tên, khác danh sách tham số.', 'Lớp con cung cấp triển khai mới cho phương thức được kế thừa.'],
      ['Lựa chọn phương thức', 'Compiler chọn chữ ký theo số lượng và kiểu tham số.', 'Lúc chạy, chọn triển khai theo kiểu thực tế của đối tượng.'],
      ['Ví dụ', 'login(user, password) và login(credentials).', 'Lớp con override phương thức của lớp cha.'],
      ['Ràng buộc', 'Chỉ đổi kiểu trả về không đủ tạo overload.', 'Phải tuân thủ chữ ký, kiểu trả về, quyền truy cập và checked exception.'],
    ],
    note: 'Phương thức override không được thu hẹp quyền truy cập. Phương thức final không được override, còn static được che khuất thay vì có đa hình instance. Cần phân biệt các quy tắc này khi giải thích ví dụ Java.',
  },
  'Phân biệt Implicit Wait và Explicit Wait.': {
    intro: 'Implicit Wait và Explicit Wait đều cho phép chờ đến khi đạt điều kiện hoặc hết timeout, nhưng khác phạm vi và mục tiêu chờ.',
    headers: ['Tiêu chí', 'Implicit Wait', 'Explicit Wait'],
    rows: [
      ['Phạm vi', 'Áp dụng cho việc tìm phần tử trong toàn session.', 'Áp dụng tại một bước cụ thể.'],
      ['Điều kiện', 'Chờ tìm được phần tử; không tự chờ visible hoặc clickable.', 'Chờ điều kiện xác định như visibility hoặc URL đúng.'],
      ['Thời gian', 'Có thể kết thúc sớm khi tìm được phần tử.', 'Có thể kết thúc sớm khi điều kiện đạt.'],
      ['Ứng dụng', 'Cấu hình tìm phần tử chung.', 'Đồng bộ theo trạng thái cần cho thao tác tiếp theo.'],
    ],
    note: 'Tôi ưu tiên explicit wait theo trạng thái và tránh trộn với implicit wait khác 0 vì thời gian chờ khó dự đoán. Phần tử tồn tại chưa chắc đã sẵn sàng tương tác; Thread.sleep cố định dễ làm test chậm hoặc thiếu ổn định.',
  },
  'Phân biệt driver.get() và driver.navigate().to().': {
    intro: 'Cả hai đều điều hướng trình duyệt tới URL. Khác biệt chính trong Selenium Java nằm ở giao diện sử dụng, không phải một phương thức luôn chờ còn phương thức kia không chờ.',
    headers: ['Tiêu chí', 'driver.get()', 'driver.navigate().to()'],
    rows: [
      ['Mục đích', 'Mở URL.', 'Mở URL qua đối tượng Navigation.'],
      ['Tham số', 'String.', 'String hoặc java.net.URL.'],
      ['Thao tác liên quan', 'Gọi trực tiếp trên driver.', 'navigate() còn cung cấp back(), forward(), refresh().'],
      ['Chờ tải trang', 'Chịu pageLoadStrategy và page-load timeout.', 'Cũng chịu pageLoadStrategy và page-load timeout.'],
    ],
    note: 'Sau navigation, AJAX hoặc SPA vẫn có thể chưa tải xong dữ liệu nghiệp vụ nên cần chờ thêm trạng thái phù hợp. Lựa chọn chủ yếu theo cách tổ chức code, không bảo đảm tốc độ hay hành vi giữ cookie khác nhau.',
  },
  'Phân biệt Absolute XPath và Relative XPath.': {
    intro: 'Điểm khác nhau nằm ở vị trí bắt đầu và mức phụ thuộc vào cấu trúc tài liệu. Locator cần đúng ngữ cảnh và ổn định khi giao diện thay đổi.',
    headers: ['Tiêu chí', 'Absolute XPath', 'Relative XPath'],
    rows: [
      ['Điểm bắt đầu', 'Từ gốc tài liệu.', 'Theo ngữ cảnh hiện tại.'],
      ['Ví dụ', '/html/body/div/form/input', './/input[@name="email"] khi tìm trong form.'],
      ['Bảo trì', 'Dễ hỏng khi thêm hoặc bớt container trên đường dẫn.', 'Có thể ít phụ thuộc layout nếu dựa vào thuộc tính ổn định.'],
    ],
    note: 'Trong cách gọi phổ biến của Selenium, //input cũng thường được gọi là relative vì bỏ đường dẫn từ html, nhưng dấu // ở đầu biểu thức vẫn tìm từ gốc tài liệu. Dùng .// khi cần giới hạn trong cây con của WebElement và luôn kiểm tra locator chọn đúng đối tượng.',
  },
  'Phân biệt Senior QC và QC Lead.': {
    intro: 'Senior QC và QC Lead đều cần chuyên môn tốt, nhưng phạm vi trách nhiệm khác nhau. Vai trò cụ thể có thể giao nhau tùy quy mô đội.',
    headers: ['Tiêu chí', 'Senior QC', 'QC Lead'],
    rows: [
      ['Trọng tâm', 'Giải quyết bài toán kiểm thử khó và nâng chất lượng chuyên môn.', 'Định hướng kiểm thử và bức tranh chất lượng toàn đội hoặc release.'],
      ['Công việc', 'Thiết kế test sâu, cải thiện automation và hỗ trợ kỹ thuật.', 'Ưu tiên phạm vi, phân bổ nguồn lực, coaching và phối hợp các bên.'],
      ['Ví dụ', 'Thiết kế kiểm thử luồng thanh toán phức tạp.', 'Quyết định mức đầu tư cho thanh toán so với các rủi ro và thời hạn khác.'],
    ],
    note: 'Cả hai vẫn có thể trực tiếp viết test. Lead không nhất thiết là người biết nhiều công cụ nhất hoặc viết nhiều script nhất; trách nhiệm còn bao gồm cân bằng thời gian, nguồn lực và truyền đạt rủi ro để ra quyết định.',
  },
  'Shift-left Testing và Shift-right Testing là gì?': {
    intro: 'Hai hướng này mở rộng hoạt động chất lượng về sớm trong phát triển và về phía vận hành. Chúng bổ sung nhau để phát hiện các nhóm vấn đề khác nhau.',
    headers: ['Khía cạnh', 'Shift-left', 'Shift-right'],
    rows: [
      ['Thời điểm', 'Sớm trong quá trình phát triển.', 'Khi triển khai và vận hành.'],
      ['Hoạt động', 'Review yêu cầu, ví dụ nghiệp vụ, static analysis, unit và contract test.', 'Monitoring, synthetic checks, canary và thử nghiệm có kiểm soát.'],
      ['Ví dụ', 'Làm rõ quy tắc coupon trước khi code.', 'Theo dõi tỷ lệ checkout lỗi sau deploy.'],
      ['Giá trị', 'Sửa hiểu sai hoặc lỗi thiết kế khi chi phí còn thấp.', 'Phát hiện vấn đề tải thật và hành vi khó mô phỏng hết.'],
    ],
    note: 'Shift-left không chỉ là yêu cầu QC chạy test sớm hơn. Shift-right cần giới hạn tác động, bảo vệ dữ liệu và có phương án khôi phục khi thử nghiệm hoặc giám sát trên production.',
  },
  'Phân biệt wait element present, visible và clickable.': {
    intro: 'Ba điều kiện thể hiện các mức sẵn sàng khác nhau của phần tử. Chọn điều kiện theo việc test cần làm tiếp theo.',
    headers: ['Điều kiện', 'Ý nghĩa', 'Khi sử dụng'],
    rows: [
      ['Present', 'Phần tử tồn tại trong DOM, có thể đang ẩn.', 'Cần tìm phần tử trong DOM.'],
      ['Visible', 'Selenium xác định phần tử hiển thị, có kích thước lớn hơn 0; chưa chắc enabled.', 'Cần đọc nội dung đang hiển thị.'],
      ['Clickable', 'ExpectedConditions kiểm tra visible và enabled.', 'Chuẩn bị click, kết hợp chờ trạng thái giao diện phù hợp.'],
    ],
    note: 'Clickable chưa bảo đảm không có overlay che tại thời điểm nhấp. Nếu có spinner, cần chờ nó biến mất và nghiệp vụ sẵn sàng; không nên chữa mọi lỗi bằng sleep cố định hoặc JavaScript click vì có thể che lỗi thật.',
  },
  'Phân biệt child, parent, descendant và following trong XPath.': {
    intro: 'Các trục XPath xác định quan hệ giữa node hiện tại với node cần chọn. Phân biệt đúng trục giúp locator không tìm sang vùng khác của trang.',
    headers: ['Trục', 'Phạm vi lựa chọn', 'Điểm cần nhớ'],
    rows: [
      ['child::', 'Con trực tiếp.', 'Không đi xuống mọi cấp.'],
      ['parent::', 'Cha trực tiếp.', 'Đi lên một cấp.'],
      ['descendant::', 'Node con ở mọi độ sâu.', 'Không bao gồm chính node hiện tại.'],
      ['following::', 'Node phía sau theo thứ tự tài liệu.', 'Loại trừ descendant, attribute và namespace của node hiện tại.'],
      ['following-sibling::', 'Node cùng cha đứng phía sau.', 'Hẹp hơn following::.'],
    ],
    note: 'Ví dụ, //label[normalize-space()="Email"]/following-sibling::input chọn input cùng cha nằm sau label Email. Cần giới hạn vào đúng form hoặc component và kiểm tra số phần tử khớp trước khi dùng locator.',
  },
  'Defect triage là gì? Phân biệt Severity và Priority.': {
    intro: 'Defect triage là quá trình đánh giá bug để xác nhận vấn đề, tác động, người phụ trách và quyết định sửa, hoãn hoặc đóng. Severity và priority là hai căn cứ khác nhau trong quá trình này.',
    headers: ['Tiêu chí', 'Severity', 'Priority'],
    rows: [
      ['Ý nghĩa', 'Mức ảnh hưởng khi lỗi xảy ra.', 'Mức khẩn cấp cần xử lý.'],
      ['Căn cứ', 'Chức năng, phạm vi, thiệt hại và workaround.', 'Tác động, lịch phát hành và mục tiêu kinh doanh.'],
      ['Ví dụ', 'Lỗi chính tả thông thường có ảnh hưởng thấp.', 'Lỗi đó trên trang ra mắt có thể cần sửa ngay trước sự kiện.'],
    ],
    note: 'QA chuẩn bị bước tái hiện, expected/actual result, môi trường và bằng chứng để dev, BA hoặc PO cùng đánh giá. Quyết định cần có người phụ trách, mốc xử lý và lý do; bug hoãn cần người chấp nhận rủi ro cùng điều kiện xem lại. Không giảm severity chỉ vì khó tái hiện hoặc khó sửa.',
  },
  'Phân biệt Load, Stress, Spike và Soak Test.': {
    intro: 'Các loại kiểm thử hiệu năng khác nhau chủ yếu ở hình dạng tải và mục tiêu quan sát. Chọn loại phù hợp với rủi ro cần đánh giá.',
    headers: ['Loại', 'Cách tạo tải', 'Mục tiêu'],
    rows: [
      ['Load', 'Tải dự kiến và đỉnh thông thường.', 'Xác nhận mục tiêu hiệu năng.'],
      ['Stress', 'Tăng vượt tải dự kiến.', 'Tìm giới hạn, cơ chế suy giảm và khả năng phục hồi.'],
      ['Spike', 'Tăng hoặc giảm tải đột ngột.', 'Quan sát autoscaling, queue và rate limiting.'],
      ['Soak', 'Duy trì tải trong thời gian dài.', 'Tìm rò rỉ tài nguyên, cạn pool hoặc hiệu năng giảm dần.'],
    ],
    note: 'Stress test có thể vượt giới hạn khi vi phạm SLO, không cần đợi server ngừng hoạt động. Mỗi lần chạy cần có phạm vi, ngưỡng dừng và tiêu chí phục hồi; sau giảm tải phải kiểm tra backlog, dữ liệu và độ trễ.',
  },
  'Cần hiểu và làm rõ năm trạng thái message trong phần chuẩn bị LINE ra sao?': {
    intro: 'Ghi chú chuẩn bị LINE nêu năm trạng thái message. Bảng sau giúp phân biệt tên gọi và những quy tắc cần hỏi lại trước khi thiết kế test.',
    headers: ['Trạng thái', 'Ý nghĩa cần làm rõ', 'Câu hỏi cần xác nhận'],
    rows: [
      ['Draft — Nháp', 'Message đang được soạn hoặc lưu nháp.', 'Có tự lưu không? Ai được sửa, xóa? Khi nào được gửi kiểm tra?'],
      ['Checking — Đang kiểm tra', 'Message đang trong bước kiểm tra.', 'Ai kiểm tra? Thao tác nào bị khóa? Có rút hoặc hủy yêu cầu được không?'],
      ['Editing — Đang chỉnh sửa / Bị trả về', 'Cần xác nhận ý nghĩa và cách sửa sau khi bị trả về.', 'Có bắt buộc lý do trả về không? Ai sửa? Có phải kiểm tra lại không?'],
      ['Available for delivery — Có thể gửi', 'Message đã đạt điều kiện để gửi theo quy trình.', 'Ai được gửi? Có lịch gửi? Sửa nội dung có mất hiệu lực duyệt không?'],
      ['Delivered — Đã gửi', 'Cần xác nhận mốc nào được coi là gửi thành công.', 'Đã sang dịch vụ, đến mọi người nhận hay tới thiết bị? Xử lý gửi một phần ra sao?'],
    ],
    note: 'Đây là tên trạng thái từ ghi chú, chưa phải định nghĩa đầy đủ của sản phẩm LINE. Không tự coi Delivered là người nhận đã đọc; quyền thao tác, lỗi gửi và điều kiện chuyển phải được xác nhận trong spec.',
  },
};

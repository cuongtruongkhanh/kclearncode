// Nội dung biên soạn từ ghi chú phỏng vấn của người dùng; không phải bộ đề chính thức của công ty.
export const interviewAdditions = [
  { title: "X. Phỏng vấn Fsoft - IVS", items: [
    ["Phân biệt wait element present, visible và clickable.", [
      "Present nghĩa là phần tử đã tồn tại trong DOM, dù có thể đang ẩn. Visible nghĩa là Selenium xác định phần tử đang hiển thị và có kích thước lớn hơn 0, nhưng chưa chắc được enabled. Điều kiện clickable trong ExpectedConditions kiểm tra visible và enabled, vẫn không bảo đảm phần tử không bị overlay che tại thời điểm click.",
      "Tôi chọn điều kiện chờ theo thao tác tiếp theo: tìm trong DOM có thể dùng presence, đọc nội dung hiển thị dùng visibility, còn nhấp dùng clickable kết hợp trạng thái giao diện. Ví dụ, nếu có spinner, cần chờ spinner biến mất và nghiệp vụ sẵn sàng. Không nên xử lý mọi lỗi tương tác bằng sleep cố định hoặc chuyển ngay sang JavaScript click vì có thể che nguyên nhân thật.",
    ]],
    ["Phân biệt child, parent, descendant và following trong XPath.", [
      "Trong XPath, child:: chọn các node con trực tiếp, còn parent:: chọn node cha trực tiếp. descendant:: đi xuống mọi độ sâu trong cây con nhưng không bao gồm node hiện tại. following:: chọn các node phía sau theo thứ tự tài liệu, loại trừ descendant, attribute và namespace của node hiện tại.",
      "following-sibling:: hẹp hơn following:: vì chỉ chọn node cùng cha đứng phía sau. Ví dụ, //label[normalize-space()='Email']/following-sibling::input chọn input cùng cha nằm sau label Email. Khi sử dụng, cần giới hạn vào đúng form hoặc component và kiểm tra số phần tử khớp; chọn đúng trục giúp tránh locator vô tình tìm sang vùng khác trên trang.",
    ]],
    ["Khi nào dùng CSS selector, khi nào dùng XPath?", [
      "Tôi chọn CSS selector hoặc XPath dựa trên cách định vị nào rõ và ổn định nhất. CSS thường ngắn gọn khi dùng id, class, thuộc tính và quan hệ con; XPath thuận tiện khi cần chọn theo text hoặc đi qua các trục như parent và ancestor.",
      "Ví dụ, data-testid duy nhất có thể được chọn bằng CSS đơn giản, còn một input cần xác định qua label có thể phù hợp với XPath. XPath hỗ trợ tìm theo text, nhưng lấy nội dung trong Selenium vẫn dùng getText(). Không nên khẳng định CSS luôn nhanh hơn hay XPath luôn tốt hơn; tính duy nhất và khả năng bảo trì quan trọng hơn. Đội nên quản lý locator trong page hoặc component và bổ sung test ID khi cần.",
    ]],
    ["Có nên chuyển toàn bộ test case manual sang automation?", [
      "Không nên chuyển toàn bộ test case manual sang automation chỉ để đạt tỷ lệ tự động hóa cao. Tôi ưu tiên các ca có rủi ro đáng kể, chạy lặp thường xuyên, yêu cầu tương đối ổn định và kết quả có thể xác định rõ, như smoke, regression hoặc kiểm tra nhiều bộ dữ liệu.",
      "Những ca chỉ chạy một lần, yêu cầu đổi liên tục, exploratory testing hoặc đánh giá trải nghiệm cần nhận định con người có thể chưa đáng tự động hóa. Với mỗi ca, cần cân nhắc công viết, vận hành và bảo trì so với lợi ích. Quy tắc dữ liệu có thể kiểm tra ở unit hoặc API, còn UI tập trung hành trình quan trọng. Backlog automation nên có mức ưu tiên, ước lượng, người phụ trách và điều kiện sẵn sàng.",
    ]],
    ["Mất bao lâu để thích nghi với framework đã có?", [
      "Thời gian thích nghi với framework phụ thuộc công nghệ, tài liệu, độ phức tạp nghiệp vụ và mức tương đồng với kinh nghiệm đã có. Tôi không đưa ra một mốc cố định trước khi xem những yếu tố này. Mục tiêu đầu tiên là cài được môi trường, chạy một test và hiểu cấu trúc, setup, teardown, dữ liệu, báo cáo cùng pipeline.",
      "Tiếp theo, tôi debug một lỗi và thêm một test nhỏ có review để chứng minh đã hiểu cách làm việc. Một kế hoạch tham khảo có thể là vài ngày để chạy và debug, rồi một đến hai tuần để tự xử lý ticket nhỏ, nhưng phải điều chỉnh theo dự án. Khi phỏng vấn, nên nêu thời gian thực tế mình đã trải qua, đồng thời giải thích cách ghi nhận trở ngại và cải thiện tài liệu onboarding.",
    ]],
    ["Lập kế hoạch đào tạo junior mới vào dự án như thế nào?", [
      "Kế hoạch đào tạo junior nên bắt đầu từ nền tảng hiện có về nghiệp vụ, kỹ thuật test, Git, ngôn ngữ và công cụ. Tôi đặt mục tiêu đầu ra theo giai đoạn, trước hết là hiểu luồng sản phẩm, setup được môi trường, chạy suite và giải thích cấu trúc framework với mentor.",
      "Sau đó, junior pair trên một test nhỏ, tự viết case, nhận review về locator, assertion, dữ liệu và tập điều tra lỗi CI. Tôi đánh giá bằng khả năng tự xử lý ticket, giải thích code và phản hồi review, thay vì chỉ đếm số buổi học. Checkpoint hằng tuần giúp điều chỉnh tiến độ; kế hoạch cũng phải dành đủ thời gian mentor và không áp một số tuần chung cho mọi người.",
    ]],
    ["Tương tác với Shadow DOM trong Selenium như thế nào?", [
      "Shadow DOM đóng gói DOM bên trong web component, nên locator từ document không tự đi xuyên qua mọi shadow root. Với Selenium 4, cách tiếp cận là tìm host, gọi getShadowRoot(), rồi tìm phần tử bên trong root đó, thường bằng CSS selector.",
      "Nếu component lồng nhau, cần đi qua từng host và root, đồng thời chờ component render trước khi lấy phần tử. Ví dụ, test tìm my-widget, lấy shadow root rồi tìm button bên trong để click. JavaScript host.shadowRoot không trả root của closed mode; khả năng truy cập qua WebDriver cần kiểm chứng theo browser và driver cụ thể, không nên mặc định mọi closed root đều được hỗ trợ.",
    ]],
  ] },
  { title: "XI. Phỏng vấn Niteco", items: [
    ["Trình bày kinh nghiệm automation trong một dự án như thế nào?", [
      "Khi trình bày kinh nghiệm automation, nên bắt đầu bằng sản phẩm, người dùng, quy mô đội và vấn đề chất lượng cần giải quyết. Sau đó, làm rõ phần mình trực tiếp phụ trách như thiết kế framework, viết test, quản lý dữ liệu hay tích hợp CI, để người phỏng vấn phân biệt đóng góp cá nhân với kết quả cả đội.",
      "Tôi giải thích lý do chọn công cụ và tầng test bằng yêu cầu thực tế, rồi kể một khó khăn theo bối cảnh, cách xử lý, kết quả và bài học. Ví dụ có thể là giảm flaky hoặc rút ngắn regression, nhưng số liệu phải có cách đo và giải thích được. Chỉ sử dụng trải nghiệm thật và tránh tiết lộ thông tin nội bộ của dự án.",
    ]],
    ["Chuyển test case login/register từ manual sang script như thế nào?", [
      "Chuyển test login hoặc register từ manual sang script cần bắt đầu từ acceptance criteria và một kịch bản độc lập. Tôi xác định tiền điều kiện, dữ liệu và kết quả mong đợi, chẳng hạn đăng nhập đúng, sai mật khẩu, tài khoản khóa hoặc đăng ký bằng email đã tồn tại.",
      "Tài khoản được chuẩn bị qua fixture hoặc API khi phù hợp; locator và thao tác được đặt trong LoginPage hoặc RegisterPage. Script thực hiện chuẩn bị, hành động và assertion, kiểm tra trạng thái đăng nhập hay thông báo cụ thể thay vì chỉ URL. Tôi bổ sung wait theo trạng thái, dữ liệu biên, ca sai và cleanup, rồi chạy trên CI. Test đăng nhập không nên phụ thuộc test đăng ký chạy trước; OTP hoặc CAPTCHA cần cơ chế test đã được đội thống nhất.",
    ]],
    ["POM, Design Pattern, Factory và Singleton khác nhau như thế nào?", [
      "Design Pattern là cách tổ chức giải pháp cho một vấn đề thiết kế lặp lại, còn POM, Factory và Singleton giải quyết những nhu cầu cụ thể khác nhau. Page Object Model tổ chức locator và hành vi theo page hoặc component để test dễ đọc theo nghiệp vụ và giảm số nơi phải sửa khi UI đổi.",
      "Factory tập trung việc tạo đối tượng, chẳng hạn chọn ChromeDriver hoặc RemoteWebDriver theo cấu hình. Singleton kiểm soát một instance trong phạm vi thiết kế và có thể phù hợp với cấu hình bất biến. Tuy nhiên, một static WebDriver dùng chung dễ gây xung đột khi chạy song song, nên thường cần driver riêng theo test hoặc thread. Pattern nên được chọn theo vấn đề cần giải quyết, không phải để framework có đủ tên gọi.",
    ]],
    ["Access Modifier, getter và setter trong Java dùng để làm gì?", [
      "Access modifier kiểm soát phạm vi truy cập trong Java. public cho phép truy cập từ bên ngoài khi kiểu chứa cũng cho phép; private giới hạn trong lớp khai báo và các lớp lồng theo quy tắc Java. Không ghi modifier là package-private, còn protected cho phép truy cập trong cùng package và từ subclass với các giới hạn khi ở ngoài package.",
      "Getter cung cấp quyền đọc, setter cung cấp cách thay đổi có thể kèm validation. Tuy nhiên, field private không tự động cần getter và setter public. Ví dụ, Page Object nên giữ locator bên trong và cung cấp loginAs(), thay vì cho test sửa trực tiếp trạng thái của page. Với dữ liệu bất biến, constructor và quyền đọc có thể đã đủ.",
    ]],
  ] },
  { title: "XII. Phỏng vấn Bosch", items: [
    ["Test Plan gồm gì? Phân biệt Scope, Approach và Strategy.", [
      "Test Plan mô tả cách tổ chức một đợt kiểm thử, gồm mục tiêu, phạm vi, nguồn lực, trách nhiệm, môi trường, dữ liệu, lịch trình và đầu ra. Kế hoạch cũng cần tiêu chí bắt đầu, kết thúc, quản lý bug, rủi ro, phương án dự phòng và cách báo cáo chất lượng.",
      "Scope trả lời kiểm thử phần nào và loại trừ phần nào; Approach giải thích cách kiểm thử, gồm tầng test, kỹ thuật, manual, automation và thứ tự ưu tiên. Strategy là định hướng và nguyên tắc chung, còn Plan cụ thể hóa cho dự án hoặc release. Ví dụ, checkout có scope thanh toán và hoàn tiền, approach ưu tiên API, contract cùng một số E2E. Tiêu chí kết thúc cần gắn rủi ro và người chấp nhận, không chỉ một tỷ lệ pass; chủ đề này cũng có trong ghi chú NAB.",
    ]],
    ["Ước lượng công việc kiểm thử như thế nào?", [
      "Tôi ước lượng kiểm thử bằng cách chia công việc thành phân tích yêu cầu, thiết kế case, chuẩn bị dữ liệu và môi trường, thực thi, automation, retest, regression và báo cáo. Mỗi phần được đánh giá theo độ phức tạp, phụ thuộc, kinh nghiệm với việc tương tự và năng lực người làm, kèm giả định rõ ràng.",
      "Có thể dùng ước lượng ba điểm hoặc planning poker khi phù hợp, nhưng cần phân biệt công sức thực hiện với thời gian chờ đội khác hay môi trường. Phần dự phòng phải có lý do gắn với rủi ro và estimate được cập nhật khi điều kiện thay đổi. Story point phản ánh tương đối độ khó, công sức và bất định, nên không quy đổi cứng một point thành một ngày.",
    ]],
    ["Chọn kỹ thuật thiết kế test case như thế nào?", [
      "Kỹ thuật thiết kế test nên được chọn theo loại quy tắc cần kiểm tra. Phân vùng tương đương giúp chọn đại diện cho các nhóm đầu vào có cùng cách xử lý, còn giá trị biên tập trung quanh ngưỡng. Ví dụ, tuổi hợp lệ từ 18 đến 60 có thể kiểm tra 17, 18, 19, 59, 60 và 61.",
      "Bảng quyết định phù hợp với tổ hợp điều kiện như giảm giá hoặc phê duyệt; chuyển trạng thái phù hợp với vòng đời đơn hàng và các hành động không được phép. Exploratory testing và error guessing bổ sung góc nhìn từ kinh nghiệm. Pairwise giúp giảm số tổ hợp khi rủi ro tương tác theo cặp phù hợp, nhưng không bảo đảm tìm lỗi do ba hoặc nhiều yếu tố. Trong thực tế, tôi kết hợp kỹ thuật theo rủi ro thay vì chỉ dùng một cách.",
    ]],
    ["Agile khác V-model như thế nào? Quy trình test trong sprint ra sao?", [
      "V-model liên kết các hoạt động phát triển với tầng kiểm thử tương ứng, nhấn mạnh chuẩn bị kiểm thử sớm và truy vết yêu cầu. Agile phát triển theo các vòng lặp, giao sản phẩm tăng dần và nhận phản hồi thường xuyên; QA tham gia từ lúc làm rõ yêu cầu đến khi hoàn thành phần sản phẩm trong sprint.",
      "Một quy trình sprint có thể bắt đầu bằng refinement để làm rõ acceptance criteria, tiếp đến planning, thiết kế test cùng dev, kiểm thử liên tục, review và retrospective. Trong đó, QA chuẩn bị dữ liệu, kiểm tra API hoặc UI, retest và regression theo Definition of Done. Agile không có nghĩa bỏ tài liệu hay dồn test về cuối; V-model cũng không có nghĩa tuyệt đối không thể điều chỉnh yêu cầu.",
    ]],
    ["Maven hoạt động như thế nào và có lợi ích gì?", [
      "Maven là công cụ quản lý build và dependency, không phải test framework. File pom.xml khai báo thư viện, plugin và cấu hình dự án. Trong lifecycle mặc định, các phase thường gặp đi từ validate, compile, test, package, verify, install đến deploy; gọi một phase sẽ thực hiện các phase trước nó trong cùng lifecycle.",
      "Surefire thường chạy unit test ở test, còn Failsafe phục vụ integration test khi được cấu hình ở các phase tương ứng. Maven giúp dùng cấu trúc và lệnh build nhất quán giữa local với CI, nhưng vẫn cần quản lý phiên bản plugin và xung đột dependency. Đặc biệt, mvn deploy đưa artifact lên repository theo cấu hình, không tự đồng nghĩa triển khai ứng dụng lên production.",
    ]],
    ["Áp dụng Clean Code và SOLID trong automation như thế nào?", [
      "Áp dụng Clean Code trong automation là đặt tên rõ ý định, giữ hàm vừa trách nhiệm, assertion dễ hiểu và tránh giá trị khó giải thích hoặc comment chỉ lặp lại code. Với SOLID, Single Responsibility giúp tách page, test, data và report; Open/Closed hướng đến mở rộng qua thành phần phù hợp, chẳng hạn factory tạo browser.",
      "Liskov Substitution yêu cầu lớp con thay lớp cha mà vẫn giữ hợp đồng hành vi. Interface Segregation khuyến khích interface nhỏ theo nhu cầu, còn Dependency Inversion giúp phần sử dụng phụ thuộc abstraction thích hợp thay vì cấu hình cứng implementation. Tôi ưu tiên tái sử dụng phần ổn định và composition khi hợp lý; thêm nhiều tầng chỉ để áp dụng đủ nguyên tắc có thể khiến framework khó hiểu hơn.",
    ]],
    ["Cucumber BDD hoạt động thế nào? Dùng hook nào để mở URL?", [
      "Cucumber hỗ trợ BDD bằng cách nối các ví dụ nghiệp vụ viết bằng Gherkin với code thực thi. Feature, Scenario và Given–When–Then giúp trao đổi với BA hoặc PO; step definitions ánh xạ các câu đó sang thao tác, còn runner, hook, page, client và assertion thực hiện phần kỹ thuật.",
      "Scenario Outline cùng Examples dùng cho nhiều bộ dữ liệu, còn tags hỗ trợ chọn nhóm test hoặc hook. @Before chuẩn bị context hoặc driver trước scenario; @After thu bằng chứng và cleanup. URL có thể mở trong @Before nếu là setup kỹ thuật chung, hoặc trong Given nếu việc truy cập là tiền điều kiện nghiệp vụ cần đọc thấy. Giá trị BDD đến từ việc cùng thống nhất hành vi, không chỉ chuyển click và type thành câu Gherkin.",
    ]],
    ["Trong TestNG, @BeforeTest hay @BeforeClass chạy trước?", [
      "Trong cùng phạm vi suite thông thường, @BeforeTest chạy trước @BeforeClass. @BeforeTest áp dụng cho nhóm được khai báo bằng thẻ <test> trong testng.xml, không có nghĩa chạy trước mỗi phương thức @Test. @BeforeClass chạy trước test method đầu tiên của class, còn @BeforeMethod chạy trước từng test method.",
      "Luồng tổng quát là BeforeSuite → BeforeTest → BeforeClass → BeforeMethod → Test, rồi các After tương ứng theo chiều ngược lại. Khi chạy nhiều class hoặc parallel, không nên suy ra một thứ tự toàn cục cố định cho mọi test. Scope của driver và dữ liệu phải phù hợp cơ chế cô lập đã chọn để setup của test này không tác động test khác.",
    ]],
    ["Triển khai một ticket automation từ đầu đến hoàn thành ra sao?", [
      "Tôi bắt đầu ticket automation bằng việc làm rõ yêu cầu, acceptance criteria, rủi ro và mục tiêu kiểm tra, rồi xem các test hiện có để tránh trùng lặp. Sau khi chọn tầng phù hợp, tôi xác định dữ liệu, dependency, công sức và xử lý điều kiện chưa sẵn sàng trước khi viết code.",
      "Test cần độc lập, có assertion nghiệp vụ và tận dụng page hoặc client đã có. Tôi chạy riêng test mới, suite liên quan và CI, đồng thời xác nhận hành vi sai thực sự làm test fail và bằng chứng đủ để điều tra. Ticket hoàn thành khi có review, liên kết yêu cầu, báo cáo, cleanup và hướng dẫn chạy cần thiết; pass một lần trên máy cá nhân chưa đủ chứng minh sẵn sàng sử dụng.",
    ]],
    ["Hybrid Framework là gì?", [
      "Hybrid Framework là framework kết hợp nhiều cách tổ chức automation để đáp ứng nhu cầu dự án. Ví dụ, BDD mô tả hành vi nghiệp vụ, data-driven cung cấp nhiều bộ input và POM đóng gói thao tác giao diện; một số dự án có thể thêm keyword-driven.",
      "Lợi ích là tái sử dụng code và dữ liệu, phân tách trách nhiệm và hỗ trợ nhiều loại test. Đổi lại, các tầng xử lý bổ sung có thể khiến debug và onboarding khó hơn nếu abstraction hoặc keyword quá phức tạp. Vì vậy, nên giải thích từng thành phần giải quyết vấn đề gì, thay vì coi framework tốt hơn chỉ vì kết hợp nhiều mô hình.",
    ]],
    ["Tích hợp API testing vào framework UI có sẵn như thế nào?", [
      "Để thêm API testing vào framework UI, tôi tạo API client theo domain, mô hình request và response, cùng cấu hình base URL, tách khỏi Page Object. Auth và token được quản lý qua fixture hoặc provider, secret lấy từ bên ngoài source; cấu hình và báo cáo chung có thể tái sử dụng khi phù hợp.",
      "Test API cần chạy độc lập và kiểm tra status, schema, nghiệp vụ cùng tình huống lỗi. UI test có thể dùng API để chuẩn bị và dọn dữ liệu nhanh, nhưng vẫn giữ các E2E cần thiết để kiểm tra tích hợp thực. Tôi gắn tag để chọn suite, che token trong log và phân biệt lỗi API client hoặc dữ liệu test với lỗi của sản phẩm.",
    ]],
    ["Lập kế hoạch cải thiện kỹ năng automation như thế nào?", [
      "Kế hoạch cải thiện automation nên dựa trên khoảng trống so với công việc đang làm, chẳng hạn ngôn ngữ, thiết kế test, API, UI, CI, dữ liệu hoặc debug. Tôi chọn một mục tiêu có đầu ra cụ thể, ví dụ xây suite API có negative cases, chạy trên CI và tạo report.",
      "Sau mỗi phần học ngắn, tôi áp dụng ngay, đọc framework hiện có và nhờ review để sửa cách làm. Tiến độ được đánh giá bằng khả năng tự xử lý ticket, chất lượng code và độ ổn định của test, thay vì số video đã xem. Checkpoint theo tuần và phản hồi từ mentor giúp điều chỉnh kế hoạch, đồng thời nên dành thời gian phân tích những lỗi thật của dự án.",
    ]],
  ] },
  { title: "XIII. Phỏng vấn Positive Thinking", items: [
    ["Selenium WebDriver, Selenium Grid và BrowserStack khác nhau thế nào?", [
      "Selenium WebDriver cung cấp API điều khiển trình duyệt, còn Selenium Grid điều phối các session WebDriver trên nhiều máy hoặc browser để chạy từ xa và song song. BrowserStack là dịch vụ hạ tầng kiểm thử cloud cung cấp browser hoặc thiết bị theo sản phẩm, gói sử dụng; đây không phải tên gọi khác của Grid.",
      "Grid giúp mở rộng browser matrix và giảm thời gian suite, nhưng đội phải quản lý node, công suất, phiên bản và log. Khi chạy từ xa, cấu hình RemoteWebDriver cần đúng endpoint và capabilities, còn số worker phải nằm trong khả năng hạ tầng. Mỗi worker vẫn cần driver và dữ liệu riêng. Với cloud, cần bảo vệ access key, cấu hình tunnel nếu truy cập hệ thống nội bộ và kiểm tra giới hạn, chi phí sử dụng.",
    ]],
    ["Tổ chức môi trường cho API test và mock server như thế nào?", [
      "Môi trường API test nên tách bằng cấu hình base URL, credentials và dataset cho dev, test, staging hoặc production, đồng thời có kiểm tra để tránh chạy nhầm. Mock server mô phỏng dependency bằng phản hồi xác định, hữu ích khi dịch vụ ngoài chưa sẵn sàng hoặc khó tạo tình huống lỗi.",
      "Ví dụ, WireMock hoặc MockServer có thể mô phỏng payment timeout, trả lỗi 500, phản hồi chậm hoặc payload sai. Test cần kiểm tra cả request gửi đi và cách hệ thống phản ứng, rồi reset mapping và request log để tránh ảnh hưởng ca khác. Mock chỉ kiểm chứng hành vi theo mô phỏng, nên vẫn cần contract test và một số integration hoặc E2E với dependency thật trong môi trường phù hợp.",
    ]],
    ["SpecFlow hooks và NUnit có vai trò gì?", [
      "Trong hệ thống .NET dùng SpecFlow, Gherkin được ánh xạ sang step definitions, còn NUnit cung cấp cơ chế thực thi test, assertion và vòng đời kiểm thử. SpecFlow có các hook theo phạm vi như BeforeTestRun, BeforeFeature, BeforeScenario, BeforeStep cùng các After tương ứng.",
      "NUnit dùng SetUp và TearDown cho mỗi test, OneTimeSetUp và OneTimeTearDown cho fixture, TestCase để truyền dữ liệu. Dữ liệu giữa các step nên được chia sẻ bằng context theo scenario hoặc dependency injection, tránh static state khi chạy song song. SpecFlow đã được công bố kết thúc vòng đời hỗ trợ; với dự án cũ cần đánh giá phương án chuyển đổi như Reqnroll và kiểm tra tương thích trước khi thay thế.",
    ]],
    ["Xử lý Git conflict như thế nào?", [
      "Khi gặp Git conflict, tôi bảo đảm thay đổi đang làm đã được lưu bằng commit hoặc stash phù hợp, cập nhật thông tin nhánh cần tích hợp rồi đọc từng vùng xung đột. Mục tiêu là hiểu ý định của cả hai phía và tạo kết quả đúng sau khi kết hợp, không chỉ xóa dấu conflict.",
      "Tôi trao đổi với người sửa nếu chưa rõ, chỉnh nội dung, xóa marker và kiểm tra cả phần liên quan mà Git đã tự merge. Sau khi chạy kiểm tra phù hợp, tôi stage file và tiếp tục merge hoặc rebase theo quy trình. Commit nhỏ và cập nhật nhánh thường xuyên giúp giảm xung đột; không nên tùy tiện force push nhánh dùng chung hoặc chọn toàn bộ ours/theirs để kết thúc nhanh.",
    ]],
    ["Headless testing là gì? Cần lưu ý gì trên CI?", [
      "Headless testing chạy trình duyệt mà không hiển thị cửa sổ, phù hợp với CI nhưng vẫn thực thi JavaScript, layout và tương tác browser. Chế độ có cửa sổ giúp quan sát trực tiếp khi debug; không nên mặc định headless luôn nhanh hơn hoặc luôn có hành vi giống môi trường desktop.",
      "Để giảm khác biệt, tôi thống nhất browser, phiên bản, viewport, font, locale, timezone và quyền truy cập giữa local với CI. Khi có lỗi, cần screenshot, log hoặc trace, video nếu công cụ hỗ trợ, rồi tái hiện cùng cấu hình. Tài nguyên runner, animation và download đều có thể ảnh hưởng kết quả, nên phải tìm nguyên nhân thay vì chỉ tăng timeout hoặc retry.",
    ]],
  ] },
  { title: "XIV. Phỏng vấn Globant", items: [
    ["Có thể chạy automation trên production không? Kiểm soát thế nào?", [
      "Có thể chạy automation trên production dưới dạng smoke sau deploy hoặc synthetic monitoring khi phạm vi và quyền thực hiện đã được thống nhất. Test cần tài khoản hoặc tenant riêng, dữ liệu nhận diện được, giới hạn tần suất, concurrency và thời gian để kiểm soát tác động lên hệ thống thật.",
      "Luồng ghi dữ liệu phải kiểm soát được cleanup và dịch vụ ngoài như email, thanh toán, đồng thời tránh tài khoản khách hàng thật. Cần đánh giá tác động thực tế của từng thao tác, vì GET không tự bảo đảm an toàn và POST không mặc định bị cấm. Tôi dùng danh sách test được phép, chặn chạy nhầm suite, đặt điều kiện dừng và theo dõi cảnh báo. Không nên đưa nguyên bộ regression hoặc load test lên production; dữ liệu synthetic và log cần được quản lý để không làm sai báo cáo hoặc lộ thông tin.",
    ]],
  ] },
  { title: "XV. Phỏng vấn NAB", items: [
    ["Defect triage là gì? Phân biệt Severity và Priority.", [
      "Defect triage là quá trình cùng đánh giá bug để xác nhận vấn đề, tác động, người phụ trách và quyết định sửa, hoãn hoặc đóng. Severity thể hiện mức độ nghiêm trọng khi lỗi xảy ra, còn priority thể hiện mức khẩn cấp cần xử lý, có xét thêm lịch phát hành và mục tiêu kinh doanh.",
      "Ví dụ, lỗi chính tả trên trang ra mắt có thể severity thấp nhưng priority cao vì cần sửa trước sự kiện. QA chuẩn bị bước tái hiện, kết quả mong đợi và thực tế, môi trường, bằng chứng để dev, BA hoặc PO cùng đánh giá. Kết quả triage phải ghi quyết định, người làm, mốc xử lý và lý do; bug hoãn cần người chấp nhận rủi ro và điều kiện xem lại. Không giảm severity chỉ vì lỗi khó tái hiện hoặc khó sửa.",
    ]],
    ["Chia sẻ ScenarioContext và chọn nơi lưu test data như thế nào?", [
      "ScenarioContext giữ dữ liệu dùng chung giữa các step trong cùng một scenario, chẳng hạn ID đơn hàng được tạo ở Given để kiểm tra ở Then. Tôi ưu tiên context có kiểu rõ và được cấp theo scenario qua dependency injection, tránh static state dùng chung hoặc nhiều phép ép kiểu khó kiểm soát.",
      "Nơi lưu test data phụ thuộc cấu trúc và người quản lý: properties phù hợp cấu hình đơn giản, JSON phù hợp dữ liệu có cấu trúc, còn CSV hoặc XLSX thuận tiện với bảng do nghiệp vụ quản lý. Database có thể dùng để truy vấn hoặc seed theo quyền, nhưng dữ liệu phải có cách tái tạo. Secret lấy từ nguồn được bảo vệ, còn context và tài nguyên cần cleanup kể cả khi scenario thất bại.",
    ]],
    ["Các HTTP status code thường gặp có ý nghĩa gì?", [
      "HTTP status code mô tả kết quả xử lý request ở mức giao thức. Trong nhóm thành công, 200 là xử lý thành công, 201 là tạo tài nguyên, 202 là đã tiếp nhận nhưng có thể chưa xử lý xong, còn 204 không có nội dung phản hồi. Với chuyển hướng, 301 và 308 là vĩnh viễn, 302 và 307 là tạm thời; 307 và 308 giữ method. Mã 304 phục vụ xác thực cache, không phải chuyển hướng thông thường.",
      "Ở nhóm lỗi phía client, 400 là request không hợp lệ, 401 liên quan thiếu hoặc sai xác thực, 403 là từ chối thực hiện và 404 là không tìm thấy hoặc không tiết lộ tài nguyên. Các mã khác thường gặp gồm 405 cho method không hỗ trợ, 408 khi server chờ request quá hạn, 409 cho xung đột trạng thái, 415 cho media type không hỗ trợ, 422 khi không xử lý được nội dung theo ngữ nghĩa và 429 khi quá nhiều request.",
      "Ở nhóm lỗi server, 500 là lỗi chung, 501 là chức năng chưa hỗ trợ, 502 là gateway nhận phản hồi không hợp lệ từ upstream, 503 là tạm không phục vụ và 504 là gateway chờ upstream quá hạn. Khi test, tôi đối chiếu contract cùng body, header và tác động nghiệp vụ; 200 chưa chắc nghiệp vụ thành công, còn 202 cần theo dõi kết quả xử lý bất đồng bộ.",
    ]],
  ] },
  { title: "XVI. Note khi làm dự án", items: [
    ["Xử lý luồng phải chuyển cả window và iframe như thế nào?", [
      "Khi luồng có cả window và iframe, tôi chuyển sang đúng window trước rồi mới vào iframe trong cửa sổ đó. Tôi lưu handle gốc, chờ cửa sổ mới, xác định bằng handle mới kết hợp URL hoặc title thay vì dựa vào thứ tự tập handle. Sau đó, có thể dùng frameToBeAvailableAndSwitchToIt để chờ và vào frame.",
      "Iframe lồng nhau cần đi từng cấp; parentFrame() quay lên một cấp, còn defaultContent() quay về document chính của window hiện tại. Sau thao tác, tôi khôi phục context trong finally, đóng cửa sổ phụ nếu cần và chuyển lại cửa sổ gốc còn tồn tại. Khi không tìm thấy phần tử, nên kiểm tra window và frame hiện tại trước khi sửa locator, đồng thời ghi URL, title, handle để dễ điều tra.",
    ]],
    ["Các exception Selenium thường gặp và cách xử lý nguyên nhân?", [
      "Exception trong Selenium cần được xử lý theo nguyên nhân. NoSuchElementException có thể do locator, thời điểm hoặc sai context window, frame, shadow root; findElements không tìm thấy thì trả danh sách rỗng. TimeoutException cho biết điều kiện chờ chưa đạt trong giới hạn, còn StaleElementReferenceException thường xảy ra khi tham chiếu phần tử không còn hợp lệ sau render lại hoặc điều hướng.",
      "ElementNotInteractableException liên quan phần tử chưa tương tác được; ElementClickInterceptedException thường do phần tử khác chặn click. InvalidSelectorException cần sửa cú pháp locator, còn NoSuchFrame và NoSuchWindow cần kiểm tra context tồn tại và thứ tự chuyển. Với SessionNotCreatedException hoặc WebDriverException, cần đọc nguyên nhân cụ thể cùng browser, driver, quyền, tài nguyên và crash log. Không bắt mọi exception rồi bỏ qua để test pass; InvalidCastException thuộc .NET, còn Java có ClassCastException.",
    ]],
    ["Function declaration và function expression trong JavaScript khác nhau thế nào?", [
      "Function declaration khai báo hàm trực tiếp, ví dụ function sum(a, b) { return a + b; }, và trong scope thông thường có thể gọi trước vị trí khai báo nhờ hoisting. Function expression tạo hàm như một biểu thức rồi gán, ví dụ const sum = function(a, b) { return a + b; }; giá trị hàm chỉ được gán khi dòng khởi tạo chạy.",
      "Nếu expression dùng let hoặc const, gọi trước khởi tạo sẽ gặp temporal dead zone. Với var, biến được hoist nhưng ban đầu là undefined nên chưa thể gọi như hàm. Expression có thể có tên hoặc ẩn danh và thường dùng làm callback; arrow function có quy tắc this và arguments riêng. Cần phân biệt hoisting của biến với thời điểm biến nhận giá trị function.",
    ]],
    ["So sánh Selenium Java và Playwright TypeScript khi làm dự án.", [
      "Selenium Java thường kết hợp WebDriver với TestNG hoặc JUnit, còn Playwright TypeScript thường dùng Playwright Test với fixture, assertion có retry và trace. Selenium có cơ chế wait và Selenium Manager hỗ trợ quản lý driver; Playwright tự chờ nhiều điều kiện tương tác nhưng vẫn cần xác nhận trạng thái nghiệp vụ phù hợp.",
      "Selenium làm việc với các browser và driver được hỗ trợ, gồm Safari; Playwright hỗ trợ Chromium, Firefox và WebKit, nhưng WebKit không đồng nghĩa trình duyệt Safari thật. Cả hai đều có thể chạy CI và song song, còn tốc độ, độ ổn định phụ thuộc thiết kế suite, dữ liệu và hạ tầng. Tôi so sánh bằng PoC trên auth, popup, download, iframe và browser matrix thực tế, tính cả kỹ năng đội, chi phí chuyển đổi; giả lập mobile cũng không thay thế kiểm thử native hoặc thiết bị thật.",
    ]],
    ["Thiết kế các giai đoạn Load Test như thế nào?", [
      "Thiết kế Load Test bắt đầu từ workload đại diện cho lưu lượng thật, gồm luồng nghiệp vụ, tỷ lệ request, dữ liệu, thời gian suy nghĩ của người dùng và mục tiêu hiệu năng. Giai đoạn baseline hoặc warm-up giúp kiểm tra script và quan sát ảnh hưởng ban đầu của cache hay JIT.",
      "Sau đó, ramp-up tăng tải có kiểm soát, steady state giữ mức tải đủ lâu để đo và ramp-down giảm tải để quan sát phục hồi. Tôi theo dõi p95/p99, tỷ lệ lỗi, throughput cùng CPU, RAM, connection pool, database và queue theo SLO đã thống nhất. Virtual users không tương đương requests per second; cần chọn mô hình tải phù hợp và bảo đảm máy phát tải không trở thành điểm nghẽn.",
    ]],
    ["Phân biệt Load, Stress, Spike và Soak Test.", [
      "Load Test đánh giá hệ thống ở mức tải dự kiến và đỉnh thông thường để xác nhận mục tiêu hiệu năng. Stress Test đẩy vượt tải dự kiến nhằm tìm giới hạn, cách hệ thống suy giảm và phục hồi; vượt giới hạn có thể thể hiện bằng vi phạm SLO trước khi server ngừng hoạt động.",
      "Spike Test tạo thay đổi tải đột ngột để quan sát autoscaling, hàng đợi hoặc rate limiting. Soak Test duy trì tải lâu để tìm rò rỉ tài nguyên, cạn pool và hiệu năng giảm dần. Với mỗi loại, cần thống nhất phạm vi, ngưỡng dừng và tiêu chí phục hồi, rồi kiểm tra backlog, dữ liệu và độ trễ sau khi giảm tải.",
    ]],
    ["Đọc metrics và đặt điều kiện pass/fail trong k6 thế nào?", [
      "Trong k6, http_req_duration gồm thời gian gửi, chờ và nhận phản hồi, không bao gồm toàn bộ thời gian DNS, kết nối hoặc TLS. http_req_waiting đo thời gian chờ phản hồi đầu tiên; giá trị cao có thể liên quan network, server hoặc downstream nên cần đối chiếu tracing. http_req_failed thể hiện tỷ lệ request lỗi theo cách phân loại response, còn tốc độ http_reqs giúp đánh giá throughput.",
      "Tôi xem thêm thời gian kết nối, TLS, iteration_duration, vus và dropped_iterations tùy executor, đồng thời tách theo endpoint hoặc tag. Check dùng để xác nhận điều kiện response, còn threshold đặt tiêu chí cho cả lần chạy; check fail riêng lẻ không mặc định làm tiến trình trả mã lỗi. Ví dụ p95 dưới 500 ms và lỗi dưới 1% chỉ là minh họa, cần thay bằng SLO thực tế và vẫn kiểm tra nghiệp vụ có thành công hay không.",
    ]],
    ["Chạy nhiều thread mà không làm các test ảnh hưởng nhau như thế nào?", [
      "Chạy song song ổn định cần cô lập driver, context và dữ liệu theo test hoặc worker. Tôi tránh static mutable state, tài khoản và file đầu ra dùng chung; ID dữ liệu cùng đường dẫn artifact được tạo riêng theo lần chạy, test hoặc worker, và cleanup chỉ xử lý dữ liệu do test sở hữu.",
      "Trong Java, ThreadLocal<WebDriver> có thể phù hợp khi vòng đời test khớp với thread, nhưng phải quit driver và remove ThreadLocal trong teardown hoặc finally. Số thread cần theo tài nguyên runner, Grid, database pool và quota dịch vụ; tăng thread không luôn làm suite nhanh hơn. Tôi chạy cả độc lập và song song để tìm race condition, thay vì khóa toàn bộ suite để che việc chia sẻ trạng thái sai.",
    ]],
    ["Kết nối và kiểm thử database trong automation như thế nào?", [
      "Kiểm thử database cần có mục tiêu rõ như mapping dữ liệu, constraint, transaction, migration hoặc đối soát sau thao tác API/UI. Trong Java, có thể dùng JDBC hoặc DataSource với connection URL và driver phù hợp; credentials lấy từ nguồn bảo vệ và chỉ có quyền cần thiết.",
      "Tôi tạo dữ liệu có ID riêng, thực hiện hành động rồi dùng PreparedStatement truy vấn đúng bản ghi để xác nhận giá trị, quan hệ và quy tắc nghiệp vụ. Khi thuộc phạm vi, cần kiểm tra commit, rollback, unique key, foreign key, null và timezone, đồng thời đóng tài nguyên bằng try-with-resources. Với eventual consistency, dùng polling có timeout và hiểu replica lag. Cleanup phải giới hạn theo dữ liệu sở hữu; ghi trực tiếp database không nên bỏ qua logic nghiệp vụ mà test cần kiểm tra.",
    ]],
    ["Checklist trước khi đưa suite automation vào regression là gì?", [
      "Trước khi đưa suite vào regression, tôi xác nhận test gắn với yêu cầu hoặc rủi ro rõ và assertion có thể phát hiện kết quả nghiệp vụ sai. Test cần chạy độc lập, tạo và dọn được dữ liệu, dùng locator, wait ổn định và không dựa vào thứ tự hoặc tài khoản chung.",
      "Suite phải chạy được trên CI với cấu hình thống nhất, có artifact đủ để phân biệt bug sản phẩm, lỗi môi trường và lỗi script. Tôi cũng kiểm tra việc che secret, thông tin cá nhân, tag, người phụ trách, hướng dẫn chạy và thời gian phù hợp pipeline. Retry không được làm mất dấu vết flaky; nếu quarantine một test, phải có lý do, người xử lý và hạn xem lại để test hỏng không bị bỏ quên.",
    ]],
  ] },
  { title: "XVII. Phỏng vấn LINE", items: [
    ["Đọc đặc tả chức năng message như thế nào để phát hiện yêu cầu chưa rõ?", [
      "Khi đọc đặc tả message, tôi đi từ mục tiêu nghiệp vụ, vai trò người dùng, dữ liệu đầu vào, trạng thái, hành động đến kết quả. Những mô tả như “file hợp lệ”, “gửi thành công” hoặc “nội dung quá dài” cần được chuyển thành điều kiện cụ thể trước khi dùng làm expected result.",
      "Tôi tìm các giới hạn chưa rõ, quyền duyệt và gửi, hành vi mất mạng, retry, thao tác đồng thời và thông báo lỗi, đồng thời đối chiếu mô tả với bảng trạng thái để phát hiện mâu thuẫn. Câu hỏi gửi BA hoặc PO nên kèm mục spec, tình huống, tác động và phương án cần quyết định. Trong phần chuẩn bị LINE, tên trạng thái hiện có chưa đủ xác định các nút, quyền và điều kiện chuyển; không tự coi suy đoán là yêu cầu đã được xác nhận.",
    ]],
    ["Cần đặt những câu hỏi nào về file đính kèm, mất mạng và thông báo lỗi?", [
      "Với file đính kèm, cần làm rõ định dạng được phép, cách kiểm tra loại file, số lượng tối đa, giới hạn từng file hay tổng dung lượng và việc chấp nhận file rỗng. Các quy tắc về MB hoặc MiB, đúng ngưỡng, tên dài, Unicode, trùng tên và file hỏng cũng ảnh hưởng trực tiếp đến dữ liệu kiểm thử.",
      "Với upload và mất mạng, tôi hỏi hệ thống giữ hay hủy các file đã tải thành công, có retry hoặc hủy được không, và cách xử lý nếu mất kết nối sau khi server đã nhận request. Thông báo lỗi cần rõ nội dung hoặc mã, vị trí hiển thị, dữ liệu được giữ và hướng dẫn thử lại. Timeout không chứng minh server chưa xử lý; phải xác nhận cách tra cứu trạng thái và tránh gửi message trùng, rồi cập nhật quyết định vào spec và test case.",
    ]],
    ["Cần hiểu và làm rõ năm trạng thái message trong phần chuẩn bị LINE ra sao?", [
      "Năm trạng thái trong ghi chú chuẩn bị LINE là Draft, Checking, Editing, Available for delivery và Delivered. Với Draft, cần làm rõ cách lưu nháp, tự lưu, quyền sửa hoặc xóa và điều kiện gửi kiểm tra. Với Checking, cần biết ai kiểm tra, thao tác nào bị khóa và có rút yêu cầu hay hủy được không.",
      "Editing cần xác nhận ý nghĩa đang chỉnh sửa hoặc bị trả về, lý do trả về, người được sửa và yêu cầu kiểm tra lại. Available for delivery cần làm rõ điều kiện đã đạt, quyền gửi, lịch gửi và việc sửa nội dung có làm mất hiệu lực duyệt không. Delivered cần định nghĩa là đã chuyển sang dịch vụ, đến mọi người nhận hay tới thiết bị, không tự hiểu là đã đọc. Đây mới là tên trạng thái từ ghi chú, chưa phải đầy đủ quy tắc sản phẩm; gửi một phần, lỗi gửi và quyền thao tác vẫn phải được xác nhận.",
    ]],
    ["Lập bảng chuyển trạng thái message và kiểm thử các nút như thế nào?", [
      "Bảng chuyển trạng thái cần thể hiện trạng thái hiện tại, vai trò, hành động, điều kiện, trạng thái đích và tác động đi kèm, cùng cách xử lý khi thao tác bị từ chối. Một luồng giả định để hỏi lại là Draft → Checking khi gửi kiểm tra, Checking → Editing khi bị trả về và Editing → Checking khi gửi lại. Các bước Checking → Available for delivery khi duyệt và chuyển đến Delivered khi gửi thành công cũng cần được xác nhận theo spec LINE.",
      "Với chuyển tiếp hợp lệ, tôi kiểm tra quyền, dữ liệu bắt buộc, trạng thái server, UI sau refresh và lịch sử nếu có yêu cầu. Với chuyển tiếp không hợp lệ, cần thử cả UI và API vì nút ẩn hoặc disabled không thay thế phân quyền phía server. Tôi bổ sung double-click, hai người thao tác, trang dữ liệu cũ và retry sau timeout. Phủ đủ trạng thái chưa đồng nghĩa đã phủ đủ đường chuyển giữa các trạng thái.",
    ]],
    ["Áp dụng phân vùng tương đương cho nội dung message và file đính kèm thế nào?", [
      "Phân vùng tương đương chia đầu vào thành các nhóm được kỳ vọng xử lý giống nhau, rồi chọn đại diện cho từng nhóm hợp lệ và không hợp lệ. Với message, có thể xét nội dung hợp lệ, rỗng, chỉ có khoảng trắng hoặc vượt độ dài; Unicode và emoji cần được đánh giá theo quy tắc, không mặc định là dữ liệu sai.",
      "Với file, các nhóm có thể là loại được phép hoặc bị cấm, dung lượng trong hoặc ngoài giới hạn, số file hợp lệ hoặc vượt mức. Ví dụ giả định chỉ nhận PDF và PNG, cần đại diện cho cả hai định dạng cùng một định dạng bị từ chối; file hỏng có thể là nhóm riêng. Mỗi negative case nên vi phạm một điều kiện chính để cô lập nguyên nhân. Các nhóm phải có expected result dựa trên spec, và vẫn cần kiểm tra biên bên cạnh phân vùng.",
    ]],
    ["Áp dụng phân tích giá trị biên cho giới hạn message và file như thế nào?", [
      "Phân tích giá trị biên kiểm tra tại và sát các ngưỡng dễ xảy ra sai lệch. Trước khi chọn dữ liệu, cần xác nhận min, max, đơn vị đo và ngưỡng có được chấp nhận hay không. Ví dụ giả định nội dung dài từ 1 đến 500 ký tự, có thể chọn 0, 1, 2, 499, 500 và 501.",
      "Nếu file tối đa B byte và đúng B được chấp nhận, kiểm tra B−1, B và B+1 byte, đồng thời xét file 0 byte theo quy tắc riêng. Với tối đa N file, thử quanh N và trường hợp không đính kèm; giới hạn tổng dung lượng và từng file phải được kiểm tra riêng. Cần làm rõ cách đếm ký tự, trim và emoji, đồng thời kiểm tra server khi UI đã chặn. Các giá trị 500, B, N ở đây chỉ là ví dụ, không phải giới hạn LINE đã xác nhận.",
    ]],
    ["Một test case hoàn chỉnh cần những thành phần nào?", [
      "Một test case hoàn chỉnh phải cho người khác biết mục tiêu cần kiểm tra, cách thực hiện và căn cứ xác định kết quả. Ca test cần mã, tiêu đề rõ, liên kết requirement hoặc spec và mức ưu tiên, cùng tiền điều kiện về môi trường, quyền, trạng thái và dữ liệu cần tồn tại.",
      "Dữ liệu phải đủ cụ thể để tái hiện, còn các bước phải mô tả hành động rõ và kết quả mong đợi quan sát được ở điểm kiểm tra. Khi thực thi, cần ghi kết quả thực tế, Pass, Fail hoặc Blocked, bằng chứng và bug liên quan; nếu tạo hoặc đổi dữ liệu thì có hậu điều kiện và cleanup. Tránh expected result chung chung như “hoạt động đúng” và không gộp nhiều mục tiêu không liên quan vào một ca.",
    ]],
    ["Ví dụ test case kiểm tra file vượt giới hạn trong message viết như thế nào?", [
      "Ví dụ có thể đặt mã LINE-ATT-BOUNDARY-01 với mục tiêu từ chối file vượt giới hạn từng file. Đây là ca mẫu dựa trên giả định đã xác nhận: message đang Draft, tài khoản có quyền sửa, PDF tối đa B byte được chấp nhận và file lớn hơn B phải bị từ chối. Dữ liệu là PDF hợp lệ, mở được, đúng B+1 byte để chỉ vi phạm điều kiện dung lượng.",
      "Đầu tiên, mở message và xác nhận đúng trạng thái, đúng quyền đính kèm. Sau đó, chọn file B+1 byte và kiểm tra lỗi dung lượng xuất hiện đúng nội dung, vị trí theo spec; file không được gắn vào message và message vẫn Draft theo giả định. Cuối cùng, xác nhận nội dung cùng danh sách file trước đó được giữ theo yêu cầu, ghi actual result, bằng chứng và dọn dữ liệu test. Cần thêm ca B−1 và B để xác nhận chấp nhận ở biên, không dùng một ca bị từ chối để kết luận toàn bộ validation đúng.",
    ]],
  ] },
] satisfies { title: string; items: [string, string[]][] }[];

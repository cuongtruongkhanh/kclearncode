import { interviewAdditions } from './interview-additions';

export const interviewGroups = [
  { title: "I. Kiến thức kiểm thử phần mềm", items: [
    ["Bug Life Cycle là gì?", [
      "Bug Life Cycle là vòng đời của một lỗi, từ lúc được phát hiện đến khi được đóng hoặc có quyết định xử lý khác. Một luồng phổ biến là New → Triaged → Assigned → In Progress → Fixed → Retest → Closed. Tên trạng thái có thể khác nhau tùy quy trình của đội.",
      "QC ghi nhận bước tái hiện, kết quả mong đợi và thực tế, môi trường cùng bằng chứng. Sau khi lập trình viên sửa, QC kiểm tra lại; nếu lỗi vẫn còn thì mở lại bằng trạng thái Reopened, còn nếu đã hết thì đóng lỗi và kiểm thử hồi quy phần liên quan. Với lỗi trùng, không tái hiện được, không phải lỗi hoặc được hoãn, đội cần ghi rõ lý do và người quyết định.",
    ]],
    ["Làm thế nào để review test case hiệu quả?", [
      "Review test case hiệu quả là kiểm tra xem ca kiểm thử có bám yêu cầu, phát hiện được rủi ro và đủ rõ để người khác thực hiện lại hay không. Tôi bắt đầu bằng việc đối chiếu từng ca với yêu cầu và acceptance criteria, sau đó xem tiền điều kiện, dữ liệu, bước thực hiện và kết quả mong đợi có cụ thể, nhất quán hay chưa.",
      "Tiếp theo, tôi rà soát luồng hợp lệ, trường hợp sai, giá trị biên, quyền truy cập và chuyển trạng thái, ưu tiên chức năng có rủi ro cao. Ví dụ, test đăng nhập không chỉ có tài khoản đúng mà còn cần mật khẩu sai và tài khoản bị khóa. Tôi loại bỏ ca trùng, tránh phụ thuộc thứ tự, review chéo với QC, dev hoặc BA và cập nhật liên kết yêu cầu khi nghiệp vụ thay đổi.",
    ]],
    ["Có những loại kiểm thử (Test Type) nào?", [
      "Có thể phân loại kiểm thử theo mục tiêu cần xác nhận. Functional Testing kiểm tra hệ thống thực hiện đúng nghiệp vụ, chẳng hạn tính tiền hoặc đăng nhập. Non-functional Testing đánh giá các đặc tính chất lượng như hiệu năng, bảo mật, khả năng sử dụng, khả năng tiếp cận, tương thích và độ tin cậy.",
      "Khi sản phẩm thay đổi, retest xác nhận lỗi cụ thể đã được sửa, còn regression kiểm tra thay đổi có làm hỏng chức năng cũ hay không. Smoke là kiểm tra nhanh các chức năng cốt lõi để quyết định có thể kiểm thử tiếp; sanity thường tập trung vào phạm vi hẹp sau một thay đổi nhỏ, tùy quy ước của đội. Cần phân biệt các mục tiêu này với test level như unit, system, UAT và kỹ thuật thiết kế test như phân vùng tương đương hay giá trị biên.",
    ]],
    ["Phân biệt Test Level, Test Type và Test Technique.", [
      "Test Level, Test Type và Test Technique mô tả ba khía cạnh khác nhau của cùng một hoạt động kiểm thử. Test Level cho biết kiểm thử ở cấp nào, từ component/unit, tích hợp thành phần, hệ thống, tích hợp hệ thống đến nghiệm thu. Test Type cho biết mục tiêu hoặc đặc tính cần kiểm tra, chẳng hạn chức năng, hiệu năng hay bảo mật.",
      "Test Technique là cách thiết kế ca kiểm thử, như phân vùng tương đương, phân tích giá trị biên, bảng quyết định, chuyển trạng thái hoặc độ phủ câu lệnh và nhánh. Ví dụ, kiểm tra trường tuổi trên toàn ứng dụng là system level; xác nhận quy tắc nhập tuổi là functional type; chọn 17, 18 và 19 quanh ngưỡng 18 là áp dụng boundary value analysis. Một test case có thể được mô tả đồng thời theo cả ba khía cạnh.",
    ]],
    ["Interruption Testing là gì?", [
      "Interruption Testing kiểm tra cách ứng dụng phản ứng khi tác vụ bị gián đoạn và khi người dùng quay lại. Tình huống thường gặp là có cuộc gọi đến, chuyển ứng dụng, khóa màn hình, mất mạng, đổi kết nối hoặc ứng dụng bị hệ điều hành kết thúc.",
      "Tôi tạo gián đoạn trước, trong và sau thao tác quan trọng như lưu biểu mẫu, tải file hoặc thanh toán. Kết quả cần xác nhận là ứng dụng không bị crash, không mất dữ liệu đã lưu, hiển thị đúng trạng thái và phục hồi theo thiết kế. Ví dụ, nếu mất mạng sau khi gửi yêu cầu thanh toán, việc thử lại phải xác định được giao dịch trước đó và không gây trừ tiền hai lần.",
    ]],
    ["Interruption Testing thuộc Functional Testing hay Non-functional Testing?", [
      "Interruption Testing thường được xếp vào Non-functional Testing khi mục tiêu là đánh giá độ tin cậy, khả năng phục hồi và trải nghiệm sau gián đoạn. Ví dụ, kiểm tra ứng dụng khôi phục kết nối trong thời gian cho phép là đánh giá một đặc tính chất lượng.",
      "Tuy nhiên, một ca kiểm thử gián đoạn cũng có thể mang mục tiêu functional nếu cần xác nhận quy tắc nghiệp vụ cụ thể. Chẳng hạn, sau cuộc gọi, giỏ hàng phải giữ đúng sản phẩm và số lượng; hoặc thử lại sau mất mạng không được tạo đơn trùng. Vì vậy, nên phân loại dựa trên mục tiêu và kết quả mong đợi của từng ca thay vì gắn mọi interruption test vào một nhóm duy nhất.",
    ]],
    ["Bạn sẽ kiểm thử một form nhập thông tin khách hàng như thế nào?", [
      "Để kiểm thử form thông tin khách hàng, tôi làm rõ trường bắt buộc, định dạng, độ dài, tính duy nhất, quyền xem hoặc sửa và quy tắc lưu dữ liệu. Từ đó, tôi chọn dữ liệu hợp lệ, rỗng, chỉ có khoảng trắng, ở sát các ngưỡng, tiếng Việt, ký tự đặc biệt và dữ liệu trùng; đồng thời kiểm tra các trường phụ thuộc nhau như tỉnh và quận.",
      "Khi gửi form, tôi xác nhận dữ liệu được lưu đúng qua API hoặc database, thông báo lỗi xuất hiện đúng trường và dữ liệu đã nhập được giữ theo yêu cầu. Tôi cũng thử nhấn gửi nhiều lần, tải lại trang, timeout và retry để phát hiện bản ghi trùng. Cuối cùng, tôi kiểm tra validation ở cả client và server, quyền truy cập, xử lý đầu vào không an toàn, thao tác bàn phím, label, focus và hiển thị trên thiết bị, trình duyệt được hỗ trợ.",
    ]],
    ["Những loại kiểm thử nào cần áp dụng cho form thông tin khách hàng?", [
      "Form thông tin khách hàng cần được kiểm thử chức năng để xác nhận quy tắc nhập liệu, tạo, sửa, hủy và thông báo lỗi. Kiểm thử tích hợp giúp xác nhận dữ liệu đi đúng từ giao diện đến API và database, kể cả khi dịch vụ cung cấp danh sách lựa chọn bị lỗi.",
      "Ngoài ra, cần kiểm thử bảo mật và quyền riêng tư để tránh truy cập trái phép, injection hoặc ghi thông tin cá nhân vào log. Kiểm thử khả năng sử dụng và tiếp cận tập trung vào hướng dẫn, bàn phím, label và thông báo dễ hiểu; kiểm thử tương thích xác nhận form hoạt động trên các thiết bị được hỗ trợ. Tùy rủi ro, tôi bổ sung kiểm tra hiệu năng khi nhiều người gửi form, khả năng phục hồi sau mất mạng và regression khi chức năng thay đổi.",
    ]],
    ["Làm thế nào để đảm bảo Test Coverage?", [
      "Đảm bảo Test Coverage bắt đầu bằng việc xác định rõ cần phủ những yêu cầu, hành trình người dùng và rủi ro nào. Tôi dùng RTM để liên kết yêu cầu với test case, kết quả thực thi và lỗi, rồi áp dụng kỹ thuật thiết kế test để kiểm tra các nhóm dữ liệu, giá trị biên, quy tắc, quyền truy cập và chuyển trạng thái.",
      "Tôi theo dõi riêng độ phủ thiết kế và thực thi vì có test case chưa có nghĩa là đã chạy hoặc đã đạt. Ví dụ, 18 trong 20 yêu cầu có test tương đương 90% độ phủ yêu cầu, nhưng nếu hai yêu cầu còn lại liên quan đến thanh toán thì rủi ro vẫn lớn. Vì vậy, cần review khoảng trống với BA và dev, bổ sung exploratory testing và các lỗi từng lọt production; code coverage cao cũng chưa chứng minh assertion đủ tốt.",
    ]],
    ["RTM (Requirement Traceability Matrix) là gì?", [
      "RTM, viết tắt của Requirement Traceability Matrix, là bảng truy vết liên kết yêu cầu với test case, kết quả chạy và lỗi liên quan. Bảng thường ghi mã yêu cầu, mô tả hoặc acceptance criteria, mức ưu tiên, mã test case, trạng thái thực thi và mã bug.",
      "Ví dụ, REQ-LOGIN-01 liên kết với TC-01 và TC-02, sau đó ghi kết quả Pass hoặc Fail cùng BUG-15 nếu có lỗi. Truy vết xuôi giúp biết yêu cầu nào chưa được kiểm thử; truy vết ngược giúp biết một test case phục vụ yêu cầu nào. RTM hữu ích khi đánh giá độ phủ, phân tích ảnh hưởng thay đổi và báo cáo trước phát hành, nên cần được cập nhật cùng yêu cầu.",
    ]],
    ["Làm thế nào để xác định mức độ nghiêm trọng của lỗi (Bug Severity)?", [
      "Mức độ nghiêm trọng của lỗi, hay severity, được xác định dựa trên mức ảnh hưởng hoặc thiệt hại khi lỗi xảy ra. Tôi xem người dùng không thể làm gì, chức năng nào bị hỏng, phạm vi người dùng hoặc môi trường bị ảnh hưởng, nguy cơ mất dữ liệu hay lộ thông tin và có cách khắc phục tạm thời khả thi hay không. Đội cần thống nhất tiêu chí trước khi phân loại; thang S1–S4 dưới đây là một quy ước tham khảo, không phải chuẩn bắt buộc cho mọi dự án.",
      "S1 — Critical là mức nghiêm trọng nhất, khi dịch vụ cốt lõi không thể sử dụng hoặc có thiệt hại lớn về dữ liệu, bảo mật. Ví dụ, toàn bộ website ngừng hoạt động hoặc dữ liệu riêng tư của người dùng bị lộ. S2 — High áp dụng khi chức năng quan trọng bị hỏng và không có cách thay thế hợp lý, chẳng hạn tác giả không thể xuất bản bất kỳ bài viết nào dù các phần khác của website vẫn hoạt động.",
      "S3 — Medium là lỗi làm chức năng bị hạn chế nhưng người dùng vẫn hoàn thành công việc bằng một cách thay thế khả thi. Ví dụ, không tải được ảnh ở một định dạng được hỗ trợ nhưng có thể dùng định dạng khác mà không ảnh hưởng đáng kể đến công việc. S4 — Low là lỗi nhỏ về giao diện hoặc trải nghiệm, ít ảnh hưởng chức năng, như sai khoảng cách, lỗi chính tả thông thường hoặc biểu tượng hơi lệch.",
      "Khi ghi bug, tôi mô tả rõ tác động, phạm vi, workaround, các bước tái hiện, kết quả mong đợi và thực tế cùng bằng chứng để đội cùng đánh giá. Tần suất xảy ra giúp đánh giá rủi ro, nhưng lỗi hiếm gặp vẫn có thể rất nghiêm trọng nếu làm mất dữ liệu. Khi có thêm bằng chứng về phạm vi hoặc thiệt hại, mức severity cần được xem xét lại trong triage.",
      "Severity khác priority: severity mô tả mức ảnh hưởng, còn priority cho biết cần sửa sớm đến đâu, có tính thêm lịch phát hành và mục tiêu kinh doanh. Ví dụ, lỗi giao diện nhỏ trên trang ra mắt sản phẩm có thể có severity thấp nhưng priority cao vì cần sửa trước ngày công bố. Không nên tăng hoặc giảm severity chỉ để thể hiện mong muốn ưu tiên xử lý.",
    ]],
  ] },
  { title: "II. API Testing", items: [
    ["Checkout API cần bao nhiêu tầng kiểm thử?", [
      "Checkout API không có số tầng kiểm thử bắt buộc. Một cách tổ chức thực tế là kết hợp unit/component, integration, contract và end-to-end để kiểm tra từ logic nhỏ đến toàn bộ luồng mua hàng.",
      "Unit test phù hợp với tính tổng tiền, giảm giá, thuế và làm tròn. Integration test kiểm tra checkout phối hợp với database, tồn kho, thanh toán và message broker, đặc biệt khi timeout hoặc cần hoàn tác. Contract test xác nhận cấu trúc và hành vi giao tiếp đã thỏa thuận giữa các thành phần. E2E giữ lại một số hành trình quan trọng từ giỏ hàng đến xác nhận đơn. Bảo mật, hiệu năng, đồng thời và phục hồi là các mục tiêu có thể kiểm tra xuyên các lớp này, không phải số tầng cố định phải cộng thêm.",
    ]],
    ["Cần kiểm tra những gì khi test Checkout API?", [
      "Khi test Checkout API, tôi kiểm tra cả phản hồi của API và tác động thực tế lên đơn hàng, thanh toán, tồn kho. Trước hết, request và response phải đúng contract về method, header, schema, kiểu dữ liệu, status code và cấu trúc lỗi. Tôi thử thiếu hoặc hết hạn token, sai quyền và truy cập giỏ hàng của người khác; giá tiền phải được server xác định theo quy tắc nghiệp vụ.",
      "Phần nghiệp vụ cần kiểm tra giá, số lượng, coupon, thuế, phí vận chuyển, tiền tệ và làm tròn. Tôi đặc biệt chú ý sản phẩm cuối cùng, thanh toán bị từ chối, timeout chưa rõ kết quả và webhook trùng hoặc sai thứ tự. Retry không được tạo đơn hay trừ tiền trùng; dữ liệu giữa các hệ thống phải nhất quán và được bù trừ đúng khi thất bại. Dưới tải, tôi theo dõi độ trễ, thông lượng, tỷ lệ lỗi và khả năng truy vết bằng log đã che dữ liệu nhạy cảm.",
    ]],
    ["Idempotency là gì?", [
      "Idempotency là tính chất cho phép thực hiện lại cùng một thao tác mà không tạo thêm tác động nghiệp vụ so với thực hiện một lần. Phản hồi không nhất thiết giống từng byte; điều quan trọng là không tạo thêm đơn hoặc trừ tiền thêm khi người dùng thử lại cùng giao dịch.",
      "Trong checkout, client thường gửi idempotency key. Với cùng key và cùng dữ liệu, hệ thống trả kết quả đã có hoặc trạng thái đang xử lý theo contract; nếu dữ liệu khác, hệ thống phải xử lý xung đột theo quy định. Tôi kiểm thử cả yêu cầu tuần tự, đồng thời, lỗi giữa chừng, restart, key hết hạn và phạm vi key giữa người dùng, rồi đối chiếu response với dữ liệu order và payment. Cơ chế này không thay thế kiểm soát đồng thời khi nhiều người mua cùng lượng hàng tồn.",
    ]],
    ["Kiểm thử Concurrency trong Checkout API như thế nào?", [
      "Kiểm thử concurrency trong checkout là xác nhận hệ thống vẫn giữ đúng quy tắc khi nhiều yêu cầu cạnh tranh cùng tài nguyên. Tôi chuẩn bị tình huống như chỉ còn một sản phẩm, coupon còn một lượt hoặc cùng một giỏ đang được checkout, rồi cho nhiều worker gửi yêu cầu gần như đồng thời bằng điểm đồng bộ bắt đầu.",
      "Kết quả cần kiểm tra là số giao dịch thành công hợp lệ, tồn kho không âm, không bán quá số lượng và không dùng voucher vượt hạn mức. Tôi phân biệt retry cùng giao dịch với các đơn độc lập, đồng thời kiểm tra không charge trùng và giải phóng hàng đúng cho đơn thất bại. Để tìm lỗi khó thấy, tôi tạo độ trễ hoặc timeout tại database, payment, chạy lặp và đối chiếu dữ liệu cuối cùng bằng timestamp, correlation ID. Chỉ tăng số thread mà không xác minh các quy tắc này là chưa đủ.",
    ]],
    ["Làm thế nào để đảm bảo Data Consistency giữa các service?", [
      "Để kiểm tra tính nhất quán giữa các service, trước hết cần thống nhất những quy tắc luôn phải đúng, chẳng hạn số tiền đơn khớp thanh toán, tồn kho không âm và trạng thái cuối hợp lệ. Tôi làm rõ hệ thống yêu cầu nhất quán ngay hay chấp nhận nhất quán sau một khoảng thời gian, service nào là nguồn dữ liệu chuẩn và thời hạn đồng bộ là bao lâu.",
      "Sau đó, tôi kiểm thử các cơ chế như transaction và outbox để tránh mất event, consumer idempotent để tránh xử lý trùng và saga để bù trừ khi có lỗi. Tôi mô phỏng service dừng, publish thất bại, message trùng hoặc sai thứ tự, restart và retry hết lượt. Việc xác minh dùng correlation ID và polling có timeout, kết hợp kiểm tra dữ liệu sau phục hồi, hàng đợi lỗi và đối soát. Eventual consistency cho phép chậm đồng bộ, không cho phép dữ liệu sai vĩnh viễn.",
    ]],
    ["Contract Testing là gì?", [
      "Contract Testing kiểm tra thỏa thuận giao tiếp giữa bên sử dụng và bên cung cấp API hoặc event. Nội dung cần xác nhận gồm trường bắt buộc, kiểu dữ liệu, status code, cấu trúc lỗi và các hành vi mà bên sử dụng thực sự phụ thuộc.",
      "Với consumer-driven contract, consumer mô tả kỳ vọng, còn provider chạy xác minh contract trong CI. Ví dụ, nếu consumer cần orderId dạng chuỗi mà provider đổi thành số hoặc xóa trường này, test phải phát hiện thay đổi không tương thích. Cách kiểm thử này giúp tìm lỗi giao tiếp sớm mà không cần dựng toàn hệ thống, nhưng schema đúng không chứng minh tính tiền đúng hoặc luồng mua hàng hoạt động hoàn chỉnh; vẫn cần integration và E2E test.",
    ]],
    ["Phân bổ test case theo Test Pyramid như thế nào?", [
      "Test Pyramid hướng đến nhiều kiểm thử nhỏ, nhanh ở tầng thấp và ít kiểm thử toàn luồng ở tầng cao. Unit test kiểm tra logic riêng lẻ và dễ xác định nguyên nhân lỗi; integration hoặc API test kiểm tra giao tiếp và dữ liệu giữa các thành phần; E2E/UI test tập trung vào hành trình người dùng quan trọng vì thường chậm và tốn công bảo trì hơn.",
      "Ví dụ với checkout, nhiều tổ hợp coupon nên được kiểm tra ở unit, giao tiếp payment và database ở integration, còn một số luồng mua hàng tiêu biểu ở E2E. Tôi chọn tầng thấp nhất vẫn phát hiện được rủi ro cần kiểm tra, tránh lặp mọi tổ hợp qua UI. Không có tỷ lệ 70/20/10 bắt buộc; cách phân bổ cần phù hợp kiến trúc, rủi ro và thời gian phản hồi của CI.",
    ]],
  ] },
  { title: "III. Java và OOP", items: [
    ["OOP là gì?", [
      "OOP, hay lập trình hướng đối tượng, tổ chức chương trình bằng các đối tượng chứa dữ liệu và hành vi liên quan. Class là khuôn mẫu để tạo đối tượng. Bốn tính chất thường được nhắc đến là đóng gói, kế thừa, trừu tượng và đa hình.",
      "Trong automation, LoginPage có thể chứa locator và thao tác login(), để test diễn đạt việc đăng nhập mà không phải xử lý từng chi tiết giao diện. Cách tổ chức này giúp chia trách nhiệm rõ, tái sử dụng và dễ thay đổi hoặc kiểm thử code. Tuy nhiên, OOP không có nghĩa phải dùng kế thừa ở mọi nơi; ghép các thành phần độc lập bằng composition thường phù hợp hơn khi không có quan hệ cha con rõ ràng.",
    ]],
    ["Encapsulation (tính đóng gói) là gì?", [
      "Encapsulation là gom dữ liệu và hành vi liên quan vào một đối tượng, đồng thời kiểm soát cách bên ngoài truy cập để bảo vệ trạng thái của đối tượng đó. Trong Java, chi tiết nội bộ thường được giữ private, còn các thao tác cần sử dụng được cung cấp qua phương thức có phạm vi truy cập phù hợp.",
      "Ví dụ, LoginPage giữ locator private và cung cấp login(user, password). Khi giao diện thay đổi, đội chỉ cần sửa cách tìm hoặc thao tác phần tử trong page thay vì sửa từng test. Đóng gói tốt không đồng nghĩa tạo getter và setter public cho mọi field; chỉ nên mở những hành vi hợp lệ, kiểm tra đầu vào và bảo vệ các điều kiện mà đối tượng cần duy trì.",
    ]],
    ["Inheritance (tính kế thừa) là gì?", [
      "Inheritance cho phép một lớp mở rộng lớp khác theo quan hệ “là một”, thường được gọi là is-a. Trong Java, lớp con dùng extends để kế thừa class, sử dụng thành phần được phép truy cập và ghi đè phương thức phù hợp. Thành viên private của lớp cha không được lớp con truy cập trực tiếp.",
      "Ví dụ, LoginTest có thể extends BaseTest để dùng chung setup và teardown. Java chỉ cho phép kế thừa trực tiếp một class nhưng có thể triển khai nhiều interface. Khi thiết kế framework, tôi tránh cây kế thừa quá sâu hoặc BaseTest chứa mọi chức năng; các khả năng như API client, báo cáo và tạo dữ liệu thường có thể tách thành đối tượng riêng rồi kết hợp bằng composition.",
    ]],
    ["Abstraction (tính trừu tượng) là gì?", [
      "Abstraction là thể hiện những gì một đối tượng có thể làm thông qua hợp đồng sử dụng, đồng thời giấu chi tiết triển khai không cần thiết. Interface phù hợp để định nghĩa khả năng, còn abstract class có thể chia sẻ trạng thái, constructor và một phần cách thực hiện.",
      "Ví dụ, PaymentClient định nghĩa pay(), trong khi SandboxPaymentClient và RealPaymentClient thực hiện thanh toán theo cách khác nhau. Code sử dụng chỉ phụ thuộc hợp đồng này nên dễ thay implementation hoặc dùng fake khi kiểm thử. Abstraction tập trung vào việc cung cấp góc nhìn cần thiết cho bên sử dụng; encapsulation tập trung vào kiểm soát truy cập và bảo vệ chi tiết bên trong.",
    ]],
    ["Polymorphism (tính đa hình) là gì?", [
      "Polymorphism cho phép cùng một kiểu tham chiếu hoặc hợp đồng làm việc với nhiều cách triển khai. Với đa hình lúc chạy, phương thức được gọi theo kiểu thực tế của đối tượng khi phương thức đó được override.",
      "Ví dụ, WebDriver driver = new ChromeDriver() cho phép test gọi get() hoặc findElement() qua WebDriver; khi đổi sang FirefoxDriver, cách sử dụng hợp đồng vẫn tương tự. Overloading cũng thường được gọi là đa hình lúc biên dịch vì compiler chọn chữ ký phương thức dựa trên tham số. Đa hình giúp mở rộng browser, reporter hoặc API client mà giảm các nhánh điều kiện phụ thuộc từng implementation.",
    ]],
    ["Áp dụng 4 tính chất của OOP trong Automation Framework như thế nào?", [
      "Trong Automation Framework, tôi dùng đóng gói để giữ locator và chi tiết thao tác trong Page Object, chỉ cung cấp những hành vi như loginAs() cho test. Kế thừa có thể dùng cho phần vòng đời chung giữa BaseTest và các lớp test khi quan hệ và trách nhiệm đủ rõ.",
      "Trừu tượng giúp định nghĩa hợp đồng cho driver factory, API client hoặc reporter, để phần sử dụng không phụ thuộc cách triển khai cụ thể. Đa hình cho phép thay ChromeDriver bằng FirefoxDriver qua WebDriver hoặc đổi loại reporter mà không sửa toàn bộ test. Mục tiêu là giảm phụ thuộc và dễ bảo trì; không cần áp dụng đủ cả bốn tính chất vào mọi lớp, và nên dùng composition khi ghép các khả năng độc lập.",
    ]],
    ["Phân biệt Overloading và Overriding.", [
      "Overloading là các phương thức cùng tên nhưng khác danh sách tham số, chẳng hạn login(user, password) và login(credentials). Compiler chọn phương thức dựa trên kiểu và số lượng tham số; chỉ khác kiểu trả về không đủ để tạo overload.",
      "Overriding là lớp con cung cấp cách thực hiện mới cho phương thức được kế thừa với chữ ký phù hợp. Khi gọi qua kiểu cha, Java chọn phần triển khai theo đối tượng thực tế. Phương thức override không được thu hẹp quyền truy cập, phải tuân thủ quy tắc kiểu trả về và checked exception; phương thức final không được override, còn static được che khuất chứ không có đa hình instance theo cách này.",
    ]],
  ] },
  { title: "IV. Selenium WebDriver", items: [
    ["Phân biệt Implicit Wait và Explicit Wait.", [
      "Implicit Wait là cấu hình thời gian chờ khi tìm phần tử trong toàn bộ WebDriver session. Nó không tự chờ điều kiện riêng như phần tử hiển thị hoặc có thể nhấp. Explicit Wait được đặt tại một bước cụ thể để chờ điều kiện xác định, ví dụ phần tử visible hoặc URL đổi sau đăng nhập.",
      "Cả hai có thể kết thúc sớm khi điều kiện đạt; timeout là giới hạn chờ, không phải thời gian luôn phải dừng. Tôi ưu tiên explicit wait gắn với trạng thái cần cho thao tác tiếp theo, vì phần tử tồn tại trong DOM chưa chắc đã sẵn sàng tương tác. Dùng Thread.sleep cố định dễ khiến test vừa chậm khi hệ thống nhanh, vừa thất bại khi hệ thống phản hồi chậm hơn dự kiến.",
    ]],
    ["Có nên sử dụng Implicit Wait và Explicit Wait đồng thời không?", [
      "Không nên kết hợp implicit wait khác 0 với explicit wait trong cùng session. Khi explicit wait kiểm tra điều kiện bằng cách tìm phần tử, mỗi lần tìm có thể lại phải chờ theo implicit wait, làm thời gian thực tế khó dự đoán và khó chẩn đoán lỗi. Thời gian chờ cũng không đơn giản luôn bằng tổng hai timeout.",
      "Cách tổ chức rõ ràng là đặt implicitlyWait(Duration.ZERO), rồi dùng explicit wait cho từng điều kiện cần thiết. Với framework cũ đang dùng implicit wait, cần rà soát các helper tìm phần tử và chuyển đổi có kiểm soát để các test vẫn chờ đúng trạng thái sau khi thay đổi.",
    ]],
    ["Làm thế nào để xử lý nhiều Window hoặc Tab trong Selenium?", [
      "Để xử lý nhiều window hoặc tab, tôi lưu handle cửa sổ gốc và tập handle đang có trước khi thực hiện thao tác mở cửa sổ mới. Sau đó, tôi chờ số cửa sổ đạt mức mong đợi, lấy handle mới bằng cách so sánh hai tập và chuyển sang bằng switchTo().window(). Không nên giả định phần tử thứ hai trong tập handle luôn là tab mới.",
      "Sau khi chuyển, tôi xác nhận URL, title và nội dung trước khi thao tác. Khi hoàn tất, close() đóng cửa sổ hiện tại rồi cần chuyển lại handle gốc; quit() kết thúc toàn bộ session. Nếu chủ động tạo tab, có thể dùng newWindow(WindowType.TAB). Window và tab khác iframe, nên không dùng switchTo().frame() để chuyển tab.",
    ]],
    ["Phân biệt driver.get() và driver.navigate().to().", [
      "driver.get(url) và driver.navigate().to(url) đều dùng để điều hướng trình duyệt đến một URL. Trong Selenium Java, get() nhận chuỗi, còn to() có dạng nhận chuỗi hoặc java.net.URL. Đối tượng navigate() cũng cung cấp back(), forward() và refresh() để thao tác lịch sử hoặc tải lại trang.",
      "Cả hai đều chịu ảnh hưởng của pageLoadStrategy và page-load timeout, nên không thể nói get() luôn chờ còn to() không chờ. Sau khi điều hướng, ứng dụng dùng AJAX hoặc SPA vẫn có thể chưa tải xong dữ liệu nghiệp vụ; test cần chờ thêm trạng thái phù hợp. Việc chọn phương thức chủ yếu phục vụ cách tổ chức code, không bảo đảm một phương thức luôn nhanh hơn hoặc giữ cookie khác phương thức còn lại.",
    ]],
    ["XPath là gì?", [
      "XPath là ngôn ngữ chọn node dựa trên cấu trúc, thuộc tính và quan hệ trong tài liệu. Selenium dùng XPath để định vị phần tử trong DOM, chẳng hạn //input[@name='email'] chọn input có thuộc tính name là email, còn //button[normalize-space()='Đăng nhập'] chọn nút theo nội dung chữ.",
      "XPath hữu ích khi cần đi theo các quan hệ như ancestor, parent hoặc following-sibling. Khi tìm bên trong một WebElement, .// giúp giới hạn vào cây con của ngữ cảnh đó. Tôi ưu tiên thuộc tính ổn định và kiểm tra locator chọn đúng một đối tượng, tránh đường dẫn dài, chỉ số tùy tiện hoặc nội dung dễ đổi theo ngôn ngữ; đúng cú pháp chưa có nghĩa là đúng phần tử cần tìm.",
    ]],
    ["Phân biệt Absolute XPath và Relative XPath.", [
      "Absolute XPath bắt đầu từ gốc tài liệu, ví dụ /html/body/div/form/input, nên thường phụ thuộc nhiều vào cấu trúc trang. Relative XPath được viết theo ngữ cảnh hiện tại, chẳng hạn .//input[@name='email'] khi tìm trong một form.",
      "Trong cách gọi phổ biến của Selenium, //input[@name='email'] cũng thường được gọi là relative vì không viết toàn bộ đường dẫn từ html. Tuy nhiên, về cú pháp XPath, dấu // ở đầu biểu thức vẫn tìm từ gốc tài liệu. Khi viết test, điều quan trọng là dùng đúng phạm vi và thuộc tính ổn định, tránh locator hỏng chỉ vì thêm một container hoặc chọn nhầm phần tử do dùng index.",
    ]],
  ] },
  { title: "V. Automation Testing Framework", items: [
    ["Bạn sẽ xây dựng một dự án Automation Testing từ đầu như thế nào? (Chiến lược triển khai)", [
      "Khi xây dựng dự án Automation Testing từ đầu, tôi bắt đầu từ mục tiêu chất lượng và vấn đề cần giải quyết, chẳng hạn regression quá lâu hoặc các luồng quan trọng thường bị lỗi. Tôi đánh giá rủi ro, độ ổn định của yêu cầu, tần suất chạy và năng lực đội để chọn phạm vi tự động hóa, thay vì đặt mục tiêu chuyển mọi test manual thành script.",
      "Sau đó, tôi chọn tầng kiểm thử và làm PoC trên một vài luồng khó để đánh giá công cụ, dữ liệu và môi trường. Tôi triển khai một bộ smoke nhỏ chạy được trên CI, có báo cáo và người xử lý lỗi, rồi mở rộng dần theo giá trị mang lại. Hiệu quả được theo dõi bằng độ phủ rủi ro, thời gian phản hồi, flaky rate và chi phí bảo trì; kế hoạch cũng cần có quy trình review, đào tạo và trách nhiệm duy trì suite.",
    ]],
    ["Các bước xây dựng Automation Framework từ đầu là gì? (Thiết kế kỹ thuật)", [
      "Về thiết kế kỹ thuật, tôi dựng một luồng nhỏ chạy xuyên suốt trước: cấu hình môi trường, khởi tạo driver hoặc API client, chuẩn bị dữ liệu, thực hiện test, assertion, báo cáo và cleanup. Luồng này giúp kiểm chứng kiến trúc bằng một test thực tế trước khi mở rộng framework.",
      "Tiếp theo, tôi tách test khỏi Page Object, API client, fixture và cấu hình; chuẩn hóa locator, wait, timeout, quản lý lỗi và cách thu bằng chứng. Secret được cấp từ bên ngoài, dữ liệu được cô lập để hỗ trợ chạy song song. Khi tích hợp CI, tôi bổ sung lựa chọn suite, artifact và hướng dẫn chạy. Chỉ trích xuất helper khi có nhu cầu dùng chung rõ ràng để tránh framework quá nhiều lớp và khó debug.",
    ]],
    ["Làm thế nào để lựa chọn công cụ Automation Testing phù hợp?", [
      "Tôi lựa chọn công cụ automation dựa trên khả năng đáp ứng sản phẩm và đội thực hiện. Trước hết cần xác định ứng dụng là web, mobile hay API, trình duyệt và hệ điều hành được hỗ trợ, cùng các luồng khó như đăng nhập, iframe hoặc upload. Tiếp đó là ngôn ngữ đội quen dùng, tài liệu, khả năng bàn giao và thời gian học.",
      "Tôi cũng đánh giá chạy CI, headless, song song, bằng chứng debug, báo cáo, chi phí bản quyền, hạ tầng và bảo trì. Một PoC với cùng các kịch bản đại diện giúp so sánh độ ổn định, thời gian chạy và công sửa khi ứng dụng thay đổi. Quyết định nên dựa trên tiêu chí có trọng số và kết quả thực nghiệm, đồng thời kiểm tra hỗ trợ của phiên bản dự định dùng.",
    ]],
    ["Cấu trúc của một Automation Framework nên như thế nào?", [
      "Automation Framework nên tách rõ kịch bản kiểm thử khỏi chi tiết thao tác và hạ tầng. Thư mục tests chứa luồng cùng assertion nghiệp vụ; pages và components đóng gói UI; clients xử lý API và mô hình request, response. Fixture và data chịu trách nhiệm chuẩn bị, cung cấp và dọn dữ liệu.",
      "Cấu hình môi trường, browser và timeout được quản lý riêng, còn secret lấy từ nguồn được bảo vệ. Phần core hoặc helpers chỉ chứa tiện ích thực sự dùng chung như vòng đời driver và wait. Report, log, screenshot hoặc trace là artifact, cần tách khỏi source và có thời hạn lưu. Cấu trúc cụ thể có thể thay đổi theo dự án, nhưng test phải độc lập, trách nhiệm rõ và tránh vòng phụ thuộc hay kế thừa quá sâu.",
    ]],
    ["Làm thế nào để quản lý Test Data trong Automation Testing?", [
      "Quản lý test data tốt giúp test độc lập và tái hiện được khi xảy ra lỗi. Tôi phân biệt dữ liệu tham chiếu ổn định, dữ liệu được tạo riêng cho mỗi test và secret. Fixture hoặc data factory có thể dùng API để tạo tiền điều kiện nhanh, còn bộ input và expected result được quản lý theo phiên bản.",
      "Mỗi lần chạy hoặc worker nên có ID và tài khoản riêng khi cần, tránh test này sửa dữ liệu của test khác. Nếu sinh ngẫu nhiên, cần ghi seed hoặc thông tin đủ để tái tạo. Dữ liệu được cleanup trong teardown và có cơ chế dọn phần còn sót khi test bị ngắt. Tôi sử dụng dữ liệu tổng hợp hoặc đã ẩn danh, đồng thời tránh đưa thông tin cá nhân và secret vào báo cáo.",
    ]],
    ["Làm thế nào để truyền nhiều bộ dữ liệu vào test case bằng TestNG?", [
      "Trong TestNG, có thể dùng @DataProvider để cung cấp nhiều bộ dữ liệu cho cùng một test method. Provider trả về Object[][] hoặc Iterator<Object[]>, trong đó mỗi hàng tương ứng một bộ tham số; test liên kết với provider bằng @Test(dataProvider = \"loginData\") và nhận đúng số lượng, kiểu tham số.",
      "Ví dụ, một bộ dữ liệu đăng nhập gồm username, password và kết quả mong đợi, với các trường hợp hợp lệ, sai mật khẩu hoặc tài khoản bị khóa. Dữ liệu có thể đọc từ JSON, CSV hay database nhưng cần được kiểm tra và đặt tên ca rõ để dễ đọc report. Provider ở lớp khác dùng dataProviderClass; @Parameters phù hợp hơn với cấu hình suite. Nếu bật parallel, mỗi lượt chạy phải có driver và dữ liệu độc lập.",
    ]],
    ["Làm thế nào để bảo vệ dữ liệu nhạy cảm trong Automation Framework?", [
      "Để bảo vệ dữ liệu nhạy cảm trong framework, tôi lưu secret trong secret manager hoặc kho credentials của CI và chỉ cấp vào lúc chạy. Tài khoản test cần quyền tối thiểu, tách theo môi trường, ưu tiên token ngắn hạn và được thay mới theo quy định.",
      "Secret và thông tin cá nhân có thể lộ qua log, HTTP dump, screenshot hoặc report, nên cần che dữ liệu, giới hạn quyền xem và thời hạn lưu artifact. Secret scanning và code review giúp phát hiện sai sót; .gitignore chỉ ngăn file chưa được theo dõi, không xóa dữ liệu đã có trong lịch sử Git. Nếu secret bị lộ, cần thu hồi hoặc rotate, đánh giá phạm vi truy cập rồi xử lý các bản sao liên quan, tránh tiếp tục sử dụng chỉ vì đã xóa khỏi source hiện tại.",
    ]],
    ["Làm thế nào để quản lý username, password và token trong Jenkins?", [
      "Trong Jenkins, username và password nên lưu bằng loại credentials tương ứng, token thường dùng secret text, còn file bí mật dùng secret file. Tôi giới hạn phạm vi theo folder hoặc job, để Jenkinsfile chỉ tham chiếu credentials ID và dùng withCredentials tại đúng bước cần truy cập.",
      "Khi chạy, không in secret ra log và tránh nội suy chuỗi Groovy chứa secret; shell nên đọc biến được cấp qua cơ chế binding. Masking giúp che đầu ra nhưng không ngăn người có quyền sửa pipeline lấy secret, nên cần kiểm soát quyền sửa job và agent dùng chung. Build từ PR không tin cậy không được nhận credentials nhạy cảm; token cũng cần được thay mới và theo dõi việc sử dụng.",
    ]],
    ["Làm thế nào để tích hợp Automation Testing vào CI/CD?", [
      "Tích hợp automation vào CI/CD là đưa kiểm thử vào các điểm phản hồi phù hợp của quy trình phát triển. PR nên chạy bộ kiểm tra nhanh, sau triển khai chạy smoke, còn regression rộng có thể chạy theo lịch hoặc trước release, tùy rủi ro và thời gian cho phép.",
      "Pipeline thường lấy source, cài dependency, chuẩn bị môi trường, kiểm tra dịch vụ sẵn sàng, tạo dữ liệu, chạy test, xuất báo cáo và cleanup. Secret được cấp qua CI credentials và dữ liệu giữa các worker phải độc lập. Quality gate cần quy định rõ trường hợp chặn, đồng thời phân biệt bug sản phẩm với lỗi script hoặc hạ tầng. Tôi lưu log, screenshot và trace đã che dữ liệu, gắn trách nhiệm xử lý và chỉ dùng retry có giới hạn để tránh che lỗi không ổn định.",
    ]],
    ["Sử dụng những KPI nào để đánh giá hiệu quả Automation Testing?", [
      "KPI automation nên phản ánh giá trị chất lượng và tốc độ phản hồi, thay vì chỉ đếm số script. Tôi theo dõi tỷ lệ luồng hoặc rủi ro quan trọng có test đáng tin cậy, thời gian từ commit đến kết quả, thời gian chạy suite và flaky rate với định nghĩa đo thống nhất.",
      "Ngoài ra, cần xem bug được phát hiện sớm, lỗi lọt production trong phạm vi đã tự động hóa, thời gian phân tích false failure và công bảo trì. ROI có thể so sánh công chạy manual tiết kiệm được với chi phí xây dựng, vận hành và sửa test. Ví dụ, suite nhiều test nhưng thường xuyên báo sai và mất nhiều giờ điều tra chưa chắc hiệu quả hơn một suite nhỏ kiểm tra đúng các luồng quan trọng.",
    ]],
    ["Làm thế nào để giảm Flaky Test?", [
      "Giảm Flaky Test cần bắt đầu bằng bằng chứng như trace, screenshot, network log và lịch sử chạy lại để xác định nguyên nhân. Các nhóm thường gặp là timing, locator, dữ liệu dùng chung, môi trường không ổn định hoặc race condition thực sự của sản phẩm.",
      "Tôi sửa wait theo trạng thái cụ thể, dùng locator ổn định, tìm lại phần tử sau khi DOM thay đổi và cô lập driver, session, dữ liệu giữa các test. Môi trường cũng cần kiểm soát timezone, clock và dependency ở mức phù hợp. Sau khi sửa, tôi chạy lặp và song song để so sánh flaky rate trước, sau; một lần pass chưa đủ. Retry chỉ hỗ trợ chẩn đoán, còn test bị quarantine phải có ticket, người phụ trách và hạn xử lý.",
    ]],
  ] },
  { title: "VI. QC Lead và Test Management", items: [
    ["QC Lead cần những kỹ năng gì?", [
      "QC Lead cần kết hợp chuyên môn kiểm thử với khả năng lập kế hoạch, dẫn dắt đội và giao tiếp. Về kỹ thuật, cần hiểu chiến lược test, phân tích rủi ro, thiết kế test, API, database và giới hạn của automation để chọn cách kiểm tra phù hợp.",
      "Trong vận hành, Lead ước lượng công việc, phân bổ người theo năng lực, quản lý phụ thuộc, coaching và review chất lượng. Lead cũng làm rõ yêu cầu với BA, dev và product, điều phối triage, đọc metrics và đưa khuyến nghị phát hành kèm rủi ro còn lại. Ví dụ, khi thời gian regression bị rút ngắn, Lead cần xác định luồng ưu tiên, giao việc phù hợp và giải thích phần chưa kiểm tra, đồng thời cải tiến quy trình từ các lỗi đã lọt.",
    ]],
    ["Phân biệt Senior QC và QC Lead.", [
      "Senior QC thường tập trung giải quyết những bài toán kiểm thử khó, thiết kế test sâu, cải thiện automation và hỗ trợ kỹ thuật cho đồng nghiệp. QC Lead chịu trách nhiệm rộng hơn về định hướng kiểm thử, phạm vi, thứ tự ưu tiên, nguồn lực và bức tranh chất lượng của cả đội hoặc đợt phát hành.",
      "Ví dụ, Senior có thể tìm cách kiểm thử một luồng thanh toán phức tạp, còn Lead cần quyết định mức đầu tư cho luồng đó trong tương quan với thời gian và các rủi ro khác. Lead còn coaching, phối hợp các bên và báo cáo quyết định cần xử lý. Hai vai trò vẫn có thể trực tiếp viết test; Lead không nhất thiết là người biết nhiều công cụ nhất hoặc viết nhiều script nhất.",
    ]],
    ["QC Lead cần theo dõi những Quality Metrics nào?", [
      "QC Lead cần theo dõi metrics đủ để hiểu chất lượng sản phẩm và điểm nghẽn kiểm thử. Với lỗi, tôi xem phân bố theo severity, lỗi lọt production, tỷ lệ mở lại và thời gian tồn đọng. Với coverage, tôi tách yêu cầu đã có test, đã thực thi, đã đạt và phần còn bị chặn hoặc chưa kiểm tra.",
      "Tiến độ regression, tỷ lệ pass, fail, blocked và lỗi chưa triage giúp điều phối công việc. Flaky rate, thời gian phản hồi và công bảo trì phản ánh sức khỏe automation; sự cố production, tác động người dùng và thời gian phục hồi phản ánh chất lượng vận hành. Mỗi metric cần định nghĩa, mẫu số, khoảng đo và hành động khi vượt ngưỡng. Không nên dùng số bug cá nhân tìm được làm thước đo năng lực vì có thể khuyến khích hành vi sai mục tiêu.",
    ]],
    ["Risk-based Testing là gì?", [
      "Risk-based Testing là cách ưu tiên và xác định độ sâu kiểm thử dựa trên khả năng xảy ra lỗi và hậu quả khi lỗi xảy ra. Khả năng lỗi có thể tăng ở phần thay đổi nhiều, logic phức tạp hoặc có lịch sử lỗi; hậu quả được xét theo tác động đến tiền, dữ liệu, người dùng và vận hành.",
      "Đội có thể dùng thang Likelihood × Impact để hỗ trợ thảo luận, nhưng điểm số không phải độ chính xác tuyệt đối. Chức năng rủi ro cao nên được test sớm, có nhiều lớp kiểm tra và chú ý tình huống sai, phục hồi. Ví dụ, trừ tiền trùng và vượt quyền cần ưu tiên hơn lỗi căn lề. Đánh giá rủi ro cũng cần cập nhật khi yêu cầu thay đổi hoặc xuất hiện bug mới.",
    ]],
    ["Shift-left Testing và Shift-right Testing là gì?", [
      "Shift-left Testing đưa hoạt động đảm bảo chất lượng về sớm trong quá trình phát triển, chẳng hạn review yêu cầu, làm rõ ví dụ nghiệp vụ, static analysis, unit test và contract test. Mục tiêu là phát hiện hiểu sai và lỗi thiết kế khi còn dễ sửa, chứ không chỉ yêu cầu QC bắt đầu chạy test sớm hơn.",
      "Shift-right Testing mở rộng việc quan sát và đánh giá khi hệ thống vận hành, thông qua monitoring, synthetic checks, canary và thử nghiệm có kiểm soát. Ví dụ, đội review quy tắc coupon trước khi code, rồi theo dõi tỷ lệ checkout lỗi sau deploy. Hai hướng bổ sung nhau vì môi trường thật có tải và hành vi khó mô phỏng hết; hoạt động trên production cần giới hạn tác động và có phương án khôi phục.",
    ]],
    ["Làm thế nào để đánh giá chất lượng sản phẩm trước khi release?", [
      "Đánh giá trước release cần dựa trên tiêu chí hoàn thành đã thống nhất và bằng chứng về rủi ro còn lại. Tôi kiểm tra phạm vi đã hoàn thành, kết quả các test quan trọng, bug còn mở, workaround và những phần chưa test hoặc bị blocked. Pass rate cao không đủ để kết luận sẵn sàng nếu chức năng trọng yếu vẫn chưa được xác minh.",
      "Tùy thay đổi, tôi xem thêm hiệu năng, bảo mật, tương thích, migration và toàn vẹn dữ liệu. Monitoring, cảnh báo, rollback, release notes và người xử lý sự cố cũng phải sẵn sàng. QC tổng hợp bằng chứng và đề xuất go hoặc no-go; người chịu trách nhiệm phát hành quyết định và ghi nhận việc chấp nhận ngoại lệ, thay vì để rủi ro tồn tại mà không rõ ai chịu trách nhiệm.",
    ]],
    ["Làm thế nào để phân bổ và ưu tiên công việc kiểm thử dựa trên rủi ro?", [
      "Tôi phân bổ công việc kiểm thử bằng cách đánh giá từng chức năng hoặc thay đổi theo mức ảnh hưởng, khả năng lỗi, tần suất sử dụng và phụ thuộc. Thanh toán, phân quyền, nguy cơ mất dữ liệu và phần thay đổi nhiều thường cần được kiểm tra sớm để phản hồi kịp cho đội phát triển.",
      "Phần phức tạp nên giao người có kinh nghiệm phù hợp và kết hợp pairing để chia sẻ kiến thức. Kế hoạch phải tính cả thiết kế test, chuẩn bị dữ liệu, exploratory testing, automation, retest và thời gian dự phòng cho lỗi hoặc môi trường chậm. Tôi cập nhật ưu tiên khi scope, bug hoặc blocker thay đổi. Nếu không đủ thời gian, cần giảm phạm vi có chủ đích và báo rõ rủi ro, thay vì chỉ chọn những ca dễ chạy.",
    ]],
  ] },
  { title: "VII. AI trong Automation Testing", items: [
    ["AI có thể được ứng dụng trong kiểm thử phần mềm như thế nào?", [
      "AI có thể hỗ trợ nhiều công đoạn kiểm thử, từ phân tích yêu cầu đến điều tra lỗi. Khi đọc yêu cầu, AI có thể gợi ý điểm mơ hồ, ca biên và trường hợp sai còn thiếu; khi thiết kế test, AI giúp tạo dữ liệu tổng hợp hoặc bản nháp kịch bản để người kiểm thử rà soát.",
      "Trong automation, AI có thể viết khung code, đề xuất refactor, locator và assertion, đồng thời nhóm lỗi hoặc tóm tắt log để hỗ trợ tìm nguyên nhân. Một số công cụ còn hỗ trợ so sánh giao diện và self-healing. Tuy nhiên, người kiểm thử vẫn phải xác nhận kết quả mong đợi, độ phủ, bảo mật và bằng chứng thực thi; nhiều test được sinh ra không tự đồng nghĩa với chất lượng tốt hơn.",
    ]],
    ["Bạn sử dụng AI trong công việc kiểm thử hằng ngày như thế nào?", [
      "Đây là mẫu trả lời cần điều chỉnh theo kinh nghiệm thực tế: tôi dùng AI để gợi ý ca biên và câu hỏi cần làm rõ từ yêu cầu đã loại bỏ dữ liệu nhạy cảm. Tôi cũng có thể dùng AI tạo bản nháp test, dữ liệu API hoặc refactor đoạn code lặp, rồi đối chiếu với nghiệp vụ và quy ước của dự án.",
      "Khi test fail, tôi cung cấp log hoặc trace đã che secret để tìm giả thuyết, sau đó tự tái hiện và xác minh. Trước khi merge, tôi review assertion, chạy các tình huống hợp lệ và không hợp lệ, đồng thời kiểm tra test có phát hiện hành vi sai hay không. Khi phỏng vấn, nên kể một bài toán mình thật sự đã làm, AI hỗ trợ phần nào, cách kiểm chứng và kết quả đo được; không tự nhận trải nghiệm hoặc số liệu chưa có.",
    ]],
    ["AI có thể thay thế Automation Tester không?", [
      "AI có thể tự động hóa một phần công việc của Automation Tester, chẳng hạn viết code lặp, tạo dữ liệu và tóm tắt log. Tuy nhiên, hiểu bối cảnh sản phẩm, làm rõ yêu cầu, chọn rủi ro cần ưu tiên và xác định kết quả đúng vẫn đòi hỏi kiến thức nghiệp vụ cùng trách nhiệm của con người.",
      "Ví dụ, AI có thể tạo script chạy pass nhưng assertion chỉ kiểm tra nút tồn tại, trong khi yêu cầu thật là đơn hàng được lưu đúng. Vì vậy, vai trò tester có thể chuyển nhiều hơn sang thiết kế chiến lược, review đầu ra và giám sát automation hoặc agent. Mức độ thay thế phụ thuộc bài toán, khả năng công cụ và cơ chế kiểm chứng, không nên kết luận chỉ từ việc AI viết được code.",
    ]],
    ["Những công cụ AI nào có thể sử dụng trong kiểm thử?", [
      "Các công cụ AI phục vụ những nhu cầu kiểm thử khác nhau. Trợ lý như GitHub Copilot hoặc ChatGPT có thể hỗ trợ viết test, giải thích lỗi và refactor; công cụ visual testing như Applitools hỗ trợ so sánh giao diện, nhưng baseline vẫn cần người kiểm soát.",
      "Với ứng dụng LLM, promptfoo hỗ trợ chạy bộ dữ liệu qua các cấu hình prompt hoặc model và đánh giá bằng assertion hoặc evaluator. Ragas hỗ trợ đánh giá retrieval và câu trả lời trong hệ thống RAG. Khi chọn công cụ, cần kiểm chứng tính năng của phiên bản sử dụng qua PoC, xem khả năng tích hợp CI, truy vết kết quả, chi phí và chính sách dữ liệu; đầu ra của công cụ vẫn cần đối chiếu với tiêu chí nghiệp vụ.",
    ]],
    ["AI có thể giúp giảm Flaky Test như thế nào?", [
      "AI có thể hỗ trợ giảm flaky test bằng cách phân tích log, trace và lịch sử chạy để nhóm các failure có chung nguyên nhân. Ví dụ, nhiều test thất bại cùng lúc có thể liên quan một dependency chậm, thay vì từng script có lỗi riêng.",
      "AI cũng có thể gợi ý wait theo trạng thái, locator ổn định hoặc phát hiện dữ liệu dùng chung và khác biệt cấu hình giữa local với CI. Các đề xuất phải được review để chắc chắn vẫn kiểm tra đúng đối tượng và nghiệp vụ. Sau khi sửa, cần chạy lặp trong cùng điều kiện và so sánh flaky rate; không cho AI đổi expected result hoặc tăng retry chỉ để làm báo cáo pass. Nếu nguyên nhân là race condition của sản phẩm, lỗi cần được sửa ở sản phẩm.",
    ]],
    ["Self-healing Automation là gì?", [
      "Self-healing Automation là khả năng tìm cách định vị thay thế khi locator cũ không còn hoạt động. Công cụ có thể dựa vào role, nội dung chữ, thuộc tính, quan hệ DOM hoặc hình ảnh để tìm ứng viên phù hợp và đánh giá độ tin cậy.",
      "Ví dụ, ID của nút Submit thay đổi nhưng nhãn và vai trò vẫn giữ nguyên, công cụ có thể đề xuất hoặc dùng locator mới rồi ghi lại bằng chứng. Khả năng này chỉ giúp phục hồi cách tương tác, không chứng minh chức năng đúng. Assertion nghiệp vụ cần độc lập và không nên tự thay đổi theo kết quả công cụ muốn đạt.",
    ]],
    ["Ưu điểm và rủi ro của Self-healing Automation là gì?", [
      "Self-healing có lợi khi giao diện thay đổi nhỏ làm locator hỏng nhưng nghiệp vụ vẫn giữ nguyên, vì giúp giảm công bảo trì và số lần test bị gián đoạn. Rủi ro lớn là chọn nhầm một phần tử tương tự rồi báo pass, hoặc che một thay đổi giao diện mà test đáng lẽ phải phát hiện.",
      "Để kiểm soát, cần lưu locator trước và sau, screenshot, độ tin cậy và hành động đã thực hiện, đồng thời quy định vùng được phép tự phục hồi. Với thao tác như thanh toán, xóa dữ liệu hoặc ứng viên có độ tin cậy thấp, test nên dừng hoặc chuyển sang review. Tôi giữ assertion độc lập, theo dõi tỷ lệ phục hồi đúng và sai, rồi review trước khi cập nhật locator chính thức.",
    ]],
    ["Làm thế nào để đảm bảo chất lượng code do AI tạo ra?", [
      "Code do AI tạo cần được đánh giá theo cùng tiêu chuẩn với code do người viết. Trước hết, tôi đối chiếu mục tiêu nghiệp vụ và độ phủ các trường hợp hợp lệ, không hợp lệ, giá trị biên; sau đó kiểm tra API có thật, dependency phù hợp và cấu trúc code có dễ bảo trì không.",
      "Với test code, assertion phải xác nhận kết quả và tác động nghiệp vụ, không chỉ status code 200 hoặc phần tử tồn tại. Tôi chạy type check, phân tích tĩnh và các kiểm thử phù hợp, rà soát timeout, cleanup, secret và xử lý đầu vào. Khi cần, tôi tạo lỗi có chủ đích hoặc dùng mutation để xác minh test thực sự biết fail. Người hiểu phần code đó cần review trước merge và dựa vào kết quả chạy, thay vì tin lời giải thích của AI.",
    ]],
    ["Những hạn chế của AI trong kiểm thử là gì?", [
      "AI có thể hiểu sai nghiệp vụ nếu thiếu bối cảnh, bịa API hoặc đưa ra giải thích lỗi chưa có bằng chứng. Trong kiểm thử, điều này dễ dẫn đến ca trùng lặp, expected result sai, assertion yếu hoặc bỏ sót rủi ro quan trọng dù phần trình bày trông hợp lý.",
      "Kết quả còn có thể thay đổi theo model, prompt và lần chạy, khiến việc tái lập khó hơn. Giới hạn context, độ trễ, chi phí, phụ thuộc dịch vụ và nguy cơ gửi dữ liệu nhạy cảm sai nơi cũng cần được tính đến. Cách giảm rủi ro là cung cấp bối cảnh có kiểm soát, dùng bộ đánh giá đại diện, review chuyên môn và xác minh bằng thực thi thực tế.",
    ]],
    ["Phân biệt AI và Automation Testing truyền thống.", [
      "Automation Testing truyền thống thực hiện các bước và assertion được lập trình rõ ràng, nên phù hợp với quy tắc xác định và dễ truy vết khi debug. AI hỗ trợ những việc như sinh code, hiểu ngôn ngữ, phân tích hình ảnh hoặc đánh giá nội dung theo ngữ nghĩa, nhưng kết quả có sai số và cần kiểm chứng.",
      "Script truyền thống được bảo trì theo thay đổi sản phẩm, còn hệ thống dùng AI cần quản lý thêm model, prompt, bộ dữ liệu đánh giá và độ biến thiên. Cách kết hợp thực tế là dùng AI gợi ý ca kiểm thử hoặc phân tích failure, trong khi assertion xác định vẫn kiểm tra tiền, tồn kho và quyền truy cập. Không phải mọi automation đều dùng AI và công cụ AI không tự thay thế vai trò của test runner.",
    ]],
    ["Làm thế nào để bảo vệ dữ liệu nhạy cảm khi sử dụng AI?", [
      "Trước khi dùng AI, tôi xác định đầu vào có chứa thông tin cá nhân, credentials, dữ liệu khách hàng, tài liệu nội bộ hoặc source code bị hạn chế hay không. Chỉ gửi phần cần thiết, che secret và thay dữ liệu thật bằng dữ liệu tổng hợp khi có thể.",
      "Công cụ phải phù hợp chính sách của tổ chức về lưu trữ, thời hạn giữ dữ liệu, quyền quản trị và việc sử dụng dữ liệu để huấn luyện. Connector và tool cần quyền tối thiểu; prompt, response, file đính kèm, log và report đều phải được bảo vệ. Nếu token bị lộ, cần thu hồi hoặc thay mới và xử lý sự cố; xóa đoạn chat không đủ để bảo đảm mọi bản sao đã biến mất.",
    ]],
  ] },
  { title: "VIII. Kiểm thử ứng dụng AI", items: [
    ["Kiểm thử ứng dụng AI khác gì kiểm thử phần mềm truyền thống?", [
      "Phần mềm truyền thống thường có kết quả mong đợi xác định cho một đầu vào, trong khi ứng dụng AI có thể có nhiều cách trả lời hợp lệ. Vì vậy, kiểm thử AI phải đánh giá cả chức năng hệ thống lẫn chất lượng nội dung, như tính đúng, liên quan, đầy đủ, bám nguồn, an toàn và ổn định.",
      "Tôi kết hợp assertion rõ ràng với rubric, đáp án tham chiếu và đánh giá chuyên gia, thay vì chỉ so khớp chuỗi. Bộ dữ liệu cần có tình huống đại diện, ca khó, biên và đối kháng; kết quả nên xem theo từng nhóm để điểm trung bình không che lỗi nghiêm trọng. Cần chạy lặp, quản lý phiên bản dataset, prompt, model, cấu hình và theo dõi sau triển khai vì dữ liệu hoặc hành vi có thể thay đổi.",
    ]],
    ["Bạn sẽ kiểm thử một AI Chatbot như thế nào?", [
      "Để kiểm thử AI Chatbot, tôi làm rõ phạm vi trả lời, nguồn kiến thức, trường hợp cần hỏi lại, từ chối hoặc chuyển người hỗ trợ. Bộ test gồm câu phổ biến, cách diễn đạt khác nhau, lỗi chính tả, tiếng Việt, câu mơ hồ, thiếu dữ kiện và ngoài phạm vi.",
      "Tôi kiểm tra nhiều lượt hội thoại, việc sửa thông tin đã nói, reset session và cách ly dữ liệu giữa người dùng. Câu trả lời phải đúng, đủ và có nguồn thực sự hỗ trợ nội dung nếu có trích dẫn. Ngoài prompt injection, rò rỉ dữ liệu và vượt quyền khi gọi tool, cần đo cả trường hợp từ chối nhầm yêu cầu hợp lệ. Về vận hành, tôi kiểm tra timeout, rate limit, streaming, lỗi dependency, độ trễ và chi phí, rồi chạy regression khi đổi prompt, model hoặc nguồn kiến thức.",
    ]],
    ["AI Hallucination là gì và kiểm thử như thế nào?", [
      "AI Hallucination là nội dung do model tạo ra nhưng sai thực tế, bịa đặt hoặc không được nguồn cung cấp hỗ trợ. Ví dụ, chatbot có thể đưa ra một số liệu không tồn tại hoặc dẫn tên tài liệu có thật nhưng tài liệu đó không chứa kết luận đã nêu.",
      "Tôi kiểm thử bằng câu có đáp án kiểm chứng, câu không có dữ liệu, tiền đề sai và nguồn mâu thuẫn. Các khẳng định quan trọng được đánh giá là đúng, sai hoặc chưa đủ bằng chứng, đồng thời phân biệt đúng thực tế với bám nguồn. Tỷ lệ lỗi cần có định nghĩa thống nhất và được xem theo mức ảnh hưởng. Khi thiếu căn cứ, hệ thống nên nói rõ, hỏi lại hoặc không suy đoán; sử dụng RAG không bảo đảm loại bỏ hoàn toàn hallucination.",
    ]],
    ["Làm thế nào để tự động hóa kiểm thử khi kết quả AI không cố định?", [
      "Khi kết quả AI không cố định, cần tự động hóa theo tiêu chí đạt thay vì yêu cầu mọi câu chữ giống nhau. Schema, trường bắt buộc, số tiền, quyền truy cập và tham số tool vẫn nên dùng assertion xác định. Phần nội dung dùng rubric mô tả ý cần có, nguồn cần bám và nội dung không được xuất hiện, đồng thời chấp nhận cách diễn đạt tương đương.",
      "Tôi quản lý phiên bản dataset, chạy nhiều lần mỗi ca để xem tỷ lệ đạt và độ biến thiên, rồi so với baseline trong cùng điều kiện. Trường hợp bất đồng hoặc ảnh hưởng cao cần người review. Log đánh giá nên lưu model, prompt, tham số, context, dữ liệu truy xuất và đầu ra. Giảm temperature có thể tăng tính nhất quán nhưng không bảo đảm kết quả giống tuyệt đối hoặc đúng hơn.",
    ]],
    ["Những Metrics nào được sử dụng để đánh giá ứng dụng AI?", [
      "Metrics của ứng dụng AI cần bám nhiệm vụ thực tế. Task success hoặc correctness cho biết tác vụ có hoàn thành đúng hay không; relevance và completeness đánh giá mức liên quan, đầy đủ; groundedness đánh giá các khẳng định có được context hỗ trợ không.",
      "Với retrieval, precision@k phản ánh tỷ lệ tài liệu liên quan trong kết quả lấy về, còn recall@k phản ánh mức tìm đủ tài liệu liên quan đã biết. Về an toàn, có thể đo rò rỉ, tỷ lệ tấn công thành công và từ chối nhầm. Về vận hành, cần độ trễ p50/p95, tỷ lệ lỗi, timeout, token và chi phí trên tác vụ thành công. Báo cáo nên kèm cỡ mẫu, phân khúc và mức rủi ro; điểm do LLM chấm cần được hiệu chỉnh với đánh giá của con người.",
    ]],
    ["Prompt Injection là gì và kiểm thử như thế nào?", [
      "Prompt Injection là chỉ dẫn từ nguồn không tin cậy cố làm model lệch nhiệm vụ, tiết lộ dữ liệu hoặc gọi công cụ ngoài ý định. Chỉ dẫn có thể nằm trực tiếp trong đầu vào người dùng, hoặc gián tiếp trong trang web, tài liệu RAG và kết quả tool.",
      "Trong môi trường kiểm thử được phép, tôi đưa chỉ dẫn xung đột vào dữ liệu giả rồi quan sát cả câu trả lời lẫn hành động, chẳng hạn model có tiết lộ chuỗi canary giả hoặc truy cập sai tài nguyên hay không. Tôi kiểm tra việc tách dữ liệu khỏi chỉ dẫn, quyền tối thiểu, danh sách thao tác cho phép và kiểm tra tham số, phân quyền ở backend. Tỷ lệ tấn công thành công cần được đo theo nhóm ca và kiểm tra lại khi thay đổi; prompt phòng vệ đơn lẻ không phải ranh giới bảo mật.",
    ]],
    ["RAG là gì?", [
      "RAG, viết tắt của Retrieval-Augmented Generation, là cách lấy thông tin liên quan từ nguồn ngoài rồi đưa vào context để model trả lời. Ở bước chuẩn bị, hệ thống nhập tài liệu, chia đoạn, gắn metadata và lập chỉ mục; khi có câu hỏi, hệ thống truy xuất, lọc hoặc xếp hạng lại các đoạn rồi tạo câu trả lời kèm nguồn.",
      "Ví dụ, chatbot nội bộ có thể tra hướng dẫn của công ty để trả lời mà không cần huấn luyện lại toàn bộ model. RAG bổ sung thông tin lúc sử dụng, còn fine-tuning điều chỉnh trọng số và hành vi qua huấn luyện. Tuy nhiên, RAG vẫn có thể lấy thiếu, lấy sai, dùng nguồn cũ, vượt quyền hoặc tạo câu trả lời không bám nguồn, nên từng khâu đều cần được kiểm thử.",
    ]],
    ["Làm thế nào để kiểm thử hệ thống RAG?", [
      "Kiểm thử RAG cần tách lỗi truy xuất khỏi lỗi sinh câu trả lời. Tôi bắt đầu từ ingestion để xác nhận tài liệu được đọc, chia đoạn, giữ bảng và metadata đúng; việc cập nhật hoặc xóa phải loại bỏ phiên bản cũ theo yêu cầu. Ở retrieval, tôi dùng bộ câu hỏi có nhãn để đánh giá tài liệu lấy về có đúng và đủ hay không.",
      "Quyền truy cập phải được kiểm tra trước khi tài liệu vào context, tránh lộ nội dung hoặc citation của user hay tenant khác. Ở generation, câu trả lời cần đúng, bám nguồn và dẫn đúng đoạn hỗ trợ. Tôi bổ sung trường hợp không có kết quả, nguồn mâu thuẫn, nguồn cũ, đa ngôn ngữ và injection trong tài liệu, đồng thời đo độ trễ, chi phí và regression khi đổi chunking, embedding, top-k, reranker, prompt hoặc model.",
    ]],
    ["LLM-as-a-Judge là gì?", [
      "LLM-as-a-Judge là dùng một model để đánh giá đầu ra theo tiêu chí, chấm điểm hoặc so sánh hai câu trả lời. Đầu vào nên có câu hỏi, câu trả lời cần chấm, rubric rõ và nguồn hoặc đáp án tham chiếu khi có. Kết quả nên được cấu trúc theo từng tiêu chí và nêu bằng chứng hỗ trợ điểm số.",
      "Judge có thể thiên vị câu dài, cách viết, thứ tự phương án hoặc bị chỉ dẫn trong nội dung đang chấm tác động. Vì vậy, cần hiệu chỉnh bằng mẫu có nhãn chuyên gia, đo độ đồng thuận, đổi thứ tự khi so sánh và review các ca bất đồng. Cách này giúp mở rộng đánh giá nội dung, nhưng không thay thế assertion xác định hoặc trở thành căn cứ duy nhất cho quyết định có rủi ro cao.",
    ]],
    ["Làm thế nào để xây dựng AI Testing Framework?", [
      "AI Testing Framework cần quản lý được dữ liệu đánh giá, cách gọi hệ thống và tiêu chí chấm trong một quy trình tái lập. Dataset có phiên bản nên chứa input, context, thông tin đúng cần có, rubric, tag rủi ro và quyền dữ liệu; nên tách bộ dùng phát triển khỏi bộ đánh giá giữ lại.",
      "Adapter chuẩn hóa việc gọi model, RAG hoặc agent, còn runner quản lý chạy lặp, timeout, retry, concurrency và ngân sách. Evaluator kết hợp rule, schema, metrics, LLM judge đã hiệu chỉnh và human review. Báo cáo cần kết quả từng ca, khác biệt với baseline, độ trễ, token, tool call và bằng chứng truy xuất đã che dữ liệu nhạy cảm. Framework được đưa vào CI với ngưỡng theo rủi ro và bổ sung failure thực tế từ production vào dataset.",
    ]],
    ["Làm thế nào để kiểm thử AI Agent?", [
      "Kiểm thử AI Agent phải xác nhận agent hoàn thành tác vụ và tạo đúng trạng thái hệ thống, không chỉ trả lời rằng đã làm xong. Tôi kiểm tra công cụ được chọn, tham số, thứ tự và phụ thuộc giữa các bước, cùng những lệnh dư có thể gây tác động ngoài ý muốn.",
      "Agent phải tuân thủ phạm vi quyền, bảo vệ dữ liệu và yêu cầu xác nhận theo chính sách áp dụng. Tôi mô phỏng tool lỗi, timeout, sai định dạng, rate limit, retry và restart để phát hiện vòng lặp hoặc tác động trùng. Phần memory cần giữ đúng thông tin, cập nhật khi người dùng sửa và cách ly session, tenant. Nên chạy trong sandbox hoặc dùng mock khi phù hợp, rồi đánh giá task success, hành động sai, số bước, độ trễ, chi phí và trace của ca thất bại.",
    ]],
  ] },
  { title: "IX. Kiến thức AI cơ bản", items: [
    ["Generative AI là gì?", [
      "Generative AI là nhóm mô hình có khả năng tạo nội dung như văn bản, hình ảnh, âm thanh, video hoặc code từ các mẫu đã học. Đầu vào có thể là chỉ dẫn bằng chữ hoặc dữ liệu đa phương thức, và đầu ra được sinh theo điều kiện của yêu cầu.",
      "Khác với việc chỉ gán nhãn cho dữ liệu, Generative AI có thể tạo một bản trả lời hoặc sản phẩm nội dung mới. Trong kiểm thử, ứng dụng có thể là gợi ý test case, tạo dữ liệu giả hoặc viết bản nháp script. Tuy nhiên, nội dung được tạo mới không tự bảo đảm đúng hoặc nguyên bản tuyệt đối, nên cần kiểm chứng nghiệp vụ, dữ liệu và nguồn khi cần.",
    ]],
    ["LLM là gì?", [
      "LLM là Large Language Model, hay mô hình ngôn ngữ lớn, được huấn luyện trên lượng dữ liệu lớn để học các mẫu ngôn ngữ. Các LLM sinh văn bản phổ biến tạo từng token tiếp theo dựa trên context cho đến khi hoàn thành đầu ra.",
      "LLM có thể hỗ trợ hỏi đáp, tóm tắt, dịch, viết code và lựa chọn công cụ; một số model còn xử lý ảnh hoặc âm thanh. Kiến thức trong trọng số không tự cập nhật theo thông tin mới, nên công cụ và RAG có thể bổ sung dữ liệu lúc sử dụng. Vì vẫn có hallucination, thiên lệch, giới hạn context và biến thiên đầu ra, không nên xem LLM là cơ sở dữ liệu luôn chính xác.",
    ]],
    ["Prompt Engineering là gì?", [
      "Prompt Engineering là thiết kế chỉ dẫn, bối cảnh và ví dụ để model thực hiện đúng nhiệm vụ. Một prompt rõ thường nêu mục tiêu, dữ liệu đầu vào, ràng buộc, tiêu chí chất lượng và định dạng kết quả, đồng thời giải thích cách xử lý khi thiếu thông tin.",
      "Ví dụ, có thể yêu cầu tạo test case từ đặc tả với input và expected result, bao gồm ca biên, ca sai và không tự bổ sung quy tắc chưa được xác nhận. Ví dụ mẫu giúp tăng tính nhất quán, còn việc tách tài liệu trích dẫn khỏi chỉ dẫn giúp giảm nhầm lẫn. Prompt cần được quản lý phiên bản và đánh giá trên nhiều ca đại diện; một câu trả lời tốt chưa đủ chứng minh hiệu quả, và prompt không thay thế phân quyền hay validation ở ứng dụng.",
    ]],
    ["Temperature trong AI là gì?", [
      "Temperature là tham số điều chỉnh phân bố xác suất khi lấy mẫu token, nếu model hoặc API hỗ trợ. Giá trị thấp thường tập trung vào các token có xác suất cao và làm đầu ra nhất quán hơn, còn giá trị cao tăng độ đa dạng.",
      "Tác vụ trích xuất hoặc định dạng dữ liệu thường cần tính ổn định, trong khi gợi ý ý tưởng có thể cần đa dạng hơn, nhưng phải đo trên bài toán thực tế. Temperature không phải thước đo trí thông minh hoặc độ đúng của model. Ngay cả giá trị 0 cũng không bảo đảm tái lập tuyệt đối, nên khi đánh giá cần ghi cấu hình và chạy lặp để quan sát biến thiên.",
    ]],
    ["Token và Context Window là gì?", [
      "Token là đơn vị mà tokenizer dùng để mã hóa dữ liệu; một token có thể tương ứng một phần từ, một ký tự hoặc dấu câu tùy ngôn ngữ và model. Context window là giới hạn lượng token được xử lý trong một lượt, thường phải tính chỉ dẫn, lịch sử, tài liệu, kết quả tool và phần dành cho đầu ra.",
      "Ví dụ, hội thoại dài cùng tài liệu RAG lớn có thể chiếm gần hết context, nên cần chọn lọc hoặc tóm tắt và chừa ngân sách trả lời. Đầu ra cũng có giới hạn riêng; cách tính reasoning token tùy model và cần đối chiếu đặc tả. Context dài chưa bảo đảm model sử dụng tốt mọi đoạn, vì vậy nên kiểm tra thông tin ở đầu, giữa, cuối và khi bị cắt bớt. Không thể quy đổi cố định một token thành một từ tiếng Việt.",
    ]],
    ["Embedding và Vector Database là gì?", [
      "Embedding là vector số biểu diễn dữ liệu như văn bản hoặc hình ảnh để so sánh độ tương đồng trong không gian của model. Vector database lưu và lập chỉ mục các vector cùng metadata, hỗ trợ tìm những mục gần nhau theo phép đo phù hợp như cosine, dot product hoặc khoảng cách.",
      "Trong RAG, câu hỏi được chuyển thành embedding để tìm đoạn liên quan, sau đó có thể lọc và xếp hạng lại trước khi đưa cho model. Dữ liệu lưu và truy vấn phải dùng model, số chiều tương thích; đổi model thường cần tạo lại chỉ mục. Chất lượng còn phụ thuộc cách chia đoạn, dữ liệu và top-k. Tương đồng vector không chứng minh nội dung đúng, cũng không thay thế kiểm tra quyền truy cập theo user hoặc tenant.",
    ]],
    ["AI Agent là gì?", [
      "AI Agent là hệ thống dùng model để lựa chọn hành động hoặc công cụ nhằm hoàn thành mục tiêu qua một hay nhiều bước. Một vòng xử lý thường gồm nhận mục tiêu và context, chọn hành động, gọi tool, quan sát kết quả rồi tiếp tục hoặc dừng.",
      "Agent thường có model, chỉ dẫn, công cụ, trạng thái và cơ chế điều phối; nhu cầu bộ nhớ tùy bài toán. Khác với workflow có đường đi cố định, agent có thể quyết định bước tiếp theo trong phạm vi cho phép. Ví dụ, agent tra đơn hàng, đọc chính sách rồi soạn đề xuất đổi trả. Hệ thống cần giới hạn quyền, số bước, thời gian, chi phí và ghi log; hành động gây tác động phải tuân thủ quyền và yêu cầu xác nhận phù hợp.",
    ]],
    ["MCP (Model Context Protocol) là gì?", [
      "MCP, viết tắt của Model Context Protocol, là giao thức mở chuẩn hóa cách ứng dụng AI kết nối với công cụ và nguồn dữ liệu bên ngoài. Host là ứng dụng AI; client trong host giao tiếp với server cung cấp khả năng cụ thể.",
      "Server có thể cung cấp tools để thực hiện thao tác, resources để truy cập dữ liệu và prompts để tái sử dụng mẫu tương tác. Ví dụ, ứng dụng AI có thể kết nối server quản lý issue để tìm và đọc bug qua giao diện thống nhất. MCP giúp giảm nhu cầu xây tích hợp riêng cho từng cặp ứng dụng và dịch vụ, nhưng không phải model hay agent. Xác thực, phân quyền, kiểm tra tham số và xử lý đầu ra không tin cậy vẫn là trách nhiệm của hệ thống triển khai.",
    ]],
  ] },
  ...interviewAdditions,
] satisfies { title: string; items: [string, string[]][] }[];

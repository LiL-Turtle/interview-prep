// Question bank for the full-stack interview prep app.
// Base (Java/OOP/Spring/Security/ORM/SQL/REST/React/TS/Frontend/Arch/HR) was
// extracted from the original interview-prep.html; Git & Docker added by hand.

export type Difficulty = "basic" | "mid" | "adv";

export interface QA {
  /** difficulty */
  d: Difficulty;
  /** question (HTML allowed) */
  q: string;
  /** answer (HTML, may contain <pre><code> blocks) */
  a: string;
}

export interface Category {
  id: string;
  code: string;
  title: string;
}

export const CATS: Category[] = [
  {id:"java",     code:"JAVA",     title:"Java Core"},
  {id:"oop",      code:"OOP",      title:"OOP & Thiết kế"},
  {id:"spring",   code:"SPRING",   title:"Spring Boot & Core"},
  {id:"security", code:"SECURITY", title:"Spring Security & JWT"},
  {id:"orm",      code:"ORM",      title:"JPA / Hibernate / MyBatis"},
  {id:"sql",      code:"SQL",      title:"SQL & Database"},
  {id:"rest",     code:"REST",     title:"REST API & Web"},
  {id:"react",    code:"REACT",    title:"React"},
  {id:"ts",       code:"TS",       title:"TypeScript"},
  {id:"frontend", code:"FE",       title:"Frontend Ecosystem"},
  {id:"arch",     code:"ARCH",     title:"Hệ thống & Kiến trúc"},
  {id:"git",      code:"GIT",      title:"Git"},
  {id:"docker",   code:"DOCKER",   title:"Docker & DevOps"},
  {id:"behav",    code:"HR",       title:"Hành vi & Dự án (CV)"},
];

export const DATA: Record<string, QA[]> = {
java:[
 {d:"basic",q:"Phân biệt <code>==</code> và <code>.equals()</code>?",a:`<code>==</code> so sánh <strong>tham chiếu</strong> (địa chỉ object) với kiểu tham chiếu, và so sánh giá trị với kiểu nguyên thủy. <code>.equals()</code> so sánh <strong>nội dung logic</strong> và có thể override. Với String luôn dùng <code>.equals()</code>. Lưu ý: khi override <code>equals()</code> phải override <code>hashCode()</code>.`},
 {d:"mid",q:"Vì sao override <code>equals()</code> thì phải override <code>hashCode()</code>?",a:`Theo hợp đồng: hai object <strong>bằng nhau phải có cùng hashCode</strong>. Nếu vi phạm, chúng hoạt động sai trong <code>HashMap</code>/<code>HashSet</code> — ví dụ <code>put</code> rồi <code>get</code> không thấy, hoặc xuất hiện phần tử trùng vì rơi vào bucket khác.<pre><code>class Point {
  int x, y;
  @Override public boolean equals(Object o){
    if (!(o instanceof Point p)) return false;
    return x == p.x &amp;&amp; y == p.y;
  }
  @Override public int hashCode(){ return Objects.hash(x, y); }
}</code></pre>`},
 {d:"basic",q:"<code>ArrayList</code> vs <code>LinkedList</code>?",a:`ArrayList dựa trên mảng động — truy cập theo index <strong>O(1)</strong>, chèn/xóa giữa O(n). LinkedList là danh sách liên kết đôi — chèn/xóa đầu-cuối O(1), truy cập theo index O(n). Thực tế ArrayList thường nhanh hơn nhờ cache locality; chỉ dùng LinkedList khi thao tác nhiều ở hai đầu.`},
 {d:"mid",q:"<code>HashMap</code> hoạt động thế nào? Xử lý va chạm (collision) ra sao?",a:`Lưu cặp key-value vào bucket theo <code>hashCode()</code> của key. Va chạm được nối thành danh sách liên kết trong bucket; từ Java 8, nếu một bucket quá nhiều phần tử (&gt;8) nó chuyển thành <strong>cây đỏ-đen</strong> để tra cứu O(log n). Việc tìm đúng phần tử dựa vào <code>hashCode()</code> + <code>equals()</code>.`},
 {d:"mid",q:"Phân biệt checked và unchecked exception?",a:`<strong>Checked</strong> (kế thừa Exception, không phải RuntimeException) bắt buộc <code>throws</code> hoặc try-catch, kiểm tra lúc biên dịch — vd IOException, SQLException. <strong>Unchecked</strong> (RuntimeException) không bắt buộc — NullPointerException, IllegalArgumentException. Error là lỗi nghiêm trọng của JVM, không nên bắt.`},
 {d:"basic",q:"<code>String</code>, <code>StringBuilder</code>, <code>StringBuffer</code> khác gì?",a:`String <strong>bất biến</strong> (immutable) — mỗi thao tác tạo object mới, nối chuỗi trong vòng lặp rất tốn. StringBuilder khả biến, <strong>không đồng bộ</strong> → nhanh, dùng cho đa số trường hợp. StringBuffer khả biến và <strong>thread-safe</strong> nhưng chậm hơn.`},
 {d:"basic",q:"<code>final</code>, <code>finally</code>, <code>finalize</code>?",a:`<code>final</code>: hằng / không cho kế thừa / không cho override. <code>finally</code>: khối luôn chạy sau try-catch (dọn tài nguyên). <code>finalize()</code>: method GC gọi trước khi thu hồi — đã deprecated, không nên dùng, thay bằng try-with-resources.`},
 {d:"mid",q:"Interface vs Abstract class — khi nào dùng cái nào?",a:`Abstract class có state (field), constructor, method cụ thể; một lớp chỉ kế thừa <strong>một</strong> abstract class. Interface là hợp đồng, hỗ trợ <strong>đa kế thừa</strong>; từ Java 8 có default/static method. Dùng interface cho "khả năng" (capability), abstract class cho quan hệ "is-a" có code dùng chung.`},
 {d:"mid",q:"Các tính năng Java 8+ bạn hay dùng? (CV ghi Java 21)",a:`Lambda, <strong>Stream API</strong>, Optional, functional interface, method reference, default method. Mới hơn: <code>var</code> (10), <code>record</code> (16), sealed class (17), pattern matching, text block, <strong>switch expression</strong>. CV ghi Java 21 nên nắm chắc <code>record</code> (DTO ngắn gọn) và switch expression.`},
 {d:"mid",q:"Stream khác vòng lặp thường thế nào? Lazy evaluation là gì?",a:`Stream là pipeline khai báo gồm <strong>intermediate ops</strong> (<code>map</code>, <code>filter</code> — lazy, chưa chạy) và một <strong>terminal op</strong> (<code>collect</code>, <code>forEach</code> — mới kích hoạt pipeline). Không có terminal op thì không có gì chạy. Dễ song song hóa bằng <code>parallelStream</code>.<pre><code>List&lt;String&gt; names = users.stream()
    .filter(u -&gt; u.age() &gt;= 18)      // intermediate (lazy)
    .map(User::getName)              // intermediate (lazy)
    .toList();                       // terminal -&gt; mới chạy</code></pre>`},
 {d:"basic",q:"<code>Optional</code> dùng để làm gì?",a:`Bọc giá trị <strong>có thể null</strong> để tránh NullPointerException và diễn đạt rõ "có thể không có giá trị". Dùng <code>map</code>/<code>filter</code>/<code>orElse</code>/<code>orElseThrow</code>. Chủ yếu dùng cho <strong>kiểu trả về</strong>, không nên dùng cho field hay tham số.<pre><code>Optional&lt;User&gt; found = repo.findById(id);
String name = found.map(User::getName)
                   .orElse("Khách");   // tránh NullPointerException</code></pre>`},
 {d:"adv",q:"Đa luồng cơ bản: <code>synchronized</code>, <code>volatile</code>, deadlock?",a:`<code>synchronized</code> đảm bảo chỉ một luồng vào vùng tới hạn (mutual exclusion + visibility). <code>volatile</code> đảm bảo <strong>visibility</strong> (đọc/ghi thẳng main memory) nhưng <strong>không atomic</strong>. Deadlock: các luồng chờ khóa của nhau — tránh bằng khóa theo thứ tự cố định, dùng timeout.`},
 {d:"basic",q:"Giá trị truyền tham số trong Java là pass-by-value hay reference?",a:`Java luôn <strong>pass-by-value</strong>. Với object, giá trị được truyền là <strong>bản sao của tham chiếu</strong> — nên sửa thuộc tính object bên trong method có tác dụng ra ngoài, nhưng gán lại tham chiếu (<code>obj = new ...</code>) thì không ảnh hưởng biến gốc.`},
],
oop:[
 {d:"basic",q:"Bốn tính chất của OOP là gì?",a:`Bốn trụ cột (mẹo nhớ <strong>"A PIE"</strong>): <strong>Abstraction</strong> (trừu tượng — ẩn chi tiết, lộ bản chất), <strong>Polymorphism</strong> (đa hình — một giao diện, nhiều hành vi), <strong>Inheritance</strong> (kế thừa — tái sử dụng, quan hệ is-a), <strong>Encapsulation</strong> (đóng gói — ẩn dữ liệu, truy cập qua method).<pre><code>abstract class Animal {        // Abstraction
  private String name;         // Encapsulation (field private)
  Animal(String n){ this.name = n; }
  abstract String sound();
}
class Dog extends Animal {      // Inheritance (is-a)
  Dog(String n){ super(n); }
  String sound(){ return "Gau"; }   // Polymorphism (override)
}</code></pre>`},
 {d:"basic",q:"Encapsulation (đóng gói) là gì? Lợi ích?",a:`Gói dữ liệu và hành vi trong một class, <strong>ẩn trạng thái nội bộ</strong> (field <code>private</code>), chỉ cho truy cập qua method công khai. Lợi ích: kiểm soát tính hợp lệ, giảm phụ thuộc, đổi cài đặt bên trong mà không ảnh hưởng bên ngoài.<pre><code>class BankAccount {
  private long balance;                 // ẩn — không sửa trực tiếp
  public long getBalance(){ return balance; }
  public void deposit(long amount){
    if (amount &lt;= 0) throw new IllegalArgumentException();
    balance += amount;                  // kiểm soát hợp lệ tại đây
  }
}</code></pre>`},
 {d:"basic",q:"Inheritance (kế thừa) là gì? Nhược điểm?",a:`Lớp con kế thừa field/method của lớp cha (quan hệ <strong>is-a</strong>), tái sử dụng và override hành vi. Nhược điểm: <strong>coupling chặt</strong> với lớp cha, kế thừa sâu dễ gãy (fragile base class) → nên <strong>ưu tiên composition</strong> khi hợp lý.<pre><code>class Employee { double salary(){ return 1000; } }
class Manager extends Employee {
  @Override double salary(){ return super.salary() + 500; }
}</code></pre>`},
 {d:"mid",q:"Polymorphism (đa hình)? Phân biệt compile-time và runtime.",a:`Một giao diện, nhiều hành vi. <strong>Compile-time (static)</strong> = overloading (cùng tên khác tham số, chọn lúc biên dịch). <strong>Runtime (dynamic)</strong> = overriding (gọi qua tham chiếu lớp cha, chạy bản của lớp con — dynamic dispatch).<pre><code>// Overloading — compile-time
int sum(int a, int b){ return a + b; }
double sum(double a, double b){ return a + b; }

// Overriding — runtime
Animal a = new Dog();
a.sound();   // kết quả: "Gau" (bản của Dog)</code></pre>`},
 {d:"basic",q:"Abstraction khác Encapsulation thế nào?",a:`<strong>Abstraction</strong> ở mức <strong>thiết kế</strong>: ẩn chi tiết cài đặt, chỉ lộ cái "làm gì" (qua interface/abstract class). <strong>Encapsulation</strong> ở mức <strong>hiện thực</strong>: ẩn dữ liệu bằng access modifier. Abstraction = ẩn độ phức tạp; Encapsulation = ẩn dữ liệu.<pre><code>interface PaymentGateway {        // Abstraction: chỉ nói "làm gì"
  boolean pay(long amount);
}
class MomoGateway implements PaymentGateway {
  public boolean pay(long amount){ /* chi tiết bị ẩn */ return true; }
}</code></pre>`},
 {d:"mid",q:"Overloading vs Overriding?",a:`<strong>Overloading</strong>: cùng tên, <strong>khác tham số</strong>, cùng class, chọn lúc biên dịch. <strong>Overriding</strong>: lớp con viết lại method lớp cha với <strong>cùng chữ ký</strong>, chọn lúc chạy. Override nên gắn <code>@Override</code>, không thu hẹp phạm vi truy cập.<pre><code>class Printer {
  void print(String s){}           // overloading
  void print(int n){}              // cùng tên, khác tham số
}
class ColorPrinter extends Printer {
  @Override void print(String s){} // overriding: cùng chữ ký
}</code></pre>`},
 {d:"mid",q:"Composition vs Inheritance — vì sao \"favor composition\"?",a:`<strong>Inheritance</strong> = quan hệ is-a; <strong>Composition</strong> = quan hệ has-a. Ưu tiên composition vì linh hoạt hơn (đổi hành vi lúc chạy), ít coupling, tránh phân cấp kế thừa cứng nhắc. Chỉ kế thừa khi thật sự là is-a.<pre><code>// Inheritance (is-a) — gượng ép, coupling chặt
class Car extends Engine {}         // Car đâu "là" Engine?

// Composition (has-a) — linh hoạt
class Car {
  private final Engine engine;      // Car "có" Engine
  Car(Engine e){ this.engine = e; }
}</code></pre>`},
 {d:"mid",q:"SOLID là gì?",a:`5 nguyên tắc thiết kế: <strong>S</strong>ingle Responsibility (một class — một lý do thay đổi), <strong>O</strong>pen/Closed (mở để mở rộng, đóng để sửa), <strong>L</strong>iskov Substitution (lớp con thay được lớp cha), <strong>I</strong>nterface Segregation (interface nhỏ, chuyên biệt), <strong>D</strong>ependency Inversion (phụ thuộc abstraction — chính là tinh thần DI của Spring).<pre><code>// Dependency Inversion: phụ thuộc interface, không phụ thuộc class cụ thể
class OrderService {
  private final PaymentGateway gateway;              // abstraction
  OrderService(PaymentGateway g){ this.gateway = g; } // inject vào
}</code></pre>`},
 {d:"basic",q:"Class vs Object?",a:`<strong>Class</strong> là bản thiết kế (blueprint) định nghĩa thuộc tính & hành vi. <strong>Object</strong> là thể hiện (instance) cụ thể của class trong bộ nhớ, có state riêng.<pre><code>class User { String name; }   // bản thiết kế
User u1 = new User();         // object 1
User u2 = new User();         // object 2 — state riêng</code></pre>`},
 {d:"mid",q:"Association, Aggregation, Composition khác nhau?",a:`Đều là quan hệ "has-a" nhưng chặt dần: <strong>Association</strong> — quan hệ nhưng độc lập (Teacher–Student). <strong>Aggregation</strong> — "có một" nhưng phần tồn tại độc lập. <strong>Composition</strong> — sở hữu chặt, vòng đời gắn liền.<pre><code>class Department {
  List&lt;Employee&gt; staff;   // Aggregation: xóa Department, Employee vẫn còn
}
class House {
  private final List&lt;Room&gt; rooms = new ArrayList&lt;&gt;(); // Composition
}                            // xóa House thì Room cũng mất theo</code></pre>`},
 {d:"mid",q:"Coupling và Cohesion?",a:`<strong>Coupling</strong>: mức phụ thuộc giữa các module — nên <strong>thấp</strong> (loose) để dễ sửa đổi. <strong>Cohesion</strong>: mức các phần trong một module liên quan nhau — nên <strong>cao</strong> (mỗi module làm tốt một việc). Mục tiêu: <strong>low coupling, high cohesion</strong>.<div class="tip"><b>Mẹo:</b> constructor injection + interface (như Spring) giúp giảm coupling vì class không tự tạo dependency cụ thể.</div>`},
 {d:"basic",q:"Các access modifier trong Java?",a:`<code>public</code> (mọi nơi) → <code>protected</code> (cùng package + lớp con) → <strong>default/package-private</strong> (chỉ cùng package) → <code>private</code> (chỉ trong class). Dùng để thực thi encapsulation — field thường để <code>private</code>.<pre><code>public class Account {
  public    int id;    // mọi nơi
  protected int type;  // cùng package + lớp con
  int zone;            // default: chỉ cùng package
  private   int pin;   // chỉ trong class này
}</code></pre>`},
 {d:"adv",q:"Kể vài design pattern và khi nào dùng?",a:`<strong>Singleton</strong> (một instance — vd config), <strong>Factory</strong> (tạo object không lộ class cụ thể), <strong>Builder</strong> (dựng object nhiều tham số dễ đọc), <strong>Strategy</strong> (đổi thuật toán lúc chạy), <strong>Observer</strong> (pub-sub/event), <strong>Dependency Injection</strong> (Spring dùng). Nên nêu pattern mình <strong>đã thực sự dùng</strong>.<pre><code>// Singleton an toàn trong Java
enum Config { INSTANCE; }

// Factory
interface Shape { void draw(); }
class ShapeFactory {
  Shape create(String type){
    return type.equals("circle") ? new Circle() : new Square();
  }
}</code></pre>`},
 {d:"adv",q:"Vì sao Singleton tự viết thường bị coi là anti-pattern?",a:`Vì tạo <strong>global state</strong>, khó test (khó mock/thay thế), ẩn phụ thuộc, và dễ lỗi trong môi trường đa luồng nếu khởi tạo không an toàn. Trong Spring, bean <code>singleton</code> do container quản lý và được inject nên tránh được hầu hết nhược điểm này.`},
],
spring:[
 {d:"basic",q:"IoC và Dependency Injection là gì? Spring quản lý thế nào?",a:`<strong>IoC</strong> (đảo ngược điều khiển): framework tạo & quản lý object thay vì bạn tự <code>new</code>. <strong>DI</strong> là cách hiện thực — Spring tiêm dependency vào bean qua constructor/setter/field. <code>ApplicationContext</code> (container) quản lý vòng đời bean.`},
 {d:"mid",q:"Các kiểu inject? Kiểu nào được khuyến nghị?",a:`Constructor, setter, field injection. Khuyến nghị <strong>constructor injection</strong>: field có thể <code>final</code> (bất biến), dễ test, lộ phụ thuộc vòng sớm, không bị null. Field injection (<code>@Autowired</code> trên field) khó test, không khuyến khích.<pre><code>@Service
class OrderService {
  private final OrderRepository repo;
  OrderService(OrderRepository repo){   // constructor injection
    this.repo = repo;                   // Spring tự tiêm vào
  }
}</code></pre>`},
 {d:"basic",q:"Scope mặc định của bean? Có những scope nào?",a:`Mặc định <strong>singleton</strong> (một instance mỗi container). Khác: <code>prototype</code> (mỗi lần lấy tạo mới), <code>request</code>, <code>session</code>, <code>application</code> (web). Lưu ý: bean singleton phải <strong>stateless</strong> mới thread-safe.`},
 {d:"basic",q:"<code>@Component</code>, <code>@Service</code>, <code>@Repository</code>, <code>@Controller</code> khác nhau?",a:`Đều là stereotype của <code>@Component</code> (được quét và tạo bean). Khác về ngữ nghĩa: <code>@Service</code> tầng nghiệp vụ; <code>@Repository</code> tầng dữ liệu, còn tự <strong>dịch exception</strong> sang DataAccessException; <code>@Controller</code>/<code>@RestController</code> tầng web.`},
 {d:"basic",q:"<code>@RestController</code> vs <code>@Controller</code>?",a:`<code>@RestController</code> = <code>@Controller</code> + <code>@ResponseBody</code> — trả trực tiếp body (thường JSON). <code>@Controller</code> dùng cho MVC trả về tên view (template).`},
 {d:"mid",q:"Spring Boot auto-configuration hoạt động thế nào?",a:`Qua <code>@SpringBootApplication</code>, Spring quét classpath và tự cấu hình bean theo điều kiện: <code>@ConditionalOnClass</code>, <code>@ConditionalOnMissingBean</code>… Ví dụ có driver DB trên classpath thì tự cấu hình DataSource. Bạn override bằng bean của mình hoặc <code>application.yml</code>.`},
 {d:"basic",q:"<code>@SpringBootApplication</code> gồm những annotation nào?",a:`Gồm ba: <code>@Configuration</code>, <code>@EnableAutoConfiguration</code>, <code>@ComponentScan</code>.`},
 {d:"mid",q:"Xử lý exception toàn cục cho REST API?",a:`Dùng <code>@RestControllerAdvice</code> + <code>@ExceptionHandler</code> để bắt exception tập trung và trả response chuẩn (code, message, timestamp). Có thể dùng <code>ResponseStatusException</code> hoặc <code>@ResponseStatus</code>. Giúp tách logic lỗi khỏi controller và đồng nhất định dạng lỗi.<pre><code>@RestControllerAdvice
class ApiExceptionHandler {
  @ExceptionHandler(EntityNotFoundException.class)
  ResponseEntity&lt;ApiError&gt; handle(EntityNotFoundException e){
    return ResponseEntity.status(404)
        .body(new ApiError("NOT_FOUND", e.getMessage()));
  }
}</code></pre>`},
 {d:"adv",q:"<code>@Transactional</code> hoạt động thế nào? Lưu ý quan trọng?",a:`Bọc method trong transaction qua <strong>AOP proxy</strong> — commit nếu thành công, rollback khi gặp <strong>RuntimeException</strong> (mặc định không rollback checked exception, trừ khi khai báo <code>rollbackFor</code>). Lưu ý: chỉ hiệu lực khi gọi <strong>qua proxy</strong> — gọi method nội bộ cùng class (self-invocation) <strong>không</strong> kích hoạt; method phải public.<pre><code>@Transactional
public void transfer(Long from, Long to, long amount){
  accountRepo.debit(from, amount);
  accountRepo.credit(to, amount);   // nếu lỗi =&gt; rollback cả hai
}</code></pre>`},
 {d:"adv",q:"Propagation và isolation trong <code>@Transactional</code>?",a:`<strong>Propagation</strong>: <code>REQUIRED</code> (mặc định — dùng tx hiện có hoặc tạo mới), <code>REQUIRES_NEW</code> (luôn tạo tx mới, tạm ngưng tx cũ), <code>NESTED</code>… <strong>Isolation</strong>: mức cô lập đọc (READ_COMMITTED…). Rất liên quan khi bạn làm module Accounting (A/P, A/R).`},
 {d:"basic",q:"Validate request body trong Spring Boot?",a:`Dùng Bean Validation: gắn <code>@NotNull</code>, <code>@Size</code>, <code>@Email</code>… trên DTO rồi <code>@Valid</code> ở tham số controller. Lỗi ném <code>MethodArgumentNotValidException</code>, bắt trong <code>@RestControllerAdvice</code> để trả danh sách lỗi field.`},
 {d:"mid",q:"Quản lý cấu hình theo môi trường (profiles)?",a:`Dùng <code>@Profile</code> và file <code>application-{profile}.yml</code>, kích hoạt qua <code>spring.profiles.active</code>. Tách cấu hình dev / staging / prod (DB, log, secret) mà không sửa code.`},
 {d:"mid",q:"Filter vs Interceptor trong Spring?",a:`<strong>Filter</strong> (Servlet) chạy trước DispatcherServlet, xử lý request/response thô — auth, logging, CORS. <strong>Interceptor</strong> (Spring MVC) chạy quanh handler, truy cập được handler/model. JWT filter thường là <code>OncePerRequestFilter</code>.`},
],
security:[
 {d:"basic",q:"Authentication vs Authorization?",a:`<strong>Authentication</strong> = xác thực "bạn là ai" (đăng nhập). <strong>Authorization</strong> = phân quyền "bạn được làm gì" (truy cập resource/chức năng). Xác thực trước, phân quyền sau.`},
 {d:"mid",q:"Mô tả luồng xác thực JWT từ đầu đến cuối.",a:`Client login (user/pass) → server xác thực, <strong>ký JWT</strong> trả về → client gửi kèm header <code>Authorization: Bearer &lt;token&gt;</code> mỗi request → một filter verify chữ ký + hạn → set <code>Authentication</code> vào <code>SecurityContext</code> → controller chạy. <strong>Stateless</strong>: server không lưu session.`},
 {d:"basic",q:"JWT gồm những phần nào?",a:`Ba phần ngăn bằng dấu chấm: <strong>Header</strong> (alg, typ), <strong>Payload</strong> (claims: sub, roles, exp, iat…), <strong>Signature</strong> (ký header+payload bằng secret/khóa riêng). Payload chỉ <strong>Base64Url encode — KHÔNG mã hóa</strong>, nên không để dữ liệu nhạy cảm.<pre><code>// header . payload . signature
eyJhbGciOiJIUzI1NiJ9                     // header  {"alg":"HS256"}
.eyJzdWIiOiIxMiIsInJvbGUiOiJBRE1JTiJ9    // payload {"sub":"12","role":"ADMIN"}
.K3nq8sT...                              // signature = ky(secret)</code></pre>`},
 {d:"mid",q:"JWT có bị sửa được không? Vì sao vẫn an toàn?",a:`Payload đọc được, nhưng nếu sửa thì <strong>signature không khớp</strong> vì server ký bằng secret/khóa riêng. Server verify chữ ký nên phát hiện giả mạo và từ chối. An toàn phụ thuộc <strong>giữ bí mật khóa</strong> và chọn thuật toán đúng (vd HS256/RS256).`},
 {d:"mid",q:"Access token vs Refresh token?",a:`<strong>Access token</strong> sống ngắn (vài phút–giờ), gửi mỗi request. <strong>Refresh token</strong> sống lâu, chỉ dùng để lấy access token mới khi hết hạn, lưu an toàn (httpOnly cookie / DB). Giảm thiệt hại nếu access token bị lộ.`},
 {d:"adv",q:"Làm sao logout / thu hồi JWT khi nó stateless?",a:`JWT bản chất <strong>không thu hồi được</strong> cho tới khi hết hạn. Giải pháp: token hạn ngắn + refresh token; hoặc <strong>blacklist/denylist</strong> token trong Redis/DB; hoặc đổi secret/tăng "token version" của user. Luôn là trade-off của mô hình stateless.`},
 {d:"basic",q:"Lưu mật khẩu trong DB thế nào cho đúng?",a:`<strong>Băm một chiều</strong> với <code>BCrypt</code> (tự thêm salt), tuyệt đối không lưu plaintext hay mã hóa hai chiều. Spring Security cung cấp <code>PasswordEncoder</code> / <code>BCryptPasswordEncoder</code>; khi login thì <code>matches(raw, hashed)</code>.`},
 {d:"adv",q:"<code>SecurityFilterChain</code> cấu hình gì (Spring Security 6)?",a:`Khai báo bean <code>SecurityFilterChain</code>: phân quyền URL (<code>authorizeHttpRequests</code>), bật/tắt CSRF, đặt session <strong>STATELESS</strong>, thêm JWT filter <strong>trước</strong> <code>UsernamePasswordAuthenticationFilter</code>, cấu hình CORS và exception handling (401/403).`},
 {d:"mid",q:"RBAC là gì? CV bạn có \"button-level authorization\" — giải thích.",a:`<strong>RBAC</strong>: gán quyền theo vai trò — user có role, role có permission. <strong>Button-level</strong>: UI ẩn/vô hiệu nút theo quyền, <strong>và</strong> backend kiểm tra lại quyền ở API (không bao giờ tin client). Dùng <code>@PreAuthorize</code> hoặc kiểm tra trong service.`},
 {d:"mid",q:"<code>@PreAuthorize</code> vs kiểm tra quyền thủ công?",a:`<code>@PreAuthorize("hasRole('ADMIN')")</code> dùng AOP kiểm tra <strong>trước khi vào method</strong>, khai báo gọn, hợp phân quyền theo chức năng. Phân quyền theo <strong>dữ liệu</strong> (ownership — chỉ sửa bản ghi của mình) thường cần kiểm tra thủ công hoặc SpEL phức tạp hơn.<pre><code>@PreAuthorize("hasRole('ADMIN')")
public void deleteUser(Long id){ ... }

// phân quyền theo dữ liệu: chỉ sửa hồ sơ của chính mình
@PreAuthorize("#userId == authentication.name")
public void updateProfile(String userId){ ... }</code></pre>`},
 {d:"mid",q:"CSRF là gì? Dùng JWT có cần chống CSRF không?",a:`CSRF lợi dụng việc <strong>cookie tự động gửi kèm</strong> để giả mạo request thay người dùng. Nếu JWT đặt trong header <code>Authorization</code> (không qua cookie) thì thường có thể tắt CSRF. Nếu token để trong cookie thì vẫn cần chống CSRF.`},
 {d:"basic",q:"CORS là gì và xử lý ở đâu?",a:`Chính sách của trình duyệt chặn request cross-origin. <strong>Server</strong> khai báo origin/method/header được phép qua header <code>Access-Control-Allow-*</code>. Trong Spring: cấu hình <code>CorsConfiguration</code> toàn cục hoặc <code>@CrossOrigin</code> ở controller.`},
],
orm:[
 {d:"basic",q:"JPA, Hibernate, Spring Data JPA quan hệ thế nào?",a:`<strong>JPA</strong> là đặc tả (spec/interface) cho ORM. <strong>Hibernate</strong> là một hiện thực của JPA. <strong>Spring Data JPA</strong> là lớp trừu tượng trên JPA/Hibernate, tự sinh repository (CRUD, query theo tên method, <code>@Query</code>).`},
 {d:"basic",q:"ORM giải quyết vấn đề gì?",a:`Ánh xạ object ↔ bảng quan hệ (object-relational impedance mismatch), tự sinh SQL cho CRUD, quản lý trạng thái entity, lazy loading, cache. Giảm boilerplate JDBC, tăng năng suất.`},
 {d:"adv",q:"Lazy vs Eager loading? Vấn đề N+1 và cách khắc phục?",a:`<strong>Lazy</strong> tải quan hệ khi truy cập; <strong>Eager</strong> tải ngay cùng entity. <strong>N+1</strong>: 1 query lấy list + N query lấy quan hệ cho từng phần tử → chậm. Khắc phục: <code>JOIN FETCH</code>, <code>@EntityGraph</code>, batch size, hoặc gộp query. Đây là câu <strong>cực kỳ hay gặp</strong>.<pre><code>// Gây N+1: mỗi order lại +1 query lấy items
List&lt;Order&gt; orders = orderRepo.findAll();

// Khắc phục: nạp sẵn items trong 1 query
@Query("select o from Order o join fetch o.items")
List&lt;Order&gt; findAllWithItems();</code></pre>`},
 {d:"mid",q:"Vòng đời entity (persistence context) trong JPA?",a:`<strong>Transient</strong> (mới new, chưa quản lý) → <strong>Managed</strong> (được persistence context theo dõi, tự dirty-checking) → <strong>Detached</strong> (hết session) → <strong>Removed</strong>. Entity managed khi sửa trong transaction sẽ tự sinh UPDATE lúc flush.`},
 {d:"mid",q:"Dirty checking là gì?",a:`Trong transaction, khi bạn sửa một entity đang ở trạng thái <strong>managed</strong>, Hibernate tự phát hiện thay đổi và sinh câu <code>UPDATE</code> lúc flush/commit — <strong>không cần gọi lại <code>save()</code></strong>.`},
 {d:"mid",q:"MyBatis khác JPA/Hibernate thế nào? Khi nào dùng? (CV dùng cả hai)",a:`<strong>MyBatis</strong> là SQL mapper — bạn viết SQL thủ công rồi map kết quả vào object; kiểm soát SQL hoàn toàn, hợp query phức tạp / báo cáo / DB legacy. <strong>JPA</strong> sinh SQL tự động, năng suất cao cho CRUD. CV bạn dùng MyBatis cho ERP báo cáo tài chính phức tạp và JPA/Query cho phần còn lại.`},
 {d:"adv",q:"Tránh SQL injection trong MyBatis thế nào?",a:`Dùng <code>#{}</code> (prepared statement — tham số được bind an toàn) thay vì <code>\${}</code> (nối chuỗi trực tiếp — nguy hiểm). Chỉ dùng <code>\${}</code> cho tên cột/bảng động và phải kiểm soát/whitelist chặt chẽ.<pre><code>&lt;!-- An toàn: #{} là prepared statement, bind tham số --&gt;
SELECT * FROM users WHERE name = #{name}

&lt;!-- Nguy hiểm: \${} nối chuỗi =&gt; dễ SQL injection --&gt;
SELECT * FROM users WHERE name = '\${name}'</code></pre>`},
 {d:"mid",q:"<code>@OneToMany</code>, <code>@ManyToOne</code> và \"owning side\"?",a:`<code>@ManyToOne</code> giữ khóa ngoại → là <strong>phía sở hữu</strong> (owning side). <code>@OneToMany</code> thường có <code>mappedBy</code> trỏ về phía kia (phía nghịch). Hiểu owning side để cập nhật quan hệ đúng, tránh sinh bảng trung gian / câu lệnh dư.`},
 {d:"adv",q:"First-level vs second-level cache?",a:`<strong>L1 cache</strong> theo persistence context/session (mặc định — trong cùng session không query lại cùng entity). <strong>L2 cache</strong> chia sẻ giữa các session (phải cấu hình: EhCache, Caffeine, Redis…), dùng cho dữ liệu đọc nhiều, ít đổi.`},
 {d:"mid",q:"QueryDSL / Criteria dùng để làm gì?",a:`Xây query <strong>động & type-safe</strong> thay cho nối chuỗi JPQL. Rất hợp các màn hình <strong>tìm kiếm nhiều điều kiện tùy chọn</strong> (có/không có từng filter) — đúng kiểu màn search trong ERP của bạn.`},
 {d:"mid",q:"Flush vs commit trong Hibernate?",a:`<strong>Flush</strong> đồng bộ các thay đổi trong persistence context <strong>xuống DB (sinh SQL)</strong> nhưng <strong>chưa commit</strong>. <strong>Commit</strong> mới kết thúc transaction và lưu vĩnh viễn. Flush mode mặc định AUTO (tự flush trước query/commit).`},
],
sql:[
 {d:"basic",q:"Các loại JOIN?",a:`<strong>INNER</strong> (chỉ bản ghi khớp cả hai bảng), <strong>LEFT/RIGHT OUTER</strong> (giữ hết một bên, bên kia null nếu không khớp), <strong>FULL OUTER</strong> (giữ cả hai), <strong>CROSS</strong> (tích Descartes). <strong>SELF JOIN</strong> nối bảng với chính nó (vd cây quản lý nhân viên).<pre><code>SELECT o.id, c.name
FROM orders o
INNER JOIN customers c ON c.id = o.customer_id   -- chỉ bản ghi khớp cả 2
LEFT  JOIN coupons   k ON k.id = o.coupon_id;    -- giữ hết orders</code></pre>`},
 {d:"mid",q:"Index là gì? Lợi và hại?",a:`Cấu trúc (thường B-tree) giúp tìm nhanh theo cột, tránh full table scan → <code>SELECT</code>/<code>WHERE</code>/<code>JOIN</code> nhanh hơn. <strong>Hại</strong>: tốn dung lượng và làm chậm <code>INSERT/UPDATE/DELETE</code> (phải cập nhật index). Không nên index cột ít dùng lọc hoặc cardinality thấp (vd cột giới tính).`},
 {d:"mid",q:"ACID là gì?",a:`<strong>A</strong>tomicity (tất cả hoặc không), <strong>C</strong>onsistency (nhất quán ràng buộc), <strong>I</strong>solation (các transaction cô lập nhau), <strong>D</strong>urability (đã commit thì bền vững dù sự cố). Nền tảng của RDBMS giao dịch — rất quan trọng với module Accounting.`},
 {d:"adv",q:"Các mức isolation và hiện tượng đọc lỗi?",a:`<strong>READ UNCOMMITTED</strong> (cho dirty read) → <strong>READ COMMITTED</strong> (chặn dirty read) → <strong>REPEATABLE READ</strong> (chặn non-repeatable read) → <strong>SERIALIZABLE</strong> (chặn cả phantom read, chặt nhất). Càng cao càng an toàn nhưng càng giảm concurrency.`},
 {d:"basic",q:"<code>WHERE</code> vs <code>HAVING</code>?",a:`<code>WHERE</code> lọc <strong>hàng</strong> trước khi gom nhóm. <code>HAVING</code> lọc <strong>sau</strong> <code>GROUP BY</code>, trên kết quả tổng hợp (COUNT, SUM…). Không dùng hàm aggregate trong <code>WHERE</code>.`},
 {d:"mid",q:"<code>DELETE</code> vs <code>TRUNCATE</code> vs <code>DROP</code>?",a:`<code>DELETE</code>: xóa hàng theo điều kiện, ghi log, rollback được, chạy trigger. <code>TRUNCATE</code>: xóa sạch bảng rất nhanh, ít log, reset identity, thường không rollback. <code>DROP</code>: xóa cả cấu trúc bảng.`},
 {d:"basic",q:"Primary key vs Unique key vs Foreign key?",a:`<strong>PK</strong> định danh duy nhất mỗi hàng, không null, một PK/bảng. <strong>Unique</strong> đảm bảo duy nhất nhưng thường cho phép null, có nhiều cái. <strong>FK</strong> tham chiếu PK bảng khác, đảm bảo toàn vẹn tham chiếu.`},
 {d:"adv",q:"Một query chạy chậm — bạn tối ưu thế nào?",a:`Xem <strong>execution plan</strong> (<code>EXPLAIN</code>); kiểm tra index phù hợp cho <code>WHERE</code>/<code>JOIN</code>; tránh <code>SELECT *</code>; tránh bọc function lên cột đã index; khử N+1; phân trang; viết lại subquery thành JOIN; cân nhắc denormalize/cache cho báo cáo nặng.`},
 {d:"mid",q:"Normalization vs Denormalization?",a:`<strong>Chuẩn hóa</strong> (1NF, 2NF, 3NF) giảm trùng lặp, tăng toàn vẹn — tốt cho OLTP (ghi nhiều). <strong>Phi chuẩn hóa</strong> thêm dữ liệu trùng để <strong>đọc nhanh</strong> — tốt cho báo cáo/OLAP. Đây là đánh đổi giữa tốc độ ghi và tốc độ đọc.`},
 {d:"mid",q:"Transaction ví dụ chuyển tiền (gắn Accounting)?",a:`<code>BEGIN TRAN</code>; trừ tài khoản A; cộng tài khoản B; nếu lỗi <code>ROLLBACK</code>, thành công <code>COMMIT</code>. Đảm bảo <strong>atomicity</strong> — không thể trừ mà không cộng. Rất sát module A/P – A/R của bạn.<pre><code>BEGIN TRAN;
  UPDATE account SET balance = balance - 100 WHERE id = 'A';
  UPDATE account SET balance = balance + 100 WHERE id = 'B';
COMMIT;   -- lỗi giữa chừng =&gt; ROLLBACK, không trừ mà thiếu cộng</code></pre>`},
 {d:"adv",q:"Window function (<code>OVER</code> / <code>PARTITION BY</code>) để làm gì?",a:`Tính toán trên một "cửa sổ" hàng mà <strong>không gom nhóm</strong> (<code>ROW_NUMBER</code>, <code>RANK</code>, <code>SUM() OVER(...)</code>). Rất hữu ích cho running total, xếp hạng, báo cáo <strong>Aging</strong> và tài chính — đúng mảng bạn làm.<pre><code>SELECT invoice_id, amount,
  SUM(amount) OVER (PARTITION BY customer_id ORDER BY due_date) AS running_total,
  ROW_NUMBER()  OVER (PARTITION BY customer_id ORDER BY due_date) AS rn
FROM invoices;</code></pre>`},
 {d:"basic",q:"<code>GROUP BY</code> với hàm tổng hợp?",a:`Gom nhóm theo cột rồi tính <code>COUNT</code>/<code>SUM</code>/<code>AVG</code>/<code>MIN</code>/<code>MAX</code> cho mỗi nhóm. Mọi cột trong <code>SELECT</code> không nằm trong hàm aggregate đều phải có mặt trong <code>GROUP BY</code>.`},
],
rest:[
 {d:"basic",q:"REST là gì? Nguyên tắc chính?",a:`Kiến trúc dùng HTTP: tài nguyên định danh bằng URI (danh từ), thao tác qua method (GET/POST/PUT/DELETE), <strong>stateless</strong>, dùng status code chuẩn, biểu diễn thường là JSON. URI là danh từ số nhiều (<code>/invoices/12</code>), không phải hành động.`},
 {d:"mid",q:"Ý nghĩa HTTP method? Cái nào safe / idempotent?",a:`<code>GET</code> (đọc — safe + idempotent), <code>POST</code> (tạo — <strong>không</strong> idempotent), <code>PUT</code> (thay thế toàn bộ — idempotent), <code>PATCH</code> (sửa một phần), <code>DELETE</code> (idempotent). <strong>Safe</strong> = không đổi dữ liệu; <strong>idempotent</strong> = gọi nhiều lần cho kết quả như một lần.`},
 {d:"basic",q:"Các nhóm status code?",a:`<strong>2xx</strong> thành công (200, 201 Created, 204 No Content); <strong>3xx</strong> redirect; <strong>4xx</strong> lỗi client (400, 401, 403, 404, 409 Conflict, 422); <strong>5xx</strong> lỗi server (500, 503).`},
 {d:"basic",q:"401 vs 403?",a:`<strong>401 Unauthorized</strong>: chưa xác thực — thiếu hoặc sai token/đăng nhập. <strong>403 Forbidden</strong>: đã xác thực nhưng <strong>không đủ quyền</strong> truy cập resource.`},
 {d:"mid",q:"PUT vs PATCH vs POST?",a:`<code>POST</code> tạo mới (server quyết định id, không idempotent). <code>PUT</code> thay thế <strong>toàn bộ</strong> resource tại URI đã biết (idempotent). <code>PATCH</code> cập nhật <strong>một phần</strong>.`},
 {d:"mid",q:"Thiết kế API phân trang, lọc, sắp xếp?",a:`Dùng query param: <code>?page=0&amp;size=20&amp;sort=createdAt,desc&amp;status=OPEN</code>. Trả kèm tổng số (<code>total</code>) để FE dựng pagination; dữ liệu rất lớn thì dùng cursor-based. Spring Data có <code>Pageable</code> sẵn.<pre><code>// GET /api/invoices?page=0&amp;size=20&amp;sort=dueDate,desc
@GetMapping("/api/invoices")
Page&lt;InvoiceDto&gt; list(Pageable pageable){
  return service.search(pageable);   // trả kèm total, totalPages
}</code></pre>`},
 {d:"mid",q:"Versioning API?",a:`Qua URI (<code>/api/v1/...</code> — phổ biến, rõ ràng), qua header (<code>Accept</code>), hoặc query param. Mục tiêu: thay đổi không phá vỡ client cũ.`},
 {d:"adv",q:"Khi nào cần idempotency? Cách làm?",a:`Khi <strong>retry</strong> (mạng chập chờn, thanh toán, tạo đơn) để tránh tạo trùng. Client gửi kèm <strong>Idempotency-Key</strong>; server lưu key đã xử lý và trả lại kết quả cũ nếu trùng, không tạo mới.`},
 {d:"mid",q:"DTO là gì? Vì sao không trả thẳng entity? (CV scaffold DTO)",a:`<strong>DTO</strong> định hình dữ liệu vào/ra API, tách khỏi entity DB. Lợi ích: tránh lộ field nhạy cảm, tránh vòng lặp/lazy-loading khi serialize, giữ <strong>hợp đồng API ổn định</strong> khi schema DB đổi. CV bạn "scaffold DTOs / mappers" chính là việc này.`},
 {d:"basic",q:"API trả lỗi nên có cấu trúc thế nào?",a:`Nhất quán: HTTP status đúng ngữ nghĩa + body chứa <code>code</code>, <code>message</code> dễ hiểu, <code>timestamp</code>, và danh sách lỗi field khi validate. Tránh trả 200 kèm lỗi trong body.`},
],
react:[
 {d:"basic",q:"Virtual DOM là gì và lợi ích?",a:`Biểu diễn UI trong bộ nhớ. Khi state đổi, React dựng virtual DOM mới, <strong>so sánh (reconciliation)</strong> với bản cũ và chỉ cập nhật phần thay đổi lên DOM thật → hiệu quả hơn thao tác DOM trực tiếp thủ công.`},
 {d:"basic",q:"Props vs State?",a:`<strong>Props</strong>: dữ liệu truyền từ cha xuống con, con không được sửa (bất biến). <strong>State</strong>: dữ liệu nội bộ component, thay đổi gây re-render. Nguyên tắc: data đi xuống (props), sự kiện đi lên (callback).`},
 {d:"basic",q:"<code>useState</code> và quy tắc của Hooks?",a:`<code>useState</code> giữ state trong function component. Quy tắc Hooks: chỉ gọi ở <strong>top-level</strong> (không trong if/loop/nested function), chỉ trong function component hoặc custom hook. Set state là bất đồng bộ — khi phụ thuộc giá trị trước, dùng dạng hàm <code>setX(prev =&gt; prev + 1)</code>.<pre><code>const [count, setCount] = useState(0);
// đúng khi phụ thuộc giá trị cũ:
setCount(prev =&gt; prev + 1);</code></pre>`},
 {d:"mid",q:"<code>useEffect</code> dùng khi nào? Dependency array?",a:`Chạy <strong>side effect</strong> (fetch, subscribe, thao tác DOM) sau render. <code>[]</code> → chạy một lần khi mount; <code>[a]</code> → chạy lại khi <code>a</code> đổi; không truyền deps → mỗi lần render. Trả về <strong>cleanup function</strong> để hủy timer/subscribe. Thiếu dependency là nguồn bug phổ biến.<pre><code>useEffect(() =&gt; {
  const id = setInterval(tick, 1000);
  return () =&gt; clearInterval(id);   // cleanup khi unmount
}, []);                             // [] = chạy 1 lần khi mount</code></pre>`},
 {d:"mid",q:"Vì sao cần <code>key</code> khi render danh sách?",a:`Giúp React nhận diện phần tử nào thêm/xóa/đổi vị trí để reconcile đúng và <strong>giữ state</strong> của item. Key phải <strong>ổn định & duy nhất</strong> (thường là id). Không dùng index khi list có thể sắp xếp/chèn/xóa — dễ gây lỗi state lẫn lộn.<pre><code>{users.map(u =&gt; (
  &lt;li key={u.id}&gt;{u.name}&lt;/li&gt;   // key ổn định, KHÔNG dùng index
))}</code></pre>`},
 {d:"mid",q:"Controlled vs uncontrolled component?",a:`<strong>Controlled</strong>: giá trị input do React state quản lý (<code>value</code> + <code>onChange</code>). <strong>Uncontrolled</strong>: DOM tự giữ, đọc qua <code>ref</code>. Form nghiệp vụ thường dùng controlled để validate và điều khiển dễ.`},
 {d:"mid",q:"<code>useMemo</code> vs <code>useCallback</code>?",a:`<code>useMemo</code> cache <strong>kết quả tính toán</strong> nặng. <code>useCallback</code> cache <strong>tham chiếu function</strong> (tránh re-render con nhận prop là function). Chỉ tối ưu khi thật sự cần — lạm dụng còn làm code rối và tốn hơn.<pre><code>const sorted  = useMemo(() =&gt; bigSort(items), [items]); // cache kết quả
const onClick = useCallback(() =&gt; doThing(id), [id]);   // cache function</code></pre>`},
 {d:"mid",q:"Khi nào component re-render? Cách tránh render thừa?",a:`Re-render khi <strong>state/props đổi</strong> hoặc cha re-render. Giảm render thừa: <code>React.memo</code>, <code>useMemo</code>/<code>useCallback</code>, tách component nhỏ, đặt state cục bộ nơi cần, key ổn định.`},
 {d:"mid",q:"Lifting state up và prop drilling? Giải pháp?",a:`<strong>Lifting state up</strong>: đưa state lên cha chung để nhiều con cùng dùng. <strong>Prop drilling</strong>: truyền prop qua nhiều tầng không dùng tới — khắc phục bằng Context API hoặc state manager (Zustand — đúng CV bạn).`},
 {d:"mid",q:"Context API: khi nào dùng, hạn chế?",a:`Chia sẻ dữ liệu toàn cục ít đổi (theme, user, locale) không cần truyền tay. Hạn chế: mọi consumer <strong>re-render khi value đổi</strong> → không hợp state thay đổi liên tục; khi đó dùng Zustand/Redux với selector.`},
 {d:"basic",q:"Custom hook là gì?",a:`Function bắt đầu bằng <code>use</code> gói logic tái sử dụng (vd <code>useAuth</code>, <code>useDebounce</code>). Tách logic khỏi UI và chia sẻ giữa nhiều component mà không cần HOC/render-prop.`},
 {d:"mid",q:"Fetch data trong React — tự viết vs TanStack Query?",a:`Tự viết bằng <code>useEffect</code> + <code>fetch</code> phải tự quản loading/error/cache/refetch/dedupe. <strong>TanStack Query</strong> lo sẵn cache, dedupe, retry, stale-while-revalidate, invalidation → gọn và chắc hơn nhiều (đúng stack của bạn).`},
],
ts:[
 {d:"basic",q:"Lợi ích của TypeScript so với JavaScript?",a:`Kiểu tĩnh <strong>bắt lỗi lúc biên dịch</strong>, autocomplete/IntelliSense tốt, tự tư liệu hóa code, refactor an toàn, dễ bảo trì dự án lớn & làm việc nhóm. Cuối cùng vẫn biên dịch ra JS.`},
 {d:"mid",q:"<code>interface</code> vs <code>type</code>?",a:`Cả hai mô tả hình dạng object. <code>interface</code> mở rộng được (declaration merging, <code>extends</code>), hợp public API/OOP. <code>type</code> linh hoạt hơn: union, intersection, tuple, alias cho primitive. Thực tế dùng xen kẽ — team thường thống nhất một quy ước.`},
 {d:"mid",q:"<code>any</code> vs <code>unknown</code> vs <code>never</code>?",a:`<code>any</code> tắt kiểm tra kiểu — nên tránh. <code>unknown</code> an toàn hơn: phải <strong>thu hẹp kiểu</strong> trước khi dùng. <code>never</code> là kiểu không bao giờ có giá trị (hàm luôn throw / vòng lặp vô hạn / nhánh không thể xảy ra).`},
 {d:"mid",q:"Generics để làm gì? Ví dụ.",a:`Viết hàm/kiểu dùng lại cho nhiều kiểu mà vẫn an toàn và giữ quan hệ input–output. Vd <code>function identity&lt;T&gt;(x: T): T</code>, hay <code>ApiResponse&lt;T&gt;</code> để tái dùng cho mọi loại dữ liệu trả về.<pre><code>function first&lt;T&gt;(arr: T[]): T | undefined {
  return arr[0];
}
first&lt;number&gt;([1, 2]);   // T = number</code></pre>`},
 {d:"mid",q:"Utility types hay dùng?",a:`<code>Partial&lt;T&gt;</code>, <code>Required&lt;T&gt;</code>, <code>Pick&lt;T,K&gt;</code>, <code>Omit&lt;T,K&gt;</code>, <code>Record&lt;K,V&gt;</code>, <code>Readonly&lt;T&gt;</code>, <code>ReturnType&lt;T&gt;</code>. Giúp biến đổi kiểu sẵn có mà không khai báo lại.<pre><code>type User = { id: number; name: string; age: number };
type Draft   = Partial&lt;User&gt;;             // mọi field optional
type Preview = Pick&lt;User, "id" | "name"&gt;; // chỉ id + name
type NoAge   = Omit&lt;User, "age"&gt;;</code></pre>`},
 {d:"mid",q:"Union vs Intersection type?",a:`<strong>Union</strong> <code>A | B</code>: là một trong các kiểu (thu hẹp bằng type guard). <strong>Intersection</strong> <code>A &amp; B</code>: gộp tất cả thuộc tính. Dùng <strong>discriminated union</strong> cho trạng thái hữu hạn (vd <code>{status:'loading'} | {status:'done', data}</code>).<pre><code>type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "done"; data: User };</code></pre>`},
 {d:"mid",q:"Type narrowing / type guard?",a:`Thu hẹp kiểu trong từng nhánh bằng <code>typeof</code>, <code>instanceof</code>, <code>in</code>, hoặc guard tự định nghĩa <code>x is Type</code>. Giúp TS hiểu kiểu cụ thể để truy cập thuộc tính an toàn.<pre><code>function area(s: Shape){
  if (s.kind === "circle") return Math.PI * s.r ** 2; // TS biết là Circle
  return s.w * s.h;                                    // còn lại là Rect
}</code></pre>`},
 {d:"basic",q:"<code>enum</code> và cách thay thế?",a:`<code>enum</code> định nghĩa tập hằng số có tên. Nhiều team thay bằng <strong>union literal</strong> <code>type Status = 'OPEN' | 'CLOSED'</code> (nhẹ hơn, không sinh code runtime) hoặc object <code>as const</code>.`},
 {d:"basic",q:"<code>?.</code> và <code>??</code> khác gì?",a:`<code>?.</code> (optional chaining) tránh lỗi khi truy cập trên null/undefined. <code>??</code> (nullish coalescing) lấy giá trị thay thế <strong>chỉ khi</strong> null/undefined — khác <code>||</code> vốn thay cả giá trị falsy (0, "", false).`},
],
frontend:[
 {d:"mid",q:"TanStack Query (React Query) giải quyết gì?",a:`Quản lý <strong>server state</strong>: caching, dedupe request, background refetch, stale-while-revalidate, retry, pagination/infinite, và invalidation sau mutation. Tách rõ server state khỏi client state.<pre><code>const { data, isLoading, error } = useQuery({
  queryKey: ["invoices", page],
  queryFn: () =&gt; fetchInvoices(page),   // tự cache, dedupe, refetch
});</code></pre>`},
 {d:"mid",q:"<code>staleTime</code> vs <code>gcTime</code>?",a:`<code>staleTime</code>: khoảng thời gian data còn "tươi" — trong khoảng này không refetch. <code>gcTime</code> (trước là cacheTime): thời gian giữ cache <strong>không còn dùng</strong> trước khi dọn. Hiểu để tránh refetch thừa hoặc hiển thị dữ liệu cũ.`},
 {d:"mid",q:"Invalidation sau mutation thế nào?",a:`Sau create/update/delete, gọi <code>queryClient.invalidateQueries</code> để đánh dấu query liên quan là stale → tự refetch lấy dữ liệu mới. Hoặc cập nhật cache trực tiếp / <strong>optimistic update</strong> cho UX mượt.<pre><code>const qc = useQueryClient();
const mutation = useMutation({
  mutationFn: createInvoice,
  onSuccess: () =&gt; qc.invalidateQueries({ queryKey: ["invoices"] }),
});</code></pre>`},
 {d:"mid",q:"Zustand khác Redux thế nào? (CV dùng Zustand)",a:`<strong>Zustand</strong>: store nhỏ gọn, ít boilerplate, dùng hook trực tiếp, không cần provider/action/reducer rườm rà. <strong>Redux</strong>: cấu trúc chặt chẽ, devtools & middleware mạnh, hợp app rất lớn. Zustand nhanh gọn cho client state như filter, modal, user hiện tại.`},
 {d:"mid",q:"Client state vs Server state — vì sao nên tách?",a:`<strong>Client state</strong>: UI cục bộ (modal mở, filter, nội dung form) → Zustand/useState. <strong>Server state</strong>: dữ liệu từ API cần đồng bộ & cache → TanStack Query. Tách giúp chọn đúng công cụ, tránh tự viết lại cơ chế cache.`},
 {d:"mid",q:"Next.js khác SPA thuần (Vite)? SSR/SSG/CSR là gì?",a:`<strong>Next.js</strong> là framework React có routing, <strong>SSR</strong> (render ở server mỗi request), <strong>SSG</strong> (build sẵn HTML), ISR, API routes, tối ưu SEO/performance. SPA thuần (Vite) render ở client (<strong>CSR</strong>). CV bạn dùng Next.js 15 cho CARIS và Vite cho Visibility.`},
 {d:"adv",q:"App Router vs Pages Router (Next 15)? Server Component?",a:`<strong>App Router</strong> (thư mục <code>app/</code>) mặc định dùng <strong>React Server Components</strong> — render ở server, giảm JS gửi về client; có layout lồng nhau & streaming. Thêm <code>"use client"</code> để biến component thành client khi cần tương tác/hook.`},
 {d:"mid",q:"Vì sao Vite nhanh hơn Webpack?",a:`Ở dev, Vite dùng <strong>ES modules native</strong> + esbuild (viết bằng Go) nên không phải bundle lại toàn bộ → khởi động và HMR rất nhanh. Khi build production thì dùng Rollup để tối ưu.`},
 {d:"basic",q:"Ant Design dùng để làm gì? (CV chuẩn hóa 40+ màn)",a:`Thư viện UI component cho app doanh nghiệp (Table, Form, DatePicker, Modal…) sẵn và đồng nhất, tiết kiệm thời gian cho hệ thống nghiệp vụ như ERP. CV bạn chuẩn hóa 40+ màn trên các component form/grid/button dùng chung.`},
 {d:"mid",q:"Tối ưu performance frontend?",a:`Code splitting / lazy load route, memo hóa hợp lý, <strong>virtualize bảng lớn</strong>, debounce ô tìm kiếm, tối ưu ảnh, giảm re-render, cache query (TanStack), tree-shaking, giảm bundle. Đo bằng DevTools/Lighthouse trước khi tối ưu.`},
],
arch:[
 {d:"mid",q:"Multi-tenant là gì? Các mô hình? (CV: per-tenant DB)",a:`Một hệ thống phục vụ nhiều khách hàng (tenant) với dữ liệu tách biệt. Mô hình: <strong>database-per-tenant</strong> (CV bạn — cô lập mạnh nhất), schema-per-tenant, hoặc shared schema + cột <code>tenant_id</code>. Đánh đổi giữa mức cô lập, chi phí và độ phức tạp vận hành.`},
 {d:"adv",q:"CV bạn routing DB theo <code>X-Tenant-Id</code> — cơ chế thế nào?",a:`Mỗi request mang header <code>X-Tenant-Id</code> → một filter/interceptor đọc và set vào context (ThreadLocal) → <code>AbstractRoutingDataSource</code> dựa vào đó chọn đúng DataSource/DB của tenant → đảm bảo cô lập. Quan trọng: phải <strong>clear context sau request</strong> (vì thread được tái sử dụng).`},
 {d:"mid",q:"Monolith vs Microservices? Khi nào chọn gì?",a:`<strong>Monolith</strong>: một codebase/deploy, đơn giản, hợp đội nhỏ/giai đoạn đầu. <strong>Microservices</strong>: tách dịch vụ, scale độc lập, nhưng phức tạp (network, nhất quán dữ liệu, devops). Đừng tách sớm khi chưa cần.`},
 {d:"mid",q:"Spring Modulith là gì? (CV có dùng)",a:`Cách tổ chức <strong>monolith có module ranh giới rõ ràng</strong>, kiểm soát phụ thuộc giữa các module (compile-time check), dễ tách thành microservice sau. Giữ sự đơn giản của monolith mà vẫn rõ ràng về biên.`},
 {d:"mid",q:"Caching: đặt ở đâu, chiến lược nào?",a:`Cache ở client, CDN, tầng app (Caffeine/Redis), DB. Chiến lược: <strong>cache-aside</strong> (phổ biến), write-through, write-behind. Khó nhất là <strong>invalidation</strong>. Chỉ cache dữ liệu đọc nhiều, đổi ít.`},
 {d:"mid",q:"Horizontal vs Vertical scaling?",a:`<strong>Vertical</strong>: nâng cấu hình một máy (có giới hạn). <strong>Horizontal</strong>: thêm nhiều máy + load balancer (cần app <strong>stateless</strong>, session để ngoài). JWT stateless hỗ trợ scale ngang tốt.`},
 {d:"adv",q:"Optimistic vs Pessimistic locking? (gắn Accounting)",a:`<strong>Optimistic</strong>: dùng cột <code>version</code>, chỉ phát hiện xung đột khi commit — ít khóa, hợp đọc nhiều. <strong>Pessimistic</strong>: khóa hàng khi đọc (<code>SELECT ... FOR UPDATE</code>) — tránh xung đột nhưng giảm concurrency. Dữ liệu tài chính thường cần cân nhắc kỹ cái này.`},
 {d:"mid",q:"Tác vụ nặng / bất đồng bộ xử lý thế nào?",a:`Dùng message queue (RabbitMQ/Kafka), <code>@Async</code>, scheduled job, hoặc batch. Tách khỏi luồng request để không block người dùng — vd gửi email, sinh báo cáo lớn, đồng bộ dữ liệu.`},
 {d:"mid",q:"Bạn đảm bảo chất lượng & độ tin cậy release thế nào? (CV: Playwright, parity)",a:`Review code, unit/integration test, <strong>E2E Playwright</strong>, so sánh parity với hệ cũ (OPUS), CI/CD, môi trường staging, logging/monitoring và khả năng rollback. CV bạn còn phối hợp QA phân tích root-cause.`},
],
git:[
 {d:"basic",q:"Git là gì? Khác GitHub thế nào?",a:`<strong>Git</strong> là hệ thống quản lý phiên bản <strong>phân tán</strong> (DVCS) chạy ngay trên máy bạn — lưu lịch sử thay đổi, phân nhánh, gộp code. <strong>GitHub</strong> là dịch vụ host repo Git trên cloud kèm cộng tác (Pull Request, Issue, CI/CD). Git là công cụ; GitHub là nơi chứa + cộng tác.<pre><code>git --version
git init           # khởi tạo repo mới
git clone &lt;url&gt;    # sao chép repo về máy</code></pre>`},
 {d:"basic",q:"Luồng cơ bản: working directory, staging, commit?",a:`Ba khu vực: <strong>working directory</strong> (nơi bạn sửa file) → <strong>staging area</strong> (index, gom thay đổi muốn commit qua <code>git add</code>) → <strong>repository</strong> (lưu vĩnh viễn qua <code>git commit</code>).<pre><code>git status               # xem thay đổi
git add file.txt         # đưa 1 file vào staging
git add .                # đưa tất cả thay đổi
git commit -m "message"  # lưu snapshot vào repo</code></pre>`},
 {d:"basic",q:"Branch là gì? Tạo và chuyển nhánh?",a:`Branch là một "dòng" phát triển song song, tách khỏi code chính để làm tính năng mà không ảnh hưởng nhánh khác; xong thì merge lại.<pre><code>git branch                   # liệt kê nhánh
git switch -c feature/login  # tạo + chuyển sang nhánh mới
git switch main              # quay lại main
git branch -d feature/login  # xóa nhánh đã merge
# tương đương cũ: git checkout -b feature/login</code></pre>`},
 {d:"mid",q:"Merge vs Rebase?",a:`<strong>Merge</strong> gộp hai nhánh và tạo "merge commit", giữ nguyên lịch sử phân nhánh. <strong>Rebase</strong> dời commit của nhánh bạn lên <strong>đầu</strong> nhánh khác → lịch sử thẳng, sạch nhưng <strong>viết lại history</strong>.<pre><code>git merge feature     # gộp feature vào nhánh hiện tại
git rebase main       # dời commit hiện tại lên trên main

# QUY TẮC VÀNG: không rebase nhánh đã push/chia sẻ chung</code></pre>`},
 {d:"mid",q:"Xử lý merge conflict thế nào?",a:`Conflict xảy ra khi hai nhánh sửa <strong>cùng một đoạn</strong>. Git chèn dấu hiệu vào file; bạn mở ra, giữ phần đúng, xóa dấu hiệu, rồi <code>git add</code> và commit/continue.<pre><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
code của bạn
=======
code từ nhánh kia
&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature

# sau khi sửa xong:
git add file.java
git commit            # hoặc: git merge --continue</code></pre>`},
 {d:"mid",q:"git fetch vs git pull?",a:`<code>git fetch</code> chỉ <strong>tải</strong> commit mới từ remote về nhưng <strong>không</strong> merge — xem trước rồi quyết định. <code>git pull</code> = <code>fetch</code> + <code>merge</code> (hoặc rebase) thẳng vào nhánh hiện tại.<pre><code>git fetch origin               # chỉ tải về, chưa đụng nhánh
git pull origin main           # fetch + merge
git pull --rebase origin main  # fetch + rebase (lịch sử sạch)</code></pre>`},
 {d:"mid",q:"Hoàn tác: restore, reset, revert khác nhau?",a:`<code>git restore</code> bỏ thay đổi file chưa commit. <code>git reset</code> dời HEAD lùi lại (<code>--soft</code> giữ thay đổi, <code>--hard</code> xóa sạch). <code>git revert</code> tạo <strong>commit mới đảo ngược</strong> — an toàn cho nhánh đã chia sẻ.<pre><code>git restore file.txt       # bỏ sửa đổi file (chưa add)
git reset --soft HEAD~1    # bỏ commit cuối, GIỮ thay đổi
git reset --hard HEAD~1    # bỏ commit cuối + XÓA thay đổi
git revert &lt;commit&gt;        # tạo commit đảo ngược (an toàn)</code></pre>`},
 {d:"mid",q:"git stash dùng khi nào?",a:`Khi đang làm dở mà cần chuyển nhánh gấp (vd fix hotfix): <code>stash</code> cất tạm thay đổi, trả working directory về sạch; xong việc thì lấy lại.<pre><code>git stash          # cất tạm thay đổi đang làm dở
git stash list     # xem danh sách stash
git stash pop      # lấy lại thay đổi và xóa stash</code></pre>`},
 {d:"basic",q:"Quy trình làm việc với Pull Request? (CV: 300+ changes)",a:`Tạo nhánh từ main → code &amp; commit → push → mở <strong>Pull Request</strong> → team review → sửa theo góp ý → merge → xóa nhánh. Mỗi thay đổi đi qua review trước khi vào main.<pre><code>git switch -c feature/invoice-export
git add .
git commit -m "feat: invoice export to Excel"
git push -u origin feature/invoice-export
# =&gt; mở Pull Request trên GitHub, chờ review &amp; merge</code></pre>`},
 {d:"mid",q:".gitignore là gì? Lỡ commit file nhạy cảm (.env) thì sao?",a:`<code>.gitignore</code> liệt kê file/thư mục Git <strong>không theo dõi</strong> (node_modules, .env, build). Nếu lỡ commit secret: gỡ khỏi tracking <strong>và đổi secret ngay</strong> (vì nó vẫn nằm trong history cũ).<pre><code># .gitignore
node_modules/
.env
target/

git rm --cached .env   # ngừng theo dõi (file vẫn còn trên máy)</code></pre>`},
],
docker:[
 {d:"basic",q:"Docker là gì? Giải quyết vấn đề gì?",a:`Nền tảng <strong>container hóa</strong>: đóng gói app + thư viện + cấu hình vào một <strong>image</strong> chạy giống hệt nhau ở mọi nơi → hết cảnh "máy tôi chạy được mà". Nhẹ hơn máy ảo (VM) vì container <strong>chia sẻ kernel OS</strong>, không cần OS riêng.<pre><code>docker --version
docker run hello-world   # chạy thử một container</code></pre>`},
 {d:"basic",q:"Image vs Container?",a:`<strong>Image</strong> là bản đóng gói <strong>chỉ đọc</strong> (blueprint). <strong>Container</strong> là một <strong>instance đang chạy</strong> của image, có trạng thái riêng. Giống quan hệ <strong>class vs object</strong>.<pre><code>docker pull nginx     # tải image về
docker run -d nginx   # tạo + chạy container (-d: chạy nền)
docker ps             # container đang chạy
docker images         # các image đang có</code></pre>`},
 {d:"mid",q:"Dockerfile là gì? Các lệnh chính?",a:`File text mô tả cách build image theo từng <strong>tầng (layer)</strong>. Lệnh chính: <code>FROM</code> (image gốc), <code>WORKDIR</code>, <code>COPY</code>, <code>RUN</code> (lúc build), <code>EXPOSE</code>, <code>CMD</code>/<code>ENTRYPOINT</code> (khi container chạy).<pre><code>FROM eclipse-temurin:21-jdk       # base image Java 21
WORKDIR /app
COPY target/app.jar app.jar       # copy file build vào image
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]</code></pre>`},
 {d:"mid",q:"docker build và docker run khác gì? Cờ hay dùng?",a:`<code>docker build</code> tạo image từ Dockerfile. <code>docker run</code> tạo + chạy container từ image. Cờ hay dùng: <code>-p</code> map cổng, <code>-e</code> biến môi trường, <code>-d</code> chạy nền, <code>--name</code> đặt tên, <code>-v</code> gắn volume.<pre><code>docker build -t myapp:1.0 .        # build image, gắn tag
docker run -d -p 8080:80 \\
  --name web -e ENV=prod myapp:1.0  # chạy container</code></pre>`},
 {d:"mid",q:"Layer &amp; cache trong build? Cách tối ưu?",a:`Mỗi lệnh trong Dockerfile tạo một <strong>layer</strong> được cache. Mẹo: đặt phần <strong>ít thay đổi lên trên</strong> (copy file dependency + tải thư viện trước, copy source sau) để tái dùng cache → build nhanh hơn.<pre><code>COPY pom.xml .
RUN mvn dependency:go-offline   # cache khi pom không đổi
COPY src ./src                  # source đổi thường xuyên =&gt; đặt sau
RUN mvn package</code></pre>`},
 {d:"adv",q:"Multi-stage build là gì? Lợi ích?",a:`Dùng nhiều <code>FROM</code>: stage <strong>build</strong> (có JDK/Maven) tạo artifact, stage <strong>runtime</strong> chỉ copy artifact vào image nhỏ (JRE). Kết quả: image <strong>gọn và an toàn hơn</strong> (không kèm công cụ build).<pre><code>FROM maven:3.9-eclipse-temurin-21 AS build
COPY . .
RUN mvn package

FROM eclipse-temurin:21-jre        # image runtime nhỏ
COPY --from=build /target/app.jar app.jar
ENTRYPOINT ["java","-jar","app.jar"]</code></pre>`},
 {d:"mid",q:"Volume &amp; bind mount để làm gì?",a:`Container là <strong>ephemeral</strong> — xóa là mất dữ liệu. <strong>Volume</strong> lưu dữ liệu bền do Docker quản lý (vd data của DB). <strong>Bind mount</strong> gắn thư mục trên host vào container (hợp dev: sửa code thấy ngay).<pre><code>docker volume create pgdata
docker run -v pgdata:/var/lib/postgresql/data postgres  # volume
docker run -v $(pwd):/app node    # bind mount thư mục hiện tại</code></pre>`},
 {d:"mid",q:"docker compose dùng khi nào?",a:`Khi cần chạy <strong>nhiều container cùng lúc</strong> (app + DB + redis…). Khai báo tất cả trong một file YAML rồi bật bằng một lệnh <code>docker compose up</code>. Rất hợp môi trường dev/local.<pre><code>services:
  app:
    build: .
    ports: ["8080:8080"]
    depends_on: [db]
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: secret</code></pre>`},
 {d:"basic",q:"Các lệnh Docker hay dùng hằng ngày?",a:`Xem, theo dõi log và chui vào container để debug là việc thường ngày.<pre><code>docker ps -a              # tất cả container (cả đã dừng)
docker logs &lt;id&gt;          # xem log
docker exec -it &lt;id&gt; bash # mở shell bên trong container
docker stop &lt;id&gt;          # dừng container
docker image prune        # dọn image rác, giải phóng ổ đĩa</code></pre>`},
 {d:"mid",q:"Port mapping &amp; networking cơ bản?",a:`<code>-p host:container</code> ánh xạ cổng host ra container. Các container cùng network (vd qua compose) gọi nhau bằng <strong>tên service</strong> thay vì IP.<pre><code>docker run -p 8080:80 nginx   # host:8080 =&gt; container:80

# trong docker compose: service "app" gọi DB qua hostname "db"</code></pre>`},
],
behav:[
 {d:"basic",q:"\"Giới thiệu bản thân\" (Tell me about yourself)?",a:`Công thức 3 bước: <strong>hiện tại</strong> (vai trò + công nghệ) → <strong>kinh nghiệm nổi bật</strong> (dự án + thành tựu có số liệu) → <strong>vì sao hợp vị trí này</strong>. Gợi ý: "Mình là full-stack engineer, mạnh Java/Spring Boot và React/TypeScript, đang làm migration ERP ở Cyberlogitec, sở hữu end-to-end module Accounting…". Giữ ~60–90 giây.`},
 {d:"mid",q:"Kể về dự án bạn tự hào nhất.",a:`Dùng <strong>STAR</strong>. Gợi ý từ CV — tool AI decode report-template bị obfuscate: <strong>S</strong> team không đọc được format → <strong>T</strong> cần giảm thời gian fix SQL báo cáo → <strong>A</strong> xây tool decode + diff + checksum proof → <strong>R</strong> giảm &gt;90% thời gian, cả dev team dùng.`},
 {d:"mid",q:"Thử thách kỹ thuật khó nhất và cách bạn giải quyết?",a:`Chọn ví dụ thật: migration OPUS (Struts/iBatis) sang stack mới, xử lý performance/N+1, cô lập multi-tenant, hoặc một parity defect bắt được trước release. Trình bày theo STAR, nhấn vào <strong>cách phân tích vấn đề</strong> và <strong>kết quả đo được</strong>.`},
 {d:"basic",q:"Vì sao ứng tuyển vị trí này / muốn đổi việc?",a:`Khung tích cực: tìm cơ hội phát triển, học công nghệ/domain mới, đóng góp nhiều hơn, hợp định hướng. <strong>Tuyệt đối không nói xấu</strong> công ty/đồng nghiệp cũ.`},
 {d:"basic",q:"Điểm mạnh / điểm yếu?",a:`Điểm mạnh gắn <strong>bằng chứng</strong>: tự học nhanh, ownership (sở hữu module Accounting), làm được full-stack. Điểm yếu <strong>thật</strong> + đang cải thiện (vd đôi khi quá cầu toàn, đang luyện ước lượng thời gian tốt hơn). Tránh "điểm yếu giả" sáo rỗng.`},
 {d:"mid",q:"Khi bất đồng với đồng đội / khi bị review gắt?",a:`Lắng nghe để hiểu lý do, tranh luận dựa trên <strong>dữ liệu & tiêu chuẩn chung</strong> (convention, performance, bảo mật), giữ thái độ tôn trọng, sẵn sàng thỏa hiệp hoặc nhờ senior/lead quyết. Nhấn vào <strong>mục tiêu chung</strong> của sản phẩm.`},
 {d:"basic",q:"Bạn học công nghệ mới thế nào? (CV: self-driven learning)",a:`Đọc doc chính thức → làm project nhỏ thực hành → đọc source/code mẫu trong repo → hỏi senior → áp dụng ngay vào việc thật. Ví dụ: tự học nhanh MyBatis và Next.js App Router khi vào dự án.`},
 {d:"mid",q:"Bạn dùng AI trong công việc thế nào? (CV nhấn AI-assisted)",a:`Dùng AI để <strong>tăng tốc</strong> (scaffold DTO/mapper/endpoint, viết test, decode format) nhưng luôn <strong>review & verify</strong> — diff/checksum, so sánh parity với hệ cũ, đọc hiểu trước khi merge. Thông điệp: bạn kiểm soát chất lượng, không tin AI mù quáng.`},
 {d:"basic",q:"Câu hỏi ngược cho nhà tuyển dụng?",a:`Chuẩn bị 2–3 câu: quy trình review/release & CI/CD, tech stack và nợ kỹ thuật, kỳ vọng với mình trong 3–6 tháng đầu, cơ hội mentorship/học hỏi, văn hóa team. Hỏi thật thể hiện sự quan tâm nghiêm túc.`},
 {d:"basic",q:"Mục tiêu 2–3 năm tới / kỳ vọng lương?",a:`<strong>Mục tiêu</strong>: lên mid/senior, giỏi hơn về hệ thống & architecture, dẫn dắt được một mảng. <strong>Lương</strong>: nghiên cứu mặt bằng thị trường, đưa một khoảng hợp lý, linh hoạt và gắn với giá trị mang lại.`},
],
};


/** highlight.js language candidates per category (for highlightAuto). */
export const LANG_SUBSET: Record<string, string[]> = {
  java: ["java"], oop: ["java"], spring: ["java"], security: ["java"],
  arch: ["java"], rest: ["java"], orm: ["java", "sql", "xml"], sql: ["sql"],
  react: ["javascript", "typescript"], frontend: ["javascript", "typescript"],
  ts: ["typescript"], git: ["bash"], docker: ["dockerfile", "bash", "yaml"],
};

/** display label per highlight.js language id. */
export const LANG_NAME: Record<string, string> = {
  java: "Java", sql: "SQL", typescript: "TypeScript", javascript: "JavaScript",
  xml: "XML", bash: "Bash", shell: "Shell", dockerfile: "Dockerfile",
  yaml: "YAML", plaintext: "Code",
};

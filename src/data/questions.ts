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
  {id:"dsa",      code:"DSA",      title:"Giải thuật & CTDL"},
  {id:"spring",   code:"SPRING",   title:"Spring Boot & Core"},
  {id:"security", code:"SECURITY", title:"Spring Security & JWT"},
  {id:"websec",   code:"WEBSEC",   title:"Bảo mật Web & OWASP"},
  {id:"orm",      code:"ORM",      title:"JPA / Hibernate / MyBatis"},
  {id:"sql",      code:"SQL",      title:"SQL & Database"},
  {id:"data",     code:"DATA",     title:"Data & Lưu trữ"},
  {id:"rest",     code:"REST",     title:"REST API & Web"},
  {id:"react",    code:"REACT",    title:"React"},
  {id:"ts",       code:"TS",       title:"TypeScript"},
  {id:"frontend", code:"FE",       title:"Frontend Ecosystem"},
  {id:"arch",     code:"ARCH",     title:"Hệ thống & Kiến trúc"},
  {id:"sysdesign",code:"SYSTEM",   title:"Thiết kế hệ thống"},
  {id:"git",      code:"GIT",      title:"Git"},
  {id:"docker",   code:"DOCKER",   title:"Docker & DevOps"},
  {id:"test",     code:"TEST",     title:"Testing & QA"},
  {id:"practice", code:"REAL",     title:"Kiến thức thực tế"},
  {id:"behav",    code:"HR",       title:"Hành vi & Dự án (CV)"},
];

export const DATA: Record<string, QA[]> = {
java:[
 {d:"basic",q:"Java chạy thế nào? JDK, JRE, JVM khác nhau ra sao?",a:`Khi bạn viết file <code>.java</code>, trình biên dịch <code>javac</code> dịch nó thành <strong>bytecode</strong> (file <code>.class</code>) — một dạng mã trung gian. <strong>JVM</strong> (Java Virtual Machine) là "máy ảo" đọc bytecode đó và chạy, nên cùng một file chạy được trên Windows, Mac, Linux ("viết một lần, chạy mọi nơi").<br><br>Phân biệt 3 thứ hay lẫn:<br>• <strong>JVM</strong> = bộ chạy bytecode.<br>• <strong>JRE</strong> = JVM + thư viện chuẩn → đủ để <strong>chạy</strong> app.<br>• <strong>JDK</strong> = JRE + công cụ lập trình (<code>javac</code>, debugger) → cái mà lập trình viên cài để <strong>viết</strong> code.<pre><code>Hello.java  --javac--&gt;  Hello.class (bytecode)  --JVM--&gt;  chạy</code></pre>`},
 {d:"basic",q:"Phân biệt <code>==</code> và <code>.equals()</code>?",a:`Hình dung đơn giản: <code>==</code> hỏi "hai biến có trỏ tới <strong>cùng một ô nhớ</strong> không?", còn <code>.equals()</code> hỏi "nội dung bên trong có <strong>giống nhau</strong> không?".<br><br>Với kiểu nguyên thủy (<code>int</code>, <code>char</code>…) thì <code>==</code> so sánh giá trị như bình thường. Nhưng với object, <code>==</code> so sánh <strong>địa chỉ tham chiếu</strong>, còn <code>.equals()</code> so sánh <strong>nội dung</strong> (nếu class có override). Với <code>String</code> hầu như luôn dùng <code>.equals()</code>.<pre><code>String a = new String("hi");
String b = new String("hi");
a == b;        // false — hai object khác địa chỉ
a.equals(b);   // true  — cùng nội dung "hi"</code></pre><div class="tip"><b>Nhớ:</b> hễ override <code>equals()</code> thì phải override cả <code>hashCode()</code> (xem câu dưới).</div>`},
 {d:"mid",q:"Vì sao override <code>equals()</code> thì phải override <code>hashCode()</code>?",a:`Quy tắc bắt buộc của Java: <strong>hai object bằng nhau (<code>equals</code> trả về true) thì phải có cùng <code>hashCode()</code></strong>. Lý do: <code>HashMap</code>/<code>HashSet</code> dùng <code>hashCode()</code> để chọn "ngăn" (bucket) cất object, rồi mới dùng <code>equals()</code> để tìm chính xác bên trong ngăn đó.<br><br>Nếu override <code>equals()</code> mà quên <code>hashCode()</code>: hai object "giống nhau" lại rơi vào hai ngăn khác nhau → <code>put</code> xong <code>get</code> không thấy, hoặc <code>Set</code> vẫn chứa phần tử trùng.<pre><code>class Point {
  int x, y;
  @Override public boolean equals(Object o){
    if (!(o instanceof Point p)) return false;
    return x == p.x &amp;&amp; y == p.y;
  }
  @Override public int hashCode(){ return Objects.hash(x, y); }
}</code></pre><div class="tip"><b>Mẹo:</b> để IDE tự sinh cả hai, hoặc dùng <code>record</code> — Java tự lo <code>equals</code>/<code>hashCode</code> giúp bạn.</div>`},
 {d:"basic",q:"Kiểu nguyên thủy (primitive) và wrapper khác nhau? Autoboxing là gì?",a:`Java có 8 kiểu <strong>nguyên thủy</strong> (<code>int</code>, <code>long</code>, <code>double</code>, <code>boolean</code>…) lưu <strong>trực tiếp giá trị</strong>, nhẹ và nhanh. Mỗi kiểu có một lớp <strong>wrapper</strong> tương ứng (<code>Integer</code>, <code>Long</code>, <code>Double</code>, <code>Boolean</code>…) là object — dùng khi cần giá trị null hoặc cho vào collection (vd có <code>List&lt;Integer&gt;</code> chứ không có <code>List&lt;int&gt;</code>).<br><br><strong>Autoboxing</strong> là việc Java tự đổi qua lại primitive ↔ wrapper.<pre><code>List&lt;Integer&gt; nums = new ArrayList&lt;&gt;();
nums.add(5);          // autoboxing: int 5 -&gt; Integer
int x = nums.get(0);  // unboxing: Integer -&gt; int</code></pre><div class="tip"><b>Bẫy hay gặp:</b> so sánh hai <code>Integer</code> bằng <code>==</code> có thể sai (so địa chỉ) — dùng <code>.equals()</code>. Và unboxing một <code>Integer</code> đang null sẽ ném NullPointerException.</div>`},
 {d:"basic",q:"<code>String</code>, <code>StringBuilder</code>, <code>StringBuffer</code> khác gì?",a:`<code>String</code> là <strong>bất biến (immutable)</strong>: tạo ra rồi thì không sửa được — mọi thao tác như nối chuỗi thực chất tạo ra một object String <strong>mới</strong>. Vì vậy nối chuỗi trong vòng lặp rất tốn bộ nhớ.<br><br><code>StringBuilder</code> là chuỗi <strong>sửa được</strong>, nhanh — dùng cho hầu hết trường hợp cần ghép nhiều lần. <code>StringBuffer</code> giống hệt nhưng <strong>thread-safe</strong> (an toàn đa luồng) nên chậm hơn, hiếm khi cần.<pre><code>// TỆ: tạo ~1000 String trung gian
String s = "";
for (int i = 0; i &lt; 1000; i++) s += i;

// TỐT: chỉ một bộ đệm duy nhất
StringBuilder sb = new StringBuilder();
for (int i = 0; i &lt; 1000; i++) sb.append(i);
String result = sb.toString();</code></pre>`},
 {d:"basic",q:"<code>final</code>, <code>finally</code>, <code>finalize</code> khác nhau?",a:`Ba từ nghe giống nhau nhưng khác hẳn:<br>• <strong><code>final</code></strong> — "không đổi được": biến <code>final</code> là hằng số, method <code>final</code> không cho override, class <code>final</code> không cho kế thừa.<br>• <strong><code>finally</code></strong> — khối đi kèm try-catch, <strong>luôn chạy</strong> dù có lỗi hay không, dùng để dọn tài nguyên.<br>• <strong><code>finalize()</code></strong> — method cũ được GC gọi trước khi thu hồi object; đã <strong>bị loại bỏ (deprecated)</strong>, đừng dùng.<pre><code>final int MAX = 100;          // hằng số, không gán lại được
try { conn.query(); }
finally { conn.close(); }     // luôn chạy — chắc chắn đóng kết nối</code></pre><div class="tip"><b>Thay cho finalize:</b> dùng <code>try-with-resources</code> để tài nguyên tự đóng.</div>`},
 {d:"basic",q:"<code>ArrayList</code> vs <code>LinkedList</code>?",a:`Cả hai đều là <code>List</code> (danh sách có thứ tự) nhưng cách lưu khác nhau:<br>• <strong>ArrayList</strong> = mảng động. Truy cập phần tử theo vị trí rất nhanh <strong>O(1)</strong>, nhưng chèn/xóa ở giữa phải dời các phần tử phía sau → <strong>O(n)</strong>.<br>• <strong>LinkedList</strong> = các "mắt xích" nối nhau. Thêm/xóa ở đầu-cuối nhanh <strong>O(1)</strong>, nhưng muốn lấy phần tử thứ i phải đi lần từ đầu → <strong>O(n)</strong>.<br><br>Thực tế <strong>~90% trường hợp dùng ArrayList</strong> vì nhanh hơn nhờ dữ liệu nằm liền nhau trong bộ nhớ. Chỉ chọn LinkedList khi liên tục thêm/xóa ở hai đầu (vd dùng làm hàng đợi).`},
 {d:"mid",q:"Collection framework: <code>List</code>, <code>Set</code>, <code>Map</code> khác nhau, khi nào dùng?",a:`Ba nhóm chứa dữ liệu hay gặp nhất:<br>• <strong>List</strong> (<code>ArrayList</code>) — danh sách <strong>có thứ tự, cho phép trùng</strong>, truy cập theo index. Dùng khi cần giữ thứ tự.<br>• <strong>Set</strong> (<code>HashSet</code>, <code>TreeSet</code>) — tập hợp <strong>không trùng lặp</strong>. Dùng để khử trùng; <code>TreeSet</code> còn tự sắp xếp.<br>• <strong>Map</strong> (<code>HashMap</code>) — các cặp <strong>key → value</strong>, tra theo key rất nhanh. Dùng như một "từ điển".<pre><code>List&lt;String&gt; list = new ArrayList&lt;&gt;();     // [a, a, b] — cho trùng
Set&lt;String&gt;  set  = new HashSet&lt;&gt;();       // {a, b}    — bỏ trùng
Map&lt;String,Integer&gt; map = new HashMap&lt;&gt;();  // "a" -&gt; 1</code></pre>`},
 {d:"mid",q:"<code>HashMap</code> hoạt động thế nào? Xử lý va chạm (collision) ra sao?",a:`<code>HashMap</code> lưu cặp key-value vào các "ngăn" (bucket). Khi <code>put</code>: nó tính <code>hashCode()</code> của key để chọn ngăn rồi đặt value vào. Khi <code>get</code>: tính lại hashCode để tới đúng ngăn, rồi dùng <code>equals()</code> tìm đúng key. Nhờ vậy tra cứu trung bình <strong>O(1)</strong>.<br><br><strong>Va chạm (collision)</strong> là khi hai key khác nhau rơi vào cùng một ngăn. Khi đó chúng được nối thành danh sách trong ngăn; từ Java 8, nếu một ngăn quá đông (&gt; 8 phần tử) nó chuyển thành <strong>cây đỏ-đen</strong> để tra cứu còn <strong>O(log n)</strong> thay vì O(n).<div class="tip"><b>Hệ quả:</b> key của HashMap nên là object <strong>immutable</strong> và có <code>hashCode()</code>/<code>equals()</code> đúng (vd String) — nếu không sẽ tìm không ra.</div>`},
 {d:"mid",q:"Phân biệt checked và unchecked exception?",a:`Exception là lỗi xảy ra lúc chạy. Java chia hai loại:<br>• <strong>Checked</strong> (kế thừa <code>Exception</code>, trừ Runtime) — trình biên dịch <strong>bắt buộc</strong> bạn xử lý (try-catch hoặc khai báo <code>throws</code>). Thường là lỗi "ngoài tầm" như file không tồn tại, mất kết nối DB — vd <code>IOException</code>, <code>SQLException</code>.<br>• <strong>Unchecked</strong> (<code>RuntimeException</code>) — không bắt buộc xử lý, thường do <strong>lỗi lập trình</strong> — vd <code>NullPointerException</code>, <code>IllegalArgumentException</code>.<br><br><code>Error</code> (vd <code>OutOfMemoryError</code>) là lỗi nghiêm trọng của JVM, không nên bắt.<pre><code>// checked: phải khai báo throws hoặc try-catch
void read() throws IOException { Files.readString(path); }

// unchecked: không bắt buộc khai báo
int x = 10 / 0;   // ArithmeticException ném lúc chạy</code></pre>`},
 {d:"mid",q:"Interface vs Abstract class — khi nào dùng cái nào?",a:`Cả hai đều để trừu tượng hóa, nhưng:<br>• <strong>Abstract class</strong> — có thể có field (state), constructor, và cả method viết sẵn lẫn method trừu tượng. Một class chỉ kế thừa được <strong>một</strong> abstract class. Hợp cho quan hệ <strong>"is-a"</strong> có code dùng chung.<br>• <strong>Interface</strong> — là "hợp đồng" nêu <em>có thể làm gì</em>; một class <strong>implement nhiều</strong> interface cùng lúc. Từ Java 8 có <code>default</code>/<code>static</code> method. Hợp cho một <strong>"khả năng" (capability)</strong>.<pre><code>abstract class Animal { abstract String sound(); }   // is-a
interface Swimmable { void swim(); }                 // khả năng
class Duck extends Animal implements Swimmable { /* ... */ }</code></pre><div class="tip"><b>Quy tắc nhanh:</b> cần chia sẻ code &amp; state → abstract class; cần nhiều class khác loại cùng có một khả năng → interface.</div>`},
 {d:"mid",q:"Generics (<code>&lt;T&gt;</code>) là gì? Lợi ích?",a:`Generics cho phép viết class/method làm việc với <strong>nhiều kiểu dữ liệu</strong> mà vẫn <strong>an toàn kiểu</strong> (type-safe). Thay vì một <code>List</code> chứa <code>Object</code> (phải ép kiểu, dễ lỗi lúc chạy), bạn khai báo <code>List&lt;String&gt;</code> để trình biên dịch bắt lỗi ngay khi viết.<pre><code>List&lt;String&gt; names = new ArrayList&lt;&gt;();
names.add("Thien");
String s = names.get(0);   // khỏi ép kiểu, an toàn
names.add(123);            // LỖI ngay lúc biên dịch — sai kiểu</code></pre>Chữ <code>T</code> chỉ là tên quy ước cho "một kiểu nào đó" (Type). Lợi ích: ít bug, code tái dùng được, không phải ép kiểu lung tung.`},
 {d:"mid",q:"Sắp xếp object: <code>Comparable</code> vs <code>Comparator</code>?",a:`Muốn sắp xếp danh sách object, Java cần biết "cái nào đứng trước cái nào":<br>• <strong><code>Comparable</code></strong> — <em>thứ tự tự nhiên</em> gắn <strong>bên trong</strong> class (viết <code>compareTo</code>). Mỗi class chỉ một kiểu sắp xếp mặc định.<br>• <strong><code>Comparator</code></strong> — quy tắc sắp xếp đặt <strong>bên ngoài</strong>, linh hoạt, tạo được nhiều kiểu (theo tên, theo tuổi…).<pre><code>// Comparable: thứ tự mặc định (theo tuổi)
class User implements Comparable&lt;User&gt; {
  int age;
  public int compareTo(User o){ return Integer.compare(age, o.age); }
}

// Comparator: sắp theo tên, chọn tùy lúc dùng
users.sort(Comparator.comparing(User::getName));</code></pre>`},
 {d:"mid",q:"Các tính năng Java 8+ bạn hay dùng? (CV ghi Java 21)",a:`Từ Java 8 ngôn ngữ gọn và hiện đại hơn nhiều:<br>• <strong>Lambda</strong> &amp; <strong>Stream API</strong> — xử lý tập hợp theo kiểu khai báo.<br>• <strong><code>Optional</code></strong> — tránh null.<br>• <strong>method reference</strong> (<code>User::getName</code>), <strong>default method</strong> trong interface.<br><br>Mới hơn (CV ghi Java 21 nên nắm): <code>var</code> (10) suy ra kiểu, <strong><code>record</code></strong> (16) viết DTO siêu ngắn, <code>sealed</code> class (17), <strong>switch expression</strong> &amp; <strong>pattern matching</strong>, text block (<code>"""</code>).<pre><code>record User(String name, int age) {}   // tự có constructor, equals, toString
var u = new User("Thien", 25);         // var: khỏi ghi kiểu dài dòng
String label = switch (u.age()) {
  case 0 -&gt; "sơ sinh";
  default -&gt; "đã lớn";
};</code></pre>`},
 {d:"mid",q:"Stream khác vòng lặp thường thế nào? Lazy evaluation là gì?",a:`<strong>Stream</strong> cho bạn xử lý tập hợp theo kiểu "dây chuyền" (pipeline), đọc gần như mô tả ý định thay vì vòng <code>for</code> thủ công: lọc → biến đổi → thu kết quả.<br><br>Pipeline gồm các <strong>intermediate op</strong> (<code>filter</code>, <code>map</code> — <strong>lazy</strong>, chưa chạy gì) và một <strong>terminal op</strong> (<code>collect</code>, <code>toList</code>, <code>forEach</code>) mới thật sự kích hoạt. Không có terminal op thì <strong>không có gì chạy</strong> — đó là "lazy evaluation": chỉ làm khi cần kết quả.<pre><code>List&lt;String&gt; names = users.stream()
    .filter(u -&gt; u.age() &gt;= 18)   // lazy — chưa chạy
    .map(User::getName)           // lazy — chưa chạy
    .toList();                    // terminal -&gt; giờ mới chạy</code></pre><div class="tip"><b>So với for:</b> Stream ngắn, dễ đọc, dễ chuyển song song (<code>parallelStream</code>) — nhưng vòng for vẫn ổn cho logic phức tạp.</div>`},
 {d:"basic",q:"<code>Optional</code> dùng để làm gì?",a:`<code>Optional</code> là một cái "hộp" có thể <strong>chứa giá trị hoặc rỗng</strong>. Nó giúp nói rõ "chỗ này có thể không có dữ liệu" và nhắc bạn xử lý trường hợp rỗng → bớt <code>NullPointerException</code>.<pre><code>Optional&lt;User&gt; found = repo.findById(id);

// thay vì if (user != null) ...
String name = found.map(User::getName)
                   .orElse("Khách");    // rỗng thì trả mặc định

User u = found.orElseThrow();           // rỗng thì ném lỗi</code></pre><div class="tip"><b>Dùng đúng chỗ:</b> <code>Optional</code> hợp cho <strong>kiểu trả về</strong> của method (vd tìm kiếm có thể không thấy). Không nên dùng làm field hay tham số.</div>`},
 {d:"basic",q:"Java là pass-by-value hay pass-by-reference?",a:`Java <strong>luôn pass-by-value</strong> (truyền bản sao). Điểm dễ nhầm là với object: cái được sao chép và truyền vào method là <strong>bản sao của tham chiếu</strong> (địa chỉ), chứ không phải bản thân object.<br><br>Hệ quả: trong method, <strong>sửa thuộc tính</strong> của object thì có tác dụng ra ngoài (vì cùng trỏ tới một object); nhưng <strong>gán lại</strong> tham chiếu (<code>obj = new ...</code>) thì <strong>không</strong> ảnh hưởng biến gốc bên ngoài.<pre><code>void rename(User u){ u.setName("A"); }   // ĐỔI được — sửa thuộc tính
void reset(User u){ u = new User(); }     // KHÔNG đổi biến gốc — chỉ gán lại bản sao</code></pre>`},
 {d:"mid",q:"Garbage Collection (GC) là gì? Lập trình viên cần làm gì?",a:`Trong Java bạn <strong>không phải tự giải phóng bộ nhớ</strong> như C/C++. <strong>Garbage Collector</strong> là cơ chế của JVM tự động dọn những object <strong>không còn ai tham chiếu tới</strong> và trả lại bộ nhớ.<br><br>Bạn không gọi GC thủ công (<code>System.gc()</code> chỉ là "gợi ý", đừng dựa vào). Việc của dev là <strong>không giữ tham chiếu thừa</strong> (vd quên xóa khỏi collection, listener không gỡ) gây <strong>memory leak</strong>.<div class="tip"><b>Lưu ý:</b> GC lo bộ nhớ (heap), nhưng tài nguyên khác (file, kết nối DB) bạn vẫn phải tự đóng — dùng <code>try-with-resources</code>.</div>`},
 {d:"adv",q:"Đa luồng cơ bản: <code>synchronized</code>, <code>volatile</code>, deadlock?",a:`Khi nhiều luồng (thread) cùng truy cập một dữ liệu, dễ sai lệch. Vài khái niệm nền:<br>• <strong><code>synchronized</code></strong> — "khóa" để mỗi lúc chỉ <strong>một luồng</strong> vào vùng tới hạn (vừa loại trừ lẫn nhau, vừa đảm bảo nhìn thấy thay đổi mới nhất).<br>• <strong><code>volatile</code></strong> — đảm bảo mọi luồng luôn đọc <strong>giá trị mới nhất</strong> từ bộ nhớ chính (visibility), nhưng <strong>không</strong> đảm bảo thao tác nguyên tử (vd <code>count++</code> vẫn có thể sai).<br>• <strong>Deadlock</strong> — hai luồng ôm khóa và chờ khóa của nhau mãi mãi. Tránh bằng cách luôn lấy khóa <strong>theo cùng một thứ tự</strong>, hoặc dùng timeout.<pre><code>synchronized void inc(){ count++; }   // mỗi lúc chỉ 1 luồng vào</code></pre>`},
],
oop:[
 {d:"basic",q:`Bốn tính chất (trụ cột) của OOP là gì?`,a:`OOP (lập trình hướng đối tượng) gom dữ liệu và hành vi vào các "đối tượng". Mẹo nhớ 4 trụ cột: <strong>"A PIE"</strong>.<br>• <strong>Abstraction (trừu tượng)</strong> — chỉ lộ cái "làm gì", giấu chi tiết "làm thế nào". Như lái xe: bạn đạp ga, không cần biết động cơ chạy ra sao.<br>• <strong>Polymorphism (đa hình)</strong> — cùng một lệnh gọi, nhiều cách thực hiện (chó kêu "gâu", mèo kêu "meo").<br>• <strong>Inheritance (kế thừa)</strong> — lớp con dùng lại lớp cha (quan hệ is-a).<br>• <strong>Encapsulation (đóng gói)</strong> — giấu dữ liệu bên trong, chỉ cho sửa qua method.<pre><code>abstract class Animal {        // Abstraction
  private String name;         // Encapsulation (field private)
  abstract String sound();
}
class Dog extends Animal {      // Inheritance (is-a)
  String sound(){ return "Gau"; }   // Polymorphism (override)
}</code></pre>`},
 {d:"basic",q:`Class và Object khác nhau thế nào?`,a:`Hình dung đơn giản: <strong>class</strong> là <strong>khuôn làm bánh</strong>, còn <strong>object</strong> là <strong>từng cái bánh</strong> làm ra từ khuôn đó.<br>• <strong>Class</strong> — bản thiết kế (blueprint): mô tả có những thuộc tính gì, làm được việc gì. Viết một lần.<br>• <strong>Object</strong> — thể hiện (instance) cụ thể trong bộ nhớ, tạo bằng <code>new</code>, mỗi object có state (dữ liệu) riêng.<pre><code>class User { String name; }   // khuôn (class)
User u1 = new User();         // bánh 1 (object)
User u2 = new User();         // bánh 2 — state riêng, độc lập u1</code></pre>`},
 {d:"basic",q:`Encapsulation (đóng gói) là gì? Lợi ích ra sao?`,a:`Nói nôm na: <strong>giấu ruột đi, chỉ chừa nút bấm</strong>. Bạn để dữ liệu (field) ở mức <code>private</code> và chỉ cho bên ngoài tác động qua các method công khai (getter/setter hoặc method nghiệp vụ).<br>Lợi ích:<br>• <strong>Kiểm soát hợp lệ</strong> — chặn dữ liệu sai ngay tại cửa (vd số tiền âm).<br>• <strong>Giảm phụ thuộc</strong> — đổi cách lưu bên trong mà bên ngoài không hay biết.<br>• <strong>An toàn</strong> — không ai sửa bậy trạng thái nội bộ.<pre><code>class BankAccount {
  private long balance;                 // giấu đi — không sửa trực tiếp
  public long getBalance(){ return balance; }
  public void deposit(long amount){
    if (amount &lt;= 0) throw new IllegalArgumentException("So tien phai &gt; 0");
    balance += amount;                  // mọi thay đổi đi qua đây
  }
}</code></pre><div class="tip"><b>Mẹo:</b> field để <code>private</code>, phơi ra ngoài càng ít càng tốt — đó là tinh thần "encapsulation".</div>`},
 {d:"basic",q:`Inheritance (kế thừa) là gì? Có nhược điểm gì?`,a:`Kế thừa cho lớp con <strong>dùng lại</strong> field/method của lớp cha và bổ sung/ghi đè thêm. Đây là quan hệ <strong>is-a</strong> ("Manager là một Employee").<br>Nhược điểm cần biết:<br>• <strong>Coupling chặt</strong> — con dính cứng vào cha, sửa cha dễ làm vỡ con (fragile base class).<br>• <strong>Kế thừa sâu</strong> nhiều tầng → khó hiểu, khó bảo trì.<br>• Đôi khi bị lạm dụng chỉ để "xài ké" code, dù không thật sự là is-a.<pre><code>class Employee { double salary(){ return 1000; } }
class Manager extends Employee {
  @Override double salary(){ return super.salary() + 500; }  // dùng lại + thêm
}</code></pre><div class="tip"><b>Mẹo:</b> khi phân vân, ưu tiên <strong>composition</strong> (has-a) thay vì kế thừa (xem câu dưới).</div>`},
 {d:"mid",q:`Polymorphism (đa hình) là gì? Phân biệt compile-time và runtime.`,a:`Đa hình = <strong>một giao diện, nhiều hành vi</strong>. Bạn gọi cùng một "tên lệnh" nhưng tùy đối tượng mà chạy khác nhau. Có hai loại:<br>• <strong>Compile-time (static)</strong> = <strong>overloading</strong> — cùng tên method, khác tham số; trình biên dịch chọn bản nào ngay lúc dịch.<br>• <strong>Runtime (dynamic)</strong> = <strong>overriding</strong> — gọi qua biến kiểu lớp cha nhưng chạy bản của lớp con; quyết định lúc chạy (dynamic dispatch).<pre><code>// Overloading — chốt lúc biên dịch
int sum(int a, int b){ return a + b; }
double sum(double a, double b){ return a + b; }

// Overriding — chốt lúc chạy
Animal a = new Dog();
a.sound();   // in ra "Gau" — chạy bản của Dog, dù biến khai báo kiểu Animal</code></pre>`},
 {d:"mid",q:`Overloading và Overriding khác nhau chỗ nào?`,a:`Hai từ na ná nhau nhưng khác hẳn:<br>• <strong>Overloading (nạp chồng)</strong> — <strong>cùng tên, khác danh sách tham số</strong>, trong cùng một class. Chỉ là "nhiều phiên bản tiện dùng" của một method.<br>• <strong>Overriding (ghi đè)</strong> — lớp con viết lại method của lớp cha với <strong>cùng chữ ký</strong> để đổi hành vi. Nên gắn <code>@Override</code>, không được thu hẹp phạm vi truy cập.<pre><code>class Printer {
  void print(String s){}           // overloading: 2 phiên bản
  void print(int n){}              // cùng tên, khác tham số
}
class ColorPrinter extends Printer {
  @Override void print(String s){} // overriding: cùng chữ ký, đổi cách làm
}</code></pre><div class="tip"><b>Nhớ nhanh:</b> overload = khác tham số (cùng class); override = khác class (cha–con), cùng chữ ký.</div>`},
 {d:"basic",q:`Abstraction khác Encapsulation ở điểm nào?`,a:`Hai khái niệm hay bị lẫn:<br>• <strong>Abstraction (trừu tượng)</strong> — ở mức <strong>thiết kế</strong>: chỉ phơi ra "làm được gì", giấu đi "làm thế nào". Thường qua <code>interface</code>/<code>abstract class</code>. → <em>ẩn độ phức tạp</em>.<br>• <strong>Encapsulation (đóng gói)</strong> — ở mức <strong>hiện thực</strong>: giấu dữ liệu bằng access modifier (<code>private</code>). → <em>ẩn dữ liệu</em>.<br>Ví von: Abstraction là "bảng điều khiển TV chỉ có vài nút"; Encapsulation là "vỏ nhựa che hết mạch điện bên trong".<pre><code>interface PaymentGateway {        // Abstraction: chỉ nói "làm gì"
  boolean pay(long amount);
}
class MomoGateway implements PaymentGateway {
  private String apiKey;          // Encapsulation: giấu dữ liệu
  public boolean pay(long amount){ /* chi tiết bị ẩn */ return true; }
}</code></pre>`},
 {d:"mid",q:`"is-a" và "has-a" là gì? Dùng để làm gì?`,a:`Đây là hai câu hỏi giúp bạn chọn giữa kế thừa và composition:<br>• <strong>is-a ("là một")</strong> → nghĩ tới <strong>inheritance (kế thừa)</strong>. "Dog is-a Animal" ⇒ <code>Dog extends Animal</code>.<br>• <strong>has-a ("có một")</strong> → nghĩ tới <strong>composition</strong> (chứa object khác làm field). "Car has-a Engine" ⇒ Car chứa một Engine.<br>Mẹo kiểm tra: thử đọc to câu "X là một Y" nghe có xuôi không. "Car là một Engine" → vô lý ⇒ đừng kế thừa, hãy để Car <strong>có</strong> Engine.<pre><code>class Dog extends Animal {}           // is-a  -&gt; kế thừa
class Car { private Engine engine; }  // has-a -&gt; composition</code></pre>`},
 {d:"mid",q:`Composition và Inheritance khác gì? Vì sao khuyên "favor composition"?`,a:`<strong>Inheritance</strong> = is-a (kế thừa cha). <strong>Composition</strong> = has-a (chứa object khác và ủy thác việc cho nó). Lời khuyên kinh điển "ưu tiên composition hơn kế thừa" vì:<br>• <strong>Linh hoạt</strong> — đổi được hành vi lúc chạy (tráo object bên trong).<br>• <strong>Ít coupling</strong> — không dính vào chi tiết nội bộ lớp cha.<br>• Tránh cây kế thừa cứng nhắc, dễ vỡ.<br>Chỉ kế thừa khi <strong>thật sự</strong> là is-a.<pre><code>// Inheritance gượng ép — Car đâu "là" Engine?
class Car extends Engine {}

// Composition — Car "có" Engine, tráo loại engine tùy ý
class Car {
  private final Engine engine;
  Car(Engine e){ this.engine = e; }   // bơm engine từ ngoài vào
  void start(){ engine.run(); }        // ủy thác cho engine
}</code></pre>`},
 {d:"mid",q:`Association, Aggregation, Composition khác nhau thế nào?`,a:`Cả ba đều là quan hệ "có liên quan / có chứa", nhưng mức gắn bó <strong>chặt dần</strong>:<br>• <strong>Association</strong> — chỉ "có quan hệ", hai bên <strong>độc lập</strong> (Teacher dạy Student, ai sống nấy sống).<br>• <strong>Aggregation</strong> — "có một" nhưng phần bên trong <strong>tồn tại độc lập</strong>; xóa cái tổng, phần con vẫn còn.<br>• <strong>Composition</strong> — sở hữu <strong>chặt</strong>, vòng đời gắn liền; xóa cái tổng thì phần con cũng mất.<pre><code>class Department {
  List&lt;Employee&gt; staff;   // Aggregation: xóa Department, Employee vẫn tồn tại
}
class House {
  private final List&lt;Room&gt; rooms = new ArrayList&lt;&gt;();  // Composition
}                           // đập nhà thì các Room cũng mất theo</code></pre>`},
 {d:"mid",q:`Coupling và Cohesion là gì? Mục tiêu tốt là gì?`,a:`Hai thước đo chất lượng thiết kế:<br>• <strong>Coupling (độ dính)</strong> — các module phụ thuộc nhau nhiều hay ít. Nên <strong>thấp (loose)</strong> để sửa chỗ này không làm hỏng chỗ kia.<br>• <strong>Cohesion (độ gắn kết)</strong> — các phần bên trong một module có liên quan chặt với nhau không. Nên <strong>cao</strong> — mỗi module làm tốt một việc rõ ràng.<br>Khẩu quyết: <strong>"low coupling, high cohesion"</strong>.<div class="tip"><b>Mẹo:</b> constructor injection + lập trình theo interface (kiểu Spring) giúp giảm coupling, vì class không tự <code>new</code> dependency cụ thể mà nhận từ ngoài.</div>`},
 {d:"basic",q:`Các access modifier trong Java là gì?`,a:`Access modifier quy định "ai được nhìn thấy" field/method. Từ rộng tới hẹp:<br>• <strong><code>public</code></strong> — mọi nơi đều dùng được.<br>• <strong><code>protected</code></strong> — cùng package <strong>và</strong> các lớp con.<br>• <strong>default (package-private)</strong> — không ghi gì cả; chỉ trong cùng package.<br>• <strong><code>private</code></strong> — chỉ trong chính class đó.<br>Đây là công cụ để thực thi encapsulation — field thường để <code>private</code>.<pre><code>public class Account {
  public    int id;    // mọi nơi
  protected int type;  // cùng package + lớp con
  int zone;            // default: chỉ cùng package
  private   int pin;   // chỉ trong class này
}</code></pre>`},
 {d:"mid",q:`Interface và Abstract class — recap nhanh khi nào dùng cái nào?`,a:`Cả hai đều để trừu tượng hóa, nhưng:<br>• <strong>Abstract class</strong> — có thể có field (state), constructor, method viết sẵn lẫn method trừu tượng. Một class chỉ <strong>extends được một</strong>. Hợp quan hệ <strong>is-a</strong> có code dùng chung.<br>• <strong>Interface</strong> — là "hợp đồng" nêu <em>có khả năng gì</em>; một class <strong>implements được nhiều</strong>. Hợp cho một <strong>khả năng (capability)</strong> mà nhiều class khác loại cùng có.<pre><code>abstract class Animal { abstract String sound(); }   // is-a, dùng chung code
interface Swimmable { void swim(); }                 // một khả năng
class Duck extends Animal implements Swimmable { /* ... */ }</code></pre><div class="tip"><b>Quy tắc nhanh:</b> cần chia sẻ code &amp; state → abstract class; cần gắn một khả năng cho nhiều class khác loại → interface.</div>`},
 {d:"mid",q:`SOLID là gì? Giải thích từng chữ dễ hiểu.`,a:`5 nguyên tắc thiết kế giúp code dễ bảo trì:<br>• <strong>S — Single Responsibility</strong>: mỗi class chỉ nên có <strong>một lý do để thay đổi</strong> (làm một việc).<br>• <strong>O — Open/Closed</strong>: <strong>mở để mở rộng, đóng để sửa</strong> — thêm tính năng bằng cách thêm code mới, không sửa code cũ đang chạy ổn.<br>• <strong>L — Liskov Substitution</strong>: lớp con phải <strong>thay thế được</strong> lớp cha mà không gây lỗi bất ngờ.<br>• <strong>I — Interface Segregation</strong>: nhiều interface <strong>nhỏ, chuyên biệt</strong> tốt hơn một interface to ôm đồm.<br>• <strong>D — Dependency Inversion</strong>: phụ thuộc vào <strong>abstraction</strong> (interface), không vào class cụ thể — chính là tinh thần DI của Spring.<pre><code>// Dependency Inversion: phụ thuộc interface, nhận từ ngoài
class OrderService {
  private final PaymentGateway gateway;               // abstraction
  OrderService(PaymentGateway g){ this.gateway = g; } // được inject vào
}</code></pre>`},
 {d:"basic",q:`POJO và DTO là gì?`,a:`Hai thuật ngữ bạn sẽ nghe suốt:<br>• <strong>POJO (Plain Old Java Object)</strong> — chỉ là một object Java <strong>bình thường</strong>: có field + getter/setter, không bị ràng buộc bởi framework đặc biệt nào. "Plain" = thuần, mộc.<br>• <strong>DTO (Data Transfer Object)</strong> — một POJO dùng riêng để <strong>chở dữ liệu qua lại</strong> giữa các tầng (vd controller ↔ client), thường chỉ chứa đúng field cần, không chứa logic.<br>Mục đích DTO: không phơi thẳng Entity (bảng DB) ra ngoài, tránh lộ field nhạy cảm và tách biệt API với cấu trúc DB.<pre><code>// Entity map với bảng DB
class User { Long id; String username; String passwordHash; }

// DTO trả ra ngoài — không có passwordHash
record UserDto(Long id, String username) {}</code></pre>`},
 {d:"mid",q:`Immutability (tính bất biến) là gì? Lợi ích?`,a:`Một object <strong>immutable</strong> là object mà <strong>sau khi tạo xong thì không đổi được state</strong> nữa — muốn "đổi" thì tạo object mới. <code>String</code> trong Java là ví dụ kinh điển.<br>Lợi ích:<br>• <strong>An toàn đa luồng</strong> — không ai sửa được thì khỏi lo tranh chấp giữa các thread.<br>• <strong>Dễ suy luận</strong> — giá trị không bất ngờ đổi sau lưng bạn.<br>• <strong>An toàn làm key</strong> cho <code>HashMap</code>/<code>HashSet</code>.<br>Cách làm: field <code>private final</code>, không có setter, gán hết trong constructor.<pre><code>final class Money {
  private final long amount;        // final, gán 1 lần
  Money(long amount){ this.amount = amount; }
  Money plus(long more){ return new Money(amount + more); } // trả object mới
}</code></pre><div class="tip"><b>Mẹo:</b> <code>record</code> (Java 16+) tạo object bất biến cực gọn.</div>`},
 {d:"adv",q:`Kể vài design pattern thực tế và khi nào dùng?`,a:`Design pattern là <strong>công thức giải quyết sẵn</strong> cho các tình huống thiết kế hay lặp lại. Vài cái thường gặp:<br>• <strong>Singleton</strong> — đảm bảo chỉ một instance (vd config, cache).<br>• <strong>Factory</strong> — tạo object mà không lộ class cụ thể cho bên gọi.<br>• <strong>Builder</strong> — dựng object nhiều tham số theo kiểu dễ đọc.<br>• <strong>Strategy</strong> — đổi thuật toán/cách xử lý lúc chạy.<br>• <strong>Observer</strong> — mô hình pub-sub/sự kiện (ai đăng ký thì được báo).<br>• <strong>Dependency Injection</strong> — Spring dùng khắp nơi.<pre><code>// Factory: giấu class cụ thể
interface Shape { void draw(); }
class ShapeFactory {
  Shape create(String type){
    return type.equals("circle") ? new Circle() : new Square();
  }
}

// Strategy: tráo cách tính phí ship lúc chạy
interface ShippingFee { long calc(Order o); }
class Checkout {
  private ShippingFee strategy;
  void setStrategy(ShippingFee s){ this.strategy = s; }
}</code></pre><div class="tip"><b>Mẹo phỏng vấn:</b> chỉ nêu pattern bạn <strong>đã thực sự dùng</strong> và kể được tình huống cụ thể.</div>`},
 {d:"adv",q:`Vì sao Singleton tự viết tay thường bị coi là anti-pattern?`,a:`Singleton tự code (biến <code>static</code> giữ một instance) nghe tiện nhưng kéo theo nhiều phiền:<br>• <strong>Global state</strong> — như biến toàn cục trá hình, ai cũng sửa được, khó lần ra ai đổi dữ liệu.<br>• <strong>Khó test</strong> — không mock/thay thế được khi viết unit test.<br>• <strong>Ẩn phụ thuộc</strong> — class tự gọi <code>Singleton.getInstance()</code> bên trong, nhìn constructor không biết nó phụ thuộc cái gì.<br>• <strong>Rủi ro đa luồng</strong> nếu khởi tạo không an toàn.<br>Trong Spring, bean <code>singleton</code> do container tạo và <strong>inject</strong> vào nên tránh được hầu hết các nhược điểm trên — đó là lý do ta hiếm khi tự viết Singleton.`},
],
dsa:[
 {d:"basic",q:`Big-O là gì? Các độ phức tạp thường gặp?`,a:`Big-O mô tả <strong>thời gian (hoặc bộ nhớ) tăng nhanh cỡ nào khi input to dần</strong> (n), ở trường hợp xấu nhất. Nó không đo giây cụ thể, mà đo <strong>xu hướng tăng</strong>.<br>Từ nhanh tới chậm:<br>• <strong>O(1)</strong> — hằng số, không phụ thuộc n (tra HashMap).<br>• <strong>O(log n)</strong> — mỗi bước bỏ đi một nửa (binary search).<br>• <strong>O(n)</strong> — tuyến tính, duyệt qua từng phần tử.<br>• <strong>O(n log n)</strong> — sort tốt (merge/quick).<br>• <strong>O(n²)</strong> — hai vòng lặp lồng nhau.<br>• <strong>O(2ⁿ)</strong> — đệ quy mũ, rất chậm.<pre><code>a[0];                       // O(1): chạm đúng 1 phần tử
for (int x : a) sum += x;    // O(n): duyệt hết
for (int i...) for (int j...) {}   // O(n^2): lồng 2 vòng</code></pre>`},
 {d:"basic",q:`Array và LinkedList khác nhau về độ phức tạp?`,a:`Cả hai đều là danh sách, nhưng cách lưu khác nhau:<br>• <strong>Array (ArrayList)</strong> — các phần tử nằm <strong>liền kề</strong> trong bộ nhớ. Truy cập theo chỉ số <strong>O(1)</strong>, nhưng chèn/xóa ở giữa phải dời phần đuôi → <strong>O(n)</strong>.<br>• <strong>LinkedList</strong> — các "mắt xích" nối nhau bằng con trỏ. Thêm/xóa ở đầu-cuối <strong>O(1)</strong>, nhưng lấy phần tử thứ i phải đi lần từ đầu → <strong>O(n)</strong>.<br>Thực tế Array thường <strong>nhanh hơn</strong> nhờ dữ liệu liền nhau (cache locality), nên ~90% trường hợp chọn ArrayList.<pre><code>a[5];     // Array: O(1), nhảy thẳng
// LinkedList muốn phần tử thứ 5 phải đi: node0 -&gt; node1 -&gt; ... -&gt; node5</code></pre>`},
 {d:"basic",q:`HashMap và HashSet: độ phức tạp và khi nào dùng?`,a:`Cả hai dựa trên <strong>hashing</strong>: dùng <code>hashCode()</code> để nhảy thẳng tới "ngăn" chứa dữ liệu, nên thêm/xóa/tra trung bình <strong>O(1)</strong> (xấu nhất O(n) nếu quá nhiều va chạm).<br>• <strong>HashMap</strong> — lưu cặp <strong>key → value</strong>, như một cuốn từ điển. Dùng để tra nhanh theo key, hoặc <strong>đếm tần suất</strong>.<br>• <strong>HashSet</strong> — tập các phần tử <strong>không trùng lặp</strong>. Dùng để khử trùng hoặc kiểm tra "đã thấy chưa".<pre><code>// Đếm số lần xuất hiện mỗi từ, O(n)
Map&lt;String,Integer&gt; count = new HashMap&lt;&gt;();
for (String w : words)
  count.merge(w, 1, Integer::sum);

// Kiểm tra trùng
Set&lt;String&gt; seen = new HashSet&lt;&gt;();
if (!seen.add(w)) System.out.println("Da gap " + w);</code></pre>`},
 {d:"mid",q:`Stack và Queue khác nhau thế nào? Dùng khi nào?`,a:`Khác nhau ở <strong>thứ tự lấy ra</strong>:<br>• <strong>Stack</strong> — <strong>LIFO</strong> (Last In First Out, vào sau ra trước), như chồng đĩa: lấy cái trên cùng. Dùng cho: undo/redo, nút back của trình duyệt, đệ quy, duyệt <strong>DFS</strong>, kiểm tra ngoặc đóng-mở.<br>• <strong>Queue</strong> — <strong>FIFO</strong> (First In First Out, vào trước ra trước), như xếp hàng mua vé. Dùng cho: hàng đợi tác vụ, duyệt <strong>BFS</strong>.<br>Trong Java nên dùng <code>ArrayDeque</code> cho cả hai (nhanh hơn lớp <code>Stack</code> cũ).<pre><code>Deque&lt;Integer&gt; stack = new ArrayDeque&lt;&gt;();
stack.push(1); stack.push(2);
stack.pop();   // 2 (vào sau ra trước)

Deque&lt;Integer&gt; queue = new ArrayDeque&lt;&gt;();
queue.offer(1); queue.offer(2);
queue.poll();  // 1 (vào trước ra trước)</code></pre>`},
 {d:"basic",q:`Recursion (đệ quy) là gì? Có rủi ro gì?`,a:`Đệ quy là hàm <strong>tự gọi chính nó</strong>, chia bài toán lớn thành bài nhỏ hơn cho tới khi chạm <strong>base case</strong> (điều kiện dừng). Hình dung như búp bê Nga lồng nhau: mở mãi tới con bé nhất thì dừng.<br>Hai phần bắt buộc:<br>• <strong>Base case</strong> — điều kiện dừng, thiếu sẽ gọi vô tận.<br>• <strong>Bước đệ quy</strong> — gọi lại với bài toán nhỏ hơn, tiến dần về base case.<br>Rủi ro: <strong>StackOverflowError</strong> nếu thiếu base case hoặc đệ quy quá sâu; đôi khi tốn bộ nhớ/chậm hơn vòng lặp.<pre><code>int factorial(int n) {
  if (n &lt;= 1) return 1;        // base case — dừng
  return n * factorial(n - 1);  // bước đệ quy — nhỏ dần
}</code></pre>`},
 {d:"mid",q:`Binary search (tìm nhị phân): điều kiện và độ phức tạp?`,a:`Ý tưởng như tra từ điển: mở ngay <strong>trang giữa</strong>, nếu từ cần tìm nằm trước thì bỏ nửa sau, nằm sau thì bỏ nửa trước — mỗi bước loại một nửa nên chỉ mất <strong>O(log n)</strong>.<br><strong>Điều kiện bắt buộc: mảng phải được sắp xếp trước.</strong> Nếu chưa sort thì kết quả vô nghĩa.<pre><code>int lo = 0, hi = a.length - 1;
while (lo &lt;= hi) {
  int mid = (lo + hi) &gt;&gt;&gt; 1;          // lấy giữa (tránh tràn số)
  if (a[mid] == target) return mid;
  if (a[mid] &lt; target) lo = mid + 1;  // bỏ nửa trái
  else hi = mid - 1;                  // bỏ nửa phải
}
return -1;  // không thấy</code></pre><div class="tip"><b>Bẫy:</b> quên điều kiện "đã sắp xếp" là lỗi phổ biến nhất khi nói về binary search.</div>`},
 {d:"mid",q:`Làm sao khử vòng lặp lồng O(n²) bằng HashMap?`,a:`Rất nhiều bài "tìm cặp/trùng" theo kiểu ngây thơ là hai vòng lặp lồng nhau = <strong>O(n²)</strong>. Mẹo: <strong>vừa duyệt vừa ghi những gì đã thấy vào HashMap</strong>, rồi tra ngược O(1) → tổng thể còn <strong>O(n)</strong>.<br>Kinh điển là bài <strong>Two Sum</strong>: tìm 2 số cộng lại bằng <code>target</code>.<pre><code>Map&lt;Integer,Integer&gt; seen = new HashMap&lt;&gt;();  // value -&gt; index
for (int i = 0; i &lt; a.length; i++) {
  int need = target - a[i];
  if (seen.containsKey(need))              // đã gặp số bù chưa?
    return new int[]{ seen.get(need), i };
  seen.put(a[i], i);
}
return new int[0];</code></pre><div class="tip"><b>Ý tưởng chung:</b> "đổi bộ nhớ lấy tốc độ" — dùng thêm một HashMap để khỏi quét lại từ đầu.</div>`},
 {d:"mid",q:`Kỹ thuật Two Pointers (hai con trỏ) là gì?`,a:`Thay vì hai vòng lặp lồng nhau, bạn đặt <strong>hai chỉ số</strong> rồi cho chúng di chuyển khéo để chỉ duyệt một lượt → thường <strong>O(n)</strong>. Hai dạng hay gặp:<br>• <strong>Hai đầu đi vào giữa</strong> — trên mảng <strong>đã sắp xếp</strong>, một con trỏ ở đầu, một ở cuối (vd tìm cặp có tổng = target, kiểm tra chuỗi đối xứng).<br>• <strong>Nhanh–chậm</strong> — hai con trỏ chạy khác tốc độ (vd phát hiện vòng lặp trong linked list).<pre><code>// Mảng đã sắp xếp: tìm cặp có tổng = target
int lo = 0, hi = a.length - 1;
while (lo &lt; hi) {
  int sum = a[lo] + a[hi];
  if (sum == target) return true;
  if (sum &lt; target) lo++;   // cần lớn hơn -&gt; dời trái sang phải
  else hi--;                // cần nhỏ hơn -&gt; dời phải sang trái
}
return false;</code></pre>`},
 {d:"mid",q:`Sliding Window (cửa sổ trượt) là gì?`,a:`Hình dung một <strong>khung cửa sổ</strong> trượt dọc theo mảng/chuỗi: thay vì tính lại từ đầu cho mỗi đoạn con, bạn <strong>mở rộng bên phải, thu hẹp bên trái</strong> và cập nhật kết quả dần → biến O(n²) thành <strong>O(n)</strong>. Hợp với các bài "đoạn con liên tiếp" (substring/subarray) thỏa điều kiện nào đó.<br>Có hai kiểu: cửa sổ <strong>cố định</strong> (độ dài k) và cửa sổ <strong>co giãn</strong> (nới/thu theo điều kiện).<pre><code>// Tổng lớn nhất của đoạn con độ dài k (cửa sổ cố định)
int sum = 0;
for (int i = 0; i &lt; k; i++) sum += a[i];
int best = sum;
for (int i = k; i &lt; a.length; i++) {
  sum += a[i] - a[i - k];   // thêm phần tử mới, bỏ phần tử cũ
  best = Math.max(best, sum);
}</code></pre>`},
 {d:"mid",q:`Về thuật toán sắp xếp, cần nắm những gì?`,a:`Bạn không cần thuộc lòng để tự cài, nhưng nên hiểu bức tranh lớn:<br>• <strong>O(n²)</strong> (bubble, insertion, selection) — đơn giản, dễ hiểu nhưng chậm, chỉ hợp dữ liệu nhỏ.<br>• <strong>O(n log n)</strong> (merge sort, quick sort) — thực dụng, dùng trong thực tế.<br>• <strong>Stable sort</strong> — giữ nguyên thứ tự tương đối của các phần tử bằng nhau (quan trọng khi sort theo nhiều tiêu chí).<br>Thực tế hãy dùng sort có sẵn: <code>Arrays.sort</code>, <code>Collections.sort</code>, hoặc <code>list.sort(...)</code>.<pre><code>List&lt;User&gt; users = ...;
users.sort(Comparator.comparing(User::getAge)       // theo tuổi
                     .thenComparing(User::getName)); // bằng tuổi thì theo tên</code></pre>`},
 {d:"mid",q:`Time complexity vs Space complexity — đánh đổi ra sao?`,a:`• <strong>Time complexity</strong> — tốn bao nhiêu <strong>thời gian/bước tính</strong> theo n.<br>• <strong>Space complexity</strong> — tốn bao nhiêu <strong>bộ nhớ phụ</strong> theo n (ngoài input).<br>Thường có <strong>đánh đổi</strong>: dùng thêm bộ nhớ để chạy nhanh hơn, hoặc ngược lại. Ví dụ <strong>memoization</strong> — lưu lại kết quả đã tính để khỏi tính lại — đổi RAM lấy tốc độ.<pre><code>// Fibonacci có nhớ: O(n) thời gian nhờ tốn O(n) bộ nhớ lưu kết quả
Map&lt;Integer,Long&gt; memo = new HashMap&lt;&gt;();
long fib(int n){
  if (n &lt;= 1) return n;
  if (memo.containsKey(n)) return memo.get(n);   // lấy lại, khỏi tính
  long r = fib(n-1) + fib(n-2);
  memo.put(n, r);
  return r;
}</code></pre><div class="tip"><b>Mẹo phỏng vấn:</b> khi phân tích lời giải, nêu <strong>cả hai</strong> (time và space).</div>`},
 {d:"basic",q:`Bài đảo ngược chuỗi (reverse string) làm thế nào?`,a:`Đây là bài "khởi động" hay gặp. Cách nhanh và rõ là dùng <strong>hai con trỏ</strong> hoán đổi đầu với cuối, đi dần vào giữa → <strong>O(n)</strong>, không tốn thêm mảng lớn.<pre><code>char[] c = s.toCharArray();
int i = 0, j = c.length - 1;
while (i &lt; j) {
  char t = c[i]; c[i] = c[j]; c[j] = t;   // đổi chỗ 2 đầu
  i++; j--;
}
String rev = new String(c);</code></pre><div class="tip"><b>Mẹo:</b> cách siêu ngắn <code>new StringBuilder(s).reverse().toString()</code>, nhưng người phỏng vấn thường muốn bạn làm tay để xem bạn hiểu two-pointer.</div>`},
 {d:"mid",q:`Kiểm tra hai chuỗi có phải anagram (đảo chữ) của nhau?`,a:`Anagram = hai chuỗi gồm <strong>cùng các ký tự với cùng số lượng</strong>, chỉ khác thứ tự (vd "listen" và "silent"). Hai cách:<br>• <strong>Sort rồi so sánh</strong> — <strong>O(n log n)</strong>, ngắn gọn.<br>• <strong>Đếm tần suất ký tự</strong> bằng mảng/HashMap — <strong>O(n)</strong>, nhanh hơn.<pre><code>boolean isAnagram(String a, String b){
  if (a.length() != b.length()) return false;
  int[] cnt = new int[26];
  for (char c : a.toCharArray()) cnt[c - 'a']++;   // chuỗi a: +1
  for (char c : b.toCharArray())
    if (--cnt[c - 'a'] &lt; 0) return false;           // chuỗi b: -1, âm là lệch
  return true;
}</code></pre>`},
 {d:"mid",q:`Cây (tree) và cây nhị phân tìm kiếm (BST) cơ bản là gì?`,a:`<strong>Tree</strong> là cấu trúc phân cấp dạng cha–con (như cây thư mục): có một <strong>gốc (root)</strong>, mỗi node có các node con, node không con gọi là <strong>lá (leaf)</strong>.<br><strong>BST (Binary Search Tree)</strong> là cây nhị phân (mỗi node tối đa 2 con) có quy tắc: <strong>con trái &lt; node &lt; con phải</strong>. Nhờ vậy tìm/thêm/xóa chỉ mất <strong>O(log n)</strong> nếu cây cân bằng (xấu nhất O(n) nếu cây bị lệch thành "chuỗi").<pre><code>class Node { int val; Node left, right; }

boolean search(Node n, int target){
  if (n == null) return false;
  if (target == n.val) return true;
  return target &lt; n.val ? search(n.left, target)   // nhỏ hơn -&gt; sang trái
                        : search(n.right, target); // lớn hơn -&gt; sang phải
}</code></pre>`},
 {d:"mid",q:`Duyệt BFS và DFS khác nhau thế nào (nói nôm na)?`,a:`Hai cách đi thăm hết các node của cây/đồ thị:<br>• <strong>BFS (Breadth-First, theo bề rộng)</strong> — thăm <strong>từng tầng một</strong>, gần trước xa sau, như sóng lan tỏa. Dùng <strong>Queue</strong>. Hợp tìm <strong>đường ngắn nhất</strong> (ít bước nhất).<br>• <strong>DFS (Depth-First, theo chiều sâu)</strong> — <strong>lao sâu theo một nhánh</strong> tới cùng rồi mới quay lại nhánh khác, như đi mê cung bám một bên tường. Dùng <strong>Stack</strong> hoặc đệ quy. Hợp bài duyệt toàn bộ, tìm đường, dò ngược (backtracking).<pre><code>// BFS: dùng Queue
Queue&lt;Node&gt; q = new ArrayDeque&lt;&gt;();
q.offer(root);
while (!q.isEmpty()) {
  Node n = q.poll();
  visit(n);
  if (n.left != null)  q.offer(n.left);
  if (n.right != null) q.offer(n.right);
}</code></pre><div class="tip"><b>Nhớ cặp đôi:</b> BFS đi với Queue, DFS đi với Stack/đệ quy.</div>`},
 {d:"mid",q:`Làm sao chọn cấu trúc dữ liệu phù hợp cho bài toán?`,a:`Hãy hỏi "thao tác nào mình làm nhiều nhất?" rồi chọn theo đó:<br>• Cần <strong>tra nhanh theo key / đếm / khử trùng</strong> → <strong>HashMap / HashSet</strong> (O(1)).<br>• Cần <strong>giữ thứ tự, truy cập theo chỉ số</strong> → <strong>ArrayList</strong>.<br>• Cần <strong>vào sau ra trước</strong> → <strong>Stack</strong>; <strong>vào trước ra trước</strong> → <strong>Queue</strong>.<br>• Cần <strong>luôn lấy phần tử nhỏ/lớn nhất</strong> → <strong>PriorityQueue (heap)</strong>.<br>• Cần <strong>dữ liệu luôn được sắp xếp</strong> theo key → <strong>TreeMap / TreeSet</strong> (O(log n)).<div class="tip"><b>Mẹo:</b> trong phỏng vấn, nói to lý do chọn — vd "em dùng HashMap để tra O(1)" — người chấm đánh giá cả cách bạn chọn công cụ.</div>`},
 {d:"basic",q:`Quy trình làm một bài coding interview nên như thế nào?`,a:`Đừng lao vào code ngay. Trình tự an toàn:<br>1. <strong>Làm rõ đề</strong> — hỏi lại input/output, ví dụ, và các <strong>edge case</strong> (mảng rỗng, trùng, số âm, null).<br>2. <strong>Nêu hướng brute-force trước</strong> — giải pháp ngây thơ cũng được, miễn chạy đúng.<br>3. <strong>Tối ưu</strong> — chỉ rõ Big-O hiện tại và cách giảm (HashMap? two-pointer? sort?).<br>4. <strong>Code sạch</strong> — tên biến rõ ràng, chia nhỏ.<br>5. <strong>Test tay</strong> — chạy thử với ví dụ và edge case.<br><strong>Think aloud (nói to suy nghĩ)</strong> xuyên suốt — người phỏng vấn chấm cả <strong>cách tư duy</strong>, không chỉ đáp án cuối.<div class="tip"><b>Mẹo:</b> kẹt thì cứ nói hướng đang nghĩ; im lặng lâu là điều tệ nhất trong phỏng vấn.</div>`},
],
spring:[
 {d:"basic",q:`IoC và Dependency Injection (DI) là gì? Giải thích thật dễ.`,a:`Bình thường object A cần object B thì A tự <code>new B()</code> — A phải tự lo. <strong>IoC (Inversion of Control, đảo ngược điều khiển)</strong> lật ngược việc đó: <strong>framework (Spring) đứng ra tạo và lắp ráp object giúp bạn</strong>, bạn không tự <code>new</code> nữa.<br><strong>DI (Dependency Injection)</strong> là cách hiện thực IoC: Spring <strong>"tiêm" (inject)</strong> các dependency vào object (thường qua constructor).<br>Ví von: thay vì tự đi mua từng linh kiện lắp máy, bạn khai báo "tôi cần cái này" rồi Spring mang tới tận nơi.<pre><code>@Service
class OrderService {
  private final OrderRepository repo;
  OrderService(OrderRepository repo){   // KHÔNG tự new OrderRepository
    this.repo = repo;                   // Spring tự đưa vào
  }
}</code></pre><div class="tip"><b>Lợi ích:</b> code lỏng (loose coupling), dễ test (tráo bản giả/mock), dễ thay đổi.</div>`},
 {d:"mid",q:`Có mấy kiểu inject? Vì sao ưu tiên constructor injection?`,a:`Ba kiểu:<br>• <strong>Constructor injection</strong> — tiêm qua constructor (khuyến nghị).<br>• <strong>Setter injection</strong> — tiêm qua setter (cho dependency không bắt buộc).<br>• <strong>Field injection</strong> — <code>@Autowired</code> gắn thẳng lên field (ngắn nhưng nên tránh).<br>Vì sao chọn <strong>constructor</strong>:<br>• Field có thể để <code>final</code> → <strong>bất biến</strong>, không bị đổi hay null.<br>• <strong>Dễ test</strong> — chỉ cần <code>new</code> và truyền mock vào.<br>• Lộ ngay <strong>phụ thuộc vòng (circular dependency)</strong> lúc khởi động để sửa sớm.<pre><code>@Service
class OrderService {
  private final OrderRepository repo;
  private final PaymentGateway gateway;
  OrderService(OrderRepository repo, PaymentGateway gateway){  // constructor
    this.repo = repo;
    this.gateway = gateway;
  }
}</code></pre><div class="tip"><b>Mẹo:</b> chỉ một constructor thì khỏi cần ghi <code>@Autowired</code>, Spring tự hiểu.</div>`},
 {d:"basic",q:`<code>@Autowired</code> dùng để làm gì?`,a:`<code>@Autowired</code> bảo Spring: "chỗ này cần một bean, bạn tự tìm trong container và lắp vào giúp". Spring tìm bean <strong>theo kiểu (type)</strong>; nếu có nhiều bean cùng kiểu thì phân giải thêm theo tên hoặc <code>@Qualifier</code>.<br>Có thể đặt trên constructor, setter hoặc field — nhưng nhớ: <strong>với constructor duy nhất thì không cần ghi</strong> <code>@Autowired</code>.<pre><code>@Service
class ReportService {
  private final UserRepository userRepo;
  ReportService(UserRepository userRepo){   // tự autowired, khỏi ghi
    this.userRepo = userRepo;
  }
}</code></pre><div class="tip"><b>Nhiều bean cùng kiểu?</b> dùng <code>@Qualifier("tenBean")</code> hoặc <code>@Primary</code> để chọn đúng cái.</div>`},
 {d:"basic",q:`<code>@Component</code>, <code>@Service</code>, <code>@Repository</code>, <code>@Controller</code> khác gì nhau?`,a:`Cả bốn đều nói với Spring "hãy quét class này và tạo bean từ nó". Về mặt kỹ thuật <code>@Service</code>, <code>@Repository</code>, <code>@Controller</code> đều là <strong>trường hợp đặc biệt của <code>@Component</code></strong>. Khác nhau ở <strong>ý nghĩa (và một ít hành vi)</strong> để code rõ tầng nào ra tầng nấy:<br>• <strong><code>@Component</code></strong> — bean tổng quát, không thuộc tầng nào cụ thể.<br>• <strong><code>@Service</code></strong> — tầng <strong>nghiệp vụ (business logic)</strong>.<br>• <strong><code>@Repository</code></strong> — tầng <strong>truy cập dữ liệu</strong>; thêm tính năng <strong>dịch exception</strong> DB sang <code>DataAccessException</code>.<br>• <strong><code>@Controller</code> / <code>@RestController</code></strong> — tầng <strong>web</strong> (nhận request).<div class="tip"><b>Mẹo:</b> dùng đúng annotation theo tầng giúp người đọc hiểu kiến trúc ngay, dù phần lớn chúng tương đương nhau.</div>`},
 {d:"basic",q:`<code>@RestController</code> và <code>@Controller</code> khác nhau ra sao?`,a:`• <strong><code>@Controller</code></strong> — kiểu MVC truyền thống: method trả về <strong>tên view</strong> (trang HTML/template như Thymeleaf) để render ra giao diện.<br>• <strong><code>@RestController</code></strong> = <code>@Controller</code> + <code>@ResponseBody</code> — method trả <strong>thẳng dữ liệu vào body</strong> (thường là JSON), hợp làm <strong>REST API</strong>.<br>Nói gọn: xây API cho frontend/mobile gọi thì dùng <code>@RestController</code>; render trang phía server thì dùng <code>@Controller</code>.<pre><code>@RestController
@RequestMapping("/api/users")
class UserApi {
  @GetMapping("/{id}")
  UserDto get(@PathVariable Long id){
    return service.findById(id);   // tự chuyển thành JSON
  }
}</code></pre>`},
 {d:"basic",q:`Bean scope là gì? Scope mặc định của Spring?`,a:`Scope quy định <strong>Spring tạo bao nhiêu instance của một bean và dùng chung thế nào</strong>:<br>• <strong><code>singleton</code> (mặc định)</strong> — <strong>chỉ một instance</strong> cho cả container, mọi chỗ xài chung.<br>• <strong><code>prototype</code></strong> — <strong>mỗi lần lấy tạo một cái mới</strong>.<br>• <strong><code>request</code></strong> — một instance mỗi HTTP request (web).<br>• <strong><code>session</code></strong> — một instance mỗi phiên người dùng (web).<br>Lưu ý quan trọng: vì singleton dùng chung, bean singleton phải <strong>stateless</strong> (không giữ dữ liệu riêng của từng request) mới an toàn đa luồng.<pre><code>@Service                     // mặc định singleton
class PriceCalculator { /* nên stateless */ }

@Component
@Scope("prototype")           // mỗi lần lấy là một cái mới
class ShoppingCart { }</code></pre>`},
 {d:"mid",q:`Vòng đời (lifecycle) của một bean trong Spring gồm các bước nào?`,a:`Spring quản bean từ lúc sinh tới lúc hủy:<br>1. <strong>Khởi tạo</strong> — Spring <code>new</code> bean (gọi constructor).<br>2. <strong>Inject dependency</strong> — bơm các bean phụ thuộc vào.<br>3. <strong>Hook khởi tạo</strong> — chạy method đánh dấu <code>@PostConstruct</code> (mở kết nối, nạp cache…).<br>4. <strong>Sẵn sàng phục vụ</strong> — bean được dùng suốt vòng đời ứng dụng.<br>5. <strong>Hủy</strong> — khi app tắt, chạy <code>@PreDestroy</code> để dọn tài nguyên.<pre><code>@Service
class CacheService {
  @PostConstruct
  void init(){ /* nạp dữ liệu ban đầu */ }

  @PreDestroy
  void cleanup(){ /* đóng kết nối, giải phóng */ }
}</code></pre><div class="tip"><b>Lưu ý:</b> <code>@PreDestroy</code> chỉ chạy đều cho scope <strong>singleton</strong>; bean <code>prototype</code> thì Spring không gọi hủy giúp.</div>`},
 {d:"mid",q:`Spring Boot auto-configuration và starter hoạt động thế nào?`,a:`Hai thứ làm Spring Boot "chạy được ngay, ít cấu hình":<br>• <strong>Starter</strong> — một "gói combo" dependency. Vd thêm <code>spring-boot-starter-web</code> là có luôn Spring MVC, Tomcat nhúng, Jackson… khỏi khai báo từng cái.<br>• <strong>Auto-configuration</strong> — Spring Boot <strong>nhìn classpath</strong> và tự cấu hình bean hợp lý <strong>theo điều kiện</strong> (<code>@ConditionalOnClass</code>, <code>@ConditionalOnMissingBean</code>). Vd thấy driver DB trên classpath thì tự tạo <code>DataSource</code>.<br>Bạn luôn <strong>đè được</strong> bằng cách tự khai báo bean hoặc chỉnh <code>application.yml</code>.<pre><code>@SpringBootApplication   // bật auto-configuration + component scan
public class App {
  public static void main(String[] args){
    SpringApplication.run(App.class, args);
  }
}</code></pre>`},
 {d:"basic",q:`<code>@SpringBootApplication</code> gồm những annotation nào?`,a:`Nó là "3 trong 1" — gộp ba annotation hay đi cùng nhau:<br>• <strong><code>@Configuration</code></strong> — cho phép khai báo bean bằng method <code>@Bean</code>.<br>• <strong><code>@EnableAutoConfiguration</code></strong> — bật cơ chế tự cấu hình theo classpath.<br>• <strong><code>@ComponentScan</code></strong> — quét package hiện tại và con của nó để tìm <code>@Component</code>/<code>@Service</code>/… tạo bean.<div class="tip"><b>Mẹo:</b> đặt class <code>@SpringBootApplication</code> ở package <strong>gốc</strong> để <code>@ComponentScan</code> quét được toàn bộ project.</div>`},
 {d:"mid",q:`Cấu hình theo nhiều môi trường (profiles) làm thế nào?`,a:`Mỗi môi trường (dev, staging, prod) cần cấu hình khác nhau (DB, log, secret) mà <strong>không phải sửa code</strong>. Spring dùng <strong>profiles</strong>:<br>• Tách file theo môi trường: <code>application-dev.yml</code>, <code>application-prod.yml</code>, cộng với <code>application.yml</code> dùng chung.<br>• Kích hoạt bằng <code>spring.profiles.active=prod</code> (đặt trong file, biến môi trường, hoặc tham số dòng lệnh).<br>• Gắn <code>@Profile("dev")</code> lên bean để bean đó chỉ tạo ở môi trường tương ứng.<pre><code># application.yml
spring:
  profiles:
    active: dev

# application-prod.yml  (chỉ dùng khi active=prod)
spring:
  datasource:
    url: jdbc:mysql://prod-db:3306/app</code></pre><div class="tip"><b>Mẹo:</b> đừng commit secret thật vào file; truyền qua biến môi trường khi deploy.</div>`},
 {d:"adv",q:`<code>@Transactional</code> là gì? Giải thích "giao dịch" và lưu ý quan trọng.`,a:`Một <strong>transaction (giao dịch)</strong> là nhóm thao tác DB phải <strong>"được ăn cả, ngã về không"</strong>: hoặc tất cả thành công (<strong>commit</strong>), hoặc có lỗi thì <strong>hoàn tác hết (rollback)</strong>, không để nửa vời. Ví dụ chuyển tiền: trừ tài khoản A và cộng tài khoản B phải cùng thành công.<br><code>@Transactional</code> bọc cả method vào một giao dịch (qua <strong>AOP proxy</strong>). Mặc định rollback khi gặp <strong>RuntimeException</strong> (checked exception <strong>không</strong> rollback trừ khi khai báo <code>rollbackFor</code>).<pre><code>@Transactional
public void transfer(Long from, Long to, long amount){
  accountRepo.debit(from, amount);
  accountRepo.credit(to, amount);   // nếu dòng này lỗi =&gt; rollback cả debit
}</code></pre><div class="tip"><b>Bẫy:</b> chỉ chạy khi gọi <strong>qua proxy</strong>. Gọi một method <code>@Transactional</code> từ method khác <strong>trong cùng class</strong> (self-invocation) sẽ KHÔNG kích hoạt; method cũng phải <code>public</code>.</div>`},
 {d:"adv",q:`Propagation và isolation trong <code>@Transactional</code> là gì?`,a:`Hai tùy chọn tinh chỉnh giao dịch:<br>• <strong>Propagation (lan truyền)</strong> — khi một method có transaction gọi method khác cũng có transaction thì xử lý sao:<br>&nbsp;&nbsp;◦ <code>REQUIRED</code> (mặc định) — dùng transaction đang có, chưa có thì tạo mới.<br>&nbsp;&nbsp;◦ <code>REQUIRES_NEW</code> — luôn mở transaction mới, tạm ngưng cái cũ (vd ghi log kiểm toán phải commit riêng).<br>• <strong>Isolation (mức cô lập)</strong> — các transaction chạy song song "nhìn thấy" dữ liệu của nhau tới đâu (<code>READ_COMMITTED</code>, <code>REPEATABLE_READ</code>…); cô lập càng cao càng an toàn nhưng càng chậm.<pre><code>@Transactional(propagation = Propagation.REQUIRES_NEW)
public void writeAuditLog(String msg){ /* commit độc lập */ }</code></pre>`},
 {d:"mid",q:`Xử lý lỗi tập trung với <code>@ControllerAdvice</code> / <code>@ExceptionHandler</code>?`,a:`Thay vì mỗi controller tự <code>try-catch</code> lặp đi lặp lại, bạn gom xử lý lỗi về <strong>một chỗ</strong>:<br>• <strong><code>@RestControllerAdvice</code></strong> — một lớp "trực" bắt exception ném ra từ <strong>mọi</strong> controller.<br>• <strong><code>@ExceptionHandler</code></strong> — đánh dấu method xử lý một loại exception cụ thể, trả response chuẩn (mã lỗi, message, thời điểm).<br>Lợi ích: controller gọn, định dạng lỗi <strong>đồng nhất</strong> toàn hệ thống.<pre><code>@RestControllerAdvice
class ApiExceptionHandler {
  @ExceptionHandler(EntityNotFoundException.class)
  ResponseEntity&lt;ApiError&gt; handle(EntityNotFoundException e){
    return ResponseEntity.status(404)
        .body(new ApiError("NOT_FOUND", e.getMessage()));
  }
}</code></pre>`},
 {d:"mid",q:`Validate dữ liệu request bằng <code>@Valid</code> thế nào?`,a:`Đừng tự viết hàng loạt <code>if</code> kiểm tra. <strong>Bean Validation</strong> cho bạn gắn luật ngay trên DTO bằng annotation, rồi Spring tự kiểm:<br>• Gắn <code>@NotNull</code>, <code>@NotBlank</code>, <code>@Size</code>, <code>@Email</code>, <code>@Min</code>… lên field của DTO.<br>• Thêm <code>@Valid</code> trước tham số trong controller để bật kiểm tra.<br>• Sai luật → Spring ném <code>MethodArgumentNotValidException</code>, bạn bắt trong <code>@RestControllerAdvice</code> để trả danh sách lỗi cho client.<pre><code>record CreateUserReq(
  @NotBlank String username,
  @Email    String email,
  @Size(min = 8) String password
) {}

@PostMapping("/users")
UserDto create(@Valid @RequestBody CreateUserReq req){ ... }</code></pre>`},
 {d:"mid",q:`DTO và Entity khác nhau thế nào? Vì sao nên tách?`,a:`• <strong>Entity</strong> — object ánh xạ <strong>một bảng trong DB</strong> (gắn <code>@Entity</code>), do JPA/Hibernate quản lý.<br>• <strong>DTO (Data Transfer Object)</strong> — object dùng để <strong>chở dữ liệu ra/vào API</strong>, chỉ chứa đúng field cần cho client.<br>Vì sao không trả thẳng Entity ra ngoài:<br>• <strong>Giấu field nhạy cảm</strong> (vd <code>passwordHash</code>).<br>• <strong>Tách API khỏi DB</strong> — đổi cấu trúc bảng mà không làm vỡ hợp đồng API.<br>• Tránh lỗi lazy-loading/vòng lặp khi serialize Entity sang JSON.<pre><code>@Entity
class User { @Id Long id; String username; String passwordHash; }

record UserDto(Long id, String username) {}   // ra ngoài — không có passwordHash</code></pre>`},
 {d:"mid",q:`AOP (lập trình hướng khía cạnh) là gì, nói nôm na?`,a:`Có những việc <strong>lặp lại ở rất nhiều nơi</strong> nhưng không phải nghiệp vụ chính: ghi log, đo thời gian, kiểm tra quyền, mở transaction. Nếu rải <code>try/log</code> khắp method thì rối. <strong>AOP</strong> cho phép <strong>tách các mối quan tâm xuyên suốt (cross-cutting concern) đó ra một chỗ</strong> rồi "chèn" tự động vào quanh method.<br>Nôm na như "người gác cửa": trước/sau khi method chạy, AOP tự chèn thêm hành động mà method không cần biết. Spring hiện thực bằng <strong>proxy</strong> — đó cũng là cách <code>@Transactional</code> và <code>@PreAuthorize</code> hoạt động.<pre><code>@Aspect @Component
class TimingAspect {
  @Around("execution(* com.app.service..*(..))")
  Object logTime(ProceedingJoinPoint pjp) throws Throwable {
    long t = System.currentTimeMillis();
    Object result = pjp.proceed();          // chạy method gốc
    log.info("Ton {} ms", System.currentTimeMillis() - t);
    return result;
  }
}</code></pre>`},
 {d:"mid",q:`Spring Boot Actuator để làm gì?`,a:`Actuator cung cấp sẵn các <strong>endpoint giám sát &amp; vận hành</strong> cho app chạy thật, khỏi tự code:<br>• <strong><code>/actuator/health</code></strong> — app còn sống không, DB/dịch vụ phụ thuộc ổn không (rất hay dùng cho health check của Kubernetes/load balancer).<br>• <strong><code>/actuator/metrics</code></strong> — số liệu: bộ nhớ, CPU, số request…<br>• <strong><code>/actuator/info</code></strong> — thông tin build/phiên bản.<br>Thêm dependency <code>spring-boot-starter-actuator</code> là có. Nhớ <strong>giới hạn quyền truy cập</strong> vì các endpoint này lộ thông tin nội bộ.<pre><code># application.yml — chỉ phơi vài endpoint
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics</code></pre>`},
 {d:"mid",q:`Filter và Interceptor trong Spring khác nhau chỗ nào?`,a:`Cả hai đều "chặn giữa đường" request để xử lý thêm, nhưng ở <strong>tầng khác nhau</strong>:<br>• <strong>Filter (Servlet)</strong> — nằm <strong>ngoài cùng</strong>, chạy <strong>trước</strong> cả <code>DispatcherServlet</code>, làm việc với request/response thô. Hợp cho: xác thực (JWT), CORS, nén, logging thô. JWT filter thường kế thừa <code>OncePerRequestFilter</code>.<br>• <strong>Interceptor (Spring MVC)</strong> — nằm <strong>bên trong</strong> Spring MVC, chạy <strong>quanh handler</strong> và biết được sẽ gọi controller nào (truy cập handler/model). Hợp cho: kiểm tra quyền theo handler, đo thời gian xử lý, thêm dữ liệu chung vào model.<pre><code>public class JwtFilter extends OncePerRequestFilter {
  protected void doFilterInternal(HttpServletRequest req,
      HttpServletResponse res, FilterChain chain) {
    // đọc header Authorization, verify token, set SecurityContext
    chain.doFilter(req, res);
  }
}</code></pre>`},
],
security:[
 {d:"basic",q:"Authentication vs Authorization khác nhau thế nào?",a:`Hai từ nghe giống nhau nhưng là hai bước khác hẳn:<br>• <strong>Authentication (xác thực)</strong> — trả lời "bạn <strong>là ai</strong>?". Đây là bước đăng nhập: kiểm tra username/password, OTP, vân tay… để chắc chắn bạn đúng là chủ tài khoản.<br>• <strong>Authorization (phân quyền)</strong> — trả lời "bạn <strong>được làm gì</strong>?". Sau khi biết bạn là ai, hệ thống mới xét bạn có quyền xem/sửa/xóa tài nguyên nào.<br><br>Luôn <strong>xác thực trước, phân quyền sau</strong>. Ví dụ đời thường: vào tòa nhà bạn quẹt thẻ để chứng minh mình là nhân viên (authentication), nhưng chỉ sếp mới mở được cửa phòng server (authorization).<pre><code>Đăng nhập đúng mật khẩu    -&gt; Authentication OK (bạn là Thien)
Thien bấm nút "Xóa user"   -&gt; Authorization: Thien có role ADMIN không?</code></pre>`},
 {d:"basic",q:"Xác thực bằng session và bằng token (JWT) khác nhau ra sao?",a:`Sau khi đăng nhập, server cần "nhớ" bạn ở các request sau. Có hai cách:<br>• <strong>Session (stateful)</strong> — server tạo một phiên và <strong>lưu trong bộ nhớ/DB của server</strong>, rồi gửi cho client một <code>sessionId</code> (thường qua cookie). Mỗi request server tra sessionId để biết bạn là ai. Nhược điểm: server phải giữ trạng thái, khó mở rộng ra nhiều máy.<br>• <strong>Token (stateless)</strong> — server <strong>không lưu gì cả</strong>, chỉ ký một <code>JWT</code> chứa sẵn thông tin bạn rồi đưa client. Mỗi request client gửi kèm token, server chỉ cần verify chữ ký. Dễ scale ngang, hợp API/microservice.<br><br>Hình dung đơn giản: session giống "gửi đồ ở quầy rồi cầm vé số" (quầy phải nhớ đồ của bạn); token giống "tấm vé có đóng dấu niêm phong" (ai cũng kiểm tra được mà không cần hỏi quầy).`},
 {d:"basic",q:"JWT là gì và gồm những phần nào?",a:`<strong>JWT</strong> (JSON Web Token) là một chuỗi <strong>tự chứa thông tin và đã được ký</strong>, dùng để chứng minh "tôi đã đăng nhập" mà server không phải lưu phiên. Nó gồm <strong>3 phần ngăn nhau bằng dấu chấm</strong>: <code>header.payload.signature</code>.<br>• <strong>Header</strong> — ghi thuật toán ký (vd <code>HS256</code>) và loại token.<br>• <strong>Payload</strong> — các "claim" như <code>sub</code> (user id), <code>role</code>, <code>exp</code> (hạn), <code>iat</code> (thời điểm phát).<br>• <strong>Signature</strong> — chữ ký của (header + payload) bằng secret/khóa riêng, để chống sửa.<br><br><strong>Rất quan trọng:</strong> payload chỉ được <strong>Base64Url encode chứ KHÔNG mã hóa</strong> — ai cũng giải ra đọc được, nên <strong>tuyệt đối không nhét dữ liệu nhạy cảm</strong> (mật khẩu, số thẻ…) vào.<pre><code>eyJhbGciOiJIUzI1NiJ9                     // header  {"alg":"HS256"}
.eyJzdWIiOiIxMiIsInJvbGUiOiJBRE1JTiJ9    // payload {"sub":"12","role":"ADMIN"}
.K3nq8sT...                              // signature = ky(header+payload, secret)</code></pre>`},
 {d:"mid",q:"Mô tả luồng xác thực JWT từ lúc đăng nhập đến các request sau.",a:`Hình dung JWT như một "tấm vé đã đóng dấu": lấy vé một lần, rồi chìa ra mỗi lần cần.<br>1. Client gửi <strong>username + password</strong> lên API login.<br>2. Server kiểm tra đúng -&gt; <strong>ký một JWT</strong> (nhét user id, role, hạn) rồi trả về.<br>3. Client lưu token, và ở <strong>mỗi request sau</strong> gửi kèm header <code>Authorization: Bearer &lt;token&gt;</code>.<br>4. Một <strong>filter</strong> ở server bắt request, <strong>verify chữ ký + hạn</strong>; nếu hợp lệ thì tạo <code>Authentication</code> và đặt vào <code>SecurityContext</code>.<br>5. Controller/service chạy, biết "ai đang gọi" qua SecurityContext.<br><br>Điểm cốt lõi: server <strong>stateless</strong> — không lưu session, mọi thứ cần thiết đã nằm trong token.<pre><code>POST /login  {user, pass}      -&gt; 200 { token: "eyJ..." }
GET  /orders
Authorization: Bearer eyJ...   -&gt; filter verify -&gt; controller chạy</code></pre>`},
 {d:"mid",q:"Payload của JWT ai cũng đọc được — vậy sao vẫn an toàn?",a:`Đúng là <strong>đọc được</strong> (chỉ là Base64), nhưng <strong>sửa thì không được mà không bị phát hiện</strong>. Lý do nằm ở <strong>signature</strong>: server ký (header + payload) bằng một <strong>secret/khóa riêng chỉ server biết</strong>. Nếu kẻ gian đổi <code>role</code> từ USER thành ADMIN, chữ ký cũ không còn khớp với payload mới, mà hắn không có secret để ký lại -&gt; server verify thấy sai và <strong>từ chối</strong>.<br><br>Vậy an toàn của JWT phụ thuộc hai điều: <strong>giữ bí mật khóa ký</strong> và <strong>luôn verify chữ ký ở server</strong> (đừng chỉ decode rồi tin). Thuật toán hay dùng: HS256 (chung một secret) hoặc RS256 (cặp khóa công khai/riêng).<div class="tip"><b>Bẫy:</b> đừng bao giờ tin payload mà bỏ qua bước verify — "decode" khác "verify". Và đừng để secret yếu hoặc lọt vào source code.</div>`},
 {d:"mid",q:"Access token và Refresh token khác nhau, dùng để làm gì?",a:`Chia token làm hai để <strong>cân bằng giữa tiện lợi và an toàn</strong>:<br>• <strong>Access token</strong> — sống <strong>ngắn</strong> (vài phút đến ~1 giờ), gửi kèm <strong>mỗi request</strong> để truy cập API. Vì hạn ngắn nên nếu lỡ bị lộ, thiệt hại cũng chỉ trong thời gian ngắn.<br>• <strong>Refresh token</strong> — sống <strong>lâu</strong> (ngày/tuần), <strong>không gửi mỗi request</strong>, chỉ dùng để xin một access token mới khi cái cũ hết hạn. Cần lưu an toàn (httpOnly cookie hoặc DB).<br><br>Nhờ vậy người dùng không phải đăng nhập lại liên tục, mà access token vẫn giữ hạn ngắn cho an toàn.<pre><code>Access token hết hạn
-&gt; POST /refresh  (gửi refresh token)
-&gt; nhận access token mới, dùng tiếp</code></pre>`},
 {d:"mid",q:"Nên lưu JWT ở đâu phía client: localStorage hay cookie?",a:`Không có chỗ nào hoàn hảo, mỗi nơi "sợ" một kiểu tấn công khác nhau:<br>• <strong>localStorage</strong> — JS đọc/ghi dễ, tiện gắn vào header. Nhưng <strong>dính XSS</strong>: nếu trang bị chèn script độc, script đọc được token và trộm đi.<br>• <strong>Cookie <code>httpOnly</code></strong> — JS <strong>không đọc được</strong> nên an toàn trước XSS, nhưng cookie tự động gửi kèm nên <strong>dính CSRF</strong> (phải chống thêm bằng SameSite/CSRF token).<br><br>Hướng thực dụng thường thấy: để <strong>access token</strong> trong bộ nhớ (biến JS, mất khi reload) và <strong>refresh token</strong> trong cookie <code>httpOnly</code> + <code>Secure</code> + <code>SameSite</code>. Nhưng quan trọng nhất vẫn là <strong>chặn XSS từ gốc</strong>.<div class="tip"><b>Mẹo:</b> dù chọn cách nào, luôn dùng HTTPS và đặt hạn token ngắn để giảm thiệt hại khi lộ.</div>`},
 {d:"adv",q:"JWT stateless thì làm sao logout hay thu hồi token?",a:`Đây là điểm yếu cố hữu: một JWT đã ký thì <strong>còn hợp lệ cho tới khi hết hạn</strong>, server không "nhớ" nó để hủy ngang. Vài cách xử lý:<br>• <strong>Hạn ngắn + refresh token</strong> — logout thì xóa refresh token; access token sẽ tự chết sau vài phút.<br>• <strong>Blacklist/denylist</strong> — lưu các token đã logout vào Redis/DB cho tới khi chúng hết hạn, filter kiểm tra danh sách này (đánh đổi: không còn hoàn toàn stateless).<br>• <strong>Token version</strong> — lưu một số version trong DB của user; khi đổi mật khẩu/logout-all thì tăng version, token mang version cũ bị từ chối.<br><br>Chọn cách nào là <strong>trade-off</strong> giữa tính stateless và khả năng thu hồi tức thì.`},
 {d:"basic",q:"Lưu mật khẩu trong DB thế nào cho đúng? Salt là gì?",a:`Nguyên tắc vàng: <strong>không bao giờ lưu mật khẩu dạng gốc (plaintext)</strong>, cũng không mã hóa hai chiều. Thay vào đó <strong>băm một chiều (hash)</strong> bằng thuật toán chuyên cho mật khẩu như <strong>BCrypt</strong> rồi lưu kết quả băm. Khi login, băm lại mật khẩu người dùng nhập và so với giá trị đã lưu — không cần (và không thể) khôi phục mật khẩu gốc.<br><br><strong>Salt</strong> là một chuỗi ngẫu nhiên thêm vào mỗi mật khẩu trước khi băm, để hai người đặt cùng mật khẩu vẫn cho hai giá trị băm khác nhau -&gt; chống <strong>rainbow table</strong> (bảng tra băm dựng sẵn). BCrypt <strong>tự sinh và nhúng salt</strong> vào chuỗi kết quả nên bạn không phải quản lý riêng.<pre><code>// Spring Security
PasswordEncoder enc = new BCryptPasswordEncoder();
String hash = enc.encode(rawPassword);        // lưu hash này vào DB
boolean ok  = enc.matches(rawPassword, hash); // lúc login so khớp</code></pre><div class="tip"><b>Mẹo:</b> BCrypt còn "chậm có chủ đích" (cost factor) để làm nản lòng brute-force; đừng dùng MD5/SHA-1 cho mật khẩu.</div>`},
 {d:"mid",q:"Spring Security \"filter chain\" là gì? Giải thích nôm na.",a:`Nói nôm na, filter chain là một <strong>dãy trạm kiểm soát</strong> mà <strong>mọi request phải đi qua trước khi tới controller</strong>. Mỗi filter lo một việc nhỏ rồi chuyền request sang filter kế tiếp.<br><br>Ví dụ các "trạm" tiêu biểu: trạm đọc token (<code>Authorization</code> header), trạm kiểm tra CORS, trạm kiểm tra CSRF, trạm phân quyền URL… Nếu một trạm thấy không hợp lệ (vd token sai) thì chặn luôn và trả <strong>401/403</strong>, request không bao giờ chạm tới code nghiệp vụ của bạn.<br><br>Khi làm JWT, bạn thường tự viết một filter đọc + verify token rồi <strong>chèn nó vào chuỗi</strong> trước trạm xác thực mặc định.<pre><code>Request -&gt; [CORS] -&gt; [JWT filter] -&gt; [Authorization] -&gt; Controller
                  (sai token thì dừng tại đây, trả 401)</code></pre>`},
 {d:"mid",q:"<code>SecurityContext</code> / <code>SecurityContextHolder</code> dùng để làm gì?",a:`Sau khi xác thực xong, Spring Security cần một chỗ để <strong>cất thông tin "ai đang gọi request này"</strong> cho các tầng sau dùng. Chỗ đó là <strong><code>SecurityContext</code></strong>, chứa một đối tượng <code>Authentication</code> (tên user, các quyền/role…).<br><br><strong><code>SecurityContextHolder</code></strong> là nơi giữ context đó, mặc định gắn theo <strong>từng thread</strong> của request. Nhờ vậy ở bất kỳ đâu trong service bạn cũng lấy ra được user hiện tại mà không phải truyền tay qua từng hàm.<pre><code>Authentication auth = SecurityContextHolder
    .getContext().getAuthentication();
String username = auth.getName();   // user đang đăng nhập</code></pre><div class="tip"><b>Lưu ý:</b> vì gắn theo thread, ở môi trường bất đồng bộ/đa luồng phải cẩn thận khi truyền context sang thread khác.</div>`},
 {d:"adv",q:"Cấu hình <code>SecurityFilterChain</code> (Spring Security 6) gồm những gì?",a:`Ở Spring Security 6 bạn khai báo một <strong>bean <code>SecurityFilterChain</code></strong> thay cho kiểu <code>WebSecurityConfigurerAdapter</code> cũ. Những thứ thường cấu hình:<br>• <strong>Phân quyền URL</strong> qua <code>authorizeHttpRequests</code> (cho public <code>/login</code>, còn lại bắt xác thực).<br>• <strong>CSRF</strong>: bật cho web dùng cookie, thường tắt cho API JWT stateless.<br>• <strong>Session</strong>: đặt <code>STATELESS</code> để không tạo session.<br>• <strong>JWT filter</strong>: thêm <strong>trước</strong> <code>UsernamePasswordAuthenticationFilter</code>.<br>• <strong>CORS</strong> và xử lý ngoại lệ (401 khi chưa đăng nhập, 403 khi thiếu quyền).<pre><code>http
  .csrf(c -&gt; c.disable())
  .sessionManagement(s -&gt; s.sessionCreationPolicy(STATELESS))
  .authorizeHttpRequests(a -&gt; a
      .requestMatchers("/login").permitAll()
      .anyRequest().authenticated())
  .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);</code></pre>`},
 {d:"mid",q:"RBAC là gì? \"Button-level authorization\" nghĩa là sao?",a:`<strong>RBAC (Role-Based Access Control)</strong> là phân quyền <strong>theo vai trò</strong>: user được gán <strong>role</strong> (ADMIN, STAFF…), mỗi role có một bộ <strong>permission</strong>. Thay vì gán quyền cho từng người, bạn gán theo vai trò cho gọn và dễ quản lý.<br><br><strong>Button-level authorization</strong> là phân quyền mịn tới từng nút/chức năng trên UI: ví dụ chỉ ADMIN mới thấy nút "Xóa". Nhưng nhớ nguyên tắc: <strong>UI ẩn nút chỉ để cho đẹp, backend vẫn phải kiểm tra lại quyền ở API</strong> — vì kẻ xấu có thể gọi thẳng API mà không qua UI.<pre><code>UI:  if (user.hasPerm("USER_DELETE")) showDeleteButton();
API: @PreAuthorize("hasAuthority('USER_DELETE')")  // chốt chặn thật ở đây
     void deleteUser(Long id){ ... }</code></pre>`},
 {d:"mid",q:"Phân quyền ở tầng method với <code>@PreAuthorize</code> hoạt động thế nào?",a:`<code>@PreAuthorize</code> cho bạn gắn luật phân quyền <strong>ngay trên method</strong>; Spring dùng AOP kiểm tra <strong>trước khi method chạy</strong>, không đạt thì ném <code>AccessDeniedException</code> (403). Cú pháp dùng biểu thức SpEL như <code>hasRole</code>, <code>hasAuthority</code>.<br><br>Nó hợp cho phân quyền <strong>theo chức năng</strong>. Còn phân quyền <strong>theo dữ liệu</strong> (chỉ được sửa bản ghi của chính mình — gọi là ownership) thì cần biểu thức phức tạp hơn hoặc kiểm tra thủ công trong service.<pre><code>@PreAuthorize("hasRole('ADMIN')")
public void deleteUser(Long id){ ... }

// phân quyền theo dữ liệu: chỉ sửa hồ sơ của chính mình
@PreAuthorize("#userId == authentication.name")
public void updateProfile(String userId){ ... }</code></pre><div class="tip"><b>Lưu ý:</b> nhớ bật <code>@EnableMethodSecurity</code> thì các annotation này mới có hiệu lực.</div>`},
 {d:"mid",q:"CORS là gì và xử lý ở đâu?",a:`<strong>CORS (Cross-Origin Resource Sharing)</strong> là cơ chế của <strong>trình duyệt</strong>: mặc định nó chặn JavaScript ở origin A (vd <code>localhost:3000</code>) gọi API ở origin B (vd <code>localhost:8080</code>) khác tên miền/cổng, để tránh trang độc lạm dụng phiên của bạn.<br><br>Để cho phép, <strong>server</strong> phải khai báo origin/method/header được chấp nhận qua các header <code>Access-Control-Allow-*</code>. Với request "phức tạp", trình duyệt còn gửi trước một request <strong>preflight</strong> (<code>OPTIONS</code>) để hỏi phép.<br><br>Điểm hay nhầm: CORS <strong>không phải tính năng bảo mật của server</strong> mà là luật của trình duyệt — nó không ngăn được Postman/curl. Trong Spring: cấu hình <code>CorsConfigurationSource</code> toàn cục hoặc <code>@CrossOrigin</code> trên controller.`},
 {d:"mid",q:"CSRF là gì? Dùng JWT có cần chống CSRF không?",a:`<strong>CSRF (Cross-Site Request Forgery)</strong>: kẻ gian lừa trình duyệt bạn <strong>tự động gửi kèm cookie</strong> tới một trang bạn đang đăng nhập, để thực hiện hành động thay bạn (vd chuyển tiền) mà bạn không hay biết. Mấu chốt là <strong>cookie được gửi tự động</strong>.<br><br>Vậy nên:<br>• Nếu JWT đặt trong <strong>header <code>Authorization</code></strong> (không qua cookie) thì trình duyệt không tự gửi kèm, nên thường <strong>có thể tắt CSRF</strong>.<br>• Nếu token/phiên nằm trong <strong>cookie</strong> thì <strong>vẫn phải chống CSRF</strong>: dùng CSRF token, hoặc cookie <code>SameSite</code>, hoặc kiểm tra Origin/Referer.`},
 {d:"mid",q:"OAuth2 là gì? (giải thích ngắn gọn)",a:`<strong>OAuth2</strong> là một chuẩn cho phép bạn <strong>cấp quyền cho ứng dụng thứ ba truy cập dữ liệu của mình mà không phải đưa mật khẩu</strong>. Đây chính là cái bạn thấy ở nút "Đăng nhập bằng Google/Facebook".<br><br>Hình dung như <strong>chìa khóa khách sạn (valet key)</strong>: bạn đưa nhân viên một chìa chỉ mở được cửa xe và nổ máy, chứ không đưa chìa mở cốp — tức cấp quyền giới hạn chứ không trao toàn quyền.<br>• Thay vì đưa mật khẩu, app nhận một <strong>access token</strong> có phạm vi (scope) giới hạn từ nhà cung cấp (Google…).<br>• Phân biệt nhanh: <strong>OAuth2</strong> lo <em>authorization</em> (cấp quyền truy cập tài nguyên), còn <strong>OpenID Connect</strong> xây trên OAuth2 để lo <em>authentication</em> (bạn là ai khi "đăng nhập bằng Google").`},
],
websec:[
 {d:"basic",q:"OWASP Top 10 là gì?",a:`<strong>OWASP</strong> là một tổ chức phi lợi nhuận về bảo mật ứng dụng, còn <strong>OWASP Top 10</strong> là danh sách <strong>10 nhóm rủi ro bảo mật web phổ biến và nguy hiểm nhất</strong>, cập nhật vài năm một lần. Xem nó như một <strong>checklist nền</strong> khi thiết kế và review bảo mật.<br><br>Vài mục tiêu biểu để bạn hình dung:<br>• <strong>Broken Access Control</strong> — phân quyền hở (đang đứng #1).<br>• <strong>Injection</strong> — SQL/command injection.<br>• <strong>Cryptographic Failures</strong> — mã hóa/băm sai cách, lộ dữ liệu.<br>• <strong>Security Misconfiguration</strong> — cấu hình sơ hở.<br><br>Không cần thuộc lòng cả 10 mục; quan trọng là <strong>hiểu bản chất vài mục hay gặp và cách phòng</strong>.`},
 {d:"basic",q:"Vì sao nguyên tắc \"không bao giờ tin client\" lại quan trọng?",a:`Mọi thứ chạy ở phía client — JavaScript, giá trị ẩn trong form, kiểm tra hợp lệ, việc ẩn nút — đều <strong>nằm trong tầm kiểm soát của người dùng</strong>, nên kẻ xấu có thể xem, sửa hoặc bỏ qua hết. Chúng không cần dùng trình duyệt của bạn: chỉ cần Postman/curl là gọi thẳng API với dữ liệu tùy ý.<br><br>Hệ quả thực tế:<br>• Validate ở client chỉ để UX; <strong>server phải validate lại</strong>.<br>• Ẩn nút "Xóa" trên UI không phải là bảo mật; <strong>API vẫn phải kiểm tra quyền</strong>.<br>• Giá tiền, quyền, id người dùng… <strong>không bao giờ tin giá trị client gửi lên</strong> mà phải tự xác định/kiểm tra ở server.<pre><code>// Client gửi: { productId: 10, price: 0 }   &lt;- đừng tin "price"!
// Server tự tra giá thật từ DB theo productId</code></pre>`},
 {d:"mid",q:"SQL Injection là gì? Cách chống?",a:`<strong>SQL Injection</strong> xảy ra khi bạn <strong>nối thẳng dữ liệu người dùng vào câu SQL</strong>; kẻ tấn công nhập chuỗi đặc biệt để "thoát ra" và chèn lệnh SQL của riêng chúng, nhờ đó đọc/sửa/xóa dữ liệu trái phép.<br><br>Cách chống chính:<br>• <strong>Prepared statement / tham số hóa</strong> — tách câu lệnh và dữ liệu, dữ liệu luôn bị coi là giá trị chứ không phải lệnh (quan trọng nhất).<br>• Dùng <strong>ORM</strong> (JPA, MyBatis <code>#{}</code>) vốn đã tham số hóa sẵn.<br>• <strong>Validate input</strong> và cho DB user <strong>quyền tối thiểu</strong>.<pre><code>// NGUY HIỂM: nối chuỗi, nhập  ' OR '1'='1  là lộ hết
"SELECT * FROM users WHERE name = '" + input + "'"

// AN TOÀN: tham số hóa, dấu ? là một giá trị
jdbc.query("SELECT * FROM users WHERE name = ?", input);
// MyBatis: #{name}   |   JPA: :name</code></pre>`},
 {d:"mid",q:"XSS là gì? Có mấy loại và chống thế nào?",a:`<strong>XSS (Cross-Site Scripting)</strong> là khi kẻ tấn công <strong>chèn được mã JavaScript độc chạy trong trình duyệt của nạn nhân</strong> (vd để trộm cookie/token, giả giao diện). Gốc rễ: dữ liệu người dùng bị nhét vào HTML mà không xử lý.<br><br>Ba loại hay nhắc:<br>• <strong>Stored</strong> — script độc lưu trong DB (vd ô bình luận) rồi phát cho mọi người xem.<br>• <strong>Reflected</strong> — script nằm trong URL/tham số, phản chiếu lại ngay trong trang trả về.<br>• <strong>DOM-based</strong> — do chính JS phía client ghi dữ liệu chưa an toàn vào DOM.<br><br>Chống: <strong>escape output</strong> theo ngữ cảnh, tránh <code>innerHTML</code> với dữ liệu người dùng, đặt <strong>Content-Security-Policy</strong>. May là React/framework hiện đại <strong>tự escape</strong> khi bạn render bằng <code>{value}</code>.<pre><code>// NGUY HIỂM: thẻ &lt;script&gt; của attacker sẽ chạy
el.innerHTML = userInput;

// AN TOÀN
el.textContent = userInput;   // React: {userInput} tự escape</code></pre>`},
 {d:"mid",q:"CSRF là gì? Cách chống?",a:`<strong>CSRF (Cross-Site Request Forgery)</strong>: khi bạn đang đăng nhập trang A, kẻ gian dụ bạn mở một trang độc; trang này âm thầm gửi request tới A, và trình duyệt <strong>tự động đính kèm cookie phiên</strong> của bạn -&gt; A tưởng chính bạn thao tác và thực hiện hành động (chuyển tiền, đổi email…).<br><br>Điểm mấu chốt là <strong>cookie được gửi tự động</strong>. Cách chống:<br>• <strong>CSRF token</strong> — một mã bí mật ngẫu nhiên nhúng trong form/trang mà trang độc không đoán được.<br>• Cookie <strong><code>SameSite</code></strong> (Lax/Strict) để không gửi cookie trong request đến từ trang khác.<br>• Kiểm tra <strong>Origin/Referer</strong>.<br><br>Mẹo: nếu xác thực bằng <strong>JWT trong header</strong> (không qua cookie) thì thường miễn nhiễm CSRF, vì không có gì được gửi tự động.`},
 {d:"mid",q:"Broken Access Control (OWASP #1) là gì? IDOR?",a:`<strong>Broken Access Control</strong> là lỗi <strong>phân quyền hở</strong>: người dùng truy cập được thứ lẽ ra không được — xem đơn hàng của người khác, gọi API chỉ dành cho admin, sửa dữ liệu không thuộc về mình.<br><br>Một dạng kinh điển là <strong>IDOR (Insecure Direct Object Reference)</strong>: API nhận thẳng một id từ client và trả dữ liệu mà <strong>không kiểm tra id đó có thuộc về người đang gọi không</strong>. Đổi <code>id=123</code> thành <code>id=124</code> trên URL là xem được dữ liệu người khác.<br><br>Cách chống: <strong>kiểm tra quyền ở server mỗi request</strong> (không tin client), kiểm tra <strong>ownership</strong>, áp dụng <strong>deny-by-default</strong> (mặc định cấm, chỉ mở cái cho phép), và dùng RBAC.<pre><code>// Hở: trả đơn theo id mà không xét chủ sở hữu
GET /orders/124   -&gt; trả luôn

// Đúng: chỉ trả nếu đơn thuộc về user hiện tại
order.ownerId == currentUser.id ? ok : 403</code></pre>`},
 {d:"basic",q:"Hash, Encrypt và Encode khác nhau thế nào?",a:`Ba thứ hay bị gọi nhầm là "mã hóa" nhưng mục đích khác hẳn:<br>• <strong>Encode (mã hóa định dạng)</strong> — vd Base64, chỉ <strong>đổi cách biểu diễn</strong> dữ liệu, <strong>ai cũng giải ngược được</strong>, KHÔNG có tính bảo mật.<br>• <strong>Encrypt (mã hóa)</strong> — <strong>hai chiều</strong>, có thể giải lại <strong>nếu có khóa</strong>. Dùng cho dữ liệu nhạy cảm <em>cần đọc lại</em> (vd số thẻ).<br>• <strong>Hash (băm)</strong> — <strong>một chiều</strong>, <strong>không khôi phục được</strong> dữ liệu gốc. Dùng cho mật khẩu (BCrypt + salt) và kiểm tra toàn vẹn.<pre><code>Encode:  "hi" -&gt; "aGk="      (ai cũng đổi lại được)
Encrypt: "hi" -&gt; "9f2x.."    (giải lại được nếu có khóa)
Hash:    "hi" -&gt; "a1b2c3.."  (không đảo ngược)</code></pre><div class="tip"><b>Bẫy phỏng vấn:</b> "Base64 có bảo mật không?" — KHÔNG, nó chỉ là encode.</div>`},
 {d:"mid",q:"HTTPS/TLS bảo vệ điều gì? Khác HTTP ra sao?",a:`HTTP gửi dữ liệu dạng <strong>văn bản trần (plaintext)</strong> — ai đứng giữa đường (wifi công cộng, ISP…) cũng đọc và sửa được. <strong>HTTPS</strong> là HTTP chạy trên <strong>TLS</strong>, đem lại 3 thứ:<br>• <strong>Bảo mật (confidentiality)</strong> — mã hóa dữ liệu nên kẻ nghe lén chỉ thấy chuỗi vô nghĩa.<br>• <strong>Toàn vẹn (integrity)</strong> — phát hiện nếu dữ liệu bị sửa giữa đường.<br>• <strong>Xác thực server (authentication)</strong> — qua <strong>certificate</strong> do CA cấp, bạn biết mình đang nói chuyện đúng server chứ không phải kẻ giả mạo (chống MITM).<br><br>Nhờ đó mật khẩu, token… không bị lộ trên đường truyền. <strong>Production bắt buộc dùng HTTPS</strong>, và nên bật <code>Strict-Transport-Security</code> để ép trình duyệt luôn dùng HTTPS.`},
 {d:"mid",q:"Lưu secret / API key thế nào cho an toàn?",a:`Sai lầm phổ biến nhất là <strong>hardcode secret vào source rồi commit lên git</strong> — một khi đã vào lịch sử git thì coi như lộ, kể cả sau này xóa đi. Nguyên tắc:<br>• <strong>Tách khỏi code</strong> — để trong <strong>biến môi trường</strong> hoặc secret manager (Vault, AWS Secrets Manager…).<br>• File <code>.env</code> phải nằm trong <code>.gitignore</code>, không bao giờ commit.<br>• <strong>Xoay (rotate)</strong> secret định kỳ và ngay khi nghi bị lộ; cấp <strong>quyền tối thiểu</strong> cho mỗi key.<pre><code># KHÔNG hardcode trong source
String key = "sk_live_123...";   // SAI

# Dùng biến môi trường
export DB_PASSWORD="..."

# .gitignore
.env</code></pre><div class="tip"><b>Lỡ commit secret?</b> Coi như đã lộ — phải xoay/thu hồi key ngay, không chỉ xóa commit là xong.</div>`},
 {d:"mid",q:"Nên validate input ở đâu? Vì sao cần cả hai phía?",a:`Validate ở <strong>client</strong> cho trải nghiệm nhanh (báo lỗi tức thì, đỡ gọi server thừa), <strong>NHƯNG chỉ là lớp tiện lợi</strong> — kẻ xấu bỏ qua được dễ dàng bằng Postman, sửa request, hay tắt JS. Vì vậy <strong>bắt buộc validate lại ở server</strong>, đó mới là lớp phòng thủ thật.<br><br>Nên ưu tiên <strong>whitelist</strong> (chỉ chấp nhận các giá trị hợp lệ đã định nghĩa) hơn <strong>blacklist</strong> (chặn vài giá trị xấu — dễ sót). Kiểm tra kiểu, độ dài, định dạng, khoảng giá trị.<pre><code>// Server (Spring) validate bằng annotation
record SignupReq(
  @Email String email,
  @Size(min = 8) String password,
  @Min(0) int age) {}
// controller: @Valid @RequestBody SignupReq req</code></pre>`},
 {d:"basic",q:"Những security header nào nên bật?",a:`Vài HTTP header giúp trình duyệt tự bảo vệ người dùng, bật là "được bảo mật gần như miễn phí":<br>• <strong><code>Content-Security-Policy</code></strong> — giới hạn nguồn script/ảnh được tải, <strong>chống XSS</strong> mạnh.<br>• <strong><code>Strict-Transport-Security</code> (HSTS)</strong> — ép trình duyệt luôn dùng HTTPS.<br>• <strong><code>X-Content-Type-Options: nosniff</code></strong> — cấm trình duyệt "đoán" kiểu file (tránh bị lừa chạy script).<br>• <strong><code>X-Frame-Options</code></strong> (hoặc CSP <code>frame-ancestors</code>) — <strong>chống clickjacking</strong> bằng cách cấm nhúng trang vào iframe.<br><br>Thường cấu hình ở <strong>reverse proxy</strong> (Nginx) hoặc trong Spring Security. Không tốn nhiều công mà giảm kha khá rủi ro.`},
 {d:"basic",q:"Nguyên tắc \"least privilege\" (đặc quyền tối thiểu) là gì?",a:`<strong>Least privilege</strong>: mỗi người dùng, dịch vụ hay thành phần chỉ được cấp <strong>đúng số quyền tối thiểu cần để làm việc của nó, không hơn</strong>. Mục đích: nếu một tài khoản/dịch vụ bị chiếm, thiệt hại cũng bị <strong>giới hạn trong phạm vi quyền ít ỏi đó</strong>.<br><br>Ví dụ áp dụng:<br>• DB user của app chỉ cần <code>SELECT/INSERT/UPDATE</code> trên vài bảng, <strong>không cấp quyền DROP/admin</strong>.<br>• API key của dịch vụ A chỉ gọi được đúng scope cần, không toàn quyền.<br>• Nhân viên mới không mặc định có quyền xóa dữ liệu.<br><br>Đi kèm là tư duy <strong>deny-by-default</strong>: mặc định từ chối mọi thứ, chỉ mở ra những gì thực sự cần.`},
 {d:"mid",q:"Rate limiting là gì? Giúp chống tấn công nào?",a:`<strong>Rate limiting</strong> là <strong>giới hạn số request</strong> mà một client (theo IP, theo user, theo API key) được gửi trong một khoảng thời gian; vượt ngưỡng thì trả lỗi <strong>429 Too Many Requests</strong>. Nó giúp chống:<br>• <strong>Brute-force</strong> mật khẩu/OTP — không cho thử hàng nghìn lần mỗi phút.<br>• <strong>Credential stuffing</strong>, quét/cào dữ liệu, và giảm tải khi bị <strong>DoS</strong>.<br><br>Với màn đăng nhập, thường kết hợp thêm: <strong>khóa tạm tài khoản</strong> sau vài lần sai, <strong>CAPTCHA</strong>, và độ trễ tăng dần.<pre><code>POST /login  x100 lần/phút từ 1 IP
-&gt; vượt ngưỡng -&gt; 429 Too Many Requests (chặn tạm)</code></pre><div class="tip"><b>Mẹo:</b> đặt rate limit ở tầng gateway/reverse proxy để chặn sớm, trước khi chạm tới app.</div>`},
 {d:"mid",q:"Clickjacking là gì và chống thế nào?",a:`<strong>Clickjacking</strong> ("cướp cú click"): kẻ xấu <strong>nhúng trang thật của bạn vào một iframe trong suốt</strong> và phủ nó lên trang mồi của chúng. Nạn nhân tưởng đang bấm nút trên trang mồi (vd "Nhận quà"), thực ra bấm trúng nút trên trang thật (vd "Chuyển tiền", "Xóa tài khoản") đang bị giấu bên dưới.<br><br>Chống bằng cách <strong>cấm trang bị nhúng vào iframe của site khác</strong>:<br>• Header <strong><code>X-Frame-Options: DENY</code></strong> (hoặc <code>SAMEORIGIN</code>).<br>• Hoặc CSP: <code>frame-ancestors 'none'</code> (cách hiện đại, linh hoạt hơn).`},
 {d:"mid",q:"Security misconfiguration và lộ dữ liệu nhạy cảm — cần tránh gì?",a:`Nhiều vụ rò rỉ không do hacker giỏi, mà do <strong>cấu hình cẩu thả</strong>. Những thứ nên tránh:<br>• <strong>Bật debug/stacktrace ở production</strong> — thông báo lỗi chi tiết làm lộ cấu trúc DB, đường dẫn, phiên bản. Hãy trả lỗi chung chung cho client, log chi tiết ở server.<br>• <strong>Dùng mật khẩu/credential mặc định</strong>, mở cổng quản trị ra Internet, bật liệt kê thư mục.<br>• <strong>Ghi dữ liệu nhạy cảm vào log</strong> (mật khẩu, token, số thẻ) — tuyệt đối không.<br>• Để hở endpoint quản trị (vd <code>/actuator</code>) không bảo vệ.<br><br>Nguyên tắc: <strong>cứng hóa (harden) cấu hình</strong>, tắt những gì không dùng, và thông báo lỗi "đủ dùng" chứ không "quá nhiều".`},
 {d:"adv",q:"Vì sao thư viện bên thứ ba cũng là rủi ro bảo mật?",a:`Ứng dụng của bạn kéo theo hàng trăm thư viện (dependency); chỉ cần <strong>một thư viện có lỗ hổng đã biết (CVE)</strong> là cả hệ thống dính — như vụ Log4Shell của Log4j. Đây là mục <strong>"Vulnerable and Outdated Components"</strong> trong OWASP.<br><br>Cách giảm rủi ro:<br>• <strong>Quét phụ thuộc</strong> định kỳ (OWASP Dependency-Check, <code>npm audit</code>, Snyk, Dependabot).<br>• <strong>Cập nhật</strong> bản vá kịp thời, bỏ thư viện không còn được bảo trì.<br>• Chỉ thêm thư viện thật sự cần (giảm bề mặt tấn công).<br><br>Rộng hơn là tư duy <strong>defense in depth (phòng thủ nhiều lớp)</strong>: đừng dựa vào một lớp bảo vệ duy nhất — kết hợp validate, phân quyền, mã hóa, giám sát… để một lớp thủng thì lớp khác còn đỡ.`},
],
orm:[
 {d:"basic",q:"JPA, Hibernate và Spring Data JPA quan hệ với nhau thế nào?",a:`Ba cái tên hay đi cùng nhau nhưng ở ba tầng khác nhau:<br>• <strong>JPA</strong> (Jakarta/Java Persistence API) — chỉ là <strong>đặc tả (spec), một bộ interface/quy ước</strong> cho ORM. Bản thân JPA không chạy được gì.<br>• <strong>Hibernate</strong> — một <strong>hiện thực (implementation)</strong> cụ thể của JPA, thứ thực sự sinh SQL và làm việc với DB (phổ biến nhất).<br>• <strong>Spring Data JPA</strong> — một lớp <strong>tiện ích của Spring bọc trên JPA/Hibernate</strong>, giúp bạn chỉ cần khai báo interface repository là có sẵn CRUD, query theo tên method, phân trang…<br><br>Hình dung: JPA là "bản vẽ chuẩn phích cắm", Hibernate là "cái phích thật", Spring Data JPA là "ổ cắm thông minh" cắm vào cho tiện.<pre><code>interface UserRepo extends JpaRepository&lt;User, Long&gt; {
  List&lt;User&gt; findByEmail(String email);  // tự sinh query, khỏi viết SQL
}</code></pre>`},
 {d:"basic",q:"ORM là gì? Nó giải quyết vấn đề gì?",a:`<strong>ORM (Object-Relational Mapping)</strong> là lớp <strong>ánh xạ giữa object trong code và bảng trong CSDL quan hệ</strong>: mỗi class ~ một bảng, mỗi object ~ một dòng, mỗi field ~ một cột. Nhờ đó bạn thao tác với object Java thay vì phải viết tay SQL cho mọi thứ.<br><br>Nó gỡ "cái lệch pha" giữa hai thế giới (gọi là <em>object-relational impedance mismatch</em>) và mang lại:<br>• <strong>Tự sinh SQL cho CRUD</strong> — đỡ viết lặp JDBC dài dòng.<br>• <strong>Quản lý trạng thái entity</strong>, dirty checking, lazy loading, cache.<br>• Code gọn, bớt boilerplate, dễ đổi DB.<br><br>Đánh đổi: ORM che bớt SQL nên nếu không hiểu bản chất, dễ gặp vấn đề hiệu năng (vd N+1 query).`},
 {d:"basic",q:"Entity là gì? Giải thích <code>@Entity</code>, <code>@Id</code>, <code>@GeneratedValue</code>.",a:`<strong>Entity</strong> là một class Java được <strong>ánh xạ tới một bảng</strong> trong DB; mỗi object của nó tương ứng một dòng. Vài annotation cơ bản:<br>• <strong><code>@Entity</code></strong> — đánh dấu class này là một entity (JPA sẽ quản lý).<br>• <strong><code>@Table(name="...")</code></strong> — chỉ định tên bảng (tùy chọn, mặc định lấy tên class).<br>• <strong><code>@Id</code></strong> — đánh dấu field làm <strong>khóa chính</strong>.<br>• <strong><code>@GeneratedValue</code></strong> — để DB/JPA <strong>tự sinh giá trị khóa</strong> (vd auto-increment).<br>• <strong><code>@Column</code></strong> — tùy chỉnh cột (tên, nullable, độ dài…).<pre><code>@Entity
@Table(name = "users")
class User {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false, length = 100)
  private String email;
}</code></pre>`},
 {d:"mid",q:"<code>@OneToMany</code>, <code>@ManyToOne</code> và \"owning side\" là gì?",a:`Đây là cách khai báo <strong>quan hệ giữa các bảng</strong>. Ví dụ một <code>Order</code> có nhiều <code>OrderItem</code>:<br>• Phía "nhiều" (<code>OrderItem</code>) dùng <strong><code>@ManyToOne</code></strong> và <strong>giữ khóa ngoại</strong> (cột <code>order_id</code>) -&gt; đây là <strong>phía sở hữu (owning side)</strong>.<br>• Phía "một" (<code>Order</code>) dùng <strong><code>@OneToMany(mappedBy="order")</code></strong> -&gt; là <strong>phía nghịch</strong>, chỉ "soi" vào quan hệ do phía kia quản lý.<br><br>Hiểu owning side để <strong>cập nhật quan hệ đúng chỗ</strong>: Hibernate chỉ nhìn phía sở hữu khi sinh câu lệnh, nên phải set khóa ngoại ở phía <code>@ManyToOne</code> thì quan hệ mới được lưu.<pre><code>class Order {
  @OneToMany(mappedBy = "order")   // phía nghịch
  private List&lt;OrderItem&gt; items;
}
class OrderItem {
  @ManyToOne                       // phía sở hữu, giữ FK order_id
  private Order order;
}</code></pre>`},
 {d:"adv",q:"Lazy vs Eager loading? Vấn đề N+1 query và cách khắc phục?",a:`Khi tải một entity có quan hệ (vd <code>Order</code> có <code>items</code>), JPA có hai kiểu nạp:<br>• <strong>Lazy</strong> — chỉ nạp quan hệ <strong>khi bạn thật sự truy cập</strong> tới nó (mặc định cho <code>@OneToMany</code>). Tiết kiệm nhưng dễ dính N+1.<br>• <strong>Eager</strong> — nạp quan hệ <strong>ngay cùng lúc</strong> với entity. Tiện nhưng dễ kéo thừa dữ liệu.<br><br><strong>N+1 query</strong> là lỗi hiệu năng kinh điển: 1 câu query lấy danh sách N order, rồi mỗi order lại tốn <strong>thêm 1 query</strong> để lấy items -&gt; tổng cộng <strong>1 + N</strong> câu, rất chậm khi N lớn. Khắc phục: <strong><code>JOIN FETCH</code></strong> hoặc <strong><code>@EntityGraph</code></strong> để nạp sẵn trong 1 query; hoặc chỉnh <code>batch size</code>.<pre><code>// Gây N+1: mỗi order lại +1 query lấy items
List&lt;Order&gt; orders = orderRepo.findAll();
orders.forEach(o -&gt; o.getItems().size());

// Khắc phục: nạp sẵn items trong 1 query
@Query("select o from Order o join fetch o.items")
List&lt;Order&gt; findAllWithItems();</code></pre><div class="tip"><b>Rất hay hỏi:</b> nhận diện N+1 bằng cách bật log SQL (<code>show-sql</code>) rồi đếm số câu lệnh.</div>`},
 {d:"mid",q:"Persistence context là gì? Vòng đời một entity gồm các trạng thái nào?",a:`<strong>Persistence context</strong> là một "vùng làm việc" mà JPA dùng để <strong>theo dõi các entity trong một phiên/transaction</strong> (quản lý bởi <code>EntityManager</code>). Trong vùng này, một entity đi qua các trạng thái:<br>• <strong>Transient</strong> — vừa <code>new</code>, chưa gắn với context, DB chưa biết tới.<br>• <strong>Managed</strong> — đang được context theo dõi (sau <code>persist</code>/<code>find</code>); mọi thay đổi sẽ tự được đồng bộ xuống DB.<br>• <strong>Detached</strong> — context đóng/hết phiên, entity "tách ra", sửa không còn tự lưu.<br>• <strong>Removed</strong> — được đánh dấu xóa, sẽ sinh <code>DELETE</code> khi flush.<pre><code>User u = new User();   // Transient
em.persist(u);         // -&gt; Managed (được theo dõi)
u.setName("Thien");    // tự UPDATE khi flush (dirty checking)
em.detach(u);          // -&gt; Detached</code></pre>`},
 {d:"mid",q:"Dirty checking là gì? Vì sao sửa entity mà không gọi <code>save()</code> vẫn lưu?",a:`<strong>Dirty checking</strong> ("kiểm tra bẩn") là cơ chế Hibernate <strong>tự phát hiện entity đang <em>managed</em> đã bị thay đổi</strong> so với lúc nạp lên, rồi <strong>tự sinh câu <code>UPDATE</code></strong> khi flush/commit — bạn <strong>không cần gọi lại <code>save()</code></strong>.<br><br>Cơ chế: khi nạp entity, Hibernate chụp lại một "snapshot" giá trị ban đầu; tới lúc flush nó so sánh snapshot với giá trị hiện tại, cột nào khác thì update.<pre><code>@Transactional
public void renameUser(Long id){
  User u = repo.findById(id).orElseThrow();  // Managed
  u.setName("Thien");   // chỉ set, KHÔNG gọi save()
}  // commit -&gt; Hibernate tự UPDATE name</code></pre><div class="tip"><b>Lưu ý:</b> chỉ có tác dụng với entity <em>managed</em> trong transaction; entity đã detached thì phải <code>merge()</code>.</div>`},
 {d:"mid",q:"JPQL khác native query thế nào? Khi nào dùng cái nào?",a:`Khi query tự sinh không đủ, bạn viết tay bằng một trong hai:<br>• <strong>JPQL</strong> (Java Persistence Query Language) — viết query <strong>theo entity và field</strong>, không theo tên bảng/cột. JPA dịch sang SQL phù hợp với DB đang dùng -&gt; <strong>độc lập database</strong>, kiểm soát theo kiểu entity. Hợp đa số trường hợp.<br>• <strong>Native query</strong> — viết <strong>SQL thật</strong> của DB cụ thể. Dùng khi cần tính năng riêng của DB, query tối ưu đặc biệt, hoặc câu quá phức tạp JPQL không diễn đạt được. Đổi lại: <strong>phụ thuộc DB</strong>, không được JPA kiểm theo entity.<pre><code>// JPQL: User, email là entity/field — không phải tên bảng/cột
@Query("select u from User u where u.email = :email")
User findByEmail(String email);

// Native: SQL thật của DB
@Query(value = "SELECT * FROM users WHERE email = :email",
       nativeQuery = true)
User findByEmailNative(String email);</code></pre>`},
 {d:"mid",q:"DTO projection là gì? Vì sao nên trả DTO thay vì entity?",a:`<strong>Projection</strong> là lấy <strong>chỉ vài cột/field cần thiết</strong> thay vì nạp cả entity; <strong>DTO</strong> (Data Transfer Object) là object phẳng chỉ chứa dữ liệu muốn trả ra. Lợi ích:<br>• <strong>Nhẹ và nhanh</strong> — query chỉ lấy đúng cột cần, tránh kéo cả bảng lẫn quan hệ nặng.<br>• <strong>Tránh lộ dữ liệu</strong> — không vô tình trả password hash hay field nội bộ ra API.<br>• <strong>Tránh lỗi lazy</strong> — không bị <code>LazyInitializationException</code> khi serialize entity ngoài transaction.<pre><code>// DTO chỉ gồm field cần trả
record UserDto(Long id, String name) {}

@Query("select new com.app.UserDto(u.id, u.name) from User u")
List&lt;UserDto&gt; findAllNames();
// hoặc dùng interface projection của Spring Data</code></pre><div class="tip"><b>Mẹo:</b> ở tầng API nên trả DTO, đừng trả thẳng entity — tách biệt model DB và hợp đồng API.</div>`},
 {d:"mid",q:"Phân trang (pagination) trong Spring Data JPA làm thế nào?",a:`Khi bảng có hàng nghìn/triệu dòng thì <strong>không bao giờ load hết</strong> — phải lấy theo trang. Spring Data JPA cho bạn thêm tham số <strong><code>Pageable</code></strong> vào method; nó tự thêm <code>LIMIT/OFFSET</code> và (tùy chọn) đếm tổng số.<br>• <code>Pageable</code> gói <strong>số trang, cỡ trang, cách sắp xếp</strong>.<br>• Trả về <code>Page&lt;T&gt;</code> có sẵn nội dung + tổng số phần tử/tổng số trang.<pre><code>Page&lt;User&gt; findByActiveTrue(Pageable pageable);

var page = repo.findByActiveTrue(
    PageRequest.of(0, 20, Sort.by("name")));  // trang 0, 20 dòng
page.getContent();        // danh sách
page.getTotalElements();  // tổng số</code></pre><div class="tip"><b>Lưu ý:</b> với dữ liệu rất lớn, <code>OFFSET</code> sâu sẽ chậm — cân nhắc "keyset/seek pagination" (lọc tiếp theo id cuối cùng).</div>`},
 {d:"mid",q:"<code>@Transactional</code> dùng với ORM thế nào? Có lưu ý gì?",a:`<strong><code>@Transactional</code></strong> gói một method vào <strong>một transaction</strong>: tất cả thao tác DB bên trong hoặc <strong>thành công hết, hoặc rollback hết</strong> (tính atomic). Với ORM nó còn mở ra <strong>persistence context</strong> trong suốt method — nhờ đó <strong>dirty checking</strong> và <strong>lazy loading</strong> mới hoạt động.<br><br>Vài lưu ý hay bị hỏi:<br>• Mặc định chỉ <strong>rollback với unchecked exception</strong> (RuntimeException); muốn rollback cả checked thì dùng <code>rollbackFor</code>.<br>• Nên đặt ở tầng <strong>service</strong>, không phải controller hay repository lẻ.<br>• Bẫy "self-invocation": gọi một method <code>@Transactional</code> từ method khác <strong>trong cùng class</strong> thì proxy không áp dụng được.<pre><code>@Transactional
public void transfer(Long from, Long to, long amount){
  acc.minus(from, amount);
  acc.plus(to, amount);   // nếu đây lỗi -&gt; câu trên cũng rollback
}</code></pre>`},
 {d:"mid",q:"Flush và commit trong Hibernate khác nhau ra sao?",a:`Hai bước nghe giống nhau nhưng khác hẳn:<br>• <strong>Flush</strong> — <strong>đẩy các thay đổi trong persistence context xuống DB dưới dạng câu SQL</strong> (INSERT/UPDATE/DELETE), nhưng <strong>transaction chưa kết thúc</strong>, vẫn có thể rollback.<br>• <strong>Commit</strong> — <strong>kết thúc transaction và lưu vĩnh viễn</strong>; trước khi commit Hibernate sẽ flush nốt những gì còn lại.<br><br>Mặc định flush mode là <strong>AUTO</strong>: Hibernate tự flush trước khi chạy một query liên quan hoặc trước khi commit, nên thường bạn không phải gọi <code>flush()</code> thủ công.<pre><code>user.setName("Thien");
em.flush();    // SQL UPDATE đã chạy xuống DB, nhưng CHƯA commit
// ... vẫn có thể rollback tại đây
tx.commit();   // giờ mới lưu vĩnh viễn</code></pre>`},
 {d:"mid",q:"MyBatis khác JPA/Hibernate thế nào? Khi nào chọn cái nào?",a:`Hai triết lý khác nhau:<br>• <strong>JPA/Hibernate</strong> — <strong>full ORM</strong>, tự sinh SQL từ entity, lo luôn trạng thái/quan hệ/cache. Năng suất cao cho <strong>CRUD và nghiệp vụ hướng object</strong>, nhưng SQL bị che nên query phức tạp khó kiểm soát.<br>• <strong>MyBatis</strong> — <strong>SQL mapper</strong>: <strong>bạn tự viết SQL</strong> (trong XML hoặc annotation) rồi map kết quả vào object. Kiểm soát SQL <strong>hoàn toàn</strong>, rất hợp <strong>query phức tạp, báo cáo, tối ưu tay, DB legacy</strong>.<br><br>Chọn: cần năng suất CRUD, mô hình sạch -&gt; JPA; cần kiểm soát từng câu SQL phức tạp -&gt; MyBatis. Thực tế nhiều dự án <strong>dùng cả hai</strong>: JPA cho phần chung, MyBatis cho báo cáo/truy vấn nặng.`},
 {d:"adv",q:"Trong MyBatis, tránh SQL injection bằng cách nào? <code>#{}</code> vs <code>\${}</code>?",a:`MyBatis có hai cách chèn giá trị, khác nhau một trời một vực về an toàn:<br>• <strong><code>#{}</code></strong> — tạo <strong>prepared statement</strong>, giá trị được <strong>bind an toàn</strong> (biến thành dấu <code>?</code>). <strong>Luôn ưu tiên dùng cái này.</strong><br>• <strong><code>\${}</code></strong> — <strong>nối chuỗi trực tiếp</strong> vào câu SQL -&gt; <strong>dễ dính SQL injection</strong>. Chỉ dùng cho phần <strong>không thể tham số hóa</strong> như tên cột/bảng động hay chiều sắp xếp, và <strong>bắt buộc whitelist</strong> giá trị hợp lệ.<pre><code>&lt;!-- An toàn: #{} là prepared statement, bind tham số --&gt;
SELECT * FROM users WHERE name = #{name}

&lt;!-- Nguy hiểm: \${} nối chuỗi =&gt; dễ SQL injection --&gt;
SELECT * FROM users WHERE name = '\${name}'</code></pre><div class="tip"><b>Quy tắc:</b> dữ liệu người dùng luôn qua <code>#{}</code>; chỉ dùng <code>\${}</code> cho tên cột/ORDER BY đã whitelist.</div>`},
 {d:"mid",q:"QueryDSL / Criteria API dùng để làm gì?",a:`Chúng dùng để <strong>xây query động mà vẫn type-safe</strong>, thay cho việc nối chuỗi JPQL bằng <code>if/else</code> (dễ sai cú pháp, dễ hở SQL injection). "Động" ở đây là câu query <strong>thay đổi theo điều kiện có mặt lúc chạy</strong>.<br><br>Rất hợp các <strong>màn hình tìm kiếm nhiều filter tùy chọn</strong>: người dùng có thể nhập tên, hoặc khoảng ngày, hoặc trạng thái — có cái nào thì thêm điều kiện đó.<br>• <strong>Criteria API</strong> — chuẩn của JPA, hơi dài dòng.<br>• <strong>QueryDSL</strong> — thư viện ngoài, cú pháp gọn và dễ đọc hơn, rất được ưa dùng.<pre><code>// chỉ thêm điều kiện khi filter có giá trị
BooleanBuilder where = new BooleanBuilder();
if (name != null)   where.and(user.name.eq(name));
if (active != null) where.and(user.active.eq(active));
queryFactory.selectFrom(user).where(where).fetch();</code></pre>`},
 {d:"adv",q:"First-level cache và second-level cache trong Hibernate?",a:`Hibernate có hai tầng cache để bớt truy vấn DB:<br>• <strong>L1 cache (first-level)</strong> — gắn với <strong>persistence context/session</strong>, <strong>bật sẵn mặc định</strong>. Trong cùng một session, nếu bạn lấy cùng một entity hai lần thì lần sau lấy từ cache chứ không query lại DB. Hết session là mất.<br>• <strong>L2 cache (second-level)</strong> — <strong>chia sẻ giữa các session</strong>, phải <strong>cấu hình thêm</strong> (EhCache, Caffeine, Redis…). Hợp cho dữ liệu <strong>đọc nhiều, ít thay đổi</strong> (danh mục, cấu hình).<pre><code>// L1: cùng session, câu thứ 2 KHÔNG query lại DB
User a = em.find(User.class, 1L);   // SELECT
User b = em.find(User.class, 1L);   // lấy từ L1 cache
// a == b (cùng một instance)</code></pre><div class="tip"><b>Bẫy:</b> L2 cache dễ gây dữ liệu cũ (stale) nếu có hệ thống khác ghi thẳng vào DB — cân nhắc kỹ trước khi bật.</div>`},
 {d:"adv",q:"Optimistic locking và pessimistic locking khác nhau thế nào?",a:`Cả hai dùng để xử lý khi <strong>nhiều người cùng sửa một bản ghi</strong>, tránh ghi đè mất dữ liệu của nhau:<br>• <strong>Optimistic (lạc quan)</strong> — <strong>không khóa</strong> DB; giả định ít khi đụng nhau. Dùng một cột <strong><code>@Version</code></strong>: lúc update, nếu version đã bị người khác đổi thì ném <code>OptimisticLockException</code> để bạn thử lại. Hợp hệ ít tranh chấp, đọc nhiều.<br>• <strong>Pessimistic (bi quan)</strong> — <strong>khóa hàng ngay khi đọc</strong> (<code>SELECT ... FOR UPDATE</code>), người khác phải chờ. An toàn tuyệt đối nhưng <strong>giảm concurrency</strong>, có nguy cơ chờ lâu/deadlock. Hợp chỗ tranh chấp cao (vd trừ tồn kho).<pre><code>@Entity class Product {
  @Version private int version;   // optimistic: JPA tự kiểm tra
}
// pessimistic: khóa khi đọc
@Lock(LockModeType.PESSIMISTIC_WRITE)
Product findById(Long id);</code></pre>`},
],
sql:[
 {d:"basic",q:`SQL là gì? Viết một câu <code>SELECT</code> cơ bản.`,a:`<strong>SQL</strong> (Structured Query Language) là ngôn ngữ để "hỏi chuyện" cơ sở dữ liệu quan hệ: lấy ra, thêm, sửa, xóa dữ liệu trong các <strong>bảng</strong> (table) gồm hàng và cột.<br><br>Câu hay dùng nhất là <code>SELECT</code> để đọc dữ liệu. Thứ tự các mệnh đề: chọn cột (<code>SELECT</code>) → từ bảng nào (<code>FROM</code>) → lọc hàng (<code>WHERE</code>) → sắp xếp (<code>ORDER BY</code>).<pre><code>SELECT name, email          -- lấy 2 cột
FROM users                  -- từ bảng users
WHERE age &gt;= 18             -- chỉ người từ 18 tuổi
ORDER BY name ASC;          -- sắp theo tên A-&gt;Z</code></pre><div class="tip"><b>Mẹo:</b> tránh <code>SELECT *</code> trong code thật — chỉ lấy cột cần dùng cho nhẹ và rõ ràng.</div>`},
 {d:"basic",q:`Các loại <code>JOIN</code> khác nhau thế nào?`,a:`JOIN dùng để <strong>ghép dữ liệu từ nhiều bảng</strong> theo một cột chung (thường là khóa). Hình dung hai bảng <code>orders</code> và <code>customers</code> nối nhau qua <code>customer_id</code>.<br><br>• <strong>INNER JOIN</strong> — chỉ giữ hàng <strong>khớp ở cả hai</strong> bảng.<br>• <strong>LEFT JOIN</strong> — giữ <strong>hết</strong> bảng trái, bên phải không khớp thì để <code>NULL</code>.<br>• <strong>RIGHT JOIN</strong> — ngược lại, giữ hết bảng phải.<br>• <strong>FULL OUTER JOIN</strong> — giữ hết cả hai bên.<pre><code>SELECT o.id, c.name
FROM orders o
INNER JOIN customers c ON c.id = o.customer_id;  -- chỉ đơn có khách khớp

SELECT o.id, c.name
FROM orders o
LEFT JOIN customers c ON c.id = o.customer_id;   -- giữ hết đơn, khách thiếu = NULL</code></pre><div class="tip"><b>Mẹo:</b> cần "mọi bản ghi bảng A, kèm thông tin B nếu có" → dùng <code>LEFT JOIN</code>.</div>`},
 {d:"basic",q:`<code>WHERE</code> và <code>HAVING</code> khác nhau ở đâu?`,a:`Cả hai đều để lọc, nhưng lọc ở <strong>hai thời điểm khác nhau</strong>:<br>• <strong><code>WHERE</code></strong> — lọc <strong>từng hàng</strong> TRƯỚC khi gom nhóm.<br>• <strong><code>HAVING</code></strong> — lọc SAU <code>GROUP BY</code>, trên <strong>kết quả tổng hợp</strong> (<code>COUNT</code>, <code>SUM</code>…).<br><br>Quy tắc: không được dùng hàm tổng hợp trong <code>WHERE</code>.<pre><code>SELECT customer_id, COUNT(*) AS so_don
FROM orders
WHERE status = 'PAID'        -- lọc hàng trước
GROUP BY customer_id
HAVING COUNT(*) &gt;= 3;        -- lọc nhóm sau: khách có &gt;= 3 đơn</code></pre>`},
 {d:"basic",q:`<code>GROUP BY</code> và các hàm tổng hợp dùng thế nào?`,a:`<code>GROUP BY</code> <strong>gom các hàng cùng giá trị</strong> thành nhóm, rồi tính một con số cho mỗi nhóm bằng <strong>hàm tổng hợp</strong>:<br>• <strong><code>COUNT</code></strong> — đếm số hàng.<br>• <strong><code>SUM</code></strong> — cộng tổng.<br>• <strong><code>AVG</code></strong> — trung bình.<br>• <strong><code>MIN</code>/<code>MAX</code></strong> — nhỏ nhất / lớn nhất.<pre><code>SELECT customer_id,
       COUNT(*)    AS so_don,
       SUM(amount) AS tong_tien
FROM orders
GROUP BY customer_id;        -- mỗi khách 1 dòng thống kê</code></pre><div class="tip"><b>Bẫy:</b> mọi cột trong <code>SELECT</code> mà không nằm trong hàm tổng hợp đều phải có trong <code>GROUP BY</code>.</div>`},
 {d:"basic",q:`<code>PRIMARY KEY</code>, <code>UNIQUE</code> và <code>FOREIGN KEY</code> khác nhau?`,a:`Đây là các ràng buộc (constraint) giữ cho dữ liệu đúng:<br>• <strong>PRIMARY KEY</strong> — "số định danh" duy nhất của mỗi hàng, <strong>không trùng, không NULL</strong>, mỗi bảng chỉ một PK (vd cột <code>id</code>).<br>• <strong>UNIQUE</strong> — cũng bắt giá trị <strong>không trùng</strong> nhưng cho phép NULL và có thể có nhiều cột UNIQUE (vd <code>email</code>).<br>• <strong>FOREIGN KEY</strong> — cột <strong>trỏ tới PK của bảng khác</strong>, đảm bảo không "trỏ lung tung" (toàn vẹn tham chiếu).<pre><code>CREATE TABLE orders (
  id          BIGINT PRIMARY KEY,
  code        VARCHAR(20) UNIQUE,              -- không đơn nào trùng mã
  customer_id BIGINT REFERENCES customers(id)  -- FK sang customers
);</code></pre>`},
 {d:"basic",q:`<code>DISTINCT</code> dùng để làm gì?`,a:`<code>DISTINCT</code> <strong>loại bỏ các dòng trùng nhau</strong> trong kết quả, chỉ giữ lại giá trị khác biệt. Hữu ích khi bạn muốn biết "có bao nhiêu giá trị khác nhau".<pre><code>SELECT DISTINCT city FROM customers;   -- danh sách thành phố, không lặp

SELECT COUNT(DISTINCT city) FROM customers;  -- đếm số thành phố khác nhau</code></pre><div class="tip"><b>Bẫy:</b> <code>DISTINCT</code> áp lên <strong>toàn bộ các cột</strong> bạn chọn, không riêng cột đầu. Lạm dụng trên bảng lớn có thể chậm vì phải sắp xếp để khử trùng.</div>`},
 {d:"basic",q:`<code>NULL</code> là gì? Xử lý NULL thế nào cho đúng?`,a:`<code>NULL</code> nghĩa là "<strong>không có giá trị / chưa biết</strong>", KHÁC với 0 hay chuỗi rỗng. Vì là "chưa biết" nên mọi so sánh với NULL đều ra "không xác định" — ngay cả <code>NULL = NULL</code> cũng <strong>không</strong> đúng.<br><br>• Kiểm tra NULL phải dùng <code>IS NULL</code> / <code>IS NOT NULL</code>, không dùng <code>= NULL</code>.<br>• <code>COALESCE(x, mặc_định)</code> trả giá trị thay thế khi x là NULL.<pre><code>SELECT name,
       COALESCE(phone, 'chưa có') AS phone  -- NULL -&gt; 'chưa có'
FROM users
WHERE deleted_at IS NULL;                    -- đúng: không dùng = NULL</code></pre><div class="tip"><b>Bẫy:</b> <code>COUNT(column)</code> bỏ qua hàng NULL còn <code>COUNT(*)</code> đếm hết; và <code>WHERE status != 'X'</code> sẽ loại luôn hàng có status NULL.</div>`},
 {d:"basic",q:`Phân trang bằng <code>LIMIT</code> / <code>OFFSET</code> thế nào?`,a:`Khi bảng có hàng triệu dòng, bạn không lấy hết một lúc mà <strong>chia thành trang</strong>. <code>LIMIT</code> giới hạn số dòng, <code>OFFSET</code> bỏ qua bao nhiêu dòng đầu.<pre><code>-- Trang 1 (20 dòng đầu):
SELECT * FROM products ORDER BY id LIMIT 20 OFFSET 0;

-- Trang 3: bỏ qua 40 dòng (2 trang) rồi lấy 20:
SELECT * FROM products ORDER BY id LIMIT 20 OFFSET 40;</code></pre>Công thức: <code>OFFSET = (trang - 1) * size</code>. Luôn kèm <code>ORDER BY</code> để thứ tự ổn định.<div class="tip"><b>Bẫy:</b> <code>OFFSET</code> rất lớn (trang 10000) sẽ chậm vì DB vẫn phải duyệt qua các dòng bỏ đi → dữ liệu lớn nên dùng <strong>keyset/cursor</strong> (<code>WHERE id &gt; last_id</code>).</div>`},
 {d:"basic",q:`<code>DELETE</code> vs <code>TRUNCATE</code> vs <code>DROP</code>?`,a:`Ba lệnh cùng "xóa" nhưng mức độ rất khác:<br>• <strong><code>DELETE</code></strong> — xóa <strong>hàng theo điều kiện</strong> (<code>WHERE</code>), ghi log từng dòng, <strong>rollback được</strong>, kích hoạt trigger. Chậm nhất.<br>• <strong><code>TRUNCATE</code></strong> — xóa <strong>sạch toàn bộ hàng</strong> rất nhanh, ít log, reset lại cột tự tăng; thường không rollback và không WHERE được.<br>• <strong><code>DROP</code></strong> — xóa luôn <strong>cả cái bảng</strong> (cấu trúc + dữ liệu).<pre><code>DELETE FROM orders WHERE status = 'CANCELLED';  -- xóa có chọn lọc
TRUNCATE TABLE temp_import;                      -- dọn sạch bảng tạm
DROP TABLE old_logs;                             -- bay luôn cả bảng</code></pre><div class="tip"><b>Nhớ:</b> DELETE = tẩy vài dòng; TRUNCATE = đổ hết thùng; DROP = vứt luôn cái thùng.</div>`},
 {d:"mid",q:`Index là gì? Khi nào nên dùng?`,a:`Nói nôm na: index giống <strong>mục lục của cuốn sách</strong>. Không có mục lục, muốn tìm một từ bạn phải lật từng trang (full table scan); có mục lục thì nhảy thẳng tới nơi.<br><br>Về kỹ thuật, index (thường là <strong>B-tree</strong>) là cấu trúc sắp sẵn giúp tìm theo cột nhanh hơn nhiều.<br>• <strong>Nên</strong> đánh index: cột hay dùng trong <code>WHERE</code>, <code>JOIN</code>, <code>ORDER BY</code>, và có <strong>nhiều giá trị khác nhau</strong> (cardinality cao).<br>• <strong>Không nên</strong>: cột ít lọc, hoặc ít giá trị (vd cột giới tính chỉ Nam/Nữ).<pre><code>CREATE INDEX idx_orders_customer ON orders(customer_id);

EXPLAIN SELECT * FROM orders WHERE customer_id = 7;
-- trước: Seq Scan  (quét cả bảng)
-- sau:   Index Scan (nhảy thẳng) -&gt; nhanh hơn nhiều</code></pre><div class="tip"><b>Bẫy:</b> index làm <code>INSERT/UPDATE/DELETE</code> chậm hơn (phải cập nhật cả index) và tốn dung lượng — đừng đánh index tràn lan.</div>`},
 {d:"mid",q:`Transaction là gì? ACID nghĩa là gì?`,a:`<strong>Transaction</strong> (giao dịch) là một nhóm lệnh được coi là <strong>"một khối không thể chia"</strong>: hoặc chạy xong hết, hoặc không gì cả. Ví dụ kinh điển là chuyển tiền — trừ A và cộng B phải cùng thành công.<br><br><strong>ACID</strong> là 4 đảm bảo:<br>• <strong>A</strong>tomicity — tất cả hoặc không (lỗi giữa chừng thì <code>ROLLBACK</code>).<br>• <strong>C</strong>onsistency — dữ liệu luôn thỏa ràng buộc trước và sau.<br>• <strong>I</strong>solation — các giao dịch chạy song song không giẫm lên nhau.<br>• <strong>D</strong>urability — đã <code>COMMIT</code> thì bền vững dù mất điện.<pre><code>BEGIN;
  UPDATE account SET balance = balance - 100 WHERE id = 'A';
  UPDATE account SET balance = balance + 100 WHERE id = 'B';
COMMIT;   -- lỗi giữa chừng =&gt; ROLLBACK, không trừ mà quên cộng</code></pre>`},
 {d:"mid",q:`Subquery và <code>JOIN</code> khác nhau? Khi nào dùng cái nào?`,a:`<strong>Subquery</strong> là "câu query lồng trong câu query". <strong>JOIN</strong> ghép bảng theo chiều ngang (thêm cột).<br><br>• Dùng <strong>subquery</strong> khi cần một giá trị/danh sách để lọc, đọc theo kiểu "lấy những cái nằm trong...".<br>• Dùng <strong>JOIN</strong> khi cần <strong>lấy cột từ nhiều bảng</strong> cùng lúc, và thường <strong>nhanh hơn</strong> subquery tương quan (correlated) chạy lặp lại.<pre><code>-- Subquery: khách đã từng đặt đơn
SELECT name FROM customers
WHERE id IN (SELECT customer_id FROM orders);

-- JOIN: thường tối ưu tốt hơn, lại lấy được cả cột của orders
SELECT DISTINCT c.name
FROM customers c
JOIN orders o ON o.customer_id = c.id;</code></pre><div class="tip"><b>Mẹo:</b> nhiều khi viết bằng JOIN để DB tối ưu tốt hơn, nhất là subquery tương quan nằm trong <code>SELECT</code>.</div>`},
 {d:"mid",q:`<code>UNION</code> và <code>UNION ALL</code> khác gì?`,a:`Cả hai <strong>nối kết quả của hai câu SELECT theo chiều dọc</strong> (gộp thêm hàng). Điều kiện: số cột và kiểu cột phải khớp nhau.<br>• <strong><code>UNION</code></strong> — gộp rồi <strong>loại bỏ dòng trùng</strong> (phải sắp xếp để khử trùng → chậm hơn).<br>• <strong><code>UNION ALL</code></strong> — gộp và <strong>giữ hết</strong>, kể cả trùng → nhanh hơn.<pre><code>SELECT name, email FROM customers
UNION ALL
SELECT name, email FROM suppliers;   -- gộp cả 2 danh sách liên hệ</code></pre><div class="tip"><b>Mẹo:</b> nếu chắc không có trùng, dùng <code>UNION ALL</code> cho nhanh. (Phân biệt: UNION nối <em>dọc</em> thêm hàng; JOIN nối <em>ngang</em> thêm cột.)</div>`},
 {d:"mid",q:`Chuẩn hóa (normalization) cơ bản là gì?`,a:`Chuẩn hóa là cách <strong>tổ chức bảng để tránh dữ liệu lặp lại</strong>, nhờ đó sửa một chỗ là xong, không bị "mỗi nơi một kiểu".<br>Hình dung đơn giản qua 3 mức đầu:<br>• <strong>1NF</strong> — mỗi ô chỉ chứa <strong>một giá trị</strong> (không nhét "SP1, SP2" vào một ô).<br>• <strong>2NF</strong> — mỗi cột phụ thuộc vào <strong>toàn bộ khóa chính</strong>.<br>• <strong>3NF</strong> — bỏ cột phụ thuộc vào cột không-khóa (vd đừng lưu <code>city_name</code> cạnh <code>city_id</code>).<pre><code>-- CHƯA chuẩn: lặp tên khách ở mọi đơn
orders(id, customer_name, customer_phone, amount)

-- Chuẩn hóa: tách ra, đơn chỉ giữ customer_id
customers(id, name, phone)
orders(id, customer_id, amount)   -- sửa tên khách 1 chỗ là xong</code></pre><div class="tip"><b>Mẹo:</b> chuẩn hóa tốt cho hệ ghi nhiều (OLTP); báo cáo đọc nặng đôi khi cố ý "phi chuẩn hóa" cho nhanh.</div>`},
 {d:"adv",q:`Window function (<code>OVER</code> / <code>PARTITION BY</code>) để làm gì?`,a:`Window function tính toán <strong>trên một "cửa sổ" các hàng liên quan</strong> mà <strong>vẫn giữ nguyên từng dòng</strong> (khác <code>GROUP BY</code> gộp lại còn một dòng mỗi nhóm).<br>• <strong><code>PARTITION BY</code></strong> — chia dữ liệu thành nhóm để tính riêng.<br>• <strong><code>ROW_NUMBER</code> / <code>RANK</code></strong> — đánh số / xếp hạng trong nhóm.<br>• <strong><code>SUM() OVER(...)</code></strong> — running total (cộng dồn).<pre><code>SELECT invoice_id, customer_id, amount,
  ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY due_date) AS rn,
  SUM(amount)  OVER (PARTITION BY customer_id ORDER BY due_date) AS luy_ke
FROM invoices;   -- mỗi dòng vẫn còn, kèm số thứ tự &amp; tổng lũy kế</code></pre><div class="tip"><b>Dùng khi:</b> xếp hạng, lấy "bản ghi mới nhất mỗi nhóm", báo cáo cộng dồn/aging — rất hay trong tài chính.</div>`},
 {d:"adv",q:`Các mức isolation và hiện tượng đọc lỗi là gì?`,a:`Khi nhiều giao dịch chạy song song, nếu không cô lập đủ sẽ gặp các "hiện tượng đọc lỗi":<br>• <strong>Dirty read</strong> — đọc phải dữ liệu người khác <strong>chưa commit</strong>.<br>• <strong>Non-repeatable read</strong> — đọc lại cùng một hàng, giá trị đã bị đổi.<br>• <strong>Phantom read</strong> — chạy lại cùng query, xuất hiện thêm/bớt hàng.<br><br>Bốn mức cô lập (thấp → cao): <strong>READ UNCOMMITTED</strong> → <strong>READ COMMITTED</strong> (chặn dirty) → <strong>REPEATABLE READ</strong> (chặn non-repeatable) → <strong>SERIALIZABLE</strong> (chặn cả phantom, chặt nhất).<div class="tip"><b>Đánh đổi:</b> mức càng cao càng an toàn nhưng càng giảm khả năng chạy song song (chậm hơn). Nhiều DB mặc định READ COMMITTED.</div>`},
 {d:"adv",q:`Lock và deadlock trong database là gì?`,a:`Để giữ dữ liệu đúng khi nhiều người cùng sửa, DB dùng <strong>lock (khóa)</strong>: khi một giao dịch đang sửa một hàng, nó khóa hàng đó để người khác phải chờ.<br><br><strong>Deadlock</strong> xảy ra khi hai giao dịch <strong>ôm khóa và chờ khóa của nhau</strong> mãi mãi — vd A khóa hàng 1 chờ hàng 2, còn B khóa hàng 2 chờ hàng 1. DB sẽ phát hiện và "giết" một bên (nạn nhân bị rollback).<pre><code>-- Giao dịch 1        |  -- Giao dịch 2
UPDATE acc id='A';    |  UPDATE acc id='B';
UPDATE acc id='B';    |  UPDATE acc id='A';   -- chờ nhau =&gt; deadlock</code></pre><div class="tip"><b>Cách tránh:</b> luôn khóa các bản ghi theo <strong>cùng một thứ tự</strong>, giữ transaction ngắn, và cho retry khi gặp deadlock.</div>`},
 {d:"adv",q:`Một query chạy chậm — bạn tối ưu thế nào?`,a:`Quy trình thực dụng:<br>• <strong>Xem kế hoạch thực thi</strong> — chạy <code>EXPLAIN</code> (hoặc <code>EXPLAIN ANALYZE</code>) xem nó quét cả bảng (Seq Scan) hay dùng index.<br>• <strong>Thêm index</strong> hợp lý cho cột trong <code>WHERE</code>/<code>JOIN</code>.<br>• <strong>Tránh <code>SELECT *</code></strong> và tránh bọc hàm lên cột đã index.<br>• <strong>Khử N+1</strong> (gộp truy vấn), <strong>phân trang</strong>, viết lại subquery tương quan thành JOIN.<br>• Báo cáo nặng thì cân nhắc bảng tổng hợp / cache.<pre><code>-- Hỏng index vì bọc hàm lên cột:
WHERE YEAR(created_at) = 2024
-- Sửa lại để dùng được index:
WHERE created_at &gt;= '2024-01-01' AND created_at &lt; '2025-01-01'</code></pre>`},
],
data:[
 {d:"basic",q:`Cache là gì và vì sao cần?`,a:`Nói nôm na: cache là <strong>"chỗ để tạm những thứ hay lấy, ở nơi gần và nhanh"</strong> để lần sau khỏi đi lấy lại từ nguồn chậm. Giống việc bạn để chai nước trên bàn thay vì mỗi lần khát lại chạy ra bếp.<br><br>Trong hệ thống, cache thường nằm trong RAM (vd Redis) và chứa kết quả hay dùng (thông tin user, cấu hình, kết quả truy vấn nặng) để <strong>giảm tải cho database</strong> và trả về nhanh hơn nhiều.<pre><code>Lần 1: app -&gt; cache (miss) -&gt; DB (chậm) -&gt; lưu vào cache
Lần 2: app -&gt; cache (hit!)  -&gt; trả ngay, khỏi đụng DB</code></pre><div class="tip"><b>Đánh đổi:</b> cache nhanh nhưng dễ "cũ" (stale) — dữ liệu trong cache có thể lệch với DB, nên cần cơ chế làm mới.</div>`},
 {d:"basic",q:`SQL và NoSQL khác nhau thế nào? Khi nào dùng?`,a:`• <strong>SQL (quan hệ)</strong> — dữ liệu ở các <strong>bảng có schema chặt</strong> (cột cố định), hỗ trợ JOIN mạnh và giao dịch ACID. Hợp dữ liệu có cấu trúc và cần chính xác: tài chính, ERP, đơn hàng. Vd MySQL, PostgreSQL, SQL Server.<br>• <strong>NoSQL</strong> — <strong>schema linh hoạt</strong>, dễ scale ngang (thêm máy), đọc-ghi nhanh ở quy mô lớn. Hợp dữ liệu đa dạng/khối lượng lớn, ít cần JOIN phức tạp. Vd MongoDB, Redis, Cassandra.<br><br>Không phải "cái nào tốt hơn" mà là hợp bài toán nào.<div class="tip"><b>Mẹo trả lời:</b> cần giao dịch chặt &amp; quan hệ phức tạp → SQL; cần scale lớn, dữ liệu linh hoạt, truy vấn đơn giản → NoSQL. Nhiều hệ dùng cả hai.</div>`},
 {d:"basic",q:`Có những loại NoSQL nào?`,a:`Bốn nhóm chính, chọn theo cách bạn lưu &amp; truy vấn:<br>• <strong>Key-Value</strong> (Redis) — như một từ điển khổng lồ key → value, cực nhanh. Dùng cache, session.<br>• <strong>Document</strong> (MongoDB) — lưu tài liệu JSON linh hoạt, mỗi bản ghi có thể khác cấu trúc. Hợp hồ sơ sản phẩm, nội dung.<br>• <strong>Column-family</strong> (Cassandra) — tối ưu ghi lớn, phân tán rộng. Hợp log, dữ liệu thời gian.<br>• <strong>Graph</strong> (Neo4j) — lưu các "nút" và "quan hệ", truy vấn kết nối giỏi. Hợp mạng xã hội, gợi ý bạn bè.<pre><code>// Document (MongoDB) — mỗi bản ghi là một JSON
{ "_id": 1, "name": "Thien", "roles": ["admin", "staff"] }</code></pre>`},
 {d:"basic",q:`Redis dùng để làm gì trong thực tế?`,a:`Redis là kho <strong>key-value nằm trong RAM</strong> nên cực nhanh. Những việc hay dùng:<br>• <strong>Cache</strong> — giảm tải database (phổ biến nhất).<br>• <strong>Session store</strong> — lưu phiên đăng nhập cho hệ nhiều server.<br>• <strong>Rate limiting</strong> — đếm số request để chặn spam.<br>• <strong>Hàng đợi / leaderboard / pub-sub</strong> — nhờ các kiểu dữ liệu sẵn (list, sorted set).<pre><code>SET session:123 "user data" EX 3600   # lưu kèm TTL 1 giờ
GET session:123
INCR api:calls:user42                  # đếm tăng dần, atomic</code></pre><div class="tip"><b>Mẹo:</b> dữ liệu trong Redis thường là <strong>tạm</strong>, nên luôn đặt TTL và đừng coi nó là nơi lưu trữ duy nhất (RAM có hạn, có thể mất khi restart nếu không cấu hình bền).</div>`},
 {d:"basic",q:`TTL là gì và vì sao cache cần TTL?`,a:`<strong>TTL (Time To Live)</strong> là "<strong>hạn sử dụng</strong>" của một mục trong cache: sau khoảng thời gian đó, mục tự động bị xóa (hết hạn).<br><br>Vì sao cần? Vì dữ liệu cache có thể <strong>cũ đi</strong> so với database. TTL đảm bảo chậm nhất sau X giây, cache sẽ được nạp lại dữ liệu mới → tránh phục vụ dữ liệu lỗi thời quá lâu, đồng thời tự dọn chỗ cho RAM.<pre><code>SET product:42 "..." EX 300   # tự hết hạn sau 300 giây (5 phút)</code></pre><div class="tip"><b>Mẹo:</b> TTL ngắn → dữ liệu tươi hơn nhưng đụng DB nhiều hơn; TTL dài → nhanh hơn nhưng dễ cũ. Chọn theo mức độ dữ liệu hay thay đổi.</div>`},
 {d:"mid",q:`Cache-aside pattern là gì? Vấn đề cache invalidation?`,a:`<strong>Cache-aside</strong> (lazy loading) là cách dùng cache phổ biến nhất: app tự quản lý cache.<br>• Đọc: thử cache trước; nếu <strong>miss</strong> thì đọc DB rồi ghi vào cache cho lần sau.<br>• Ghi: cập nhật DB rồi <strong>xóa (hoặc cập nhật) mục cache</strong> liên quan.<br><br>Khó nhất là <strong>cache invalidation</strong> — biết khi nào cache đã cũ để bỏ đi. Quên bước này thì user thấy dữ liệu lỗi thời (stale).<pre><code>Value v = cache.get(key);
if (v == null) {            // miss
  v = db.load(key);
  cache.put(key, v, TTL);   // nạp lại
}
return v;
// Khi update: db.save(x); cache.evict(key);  // nhớ xóa cache!</code></pre><div class="tip"><b>Mẹo:</b> kết hợp TTL (lưới an toàn) + chủ động xóa cache khi update. Có câu đùa: "2 việc khó nhất trong IT là đặt tên biến và cache invalidation."</div>`},
 {d:"mid",q:`ACID và BASE khác nhau thế nào?`,a:`Đây là hai "triết lý" về tính nhất quán:<br>• <strong>ACID</strong> (thường ở SQL) — <strong>nhất quán mạnh</strong>, giao dịch an toàn tuyệt đối: trừ tiền là trừ ngay, ai đọc cũng thấy số đúng. Đổi lại khó scale ngang.<br>• <strong>BASE</strong> (thường ở NoSQL phân tán) — <strong>B</strong>asically <strong>A</strong>vailable, <strong>S</strong>oft state, <strong>E</strong>ventual consistency: ưu tiên luôn phản hồi được và scale lớn, chấp nhận dữ liệu <strong>nhất quán "sau một lúc"</strong> (vd lượt like hiện trễ vài giây).<div class="tip"><b>Chọn thế nào:</b> tiền bạc/kế toán → ACID; mạng xã hội, đếm view, feed → BASE là đủ và nhanh hơn.</div>`},
 {d:"mid",q:`CAP theorem là gì? (giải thích dễ hiểu)`,a:`CAP nói: một hệ <strong>phân tán</strong> (dữ liệu trên nhiều máy) không thể đạt cả 3 cùng lúc, chỉ chọn được 2:<br>• <strong>C</strong>onsistency — mọi node đọc ra <strong>cùng một dữ liệu mới nhất</strong>.<br>• <strong>A</strong>vailability — luôn <strong>phản hồi</strong> được (không báo lỗi).<br>• <strong>P</strong>artition tolerance — vẫn chạy khi <strong>mạng giữa các node bị đứt</strong>.<br><br>Thực tế mạng <strong>luôn có thể đứt</strong> nên P gần như bắt buộc → bạn phải chọn giữa:<br>• <strong>CP</strong> — thà báo lỗi chứ không trả dữ liệu sai (ngân hàng).<br>• <strong>AP</strong> — thà trả dữ liệu hơi cũ còn hơn không trả (mạng xã hội).<div class="tip"><b>Nhớ gọn:</b> khi mạng đứt, bạn chọn "đúng nhưng có thể từ chối" (CP) hay "luôn trả lời nhưng có thể hơi cũ" (AP).</div>`},
 {d:"mid",q:`Replication và Sharding khác nhau?`,a:`Hai cách mở rộng database, giải quyết vấn đề khác nhau:<br>• <strong>Replication (nhân bản)</strong> — <strong>copy cùng một dữ liệu</strong> ra nhiều node. Thường 1 primary để ghi + nhiều replica để đọc. Lợi: đọc khỏe hơn, chịu lỗi (hỏng 1 node vẫn còn bản sao).<br>• <strong>Sharding (phân mảnh)</strong> — <strong>chia nhỏ dữ liệu</strong> theo key sang nhiều node, mỗi node giữ một phần. Lợi: scale cả ghi lẫn dung lượng khi dữ liệu quá lớn cho một máy.<pre><code>Replication:  primary[A,B,C] --copy--&gt; replica[A,B,C] + replica[A,B,C]
Sharding:     node1=[user 1..1M]   node2=[user 1M..2M]   ...</code></pre><div class="tip"><b>Nhớ:</b> replication = nhiều bản <em>giống nhau</em> (lo đọc &amp; dự phòng); sharding = mỗi máy một <em>phần khác nhau</em> (lo dữ liệu quá lớn). Hệ lớn thường dùng cả hai.</div>`},
 {d:"mid",q:`Index — khi nào nên và không nên dùng? Composite index là gì?`,a:`Index giúp <strong>đọc nhanh</strong> theo cột lọc, nhưng <strong>làm chậm ghi</strong> và tốn dung lượng (mỗi lần INSERT/UPDATE phải cập nhật index).<br>• <strong>Nên</strong>: cột trong <code>WHERE</code>/<code>JOIN</code>/<code>ORDER BY</code>, cardinality cao (nhiều giá trị khác nhau).<br>• <strong>Không nên</strong>: cột ít dùng lọc, cardinality thấp (giới tính), bảng ghi cực nhiều.<br><br><strong>Composite index</strong> là index trên <strong>nhiều cột</strong>. Thứ tự cột quan trọng theo quy tắc <strong>leftmost prefix</strong>: index <code>(a, b)</code> giúp lọc theo <code>a</code> hoặc <code>a+b</code>, nhưng không giúp khi chỉ lọc theo <code>b</code>.<pre><code>CREATE INDEX idx ON orders(customer_id, status);
-- dùng được:      WHERE customer_id = 7
-- dùng được:      WHERE customer_id = 7 AND status = 'PAID'
-- KHÔNG tận dụng:  WHERE status = 'PAID'   (thiếu cột trái nhất)</code></pre>`},
 {d:"mid",q:`Message queue (Kafka / RabbitMQ) giải quyết vấn đề gì?`,a:`Nói nôm na: message queue là <strong>"hộp thư trung gian"</strong> giữa bên gửi (producer) và bên xử lý (consumer), để hai bên không phải chờ nhau.<br>Lợi ích:<br>• <strong>Tách rời (decouple)</strong> — gửi xong là xong, bên xử lý chạy nền.<br>• <strong>Bất đồng bộ</strong> — người dùng không phải đợi việc nặng (gửi email, xuất báo cáo).<br>• <strong>Hấp thụ tải đỉnh</strong> — lúc cao điểm, message xếp hàng chờ xử lý dần thay vì sập.<br><br><strong>RabbitMQ</strong> hợp hàng đợi tác vụ truyền thống; <strong>Kafka</strong> là "log" throughput cao, giữ lại message để <strong>replay</strong> và xử lý luồng sự kiện lớn.<pre><code>Đặt hàng -&gt; [queue] -&gt; (nền) gửi email + trừ kho + ghi log
   ^ trả 200 cho user ngay, không bắt họ chờ 3 việc kia</code></pre>`},
 {d:"mid",q:`Normalize hay denormalize cho hệ thống đọc nhiều?`,a:`• <strong>Normalize (chuẩn hóa)</strong> — tách bảng, <strong>không lặp dữ liệu</strong>, sửa một chỗ. Tốt cho <strong>OLTP</strong> (ghi/cập nhật nhiều, cần toàn vẹn) nhưng đọc phải JOIN nhiều bảng.<br>• <strong>Denormalize (phi chuẩn hóa)</strong> — cố ý <strong>lặp dữ liệu</strong> hoặc gộp sẵn vào một bảng để <strong>đọc nhanh, đỡ JOIN</strong>. Tốt cho <strong>báo cáo / đọc nhiều</strong>, đổi lại ghi phức tạp hơn và tốn chỗ.<br><br>Với hệ đọc nhiều: thường chuẩn hóa ở DB chính, rồi thêm <strong>bảng tổng hợp / materialized view / cache</strong> để phục vụ đọc.<div class="tip"><b>Mẹo:</b> hiểu <strong>pattern truy vấn</strong> (đọc nhiều hay ghi nhiều?) trước khi quyết định. Đừng tối ưu đọc khi chưa đo được là thật sự chậm.</div>`},
 {d:"mid",q:`OLTP và OLAP (data warehouse) khác nhau thế nào?`,a:`Hai kiểu hệ thống dữ liệu phục vụ hai mục đích:<br>• <strong>OLTP</strong> (Online Transaction Processing) — DB vận hành hằng ngày: nhiều giao dịch nhỏ, đọc-ghi nhanh (đặt hàng, đăng nhập). Chuẩn hóa, ACID. Vd bảng <code>orders</code> trong app.<br>• <strong>OLAP / Data Warehouse</strong> — kho dữ liệu cho <strong>phân tích &amp; báo cáo</strong>: query lớn quét hàng triệu dòng, chủ yếu đọc, dữ liệu gộp từ nhiều nguồn, thường phi chuẩn hóa cho nhanh.<pre><code>OLTP:  "Tạo đơn hàng #123 cho khách A"   (nhanh, nhỏ, liên tục)
OLAP:  "Doanh thu theo tỉnh 3 năm qua"   (nặng, quét lớn, định kỳ)</code></pre><div class="tip"><b>Mẹo:</b> không chạy báo cáo nặng thẳng trên DB vận hành — dễ làm chậm hệ thống thật. Tách sang warehouse / replica đọc.</div>`},
 {d:"mid",q:`Backup database cơ bản gồm những gì?`,a:`Backup là <strong>bản sao lưu để khôi phục khi sự cố</strong> (mất dữ liệu, hỏng đĩa, xóa nhầm). Vài khái niệm nên biết:<br>• <strong>Full backup</strong> — sao toàn bộ, chắc chắn nhưng nặng.<br>• <strong>Incremental / differential</strong> — chỉ sao phần thay đổi từ lần trước → nhẹ, nhanh.<br>• <strong>RPO</strong> — chấp nhận mất tối đa bao nhiêu dữ liệu (vd 1 giờ gần nhất).<br>• <strong>RTO</strong> — chấp nhận khôi phục xong trong bao lâu.<div class="tip"><b>Bẫy kinh điển:</b> có backup nhưng <strong>chưa bao giờ thử restore</strong>. Backup chỉ "thật" khi bạn đã kiểm tra khôi phục được, và nên để ở <strong>nơi khác</strong> máy chủ chính.</div>`},
 {d:"adv",q:`Các vấn đề cache nâng cao: penetration, avalanche, stampede?`,a:`Ba sự cố cache hay gặp khi tải lớn:<br>• <strong>Cache penetration</strong> — query dữ liệu <strong>không tồn tại</strong> (vd id = -1) nên luôn miss, đập thẳng xuống DB. Chống: cache cả kết quả rỗng (null), hoặc dùng Bloom filter.<br>• <strong>Cache avalanche</strong> — <strong>nhiều key hết hạn cùng lúc</strong> → ồ ạt dồn xuống DB. Chống: thêm TTL ngẫu nhiên (jitter) để lệch giờ hết hạn.<br>• <strong>Cache stampede / breakdown</strong> — một key "nóng" vừa hết hạn, hàng loạt request cùng nạp lại một lúc. Chống: dùng <strong>lock</strong> để chỉ một request nạp, số còn lại chờ.<div class="tip"><b>Mẹo:</b> ba vấn đề này đều là biến thể của "cache không đỡ được nên DB lãnh đủ" — nhớ hướng xử lý là đủ gây ấn tượng.</div>`},
 {d:"adv",q:`Eventual consistency là gì? Khi nào chấp nhận được?`,a:`<strong>Eventual consistency (nhất quán cuối cùng)</strong>: sau khi ghi, các bản sao <strong>không đồng bộ ngay</strong> mà sẽ <strong>giống nhau sau một khoảng ngắn</strong>. Trong lúc đó, người đọc ở node khác có thể thấy dữ liệu hơi cũ.<br><br>Đây là cái giá để đạt tính sẵn sàng cao và scale lớn (phía AP của CAP, triết lý BASE).<br>• <strong>Chấp nhận được</strong>: lượt like, số view, feed mạng xã hội, gợi ý — trễ vài giây không sao.<br>• <strong>Không nên</strong>: số dư tài khoản, tồn kho khi thanh toán, chỗ ngồi máy bay — cần nhất quán mạnh.<div class="tip"><b>Mẹo trả lời:</b> gắn với ví dụ nghiệp vụ. "Đếm view thì eventual là đủ; trừ tiền thì phải nhất quán mạnh."</div>`},
],
rest:[
 {d:"basic",q:`HTTP là gì? Một request/response gồm những phần nào?`,a:`<strong>HTTP</strong> là giao thức trình duyệt/app dùng để nói chuyện với server, theo kiểu <strong>hỏi–đáp (request–response)</strong>: client gửi một yêu cầu, server trả một phản hồi.<br>Một <strong>request</strong> gồm:<br>• <strong>Method</strong> — làm gì (GET, POST…).<br>• <strong>URL</strong> — tài nguyên nào.<br>• <strong>Header</strong> — thông tin kèm theo (token, kiểu dữ liệu).<br>• <strong>Body</strong> — dữ liệu gửi lên (thường JSON, với POST/PUT).<br>Một <strong>response</strong> gồm: <strong>status code</strong> (200, 404…), <strong>header</strong>, và <strong>body</strong> (dữ liệu trả về).<pre><code>POST /api/users HTTP/1.1
Host: example.com
Content-Type: application/json          &lt;- header
Authorization: Bearer eyJ...            &lt;- header

{ "name": "Thien" }                     &lt;- body</code></pre>`},
 {d:"basic",q:`REST là gì? Nguyên tắc chính?`,a:`<strong>REST</strong> là một phong cách thiết kế API dựa trên HTTP, coi mọi thứ là <strong>tài nguyên (resource)</strong> và thao tác qua các method chuẩn. Nguyên tắc chính:<br>• <strong>Tài nguyên định danh bằng URL</strong>, dùng <strong>danh từ</strong> (<code>/users/12</code>), không phải động từ.<br>• <strong>Dùng HTTP method đúng nghĩa</strong>: GET đọc, POST tạo, PUT/PATCH sửa, DELETE xóa.<br>• <strong>Stateless</strong> — mỗi request tự chứa đủ thông tin, server không nhớ phiên.<br>• <strong>Dùng status code chuẩn</strong> và biểu diễn thường là <strong>JSON</strong>.<pre><code>GET    /api/orders        -&gt; danh sách đơn
GET    /api/orders/12     -&gt; 1 đơn
POST   /api/orders        -&gt; tạo đơn
DELETE /api/orders/12     -&gt; xóa đơn</code></pre>`},
 {d:"basic",q:`Ý nghĩa các HTTP method? Cái nào safe / idempotent?`,a:`• <strong>GET</strong> — đọc dữ liệu. <strong>Safe</strong> (không đổi gì) và idempotent.<br>• <strong>POST</strong> — tạo mới. <strong>KHÔNG</strong> idempotent (gọi 2 lần tạo 2 bản ghi).<br>• <strong>PUT</strong> — thay thế <strong>toàn bộ</strong> tài nguyên. Idempotent.<br>• <strong>PATCH</strong> — sửa <strong>một phần</strong>.<br>• <strong>DELETE</strong> — xóa. Idempotent (xóa rồi xóa nữa vẫn là "đã xóa").<br><br>Hai khái niệm hay hỏi:<br>• <strong>Safe</strong> = không làm thay đổi dữ liệu trên server.<br>• <strong>Idempotent</strong> = gọi 1 lần hay nhiều lần đều cho <strong>cùng kết quả</strong> trạng thái.<div class="tip"><b>Vì sao quan trọng:</b> mạng chập chờn hay retry — method idempotent gọi lại an toàn, còn POST gọi lại dễ tạo trùng.</div>`},
 {d:"basic",q:`Các nhóm status code? Cho ví dụ.`,a:`Status code báo kết quả của request, chia theo chữ số đầu:<br>• <strong>2xx thành công</strong> — <code>200 OK</code>, <code>201 Created</code> (tạo xong), <code>204 No Content</code> (ok nhưng không trả body).<br>• <strong>3xx chuyển hướng</strong> — <code>301/302 Redirect</code>, <code>304 Not Modified</code> (dùng cache).<br>• <strong>4xx lỗi phía client</strong> — <code>400 Bad Request</code>, <code>401 Unauthorized</code>, <code>403 Forbidden</code>, <code>404 Not Found</code>, <code>409 Conflict</code>, <code>422 Unprocessable</code>, <code>429 Too Many Requests</code>.<br>• <strong>5xx lỗi phía server</strong> — <code>500 Internal Server Error</code>, <code>503 Service Unavailable</code>.<div class="tip"><b>Bẫy:</b> đừng trả <code>200 OK</code> kèm thông báo lỗi trong body — hãy dùng đúng mã lỗi để client xử lý được.</div>`},
 {d:"basic",q:`401 và 403 khác nhau thế nào?`,a:`Hai mã rất dễ nhầm:<br>• <strong>401 Unauthorized</strong> — thực ra nghĩa là "<strong>chưa xác thực</strong>": bạn chưa đăng nhập, thiếu token hoặc token sai/hết hạn. Server chưa biết bạn là ai.<br>• <strong>403 Forbidden</strong> — "<strong>đã biết bạn là ai nhưng không đủ quyền</strong>": đăng nhập rồi nhưng không được phép vào tài nguyên này.<pre><code>Chưa gửi token           -&gt; 401 (hãy đăng nhập đi)
Token user thường
  mà gọi API admin       -&gt; 403 (biết bạn rồi, nhưng cấm)</code></pre><div class="tip"><b>Nhớ gọn:</b> 401 = "bạn là ai?"; 403 = "biết rồi, nhưng không cho".</div>`},
 {d:"basic",q:`Thiết kế URL tài nguyên trong REST thế nào cho chuẩn?`,a:`Quy tắc vàng: URL là <strong>danh từ (số nhiều)</strong>, còn hành động để HTTP method lo — <strong>đừng nhét động từ vào URL</strong>.<br>• Dùng danh từ: <code>/users</code>, <code>/orders</code>.<br>• Phân cấp quan hệ: <code>/users/12/orders</code> (đơn của user 12).<br>• Lọc/sắp/trang bằng query param, không bằng path.<pre><code>// TỐT
GET    /api/users/12/orders
DELETE /api/orders/55

// TỆ (động từ trong URL)
GET  /api/getUserOrders?id=12
POST /api/deleteOrder?id=55</code></pre><div class="tip"><b>Mẹo:</b> dùng chữ thường, gạch ngang cho dễ đọc (<code>/purchase-orders</code>), và nhất quán số nhiều.</div>`},
 {d:"basic",q:`Body và JSON trong REST hoạt động thế nào?`,a:`Dữ liệu gửi lên và trả về trong REST thường ở định dạng <strong>JSON</strong> (chuỗi text có cấu trúc key–value). Header <code>Content-Type: application/json</code> cho biết body là JSON.<br>• Client POST/PUT: đặt dữ liệu trong <strong>body</strong> dạng JSON.<br>• Server trả về: body JSON + status code phù hợp.<pre><code>// Request
POST /api/users
Content-Type: application/json
{ "name": "Thien", "age": 25 }

// Response
201 Created
{ "id": 12, "name": "Thien", "age": 25 }</code></pre><div class="tip"><b>Mẹo:</b> GET thường không có body; dữ liệu lọc/trang của GET nằm ở <strong>query string</strong> (<code>?page=0</code>), không để trong body.</div>`},
 {d:"mid",q:`"Stateless" trong REST nghĩa là gì?`,a:`Stateless nghĩa là <strong>server không nhớ gì giữa các request</strong> — mỗi request phải <strong>tự chứa đủ thông tin</strong> để xử lý (vd token xác thực gửi kèm mỗi lần), server không dựa vào "phiên" lưu trong bộ nhớ của nó.<br><br>Lợi ích lớn: <strong>dễ scale ngang</strong>. Vì không server nào giữ trạng thái riêng, request của bạn có thể đi vào <strong>bất kỳ server nào</strong> cũng xử lý được → chỉ cần thêm máy khi tải tăng.<pre><code>Mỗi request đều kèm: Authorization: Bearer &lt;token&gt;
=&gt; server nào nhận cũng tự xác thực được, không cần "nhớ" bạn</code></pre><div class="tip"><b>Liên hệ:</b> đây là lý do JWT (token tự chứa) hợp với REST hơn là session lưu ở server.</div>`},
 {d:"mid",q:`PUT, PATCH và POST khác nhau thế nào?`,a:`• <strong>POST</strong> — <strong>tạo mới</strong>, server thường tự sinh id. Gọi 2 lần tạo 2 bản ghi (không idempotent).<br>• <strong>PUT</strong> — <strong>thay thế toàn bộ</strong> tài nguyên tại URL đã biết. Bạn gửi đủ các field; thiếu field có thể bị đưa về mặc định. Idempotent.<br>• <strong>PATCH</strong> — <strong>sửa một phần</strong>, chỉ gửi field cần đổi.<pre><code>POST  /api/users           { "name": "A", "age": 20 }  -&gt; tạo id 12
PUT   /api/users/12        { "name": "A", "age": 21 }  -&gt; ghi đè toàn bộ
PATCH /api/users/12        { "age": 21 }               -&gt; chỉ đổi age</code></pre>`},
 {d:"mid",q:`Versioning API để làm gì? Có mấy cách?`,a:`Khi API đã có người dùng, bạn không thể sửa kiểu <strong>phá vỡ client cũ</strong> (breaking change). <strong>Versioning</strong> cho phép ra phiên bản mới mà bản cũ vẫn chạy.<br>Các cách:<br>• <strong>Qua URL</strong> — <code>/api/v1/users</code>, <code>/api/v2/users</code>. Phổ biến, rõ ràng, dễ test.<br>• <strong>Qua header</strong> — <code>Accept: application/vnd.app.v2+json</code>. Gọn URL nhưng khó thử bằng tay.<br>• <strong>Qua query param</strong> — <code>/api/users?version=2</code>.<div class="tip"><b>Mẹo:</b> versioning qua URL dùng nhiều nhất vì nhìn là biết, dễ debug. Chỉ tăng version khi có thay đổi phá vỡ, không phải mỗi lần thêm field mới.</div>`},
 {d:"mid",q:`Thiết kế API phân trang, lọc, sắp xếp thế nào?`,a:`Dùng <strong>query parameter</strong>, không nhét vào path:<br>• <strong>Phân trang</strong> — <code>?page=0&amp;size=20</code>.<br>• <strong>Sắp xếp</strong> — <code>?sort=createdAt,desc</code>.<br>• <strong>Lọc</strong> — <code>?status=OPEN&amp;minAmount=100</code>.<br><br>Nên trả kèm tổng số để frontend dựng thanh phân trang.<pre><code>GET /api/invoices?page=0&amp;size=20&amp;sort=dueDate,desc&amp;status=OPEN

// response kèm metadata
{ "content": [ ... ], "page": 0, "size": 20, "totalElements": 243 }</code></pre><div class="tip"><b>Mẹo:</b> dữ liệu rất lớn (feed vô tận) nên dùng <strong>cursor-based</strong> (<code>?after=last_id</code>) thay cho page/offset để nhanh và ổn định khi dữ liệu đang thay đổi.</div>`},
 {d:"mid",q:`Gửi thông tin xác thực qua header thế nào? Bearer token là gì?`,a:`Trong REST stateless, client chứng minh "tôi là ai" bằng cách gửi <strong>token trong header</strong> <code>Authorization</code> ở <strong>mỗi request</strong>.<br>Dạng phổ biến là <strong>Bearer token</strong> (thường là JWT): chữ "Bearer" nghĩa là "ai cầm token này thì được coi là chủ nhân" — nên phải giữ bí mật.<pre><code>GET /api/me
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

// thiếu/sai token -&gt; 401 Unauthorized</code></pre><div class="tip"><b>Mẹo:</b> token đi kèm mỗi request (vì stateless), luôn qua <strong>HTTPS</strong> để không bị lộ. Khác với <code>Basic</code> (user:pass mã hóa base64 — yếu, chỉ chấp nhận khi có HTTPS).</div>`},
 {d:"mid",q:`CORS là gì? (giải thích nôm na)`,a:`Trình duyệt có luật an toàn <strong>same-origin</strong>: mặc định, trang web ở origin này <strong>không được gọi</strong> API ở origin khác (khác domain/port/scheme). <strong>CORS</strong> (Cross-Origin Resource Sharing) là cơ chế để <strong>server cho phép</strong> những origin nào được gọi.<br><br>Quan trọng: CORS do <strong>server khai báo</strong> bằng các header <code>Access-Control-Allow-*</code>, và chỉ <strong>trình duyệt</strong> mới thực thi (Postman/curl không bị chặn).<pre><code>// Server trả về:
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE</code></pre><div class="tip"><b>Bẫy:</b> lỗi CORS là do trình duyệt chặn vì server <strong>chưa cho phép origin của bạn</strong> — sửa ở cấu hình server, không phải ở frontend.</div>`},
 {d:"mid",q:`DTO là gì? Vì sao cần validate request?`,a:`<strong>DTO (Data Transfer Object)</strong> là object định hình <strong>dữ liệu vào/ra của API</strong>, tách khỏi entity trong database. Lợi ích:<br>• Không lộ field nhạy cảm (vd password, cột nội bộ).<br>• Giữ <strong>hợp đồng API ổn định</strong> dù schema DB có đổi.<br>• Tránh lỗi vòng lặp/lazy-loading khi chuyển entity thành JSON.<br><br><strong>Validation</strong> = kiểm tra dữ liệu client gửi lên có hợp lệ không, <strong>trước khi</strong> xử lý — nguyên tắc "không bao giờ tin dữ liệu từ client".<pre><code>class CreateUserRequest {
  @NotBlank String name;
  @Email    String email;
  @Min(18)  int age;
}
// controller nhận (@Valid @RequestBody CreateUserRequest req)
// sai -&gt; tự trả 400 kèm danh sách field lỗi</code></pre>`},
 {d:"mid",q:`Rate limiting là gì? Vì sao cần?`,a:`<strong>Rate limiting</strong> là <strong>giới hạn số request</strong> một client được gọi trong một khoảng thời gian (vd 100 request/phút). Mục đích: chống lạm dụng, chống spam/brute-force, bảo vệ server khỏi quá tải, chia công bằng tài nguyên.<br><br>Khi vượt hạn, server trả <strong><code>429 Too Many Requests</code></strong>, thường kèm header báo khi nào thử lại.<pre><code>HTTP/1.1 429 Too Many Requests
Retry-After: 30
X-RateLimit-Remaining: 0        # còn 0 lượt trong cửa sổ này</code></pre><div class="tip"><b>Mẹo:</b> thuật toán hay dùng là <strong>token bucket</strong> / sliding window; thường cài bằng Redis vì cần đếm nhanh &amp; chia sẻ giữa nhiều server.</div>`},
 {d:"mid",q:`REST và GraphQL khác nhau thế nào? (ngắn gọn)`,a:`• <strong>REST</strong> — nhiều endpoint, mỗi endpoint trả <strong>cấu trúc cố định</strong>. Dễ bị <strong>over-fetching</strong> (trả thừa field) hoặc <strong>under-fetching</strong> (phải gọi nhiều endpoint để ghép đủ dữ liệu).<br>• <strong>GraphQL</strong> — <strong>một endpoint</strong>, client tự <strong>khai báo đúng field cần</strong>, server trả vừa đủ. Linh hoạt cho client đa dạng (mobile/web).<pre><code>// GraphQL: client xin đúng thứ cần
query { user(id: 12) { name, orders { id, total } } }</code></pre><div class="tip"><b>Chọn thế nào:</b> REST đơn giản, cache HTTP dễ, hợp đa số API. GraphQL mạnh khi dữ liệu phức tạp và client cần linh hoạt, nhưng cache &amp; phân quyền khó hơn.</div>`},
 {d:"adv",q:`Idempotency là gì và vì sao quan trọng? Cách làm?`,a:`<strong>Idempotency</strong>: gọi một thao tác <strong>nhiều lần cho kết quả như gọi một lần</strong>. Quan trọng vì mạng hay chập chờn và client thường <strong>retry</strong> — không có idempotency thì một lần bấm "Thanh toán" bị retry có thể <strong>trừ tiền 2 lần</strong>.<br><br>GET/PUT/DELETE vốn idempotent, nhưng <strong>POST thì không</strong>. Cách làm idempotent cho POST: client gửi một <strong>Idempotency-Key</strong> duy nhất; server lưu key đã xử lý, nếu thấy key trùng thì <strong>trả lại kết quả cũ</strong> thay vì tạo mới.<pre><code>POST /api/payments
Idempotency-Key: 7c3f-9a21-...     &lt;- cùng key này khi retry

// Server: key đã xử lý rồi? -&gt; trả kết quả cũ, KHÔNG trừ tiền lần nữa</code></pre>`},
 {d:"adv",q:`API trả lỗi nên có cấu trúc thế nào cho tốt?`,a:`Lỗi cần <strong>nhất quán và máy đọc được</strong>, để frontend xử lý tự động thay vì đoán:<br>• Dùng đúng <strong>HTTP status</strong> theo ngữ nghĩa (400 sai input, 404 không thấy, 409 xung đột, 500 lỗi server).<br>• Body có cấu trúc cố định: <strong>mã lỗi</strong> (code để máy xử lý), <strong>message</strong> (dễ hiểu), <strong>timestamp</strong>, và danh sách <strong>lỗi từng field</strong> khi validate.<pre><code>HTTP/1.1 400 Bad Request
{
  "code": "VALIDATION_ERROR",
  "message": "Dữ liệu không hợp lệ",
  "timestamp": "2024-05-01T10:00:00Z",
  "errors": [ { "field": "email", "message": "Email sai định dạng" } ]
}</code></pre><div class="tip"><b>Bẫy:</b> đừng trả <code>200 OK</code> rồi giấu lỗi trong body, và đừng lộ stack trace/thông tin nội bộ ra client (rủi ro bảo mật).</div>`},
],
react:[
 {d:"basic",q:`React là gì? Component là gì?`,a:`React là một <strong>thư viện JavaScript</strong> (của Meta) để dựng giao diện người dùng theo kiểu <strong>chia nhỏ thành component</strong>. Thay vì tự tay sửa HTML, bạn mô tả "UI trông thế nào ứng với dữ liệu hiện tại", còn việc cập nhật màn hình để React lo.<br><br>Hình dung đơn giản: một trang web giống bộ lego — mỗi <strong>component</strong> là một viên (nút bấm, ô tìm kiếm, bảng…). Component chỉ là một <strong>function trả về giao diện</strong> (JSX), tái sử dụng và lồng vào nhau được.<pre><code>// một component = một function trả về UI
function Welcome() {
  return &lt;h1&gt;Xin chào!&lt;/h1&gt;;
}

// dùng lại như một thẻ HTML
&lt;Welcome /&gt;</code></pre><div class="tip"><b>Mẹo:</b> tên component luôn <strong>viết hoa chữ đầu</strong> (<code>Welcome</code>); viết thường React sẽ tưởng là thẻ HTML bình thường.</div>`},
 {d:"basic",q:`JSX là gì?`,a:`JSX là cú pháp cho phép viết "HTML ngay trong JavaScript". Nó không phải HTML thật — khi build, JSX được dịch thành lời gọi <code>React.createElement(...)</code> để tạo các phần tử UI.<br><br>Vài điểm khác HTML cần nhớ:<br>• Thuộc tính viết <strong>camelCase</strong>: <code>className</code> thay cho <code>class</code>, <code>onClick</code> thay cho <code>onclick</code>.<br>• Nhúng biểu thức JS bằng <strong>ngoặc nhọn</strong> <code>{ }</code>.<br>• Mỗi component trả về <strong>một phần tử gốc</strong> duy nhất (bọc bằng <code>&lt;div&gt;</code> hoặc Fragment <code>&lt;&gt;...&lt;/&gt;</code>).<pre><code>const name = "Thien";
return (
  &lt;div className="box"&gt;
    &lt;p&gt;Chào {name}&lt;/p&gt;              {/* nhúng biến bằng { } */}
    &lt;button onClick={save}&gt;Lưu&lt;/button&gt;
  &lt;/div&gt;
);</code></pre>`},
 {d:"basic",q:`Virtual DOM là gì (nôm na)?`,a:`DOM là cây các phần tử HTML thật trên trình duyệt; thao tác trực tiếp lên nó khá <strong>chậm</strong>. <strong>Virtual DOM</strong> là một bản sao nhẹ của UI nằm trong bộ nhớ (chỉ là object JS).<br><br>Nói nôm na: mỗi khi dữ liệu đổi, React dựng một "bản vẽ" virtual DOM mới, <strong>so sánh (diffing)</strong> với bản cũ để tìm đúng chỗ khác nhau, rồi chỉ sửa <strong>đúng phần đó</strong> lên DOM thật — quá trình này gọi là <strong>reconciliation</strong>. Nhờ vậy nhanh hơn việc tự dựng lại cả trang.<div class="tip"><b>Ý chính:</b> bạn chỉ cần lo "UI ứng với dữ liệu nào", còn việc cập nhật tối thiểu lên màn hình là của React.</div>`},
 {d:"basic",q:`Props vs State?`,a:`Hai nguồn dữ liệu của một component:<br>• <strong>Props</strong> — dữ liệu cha <strong>truyền xuống</strong> con, con chỉ được đọc chứ <strong>không được sửa</strong> (giống tham số của một function).<br>• <strong>State</strong> — dữ liệu <strong>nội bộ</strong> của component, thay đổi được, và mỗi lần đổi sẽ khiến component <strong>render lại</strong>.<br><br>Nguyên tắc vàng: <strong>dữ liệu đi xuống</strong> (qua props), <strong>sự kiện đi lên</strong> (con gọi callback do cha truyền xuống).<pre><code>function Parent() {
  const [name] = useState("Thien");
  return &lt;Child name={name} /&gt;;   // truyền xuống qua props
}
function Child({ name }) {
  return &lt;p&gt;Chào {name}&lt;/p&gt;;        // chỉ đọc, không sửa props
}</code></pre>`},
 {d:"basic",q:`<code>useState</code> dùng thế nào? Quy tắc của Hooks?`,a:`<code>useState</code> giúp function component "nhớ" được dữ liệu giữa các lần render. Nó trả về một mảng 2 phần tử: <strong>giá trị hiện tại</strong> và <strong>hàm cập nhật</strong>.<br><br>Lưu ý quan trọng: gọi hàm set sẽ <strong>lên lịch render lại</strong> (bất đồng bộ — không đổi ngay lập tức). Khi giá trị mới phụ thuộc giá trị cũ, hãy dùng <strong>dạng hàm</strong> <code>setX(prev =&gt; ...)</code> để chắc chắn đúng.<br><br>Quy tắc Hooks: chỉ gọi Hook ở <strong>top-level</strong> của component (không đặt trong <code>if</code>, vòng lặp hay hàm lồng nhau) và chỉ trong component/custom hook.<pre><code>const [count, setCount] = useState(0);

setCount(count + 1);          // ổn cho trường hợp đơn giản
setCount(prev =&gt; prev + 1);   // AN TOÀN khi phụ thuộc giá trị cũ</code></pre><div class="tip"><b>Bẫy:</b> gọi <code>setCount</code> xong đọc <code>count</code> ngay vẫn ra giá trị cũ — vì state mới chỉ có ở lần render kế tiếp.</div>`},
 {d:"mid",q:`<code>useEffect</code> dùng khi nào? Dependency array và bẫy thường gặp?`,a:`<code>useEffect</code> dùng để chạy <strong>side effect</strong> — những việc "ngoài" render như gọi API, lắng nghe sự kiện, đặt timer. Nó chạy <strong>sau khi</strong> component đã render xong.<br><br><strong>Dependency array</strong> quyết định khi nào effect chạy lại:<br>• <code>[]</code> — chạy <strong>một lần</strong> khi component xuất hiện (mount).<br>• <code>[a, b]</code> — chạy lại mỗi khi <code>a</code> hoặc <code>b</code> đổi.<br>• bỏ trống (không truyền mảng) — chạy sau <strong>mọi</strong> lần render (hiếm khi muốn).<br><br>Trả về một <strong>cleanup function</strong> để dọn dẹp (gỡ timer, hủy subscribe) trước khi chạy lại hoặc khi unmount.<pre><code>useEffect(() =&gt; {
  const id = setInterval(tick, 1000);
  return () =&gt; clearInterval(id);   // cleanup: tránh rò rỉ
}, []);                             // [] = chỉ chạy 1 lần</code></pre><div class="tip"><b>Bẫy hay gặp:</b> quên bỏ biến vào deps → effect dùng giá trị cũ (stale); hoặc để một object/hàm tạo mới mỗi render vào deps → effect chạy lặp vô tận.</div>`},
 {d:"mid",q:`Khi nào component re-render? Cách tránh render thừa?`,a:`Một component render lại khi: <strong>state của nó đổi</strong>, <strong>props đổi</strong>, hoặc <strong>component cha render lại</strong> (kéo con theo). Render lại không có nghĩa DOM phải đổi — React vẫn so sánh virtual DOM rồi mới cập nhật phần cần thiết.<br><br>Giảm render thừa:<br>• <code>React.memo</code> — bọc component con để nó chỉ render lại khi props thật sự đổi.<br>• <code>useMemo</code>/<code>useCallback</code> — giữ ổn định giá trị/hàm truyền xuống.<br>• Đặt state <strong>càng gần nơi dùng càng tốt</strong>, tách component nhỏ.<br>• Dùng <code>key</code> ổn định cho danh sách.<div class="tip"><b>Lưu ý:</b> đừng tối ưu sớm — phần lớn lần render lại là rẻ. Chỉ ra tay khi đo thấy chậm thật (React DevTools Profiler).</div>`},
 {d:"mid",q:`Vì sao cần <code>key</code> khi render danh sách?`,a:`Khi render một danh sách bằng <code>.map()</code>, React cần một <strong><code>key</code> ổn định và duy nhất</strong> cho mỗi phần tử để biết cái nào được thêm, xóa hay đổi vị trí — nhờ đó cập nhật đúng và <strong>giữ đúng state</strong> của từng item.<br><br>Nên dùng <strong>id thật</strong> từ dữ liệu làm key. <strong>Tránh dùng index</strong> của mảng khi danh sách có thể sắp xếp/chèn/xóa, vì index đổi sẽ khiến React gán nhầm state giữa các item (ô input, ô đang chọn… bị lẫn lộn).<pre><code>{users.map(u =&gt; (
  &lt;li key={u.id}&gt;{u.name}&lt;/li&gt;   // key = id ổn định
))}
// TRÁNH: key={index} khi list có thể đổi thứ tự</code></pre>`},
 {d:"mid",q:`Controlled vs uncontrolled input?`,a:`Hỏi về cách quản lý giá trị của ô nhập liệu (input):<br>• <strong>Controlled</strong> — React state là "nguồn sự thật": input lấy <code>value</code> từ state và cập nhật qua <code>onChange</code>. Dễ validate, dễ điều khiển (disable nút, format…).<br>• <strong>Uncontrolled</strong> — DOM tự giữ giá trị, bạn chỉ đọc khi cần qua <code>ref</code>. Ít code hơn, hợp form đơn giản hoặc input file.<br><br>Form nghiệp vụ (ERP) thường dùng <strong>controlled</strong> để kiểm soát chặt.<pre><code>// Controlled
const [email, setEmail] = useState("");
&lt;input value={email} onChange={e =&gt; setEmail(e.target.value)} /&gt;

// Uncontrolled
const ref = useRef();
&lt;input ref={ref} /&gt;   // đọc ref.current.value khi submit</code></pre>`},
 {d:"mid",q:`Lifting state up và prop drilling là gì?`,a:`<strong>Lifting state up</strong> (nâng state lên): khi hai component anh em cần dùng chung một dữ liệu, bạn đưa state đó lên <strong>component cha chung gần nhất</strong>, rồi truyền xuống cho cả hai. Một nơi giữ dữ liệu → tránh lệch nhau.<br><br><strong>Prop drilling</strong> là hệ quả khó chịu: để đưa dữ liệu xuống component ở sâu, bạn phải <strong>truyền prop qua nhiều tầng trung gian</strong> dù chúng không dùng tới. Khắc phục bằng <strong>Context API</strong> hoặc state manager (Zustand — đúng stack của bạn).<pre><code>App (giữ user)
 └─ Layout        ← chỉ truyền tiếp, không dùng
     └─ Header    ← chỉ truyền tiếp
         └─ Avatar(user)   ← nơi thật sự cần
// &gt;&gt; Context giúp Avatar lấy thẳng, khỏi khoan qua từng tầng</code></pre>`},
 {d:"mid",q:`Context API: khi nào dùng, hạn chế gì?`,a:`Context API cho phép chia sẻ dữ liệu cho <strong>cả một nhánh cây component</strong> mà không phải truyền prop tay qua từng tầng — giải pháp phổ biến cho <strong>prop drilling</strong>.<br><br>Hợp với dữ liệu <strong>toàn cục, ít đổi</strong>: theme (sáng/tối), user đăng nhập, ngôn ngữ. Hạn chế: khi <code>value</code> của Context đổi, <strong>mọi component đang dùng nó đều render lại</strong> → không hợp cho state thay đổi liên tục (khi đó dùng Zustand/Redux có selector).<pre><code>const ThemeContext = createContext("light");

// cung cấp
&lt;ThemeContext.Provider value="dark"&gt;
  &lt;App /&gt;
&lt;/ThemeContext.Provider&gt;

// tiêu thụ ở bất kỳ đâu bên trong
const theme = useContext(ThemeContext);</code></pre>`},
 {d:"mid",q:`<code>useMemo</code> vs <code>useCallback</code> — khi nào cần, đừng lạm dụng?`,a:`Hai Hook để <strong>ghi nhớ (memoize)</strong> giữa các lần render, tránh tính lại/tạo lại không cần thiết:<br>• <strong><code>useMemo</code></strong> — nhớ <strong>kết quả</strong> của một phép tính nặng; chỉ tính lại khi dependency đổi.<br>• <strong><code>useCallback</code></strong> — nhớ <strong>chính hàm</strong> (giữ nguyên tham chiếu), hữu ích khi truyền hàm xuống component con đã bọc <code>React.memo</code>.<pre><code>const sorted  = useMemo(() =&gt; bigSort(items), [items]);  // nhớ kết quả
const onClick = useCallback(() =&gt; save(id), [id]);        // nhớ hàm</code></pre><div class="tip"><b>Đừng lạm dụng:</b> bản thân memo cũng tốn chi phí (so sánh deps, giữ bộ nhớ). Chỉ dùng cho tính toán thật sự nặng, hoặc để chặn render component con đắt tiền — còn lại cứ để React chạy bình thường.</div>`},
 {d:"mid",q:`<code>useRef</code> dùng để làm gì?`,a:`<code>useRef</code> tạo một "cái hộp" <code>{ current: ... }</code> <strong>tồn tại xuyên suốt các lần render</strong> nhưng <strong>đổi giá trị không gây re-render</strong>. Hai công dụng chính:<br>• <strong>Tham chiếu tới phần tử DOM</strong> — vd focus vào input, đo kích thước.<br>• <strong>Lưu giá trị "ngầm"</strong> không cần hiển thị — vd id của timer, giá trị ở lần render trước.<pre><code>const inputRef = useRef(null);
useEffect(() =&gt; { inputRef.current.focus(); }, []); // tự focus
return &lt;input ref={inputRef} /&gt;;</code></pre><div class="tip"><b>Phân biệt với state:</b> cần hiển thị lên UI → dùng <code>useState</code>; chỉ cần nhớ ngầm, đổi mà không vẽ lại → dùng <code>useRef</code>.</div>`},
 {d:"mid",q:`Custom hook là gì?`,a:`Custom hook là một <strong>function có tên bắt đầu bằng <code>use</code></strong>, gói một đoạn <strong>logic tái sử dụng</strong> (thường có dùng các hook khác bên trong) để nhiều component xài chung. Nó tách <strong>logic ra khỏi giao diện</strong>.<br><br>Ví dụ gom logic "lấy giá trị debounce" hay "đọc/ghi localStorage" thành <code>useDebounce</code>, <code>useAuth</code>… Trả về gì là tùy bạn (giá trị, object, hay mảng).<pre><code>function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = () =&gt; setOn(v =&gt; !v);
  return [on, toggle];     // tái dùng ở nhiều nơi
}

// dùng:
const [open, toggleOpen] = useToggle();</code></pre>`},
 {d:"mid",q:`<code>useReducer</code> là gì? Khi nào dùng thay <code>useState</code>?`,a:`<code>useReducer</code> là lựa chọn thay cho <code>useState</code> khi state <strong>phức tạp</strong> (nhiều trường liên quan) hoặc cách cập nhật có nhiều nhánh. Bạn gom mọi logic thay đổi vào một hàm <strong>reducer</strong> <code>(state, action) =&gt; newState</code>, rồi phát <strong>action</strong> bằng <code>dispatch</code>.<br><br>Nói nôm na: thay vì rải nhiều <code>setX</code> khắp nơi, bạn chỉ "gửi lệnh" (action), còn việc tính state mới nằm gọn một chỗ — dễ đọc, dễ test.<pre><code>function reducer(state, action) {
  switch (action.type) {
    case "inc":   return { count: state.count + 1 };
    case "reset": return { count: 0 };
    default:      return state;
  }
}
const [state, dispatch] = useReducer(reducer, { count: 0 });
dispatch({ type: "inc" });</code></pre>`},
 {d:"mid",q:`Fetch data trong React — tự viết vs TanStack Query?`,a:`Cách thủ công: dùng <code>useEffect</code> + <code>fetch</code>, rồi tự quản <strong>loading / error / dữ liệu</strong> bằng state. Nó chạy được nhưng bạn phải tự lo cache, refetch, hủy request cũ, chống gọi trùng… rất dễ sót.<br><br><strong>TanStack Query</strong> (React Query) lo sẵn những việc đó: cache, dedupe (gộp request trùng), retry, <strong>stale-while-revalidate</strong> (hiện dữ liệu cũ trong lúc lấy mới), và invalidation sau khi sửa dữ liệu. Gọn và chắc hơn nhiều — đúng stack của bạn.<pre><code>// tự viết: phải tự quản nhiều state
const [data, setData]       = useState(null);
const [loading, setLoading] = useState(true);
// ...useEffect + fetch + try/catch...

// TanStack Query: gọn
const { data, isLoading, error } = useQuery({
  queryKey: ["invoices", page],
  queryFn: () =&gt; fetchInvoices(page),
});</code></pre>`},
 {d:"mid",q:`Tối ưu performance React cơ bản?`,a:`Vài cách "dễ làm, hiệu quả" khi app bắt đầu chậm:<br>• <strong>Đo trước</strong> bằng React DevTools Profiler — tìm component render nhiều/đắt, đừng đoán.<br>• <strong>Chia nhỏ &amp; đặt state cục bộ</strong> để render lại gọn trong vùng nhỏ.<br>• <strong><code>React.memo</code> + <code>useCallback</code></strong> cho component con nặng nhận props ổn định.<br>• <strong>Virtualize</strong> bảng/danh sách rất dài (chỉ render phần đang nhìn thấy — react-window).<br>• <strong>Lazy load</strong> route/màn hình bằng <code>React.lazy</code> + <code>Suspense</code> để giảm bundle ban đầu.<br>• <strong>Debounce</strong> ô tìm kiếm, cache request bằng TanStack Query.<pre><code>const Report = React.lazy(() =&gt; import("./Report")); // tách bundle
&lt;Suspense fallback={&lt;Spinner /&gt;}&gt;
  &lt;Report /&gt;
&lt;/Suspense&gt;</code></pre>`},
 {d:"adv",q:`<code>React.memo</code> và cách tránh re-render lan rộng?`,a:`<code>React.memo</code> bọc một component để nó <strong>bỏ qua render lại nếu props không đổi</strong> (so sánh nông — shallow). Hữu ích cho component con đắt tiền bị cha render kéo theo.<br><br>Nhưng memo dễ "vô hiệu" nếu props là <strong>object/hàm tạo mới mỗi render</strong> — vì tham chiếu khác nhau sẽ bị coi như props đổi. Vì vậy memo thường đi kèm <code>useCallback</code>/<code>useMemo</code> để giữ props ổn định.<pre><code>const Row = React.memo(function Row({ item, onSelect }) {
  return &lt;li onClick={onSelect}&gt;{item.name}&lt;/li&gt;;
});

// giữ onSelect ổn định để memo có tác dụng
const onSelect = useCallback(() =&gt; pick(id), [id]);</code></pre><div class="tip"><b>Bẫy:</b> truyền thẳng <code>onSelect={() =&gt; ...}</code> (hàm inline) làm memo mất tác dụng, vì mỗi render là một hàm mới.</div>`},
],
ts:[
 {d:"basic",q:`TypeScript là gì? Lợi ích so với JavaScript?`,a:`TypeScript là <strong>JavaScript có thêm kiểu (type)</strong>. Bạn khai báo "biến này là số, hàm này nhận chuỗi…", trình biên dịch sẽ <strong>bắt lỗi ngay khi code</strong> thay vì để lỗi nổ lúc chạy. Cuối cùng TS vẫn được biên dịch (compile) ra JS thường để chạy.<br><br>Lợi ích chính:<br>• <strong>Bắt lỗi sớm</strong> — gõ sai tên thuộc tính, truyền sai kiểu là báo đỏ ngay.<br>• <strong>Gợi ý thông minh</strong> (autocomplete/IntelliSense) tốt hơn hẳn.<br>• <strong>Tự tư liệu hóa</strong> — nhìn kiểu là hiểu dữ liệu; refactor an toàn, hợp dự án lớn/nhiều người.<pre><code>function greet(name: string) {
  return "Hi " + name.toUpperCase();
}
greet(123);   // LỖI ngay khi viết: 123 không phải string</code></pre>`},
 {d:"basic",q:`Type inference (suy luận kiểu) là gì?`,a:`<strong>Type inference</strong> nghĩa là TypeScript <strong>tự đoán kiểu</strong> dựa trên giá trị, bạn không phải ghi kiểu ra mọi chỗ. Code vì thế vẫn gọn như JS mà vẫn an toàn.<pre><code>let n = 5;          // TS tự hiểu n: number
n = "hello";        // LỖI — n đã là number

const arr = [1, 2]; // number[]
arr.push("x");      // LỖI — chỉ nhận number</code></pre><div class="tip"><b>Khi nào tự ghi kiểu:</b> cho <strong>tham số hàm</strong> và <strong>kiểu trả về của API công khai</strong> (TS không đoán được ý bạn); còn biến cục bộ thường để nó tự suy luận cho gọn.</div>`},
 {d:"mid",q:`<code>interface</code> vs <code>type</code>?`,a:`Cả hai đều mô tả "hình dạng" của object, phần lớn trường hợp dùng cái nào cũng được.<br>• <strong><code>interface</code></strong> — thiên về mô tả object/class, <strong>mở rộng được</strong> (<code>extends</code>) và có <strong>declaration merging</strong> (khai báo trùng tên sẽ gộp lại). Hợp public API, kiểu OOP.<br>• <strong><code>type</code></strong> — linh hoạt hơn: đặt alias cho <strong>union</strong>, <strong>tuple</strong>, primitive, hay kiểu phức tạp mà interface không làm được.<pre><code>interface User { id: number; name: string; }
interface Admin extends User { role: string; }   // kế thừa

type ID = number | string;         // union — chỉ type làm được
type Point = { x: number; y: number };</code></pre><div class="tip"><b>Quy ước thường gặp:</b> object/entity → <code>interface</code>; union/tuple/kiểu dẫn xuất → <code>type</code>. Miễn là cả team thống nhất một kiểu.</div>`},
 {d:"mid",q:`Union type và literal type?`,a:`<strong>Union type</strong> (<code>A | B</code>) nghĩa là giá trị <strong>có thể là một trong vài kiểu</strong>. <strong>Literal type</strong> giới hạn vào <strong>những giá trị cụ thể</strong> (một chữ/số nhất định), rất hợp để thay cho "chuỗi tùy ý dễ gõ sai".<br><br>Ghép hai thứ này cho ta một kiểu "enum nhẹ": chỉ cho phép đúng vài lựa chọn.<pre><code>type Status = "OPEN" | "PAID" | "CANCELLED";   // literal union
let s: Status = "OPEN";
s = "open";    // LỖI — không đúng một trong các literal

type Id = number | string;                     // union kiểu</code></pre><div class="tip"><b>Lợi ích:</b> autocomplete gợi đúng các lựa chọn, và gõ sai là báo lỗi ngay — chắc hơn dùng <code>string</code> trần.</div>`},
 {d:"mid",q:`Generics để làm gì? Cho ví dụ dễ hiểu.`,a:`Generics cho phép viết hàm/kiểu <strong>dùng lại cho nhiều kiểu dữ liệu</strong> mà vẫn giữ được mối liên hệ giữa đầu vào và đầu ra. Chữ <code>T</code> chỉ là "một kiểu nào đó" được điền vào lúc dùng.<br><br>Hình dung đơn giản: thay vì viết riêng <code>firstNumber</code>, <code>firstString</code>…, bạn viết một hàm <code>first&lt;T&gt;</code> chạy cho mọi kiểu mà kết quả <strong>vẫn đúng kiểu</strong>.<pre><code>function first&lt;T&gt;(arr: T[]): T | undefined {
  return arr[0];
}
const a = first([1, 2, 3]);      // T = number  -&gt; a: number
const b = first(["x", "y"]);     // T = string  -&gt; b: string

// hay dùng cho kiểu trả về API
type ApiResponse&lt;T&gt; = { data: T; error?: string };</code></pre>`},
 {d:"mid",q:`Optional / nullable và strict null checks?`,a:`• <strong>Optional</strong> (<code>?</code>) — thuộc tính/tham số <strong>có thể vắng mặt</strong> (kiểu kèm <code>undefined</code>).<br>• <strong>Nullable</strong> — cho phép giá trị là <code>null</code>/<code>undefined</code> (vd <code>string | null</code>).<br><br>Với tùy chọn <strong><code>strictNullChecks</code></strong> bật (nên bật), TS <strong>bắt bạn kiểm tra null</strong> trước khi dùng — chặn được rất nhiều lỗi "cannot read property of undefined".<pre><code>interface User { name: string; phone?: string; } // phone có thể thiếu

function show(u: User) {
  // u.phone.trim();           // LỖI: phone có thể undefined
  u.phone?.trim();             // OK: optional chaining
  const p = u.phone ?? "N/A";  // mặc định khi null/undefined
}</code></pre>`},
 {d:"mid",q:`<code>any</code> vs <code>unknown</code> vs <code>never</code>?`,a:`Ba kiểu đặc biệt hay bị hỏi:<br>• <strong><code>any</code></strong> — "tắt" kiểm tra kiểu, muốn làm gì cũng được → tiện nhưng <strong>mất an toàn</strong>, nên tránh.<br>• <strong><code>unknown</code></strong> — cũng "chưa biết kiểu" nhưng <strong>an toàn</strong>: phải <strong>thu hẹp kiểu</strong> (kiểm tra) rồi mới dùng được.<br>• <strong><code>never</code></strong> — kiểu <strong>không bao giờ có giá trị</strong>: hàm luôn <code>throw</code>, vòng lặp vô tận, hoặc nhánh "không thể xảy ra".<pre><code>let a: any = 5;      a.foo.bar;        // không báo lỗi (nguy hiểm)

let u: unknown = getData();
// u.trim();         // LỖI — phải kiểm tra trước
if (typeof u === "string") u.trim();   // OK sau khi thu hẹp

function fail(msg: string): never { throw new Error(msg); }</code></pre>`},
 {d:"basic",q:`<code>enum</code> là gì và cách thay thế?`,a:`<code>enum</code> định nghĩa một <strong>tập hằng số có tên</strong> cho dễ đọc, thay vì dùng số/chuỗi trần.<br><br>Nhiều team ngày nay <strong>thay enum bằng union literal</strong> hoặc object <code>as const</code>, vì enum (nhất là enum số) <strong>sinh thêm code lúc chạy</strong> và đôi khi gây bất ngờ. Union literal nhẹ hơn, không tạo gì khi chạy.<pre><code>enum Role { ADMIN, USER }          // cách cũ, sinh code runtime

type Role = "ADMIN" | "USER";      // union literal — nhẹ, phổ biến

const Role = { Admin: "ADMIN", User: "USER" } as const; // object as const</code></pre>`},
 {d:"mid",q:`Utility types hay dùng (Partial / Pick / Omit)?`,a:`Utility types là những kiểu <strong>dựng sẵn</strong> giúp "chế" kiểu mới từ kiểu có sẵn mà khỏi khai báo lại:<br>• <strong><code>Partial&lt;T&gt;</code></strong> — mọi field thành <strong>tùy chọn</strong> (hợp cho dữ liệu cập nhật một phần).<br>• <strong><code>Pick&lt;T, K&gt;</code></strong> — <strong>giữ lại</strong> vài field.<br>• <strong><code>Omit&lt;T, K&gt;</code></strong> — <strong>bỏ bớt</strong> vài field.<br>• Khác: <code>Required</code>, <code>Readonly</code>, <code>Record&lt;K,V&gt;</code>, <code>ReturnType</code>.<pre><code>type User = { id: number; name: string; age: number };

type Draft   = Partial&lt;User&gt;;              // tất cả optional
type Preview = Pick&lt;User, "id" | "name"&gt;;  // chỉ id + name
type NoAge   = Omit&lt;User, "age"&gt;;          // bỏ age</code></pre>`},
 {d:"mid",q:`Type narrowing / type guard là gì?`,a:`<strong>Narrowing</strong> (thu hẹp kiểu) là việc TS <strong>tự hiểu</strong> kiểu cụ thể hơn trong từng nhánh code nhờ bạn kiểm tra. <strong>Type guard</strong> là các phép kiểm tra đó: <code>typeof</code>, <code>instanceof</code>, <code>in</code>, hoặc hàm guard tự viết dạng <code>x is Type</code>.<br><br>Nhờ vậy khi dùng một biến kiểu union, TS biết chắc "nhánh này là kiểu gì" để truy cập thuộc tính an toàn.<pre><code>function area(s: Circle | Rect) {
  if ("r" in s) return Math.PI * s.r ** 2;   // TS biết là Circle
  return s.w * s.h;                          // còn lại là Rect
}

function isString(x: unknown): x is string {
  return typeof x === "string";
}</code></pre>`},
 {d:"basic",q:`<code>?.</code> (optional chaining) và <code>??</code> (nullish) khác gì?`,a:`Hai toán tử rất hay dùng để xử lý dữ liệu "có thể thiếu":<br>• <strong><code>?.</code></strong> (optional chaining) — truy cập an toàn: nếu phần bên trái là <code>null</code>/<code>undefined</code> thì trả về <code>undefined</code> luôn thay vì <strong>ném lỗi</strong>.<br>• <strong><code>??</code></strong> (nullish coalescing) — lấy giá trị thay thế <strong>chỉ khi</strong> bên trái là <code>null</code>/<code>undefined</code>.<pre><code>user?.address?.city        // không lỗi dù address thiếu

const name = input ?? "Khách";   // chỉ thay khi null/undefined</code></pre><div class="tip"><b>Khác <code>||</code>:</b> <code>||</code> thay cả giá trị "falsy" (<code>0</code>, <code>""</code>, <code>false</code>), nên <code>0 || 10</code> ra <code>10</code> (thường ngoài ý muốn), còn <code>0 ?? 10</code> ra <code>0</code>.</div>`},
 {d:"mid",q:`Tuple là gì?`,a:`<strong>Tuple</strong> là mảng có <strong>số lượng và kiểu từng vị trí cố định</strong> — khác mảng thường (các phần tử cùng kiểu, số lượng tùy ý). Dùng khi thứ tự có ý nghĩa.<br><br>Ví dụ quen thuộc nhất là chính <code>useState</code> của React: nó trả về một tuple <code>[giá trị, hàm set]</code>.<pre><code>let pair: [string, number] = ["age", 25];  // đúng thứ tự &amp; kiểu
pair = [25, "age"];                         // LỖI — sai thứ tự

const [count, setCount] = useState(0);      // useState trả về tuple</code></pre>`},
 {d:"basic",q:`<code>readonly</code> và <code>as const</code> dùng để làm gì?`,a:`• <strong><code>readonly</code></strong> — đánh dấu thuộc tính <strong>không cho gán lại</strong> sau khi tạo (bất biến ở mức kiểu).<br>• <strong><code>as const</code></strong> — "đóng băng" một giá trị: TS hiểu nó là <strong>literal cụ thể và readonly</strong> thay vì kiểu rộng.<pre><code>interface Point { readonly x: number; y: number; }
const p: Point = { x: 1, y: 2 };
p.x = 9;    // LỖI — x là readonly

const roles = ["ADMIN", "USER"] as const;
// kiểu suy ra: readonly ["ADMIN", "USER"] — thay vì string[]</code></pre><div class="tip"><b>Mẹo:</b> <code>as const</code> rất hợp để tạo danh sách hằng rồi suy ra union literal từ đó.</div>`},
 {d:"mid",q:`Ép kiểu (<code>as</code>) là gì? Vì sao nên hạn chế?`,a:`<strong>Type assertion</strong> (<code>as</code>) là bạn <strong>tự khẳng định với TS</strong> "cái này là kiểu X, tin tôi đi". TS sẽ ngừng kiểm tra chỗ đó.<br><br>Vấn đề: đó là <strong>lời hứa, không phải kiểm chứng</strong> — nếu bạn sai, TS không cứu được và lỗi sẽ nổ lúc chạy. Vì vậy nên hạn chế dùng; ưu tiên <strong>type guard</strong> để TS tự xác nhận. Tuyệt đối tránh <code>as any</code>.<pre><code>const el = document.getElementById("app") as HTMLInputElement;
el.value;   // TS tin, nhưng nếu không phải input thì lỗi runtime

// an toàn hơn: kiểm tra thật
const node = document.getElementById("app");
if (node instanceof HTMLInputElement) node.value;</code></pre>`},
 {d:"mid",q:`Khai báo type cho props của component React?`,a:`Trong React + TS, bạn mô tả props của component bằng một <code>type</code>/<code>interface</code> rồi gắn vào tham số. Nhờ đó dùng sai prop (thiếu, sai kiểu) sẽ báo lỗi ngay, và có autocomplete khi gọi component.<pre><code>interface ButtonProps {
  label: string;
  onClick: () =&gt; void;
  disabled?: boolean;         // optional
}

function Button({ label, onClick, disabled }: ButtonProps) {
  return &lt;button onClick={onClick} disabled={disabled}&gt;{label}&lt;/button&gt;;
}

// dùng sai sẽ báo lỗi:
&lt;Button label="OK" /&gt;        // LỖI — thiếu onClick</code></pre><div class="tip"><b>Thêm:</b> cho state cũng nên nêu kiểu khi cần: <code>useState&lt;User | null&gt;(null)</code>.</div>`},
 {d:"mid",q:`Union vs Intersection type?`,a:`• <strong>Union <code>A | B</code></strong> — nghĩa "<strong>hoặc</strong>": giá trị là một trong các kiểu; muốn dùng phần riêng phải thu hẹp kiểu trước.<br>• <strong>Intersection <code>A &amp; B</code></strong> — nghĩa "<strong>và</strong>": gộp tất cả thuộc tính của cả hai thành một kiểu có đủ cả.<pre><code>type A = { x: number };
type B = { y: number };

type AorB  = A | B;   // có x, hoặc có y
type AandB = A &amp; B;   // phải có CẢ x và y
const p: AandB = { x: 1, y: 2 };</code></pre>`},
 {d:"adv",q:`Discriminated union (union có thẻ phân biệt) là gì?`,a:`<strong>Discriminated union</strong> là một mẫu rất mạnh để mô tả <strong>các trạng thái loại trừ nhau</strong>. Mỗi nhánh có một field chung làm "nhãn" (vd <code>status</code>), TS dựa vào nhãn đó để biết chắc nhánh nào đang dùng.<br><br>Rất hợp mô tả trạng thái tải dữ liệu: đang tải / lỗi / xong — và tránh được cảnh "vừa có data vừa có error" vô lý.<pre><code>type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "done";  data: User };

function render(s: State) {
  if (s.status === "error") return s.message;   // TS biết có message
  if (s.status === "done")  return s.data.name; // TS biết có data
  return "Đang tải...";
}</code></pre>`},
],
frontend:[
 {d:"basic",q:`npm và <code>package.json</code> là gì? dependencies vs devDependencies?`,a:`<strong>npm</strong> (Node Package Manager) là công cụ <strong>cài và quản lý thư viện</strong> cho dự án JS. <strong><code>package.json</code></strong> là "giấy khai sinh" của dự án: tên, phiên bản, script, và danh sách <strong>dependency</strong>.<br><br>Phân biệt:<br>• <strong><code>dependencies</code></strong> — thư viện cần để <strong>chạy</strong> app (React, axios…).<br>• <strong><code>devDependencies</code></strong> — chỉ cần lúc <strong>phát triển/build</strong> (TypeScript, ESLint, Vite…).<pre><code>npm install axios        # thêm vào dependencies
npm install -D eslint    # thêm vào devDependencies
npm run dev              # chạy script "dev" khai báo trong package.json</code></pre><div class="tip"><b>Mẹo:</b> <code>package-lock.json</code> khóa đúng phiên bản để mọi máy cài giống nhau — nên commit nó.</div>`},
 {d:"basic",q:`Bundler là gì (Vite / Webpack nôm na)?`,a:`Trình duyệt khó mà tải hàng trăm file JS rời rạc một cách hiệu quả. <strong>Bundler</strong> là công cụ <strong>gói</strong> code của bạn (và thư viện) thành vài file tối ưu để chạy nhanh: gộp file, nén, và chuyển JSX/TS về JS mà trình duyệt hiểu.<br><br>Nói nôm na như đóng gói đồ chuyển nhà: gom nhiều món vào vài thùng gọn gàng. Hai cái phổ biến:<br>• <strong>Webpack</strong> — mạnh, kỳ cựu, cấu hình nhiều.<br>• <strong>Vite</strong> — mới, dev siêu nhanh (dùng ES modules + esbuild), build bằng Rollup.<pre><code>// code nguồn (nhiều file + JSX/TS)
//          |  (bundler: Vite / Webpack)
//          v
// vài file .js đã tối ưu cho trình duyệt</code></pre>`},
 {d:"basic",q:`ES modules: <code>import</code> / <code>export</code>?`,a:`ES Modules (ESM) là cách <strong>chia code thành nhiều file</strong> và dùng lẫn nhau bằng <code>import</code>/<code>export</code> — chuẩn hiện đại thay cho cách cũ (CommonJS <code>require</code>).<br>• <strong>Named export</strong> — xuất nhiều thứ theo tên, import phải đúng tên (trong ngoặc nhọn).<br>• <strong>Default export</strong> — mỗi file một "mặc định", import đặt tên tùy ý.<pre><code>// utils.js
export const sum = (a, b) =&gt; a + b;    // named
export default function App() {}        // default

// file khác
import App, { sum } from "./utils.js";  // default + named</code></pre>`},
 {d:"basic",q:`<code>var</code> / <code>let</code> / <code>const</code> và scope?`,a:`Ba cách khai báo biến, khác nhau ở <strong>phạm vi (scope)</strong> và khả năng gán lại:<br>• <strong><code>var</code></strong> — cũ, phạm vi theo <strong>function</strong>, bị "hoisting" lạ → <strong>nên tránh</strong>.<br>• <strong><code>let</code></strong> — phạm vi theo <strong>block</strong> <code>{ }</code>, gán lại được.<br>• <strong><code>const</code></strong> — block scope, <strong>không gán lại</strong> (nhưng object/mảng vẫn sửa nội dung bên trong được).<pre><code>const PI = 3.14;
// PI = 3;          // LỖI — không gán lại

const user = { name: "A" };
user.name = "B";    // OK — sửa thuộc tính vẫn được

for (let i = 0; i &lt; 3; i++) { /* i chỉ sống trong vòng lặp */ }</code></pre><div class="tip"><b>Quy tắc thực dụng:</b> mặc định dùng <code>const</code>, cần gán lại mới dùng <code>let</code>, gần như không dùng <code>var</code>.</div>`},
 {d:"basic",q:`<code>==</code> vs <code>===</code> trong JavaScript?`,a:`• <strong><code>==</code></strong> (lỏng) — so sánh nhưng <strong>tự ép kiểu</strong> hai bên trước, dễ ra kết quả bất ngờ.<br>• <strong><code>===</code></strong> (chặt) — so sánh <strong>cả giá trị lẫn kiểu</strong>, không ép kiểu → đoán được, an toàn.<pre><code>0 == ""          // true  (ép kiểu — khó lường)
0 == "0"         // true
"" == "0"        // false (!)  — thấy phi lý chưa
0 === ""         // false (khác kiểu)
1 === 1          // true</code></pre><div class="tip"><b>Lời khuyên:</b> gần như luôn dùng <code>===</code> (và <code>!==</code>). Chỉ dùng <code>==</code> có chủ đích khi muốn bắt cả <code>null</code> lẫn <code>undefined</code>: <code>x == null</code>.</div>`},
 {d:"mid",q:`Closure là gì (dễ hiểu + ví dụ)?`,a:`<strong>Closure</strong> là khi một hàm <strong>"nhớ" được biến ở phạm vi nơi nó được tạo ra</strong>, kể cả sau khi hàm bên ngoài đã chạy xong. Nói nôm na: hàm con mang theo một "ba lô" chứa các biến mà nó nhìn thấy lúc sinh ra.<br><br>Closure là nền tảng của nhiều thứ: biến riêng tư, hàm đếm, và chính cách <code>useState</code> của React "giữ" state.<pre><code>function makeCounter() {
  let count = 0;                 // biến riêng
  return () =&gt; ++count;          // hàm con nhớ count
}
const next = makeCounter();
next();  // 1
next();  // 2   — count vẫn được "nhớ" giữa các lần gọi</code></pre>`},
 {d:"mid",q:`Promise và async/await?`,a:`Nhiều việc trong JS là <strong>bất đồng bộ</strong> (gọi API, đọc file) — kết quả có sau. <strong>Promise</strong> là một "lời hứa trả kết quả sau", có 3 trạng thái: <em>pending</em> → <em>fulfilled</em> (thành công) hoặc <em>rejected</em> (lỗi).<br><br><strong><code>async/await</code></strong> là cách viết Promise cho <strong>dễ đọc như code tuần tự</strong>: <code>await</code> "chờ" Promise xong rồi mới chạy tiếp, bắt lỗi bằng <code>try/catch</code>.<pre><code>// kiểu Promise .then
fetch(url).then(r =&gt; r.json()).then(data =&gt; { /* ... */ });

// kiểu async/await — dễ đọc hơn
async function load() {
  try {
    const res  = await fetch(url);
    const data = await res.json();
    return data;
  } catch (e) { console.error(e); }
}</code></pre>`},
 {d:"mid",q:`Event loop là gì (nôm na)?`,a:`JavaScript <strong>chỉ chạy một luồng</strong> (single-threaded) — làm một việc tại một thời điểm. Vậy sao nó không "đứng hình" khi chờ API? Nhờ <strong>event loop</strong>.<br><br>Nói nôm na: việc nào <strong>mất thời gian</strong> (timer, fetch) được "giao ra ngoài"; khi xong, callback của nó <strong>xếp hàng</strong> chờ. Event loop liên tục kiểm tra: khi luồng chính rảnh thì lấy việc trong hàng ra chạy. Nhờ vậy UI không bị khóa.<pre><code>console.log(1);
setTimeout(() =&gt; console.log(2), 0);          // xếp hàng, chạy sau
Promise.resolve().then(() =&gt; console.log(3)); // hàng ưu tiên hơn
console.log(4);
// In ra: 1, 4, 3, 2</code></pre><div class="tip"><b>Ý chính:</b> code đồng bộ chạy trước; microtask (Promise) ưu tiên hơn macrotask (setTimeout).</div>`},
 {d:"basic",q:`DOM là gì?`,a:`<strong>DOM</strong> (Document Object Model) là <strong>biểu diễn trang HTML dưới dạng cây object</strong> mà JavaScript có thể đọc và sửa. Mỗi thẻ HTML là một "node" trong cây; sửa DOM thì trang đổi theo.<pre><code>const btn = document.querySelector("#save");
btn.textContent = "Đang lưu...";        // đổi nội dung
btn.addEventListener("click", onSave);  // gắn sự kiện</code></pre><div class="tip"><b>Liên hệ React:</b> React không khuyến khích bạn đụng DOM trực tiếp — bạn đổi state, React tự cập nhật DOM giúp (qua Virtual DOM).</div>`},
 {d:"basic",q:`CSS box model là gì?`,a:`Mọi phần tử trên trang là một <strong>cái hộp</strong> gồm 4 lớp, từ trong ra ngoài: <strong>content</strong> (nội dung) → <strong>padding</strong> (đệm trong) → <strong>border</strong> (viền) → <strong>margin</strong> (lề ngoài). Hiểu box model giúp bạn canh khoảng cách &amp; kích thước chuẩn.<pre><code>+--------- margin ---------+
|  +------ border ------+  |
|  |  +-- padding --+   |  |
|  |  |  content    |   |  |
|  |  +-------------+   |  |
|  +-------------------+  |
+-------------------------+</code></pre><div class="tip"><b>Mẹo rất hay dùng:</b> <code>box-sizing: border-box;</code> để <code>width</code> tính luôn cả padding + border → canh layout đỡ đau đầu.</div>`},
 {d:"basic",q:`Flexbox cơ bản?`,a:`<strong>Flexbox</strong> là cách dàn layout theo <strong>một chiều</strong> (hàng ngang hoặc cột dọc), rất tiện để căn chỉnh. Bạn đặt <code>display: flex</code> lên phần tử cha, rồi điều khiển con bằng vài thuộc tính.<br>• <strong><code>justify-content</code></strong> — canh theo trục chính (ngang, nếu là hàng).<br>• <strong><code>align-items</code></strong> — canh theo trục phụ (dọc).<br>• <strong><code>gap</code></strong> — khoảng cách giữa các con.<pre><code>.toolbar {
  display: flex;
  justify-content: space-between; /* dàn đều hai đầu */
  align-items: center;            /* canh giữa theo chiều dọc */
  gap: 8px;
}</code></pre><div class="tip"><b>Mẹo:</b> cần căn giữa tuyệt đối một thứ? <code>display:flex; justify-content:center; align-items:center;</code>.</div>`},
 {d:"mid",q:`Responsive và media query?`,a:`<strong>Responsive</strong> nghĩa là giao diện <strong>tự co giãn hợp lý</strong> trên mọi kích thước màn hình (điện thoại → desktop). Công cụ chính là <strong>media query</strong>: áp dụng CSS khác nhau tùy chiều rộng màn hình.<pre><code>.sidebar { width: 300px; }

@media (max-width: 768px) {   /* màn nhỏ (điện thoại/tablet) */
  .sidebar { width: 100%; }   /* xuống 1 cột cho dễ xem */
}</code></pre><div class="tip"><b>Thêm:</b> nhớ thẻ <code>&lt;meta name="viewport" ...&gt;</code> trong HTML, và cân nhắc tư duy <strong>mobile-first</strong> (viết cho màn nhỏ trước, rồi mở rộng lên).</div>`},
 {d:"mid",q:`Debounce vs throttle?`,a:`Hai kỹ thuật <strong>giảm số lần chạy</strong> một hàm bị gọi quá dồn dập (gõ phím, cuộn, resize):<br>• <strong>Debounce</strong> — chỉ chạy <strong>sau khi ngừng</strong> một khoảng. Hợp ô tìm kiếm: chờ người dùng gõ xong mới gọi API.<br>• <strong>Throttle</strong> — chạy <strong>tối đa 1 lần mỗi khoảng</strong> thời gian. Hợp sự kiện scroll/resize: đều đặn, không quá nhiều.<pre><code>// debounce: đợi 300ms im lặng mới gọi search
function debounce(fn, delay) {
  let t;
  return (...args) =&gt; {
    clearTimeout(t);
    t = setTimeout(() =&gt; fn(...args), delay);
  };
}
input.oninput = debounce(e =&gt; search(e.target.value), 300);</code></pre>`},
 {d:"basic",q:`localStorage và sessionStorage?`,a:`Hai nơi lưu dữ liệu <strong>dạng chuỗi</strong> ngay trong trình duyệt của người dùng (không gửi lên server):<br>• <strong><code>localStorage</code></strong> — lưu <strong>lâu dài</strong> (vẫn còn sau khi tắt trình duyệt) cho tới khi bị xóa.<br>• <strong><code>sessionStorage</code></strong> — chỉ sống trong <strong>một tab/phiên</strong>, đóng tab là mất.<pre><code>localStorage.setItem("theme", "dark");
const theme = localStorage.getItem("theme");   // "dark"

// lưu object: phải chuyển qua JSON
localStorage.setItem("user", JSON.stringify(user));
const u = JSON.parse(localStorage.getItem("user"));</code></pre><div class="tip"><b>Bẫy:</b> chỉ lưu được chuỗi (nên <code>JSON.stringify</code>), và <strong>đừng để dữ liệu nhạy cảm</strong> (token quan trọng) ở đây vì mọi JS trên trang đều đọc được.</div>`},
 {d:"mid",q:`CORS là gì (nhìn từ phía frontend)?`,a:`<strong>CORS</strong> (Cross-Origin Resource Sharing) là <strong>chính sách bảo mật của trình duyệt</strong>: mặc định chặn trang ở origin này gọi API ở origin khác (khác domain/port/scheme), trừ khi server <strong>cho phép</strong> bằng các header <code>Access-Control-Allow-*</code>.<br><br>Điều quan trọng cho người mới: lỗi CORS <strong>phải sửa ở server</strong> (khai báo origin được phép), <strong>không phải lỗi code frontend</strong>. Phía FE thường chỉ cần cấu hình đúng URL và (nếu dùng cookie) bật <code>credentials</code>.<pre><code>// Lỗi hay thấy trên Console:
// "Access to fetch at '...' has been blocked by CORS policy"
// =&gt; server phải trả: Access-Control-Allow-Origin: https://your-fe.com</code></pre><div class="tip"><b>Mẹo khi dev:</b> chạy local có thể dùng <strong>proxy của Vite</strong> để tránh CORS trong lúc phát triển.</div>`},
 {d:"mid",q:`State management (Zustand / Redux nôm na)?`,a:`Khi app lớn, nhiều component ở xa nhau cần dùng <strong>chung một dữ liệu</strong> (user, giỏ hàng, bộ lọc). Truyền prop tay qua nhiều tầng (prop drilling) rất mệt → dùng <strong>thư viện quản lý state</strong> để đặt dữ liệu vào một "kho" (store) chung.<br>• <strong>Zustand</strong> — nhỏ gọn, ít boilerplate, dùng như một hook, không cần provider rườm rà. Hợp hầu hết app vừa (đúng stack của bạn).<br>• <strong>Redux</strong> — bài bản, chặt chẽ, devtools/middleware mạnh, hợp app rất lớn nhưng viết nhiều hơn.<pre><code>// Zustand: tạo store rồi dùng thẳng
const useStore = create(set =&gt; ({
  count: 0,
  inc: () =&gt; set(s =&gt; ({ count: s.count + 1 })),
}));
const { count, inc } = useStore();</code></pre><div class="tip"><b>Lưu ý:</b> dữ liệu từ server (list, chi tiết) nên để <strong>TanStack Query</strong> lo; state manager chỉ nên giữ <strong>client state</strong> (UI, lựa chọn).</div>`},
 {d:"mid",q:`SSR vs CSR? Next.js khác SPA thuần (Vite) thế nào?`,a:`Khác nhau ở <strong>chỗ dựng HTML</strong>:<br>• <strong>CSR</strong> (Client-Side Rendering) — server gửi HTML gần như rỗng + file JS, <strong>trình duyệt</strong> mới dựng giao diện. Đây là SPA thuần (Vite). Tải lần đầu chậm hơn, SEO yếu hơn.<br>• <strong>SSR</strong> (Server-Side Rendering) — <strong>server</strong> dựng sẵn HTML rồi gửi về, hiển thị nhanh và tốt cho SEO. <strong>Next.js</strong> làm việc này (và cả SSG — dựng sẵn HTML lúc build).<pre><code>CSR:  Server -&gt; [HTML rỗng + JS] -&gt; trình duyệt dựng UI
SSR:  Server dựng HTML sẵn -&gt; gửi về -&gt; hiện ngay</code></pre><div class="tip"><b>Liên hệ CV:</b> bạn dùng <strong>Next.js</strong> (SSR/SSG) cho CARIS và <strong>Vite</strong> (CSR/SPA) cho Visibility — chọn theo nhu cầu SEO &amp; độ tương tác.</div>`},
],
arch:[
 {d:"basic",q:`Kiến trúc phân tầng (layered): controller / service / repository làm gì?`,a:`Hình dung đơn giản: một request đi qua ba "cửa" nối tiếp, mỗi cửa một nhiệm vụ, không giẫm chân nhau.<br>• <strong>Controller</strong> — tầng ngoài cùng, nhận HTTP request, kiểm tra input, gọi service rồi trả response. <strong>Không</strong> chứa logic nghiệp vụ.<br>• <strong>Service</strong> — bộ não chứa <strong>logic nghiệp vụ</strong> (tính tiền, kiểm tra quy tắc), điều phối, quản lý transaction.<br>• <strong>Repository</strong> — tầng nói chuyện với database (CRUD), không biết gì về nghiệp vụ.<br><br>Lợi ích: mỗi tầng dễ test, dễ sửa; thay DB cũng không đụng tới controller.<pre><code>Controller  -&gt;  Service  -&gt;  Repository  -&gt;  Database
 (HTTP)        (nghiệp vụ)    (truy vấn)</code></pre><div class="tip"><b>Mẹo:</b> giữ controller "mỏng", repository "ngốc", dồn trí tuệ vào service.</div>`},
 {d:"basic",q:`Monolith và Microservices khác nhau ra sao? Khi nào chọn cái nào?`,a:`Nói nôm na: <strong>monolith</strong> là một ngôi nhà lớn chứa mọi phòng trong cùng một tòa; <strong>microservices</strong> là một khu gồm nhiều nhà nhỏ, mỗi nhà một chức năng, nói chuyện với nhau qua mạng.<br>• <strong>Monolith</strong> — một codebase, một lần deploy. Đơn giản, dễ bắt đầu, dễ debug; nhưng lớn lên thì nặng nề, muốn scale phải nhân cả khối.<br>• <strong>Microservices</strong> — tách thành nhiều dịch vụ nhỏ, <strong>deploy &amp; scale độc lập</strong>; nhưng phức tạp (gọi qua network, nhất quán dữ liệu, DevOps nặng).<br><br>Lời khuyên: <strong>đừng tách sớm</strong>. Đội nhỏ / giai đoạn đầu nên monolith (hoặc "modular monolith"), chỉ tách khi thật sự có điểm nghẽn.<div class="tip"><b>Bẫy:</b> microservices không "xịn hơn" mặc định — nó đổi độ phức tạp code lấy độ phức tạp vận hành.</div>`},
 {d:"basic",q:`DTO là gì? Vì sao không trả thẳng Entity ra ngoài?`,a:`<strong>DTO</strong> (Data Transfer Object) là một object "vỏ" chỉ để <strong>chở dữ liệu</strong> qua lại giữa các tầng hoặc ra API — không chứa logic.<br><br>Vì sao không ném thẳng Entity (bản ánh xạ của bảng DB) ra API:<br>• <strong>Lộ dữ liệu nhạy cảm</strong> — Entity User có cả <code>passwordHash</code>, <code>role</code>…; DTO chỉ phơi ra field cần.<br>• <strong>Tách biệt</strong> — đổi cột DB không làm vỡ hợp đồng API.<br>• <strong>Tránh lỗi lazy-loading</strong> khi serialize Entity của JPA.<pre><code>// Entity: ánh xạ bảng, có đủ thứ
class User { Long id; String email; String passwordHash; }

// DTO: chỉ những gì client cần thấy
record UserDTO(Long id, String email) {}</code></pre>`},
 {d:"basic",q:`Stateless nghĩa là gì? Vì sao app stateless dễ scale?`,a:`Hình dung đơn giản: server <strong>stateless</strong> không "nhớ" gì về bạn giữa các request — mỗi request tự mang đủ thông tin (vd token) để xử lý. Ngược lại, stateful là server giữ session của bạn trong bộ nhớ của chính nó.<br><br>Vì sao stateless dễ scale ngang: khi có nhiều server sau load balancer, request của bạn rơi vào <strong>server nào cũng xử lý được</strong> — không cần "dính" đúng server đang giữ session.<br><br>Muốn stateless: đưa state ra ngoài — JWT cho auth, session để trong <strong>Redis</strong> dùng chung.<pre><code>Request + JWT  -&gt;  [LB]  -&gt;  Server A / B / C (đều xử lý được)</code></pre><div class="tip"><b>Mẹo:</b> "đừng lưu gì vào bộ nhớ instance mà request sau cần đến" là tư duy cốt lõi để scale.</div>`},
 {d:"basic",q:`Dependency Injection (DI) nhìn từ góc kiến trúc là gì? Lợi ích?`,a:`Nói nôm na: thay vì một class <strong>tự tay tạo</strong> thứ nó cần (<code>new ...</code>), bạn <strong>đưa</strong> (inject) thứ đó từ bên ngoài vào — giống quán ăn không tự nuôi gà mà được nhà cung cấp giao tới.<br><br>Lợi ích ở tầng kiến trúc:<br>• <strong>Lỏng kết nối (loose coupling)</strong> — service phụ thuộc vào <em>interface</em>, không phụ thuộc class cụ thể.<br>• <strong>Dễ test</strong> — khi test, inject bản giả (mock) thay cho DB thật.<br>• <strong>Dễ thay thế</strong> — đổi cách lưu (SQL -&gt; Mongo) chỉ cần đổi cái được inject.<pre><code>@Service
class OrderService {
  private final PaymentGateway pay;              // phụ thuộc interface
  OrderService(PaymentGateway pay){ this.pay = pay; }  // Spring tiêm vào
}</code></pre>`},
 {d:"mid",q:`API Gateway là gì? Giải thích nôm na.`,a:`Hình dung đơn giản: API Gateway là <strong>lễ tân của tòa nhà</strong> — mọi khách (client) đi vào một cửa duy nhất, lễ tân kiểm tra giấy tờ rồi chỉ tới đúng phòng (service), thay vì khách tự đi gõ từng phòng.<br><br>Nó gom các việc chung về một chỗ:<br>• <strong>Định tuyến</strong> — request tới đúng microservice.<br>• <strong>Xác thực / ủy quyền</strong> tập trung (kiểm tra token một lần).<br>• <strong>Rate limit, logging, SSL</strong>, và gộp dữ liệu từ nhiều service (aggregation).<br><br>Nhờ đó client không cần biết bên trong có bao nhiêu service hay chúng nằm ở đâu.<pre><code>Client  -&gt;  API Gateway  -&gt;  { Order svc, User svc, Payment svc }</code></pre>`},
 {d:"mid",q:`Giao tiếp đồng bộ (sync) vs bất đồng bộ (async) khác gì? Khi nào dùng?`,a:`Hình dung đơn giản:<br>• <strong>Đồng bộ (sync)</strong> — như gọi điện thoại: bạn gọi và <strong>đứng chờ</strong> người kia trả lời mới làm tiếp. Vd REST call: client chờ service trả response.<br>• <strong>Bất đồng bộ (async)</strong> — như nhắn tin: bạn gửi rồi làm việc khác, khi có phản hồi thì xử lý. Vd đẩy message vào <strong>queue</strong>.<br><br>Chọn thế nào:<br>• Cần kết quả ngay để trả cho user -&gt; sync.<br>• Việc nặng / chậm, hoặc không cần kết quả tức thì (gửi email, sinh báo cáo) -&gt; async, tránh bắt user chờ.<div class="tip"><b>Mẹo:</b> async giúp hệ thống chịu tải tốt hơn và không "sập dây chuyền" khi một bước chậm, nhưng khó theo dõi / debug hơn.</div>`},
 {d:"mid",q:`Các microservice gọi nhau bằng REST — ưu và nhược?`,a:`Cách phổ biến để service nói chuyện: gọi HTTP/REST lẫn nhau (ngoài ra còn gRPC, hoặc qua message queue).<br>• <strong>Ưu</strong> — đơn giản, ai cũng hiểu HTTP, dễ debug bằng <code>curl</code>, không cần hạ tầng thêm.<br>• <strong>Nhược</strong> — là <strong>sync</strong>: nếu service B chậm / chết thì A cũng kẹt theo (lỗi dây chuyền). Mỗi cú gọi còn thêm độ trễ mạng.<br><br>Giảm rủi ro: đặt <strong>timeout</strong>, <strong>retry</strong> có kiểm soát, và <strong>circuit breaker</strong> để "ngắt cầu dao" khi service kia hỏng.<pre><code>Order svc  --GET /users/42--&gt;  User svc
          (kèm timeout + retry + circuit breaker)</code></pre>`},
 {d:"mid",q:`Multi-tenant là gì? Các mô hình tách dữ liệu? (CV: X-Tenant-Id)`,a:`Nói nôm na: một hệ thống phục vụ <strong>nhiều khách hàng (tenant)</strong> cùng lúc, nhưng dữ liệu mỗi khách phải <strong>tách biệt</strong> — khách A không bao giờ thấy dữ liệu khách B.<br><br>Ba mô hình, từ cô lập mạnh đến tiết kiệm:<br>• <strong>Database-per-tenant</strong> — mỗi khách một DB riêng. Cô lập mạnh nhất, dễ backup riêng; tốn tài nguyên.<br>• <strong>Schema-per-tenant</strong> — chung DB, mỗi khách một schema.<br>• <strong>Shared schema</strong> — chung bảng, phân biệt bằng cột <code>tenant_id</code>. Rẻ nhất nhưng dễ rò nếu quên lọc.<br><br>Thực tế thường gắn tenant vào mỗi request qua header (vd <code>X-Tenant-Id</code>) để biết định tuyến tới dữ liệu nào.`},
 {d:"mid",q:`Cấu hình (config) và môi trường dev/staging/prod quản lý thế nào?`,a:`Nguyên tắc vàng: <strong>tách cấu hình ra khỏi code</strong>. Cùng một artifact (file build) chạy được ở mọi môi trường, chỉ khác config nạp vào.<br>• <strong>Môi trường</strong> — <code>dev</code> (máy bạn), <code>staging</code> (giống prod để test), <code>prod</code> (thật). Mỗi nơi khác DB, URL, key.<br>• <strong>Cách nạp</strong> — biến môi trường (env var), Spring profile (<code>application-prod.yml</code>), hoặc kho secret (Vault, AWS Secrets Manager).<br><br><strong>Secret</strong> (mật khẩu, API key) <strong>không bao giờ</strong> commit vào Git.<pre><code># bật profile khi chạy
java -jar app.jar --spring.profiles.active=prod
# hoặc qua env var
export DB_URL=jdbc:postgresql://prod-db:5432/app</code></pre>`},
 {d:"mid",q:`Log tập trung (centralized logging) là gì? Vì sao cần?`,a:`Khi hệ thống có nhiều server / service, log nằm rải rác trên từng máy — không ai đi SSH vào 10 máy để dò lỗi. <strong>Log tập trung</strong> gom tất cả về <strong>một nơi</strong> để tìm kiếm, lọc, cảnh báo.<br>• <strong>Cách làm</strong> — mỗi service bắn log về hệ thống chung, vd <strong>ELK</strong> (Elasticsearch + Logstash + Kibana) hoặc Grafana Loki.<br>• <strong>Correlation ID</strong> — gắn một mã <code>traceId</code> theo request đi xuyên các service, để ghép lại "một request đã đi qua đâu".<br>• <strong>Log có cấu trúc</strong> (JSON) để máy lọc được theo field.<pre><code>[traceId=abc123] OrderService   - tạo đơn 42
[traceId=abc123] PaymentService - thu tiền đơn 42   (ghép cùng 1 request)</code></pre><div class="tip"><b>Mẹo:</b> log mức hợp lý (INFO / WARN / ERROR), và <strong>đừng log mật khẩu, token, số thẻ</strong>.</div>`},
 {d:"mid",q:`Tác vụ nặng hoặc chậm xử lý thế nào để không bắt user chờ?`,a:`Ý tưởng: <strong>tách việc nặng ra khỏi luồng request</strong>. Trả lời user ngay ("đã nhận, đang xử lý"), rồi làm việc nặng ở phía sau.<br>• <strong>Message queue</strong> (RabbitMQ, Kafka) — đẩy việc vào hàng đợi, worker lấy ra xử lý dần. Chịu tải tốt, không mất việc khi cao điểm.<br>• <strong><code>@Async</code></strong> (Spring) — chạy method ở thread khác, hợp việc nhẹ trong một app.<br>• <strong>Scheduled job / batch</strong> — gom xử lý theo giờ.<br><br>Ví dụ hợp: gửi email, sinh báo cáo lớn, xử lý ảnh, đồng bộ dữ liệu.<pre><code>POST /orders  -&gt;  lưu đơn + đẩy "gửi email" vào queue  -&gt;  trả 201 ngay
                 (worker gửi email sau, user không phải chờ)</code></pre>`},
 {d:"mid",q:`Caching đặt ở đâu trong kiến trúc? Chiến lược phổ biến?`,a:`Cache là bản sao dữ liệu để sẵn ở chỗ gần / nhanh, tránh tính lại hay truy vấn DB mỗi lần. Có thể đặt ở nhiều tầng:<br>• <strong>Client / Browser</strong> -&gt; <strong>CDN</strong> (ảnh, JS/CSS) -&gt; <strong>app cache</strong> (Redis, Caffeine) -&gt; <strong>DB cache</strong>.<br><br>Chiến lược hay gặp:<br>• <strong>Cache-aside</strong> (phổ biến nhất) — app hỏi cache trước; trượt thì đọc DB rồi nạp lại cache.<br>• <strong>Write-through</strong> — ghi DB thì ghi cache luôn.<br><br>Khó nhất là <strong>invalidation</strong> (làm mới khi dữ liệu đổi). Chỉ cache cái <strong>đọc nhiều, đổi ít</strong>, và luôn đặt <strong>TTL</strong>.<div class="tip"><b>Bẫy:</b> cache sai / cũ còn tệ hơn không cache — cẩn thận khi dữ liệu thay đổi.</div>`},
 {d:"mid",q:`12-Factor App là gì? (nêu vài yếu tố quan trọng)`,a:`Là bộ <strong>12 nguyên tắc</strong> để viết app chạy tốt trên cloud, dễ scale và triển khai. Không cần thuộc hết, nhớ vài cái cốt lõi hay bị hỏi:<br>• <strong>Codebase</strong> — một codebase trong Git, deploy ra nhiều môi trường.<br>• <strong>Config</strong> — cấu hình để trong <strong>biến môi trường</strong>, không hard-code.<br>• <strong>Backing services</strong> — DB, queue… coi như tài nguyên gắn qua URL, thay được.<br>• <strong>Stateless processes</strong> — tiến trình không giữ state (dễ scale).<br>• <strong>Logs</strong> — coi log là luồng (stream) đẩy ra ngoài, không tự ghi file.<br><br>Tinh thần chung: app <strong>không phụ thuộc máy cụ thể</strong>, cấu hình tách khỏi code, scale bằng cách thêm tiến trình.`},
 {d:"mid",q:`Bạn đảm bảo chất lượng và độ tin cậy khi release thế nào? (CV: Playwright, parity)`,a:`Chất lượng không phải một bước cuối, mà là nhiều lớp lưới chắn:<br>• <strong>Review code</strong> — mọi thay đổi qua Pull Request, có người đọc.<br>• <strong>Test nhiều tầng</strong> — unit test (hàm), integration test (ghép module + DB), <strong>E2E</strong> mô phỏng người dùng thật (vd <strong>Playwright</strong>).<br>• <strong>Parity</strong> — so khớp kết quả với hệ cũ để chắc không làm sai lệch (vd đối chiếu với hệ OPUS).<br>• <strong>CI/CD</strong> — tự build + chạy test mỗi lần push; đỏ thì không merge.<br>• <strong>Staging + rollback</strong> — thử trên môi trường giống prod, có đường lùi khi hỏng.<br>• <strong>Logging / monitoring</strong> — theo dõi sau khi lên để bắt lỗi sớm.`},
 {d:"adv",q:`Circuit breaker (cầu dao ngắt mạch) là gì? Giải thích nôm na.`,a:`Hình dung đơn giản: giống <strong>cầu dao điện</strong> trong nhà — khi có chập, nó <strong>tự ngắt</strong> để không cháy cả nhà. Trong hệ thống, khi service A gọi sang service B mà B liên tục lỗi / chậm, circuit breaker sẽ <strong>ngắt</strong> tạm, không gọi nữa, trả lỗi hoặc giá trị dự phòng (fallback) ngay — tránh lỗi lan dây chuyền.<br><br>Ba trạng thái:<br>• <strong>Closed</strong> — bình thường, cho gọi qua.<br>• <strong>Open</strong> — lỗi vượt ngưỡng -&gt; ngắt, không gọi một thời gian.<br>• <strong>Half-open</strong> — thử vài request xem B hồi chưa; ổn thì đóng lại.<pre><code>A -&gt; B lỗi 10 lần liên tiếp   =&gt;   breaker OPEN
A gọi B lúc OPEN             =&gt;   trả fallback ngay (không chờ timeout)</code></pre><div class="tip"><b>Mẹo:</b> đi kèm <strong>timeout</strong> và <strong>retry</strong>; thư viện hay dùng: Resilience4j.</div>`},
 {d:"adv",q:`CV bạn định tuyến DB theo <code>X-Tenant-Id</code> — cơ chế hoạt động thế nào?`,a:`Luồng xử lý một request của tenant:<br>• Mỗi request mang header <code>X-Tenant-Id</code>.<br>• Một <strong>filter / interceptor</strong> đọc header này và set vào <strong>context</strong> (thường là <code>ThreadLocal</code>).<br>• <code>AbstractRoutingDataSource</code> (Spring) dựa vào context để <strong>chọn đúng DataSource / DB</strong> của tenant.<br>• Nhờ đó cùng một code phục vụ nhiều tenant mà dữ liệu vẫn cô lập.<br><br><strong>Điểm sống còn:</strong> phải <strong>clear context sau mỗi request</strong>, vì thread được tái sử dụng (thread pool) — quên clear thì request sau có thể dùng nhầm DB của tenant trước.<pre><code>Request(X-Tenant-Id: acme)
  -&gt; interceptor set context = "acme"
  -&gt; RoutingDataSource chọn DB "acme"
  -&gt; xử lý xong: CLEAR context (bắt buộc)</code></pre>`},
],
sysdesign:[
 {d:"basic",q:`Tiếp cận một bài System Design thế nào cho có hệ thống?`,a:`Đừng vẽ ngay — đi theo các bước để không lạc:<br>• <strong>1. Làm rõ yêu cầu</strong> — chức năng (làm gì) + phi chức năng (bao nhiêu user, QPS, tỉ lệ đọc/ghi, độ trễ chấp nhận được).<br>• <strong>2. Ước lượng quy mô</strong> — traffic, dung lượng lưu trữ (xem câu dưới).<br>• <strong>3. Phác API + mô hình dữ liệu</strong> — các endpoint chính, bảng / collection.<br>• <strong>4. Vẽ high-level</strong> — client -&gt; load balancer -&gt; service -&gt; DB/cache.<br>• <strong>5. Soi điểm nghẽn &amp; scale</strong> — thêm cache, shard DB, queue cho việc nặng.<br><br>Xuyên suốt: <strong>nói to các đánh đổi</strong> (trade-off) — người phỏng vấn muốn nghe bạn cân nhắc, không phải một đáp án "đúng duy nhất".`},
 {d:"basic",q:`Vertical scaling vs Horizontal scaling khác nhau?`,a:`Hình dung một quán ăn đang đông khách:<br>• <strong>Vertical (scale up)</strong> — thuê một đầu bếp <strong>khỏe hơn</strong> (nâng CPU/RAM một máy). Đơn giản, nhưng có <strong>trần</strong> và máy đó hỏng là sập (single point of failure).<br>• <strong>Horizontal (scale out)</strong> — thuê <strong>thêm nhiều đầu bếp</strong> (thêm máy) + một người điều phối (<strong>load balancer</strong>). Gần như vô hạn, chịu lỗi tốt; nhưng cần app <strong>stateless</strong> và session để ngoài (Redis).<br><br>Hệ lớn gần như luôn scale <strong>ngang</strong>.<pre><code>Vertical:   1 máy, 2 nhân -&gt; 32 nhân   (có trần)
Horizontal: [LB] -&gt; máy 1, máy 2, máy 3 ...   (thêm mãi)</code></pre>`},
 {d:"basic",q:`Ước lượng tải (QPS, dung lượng) nôm na thế nào?`,a:`Mục đích không phải ra số chính xác mà là biết hệ cần "to cỡ nào". Cách nhẩm:<br>• <strong>QPS trung bình</strong> = số request mỗi ngày / 86.400 giây. (Nhớ: 1 ngày ≈ <strong>86.400s</strong>.)<br>• <strong>QPS đỉnh (peak)</strong> ≈ 2–3 lần trung bình.<br>• <strong>Dung lượng</strong> = số bản ghi × kích thước mỗi bản × số ngày lưu.<pre><code>Giả sử 1 triệu request/ngày:
QPS ≈ 1.000.000 / 86.400 ≈ 12 req/s   (đỉnh ≈ 30 req/s)

1 triệu bản ghi/ngày, mỗi bản 1KB, lưu 1 năm:
≈ 1.000.000 × 1KB × 365 ≈ 365 GB/năm</code></pre><div class="tip"><b>Mẹo:</b> làm tròn mạnh tay cho dễ nhẩm; người phỏng vấn chấm <em>cách nghĩ</em>, không bắt bẻ số lẻ.</div>`},
 {d:"mid",q:`Load balancer làm gì? Vài thuật toán phân phối?`,a:`Nói nôm na: load balancer là <strong>người điều phối</strong> đứng trước nhiều server, chia request cho đều để không server nào quá tải, và <strong>loại server chết</strong> ra khỏi vòng.<br><br>Vài thuật toán:<br>• <strong>Round-robin</strong> — lần lượt từng server.<br>• <strong>Least-connections</strong> — ưu tiên server đang rảnh nhất.<br>• <strong>IP-hash</strong> — cùng một IP luôn tới một server (sticky session).<br><br>Kèm <strong>health check</strong> để tự bỏ node hỏng. Phân biệt <strong>L4</strong> (chia theo TCP/IP, nhanh) vs <strong>L7</strong> (hiểu HTTP, định tuyến theo URL / header).<pre><code>Client -&gt; [Load Balancer] -&gt; server 1 / server 2 / server 3
            (health check tự loại server chết)</code></pre>`},
 {d:"mid",q:`Một hệ thống web có những tầng cache nào?`,a:`Cache đặt càng gần người dùng thì càng nhanh và càng đỡ tải cho phía sau. Từ ngoài vào trong:<br>• <strong>Browser cache</strong> — trình duyệt giữ lại ảnh / JS / CSS.<br>• <strong>CDN</strong> — cache nội dung tĩnh ở server gần người dùng theo địa lý.<br>• <strong>Reverse proxy</strong> (Nginx) — cache response trước khi vào app.<br>• <strong>App cache</strong> — Redis / Caffeine giữ kết quả truy vấn, session.<br>• <strong>DB cache</strong> — bản thân DB cũng cache query / buffer.<br><br>Luôn nghĩ tới <strong>TTL</strong> (hết hạn) và <strong>invalidation</strong> (làm mới khi dữ liệu đổi).<pre><code>Browser -&gt; CDN -&gt; Nginx -&gt; App(Redis) -&gt; DB
(nhanh/gần)  .............................  (chậm/xa)</code></pre>`},
 {d:"mid",q:`CDN là gì? Khi nào nên dùng?`,a:`<strong>CDN</strong> (Content Delivery Network) là mạng gồm <strong>nhiều server rải khắp thế giới</strong>, giữ bản sao nội dung <strong>tĩnh</strong> (ảnh, video, JS, CSS) ở gần người dùng. Người ở Việt Nam tải từ server tại Việt Nam thay vì bay sang Mỹ -&gt; nhanh hơn nhiều và giảm tải cho server gốc (origin).<br><br>Dùng khi: tài sản tĩnh, file ít đổi, cần phục vụ người dùng ở nhiều nơi. Vd app build bằng Vite ra toàn file tĩnh (HTML/JS/CSS) -&gt; rất hợp đặt sau CDN.<div class="tip"><b>Mẹo:</b> đánh "hash" vào tên file (<code>app.3f9a.js</code>) để khi đổi nội dung thì đổi tên -&gt; CDN nạp bản mới, tránh người dùng dính bản cũ.</div>`},
 {d:"mid",q:`Rate limiting để làm gì? Làm thế nào?`,a:`Nói nôm na: <strong>giới hạn số request</strong> một người / IP được gửi trong một khoảng thời gian — để chống lạm dụng, chống DDoS, và bảo vệ tài nguyên khỏi bị "dội".<br><br>Vài thuật toán:<br>• <strong>Token bucket</strong> — mỗi người có "xô token", mỗi request tốn 1 token, token hồi lại dần; hết token thì bị chặn.<br>• <strong>Fixed / sliding window</strong> — đếm số request trong cửa sổ thời gian.<br><br>Thường đếm trong <strong>Redis</strong> theo key (user / IP); vượt ngưỡng trả mã <strong>HTTP 429</strong> (Too Many Requests).<pre><code>INCR   rate:user:42       # +1 mỗi request
EXPIRE rate:user:42 60    # cửa sổ 60 giây
# nếu đếm &gt; ngưỡng  =&gt;  trả 429</code></pre>`},
 {d:"mid",q:`API Gateway đóng vai trò gì trong một hệ thống nhiều service?`,a:`Là <strong>một cửa vào duy nhất</strong> cho mọi client, đứng trước toàn bộ microservice phía sau. Thay vì client phải biết địa chỉ từng service, nó chỉ gọi gateway.<br>• <strong>Định tuyến</strong> request tới đúng service.<br>• <strong>Xác thực / ủy quyền</strong> tập trung (kiểm tra token một lần ở cổng).<br>• <strong>Rate limit, logging, SSL termination</strong>.<br>• <strong>Aggregation</strong> — gộp dữ liệu từ nhiều service thành một response.<br><br>Lợi ích: client đơn giản, các việc chung (auth, log) không bị lặp ở từng service.<div class="tip"><b>Bẫy:</b> gateway dễ thành điểm nghẽn / SPOF — cần chạy nhiều bản và giữ nó "mỏng".</div>`},
 {d:"mid",q:`Hệ đọc nhiều hơn ghi thì dùng database replication thế nào?`,a:`Nhiều hệ (mạng xã hội, tin tức) <strong>đọc nhiều gấp bội ghi</strong>. Giải pháp phổ biến: <strong>replication kiểu primary–replica</strong>.<br>• <strong>Primary (master)</strong> — nhận mọi lệnh <strong>ghi</strong> (INSERT / UPDATE).<br>• <strong>Replica (slave)</strong> — bản sao chỉ-đọc, nhận dữ liệu từ primary; mọi lệnh <strong>đọc</strong> chia cho các replica.<br><br>Nhờ đó gánh đọc được trải ra nhiều máy. Đánh đổi: dữ liệu sao chép có <strong>độ trễ</strong> nhỏ -&gt; replica có thể "cũ" vài mili-giây (<strong>eventual consistency</strong>).<pre><code>Ghi  -&gt;  [Primary]  --sao chép--&gt;  [Replica 1], [Replica 2]
Đọc  -&gt;  chia cho các Replica</code></pre><div class="tip"><b>Bẫy:</b> vừa ghi xong đọc lại ngay có thể chưa thấy — chỗ nào cần "đọc tươi" thì đọc từ primary.</div>`},
 {d:"mid",q:`Sharding (phân mảnh dữ liệu) là gì? Khi nào cần?`,a:`Khi dữ liệu quá lớn cho <strong>một</strong> DB, ta <strong>chẻ nó ra nhiều máy</strong>, mỗi máy giữ một phần — gọi là shard. Khác với replica (các bản sao giống nhau), <strong>mỗi shard giữ dữ liệu khác nhau</strong>.<br>• <strong>Chọn shard key</strong> — vd theo <code>user_id</code>: user 0–1 triệu ở shard A, 1–2 triệu ở shard B.<br>• <strong>Cách chia</strong> — theo khoảng (range) hoặc theo hash của key.<br><br>Lợi: vượt giới hạn một máy. Khó: truy vấn trải nhiều shard phức tạp, chọn sai key gây <strong>lệch tải</strong> (hot shard).<pre><code>user_id % 3 == 0  -&gt;  Shard A
user_id % 3 == 1  -&gt;  Shard B
user_id % 3 == 2  -&gt;  Shard C</code></pre>`},
 {d:"mid",q:`Consistency vs Availability — thực tế chọn thế nào? (CAP nôm na)`,a:`Định lý <strong>CAP</strong> nói: khi mạng giữa các node gặp sự cố (partition), bạn phải chọn giữa <strong>Consistency</strong> (mọi nơi thấy dữ liệu mới nhất, giống nhau) và <strong>Availability</strong> (luôn trả lời, dù có thể hơi cũ).<br><br>Chọn theo nghiệp vụ:<br>• <strong>Ưu tiên Consistency</strong> — giao dịch tiền, trừ kho, đặt vé. Thà báo lỗi còn hơn cho ra kết quả sai.<br>• <strong>Ưu tiên Availability</strong> — like, đếm view, newsfeed. Trễ vài giây / sai lệch nhỏ chấp nhận được, miễn luôn phục vụ (eventual consistency).<div class="tip"><b>Mẹo:</b> trong phỏng vấn đừng nói "chọn cả hai" — hãy gắn lựa chọn vào một tình huống cụ thể.</div>`},
 {d:"mid",q:`Single Point of Failure (SPOF) là gì? Tránh thế nào?`,a:`<strong>SPOF</strong> là một thành phần mà <strong>chỉ cần nó hỏng là cả hệ thống sập</strong> — vd chỉ có một DB, một load balancer, một server.<br><br>Cách tránh là <strong>redundancy</strong> (dư thừa có chủ đích):<br>• Chạy <strong>nhiều instance</strong> của mỗi thành phần.<br>• DB có <strong>replica</strong> + <strong>failover</strong> (primary chết thì replica lên thay).<br>• Trải ra <strong>nhiều vùng</strong> (Availability Zone) để mất một vùng vẫn chạy.<br>• Bản thân load balancer cũng phải có bản dự phòng.<br><br>Nguyên tắc thiết kế: <strong>mất một node bất kỳ, hệ vẫn phục vụ</strong>.`},
 {d:"mid",q:`Idempotency ở mức hệ thống là gì? Vì sao quan trọng?`,a:`Hình dung đơn giản: một thao tác <strong>idempotent</strong> là làm <strong>một lần hay nhiều lần cũng ra cùng kết quả</strong>. Bấm "thanh toán" hai lần (do mạng lag, user bấm lại) thì chỉ được trừ tiền <strong>một lần</strong>.<br><br>Vì sao cần: mạng hay gửi lại (retry) request khi timeout; không có idempotency thì dễ tạo đơn trùng, trừ tiền hai lần.<br><br>Cách làm phổ biến: client gửi kèm một <strong>Idempotency-Key</strong> (mã duy nhất cho thao tác); server nhớ key đã xử lý -&gt; gặp lại thì trả kết quả cũ, không làm lại.<pre><code>POST /payments   Idempotency-Key: order-42-try
# lần 1: trừ tiền, lưu key   -&gt;  trả 200
# lần 2 (retry cùng key): KHÔNG trừ nữa  -&gt;  trả lại kết quả cũ</code></pre>`},
 {d:"adv",q:`Phác nhanh thiết kế một dịch vụ rút gọn URL (URL shortener)?`,a:`Hai chức năng chính:<br>• <strong>Tạo</strong>: <code>POST</code> URL dài -&gt; trả về mã ngắn.<br>• <strong>Truy cập</strong>: <code>GET /{code}</code> -&gt; redirect (301/302) tới URL gốc.<br><br>Cách sinh mã ngắn: lấy <strong>ID tự tăng</strong> rồi đổi sang <strong>base62</strong> (a–z, A–Z, 0–9) -&gt; chuỗi ngắn gọn; hoặc hash rồi lấy vài ký tự.<br><br>Lưu trữ &amp; scale: bảng map <code>code -&gt; url</code>, đặt <strong>cache</strong> (Redis) phía trước vì <strong>đọc nhiều hơn ghi rất nhiều</strong>. Shard theo code khi lớn.<pre><code>POST /shorten {url: "https://..."}  -&gt;  { "code": "aX9k2" }
GET  /aX9k2                         -&gt;  301 Location: https://...</code></pre>Mở rộng: custom alias, analytics (đếm click), thời hạn hết hạn.`},
 {d:"adv",q:`Phác nhanh newsfeed (bảng tin) đơn giản — fan-out thế nào?`,a:`Vấn đề cốt lõi: khi bạn mở app, lấy bài của những người bạn theo dõi về <strong>nhanh</strong>. Hai cách:<br>• <strong>Fan-out on write (push)</strong> — khi ai đó đăng bài, <strong>đẩy ngay</strong> vào feed (cache) của từng follower. Đọc cực nhanh; nhưng người nổi tiếng có triệu follower thì ghi rất nặng.<br>• <strong>Fan-out on read (pull)</strong> — khi user mở feed mới đi gom bài của người họ follow. Ghi nhẹ; nhưng đọc chậm hơn.<br><br>Thực tế thường <strong>lai</strong>: user thường dùng push; người siêu nổi tiếng dùng pull.<pre><code>Push: A đăng bài  -&gt;  ghi vào feed-cache của mọi follower
Pull: user mở feed -&gt; truy vấn bài mới của những người đang follow</code></pre><div class="tip"><b>Mẹo:</b> feed để trong cache (Redis list) + phân trang để tải dần.</div>`},
 {d:"adv",q:`Phác nhanh ứng dụng chat / real-time đơn giản?`,a:`Điểm khác web thường: server cần <strong>đẩy</strong> tin nhắn xuống client ngay (realtime), không chờ client hỏi.<br>• <strong>Kết nối</strong> — dùng <strong>WebSocket</strong> (kết nối hai chiều luôn mở) thay cho gọi HTTP liên tục.<br>• <strong>Gửi tin</strong> — client gửi tin -&gt; server lưu DB -&gt; đẩy tới người nhận đang online qua WebSocket.<br>• <strong>Offline</strong> — người nhận offline thì lưu lại, khi họ online thì gửi (và push notification).<br>• <strong>Nhiều server</strong> — hai người có thể nối vào hai server khác nhau -&gt; dùng một <strong>message broker</strong> (Redis Pub/Sub, Kafka) để chuyển tin giữa các server.<pre><code>A --WebSocket--&gt; Server 1  ⇄  (broker)  ⇄  Server 2 --WebSocket--&gt; B
tin được lưu vào DB để xem lại lịch sử</code></pre>`},
],
git:[
 {d:"basic",q:`Git là gì? Khác GitHub thế nào?`,a:`Nhiều người nhầm hai cái này là một.<br>• <strong>Git</strong> — phần mềm <strong>quản lý phiên bản phân tán</strong> (DVCS) chạy <strong>ngay trên máy bạn</strong>: lưu lịch sử thay đổi, tạo nhánh, gộp code. Hoạt động được cả khi offline.<br>• <strong>GitHub</strong> (hay GitLab, Bitbucket) — <strong>dịch vụ trên cloud</strong> để host repo Git và cộng tác: Pull Request, Issue, review, CI/CD.<br><br>Nói gọn: <strong>Git là công cụ, GitHub là nơi chứa + chỗ cộng tác</strong>. Bạn hoàn toàn có thể dùng Git mà không cần GitHub.<pre><code>git --version      # kiểm tra Git đã cài chưa
git init           # tạo repo mới trong thư mục hiện tại
git clone &lt;url&gt;    # tải một repo từ GitHub về máy</code></pre>`},
 {d:"basic",q:`Luồng cơ bản: working directory, staging area, commit?`,a:`Một thay đổi đi qua <strong>ba khu vực</strong> trước khi được lưu vĩnh viễn:<br>• <strong>Working directory</strong> — thư mục bạn đang sửa file.<br>• <strong>Staging area (index)</strong> — "giỏ hàng" gom những thay đổi bạn muốn đưa vào commit tới (qua <code>git add</code>).<br>• <strong>Repository</strong> — kho lưu lịch sử; <code>git commit</code> chốt "giỏ hàng" thành một mốc (snapshot).<pre><code>git status               # xem file nào đã đổi
git add file.txt         # đưa 1 file vào staging
git add .                # đưa tất cả thay đổi
git commit -m "message"  # chốt thành 1 commit</code></pre><div class="tip"><b>Mẹo:</b> <code>git add</code> cho bạn chọn <em>đúng những gì</em> vào một commit, để commit gọn và có nghĩa.</div>`},
 {d:"basic",q:`Branch (nhánh) là gì? Vì sao nên dùng? Lệnh cơ bản?`,a:`Nói nôm na: branch là một "dòng thời gian" song song, tách ra để làm tính năng mà <strong>không đụng</strong> code đang chạy ổn; xong thì gộp (merge) lại.<br><br>Vì sao cần: nhiều người làm nhiều việc cùng lúc mà không giẫm chân; code dở trên nhánh riêng không làm hỏng <code>main</code>.<pre><code>git branch                   # liệt kê nhánh
git switch -c feature/login  # tạo + chuyển sang nhánh mới
git switch main              # quay lại main
git branch -d feature/login  # xóa nhánh đã merge
# cách cũ tương đương: git checkout -b feature/login</code></pre>`},
 {d:"basic",q:`Fork và Clone khác nhau thế nào?`,a:`Dễ nhầm vì cả hai đều tạo bản sao, nhưng khác nơi và mục đích:<br>• <strong>Clone</strong> — tải một repo <strong>về máy bạn</strong> để làm việc. Bản local nối thẳng với repo gốc (nếu bạn có quyền push).<br>• <strong>Fork</strong> — tạo một bản sao repo <strong>sang tài khoản GitHub của bạn</strong> (trên cloud). Hay dùng để đóng góp cho dự án mã nguồn mở mà bạn <strong>không có quyền ghi</strong>: fork về, sửa, rồi gửi Pull Request ngược lại repo gốc.<pre><code># clone: cloud -&gt; máy bạn
git clone https://github.com/org/project.git

# fork: repo gốc -&gt; repo của bạn (bấm nút Fork trên GitHub),
# rồi clone bản fork đó về máy</code></pre>`},
 {d:"basic",q:`.gitignore là gì? Lỡ commit file nhạy cảm (.env) thì sao?`,a:`<code>.gitignore</code> liệt kê những file / thư mục Git <strong>cố tình không theo dõi</strong> — thứ sinh ra tự động hoặc nhạy cảm: <code>node_modules/</code>, <code>.env</code>, thư mục build.<br><br>Nếu lỡ commit secret (mật khẩu, API key): <strong>gỡ khỏi tracking</strong> <em>và</em> <strong>đổi secret ngay lập tức</strong> — vì nó vẫn nằm trong <strong>lịch sử cũ</strong>, ai có repo đều xem lại được. Gỡ khỏi bản hiện tại không xóa nó khỏi quá khứ.<pre><code># .gitignore
node_modules/
.env
target/

git rm --cached .env    # ngừng theo dõi (file vẫn còn trên máy)
# =&gt; rồi commit, và ĐỔI secret đó ngay</code></pre>`},
 {d:"mid",q:`Merge vs Rebase khác nhau? Nên dùng cái nào?`,a:`Cả hai đều để gộp thay đổi từ nhánh này sang nhánh kia, nhưng khác cách ghi lịch sử:<br>• <strong>Merge</strong> — gộp hai nhánh và tạo một <strong>"merge commit"</strong>, giữ nguyên lịch sử rẽ nhánh (thấy rõ đã tách rồi nhập lại).<br>• <strong>Rebase</strong> — <strong>dời</strong> các commit của nhánh bạn lên <em>đầu</em> nhánh kia, tạo lịch sử <strong>thẳng, sạch</strong> — nhưng <strong>viết lại history</strong> (tạo commit mới với mã khác).<pre><code>git merge main        # gộp main vào nhánh hiện tại (tạo merge commit)
git rebase main       # dời commit của mình lên trên main (thẳng hàng)

# QUY TẮC VÀNG: không rebase nhánh đã push / chia sẻ chung</code></pre><div class="tip"><b>Mẹo:</b> rebase để dọn nhánh <em>riêng</em> trước khi mở PR; merge khi nhập vào nhánh chung.</div>`},
 {d:"mid",q:`Xử lý merge conflict thế nào?`,a:`Conflict xảy ra khi hai nhánh sửa <strong>cùng một đoạn</strong> của cùng một file — Git không biết chọn bản nào nên nhờ bạn quyết.<br><br>Các bước: mở file bị đánh dấu -&gt; giữ phần đúng (có thể trộn cả hai) -&gt; <strong>xóa các dấu hiệu</strong> <code>&lt;&lt;&lt;</code> <code>===</code> <code>&gt;&gt;&gt;</code> -&gt; <code>git add</code> -&gt; commit / continue.<pre><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
code của bạn (nhánh hiện tại)
=======
code từ nhánh kia
&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature

# sau khi sửa và xóa dấu hiệu:
git add file.java
git commit            # hoặc: git merge --continue</code></pre><div class="tip"><b>Mẹo:</b> pull / rebase thường xuyên để conflict nhỏ; conflict to là do nhánh sống quá lâu.</div>`},
 {d:"mid",q:`git fetch và git pull khác nhau?`,a:`• <strong><code>git fetch</code></strong> — chỉ <strong>tải</strong> commit mới từ remote về máy, <strong>chưa đụng</strong> nhánh bạn đang làm. Bạn xem trước rồi mới quyết định gộp.<br>• <strong><code>git pull</code></strong> = <code>fetch</code> + <code>merge</code> (hoặc rebase) thẳng vào nhánh hiện tại — tiện nhưng gộp luôn, dễ bất ngờ nếu có conflict.<pre><code>git fetch origin                # chỉ tải về, chưa thay đổi nhánh
git pull origin main            # = fetch + merge
git pull --rebase origin main   # = fetch + rebase (lịch sử sạch)</code></pre><div class="tip"><b>Mẹo:</b> quen tay <code>git pull --rebase</code> để tránh đẻ ra merge commit lặt vặt.</div>`},
 {d:"mid",q:`Hoàn tác: restore, reset, revert khác nhau ra sao? Cái nào an toàn?`,a:`Ba cách "quay lui", mức nguy hiểm khác nhau:<br>• <strong><code>git restore</code></strong> — bỏ thay đổi <strong>file chưa commit</strong>, trả file về như commit gần nhất.<br>• <strong><code>git reset</code></strong> — <strong>dời HEAD lùi lại</strong>, bỏ commit. <code>--soft</code> giữ thay đổi trong staging, <code>--hard</code> <strong>xóa sạch</strong> (nguy hiểm, mất code).<br>• <strong><code>git revert</code></strong> — tạo một <strong>commit mới đảo ngược</strong> commit cũ. <strong>An toàn cho nhánh đã chia sẻ</strong> vì không viết lại lịch sử.<pre><code>git restore file.txt       # bỏ sửa đổi 1 file (chưa commit)
git reset --soft HEAD~1    # bỏ commit cuối, GIỮ thay đổi
git reset --hard HEAD~1    # bỏ commit cuối + XÓA thay đổi (cẩn thận!)
git revert &lt;commit&gt;        # tạo commit đảo ngược (an toàn, nhánh chung)</code></pre><div class="tip"><b>Quy tắc:</b> nhánh đã push chung thì dùng <strong>revert</strong>, đừng <code>reset --hard</code> rồi force-push.</div>`},
 {d:"mid",q:`git stash dùng khi nào?`,a:`Tình huống: bạn đang sửa dở thì sếp bảo "fix gấp bug trên main". Code dở chưa muốn commit, nhưng cần working directory sạch để chuyển nhánh. <code>git stash</code> <strong>cất tạm</strong> thay đổi vào một ngăn riêng và trả thư mục về sạch; xong việc thì lấy lại.<pre><code>git stash              # cất tạm mọi thay đổi đang dở
git switch main        # đi fix hotfix...
# ... xong, quay lại nhánh cũ ...
git stash list         # xem danh sách đã cất
git stash pop          # lấy lại thay đổi và xóa khỏi stash</code></pre><div class="tip"><b>Mẹo:</b> <code>git stash</code> mặc định <strong>không cất file mới chưa add</strong>; thêm <code>-u</code> để cất luôn.</div>`},
 {d:"mid",q:`Quy trình làm việc với Pull Request và code review? (CV: 300+ changes)`,a:`Luồng cộng tác chuẩn trên GitHub:<br>• Tạo nhánh từ <code>main</code> -&gt; code &amp; commit -&gt; push lên remote.<br>• Mở <strong>Pull Request (PR)</strong> — đề nghị gộp nhánh của bạn vào main.<br>• Đồng đội <strong>review</strong>: đọc code, góp ý, CI tự chạy test.<br>• Bạn sửa theo góp ý, push thêm.<br>• Được duyệt -&gt; merge -&gt; xóa nhánh.<br><br>Ý nghĩa: <strong>mọi thay đổi đều qua một con mắt thứ hai</strong> trước khi vào main -&gt; chất lượng tốt hơn, chia sẻ hiểu biết trong đội.<pre><code>git switch -c feature/invoice-export
git add .
git commit -m "feat: xuat hoa don ra Excel"
git push -u origin feature/invoice-export
# =&gt; mở Pull Request trên GitHub, chờ review va merge</code></pre>`},
 {d:"mid",q:`Một commit message tốt nên viết thế nào?`,a:`Commit message là lời nhắn cho <strong>chính bạn 6 tháng sau</strong> và cho đồng đội — nên nói <strong>làm gì / vì sao</strong>, không chỉ "fix", "update".<br><br>Quy ước phổ biến <strong>Conventional Commits</strong>: <code>loại: mô tả ngắn</code>.<br>• <strong>feat</strong> — tính năng mới; <strong>fix</strong> — sửa lỗi; rồi <strong>refactor</strong>, <strong>docs</strong>, <strong>test</strong>, <strong>chore</strong>.<br>• Dòng đầu ngắn gọn (≤ ~50 ký tự), dùng thì hiện tại ("add", không phải "added").<pre><code>feat(auth): them dang nhap bang Google
fix(order): tranh tru kho 2 lan khi bam nhanh
refactor: tach OrderService cho de test

# dở: "update code", "fix bug", "asdfgh"</code></pre><div class="tip"><b>Mẹo:</b> message tốt giúp đọc <code>git log</code>, review và sinh changelog dễ hơn nhiều.</div>`},
 {d:"mid",q:`git cherry-pick dùng để làm gì?`,a:`Nói nôm na: <strong>nhặt đúng một (vài) commit</strong> từ nhánh khác đem áp vào nhánh hiện tại — không gộp cả nhánh.<br><br>Hay dùng khi: một bản vá nằm trên nhánh <code>develop</code> cần đưa <strong>riêng</strong> sang nhánh <code>release</code> gấp, mà không muốn kéo theo mọi thứ khác.<pre><code>git switch release
git cherry-pick a1b2c3d         # áp đúng commit a1b2c3d vào đây
git cherry-pick a1b2c3d f4e5d6  # nhặt nhiều commit</code></pre><div class="tip"><b>Bẫy:</b> commit được nhặt sẽ có <strong>mã mới</strong> (bản sao), dễ gây trùng / khó theo dõi nếu lạm dụng.</div>`},
 {d:"mid",q:`Squash commit là gì? Khi nào nên gộp commit?`,a:`<strong>Squash</strong> là <strong>gộp nhiều commit nhỏ thành một</strong>. Lúc làm bạn hay commit lắt nhắt ("wip", "fix typo", "thử lại") — trước khi merge nên gộp lại thành một commit sạch, dễ đọc lịch sử.<br><br>Hai cách phổ biến:<br>• <strong>Squash khi merge PR</strong> — GitHub có nút "Squash and merge": cả PR vào main thành một commit.<br>• <strong>Interactive rebase</strong> — tự gộp thủ công.<pre><code>git rebase -i HEAD~3
# trong trình soạn thảo: để commit đầu là "pick",
# đổi các commit sau thành "squash" (hoặc "s")</code></pre><div class="tip"><b>Mẹo:</b> squash cho lịch sử <code>main</code> gọn; nhưng đừng squash thứ đã chia sẻ, khiến người khác lệch nhánh.</div>`},
 {d:"adv",q:`HEAD và "detached HEAD" nghĩa là gì?`,a:`Hình dung đơn giản: <strong>HEAD</strong> là "con trỏ bạn đang đứng ở đâu" trong lịch sử — thường trỏ vào <strong>nhánh hiện tại</strong> (vd <code>main</code>), và nhánh đó trỏ vào commit mới nhất.<br><br><strong>Detached HEAD</strong> là khi bạn checkout thẳng vào <strong>một commit cụ thể</strong> (không phải nhánh). Bạn vẫn xem / thử được, nhưng nếu commit mới ở đây mà không tạo nhánh thì <strong>dễ mất</strong> (không nhánh nào trỏ tới).<pre><code>git switch main        # HEAD -&gt; main -&gt; commit mới nhất
git checkout a1b2c3d   # detached HEAD: đứng ngay trên 1 commit

# muốn giữ việc làm ở đây: tạo nhánh ngay
git switch -c thu-nghiem</code></pre><div class="tip"><b>Mẹo:</b> thấy cảnh báo "detached HEAD" thì cứ bình tĩnh — tạo nhánh để neo lại là an toàn.</div>`},
 {d:"adv",q:`Git Flow và Trunk-Based Development khác nhau? (ngắn)`,a:`Hai "triết lý" tổ chức nhánh:<br>• <strong>Git Flow</strong> — nhiều nhánh dài hạn: <code>main</code>, <code>develop</code>, cộng <code>feature/*</code>, <code>release/*</code>, <code>hotfix/*</code>. Quy củ, hợp sản phẩm phát hành theo phiên bản; nhưng cồng kềnh, dễ conflict do nhánh sống lâu.<br>• <strong>Trunk-Based</strong> — mọi người merge vào <strong>một nhánh chính</strong> (trunk) <strong>thật thường xuyên</strong> (vài lần/ngày), nhánh feature sống rất ngắn, dựa mạnh vào CI &amp; feature flag. Hợp giao hàng liên tục (CI/CD).<br><br>Xu hướng hiện đại nghiêng về <strong>trunk-based</strong> vì tích hợp sớm, ít "địa ngục merge".<div class="tip"><b>Mẹo:</b> nhánh sống càng ngắn, merge càng dễ — đó là tinh thần chung dù chọn mô hình nào.</div>`},
],
docker:[
 {d:"basic",q:"Docker là gì? Container là gì? Giải quyết vấn đề gì?",a:`Hình dung đơn giản: Docker đóng gói app của bạn cùng mọi thứ nó cần (thư viện, cấu hình, đúng phiên bản Java/Node…) vào một "chiếc hộp" gọn gàng gọi là <strong>container</strong>, rồi chiếc hộp đó chạy giống hệt nhau trên máy bạn, máy đồng nghiệp hay server — hết cảnh "máy tôi chạy được mà".<br><br>• <strong>Container</strong> — một tiến trình chạy app đã được đóng gói sẵn, <strong>cô lập</strong> khỏi phần còn lại của máy.<br>• <strong>Image</strong> — "khuôn" dùng để tạo ra container (xem câu dưới).<br>• <strong>Lợi ích</strong> — môi trường đồng nhất, bật/tắt nhanh, dễ chia sẻ, dễ nhân bản (scale).<pre><code>docker --version
docker run hello-world   # chạy thử 1 container để biết Docker đã ok</code></pre>`},
 {d:"basic",q:"Container khác máy ảo (VM) thế nào?",a:`Cả hai đều giúp cô lập app, nhưng cách làm khác hẳn nhau:<br>• <strong>VM (máy ảo)</strong> — giả lập cả một máy tính: mỗi VM có một <strong>hệ điều hành riêng</strong> đầy đủ → nặng vài GB, khởi động chậm (tính bằng phút).<br>• <strong>Container</strong> — <strong>dùng chung nhân (kernel)</strong> của OS máy host, chỉ đóng gói app + thư viện → nhẹ vài chục MB, bật trong vài giây.<br><br>Hình dung: VM là những căn nhà riêng, mỗi cái có móng riêng; container là các căn hộ trong cùng một tòa nhà, dùng chung phần móng (kernel).<div class="tip"><b>Lưu ý:</b> container nhẹ và nhanh nhưng mức cô lập "mềm" hơn VM; khi cần cô lập bảo mật thật mạnh thì VM vẫn có chỗ đứng.</div>`},
 {d:"basic",q:"Image vs Container khác gì?",a:`Quan hệ giống <strong>class vs object</strong> trong lập trình:<br>• <strong>Image</strong> — bản đóng gói <strong>chỉ đọc</strong> (read-only), là "khuôn/blueprint" chứa sẵn app và mọi thứ cần.<br>• <strong>Container</strong> — một bản <strong>đang chạy</strong> (instance) được tạo ra từ image, có trạng thái riêng; từ một image bạn chạy được nhiều container.<pre><code>docker pull nginx     # tải image về máy
docker run -d nginx   # tạo + chạy 1 container từ image (-d: chạy nền)
docker ps             # liệt kê container đang chạy
docker images         # liệt kê image đang có</code></pre>`},
 {d:"basic",q:'Vì sao Docker giúp app "chạy giống nhau ở mọi nơi"?',a:`Vì image đã đóng gói sẵn <strong>trọn bộ môi trường</strong>: đúng phiên bản runtime (Java 21, Node 20…), thư viện hệ thống, cấu hình. Máy host chỉ cần có Docker là chạy được, không phụ thuộc "máy này đã cài gì".<br><br>• <strong>Hết "works on my machine"</strong> — dev, test, prod dùng <strong>cùng một image</strong>.<br>• <strong>Bớt cài đặt thủ công</strong> — không phải dặn nhau "nhớ cài thư viện X phiên bản Y".<br>• <strong>Dễ tái lập</strong> — build lại từ Dockerfile cho ra môi trường y hệt.<div class="tip"><b>Mẹo phỏng vấn:</b> nhấn mạnh "đồng nhất môi trường giữa các stage dev/staging/prod" — đây là lý do thực tế mà đội ngũ chọn Docker.</div>`},
 {d:"basic",q:"Những lệnh Docker bạn dùng hằng ngày?",a:`Xem container, đọc log và chui vào container để debug là việc thường ngày:<pre><code>docker ps -a              # tất cả container (cả đã dừng)
docker logs -f &lt;id&gt;        # xem log, -f để theo dõi realtime
docker exec -it &lt;id&gt; bash  # mở shell BÊN TRONG container đang chạy
docker stop &lt;id&gt;           # dừng container
docker rm &lt;id&gt;             # xóa container đã dừng
docker image prune         # dọn image rác, giải phóng ổ đĩa</code></pre><div class="tip"><b>Mẹo:</b> khi app trong container lỗi, 2 lệnh cứu nguy đầu tiên là <code>docker logs</code> và <code>docker exec -it … bash</code> để nhìn tận nơi.</div>`},
 {d:"basic",q:"<code>.dockerignore</code> dùng để làm gì?",a:`Giống <code>.gitignore</code> nhưng dành cho Docker: liệt kê những file/thư mục <strong>không</strong> chép vào image khi build. Giúp image nhẹ hơn, build nhanh hơn và tránh lọt thông tin nhạy cảm.<br><br>• <strong>Loại bỏ rác</strong> — <code>node_modules</code>, <code>target/</code>, <code>.git</code>, log…<br>• <strong>Build nhanh hơn</strong> — "context" gửi cho Docker nhỏ lại.<br>• <strong>An toàn hơn</strong> — không vô tình đóng gói <code>.env</code> hay khóa bí mật.<pre><code># .dockerignore
.git
node_modules
target
*.log
.env</code></pre>`},
 {d:"mid",q:"Dockerfile là gì? Các lệnh chính?",a:`Dockerfile là file text ghi "công thức" build image theo từng bước; mỗi bước tạo một <strong>tầng (layer)</strong>.<br><br>Các lệnh hay gặp:<br>• <strong><code>FROM</code></strong> — chọn image gốc để kế thừa.<br>• <strong><code>WORKDIR</code></strong> — đặt thư mục làm việc trong image.<br>• <strong><code>COPY</code></strong> — chép file từ máy build vào image.<br>• <strong><code>RUN</code></strong> — chạy lệnh lúc build (cài gói, build code).<br>• <strong><code>EXPOSE</code></strong> — khai báo cổng app lắng nghe (mang tính tài liệu).<br>• <strong><code>ENTRYPOINT</code>/<code>CMD</code></strong> — lệnh chạy khi container khởi động.<pre><code>FROM eclipse-temurin:21-jre       # base image Java 21
WORKDIR /app
COPY target/app.jar app.jar       # chép file jar đã build vào image
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]</code></pre><div class="tip"><b>CMD vs ENTRYPOINT:</b> <code>ENTRYPOINT</code> là lệnh cố định; <code>CMD</code> là tham số mặc định, có thể ghi đè khi <code>docker run</code>.</div>`},
 {d:"mid",q:"<code>docker build</code> và <code>docker run</code> khác gì? Cờ hay dùng?",a:`• <strong><code>docker build</code></strong> — tạo <strong>image</strong> từ Dockerfile.<br>• <strong><code>docker run</code></strong> — tạo + chạy <strong>container</strong> từ một image.<br><br>Cờ hay dùng với <code>run</code>: <code>-p</code> ánh xạ cổng, <code>-e</code> truyền biến môi trường, <code>-d</code> chạy nền, <code>--name</code> đặt tên, <code>-v</code> gắn volume.<pre><code>docker build -t myapp:1.0 .          # build image, gắn tag myapp:1.0
docker run -d -p 8080:80 \\
  --name web -e ENV=prod myapp:1.0   # chạy container từ image đó</code></pre><div class="tip"><b>Nhớ:</b> <code>build</code> ra image (bản thiết kế), <code>run</code> ra container (bản đang chạy).</div>`},
 {d:"mid",q:"Layer &amp; cache trong build là gì? Cách tối ưu để build nhanh?",a:`Mỗi lệnh trong Dockerfile tạo một <strong>layer</strong>, và Docker <strong>cache</strong> lại từng layer. Khi build lại, nếu một bước không đổi thì Docker dùng lại cache thay vì chạy lại.<br><br>Mẹo quan trọng: đặt phần <strong>ít thay đổi lên trên</strong>. Ví dụ copy file khai báo thư viện và tải thư viện <strong>trước</strong>, copy mã nguồn <strong>sau</strong> — vì source đổi thường xuyên, còn thư viện thì hiếm đổi → tái dùng cache, build nhanh hơn nhiều.<pre><code>COPY pom.xml .
RUN mvn dependency:go-offline   # cache lại khi pom.xml không đổi
COPY src ./src                  # source đổi thường xuyên =&gt; đặt sau
RUN mvn package</code></pre>`},
 {d:"mid",q:"Làm sao để image nhẹ hơn? (alpine, slim)",a:`Chọn <strong>base image nhỏ</strong> giúp image cuối gọn, tải/triển khai nhanh và ít lỗ hổng bảo mật hơn (ít thứ bên trong thì ít chỗ bị tấn công).<br><br>• <strong><code>alpine</code></strong> — bản Linux siêu nhẹ (~5MB) nhưng dùng <code>musl libc</code>, đôi khi vênh với thư viện native.<br>• <strong><code>slim</code></strong> — bản rút gọn của image chính thức, cân bằng giữa nhẹ và tương thích.<br>• <strong>Kết hợp multi-stage</strong> — build xong chỉ giữ lại thứ cần để chạy (xem câu dưới).<pre><code>FROM node:20-alpine       # nhẹ hơn nhiều so với node:20
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
CMD ["node","server.js"]</code></pre><div class="tip"><b>Bẫy:</b> alpine thiếu vài công cụ (bash, glibc); app cần thư viện native đôi khi phải dùng bản <code>slim</code> thay vì alpine.</div>`},
 {d:"mid",q:"Volume &amp; bind mount dùng để làm gì?",a:`Container là <strong>ephemeral</strong> (phù du) — xóa đi là mất sạch dữ liệu bên trong. Muốn giữ dữ liệu bền, bạn gắn một "ổ lưu" từ ngoài vào:<br>• <strong>Volume</strong> — vùng lưu dữ liệu bền do Docker quản lý, hợp cho dữ liệu quan trọng (vd data của database).<br>• <strong>Bind mount</strong> — gắn thẳng một thư mục trên máy host vào container, hợp cho dev (sửa code bên ngoài là thấy ngay bên trong).<pre><code>docker volume create pgdata
docker run -v pgdata:/var/lib/postgresql/data postgres   # volume: data DB bền
docker run -v "$(pwd)":/app node                          # bind mount thư mục hiện tại</code></pre>`},
 {d:"mid",q:"Port mapping &amp; network cơ bản? Các container gọi nhau thế nào?",a:`• <strong>Port mapping</strong> — <code>-p host:container</code> ánh xạ một cổng trên máy host ra cổng bên trong container, để bên ngoài truy cập được app.<br>• <strong>Network</strong> — các container nằm trên cùng một mạng (vd khi chạy chung qua compose) gọi nhau bằng <strong>tên service</strong> thay vì IP; Docker tự phân giải tên đó.<pre><code>docker run -p 8080:80 nginx   # truy cập host:8080 =&gt; vào container:80

# Trong docker compose: service "app" gọi database qua hostname "db"
# jdbc:postgresql://db:5432/mydb   (chứ không cần biết IP)</code></pre><div class="tip"><b>Lưu ý:</b> trong app, host của DB là tên service ("db"), không phải <code>localhost</code> — vì mỗi container là một "máy" riêng.</div>`},
 {d:"mid",q:"Truyền biến môi trường &amp; secret vào container thế nào?",a:`Cấu hình khác nhau theo môi trường (URL DB, mật khẩu, profile) nên <strong>truyền từ ngoài vào</strong>, đừng hard-code trong image.<br><br>• <strong><code>-e</code> / <code>--env-file</code></strong> — truyền biến môi trường lúc chạy.<br>• <strong>Đọc trong app</strong> — qua <code>System.getenv()</code> (Java) hoặc <code>process.env</code> (Node).<br>• <strong>Secret</strong> — mật khẩu/khóa KHÔNG để trong image và KHÔNG commit lên Git; truyền qua env lúc chạy, hoặc dùng secret manager / docker secrets ở prod.<pre><code>docker run -e SPRING_PROFILES_ACTIVE=prod \\
  -e DB_PASSWORD=secret \\
  --env-file .env myapp:1.0</code></pre><div class="tip"><b>Bẫy:</b> biến truyền qua <code>-e</code> có thể bị lộ khi chạy <code>docker inspect</code> — bí mật thật sự nên dùng secret manager, đừng nướng (bake) vào image.</div>`},
 {d:"mid",q:"Khi nào dùng docker compose? Cho ví dụ.",a:`Dùng khi cần chạy <strong>nhiều container cùng lúc</strong> (app + DB + redis…). Thay vì gõ nhiều lệnh <code>docker run</code> dài dòng, bạn khai báo tất cả trong một file YAML rồi bật bằng một lệnh <code>docker compose up</code>. Rất hợp môi trường dev/local.<pre><code>services:
  app:
    build: .
    ports: ["8080:8080"]
    environment:
      DB_HOST: db
    depends_on: [db]
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: secret
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:</code></pre><div class="tip"><b>Mẹo:</b> <code>docker compose up -d</code> bật nền tất cả, <code>docker compose down</code> tắt và dọn; service "app" gọi "db" qua tên service.</div>`},
 {d:"mid",q:"Registry &amp; Docker Hub là gì? Push/pull image thế nào?",a:`<strong>Registry</strong> là "kho" chứa image để chia sẻ. <strong>Docker Hub</strong> là registry công khai phổ biến nhất (ngoài ra còn GitHub GHCR, AWS ECR, hay registry nội bộ của công ty).<br><br>• <strong><code>pull</code></strong> — tải image về từ registry.<br>• <strong><code>push</code></strong> — đẩy image bạn build lên để người khác / CI dùng.<br>• <strong><code>tag</code></strong> — đặt tên theo dạng <code>registry/repo:tag</code>.<pre><code>docker login
docker tag myapp:1.0 myuser/myapp:1.0
docker push myuser/myapp:1.0     # đẩy image lên Docker Hub
docker pull myuser/myapp:1.0     # máy khác kéo về chạy</code></pre><div class="tip"><b>Thực tế:</b> CI build image rồi push lên registry; server prod chỉ việc <code>pull</code> đúng tag về chạy → deploy nhất quán, không build lại trên prod.</div>`},
 {d:"adv",q:"Multi-stage build là gì? Lợi ích?",a:`Dùng <strong>nhiều <code>FROM</code></strong> trong một Dockerfile. Stage <strong>build</strong> (có đủ JDK/Maven) biên dịch ra artifact; stage <strong>runtime</strong> chỉ copy artifact sang một image nhỏ (JRE). Kết quả: image cuối <strong>gọn hơn và an toàn hơn</strong> vì không kèm theo công cụ build.<pre><code>FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY . .
RUN mvn -q package

FROM eclipse-temurin:21-jre        # image runtime nhỏ, không có Maven/JDK
COPY --from=build /src/target/app.jar app.jar
ENTRYPOINT ["java","-jar","app.jar"]</code></pre><div class="tip"><b>Vì sao quan trọng:</b> image nhỏ = tải nhanh, khởi động nhanh, ít lỗ hổng; đây gần như là chuẩn khi đóng gói app Java/Node ngày nay.</div>`},
 {d:"adv",q:"Làm sao để container tự hồi phục khi lỗi? (healthcheck, restart)",a:`Container cần được theo dõi "sức khỏe" và tự bật lại khi gặp sự cố, nhất là ở prod.<br><br>• <strong><code>HEALTHCHECK</code></strong> — lệnh định kỳ kiểm tra app còn "sống" không (vd gọi endpoint <code>/health</code>); Docker đánh dấu container là <code>healthy</code> hay <code>unhealthy</code>.<br>• <strong>restart policy</strong> — cờ <code>--restart</code> để container tự khởi động lại khi crash (vd <code>always</code>, <code>on-failure</code>).<pre><code># Trong Dockerfile
HEALTHCHECK --interval=30s CMD curl -f http://localhost:8080/health || exit 1

# Khi chạy: tự bật lại tối đa 3 lần nếu lỗi
docker run --restart=on-failure:3 myapp:1.0</code></pre><div class="tip"><b>Thực tế:</b> ở prod (Kubernetes/Swarm) các "liveness/readiness probe" cũng dựa trên ý tưởng healthcheck này để quyết định có đưa traffic vào container hay không.</div>`},
],
test:[
 {d:"basic",q:"Vì sao cần viết test? Test giúp được gì?",a:`Nói nôm na: test là những đoạn code tự động "chạy thử" code của bạn và báo đúng/sai, thay vì mỗi lần sửa phải mở app bấm tay kiểm tra.<br><br>• <strong>Bắt bug sớm</strong> — lỗi lộ ra ngay lúc code, rẻ hơn nhiều so với để lọt lên production.<br>• <strong>Tự tin refactor</strong> — sửa code mà test còn xanh thì yên tâm không làm hỏng cái cũ.<br>• <strong>Là tài liệu sống</strong> — đọc test biết method kỳ vọng hành xử ra sao.<br>• <strong>Chặn tái phát</strong> — fix bug xong thêm test để nó không quay lại.<div class="tip"><b>Mẹo phỏng vấn:</b> đừng nói "test cho đủ coverage" — hãy nói "test để bắt bug sớm và cho tôi tự tin thay đổi code".</div>`},
 {d:"basic",q:"Test pyramid (kim tự tháp test) là gì?",a:`Là mô hình gợi ý <strong>tỷ lệ</strong> các loại test theo hình kim tự tháp:<br>• <strong>Đáy — nhiều Unit test</strong>: nhanh, rẻ, chạy liên tục → nền tảng.<br>• <strong>Giữa — ít hơn Integration test</strong>: ghép vài thành phần thật.<br>• <strong>Đỉnh — ít nhất E2E test</strong>: chậm, đắt, dễ gãy (flaky).<br><br>Ý chính: ưu tiên <strong>nhiều test nhỏ ở đáy</strong>, hạn chế test lớn ở đỉnh, để bộ test vừa nhanh vừa ổn định.<div class="tip"><b>Bẫy ngược (ice-cream cone):</b> dồn hết vào E2E, thiếu unit → bộ test chậm, hay fail vặt, khó tìm nguyên nhân.</div>`},
 {d:"basic",q:"Unit vs Integration vs E2E test khác nhau thế nào?",a:`Khác nhau ở <strong>phạm vi</strong> được kiểm:<br>• <strong>Unit</strong> — kiểm 1 đơn vị nhỏ (method/class) <strong>cô lập</strong>, các phụ thuộc (DB, API) được thay bằng mock. Rất nhanh.<br>• <strong>Integration</strong> — ghép <strong>nhiều thành phần thật</strong> xem chúng phối hợp đúng không (vd service + database thật/in-memory).<br>• <strong>E2E (end-to-end)</strong> — chạy <strong>cả hệ thống như người dùng thật</strong>: UI → API → DB (vd Playwright bấm nút trên trình duyệt).<br><br>Hình dung: unit kiểm từng linh kiện, integration kiểm vài linh kiện lắp lại, E2E kiểm cả chiếc xe chạy trên đường.`},
 {d:"basic",q:"AAA pattern (Arrange – Act – Assert) là gì?",a:`Là cách <strong>bố cục một test cho dễ đọc</strong>, chia thành 3 đoạn rõ ràng:<br>• <strong>Arrange</strong> — chuẩn bị dữ liệu, tạo object, set điều kiện đầu vào.<br>• <strong>Act</strong> — gọi đúng <strong>một</strong> hành động cần kiểm.<br>• <strong>Assert</strong> — kiểm kết quả có đúng kỳ vọng không.<pre><code>@Test
void add_returnsSum() {
  Calculator c = new Calculator();   // Arrange — chuẩn bị
  int result = c.add(2, 3);          // Act    — hành động
  assertEquals(5, result);           // Assert — kiểm kết quả
}</code></pre><div class="tip"><b>Mẹo:</b> mỗi test nên chỉ có <strong>một</strong> phần Act và tập trung kiểm <strong>một</strong> hành vi — fail là biết ngay sai ở đâu.</div>`},
 {d:"basic",q:"Code coverage là gì? Bao nhiêu là đủ?",a:`<strong>Code coverage</strong> là % dòng/nhánh code được test chạy qua (công cụ hay dùng: JaCoCo cho Java). Nó cho biết "chỗ nào chưa được test đụng tới".<br><br>Nhưng coverage cao <strong>không</strong> đồng nghĩa test tốt: chạy qua code mà <strong>assertion yếu</strong> (hoặc không assert gì) thì vẫn vô dụng. Mục tiêu hợp lý ~70–80%, và quan trọng hơn con số là <strong>phủ đúng logic nghiệp vụ quan trọng</strong> và các edge case.<div class="tip"><b>Bẫy phỏng vấn:</b> nếu bị hỏi "mục tiêu coverage của bạn?", đừng chạy theo 100% — hãy nói "đủ cao để tự tin, tập trung vào logic rủi ro, không test mù getter/setter".</div>`},
 {d:"basic",q:"Nguyên tắc viết test tốt (FIRST)?",a:`<strong>FIRST</strong> là 5 chữ cái gợi nhớ tiêu chí một test tốt:<br>• <strong>F</strong>ast — chạy nhanh, để chạy được thường xuyên.<br>• <strong>I</strong>ndependent — không phụ thuộc thứ tự hay kết quả test khác.<br>• <strong>R</strong>epeatable — chạy ở đâu, lúc nào cũng ra cùng kết quả (không phụ thuộc giờ hệ thống, mạng…).<br>• <strong>S</strong>elf-validating — tự báo pass/fail rõ ràng, không cần người ngồi soi log.<br>• <strong>T</strong>imely — viết sớm, cùng lúc hoặc ngay sau code.<div class="tip"><b>Thêm:</b> mỗi test một ý, và <strong>đặt tên test nói rõ hành vi</strong> (vd <code>divide_byZero_throws</code>) để đọc tên là hiểu.</div>`},
 {d:"mid",q:"JUnit 5: viết một test gồm những gì? (annotation &amp; vòng đời)",a:`JUnit 5 là thư viện test chuẩn cho Java. Các annotation nền:<br>• <strong><code>@Test</code></strong> — đánh dấu một phương thức là test.<br>• <strong><code>@BeforeEach</code>/<code>@AfterEach</code></strong> — chạy trước/sau <strong>mỗi</strong> test (chuẩn bị, dọn dẹp).<br>• <strong><code>@BeforeAll</code>/<code>@AfterAll</code></strong> — chạy một lần cho cả class.<br>• <strong>assertion</strong> — <code>assertEquals</code>, <code>assertThrows</code>, <code>assertTrue</code>…<pre><code>class CalculatorTest {
  Calculator c;
  @BeforeEach void setUp(){ c = new Calculator(); }   // chạy trước MỖI test

  @Test void add_returnsSum(){
    assertEquals(5, c.add(2, 3));
  }
  @Test void divide_byZero_throws(){
    assertThrows(ArithmeticException.class, () -&gt; c.divide(1, 0));
  }
}</code></pre>`},
 {d:"mid",q:"Thế nào là một assertion tốt?",a:`Assertion là câu "khẳng định kết quả phải đúng như thế này". Assertion tốt giúp khi fail bạn <strong>biết ngay sai cái gì</strong>.<br><br>• Ưu tiên <strong>so sánh giá trị cụ thể</strong> (<code>assertEquals</code>) hơn chỉ <code>assertTrue</code> chung chung — vì nó in ra "kỳ vọng vs thực tế".<br>• Kiểm <strong>đúng thứ cần kiểm</strong>, tránh assert quá nhiều thứ không liên quan trong một test.<br>• Thư viện như <strong>AssertJ</strong> cho cú pháp đọc như tiếng Anh, dễ hiểu.<pre><code>// Mơ hồ — fail chỉ báo "expected true but was false"
assertTrue(user.getAge() == 18);

// Rõ ràng — fail in ra "expected 18 but was 17"
assertEquals(18, user.getAge());
assertThat(user.getName()).isEqualTo("Thien");   // AssertJ, đọc tự nhiên</code></pre>`},
 {d:"mid",q:"Test data / fixtures là gì? Giữ test độc lập ra sao?",a:`<strong>Fixture / test data</strong> là dữ liệu và trạng thái bạn chuẩn bị cho test (object mẫu, bản ghi DB giả…). Nguyên tắc: mỗi test <strong>tự dựng dữ liệu của mình</strong> và không để lại "rác" cho test sau.<br><br>• Dùng <strong><code>@BeforeEach</code></strong> để dựng lại dữ liệu sạch trước mỗi test → tránh test này ảnh hưởng test kia.<br>• Viết <strong>helper/builder</strong> tạo object mẫu cho gọn, dễ đọc.<br>• Tránh <strong>trạng thái chia sẻ có thể thay đổi</strong> (static mutable) giữa các test.<pre><code>User aUser(){ return new User("Thien", 25); }   // helper tạo dữ liệu mẫu

@Test void adult_isAllowed(){
  assertTrue(policy.canAccess(aUser()));
}</code></pre><div class="tip"><b>Vì sao quan trọng:</b> test "dính" vào nhau là nguồn gốc của test lúc pass lúc fail, rất khó debug.</div>`},
 {d:"mid",q:"Parameterized test là gì? Khi nào dùng?",a:`Khi cần kiểm <strong>cùng một logic với nhiều bộ dữ liệu</strong>, thay vì copy-paste nhiều test gần giống nhau, JUnit 5 cho viết <strong>một</strong> test chạy lặp với từng giá trị.<pre><code>@ParameterizedTest
@ValueSource(strings = {"", " ", "   "})
void blank_isInvalid(String input){
  assertFalse(validator.isValid(input));   // chạy 3 lần, mỗi giá trị 1 lần
}

@ParameterizedTest
@CsvSource({"2,3,5", "0,0,0", "-1,1,0"})
void add_cases(int a, int b, int expected){
  assertEquals(expected, calc.add(a, b));
}</code></pre><div class="tip"><b>Lợi ích:</b> phủ nhiều edge case (rỗng, âm, biên) mà code test vẫn ngắn gọn, dễ thêm case mới.</div>`},
 {d:"mid",q:"Mock là gì? Mockito dùng thế nào?",a:`<strong>Mock</strong> là một object <strong>giả</strong> thay cho phụ thuộc thật (DB, API, service khác) để test <strong>cô lập</strong> và nhanh — bạn tự quy định nó "trả về gì".<br><br>Với <strong>Mockito</strong>:<br>• <strong><code>when().thenReturn()</code></strong> — ra lệnh mock trả kết quả giả.<br>• <strong><code>verify()</code></strong> — kiểm method có được gọi (đúng tham số) không.<pre><code>@Mock OrderRepository repo;
@InjectMocks OrderService service;

@Test void findsOrder() {
  when(repo.findById(1L)).thenReturn(Optional.of(new Order()));  // giả kết quả
  assertNotNull(service.get(1L));
  verify(repo).findById(1L);                                     // kiểm tương tác
}</code></pre><div class="tip"><b>Mẹo:</b> mock những thứ <strong>chậm/khó kiểm soát</strong> (DB, mạng, thời gian); đừng mock những thứ đơn giản bạn có thể tạo thật.</div>`},
 {d:"mid",q:"Stub vs Mock vs Spy khác nhau?",a:`Cả ba đều là "test double" (đồ giả thay thật), khác ở mục đích:<br>• <strong>Stub</strong> — chỉ <strong>trả về dữ liệu cố định</strong>, bạn quan tâm <em>kết quả</em> (state).<br>• <strong>Mock</strong> — ngoài trả dữ liệu còn <strong>kiểm tra tương tác</strong>: method có được gọi đúng số lần, đúng tham số không.<br>• <strong>Spy</strong> — bọc một <strong>object thật</strong>, phần lớn chạy thật nhưng cho phép override/theo dõi một vài method.<pre><code>// stub: chỉ cần kết quả
when(repo.findById(1L)).thenReturn(Optional.of(order));

// spy: object thật, chỉ ghi đè 1 method
List&lt;String&gt; spy = spy(new ArrayList&lt;&gt;());
doReturn(100).when(spy).size();</code></pre><div class="tip"><b>Mức 1–2 năm KN:</b> nắm chắc <strong>stub vs mock</strong> là đủ; spy chỉ dùng khi thật sự cần một phần hành vi thật.</div>`},
 {d:"mid",q:"Slice test trong Spring Boot: @WebMvcTest vs @DataJpaTest vs @SpringBootTest?",a:`Spring cho bạn test <strong>từng "lát" (slice)</strong> thay vì nạp cả ứng dụng → nhanh hơn:<br>• <strong><code>@WebMvcTest</code></strong> — chỉ nạp tầng web (controller) + <code>MockMvc</code>, service được mock.<br>• <strong><code>@DataJpaTest</code></strong> — chỉ nạp tầng repository + DB in-memory, để test truy vấn.<br>• <strong><code>@SpringBootTest</code></strong> — nạp <strong>toàn bộ</strong> context (integration test thật, chậm nhất).<pre><code>@WebMvcTest(OrderController.class)
class OrderControllerTest {
  @Autowired MockMvc mvc;
  @MockBean OrderService service;   // service giả, không đụng DB

  @Test void returns200() throws Exception {
    mvc.perform(get("/api/orders/1"))
       .andExpect(status().isOk());
  }
}</code></pre><div class="tip"><b>Mẹo:</b> ưu tiên slice test cho nhanh; chỉ dùng <code>@SpringBootTest</code> khi thật sự cần kiểm cả luồng ráp lại.</div>`},
 {d:"mid",q:"Regression test là gì? Vì sao quan trọng?",a:`<strong>Regression</strong> nghĩa là một tính năng từng chạy đúng bỗng <strong>hỏng trở lại</strong> sau khi bạn sửa chỗ khác. <strong>Regression test</strong> là bộ test giúp phát hiện điều đó sớm.<br><br>Thói quen tốt: <strong>mỗi khi fix một bug, viết thêm một test tái hiện đúng bug đó</strong>. Test này ban đầu fail (chứng minh bug có thật), fix xong thì xanh, và từ đó về sau nếu ai làm bug sống lại thì test sẽ đỏ ngay.<pre><code>// Bug cũ: giảm giá âm vẫn được chấp nhận
@Test void negativeDiscount_isRejected() {
  assertThrows(IllegalArgumentException.class,
      () -&gt; cart.applyDiscount(-10));   // chốt chặn, không cho tái phát
}</code></pre><div class="tip"><b>Thực tế:</b> bộ regression test chính là thứ cho đội tự tin release thường xuyên mà không sợ "fix chỗ này vỡ chỗ kia".</div>`},
 {d:"mid",q:"TDD là gì? Cho ví dụ chu trình.",a:`<strong>TDD (Test-Driven Development)</strong> là viết <strong>test trước, code sau</strong>, theo vòng lặp <strong>Red → Green → Refactor</strong>:<br>• <strong>Red</strong> — viết một test cho hành vi mong muốn, chạy → <strong>fail</strong> (vì chưa có code).<br>• <strong>Green</strong> — viết code <strong>vừa đủ</strong> để test pass.<br>• <strong>Refactor</strong> — dọn code cho đẹp, test vẫn xanh.<pre><code>// 1) Red: test trước, chưa có isPrime()
@Test void two_isPrime(){ assertTrue(Numbers.isPrime(2)); }

// 2) Green: viết đủ để pass
// 3) Refactor: tối ưu, test vẫn xanh</code></pre><div class="tip"><b>Thành thật:</b> TDD giúp thiết kế rõ ràng và ít bug, nhưng tốn công lúc đầu — nhiều người dùng nó <strong>chọn lọc</strong> cho phần logic phức tạp/quan trọng, không phải mọi thứ.</div>`},
 {d:"mid",q:"E2E với Playwright (có trong CV)? Vì sao test E2E hay 'flaky'?",a:`<strong>Playwright</strong> điều khiển trình duyệt thật để kiểm cả luồng người dùng (mở trang → nhập liệu → bấm nút → thấy kết quả).<br><br><strong>Flaky</strong> = test lúc pass lúc fail dù code không đổi, thường do <strong>timing/race</strong>: UI chưa kịp render thì test đã kiểm. Cách giảm flaky:<br>• Dựa vào <strong>auto-wait</strong> của Playwright, <strong>tránh <code>sleep</code> cứng</strong>.<br>• Dùng <strong>locator ổn định</strong> (role, test-id) thay vì CSS dễ đổi.<br>• <strong>Cô lập dữ liệu test</strong>, dọn sạch giữa các lần chạy.<pre><code>test('login works', async ({ page }) =&gt; {
  await page.goto('/login');
  await page.fill('#username', 'admin');
  await page.click('button[type=submit]');
  await expect(page.getByText('Dashboard')).toBeVisible();  // auto-wait
});</code></pre><div class="tip"><b>Khớp CV:</b> nói được rằng bạn <em>review, debug và làm "cứng" (harden)</em> các E2E spec do AI sinh ra để giảm flaky là một điểm cộng thực tế.</div>`},
],
practice:[
 {d:"basic",q:"Quy trình debug một bug ở production?",a:`Bình tĩnh theo các bước, đừng sửa mò:<br>• <strong>Tái hiện (repro)</strong> — thu thập log, request, user, thời điểm; dựng lại được lỗi là nửa chặng đường.<br>• <strong>Khoanh vùng</strong> — thu hẹp dần (theo tầng, theo commit — kiểu "chia đôi").<br>• <strong>Đọc log/stack trace</strong> — thêm log tạm nếu cần để nhìn rõ.<br>• <strong>Sửa + viết test chặn tái phát</strong> (regression test).<br>• <strong>Verify trên staging rồi mới deploy.</strong><pre><code># ví dụ "chia đôi" để tìm commit làm hỏng
git bisect start
git bisect bad            # bản hiện tại lỗi
git bisect good v1.2.0    # bản này còn tốt</code></pre><div class="tip"><b>Mẹo phỏng vấn:</b> nhấn "tái hiện trước, sửa sau" và "luôn thêm test sau khi fix" — cho thấy bạn làm bài bản, không vá tạm.</div>`},
 {d:"basic",q:"Dùng log level thế nào cho đúng?",a:`Log level giúp lọc đúng mức thông tin cần xem:<br>• <strong><code>ERROR</code></strong> — lỗi cần người xử lý (chức năng hỏng).<br>• <strong><code>WARN</code></strong> — bất thường nhưng chưa hỏng (sắp đầy, retry…).<br>• <strong><code>INFO</code></strong> — sự kiện nghiệp vụ chính (đơn hàng tạo, user đăng nhập).<br>• <strong><code>DEBUG</code></strong> — chi tiết phục vụ dev, thường tắt ở prod.<br><br>Ở prod thường bật INFO/WARN. Và tuyệt đối <strong>không log dữ liệu nhạy cảm</strong> (mật khẩu, token, thông tin cá nhân).<div class="tip"><b>Mẹo:</b> log kèm <strong>ngữ cảnh</strong> (id đơn, userId, requestId) để sau này lần theo được — log "có lỗi xảy ra" trống trơn gần như vô dụng.</div>`},
 {d:"mid",q:"Observability: logs, metrics, traces khác gì nhau?",a:`Ba "trụ" để hiểu hệ thống đang chạy ra sao:<br>• <strong>Logs</strong> — các sự kiện rời rạc kèm chi tiết ("lúc 10:03 đơn X lỗi vì…"). Hợp để điều tra một ca cụ thể.<br>• <strong>Metrics</strong> — số liệu tổng hợp theo thời gian (CPU, latency, số request/giây). Hợp để thấy xu hướng và cảnh báo (Prometheus/Grafana).<br>• <strong>Traces</strong> — theo dấu <strong>một request</strong> đi xuyên qua nhiều service, để biết <strong>chỗ nào chậm</strong>.<br><br>Hình dung: metric báo "có gì đó chậm", trace chỉ "chậm ở service nào", log nói "vì sao chậm".`},
 {d:"basic",q:"Git workflow trong team thường ra sao?",a:`Để nhiều người làm chung không giẫm chân nhau:<br>• <strong>Nhánh chính</strong> (<code>main</code>/<code>develop</code>) luôn ở trạng thái chạy được; <strong>không commit thẳng</strong> vào.<br>• <strong>Feature branch</strong> — mỗi task một nhánh riêng, đặt tên dễ hiểu.<br>• <strong>Pull Request (PR)</strong> — mở PR để đồng đội review trước khi merge.<br>• <strong>Giữ nhánh cập nhật</strong> — thường xuyên pull/rebase theo nhánh chính để tránh xung đột lớn.<pre><code>git checkout -b feature/ar-invoice-export   # tạo nhánh từ develop
# ... code + commit ...
git push -u origin feature/ar-invoice-export
# mở Pull Request -&gt; review -&gt; merge vào develop</code></pre>`},
 {d:"basic",q:"Viết commit message &amp; PR rõ ràng thế nào?",a:`Commit/PR tốt giúp người khác (và chính bạn sau này) hiểu <strong>vì sao</strong> thay đổi, không chỉ "đổi gì".<br><br>• <strong>Commit</strong> — tiêu đề ngắn, thể mệnh lệnh ("add…", "fix…"); nhiều team theo <strong>Conventional Commits</strong> (<code>feat:</code>, <code>fix:</code>, <code>refactor:</code>).<br>• <strong>PR</strong> — nêu <em>vấn đề → cách giải quyết → cách test</em>, kèm ảnh nếu là UI; PR <strong>nhỏ</strong> thì dễ review và ít bug hơn.<pre><code>feat(ar): add Excel export for A/R invoice screen

- Them nut Export tren toolbar
- Goi API /ar/export tra ve file .xlsx
- Co test cho truong hop danh sach rong</code></pre><div class="tip"><b>Mẹo:</b> một PR nên tập trung <strong>một mục đích</strong>; trộn nhiều thứ không liên quan làm người review khó và dễ sót lỗi.</div>`},
 {d:"basic",q:"Code review: tìm gì và giữ thái độ thế nào?",a:`<strong>Tìm gì:</strong> đúng logic &amp; edge case, lỗ hổng bảo mật, hiệu năng, code trùng lặp, cách đặt tên/khả đọc, và "đã có test chưa".<br><br><strong>Thái độ:</strong><br>• Góp ý về <strong>code chứ không về người</strong>.<br>• Giải thích <strong>"vì sao"</strong>, kèm gợi ý sửa.<br>• Phân biệt rõ <strong>"phải sửa"</strong> với <strong>"gợi ý/nit"</strong>.<br>• Khen chỗ làm tốt, không chỉ bới lỗi.<div class="tip"><b>Mẹo:</b> review <strong>nhỏ và thường xuyên</strong> dễ hơn nhiều so với review một PR khổng lồ; là tác giả thì hãy chủ động mô tả rõ để người review đỡ đoán.</div>`},
 {d:"mid",q:"CI/CD là gì? Một pipeline điển hình gồm gì?",a:`• <strong>CI (Continuous Integration)</strong> — mỗi lần push code, hệ thống <strong>tự build + chạy test</strong> để phát hiện lỗi sớm và chặn merge nếu fail.<br>• <strong>CD (Continuous Delivery/Deployment)</strong> — khi qua test thì <strong>tự đóng gói và triển khai</strong>.<br><br>Pipeline điển hình: checkout → build → test → (quét bảo mật) → deploy.<pre><code># .github/workflows/ci.yml
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test        # fail =&gt; chặn merge
      - run: npm run build</code></pre><div class="tip"><b>Giá trị:</b> CI biến "code chạy trên máy tôi" thành "code chạy trên môi trường chuẩn, có test bảo chứng" trước khi tới tay người dùng.</div>`},
 {d:"mid",q:"Chiến lược deploy: rolling, blue-green, canary khác gì?",a:`Mục tiêu chung: cập nhật mà <strong>không gián đoạn (zero-downtime)</strong> và <strong>rollback dễ</strong>.<br>• <strong>Rolling</strong> — thay dần từng instance sang bản mới. Đơn giản, nhưng trong lúc chạy có cả bản cũ lẫn mới.<br>• <strong>Blue-green</strong> — dựng <strong>2 môi trường song song</strong> (xanh = cũ, lam = mới), kiểm tra bản mới xong thì <strong>đổi toàn bộ traffic một phát</strong>; lỗi thì trỏ ngược lại rất nhanh.<br>• <strong>Canary</strong> — đẩy <strong>% nhỏ traffic</strong> sang bản mới, theo dõi lỗi/latency rồi mới mở rộng dần.<div class="tip"><b>Mẹo:</b> canary &amp; blue-green giảm rủi ro nhưng tốn hạ tầng hơn; chọn theo mức độ quan trọng của hệ thống.</div>`},
 {d:"mid",q:"Feature flag dùng để làm gì?",a:`<strong>Feature flag</strong> là công tắc bật/tắt một tính năng <strong>lúc chạy, không cần deploy lại</strong>. Nó <strong>tách "deploy" khỏi "release"</strong>: code đã lên server nhưng tính năng vẫn tắt cho tới khi bạn bật.<br><br>• <strong>Release dần</strong> — bật cho 10% user trước, ổn thì mở toàn bộ.<br>• <strong>Kill switch</strong> — tính năng lỗi thì tắt ngay, khỏi rollback cả bản.<br>• <strong>A/B test</strong> — so sánh hai phiên bản.<pre><code>if (features.isEnabled("new-invoice-export")) {
  return newExport();   // chỉ bật cho nhóm được cấu hình
} else {
  return oldExport();
}</code></pre><div class="tip"><b>Bẫy:</b> flag để lâu không dọn sẽ thành "nợ" — nhớ gỡ flag sau khi tính năng ổn định.</div>`},
 {d:"mid",q:"Làm việc với codebase legacy thế nào? (CV: migrate OPUS)",a:`Đừng vội viết lại từ đầu. Cách an toàn:<br>• <strong>Lần theo luồng</strong> từ điểm vào (controller → service → DB) để hiểu hành vi <strong>thật</strong>, dùng log/debug hỗ trợ.<br>• <strong>Viết characterization test</strong> — test "chụp lại" hành vi hiện tại <strong>trước khi</strong> sửa, làm lưới an toàn.<br>• <strong>Đổi từng bước nhỏ</strong>, chạy test sau mỗi bước.<br>• <strong>So sánh parity</strong> với hệ cũ để chắc không lệch kết quả.<div class="tip"><b>Khớp CV:</b> đây đúng cách migrate các màn OPUS (Struts/iBatis) sang React 19 + Spring Boot 3 — so sánh từng màn với hệ OPUS gốc để bắt parity defect trước khi release.</div>`},
 {d:"mid",q:"Ước lượng (estimate) một task thế nào?",a:`Ước lượng là kỹ năng nhà tuyển dụng rất để ý ở mức mid trở lên:<br>• <strong>Chia nhỏ</strong> task thành các phần làm được.<br>• <strong>Ước lượng từng phần</strong> rồi cộng lại, <strong>cộng thêm buffer</strong> cho rủi ro/unknown và thời gian review + test.<br>• <strong>Nói rõ giả định</strong>, dựa trên việc tương tự đã làm.<br>• Thà đưa một <strong>khoảng</strong> ("2–3 ngày") hơn một con số cứng dễ sai.<div class="tip"><b>Mẹo:</b> nếu còn quá nhiều ẩn số, đề xuất bỏ vài giờ <strong>spike/khảo sát</strong> trước rồi mới ước lượng chính xác hơn — thể hiện sự chuyên nghiệp.</div>`},
 {d:"mid",q:"Khi production gặp sự cố, bạn xử lý thế nào? Postmortem là gì?",a:`Thứ tự ưu tiên khi "cháy nhà":<br>• <strong>Giảm thiệt hại trước, truy nguyên nhân sau</strong> — rollback / scale / tắt feature để hệ thống sống lại đã.<br>• <strong>Thông báo</strong> team &amp; stakeholder (giữ mọi người cùng nắm tình hình).<br>• <strong>Tìm root cause</strong> qua log/metrics/traces.<br>• <strong>Fix + verify</strong> rồi theo dõi.<br>• <strong>Postmortem</strong> — họp rút kinh nghiệm <strong>không đổ lỗi (blameless)</strong>: ghi lại chuyện gì xảy ra, vì sao, và thêm cảnh báo/test/quy trình để không lặp lại.<div class="tip"><b>Thông điệp phỏng vấn:</b> "ổn định hệ thống trước, điều tra sau" và "văn hóa không đổ lỗi" là hai câu ăn điểm.</div>`},
 {d:"basic",q:"Bạn học một công nghệ mới / đọc tài liệu thế nào?",a:`Nhà tuyển dụng muốn thấy bạn <strong>tự học được</strong>, vì công nghệ đổi liên tục:<br>• <strong>Đọc tài liệu chính thức</strong> trước (nguồn chuẩn nhất) — nắm khái niệm cốt lõi, không sa đà chi tiết.<br>• <strong>Làm một project nhỏ</strong> để thực hành ngay, học bằng tay.<br>• <strong>Đọc code mẫu / source</strong> trong repo thật để thấy cách dùng đúng.<br>• <strong>Hỏi senior</strong> đúng chỗ, rồi áp dụng vào việc thật.<div class="tip"><b>Khớp CV:</b> nêu ví dụ cụ thể bạn tự học nhanh một công nghệ khi vào dự án (vd MyBatis, TanStack Query, hay Next.js App Router) — cụ thể thì thuyết phục hơn nói chung chung.</div>`},
 {d:"mid",q:"Làm việc với QA/BA hiệu quả thế nào?",a:`Dev không làm một mình — phối hợp tốt với QA/BA giúp sản phẩm đúng và ít lỗi:<br>• <strong>Với BA</strong> — hỏi kỹ yêu cầu và edge case <strong>sớm</strong>, làm rõ "định nghĩa hoàn thành" trước khi code, tránh làm sai rồi làm lại.<br>• <strong>Với QA</strong> — cung cấp cách test (test data, tài khoản, bước tái hiện), cùng phân tích root cause khi có bug thay vì "ping-pong" đổ qua lại.<br>• <strong>Giao tiếp</strong> — khi phát hiện yêu cầu mâu thuẫn, nêu sớm thay vì tự đoán.<div class="tip"><b>Khớp CV:</b> bạn đã <em>partner với QA để phân tích nguyên nhân gốc và verify trước khi release</em> — đây là điểm cộng, hãy kể như một ví dụ phối hợp.</div>`},
 {d:"mid",q:"Technical debt là gì? Khi nào nên refactor?",a:`<strong>Technical debt (nợ kỹ thuật)</strong> là những chỗ code làm nhanh/tạm cho kịp, về sau "trả lãi" bằng việc khó sửa, dễ sinh bug. Không phải cứ xấu là xóa ngay — cần cân nhắc.<br><br>• <strong>Refactor khi "đi ngang qua"</strong> — đang sửa vùng nào thì dọn vùng đó (boy-scout rule), có test bảo chứng.<br>• <strong>Ưu tiên theo rủi ro</strong> — dọn chỗ hay đổi/hay lỗi trước; chỗ ổn định ít đụng thì để yên.<br>• <strong>Đừng refactor to đùng không kèm test</strong> — rất dễ gây regression.<div class="tip"><b>Mẹo phỏng vấn:</b> thể hiện sự <strong>cân bằng</strong> giữa "ship kịp deadline" và "giữ code sạch" — đừng tỏ ra cực đoan về bên nào.</div>`},
 {d:"mid",q:"Khi bị chặn (blocked) hoặc bí, bạn làm gì?",a:`Cách bạn xử lý lúc kẹt nói nhiều về sự chuyên nghiệp:<br>• <strong>Tự gỡ có giới hạn thời gian</strong> — thử, đọc doc/log, tìm trong code (timebox ~30–60 phút) để không "đâm đầu vào tường" cả ngày.<br>• <strong>Hỏi đúng cách</strong> — nêu rõ bạn đang làm gì, đã thử gì, kết quả ra sao; câu hỏi gọn giúp người khác giúp nhanh.<br>• <strong>Báo sớm nếu bị chặn bởi người/việc khác</strong> (chờ API, chờ quyền truy cập) — đừng im lặng tới sát deadline.<br>• <strong>Làm song song</strong> việc khác trong lúc chờ nếu có thể.<div class="tip"><b>Thông điệp:</b> "tôi tự xử lý trong khả năng, nhưng không ngại hỏi và báo sớm để không trễ cả team" — đó là thái độ nhà tuyển dụng tìm.</div>`},
],
behav:[
 {d:"basic",q:"STAR là gì và dùng thế nào để trả lời câu hỏi hành vi?",a:`<strong>STAR</strong> là khung giúp trả lời các câu "Kể về lúc bạn…" cho mạch lạc, không lan man:<br>• <strong>S — Situation</strong>: bối cảnh ngắn gọn.<br>• <strong>T — Task</strong>: nhiệm vụ/mục tiêu của <em>bạn</em>.<br>• <strong>A — Action</strong>: <strong>bạn</strong> đã làm gì (phần quan trọng nhất — nói "tôi", đừng nói chung "chúng tôi").<br>• <strong>R — Result</strong>: kết quả, tốt nhất có <strong>số liệu</strong>.<div class="tip"><b>Mẹo:</b> chuẩn bị sẵn 3–4 "câu chuyện" thật từ CV (tool decode report MRD bạn tự xây, migrate OPUS, sở hữu module Accounting) rồi "lắp" linh hoạt vào nhiều câu hỏi khác nhau.</div>`},
 {d:"basic",q:'"Giới thiệu bản thân" (Tell me about yourself)?',a:`Công thức 3 bước, giữ ~60–90 giây:<br>• <strong>Hiện tại</strong> — vai trò + thế mạnh công nghệ.<br>• <strong>Kinh nghiệm nổi bật</strong> — dự án + thành tựu có số liệu.<br>• <strong>Vì sao hợp vị trí này.</strong><br><br>Gợi ý (bám CV): "Mình là <strong>full-stack engineer</strong>, mạnh <strong>Java/Spring Boot</strong> và <strong>React/TypeScript</strong>. Ở Cyberlogitec mình đang làm migration một hệ ERP logistics (CARIS) trong team 30+ người, <strong>sở hữu end-to-end module Accounting</strong> (A/P, A/R, Balance Sheet, Trial Balance…), và tự xây một tool AI decode định dạng report nội bộ giúp cả team giảm hơn 90% thời gian fix lỗi SQL báo cáo."<div class="tip"><b>Mẹo:</b> chọn lọc 2–3 điểm sáng hợp với JD đang ứng tuyển, đừng đọc lại toàn bộ CV.</div>`},
 {d:"mid",q:"Kể về dự án / thành tựu bạn tự hào nhất.",a:`Dùng <strong>STAR</strong>, chọn câu chuyện bạn <strong>đóng vai chính</strong>. Gợi ý từ CV — tool AI decode report-template bị obfuscate (bạn <strong>tự xây</strong>, cả team dùng):<br>• <strong>S</strong> — team không đọc được định dạng report độc quyền, mỗi lần fix lỗi SQL báo cáo rất mất thời gian.<br>• <strong>T</strong> — cần một cách để nhìn thấy và sửa được SQL bên trong report nhanh, an toàn.<br>• <strong>A</strong> — xây tool AI <strong>decode định dạng</strong> + <strong>diff</strong> + <strong>checksum chứng minh</strong> từng thay đổi.<br>• <strong>R</strong> — giảm <strong>hơn 90%</strong> thời gian định vị &amp; fix lỗi report; cả dev team dùng.<div class="tip"><b>Mẹo:</b> kết bằng <strong>con số</strong> và tác động tới <strong>người khác</strong> (cả team dùng) — đó là dấu hiệu của ownership.</div>`},
 {d:"mid",q:"Thử thách kỹ thuật khó nhất và cách bạn giải quyết?",a:`Chọn một ví dụ thật, trình bày theo <strong>STAR</strong>, nhấn vào <strong>cách phân tích vấn đề</strong> và <strong>kết quả đo được</strong>. Gợi ý mạnh từ CV: <strong>migrate các màn OPUS (Struts/iBatis)</strong> sang stack hiện đại (React 19 / TypeScript / Spring Boot 3 / Java 21 / MyBatis) trên kiến trúc <strong>multi-tenant</strong> (mỗi tenant một database) với <strong>Spring Modulith</strong> và phân quyền tới cấp nút (button-level RBAC).<br><br>Điểm nhấn: bạn <strong>dùng — và mở rộng</strong> bộ công cụ AI của team để port màn nhanh &amp; nhất quán (scaffold DTO, MyBatis mapper, REST endpoint từ SQL/VO cũ), <strong>so parity với hệ OPUS gốc</strong> để bắt lỗi trước release, và <strong>giao sớm hơn kế hoạch khoảng một tháng</strong>.<div class="tip"><b>Trung thực:</b> bộ tool porting là của team (đồng nghiệp xây) — bạn nói "dùng và mở rộng", còn tool decode report MRD mới là thứ bạn "tự xây".</div>`},
 {d:"basic",q:"Điểm mạnh / điểm yếu của bạn?",a:`• <strong>Điểm mạnh</strong> — gắn với <strong>bằng chứng</strong>: tự học nhanh, tinh thần <strong>ownership</strong> (sở hữu module Accounting end-to-end), làm được <strong>full-stack</strong> cả BE lẫn FE.<br>• <strong>Điểm yếu</strong> — chọn một điểm <strong>thật</strong> và kèm việc <strong>đang cải thiện</strong>: vd "đôi khi quá cầu toàn, ôm chi tiết; mình đang luyện ước lượng thời gian và biết điểm dừng để giao đúng hạn."<div class="tip"><b>Bẫy:</b> tránh "điểm yếu giả" sáo rỗng kiểu "em làm việc quá chăm" — nhà tuyển dụng nghe nhiều rồi, sẽ mất điểm.</div>`},
 {d:"mid",q:"Khi bất đồng với đồng đội, hoặc khi bị review gắt?",a:`Nguyên tắc: tranh luận về <strong>vấn đề</strong>, không phải về con người.<br>• <strong>Lắng nghe để hiểu lý do</strong> phía bên kia trước.<br>• <strong>Dựa vào dữ liệu &amp; tiêu chuẩn chung</strong> (convention, hiệu năng, bảo mật) thay vì cảm tính.<br>• <strong>Giữ thái độ tôn trọng</strong>, tách phản hồi về code khỏi cái tôi.<br>• Nếu vẫn chưa ngã ngũ, <strong>thử nghiệm nhỏ để lấy bằng chứng</strong>, hoặc nhờ senior/lead quyết — rồi theo quyết định chung.<div class="tip"><b>Thông điệp:</b> hướng về <strong>mục tiêu chung của sản phẩm</strong>, không phải "ai thắng ai". Khi bị review gắt, cảm ơn góp ý và hỏi "vì sao" để học, đừng phòng thủ.</div>`},
 {d:"basic",q:"Bạn học công nghệ mới thế nào? (CV: self-driven learning)",a:`Thể hiện bạn <strong>tự học được</strong> và học <strong>nhanh</strong>:<br>• Đọc <strong>tài liệu chính thức</strong> để nắm cốt lõi.<br>• Làm một <strong>project nhỏ</strong> thực hành ngay.<br>• Đọc <strong>code mẫu/source</strong> trong repo thật.<br>• <strong>Hỏi senior</strong> đúng chỗ và áp dụng vào việc thật.<div class="tip"><b>Mẹo:</b> kèm một ví dụ cụ thể — vd tự học nhanh <strong>MyBatis</strong>, <strong>TanStack Query</strong> hay <strong>Next.js App Router</strong> khi vào dự án — cụ thể luôn thuyết phục hơn nói chung chung.</div>`},
 {d:"mid",q:"Bạn xử lý áp lực / deadline gấp thế nào?",a:`Cho thấy bạn giữ cái đầu lạnh và minh bạch:<br>• <strong>Ưu tiên việc quan trọng trước</strong> — làm phần giá trị cao, cắt scope hợp lý thay vì ôm hết.<br>• <strong>Chia nhỏ</strong> để có tiến độ rõ, giao được phần chạy được sớm.<br>• <strong>Giao tiếp sớm</strong> — nếu nhìn thấy nguy cơ trễ, báo ngay kèm phương án, đừng im tới phút chót.<br>• <strong>Không hy sinh chất lượng cốt lõi</strong> (bỏ test phần rủi ro cao chỉ để nhanh).<div class="tip"><b>Ví dụ STAR (bám CV):</b> dự án migrate OPUS giao sớm ~1 tháng nhờ dùng &amp; mở rộng tooling AI để port nhanh và nhất quán — một minh chứng xử lý khối lượng lớn đúng hạn.</div>`},
 {d:"mid",q:"Một sai lầm bạn từng mắc và bài học rút ra?",a:`Nhà tuyển dụng muốn thấy bạn <strong>dám nhận trách nhiệm</strong> và <strong>biết rút kinh nghiệm</strong>, không phải người hoàn hảo.<br>• Chọn một lỗi <strong>thật nhưng không thảm họa</strong>.<br>• <strong>Nhận phần của mình</strong>, không đổ lỗi hoàn cảnh/người khác.<br>• Quan trọng nhất: nói <strong>bạn đã thay đổi gì</strong> để không tái phạm.<br><br>Gợi ý: "Có lần mình sửa một màn legacy mà chưa phủ hết edge case nên lọt một parity defect. Từ đó mình tạo thói quen <strong>viết characterization test trước khi sửa</strong> và <strong>so sánh kết quả với hệ cũ</strong> — và chính thói quen đó giúp mình bắt lỗi sớm ở các màn migrate sau."<div class="tip"><b>Công thức:</b> lỗi → tác động → cách khắc phục → <strong>thay đổi quy trình/thói quen</strong>.</div>`},
 {d:"basic",q:"Vì sao ứng tuyển vị trí này / muốn đổi việc?",a:`Dùng <strong>khung tích cực</strong>, hướng về phía trước:<br>• Tìm cơ hội <strong>phát triển</strong>, học công nghệ/domain mới.<br>• Muốn <strong>đóng góp nhiều hơn</strong>, hợp định hướng nghề nghiệp.<br>• Thể hiện bạn đã <strong>tìm hiểu về công ty</strong> và thấy phù hợp.<div class="tip"><b>Tuyệt đối không:</b> nói xấu công ty/sếp/đồng nghiệp cũ — dù lý do thật là gì, hãy diễn đạt theo hướng "tìm điều mình muốn tới", không phải "chạy khỏi điều mình ghét".</div>`},
 {d:"mid",q:"Bạn dùng AI trong công việc thế nào? (CV nhấn AI-assisted)",a:`Thông điệp cốt lõi: bạn <strong>kiểm soát chất lượng</strong>, không tin AI mù quáng.<br>• Dùng AI để <strong>tăng tốc</strong> — scaffold DTO/mapper/endpoint, sinh test, decode định dạng.<br>• Nhưng luôn <strong>review &amp; verify</strong> — đọc hiểu trước khi merge, dùng diff/checksum, <strong>so parity với hệ cũ</strong>.<br>• Với <strong>E2E Playwright</strong> (trong CV): test do AI sinh ra, còn bạn <strong>review, debug và làm "cứng" (harden)</strong> chúng trên app thật để giảm flaky.<div class="tip"><b>Điểm cộng:</b> bạn vừa là <strong>người tạo</strong> công cụ AI (tool decode report), vừa là <strong>người dùng có trách nhiệm</strong> — nhấn cả hai vai trò này.</div>`},
 {d:"basic",q:"Mục tiêu 3–5 năm tới / kỳ vọng lương?",a:`• <strong>Mục tiêu</strong> — lên mid/senior, vững hơn về <strong>thiết kế hệ thống &amp; kiến trúc</strong>, đủ sức <strong>dẫn dắt một mảng</strong> và mentor người mới. Gắn mục tiêu với giá trị mang lại cho công ty.<br>• <strong>Lương</strong> — nghiên cứu mặt bằng thị trường trước, đưa một <strong>khoảng hợp lý</strong>, thể hiện linh hoạt và gắn con số với <strong>năng lực &amp; đóng góp</strong> thay vì chỉ "em muốn X".<div class="tip"><b>Mẹo:</b> trả lời mục tiêu cho thấy bạn muốn <strong>gắn bó và phát triển</strong> cùng công ty, không phải "ghé tạm".</div>`},
 {d:"basic",q:"Bạn có câu hỏi ngược nào cho nhà tuyển dụng?",a:`<strong>Luôn chuẩn bị 2–3 câu</strong> — không hỏi gì dễ bị hiểu là thiếu quan tâm. Gợi ý:<br>• Quy trình <strong>review/release &amp; CI/CD</strong> của team như thế nào?<br>• <strong>Tech stack</strong> hiện tại và mức độ <strong>nợ kỹ thuật</strong>?<br>• <strong>Kỳ vọng</strong> với vị trí này trong 3–6 tháng đầu?<br>• Cơ hội <strong>mentorship / học hỏi</strong> và lộ trình phát triển?<br>• <strong>Văn hóa team</strong> và cách phối hợp làm việc?<div class="tip"><b>Mẹo:</b> hỏi dựa trên điều họ vừa nói trong buổi phỏng vấn cho thấy bạn thật sự lắng nghe và quan tâm nghiêm túc.</div>`},
],
};


/** highlight.js language candidates per category (for highlightAuto). */
export const LANG_SUBSET: Record<string, string[]> = {
  java: ["java"], oop: ["java"], spring: ["java"], security: ["java"],
  arch: ["java"], rest: ["java"], orm: ["java", "sql", "xml"], sql: ["sql"],
  react: ["javascript", "typescript"], frontend: ["javascript", "typescript"],
  ts: ["typescript"], git: ["bash"], docker: ["dockerfile", "bash", "yaml"],
  dsa: ["java"], test: ["java", "typescript"],
  websec: ["javascript", "sql", "java", "bash"], data: ["sql", "java", "bash", "yaml"],
  sysdesign: ["bash", "yaml", "java"], practice: ["bash", "yaml", "java"],
};

/** display label per highlight.js language id. */
export const LANG_NAME: Record<string, string> = {
  java: "Java", sql: "SQL", typescript: "TypeScript", javascript: "JavaScript",
  xml: "XML", bash: "Bash", shell: "Shell", dockerfile: "Dockerfile",
  yaml: "YAML", plaintext: "Code",
};

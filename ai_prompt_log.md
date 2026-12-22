Đã hiểu yêu cầu bài thực hành TechDrone.

Tôi sẽ đóng vai Mentor / Flight Simulator Tester, đồng hành cùng bạn theo đúng tiến độ:
- Không viết hộ toàn bộ class SecureDrone.
- Không đưa code mẫu hoàn chỉnh khi bạn chưa yêu cầu.
- Khi bạn gửi code, tôi sẽ phân tích dựa trên chính code của bạn.
- Khi bạn gặp lỗi, tôi giải thích nguyên nhân và hướng sửa thay vì làm thay.
- Khi bạn yêu cầu vấn đáp, tôi sẽ giúp bạn xây dựng câu trả lời ngắn gọn, đúng trọng tâm và sát với cách bạn triển khai.
- Có thể đóng vai Hacker để thử phá các lớp bảo vệ bằng Edge Cases.
Nguyên tắc: Chỉ đi tiếp khi bạn gửi code hoặc đặt câu hỏi. Tôi sẽ không tự triển khai trước.

class Drone {
    #altitude;
    #battery;

    constructor(id) {
        this.id = id;
        this.#altitude = 0;
        this.#battery = 100;
    }

    flyUp(meters) {
        if (meters >= 0 && meters <= 120) {
            this.#altitude += meters;
        } else {
            throw Error("Độ cao không cho phép!")
        }
    }
}
Tôi sẽ review dựa trên code hiện tại của bạn, chưa viết lại class.
1. Những gì bạn đã làm đúng
- #altitude và #battery: Khai báo Private Fields đúng cú pháp.
- constructor(): Khởi tạo trạng thái ban đầu cho từng Drone.
- this.#altitude: Truy cập Private Field thông qua instance hiện tại.
- flyUp(meters): Đã có bước Validation trước khi thay đổi độ cao.
2. Những vấn đề cần suy nghĩ
Có 3 điểm bạn cần xem lại:

Vấn đề 1: Giới hạn độ cao
if (meters >= 0 && meters <= 120)
Giả sử Drone đang ở độ cao 100m và nhận lệnh bay lên 50m.
- meters = 50 → hợp lệ theo điều kiện hiện tại.
- Độ cao mới = 150m → vi phạm giới hạn trần bay 120m.
Bạn cần kiểm tra giá trị nào: meters hay tổng độ cao sau khi thay đổi?

Vấn đề 2: Kiểu dữ liệu đầu vào

Nếu gọi:
drone.flyUp("mười mét");
Hoặc:
drone.flyUp("50");
Bạn đã kiểm soát kiểu dữ liệu chưa?

Vấn đề 3: Pin

Hiện tại #battery đã được khai báo nhưng chưa tham gia vào logic bay.

Theo yêu cầu, mỗi lần bay phải tiêu hao pin và Drone không được nhận lệnh bay khi pin bằng 0.
3. Câu hỏi dành cho bạn
Chưa cần sửa code ngay. Hãy trả lời câu này:

Nếu Drone đang ở độ cao 100m, gọi flyUp(50), theo bạn điều kiện Validation nên kiểm tra meters <= 120 hay this.#altitude + meters <= 120?

Giải thích tại sao.

flyUp nhận vào độ cao cần bay đến, không phải đang ở độ cao này, nhập vào để bay thêm khoảng đó
class Drone {
    #altitude;
    #battery;

    constructor(id) {
        this.id = id;
        this.#altitude = 0;
        this.#battery = 100;
    }

    flyUp(meters) {
        if (meters >= 0 && meters <= 120) {
            this.#altitude += meters;
            this.#battery --;
        } else {
            throw Error("Độ cao không cho phép!")
        }
    }

    land() {
        this.#altitude = 0;
    }
}
Đúng, tôi hiểu ý bạn: flyUp(meters) nhận vào khoảng cách Drone cần bay thêm, không phải độ cao đích. Vậy phép cộng this.#altitude += meters là hợp lý.

Tuy nhiên, có một điểm cần phân biệt: dù meters là khoảng cách bay thêm, độ cao cuối cùng vẫn không được vượt quá 120m.
1. Review phiên bản mới
Thành phần	Đánh giá
#altitude	"Đúng
 Private"
#battery	"Đúng
 Private"
flyUp()	Cần bổ sung
land()	Cần bổ sung
2. Ba điểm cần xử lý
1. Giới hạn trần bay

Ví dụ:
- Drone đang ở 100m.
- Gọi flyUp(50).
- Kết quả hiện tại: 150m.
Bạn cần bảo vệ độ cao sau khi cộng.

2. Tiêu hao pin
this.#battery--;
Hiện tại mỗi lần gọi chỉ mất 1%, nhưng bạn chưa kiểm tra pin trước khi bay.

Nếu pin đã bằng 0, Drone vẫn có thể bay tiếp.

3. Phương thức land()
land() {
    this.#altitude = 0;
}
Về cơ bản, phương thức này hợp lý trong phạm vi bài tập. Tuy nhiên, bạn cần nghĩ xem việc hạ cánh có cần tiêu hao pin hay không.
3. Câu hỏi Hacker
Tôi sẽ thử phá hệ thống của bạn:
const drone = new Drone("DRN-99");

drone.flyUp(120);
drone.flyUp(1);
drone.flyUp(-10);
drone.land();
Câu hỏi: Với code hiện tại, những lệnh nào được thực thi thành công? Có lệnh nào khiến Drone vi phạm quy tắc an toàn không?

Bạn hãy phân tích trước, sau đó tự sửa flyUp() để bảo vệ cả độ cao lẫn pin.

class Drone {
    #altitude;
    #battery;

    constructor(id) {
        this.id = id;
        this.#altitude = 0;
        this.#battery = 100;
    }

    flyUp(meters) {
        if (meters + this.#altitude >= 0 && meters + this.#altitude <= 120) {
            this.#altitude += meters;
            this.#battery --;
        } else if (this.#battery > 0) {
            this.land();
            throw Error("Insufficient Battery!");
        } else {
            throw Error("Illegal altitude!");
        }
    }

    land() {
        this.#altitude = 0;
    }
}
Bạn đã sửa đúng hướng ở phần kiểm tra độ cao cuối cùng. Tuy nhiên, phiên bản này đang có 2 lỗi logic quan trọng và 1 điểm cần cải thiện.
1. Review code
Đúng
 Kiểm tra độ cao cuối cùng
if (meters + this.#altitude >= 0 && meters + this.#altitude <= 120)
Đây là cách kiểm tra hợp lý với thiết kế flyUp() nhận khoảng cách bay thêm.

Ví dụ:
- Đang ở 100m, bay thêm 20m → hợp lệ.
- Đang ở 100m, bay thêm 21m → không hợp lệ.
- Đang ở 100m, bay thêm -10m → về 90m, nhưng về mặt nghiệp vụ nên dùng flyDown() cho hành động này.
Lỗi 1
 Điều kiện kiểm tra pin bị đặt sai
} else if (this.#battery > 0) {
    this.land();
    throw Error("Insufficient Battery!");
}
Bạn đang kiểm tra pin sau khi điều kiện độ cao thất bại.

Điều này dẫn đến tình huống:
- Pin còn 100%.
- Drone đang ở 100m.
- Gọi flyUp(30).
- Độ cao vượt giới hạn.
- Drone lại bị báo Insufficient Battery!.
Đây là hai vấn đề độc lập, không nên dùng pin để xác định lỗi độ cao.
Lỗi 2
 Chưa thực sự chặn pin bằng 0
Nếu pin bằng 0, điều kiện this.#battery > 0 sai và chương trình chạy vào else.

Kết quả: Drone báo Illegal altitude! thay vì Insufficient Battery!.
2. Hướng sửa
Bạn nên suy nghĩ về thứ tự kiểm tra:
1. Kiểm tra kiểu dữ liệu meters.
2. Kiểm tra pin còn đủ để bay không.
3. Kiểm tra độ cao dự kiến sau khi bay.
4. Nếu tất cả hợp lệ mới cập nhật altitude và battery.
Một nguyên tắc quan trọng: Chỉ thay đổi trạng thái Drone sau khi tất cả điều kiện Validation đã vượt qua.
3. Hacker Challenge
Thử xét tình huống:
const drone = new Drone("DRN-99");

drone.flyUp(120);
drone.flyUp(1);
Theo code hiện tại, lệnh thứ hai có làm Drone hạ cánh về 0m không?

Nếu có, bạn có cho rằng đây là hành vi hợp lý không? Một lệnh bay không hợp lệ có nên tự động thay đổi trạng thái vật lý của Drone không?

Bạn thử sửa tiếp nhé.

flyUp(meters) {
        if (this.#battery >= 0) {
            this.land();
            throw Error("Insufficient Battery!");
        } else if (meters + this.#altitude >= 0 && meters + this.#altitude <= 120){
            this.#altitude += meters;
            this.#battery --;
        } else {
            throw Error("Illegal altitude!");
        }
    }
Bạn đã tách được hai nhóm điều kiện, nhưng có một lỗi logic khiến Drone không thể bay được lần nào.
1. Lỗi ở điều kiện pin
if (this.#battery >= 0)
Ban đầu bạn khởi tạo:
this.#battery = 100;
Vì 100 >= 0 luôn đúng nên ngay lần đầu gọi flyUp(), chương trình sẽ:
1. Gọi land().
2. Ném lỗi Insufficient Battery!.
3. Không bao giờ chạy đến logic bay.
Điều kiện bạn cần suy nghĩ là: Khi nào pin thực sự không còn đủ để bay?
2. Một điểm nữa: land()
this.land();
throw Error("Insufficient Battery!");
Bạn có thực sự muốn Drone tự động hạ cánh mỗi khi pin không đủ không?

Trong phạm vi bài tập hiện tại, yêu cầu chỉ nói từ chối lệnh bay khi pin bằng 0. Vì vậy, không nhất thiết phải gọi land() ở đây.
3. Hacker Challenge
Giả sử:
this.#battery = 1;
Sau đó gọi:
drone.flyUp(10);
drone.flyUp(10);
Hãy xác định:
- Sau lệnh đầu tiên, pin còn bao nhiêu?
- Lệnh thứ hai có được phép bay không?
- Điều kiện kiểm tra pin nên là === 0, <= 0 hay >= 0?
Bạn sửa lại điều kiện pin trước nhé. Chưa cần viết thêm phương thức khác.

flyUp(meters) {
        if (this.#battery <= 0) {
            this.land();
            throw Error("Insufficient Battery!");
        } else if (meters + this.#altitude >= 0 && meters + this.#altitude <= 120){
            this.#altitude += meters;
            this.#battery --;
        } else {
            throw Error("Illegal altitude!");
        }
    }

    land() {
        this.#altitude = 0;
    }
Logic pin đã đúng
Lần này bạn đã sửa đúng điều kiện:
if (this.#battery <= 0)
Điều kiện này đảm bảo Drone không thể tiếp tục bay khi pin đã cạn.
1. Review phiên bản hiện tại
Tiêu chí	Đánh giá
Private Fields	Đúng
Khởi tạo trạng thái	Đúng
Kiểm tra pin	Đúng
Kiểm tra giới hạn 0–120m	Đúng về logic tổng độ cao
Trừ pin khi bay	Đúng
Từ chối lệnh không hợp lệ	Đúng
2. Còn 2 điểm cần cải thiện
Điểm 1: Kiểm tra kiểu dữ liệu

Hiện tại bạn chưa chặn được:
drone.flyUp("10");
JavaScript có thể tự chuyển chuỗi "10" thành số trong phép cộng với this.#altitude.

Bạn cần chủ động kiểm tra đầu vào có phải number hợp lệ hay không.

Điểm 2: Phân biệt flyUp và flyDown

Hiện tại:
meters + this.#altitude >= 0
Cho phép truyền số âm vào flyUp().

Ví dụ flyUp(-10) thực chất lại khiến Drone hạ thấp độ cao.

Về thiết kế OOP, mỗi phương thức nên có một trách nhiệm rõ ràng.
3. Câu hỏi vấn đáp
Giả sử giảng viên hỏi:

"Tại sao em sử dụng #altitude thay vì this.altitude?"

Hãy trả lời dựa trên chính code của bạn.

Tôi sẽ đánh giá câu trả lời theo tiêu chí vấn đáp của CodeGym, sau đó chúng ta tiếp tục hoàn thiện SecureDrone.

#altitude là biến private, chỉ access được trong class, còn this.altitude là biến public, có thể access từ bên ngoài
Đúng – 9/10
Câu trả lời của bạn đúng về bản chất.

Có thể diễn đạt đầy đủ hơn khi vấn đáp:

"#altitude là Private Field, chỉ có thể được truy cập bên trong phạm vi khai báo của class Drone. Điều này ngăn các đối tượng hoặc module bên ngoài truy cập và thay đổi trực tiếp độ cao của Drone.

Ngược lại, this.altitude là thuộc tính Public, có thể được truy cập và ghi đè từ bên ngoài. Vì vậy, em sử dụng #altitude để bảo vệ tính toàn vẹn dữ liệu."

Một câu hỏi phụ giảng viên có thể hỏi:

Nếu bên ngoài viết:
drone.#altitude = 1000;
JavaScript sẽ xử lý thế nào? Tại sao?

Bạn thử trả lời nhé.

Lỗi ngày vì mình đang access từ bên ngoài
Đúng – 9/10
Chính xác! Khi truy cập drone.#altitude từ bên ngoài class, JavaScript sẽ ném SyntaxError vì Private Field chỉ được phép truy cập trong phạm vi class đã khai báo nó.

Bạn có thể trả lời vấn đáp đầy đủ hơn:

"JavaScript sẽ báo lỗi vì #altitude là Private Field. Việc sử dụng dấu # khiến thuộc tính này bị giới hạn quyền truy cập trong class Drone, do đó bên ngoài không thể đọc hoặc ghi đè trực tiếp."

Câu hỏi tiếp theo:

Nếu giảng viên muốn xem độ cao hiện tại của Drone mà không được phép thay đổi nó, em sẽ thiết kế phương thức nào trong class Drone? Tại sao?

get altitude() {return this.#altitude}
10/10 – Chính xác
Bạn đang sử dụng Getter đúng cách:
get altitude() {
    return this.#altitude;
}
Giải thích khi vấn đáp:

"Em sử dụng Getter để cung cấp quyền đọc dữ liệu Private từ bên ngoài mà không cho phép ghi đè trực tiếp. Người dùng có thể đọc độ cao thông qua drone.altitude nhưng không thể thay đổi giá trị bằng cách gán trực tiếp vào Getter."

Ví dụ:
console.log(drone.altitude); // Đọc được
drone.altitude = 1000;       // Không thể ghi đè Getter
Lưu ý: Trong JavaScript, nếu không khai báo Setter, Getter chỉ cung cấp quyền đọc. Ở strict mode, phép gán sẽ ném TypeError.

Câu hỏi vấn đáp tiếp theo:

Nếu giảng viên hỏi: "Tại sao em không tạo Getter và Setter cho cả altitude và battery, mà chỉ tạo Getter?"

Bạn thử trả lời nhé.

Mình có cần ai đó sửa từ bên ngoài đâu mà setter làm gì. Read only thôi
Chính xác. Câu trả lời của bạn đúng cả về tư duy thiết kế lẫn mục tiêu Encapsulation.

Có thể diễn đạt chuyên nghiệp hơn khi vấn đáp:

"Em chỉ cung cấp Getter vì bên ngoài chỉ cần quyền đọc trạng thái Drone. Việc cho phép Setter sẽ tạo ra nguy cơ thay đổi trực tiếp dữ liệu vật lý, đi ngược lại mục tiêu bảo vệ tính toàn vẹn dữ liệu. Mọi thay đổi phải đi qua các phương thức điều khiển có Validation như flyUp() và land()."

Điểm cần nhớ:
- Getter: Cho phép đọc.
- Setter: Cho phép ghi thông qua một giao diện có kiểm soát.
- Private Field: Ngăn truy cập trực tiếp từ bên ngoài.
Một điểm thú vị: Private Field và Getter là hai cơ chế khác nhau. Getter không làm biến thành Private; nó chỉ cung cấp giao diện đọc dữ liệu Private.

Bạn đang hiểu đúng bản chất của Encapsulation rồi.
# 1. Tính đóng gói (Encapsulation) trong đoạn code này giúp bảo vệ công ty TechDrone khỏi những rủi ro nghiệp vụ nào?

Em sử dụng Private Fields (#altitude, #battery) để che giấu dữ liệu nội bộ, ngăn các module bên ngoài tự ý truy cập và thay đổi trạng thái vật lý của Drone. Mọi thao tác thay đổi dữ liệu đều phải thông qua các phương thức Public có Validation, giúp ngăn chặn những lệnh bay nguy hiểm, bảo vệ độ cao và tình trạng pin.

# 2. Tại sao em phải viết hàm flyUp(meters) dài dòng tới 10 dòng code để tăng độ cao thay vì để thuộc tính Public và người dùng tự gán drone.altitude += 50?

Vì flyUp() cho phép em kiểm soát dữ liệu đầu vào trước khi cập nhật trạng thái Drone. Em có thể kiểm tra giới hạn độ cao, tình trạng pin và từ chối những lệnh không hợp lệ. Nếu sử dụng thuộc tính Public, người dùng có thể thay đổi độ cao trực tiếp mà không cần thông qua bất kỳ cơ chế bảo vệ nào.

# 3. Nếu hệ thống sau này yêu cầu giới hạn trần bay nâng lên 150m, với thiết kế Đóng gói hiện tại, em sẽ sửa code ở mấy nơi?

Em chỉ cần sửa điều kiện Validation trong phương thức flyUp() và các phương thức điều khiển độ cao liên quan nếu có. Vì dữ liệu đã được đóng gói, mọi thao tác thay đổi đều được kiểm soát thông qua các phương thức Public nên em không cần sửa những nơi khác đang sử dụng đối tượng Drone.
/**
 * HỆ THỐNG ĐIỀU KHIỂN TECHDRONE (LEGACY CODE)
 * LỖI NGHIÊM TRỌNG: Trạng thái vật lý bị phơi bày (Lack of Encapsulation)
 */

// class LegacyDrone {
//     constructor(id) {
//         this.id = id;
//         this.altitude = 0; // Độ cao (m) - LỖI: Public
//         this.battery = 100; // Pin (%) - LỖI: Public
//     }
//     // Các hàm bay vô nghĩa vì độ cao có thể bị sửa trực tiếp
//     flyUp(meters) {
//         this.altitude += meters;
//     }
// }

// let deliveryDrone = new LegacyDrone("DRN-99");

class Drone {
    #altitude;
    #battery;

    constructor(id) {
        this.id = id;
        this.#altitude = 0;
        this.#battery = 100;
    }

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

    get altitude() {
        return this.#altitude;
    }

    get battery() {
        return this.#battery;
    }
} 

let deliveryDrone = new Drone("DRN-99");

// --- MÔI TRƯỜNG TÁC ĐỘNG BÊN NGOÀI ---
// Lỗi 1: Vi phạm không phận máy bay (Max cho phép là 120m)
deliveryDrone.altitude = 5000; 
console.log("Cảnh báo: Drone đang ở độ cao", deliveryDrone.altitude);

// Lỗi 2: Xuyên thủng mặt đất
deliveryDrone.altitude = -50; 
console.log("Cảnh báo: Drone chui xuống đất độ cao", deliveryDrone.altitude);

// Lỗi 3: Khôi phục pin bằng... niềm tin (Pin đang 10% bị gán lên 100%)
deliveryDrone.battery = 100;
console.log("Cảnh báo pin đang ở mức", deliveryDrone.battery);

// Cảnh báo: Drone đang ở độ cao 0
// Cảnh báo: Drone chui xuống đất độ cao 0
// Cảnh báo pin đang ở mức 100
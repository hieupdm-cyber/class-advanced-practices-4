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

    get altitude() {
        return this.#altitude;
    }

    get battery() {
        return this.#battery;
    }

    flyUp(meters) {
        if (typeof meters !== "number" || !Number.isFinite(meters) || meters <= 0) {
            throw Error("Invalid input!");
        }

        if (this.#battery <= 0) {
            throw Error("Insufficient Battery!");
        }

        if (this.#altitude + meters > 120) {
            throw Error("Illegal altitude!");
        }

        this.#altitude += meters;
        this.#battery--;
        console.log(`Drone flew up ${meters}m successfully.`);
    }

    flyDown(meters) {
        if (typeof meters !== "number" || !Number.isFinite(meters) || meters <= 0) {
            throw Error("Invalid input!");
        }

        if (this.#battery <= 0) {
            throw Error("Insufficient Battery!");
        }

        if (this.#altitude - meters < 0) {
            throw Error("Illegal altitude!");
        }

        this.#altitude -= meters;
        this.#battery--;
        console.log(`Drone flew down ${meters}m successfully.`);
    }

    land() {
        this.#altitude = 0;
        console.log("Drone has landed.");
    }

    getStatus() {
        return {
            id: this.id,
            altitude: this.#altitude,
            battery: this.#battery
        };
    }
}

// ===== FLIGHT CONTROLLER =====

const drone = new Drone("DRN-99");

console.log("Initial status:", drone.getStatus());

// Normal flight
try {
    drone.flyUp(50);
    drone.flyDown(20);
    console.log("Current status:", drone.getStatus());
} catch (error) {
    console.error(error.message);
}

// Hacker tests
console.log("\n===== HACKER TESTS =====");

// Test 1: Access private altitude
try {
    drone.altitude = 1000;
} catch (error) {
    console.log("Hack 1 blocked: Cannot access private field.");
}

// Test 2: Fly above maximum altitude
try {
    drone.flyUp(200);
} catch (error) {
    console.log("Hack 2 blocked:", error.message);
}

// Test 3: Invalid string input
try {
    drone.flyUp("mười mét");
} catch (error) {
    console.log("Hack 3 blocked:", error.message);
}

// Test 4: Numeric string
try {
    drone.flyUp("50");
} catch (error) {
    console.log("Hack 4 blocked:", error.message);
}

// Test 5: Negative altitude movement
try {
    drone.flyUp(-10);
} catch (error) {
    console.log("Hack 5 blocked:", error.message);
}

console.log("\nFinal status:", drone.getStatus());

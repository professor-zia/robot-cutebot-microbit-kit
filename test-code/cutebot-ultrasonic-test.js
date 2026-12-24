
/*
  Cutebot Ultrasonic Sensor Test
  Platform: BBC micro:bit
  Environment: Microsoft MakeCode
  Sensor: Cutebot HC-SR04 compatible ultrasonic sensor
  Extension: cutebot
  Tested: FZ, 2026-1224
*/

// Initialize serial communication
serial.redirectToUSB()
serial.setBaudRate(BaudRate.BaudRate115200)

// Display startup message
basic.showString("SONAR")

basic.forever(function () {

    // Read ultrasonic distance in centimeters
    let distance = cuteBot.ultrasonic(cuteBot.SonarUnit.Centimeters)

    // Check for valid distance reading
    if (distance > 0 && distance < 400) {

        // Display distance on LED matrix
        basic.showNumber(distance)

        // Send reading to USB serial monitor
        serial.writeLine(
            "Distance: " + distance + " cm"
        )

    } else {

        // No valid echo detected
        basic.showString("ERR")

        serial.writeLine("No valid echo detected")
    }

    // Measurement interval
    basic.pause(200)
})


/*
  Cutebot Ultrasonic Sensor Calibration
  Board: BBC micro:bit
  Platform: Microsoft MakeCode
  Sensor: Cutebot onboard ultrasonic sensor
  Serial output: 115200 baud
  Measurement interval: 200 ms
*/

// Initialize USB serial communication
serial.redirectToUSB()
serial.setBaudRate(BaudRate.BaudRate115200)

// Startup indicator
basic.showIcon(IconNames.Yes)
basic.pause(500)
basic.clearScreen()

// Continuous ultrasonic measurement
basic.forever(function () {

    // Read distance in centimeters
    let distance = cuteBot.ultrasonic(
        cuteBot.SonarUnit.Centimeters
    )

    // Obtain timestamp in milliseconds
    let elapsed = control.millis()

    // Output measurement to serial monitor
    if (distance > 0 && distance < 400) {

        serial.writeLine(
            "Time: " + elapsed +
            " ms, Distance: " + distance + " cm"
        )

    } else {

        serial.writeLine(
            "Time: " + elapsed +
            " ms, Distance: INVALID"
        )
    }

    // Wait before next measurement
    basic.pause(200)
})

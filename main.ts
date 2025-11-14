let f0 = 0
let f1 = 0
let f2 = 0

basic.showString("Ready")
speech.say("Ready")

basic.forever(function () {

    // Read flex sensors
    f0 = pins.analogReadPin(AnalogPin.P0)
    f1 = pins.analogReadPin(AnalogPin.P1)
    f2 = pins.analogReadPin(AnalogPin.P2)

    // ---- Adjust this if needed ----
    let bentThreshold = 700

    // Finger on P0
    if (f0 > bentThreshold) {
        basic.showString("P0 Bent")
        speech.say("Thumb bent")
        basic.pause(300)
    }

    // Finger on P1
    if (f1 > bentThreshold) {
        basic.showString("P1 Bent")
        speech.say("Index bent")
        basic.pause(300)
    }

    // Finger on P2
    if (f2 > bentThreshold) {
        basic.showString("P2 Bent")
        speech.say("Middle bent")
        basic.pause(300)
    }

})


input.onPinPressed(TouchPin.P0, function () {
    radio.sendNumber(2)
})
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        basic.showString("ORGÁNICOS ")
        pins.digitalWritePin(DigitalPin.P0, 1)
        basic.pause(5000)
        pins.digitalWritePin(DigitalPin.P0, 0)
    } else {
        if (receivedNumber == 2) {
            basic.showString("INORGÁNICOS ")
            pins.digitalWritePin(DigitalPin.P0, 1)
            basic.pause(5000)
            pins.digitalWritePin(DigitalPin.P0, 0)
        }
    }
})
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
radio.setGroup(5)

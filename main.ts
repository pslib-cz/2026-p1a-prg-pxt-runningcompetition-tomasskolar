radio.setFrequencyBand(67) //0-83
radio.setTransmitPower(5) //0-7 dBm
radio.setGroup(67); //0-255
type States = "ready" | "running" | "end"
let state: States = "ready"

let actualLight: number = 0;
let referenceLight: number = 0;
let tresholdLight: number = 30;
let endTime: number = 0;

for (let i = 1; i < 6; i += 1) {
    actualLight += input.lightLevel()
}
referenceLight = actualLight /= 5;

basic.forever(function () {
    actualLight = input.lightLevel();
    if (state === "running") {
        if (referenceLight - actualLight < tresholdLight) {

        }
    }
    radio.onReceivedString(function (receivedString: string) {
        if (receivedString === "running") {
            state = "running"
        }
    })
})
input.onButtonPressed(Button.A, function () {
    if (state === "running") {
        radio.sendString("end")
        state = "end"
    }
})
input.onButtonPressed(Button.B, function () {
    if (state === "end") {
        radio.sendString("ready")
        state = "ready"
    }
})
basic.forever(function () {
    actualLight = input.lightLevel();
    if (state === "running") {
        if (referenceLight - actualLight < tresholdLight) {
            radio.sendString("end")
            state = "end"
        }
    }
    radio.sendString("running")
})
radio.onReceivedNumber(function (receivedNumber: number) {
    receivedNumber = endTime
    basic.showNumber(endTime)
})

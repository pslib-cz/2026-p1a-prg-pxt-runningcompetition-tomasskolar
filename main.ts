radio.setFrequencyBand(67)
radio.setTransmitPower(5)
radio.setGroup(67)

type States = "ready" | "running" | "end"
let state: States = "ready"

let actualLight: number = 0
let referenceLight: number = 0
let tresholdLight: number = 30
let endTime: number = 0

for (let i = 0; i < 5; i++) {
    referenceLight += input.lightLevel()
    basic.pause(100)
}

referenceLight /= 5

radio.onReceivedString(function (receivedString: string) {
    if (receivedString === "running") {
        state = "running"
    }

    if (receivedString === "end") {
        state = "end"
    }

    if (receivedString === "ready") {
        state = "ready"
    }
})

basic.forever(function () {
    actualLight = input.lightLevel()

    if (state === "running") {
        if (referenceLight - actualLight > tresholdLight) {
            radio.sendString("end")
            state = "end"
        }
    }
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

radio.onReceivedNumber(function (receivedNumber: number) {
    endTime = receivedNumber
})
input.onButtonPressed(Button.AB, function() {
    if (state === "end") {
        basic.showNumber(endTime)
    }
})
radio.setFrequencyBand(67) //0-83
radio.setTransmitPower(5) //0-7 dBm
radio.setGroup(67); //0-255
type States = "ready" | "running" | "end"
let state: States = "ready"

let actualLight: number = 0;
let referenceLight: number = 0;
let tresholdLight: number = 30;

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




})
input.onButtonPressed(Button.A, function () {
    radio.sendValue("nahoda", randint(1, 9))
})
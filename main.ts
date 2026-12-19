input.onButtonPressed(Button.A, function () {
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Ode), music.PlaybackMode.InBackground)
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
})
input.onButtonPressed(Button.B, function () {
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Blues), music.PlaybackMode.InBackground)
    basic.showLeds(`
        # # # # #
        # . . . #
        # # . # #
        # . # . #
        # # # # #
        `)
})
input.onGesture(Gesture.Shake, function () {
    basic.showIcon(IconNames.Sad)
    basic.pause(5000)
    basic.showArrow(ArrowNames.SouthEast)
})
basic.showString("WITAJ IGOR !!!!")
basic.showIcon(IconNames.Happy)
basic.showNumber(2009)

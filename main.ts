controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite3 = sprites.create(assets.image`arrow`, SpriteKind.Player)
    mySprite3.follow(mySprite2)
})
info.onScore(10, function () {
    game.gameOver(true)
})
let mySprite3: Sprite = null
let mySprite2: Sprite = null
let mySprite = sprites.create(assets.image`slimetael`, SpriteKind.Player)
mySprite2 = sprites.create(assets.image`redslimeangry`, SpriteKind.Enemy)
mySprite3 = sprites.create(assets.image`arrow`, SpriteKind.Player)
sprites.destroy(mySprite3)
mySprite2.setVelocity(1, 1)
forever(function () {
    controller.moveSprite(mySprite)
    mySprite2.setPosition(randint(0, 300), randint(0, 10))
    mySprite2.follow(mySprite)
    pause(5000)
})
forever(function () {
    if (mySprite2.overlapsWith(mySprite)) {
        game.gameOver(false)
    }
    if (mySprite3.overlapsWith(mySprite2)) {
        sprites.destroy(mySprite2)
        info.changeScoreBy(1)
        mySprite2 = sprites.create(assets.image`redslimeangry`, SpriteKind.Enemy)
        mySprite2.setPosition(randint(0, 300), randint(0, 10))
        sprites.destroy(mySprite3)
    }
})

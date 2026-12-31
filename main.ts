namespace SpriteKind {
    export const Spike = SpriteKind.create()
    export const SolidBlock = SpriteKind.create()
    export const JumpPad = SpriteKind.create()
    export const ShipPortal = SpriteKind.create()
    export const CubePortal = SpriteKind.create()
    export const GoalWall = SpriteKind.create()
    export const ScoreOrb = SpriteKind.create()
}

// Game, Level & Skin Shop State
let inTitle = true
let currentLevel = 1
let maxLevels = 4
let attempt = 1
let shipMode = false
let scrollSpeed = -105
let levelStartTime = 0
let totalScore = 100
let selectedSkin = 0
let unlockedSkins = [true, false, false, false]
let skinNames = ["CYAN CUBE", "GOLD PRO", "CRIMSON DEMON", "MATRIX HACKER"]
let skinPrices = [0, 100, 200, 350]
let levelNames = ["", "LVL 1: STEREO NEON", "LVL 2: BACK ON TRACK", "LVL 3: POLARGEIST", "LVL 4: DEMON MODE"]
let levelBgColors = [8, 8, 10, 2, 15]
let levelSpeeds = [-105, -105, -118, -130, -142]
let levelRewards = [0, 150, 250, 400, 600]

// Neon Geometry Dash Arena Setup
scene.setBackgroundColor(8)
effects.starField.startScreenEffect()

// Ground Floor Bar (y = 108 to 120)
let floorImg = image.create(160, 14)
floorImg.fill(10)
floorImg.fillRect(0, 0, 160, 2, 1)
let floor = sprites.create(floorImg, SpriteKind.SolidBlock)
floor.setPosition(80, 114)
floor.z = 5

// 4 Unlockable Neon Cube Skins
let cubeSkins = [
    img`
        9 9 9 9 9 9 9 9 9 9 9 9
        9 6 6 6 6 6 6 6 6 6 6 9
        9 6 5 5 6 6 6 6 5 5 6 9
        9 6 5 5 6 6 6 6 5 5 6 9
        9 6 6 6 6 6 6 6 6 6 6 9
        9 6 6 6 6 6 6 6 6 6 6 9
        9 6 5 6 6 6 6 6 6 5 6 9
        9 6 5 5 5 5 5 5 5 5 6 9
        9 6 6 6 6 6 6 6 6 6 6 9
        9 9 9 9 9 9 9 9 9 9 9 9
    `,
    img`
        1 1 1 1 1 1 1 1 1 1 1 1
        1 5 5 5 5 5 5 5 5 5 5 1
        1 5 4 4 5 5 5 5 4 4 5 1
        1 5 2 2 5 5 5 5 2 2 5 1
        1 5 5 5 5 5 5 5 5 5 5 1
        1 5 5 5 4 4 4 4 5 5 5 1
        1 5 2 5 5 5 5 5 5 2 5 1
        1 5 2 2 2 2 2 2 2 2 5 1
        1 5 5 5 5 5 5 5 5 5 5 1
        1 1 1 1 1 1 1 1 1 1 1 1
    `,
    img`
        2 2 2 2 2 2 2 2 2 2 2 2
        2 f f f f f f f f f f 2
        2 f 5 5 f f f f 5 5 f 2
        2 f 2 2 f f f f 2 2 f 2
        2 f f f f f f f f f f 2
        2 f f 2 2 2 2 2 2 f f 2
        2 f 5 f f f f f f 5 f 2
        2 f 5 2 5 2 2 5 2 5 f 2
        2 f f f f f f f f f f 2
        2 2 2 2 2 2 2 2 2 2 2 2
    `,
    img`
        7 7 7 7 7 7 7 7 7 7 7 7
        7 f f f f f f f f f f 7
        7 f 7 7 f f f f 7 7 f 7
        7 f 1 1 f f f f 1 1 f 7
        7 f f f f 7 7 f f f f 7
        7 f 7 f f f f f f 7 f 7
        7 f 7 7 7 7 7 7 7 7 f 7
        7 f f 7 f 7 7 f 7 f f 7
        7 f f f f f f f f f f 7
        7 7 7 7 7 7 7 7 7 7 7 7
    `
]

let shipImg = img`
    . . . . 2 2 2 2 . . . .
    . . 2 2 9 9 9 9 2 2 . .
    2 2 9 9 1 1 1 1 9 9 2 2
    5 2 2 2 2 2 2 2 2 2 2 5
    . 5 2 2 5 5 5 5 2 2 5 .
    . . . 2 2 2 2 2 2 . . .
`

let spikeImg = img`
    . . . . . 1 1 . . . . .
    . . . . . 2 2 . . . . .
    . . . . 2 2 2 2 . . . .
    . . . . 2 f f 2 . . . .
    . . . 2 2 f f 2 2 . . .
    . . . 2 f f f f 2 . . .
    . . 2 2 f f f f 2 2 . .
    . . 2 f f f f f f 2 . .
    . 2 2 f f f f f f 2 2 .
    1 2 2 2 2 2 2 2 2 2 2 1
`

let blockImg = img`
    1 1 1 1 1 1 1 1 1 1 1 1
    1 9 9 9 9 9 9 9 9 9 9 1
    1 9 8 8 8 8 8 8 8 8 9 1
    1 9 8 9 9 9 9 9 9 8 9 1
    1 9 8 9 8 8 8 8 9 8 9 1
    1 9 8 9 8 8 8 8 9 8 9 1
    1 9 8 9 9 9 9 9 9 8 9 1
    1 9 8 8 8 8 8 8 8 8 9 1
    1 9 9 9 9 9 9 9 9 9 9 1
    1 1 1 1 1 1 1 1 1 1 1 1
`

let padImg = img`
    . . 1 1 1 1 1 1 . .
    . 5 5 5 5 5 5 5 5 .
    5 4 4 4 4 4 4 4 4 5
`

let orbImg = img`
    . . 5 5 5 . .
    . 5 1 1 1 5 .
    5 1 5 5 5 1 5
    5 1 5 1 5 1 5
    5 1 5 5 5 1 5
    . 5 1 1 1 5 .
    . . 5 5 5 . .
`

let shipPortalImg = img`
    . 3 3 3 3 .
    3 1 3 3 1 3
    3 1 3 3 1 3
    3 1 3 3 1 3
    3 1 3 3 1 3
    3 1 3 3 1 3
    3 1 3 3 1 3
    3 1 3 3 1 3
    . 3 3 3 3 .
`

let cubePortalImg = img`
    . 7 7 7 7 .
    7 1 7 7 1 7
    7 1 7 7 1 7
    7 1 7 7 1 7
    7 1 7 7 1 7
    7 1 7 7 1 7
    7 1 7 7 1 7
    7 1 7 7 1 7
    . 7 7 7 7 .
`

let player = sprites.create(cubeSkins[0], SpriteKind.Player)
player.z = 10
let helpBanner = sprites.create(image.create(1, 1), SpriteKind.GoalWall)
helpBanner.setPosition(80, 38)

function clearObstacles() {
    sprites.destroyAllSpritesOfKind(SpriteKind.Spike)
    sprites.destroyAllSpritesOfKind(SpriteKind.JumpPad)
    sprites.destroyAllSpritesOfKind(SpriteKind.ShipPortal)
    sprites.destroyAllSpritesOfKind(SpriteKind.CubePortal)
    sprites.destroyAllSpritesOfKind(SpriteKind.ScoreOrb)
    for (let g of sprites.allOfKind(SpriteKind.GoalWall)) {
        if (g != helpBanner) g.destroy()
    }
    for (let blk of sprites.allOfKind(SpriteKind.SolidBlock)) {
        if (blk != floor) blk.destroy()
    }
}

function showTitleMenu() {
    inTitle = true
    clearObstacles()
    scene.setBackgroundColor(8)

    player.setImage(cubeSkins[selectedSkin])
    player.setPosition(80, 78)
    player.vy = 0
    player.ay = 0
    info.setScore(totalScore)

    let status = unlockedSkins[selectedSkin] ? "EQUIPPED" : "COST: " + skinPrices[selectedSkin] + " PTS"
    helpBanner.sayText("A:PLAY LVL " + currentLevel + "  B:SKIN (" + skinNames[selectedSkin] + " - " + status + ")")
    player.sayText("HOLD A/UP = JUMP & FLY")
}

function spawnSpike(x: number, y: number) {
    let s = sprites.create(spikeImg, SpriteKind.Spike)
    s.setPosition(x, y)
    s.vx = scrollSpeed
}

function spawnBlock(x: number, y: number) {
    let b = sprites.create(blockImg, SpriteKind.SolidBlock)
    b.setPosition(x, y)
    b.vx = scrollSpeed
}

function spawnOrb(x: number, y: number) {
    let o = sprites.create(orbImg, SpriteKind.ScoreOrb)
    o.setPosition(x, y)
    o.vx = scrollSpeed
}

function spawnPad(x: number) {
    let p = sprites.create(padImg, SpriteKind.JumpPad)
    p.setPosition(x, 105)
    p.vx = scrollSpeed
}

function spawnShipPortal(x: number) {
    let sp = sprites.create(shipPortalImg, SpriteKind.ShipPortal)
    sp.setPosition(x, 88)
    sp.vx = scrollSpeed
}

function spawnCubePortal(x: number) {
    let cp = sprites.create(cubePortalImg, SpriteKind.CubePortal)
    cp.setPosition(x, 88)
    cp.vx = scrollSpeed
}

function spawnGoal(x: number) {
    let goalImg = image.create(12, 106)
    goalImg.fill(5)
    goalImg.fillRect(2, 0, 8, 106, 1)
    let goal = sprites.create(goalImg, SpriteKind.GoalWall)
    goal.setPosition(x, 54)
    goal.vx = scrollSpeed
}

function buildLevel() {
    inTitle = false
    helpBanner.sayText("")
    clearObstacles()

    scrollSpeed = levelSpeeds[currentLevel]
    scene.setBackgroundColor(levelBgColors[currentLevel])

    shipMode = false
    player.setImage(cubeSkins[selectedSkin])
    player.setPosition(34, 100)
    player.vy = 0
    player.ay = 520
    levelStartTime = game.runtime()
    info.setScore(totalScore)
    player.sayText(levelNames[currentLevel] + " (ATT " + attempt + ")", 1400)

    if (currentLevel == 1) {
        // --- LEVEL 1: STEREO NEON ---
        spawnSpike(145, 102)
        spawnOrb(145, 74)
        spawnSpike(240, 102)
        spawnSpike(252, 102)
        spawnOrb(246, 70)

        spawnBlock(340, 101)
        spawnBlock(352, 101)
        spawnSpike(364, 102)
        spawnBlock(405, 89)
        spawnBlock(417, 89)
        spawnOrb(411, 72)
        spawnSpike(429, 102)
        spawnBlock(470, 77)
        spawnBlock(482, 77)

        spawnPad(570)
        spawnSpike(595, 102)
        spawnSpike(607, 102)
        spawnSpike(619, 102)
        spawnOrb(607, 52)
        spawnBlock(655, 75)
        spawnBlock(667, 75)

        spawnShipPortal(770)
        spawnSpike(870, 102)
        spawnSpike(882, 102)
        spawnOrb(876, 58)
        spawnBlock(960, 34)
        spawnBlock(960, 46)
        spawnSpike(1050, 102)
        spawnSpike(1062, 102)
        spawnBlock(1140, 38)
        spawnBlock(1140, 50)

        spawnCubePortal(1240)
        spawnSpike(1340, 102)
        spawnSpike(1352, 102)
        spawnBlock(1420, 101)
        spawnSpike(1485, 102)
        spawnGoal(1600)

    } else if (currentLevel == 2) {
        // --- LEVEL 2: BACK ON TRACK (Double Pads & Higher Towers) ---
        spawnSpike(145, 102)
        spawnSpike(157, 102)
        spawnOrb(151, 70)

        spawnPad(240)
        spawnSpike(265, 102)
        spawnSpike(277, 102)
        spawnSpike(289, 102)
        spawnBlock(325, 75)
        spawnBlock(337, 75)
        spawnOrb(331, 56)

        spawnBlock(400, 63)
        spawnBlock(412, 63)
        spawnSpike(424, 102)
        spawnSpike(436, 102)
        spawnSpike(448, 102)

        spawnPad(525)
        spawnSpike(550, 102)
        spawnSpike(562, 102)
        spawnSpike(574, 102)
        spawnOrb(562, 50)

        spawnShipPortal(670)
        spawnBlock(765, 30)
        spawnBlock(765, 42)
        spawnBlock(765, 54)
        spawnSpike(850, 102)
        spawnSpike(862, 102)
        spawnSpike(874, 102)
        spawnOrb(862, 55)
        spawnBlock(955, 32)
        spawnBlock(955, 44)
        spawnBlock(955, 56)
        spawnSpike(1045, 102)
        spawnSpike(1057, 102)

        spawnCubePortal(1150)
        spawnBlock(1245, 101)
        spawnBlock(1257, 101)
        spawnSpike(1269, 102)
        spawnSpike(1281, 102)
        spawnBlock(1325, 89)
        spawnBlock(1337, 89)
        spawnOrb(1331, 70)
        spawnSpike(1410, 102)
        spawnSpike(1422, 102)
        spawnGoal(1540)

    } else if (currentLevel == 3) {
        // --- LEVEL 3: POLARGEIST RUSH (Fast Rhythm & Tight Gates) ---
        spawnSpike(145, 102)
        spawnSpike(157, 102)
        spawnBlock(225, 101)
        spawnSpike(237, 102)
        spawnSpike(249, 102)
        spawnBlock(295, 89)
        spawnOrb(295, 70)
        spawnSpike(307, 102)
        spawnSpike(319, 102)
        spawnBlock(365, 77)
        spawnOrb(365, 58)

        spawnPad(445)
        spawnSpike(470, 102)
        spawnSpike(482, 102)
        spawnSpike(494, 102)
        spawnBlock(535, 72)
        spawnBlock(547, 72)
        spawnPad(615)
        spawnSpike(640, 102)
        spawnSpike(652, 102)
        spawnSpike(664, 102)
        spawnOrb(652, 48)

        spawnShipPortal(755)
        spawnBlock(845, 28)
        spawnBlock(845, 40)
        spawnBlock(845, 52)
        spawnSpike(845, 102)
        spawnOrb(845, 78)

        spawnBlock(945, 32)
        spawnBlock(945, 44)
        spawnSpike(945, 102)
        spawnSpike(957, 102)

        spawnBlock(1055, 28)
        spawnBlock(1055, 40)
        spawnBlock(1055, 52)
        spawnSpike(1055, 102)
        spawnOrb(1055, 78)

        spawnCubePortal(1155)
        spawnSpike(1250, 102)
        spawnSpike(1262, 102)
        spawnSpike(1274, 102)
        spawnPad(1340)
        spawnSpike(1365, 102)
        spawnSpike(1377, 102)
        spawnSpike(1389, 102)
        spawnGoal(1510)

    } else {
        // --- LEVEL 4: DEMON MODE (Maximum Speed Gauntlet) ---
        spawnSpike(150, 102)
        spawnSpike(162, 102)
        spawnSpike(174, 102)
        spawnOrb(162, 68)

        spawnPad(250)
        spawnSpike(275, 102)
        spawnSpike(287, 102)
        spawnSpike(299, 102)
        spawnBlock(345, 72)
        spawnBlock(357, 72)
        spawnSpike(369, 102)
        spawnSpike(381, 102)
        spawnBlock(425, 60)
        spawnBlock(437, 60)
        spawnOrb(431, 42)

        spawnShipPortal(530)
        spawnBlock(625, 28)
        spawnBlock(625, 40)
        spawnBlock(625, 52)
        spawnSpike(625, 102)
        spawnSpike(637, 102)
        spawnOrb(631, 78)

        spawnBlock(735, 32)
        spawnBlock(735, 44)
        spawnBlock(735, 56)
        spawnSpike(735, 102)
        spawnSpike(747, 102)

        spawnBlock(845, 26)
        spawnBlock(845, 38)
        spawnBlock(845, 50)
        spawnSpike(845, 102)
        spawnOrb(845, 76)

        spawnCubePortal(945)
        spawnPad(1035)
        spawnSpike(1060, 102)
        spawnSpike(1072, 102)
        spawnSpike(1084, 102)
        spawnBlock(1130, 74)
        spawnSpike(1195, 102)
        spawnSpike(1207, 102)
        spawnSpike(1219, 102)
        spawnGoal(1350)
    }
}

function crashAndRestart() {
    let runBonus = Math.floor(((game.runtime() - levelStartTime) / 1000) * 5)
    totalScore += runBonus
    info.setScore(totalScore)

    player.startEffect(effects.disintegrate, 250)
    scene.cameraShake(4, 200)
    music.bigCrash.play()
    attempt += 1
    pause(350)
    buildLevel()
}

// Start on Interactive Controls & Skin Shop Screen
showTitleMenu()

// Button A: Start Run or Unlock Skin on Title Screen
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (inTitle) {
        if (!unlockedSkins[selectedSkin]) {
            let price = skinPrices[selectedSkin]
            if (totalScore >= price) {
                totalScore += -price
                unlockedSkins[selectedSkin] = true
                music.powerUp.play()
                showTitleMenu()
                return
            } else {
                music.zapped.play()
                player.sayText("NEED " + price + " SCORE!", 800)
                return
            }
        }
        attempt = 1
        buildLevel()
    }
})

// Button B: Cycle Neon Cube Skins on Title Screen
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (inTitle) {
        selectedSkin = (selectedSkin + 1) % 4
        music.knock.play()
        showTitleMenu()
    }
})

// Menu Button: Return to Skin Shop anytime
controller.menu.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!inTitle) {
        showTitleMenu()
    }
})

// Core Physics & Off-Screen Cleanup
game.onUpdate(function () {
    if (inTitle) return

    if (player.top < 8) {
        player.top = 8
        player.vy = 0
    }

    for (let s of sprites.allOfKind(SpriteKind.Spike)) {
        if (s.x < -20) s.destroy()
    }
    for (let o of sprites.allOfKind(SpriteKind.ScoreOrb)) {
        if (o.x < -20) o.destroy()
    }

    let onGround = false
    for (let blk of sprites.allOfKind(SpriteKind.SolidBlock)) {
        if (blk != floor && blk.x < -20) {
            blk.destroy()
            continue
        }
        if (player.overlapsWith(blk)) {
            if (player.vy >= 0 && player.bottom <= blk.top + 7) {
                player.bottom = blk.top
                player.vy = 0
                onGround = true
            } else if (blk != floor) {
                crashAndRestart()
                return
            }
        }
    }

    let pressingJump = controller.A.isPressed() || controller.up.isPressed()
    if (shipMode) {
        player.ay = 260
        if (pressingJump) {
            player.vy = Math.max(-135, player.vy - 19)
        }
    } else {
        player.ay = 520
        if (pressingJump && onGround) {
            player.vy = -195
            music.jumpUp.play()
        }
    }
})

// Collect Glowing Score Orbs (+25 Score Points)
sprites.onOverlap(SpriteKind.Player, SpriteKind.ScoreOrb, function (sprite, orb) {
    orb.destroy(effects.confetti, 150)
    totalScore += 25
    info.setScore(totalScore)
    music.baDing.play()
})

// Hit Spike -> Shatter & Restart Current Level
sprites.onOverlap(SpriteKind.Player, SpriteKind.Spike, function (sprite, spike) {
    crashAndRestart()
})

// Hit Yellow Jump Pad -> Super Launch
sprites.onOverlap(SpriteKind.Player, SpriteKind.JumpPad, function (sprite, pad) {
    player.vy = -255
    music.baDing.play()
    pad.startEffect(effects.confetti, 150)
})

// Enter Pink Ship Portal -> Switch to Flying Ship Mode
sprites.onOverlap(SpriteKind.Player, SpriteKind.ShipPortal, function (sprite, portal) {
    if (!shipMode) {
        shipMode = true
        player.setImage(shipImg)
        player.vy = -60
        music.powerUp.play()
        player.sayText("SHIP MODE! HOLD A/UP!", 900)
    }
})

// Enter Green Cube Portal -> Switch back to Cube Mode
sprites.onOverlap(SpriteKind.Player, SpriteKind.CubePortal, function (sprite, portal) {
    if (shipMode) {
        shipMode = false
        player.setImage(cubeSkins[selectedSkin])
        music.powerUp.play()
        player.sayText("CUBE MODE!", 800)
    }
})

// Reach 100% Finish Line -> Advance Automatically to Next Level!
sprites.onOverlap(SpriteKind.Player, SpriteKind.GoalWall, function (sprite, goal) {
    if (inTitle) return
    let reward = levelRewards[currentLevel]
    totalScore += reward
    info.setScore(totalScore)
    music.powerUp.play()

    if (currentLevel < maxLevels) {
        game.splash("LEVEL " + currentLevel + " COMPLETE! +" + reward + " PTS", "NEXT: " + levelNames[currentLevel + 1])
        currentLevel += 1
        attempt = 1
        buildLevel()
    } else {
        game.splash("ALL 4 LEVELS BEATEN! +" + reward + " PTS", "CHAMPION SCORE: " + totalScore)
        currentLevel = 1
        showTitleMenu()
    }
})
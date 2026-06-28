//Bai 1
function createCharacters() {
    let characters = [{ name: "Nguyen", level: 1, health: 200 }, { name: "Minh", level: 2, health: 400 }, { name: "Trang", level: 3, health: 1001 }];

    let characterPowerUp = characters.map(mang1 => ({
        name: mang1.name.toLocaleUpperCase(),
        level: mang1.level * 2,
        health: mang1.health * 3
    })
    );

    let possibleWiners = characters.filter(mang1 => mang1.health > 1000)

    console.log(characterPowerUp);
    console.log(possibleWiners);

}
createCharacters();

//Bai 2
function printLeaderboard(players) {
    players.sort((a, b) => b.score - a.score);
    return players;
}
players = [{ name: "Trang1", score: 100 }, { name: "Trang2", score: 200 }, { name: "Trang3", score: 300 }, { name: "Trang4", score: 400 }];
let newPlayers = printLeaderboard(players);
newPlayers.forEach(function (value, index) {
    if (index == 0) {
        console.log("Vàng -", newPlayers[0].name + " "+ "-" + " ",newPlayers[0].score + " " + "pts");
    }
    else if (index == 1) {
        console.log("Bạc -", newPlayers[1].name + " "+ "-" + " ",newPlayers[1].score + " " + "pts");
    }
    else if (index == 2) {
        console.log("Đồng -", newPlayers[2].name + " "+ "-" + " ",newPlayers[2].score + " " + "pts");
    }
    else {
        console.log(value.name + " "+ "-" + " ",value.score + " " + "pts");
    }
});



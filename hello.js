// Create hello.js that prints PlantPal is growing! and a numbered list of 3 plants using forEach. Run it with node hello.js

console.log("PlantPal is growing!");

const plants = ["Bamboo", "Chiloschista", "Calathea"];
plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Fern", moisture: 30 }, // This plant has enough moisture
  { name: "Peace Lily", moisture: 10 }, //This plant needs moisture
  { name: "Aloe Vera", moisture: 45 }, //This plant is moisture enough
];

function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));
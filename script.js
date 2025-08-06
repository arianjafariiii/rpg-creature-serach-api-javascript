const creaturesApi = "https://rpg-creature-api.freecodecamp.rocks/api/creatures";

const baseUrl = "https://rpg-creature-api.freecodecamp.rocks/api/creature"

const searchInput = document.getElementById("search-input");
const button = document.getElementById("search-button");

const crName = document.getElementById("creature-name");
const crId = document.getElementById("creature-id");
const crWeight = document.getElementById("weight");
const crHeight = document.getElementById("height");
const crTypes = document.getElementById("types");
const crAttack = document.getElementById("attack");
const crDefense = document.getElementById("defense");
const crSpecAttack = document.getElementById("special-attack");
const crSpecDefense = document.getElementById("special-defense");
const crSpeed = document.getElementById("speed");
const crHp = document.getElementById("hp");

const fetchInformation = async(url) => {
  try{
    const res = await fetch(url);
  const data = await res.json();
  console.log(data);
  return data;
  }catch(err){
    alert("Creature not found");
  }

}


const getInformationById = async(idOrName) => {
  const completeUrl = baseUrl.concat(`/${idOrName}`)
  console.log(completeUrl);
  const data = await fetchInformation(completeUrl);
  const{id, name, weight, height, stats, types} = data;
  

  crName.innerText = name;
  crId.innerText = id;
  crWeight.innerText = weight;
  crHeight.innerText = height;

  if(types){
    crTypes.innerHTML = types.map(el => {
      return `
        <span>${el.name.toUpperCase()}</span>
      `
    }).join("");
  }
  const statMap = {};

  stats.forEach(stat => {
    statMap[stat.name.toLowerCase()] = stat.base_stat;
  })

  crAttack.innerText = statMap.attack;
  crDefense.innerText = statMap.defense;
  crSpecAttack.innerText = statMap["special-attack"];
  crSpecDefense.innerText = statMap["special-defense"];
  crSpeed.innerText = statMap.speed;
  crHp.innerText = statMap.hp;
}

const showResult = async() => {
  const value = searchInput.value.trim();
  if (!value){
    alert("Enter something");
    return;
  }
  try{
     getInformationById(value);
  }catch(err){
      alert("Creature not found")
  } 
}

button.addEventListener("click", showResult);
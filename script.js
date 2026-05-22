let pets = []
function addPet(){
  const petName = prompt("Enter your pet name: ")
  const petAge = parseInt(prompt("Enter your pet age: "))
  const petType = prompt("Enter your pet type: ")
  const newPet = {
    name:petName,
    age:petAge,
    type:petType,
  }
  pets.push(newPet)
  alert(`${newPet.name} had been added! `)
  }


function viewPets(){
  let petList = "Pet adopted: \n"
  for (const pet of pets){
    const petAdopted = `- ${pet.name} (${pet.type}) - ${pet.age} years old \n`
    petList+=petAdopted
  }
  alert(petList)
}


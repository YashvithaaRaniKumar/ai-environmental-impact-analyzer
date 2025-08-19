// Daily Activity Impact
const form = document.getElementById('impactForm');
const carKm = document.getElementById('carKm');
const electricity = document.getElementById('electricity');
const plasticUse = document.getElementById('plasticUse');
const waterUse = document.getElementById('waterUse');
const resultDiv = document.getElementById('result');
const progressBar = document.getElementById('progressBar');
const tipsDiv = document.getElementById('tips');

form.addEventListener('submit', function(e){
  e.preventDefault();
  calculateImpact();
});

function calculateImpact(){
  let impactScore = (carKm.value * 0.21) + 
                    (electricity.value * 0.5) + 
                    (plasticUse.value * 0.3) + 
                    (waterUse.value * 0.05);

  let rating, tips = '';
  let color = '';

  if(impactScore < 20){
    rating = "Low";
    tips = "Great job! Keep maintaining eco-friendly habits.";
    progressBar.style.width = '25%';
    color = 'green';
  } else if(impactScore < 50){
    rating = "Medium";
    tips = "Moderate impact. Consider reducing car travel or plastic usage.";
    progressBar.style.width = '60%';
    color = 'orange';
  } else {
    rating = "High";
    tips = "High impact! Try to save electricity, reduce waste, and travel sustainably.";
    progressBar.style.width = '90%';
    color = 'red';
  }

  progressBar.style.backgroundColor = color;
  resultDiv.innerText = `Your environmental impact is: ${rating}`;
  tipsDiv.innerText = tips;
}

// Product Database (Curated List)
const products = [
  {
    name: "Plastic Bottle",
    impact: "High: Non-biodegradable, pollutes oceans, increases carbon footprint.",
    description: "A disposable bottle made of PET plastic used for beverages.",
    manufacturing: "Produced from petroleum; requires energy and emits greenhouse gases.",
    supplyChain: "Plastic pellets → Bottling factory → Distributed to stores."
  },
  {
    name: "Cotton T-Shirt",
    impact: "Medium: Large water usage, pesticides in cotton farming.",
    description: "A regular cotton T-shirt suitable for daily wear.",
    manufacturing: "Cotton harvested, spun into yarn, woven, dyed, and stitched.",
    supplyChain: "Cotton farms → Textile factories → Retail stores."
  },
  {
    name: "Laptop",
    impact: "Medium-High: Electronic waste, energy consumption.",
    description: "Portable computer for work, study, or entertainment.",
    manufacturing: "Components sourced globally; assembly consumes significant energy.",
    supplyChain: "Factories → Distribution → Retailers."
  },
  {
    name: "LED Bulb",
    impact: "Low: Energy efficient but contains small amount of harmful metals.",
    description: "Light-emitting diode bulb for energy-efficient lighting.",
    manufacturing: "Semiconductors manufactured, assembled, and packaged.",
    supplyChain: "Assembly → Packaging → Retail stores."
  }
];

// Product Impact Checker
const productInput = document.getElementById('productInput');
const checkProductBtn = document.getElementById('checkProductBtn');
const productImpactResult = document.getElementById('productImpactResult');
const productDescription = document.getElementById('productDescription');
const productManufacturing = document.getElementById('productManufacturing');
const productSupplyChain = document.getElementById('productSupplyChain');

checkProductBtn.addEventListener('click', function(){
  const input = productInput.value.toLowerCase();
  const found = products.find(p => p.name.toLowerCase() === input);

  if(found){
    productImpactResult.innerText = `Environmental Impact: ${found.impact}`;
    productDescription.innerText = `Description: ${found.description}`;
    productManufacturing.innerText = `Manufacturing Details: ${found.manufacturing}`;
    productSupplyChain.innerText = `Supply Chain Info: ${found.supplyChain}`;
    } else {
      productImpactResult.innerText = "Product not found. Try another one!";
      productDescription.innerText = "";
      productManufacturing.innerText = "";
      productSupplyChain.innerText = "";
    }
  });
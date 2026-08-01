let productList = [
  {
    name: "Sony PS5",
    bilde:
      "https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MMS_157113848?x=536&y=402&format=jpg&quality=80&sp=yes&strip=yes&trim&ex=536&ey=402&align=center&resizesource&unsharp=1.5x1+0.7+0.02&cox=0&coy=0&cdx=536&cdy=402",
    beskrivelse:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. In, cumque quos sed ex quo tempora voluptatibus ipsa architecto fugit officiis distinctio vitae odit possimus doloremque qui dolor, placeat nobis praesentium?",
    pris: 4500,
  },
  {
    name: "Sofa",
    bilde:
      "https://static.vecteezy.com/system/resources/previews/039/074/407/non_2x/ai-generated-stylish-interior-with-yellow-armchairs-wooden-furniture-and-a-chic-decorative-vase-free-photo.jpg",
    beskrivelse:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. In, cumque quos sed ex quo tempora voluptatibus ipsa architecto fugit officiis distinctio vitae odit possimus doloremque qui dolor, placeat nobis praesentium?",
    pris: 9500,
  },

  {
    name: "Chairs",
    bilde:
      "https://img.freepik.com/premium-photo/abstract-blur-defocused-luxury-shopping-mall-department-store-interior-background_1032986-150142.jpg",
    beskrivelse:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. In, cumque quos sed ex quo tempora voluptatibus ipsa architecto fugit officiis distinctio vitae odit possimus doloremque qui dolor, placeat nobis praesentium?",
    pris: 2500,
  },
  
 
];
const form = document.querySelector("#productForm");
const products = document.querySelector(".products");
const productDiv = document.querySelector(".product");
const delBtn = document.querySelector(".delete");
const buyBtn = document.querySelector(".buy");
const btn = document.querySelector(".btn");
const produktNavn = document.getElementById("produktNavn");
const produktBilde = document.getElementById("produktBilde");
const produktBeskriv = document.getElementById("produktBeskriv");
const produktPris = document.getElementById("produktPris");
const product = {};

const addToProducts = (list) => {
  let html = "";
  list.forEach((product) => {
    html = ` <div class="product">
    <i class="fa-regular fa-circle-xmark delete"></i>
          <img
            src=${product.bilde}
            alt=""
          />
          <h2>${product.name}</h2>
          <p>
            ${product.beskrivelse}
          </p>
          <div class="line1"></div>
          <div class="handle"><h2>${product.pris}<span>kr</span></h2>
          <i class="fa-solid fa-cart-shopping buy"></i></div>
          
        </div>`;
  });
  products.innerHTML += html;
};

document.addEventListener("DOMContentLoaded", () => {
  addToProducts(productList);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  productList.push({
    name: produktNavn.value,
    bilde: produktBilde.value,
    beskrivelse: produktBeskriv.value,
    pris: produktPris.value,
  });
  addToProducts(productList);
  form.reset();
});

products.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    const product = e.target.closest(".product");

    if (product) {
      product.remove();
    }
  }
});

const item = document.querySelector(".has-dropdown");
const trigger = item.querySelector("button");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const desktop = window.matchMedia("(min-width: 1081px)");

let closeTimer;
let openedByHover = false;

// Open or close the Fabrics drop-down
function setDropdown(open) {
  clearTimeout(closeTimer);
  item.classList.toggle("open", open);
  trigger.setAttribute("aria-expanded", open);
  if (!open) openedByHover = false;
}

// Mouse on a computer: open on hover
item.addEventListener("pointerenter", (event) => {
  if (event.pointerType !== "mouse" || !desktop.matches) return;
  clearTimeout(closeTimer);
  if (!item.classList.contains("open")) {
    setDropdown(true);
    openedByHover = true;
  }
});

// Wait a moment before closing, so the mouse can reach the menu
item.addEventListener("pointerleave", (event) => {
  if (event.pointerType !== "mouse" || !desktop.matches) return;
  closeTimer = setTimeout(() => setDropdown(false), 250);
});

// Click or tap: open and close
trigger.addEventListener("click", () => {
  if (openedByHover) {
    openedByHover = false; // the first click keeps it open
    return;
  }
  setDropdown(!item.classList.contains("open"));
});

// Close when clicking elsewhere or pressing Escape
document.addEventListener("click", (event) => {
  if (!item.contains(event.target)) setDropdown(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setDropdown(false);
});

// Close when keyboard focus leaves the drop-down
item.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !item.contains(event.relatedTarget))
    setDropdown(false);
});

// Phone menu button
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", open);
  if (!open) setDropdown(false);
});
// ---------- Fresh Ankara: change names, prices and photos here ----------
const products = [
  {
    name: "Royal Dots",
    price: "8,500",
    photo: "print1.jpg",
    pattern:
      "radial-gradient(circle,#c9a227 0 11px,#fff 12px 15px,transparent 16px) 0 0/48px 48px, #0b1f4b",
  },
  {
    name: "Sunset Stripe",
    price: "7,800",
    photo: "print2.jpg",
    pattern:
      "repeating-linear-gradient(45deg,#b03a48 0 16px,#f1dc93 16px 24px,#0b1f4b 24px 40px)",
  },
  {
    name: "Teal Waves",
    price: "9,200",
    photo: "print3.jpg",
    pattern:
      "radial-gradient(circle at 0 0,transparent 18px,#c9a227 19px 26px,transparent 27px) 0 0/40px 40px, #2f7d78",
  },
  {
    name: "Golden Check",
    price: "8,000",
    photo: "print4.jpg",
    pattern:
      "repeating-conic-gradient(#c9a227 0 25%,#0b1f4b 0 50%) 0 0/44px 44px",
  },
  {
    name: "Orange Bloom",
    price: "10,500",
    photo: "print5.jpg",
    pattern:
      "repeating-radial-gradient(circle,#d96c2c 0 7px,#fff3d6 7px 11px,#0b1f4b 11px 18px) 0 0/72px 72px",
  },
  {
    name: "Purple Line",
    price: "7,500",
    photo: "print6.jpg",
    pattern:
      "repeating-linear-gradient(90deg,#5b2a86 0 22px,#c9a227 22px 28px,#fff 28px 32px,#c9a227 32px 38px)",
  },
];

// The list is shown twice so the movement never has a gap
const track = document.querySelector(".shelf-track");
track.innerHTML = [...products, ...products]
  .map(
    (p) => `
  <article class="product">
    <div class="print" style="background: url('${p.photo}') center / cover, ${p.pattern}"></div>
    <div class="product-info">
      <h3>${p.name}</h3>
      <p class="price">₦${p.price}</p>
      <button class="add" type="button">Add to bag</button>
    </div>
  </article>`,
  )
  .join("");

// Count items in the bag at the top of the page
let bagCount = 0;
track.addEventListener("click", (event) => {
  if (!event.target.matches(".add")) return;
  bagCount += 1;
  document.querySelector(".bag").textContent = `Bag · ${bagCount}`;
});

// ---------- Lace: "Add to bag" buttons ----------
document.querySelector(".lace").addEventListener("click", (event) => {
  if (!event.target.matches(".add")) return;
  bagCount += 1;
  document.querySelector(".bag").textContent = `Bag · ${bagCount}`;
});

// ---------- Satin and silk: change fabrics, prices and photos here ----------
{
  const fabrics = [
    {
      name: "Satin-back crepe",
      price: 4500,
      yards: 3,
      photo: "satin-corporate.jpg",
      colours: ["#0f2a66", "#35569f", "#a9bbe8"],
      text: "Smooth with a quiet shine, so it looks smart at work.",
      uses: "Office blouses, pencil skirts, shift dresses",
    },
    {
      name: "Silk blend suiting",
      price: 9000,
      yards: 4,
      photo: "satin-senator.jpg",
      colours: ["#2b2f38", "#4a5160", "#9aa2b4"],
      text: "A suiting with body and a soft sheen. Keep shiny satin for lining or trim.",
      uses: "Dressy senator styles and jackets",
    },
    {
      name: "Duchess satin",
      price: 7000,
      yards: 6,
      photo: "satin-wedding.jpg",
      colours: ["#b9a77a", "#e6dabb", "#fffaf0"],
      text: "Firm and glossy, ideal for shaped gowns.",
      uses: "Bridal gowns and structured occasion dresses",
    },
    {
      name: "Silk charmeuse",
      price: 8500,
      yards: 4,
      photo: "satin-evening.jpg",
      colours: ["#6e1833", "#a63d5c", "#f0bfcd"],
      text: "Drapes closely and catches the light.",
      uses: "Evening dresses and dressy blouses",
    },
    {
      name: "Polyester satin",
      price: 2500,
      yards: 3,
      photo: "satin-night.jpg",
      colours: ["#1f5c50", "#4f9a89", "#cdeee4"],
      text: "Soft, shiny and easy on the pocket.",
      uses: "Nightwear, robes, bonnets and linings",
    },
  ];

  const section = document.querySelector("section.satin");
  const tabs = section.querySelectorAll(".satin-tabs button");
  const info = section.querySelector(".satin-info");
  const drape = section.querySelector(".drape");
  const naira = (number) => "₦" + number.toLocaleString("en-NG");
  let current = 0;
  let yards = fabrics[0].yards;
  let timer;

  function showTotal() {
    section.querySelector("output").textContent =
      yards + (yards === 1 ? " yard" : " yards");
    section.querySelector(".total").textContent = naira(
      yards * fabrics[current].price,
    );
  }

  function show(index) {
    current = index;
    const fabric = fabrics[index];
    yards = fabric.yards;
    tabs.forEach((tab, i) => {
      tab.classList.toggle("on", i === index);
      tab.setAttribute("aria-pressed", i === index);
    });
    section.querySelector(".satin-name").textContent = fabric.name;
    section.querySelector(".satin-text").textContent = fabric.text;
    section.querySelector(".satin-uses span").textContent = fabric.uses;
    section.querySelector(".satin-price span").textContent = naira(
      fabric.price,
    );
    ["--a", "--b", "--c"].forEach((key, i) =>
      drape.style.setProperty(key, fabric.colours[i]),
    );
    drape.style.setProperty("--photo", `url("${fabric.photo}")`);
    info.classList.remove("change");
    void info.offsetWidth; // restarts the slide-in
    info.classList.add("change");
    showTotal();
  }

  // Changes by itself until the shopper touches the section
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    timer = setInterval(() => show((current + 1) % fabrics.length), 5000);
  }
  ["pointerdown", "keydown"].forEach((type) =>
    section.addEventListener(type, () => clearInterval(timer)),
  );

  tabs.forEach((tab, i) => tab.addEventListener("click", () => show(i)));
  section.querySelector(".minus").addEventListener("click", () => {
    yards = Math.max(1, yards - 1);
    showTotal();
  });
  section.querySelector(".plus").addEventListener("click", () => {
    yards += 1;
    showTotal();
  });
  section.querySelector(".satin-add").addEventListener("click", () => {
    bagCount += 1;
    document.querySelector(".bag").textContent = `Bag · ${bagCount}`;
  });
  show(0);
}

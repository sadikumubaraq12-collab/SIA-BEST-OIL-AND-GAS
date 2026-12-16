
const waPhone = "2348038221694";

const productButtons = {
  orderRefill: "Hello SIA Best Oil and Gas! I would like to order a Gas Refill.",
  orderCylinders: "Hello SIA Best Oil and Gas! I would like to inquire about buying a Gas Cylinder.",
  orderCookers: "Hello SIA Best Oil and Gas! I would like to inquire about your Gas Cookers.",
  orderBurners: "Hello SIA Best Oil and Gas! I would like to inquire about your Gas Burners.",
  orderHoses: "Hello SIA Best Oil and Gas! I would like to order a Gas Hose & Regulator.",
  orderUtensils: "Hello SIA Best Oil and Gas! I would like to inquire about your Kitchen Utensils."
};

Object.entries(productButtons).forEach(([buttonId, message]) => {
  const btn = document.getElementById(buttonId);
  if (btn) {
    btn.addEventListener("click", () => {
      const url = `https://wa.me/${waPhone}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank");
    });
  }
});
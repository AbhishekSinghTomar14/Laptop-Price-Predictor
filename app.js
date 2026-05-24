const windowsProcessors = [
    { value: "AMD Ryzen 5", text: "AMD Ryzen 5" },
    { value: "Intel i3",    text: "Intel i3" },
    { value: "Intel i5",    text: "Intel i5" },
    { value: "Intel i7",    text: "Intel i7" }
];

const appleProcessors = [
    { value: "M1", text: "M1" },
    { value: "M2", text: "M2" },
    { value: "M3", text: "M3" },
    { value: "M4", text: "M4" }
];

function changeProcessor() {
    const brand = document.getElementById("brand").value;
    const processorSelect = document.getElementById("processor");

    // Clear existing options
    processorSelect.innerHTML = "";

    const options = brand === "Apple" ? appleProcessors : windowsProcessors;

    options.forEach(opt => {
        const el = document.createElement("option");
        el.value = opt.value;
        el.textContent = opt.text;
        processorSelect.appendChild(el);
    });
}

function predictPrice() {
    const ram       = parseInt(document.getElementById("ram").value);
    const ssd       = parseInt(document.getElementById("ssd").value);
    const brand     = document.getElementById("brand").value;
    const processor = document.getElementById("processor").value;

    const intercept      = 28196.128;
    const ramCoeff       = 239.142;
    const ssdCoeff       = 8.587;
    const brandCoeff     = getBrandCoeff(brand);
    const processorCoeff = getProcessorCoeff(processor);

    const predictedPrice = intercept + (ram * ramCoeff) + (ssd * ssdCoeff) + brandCoeff + processorCoeff;

    document.getElementById("predictedPrice").textContent = "Rs. " + predictedPrice.toFixed(2);
}

function getBrandCoeff(brand) {
    switch (brand) {
        case "Asus":   return -3117.661;
        case "Dell":   return -2054.485;
        case "HP":     return -1925.683;
        case "Lenovo": return -1961.304;
        case "Apple":  return 40000.000;  // ✅ Apple premium added
        default:       return 0;
    }
}

function getProcessorCoeff(processor) {
    switch (processor) {
        case "AMD Ryzen 5": return 2511.349;
        case "Intel i3":    return -1765.940;
        case "Intel i5":    return 5446.647;
        case "Intel i7":    return 23057.631;
        case "M1":          return 13000.000;  // ~₹85,000
        case "M2":          return 28000.000;  // ~₹1,00,000
        case "M3":          return 74000.000;  // ~₹1,50,000
        case "M4":          return 104000.000; // ~₹1,80,000
        default:            return 0;
    }
}
// Replace these demo values with the salon's verified business details before launch.
export const salonConfig = {
  name: "Ajay Unisex Salon",
  city: "Nagpur",
  whatsappNumber: "7345147865", // country code + number, digits only
  phoneDisplay: "+91 7345147865 / 07122540421", // replace with the salon phone number
  phoneLink: "+917345147865",
  address: "Temple Bazar Road,Sita Buldi, Nagpur, Maharashtra, India",
  mapsQuery: "Ajay Unisex Salon, Nagpur, Maharashtra",
  // instagram: "https://www.instagram.com/",
  openingHours: [
    ["Monday – Sunday", "10:00 AM – 9:00 PM"]
  ]
};

export function whatsappUrl(message) {
  return `https://wa.me/${salonConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
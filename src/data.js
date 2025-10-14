const products = [
  // Electronics (4+)
  { id: 1, name: "Laptop ASUS ROG", price: 8500000, image: "https://images.unsplash.com/random?query=laptop,electronics&w=400&h=300", category: "Electronics" },
  { id: 2, name: "Monitor Samsung 27\"", price: 3200000, image: "https://images.unsplash.com/random?query=monitor,electronics&w=400&h=300", category: "Electronics" },
  { id: 3, name: "Smartphone Samsung Galaxy", price: 5500000, image: "https://images.unsplash.com/random?query=smartphone,electronics&w=400&h=300", category: "Electronics" },
  { id: 4, name: "Tablet iPad Pro", price: 12000000, image: "https://images.unsplash.com/random?query=tablet,electronics&w=400&h=300", category: "Electronics" },
  { id: 16, name: "Desktop PC Intel Core i7", price: 9500000, image: "https://images.unsplash.com/random?query=desktop,electronics&w=400&h=300", category: "Electronics" },
  { id: 17, name: "Smart TV LG 55\"", price: 8000000, image: "https://images.unsplash.com/random?query=tv,electronics&w=400&h=300", category: "Electronics" },

  // Audio (4+)
  { id: 5, name: "Headphone JBL T600", price: 1200000, image: "https://images.unsplash.com/random?query=headphones,audio&w=400&h=300", category: "Audio" },
  { id: 6, name: "Speaker Sony XB80", price: 1800000, image: "https://images.unsplash.com/random?query=speaker,audio&w=400&h=300", category: "Audio" },
  { id: 18, name: "Wireless Earbuds Bose", price: 2500000, image: "https://images.unsplash.com/random?query=earbuds,audio&w=400&h=300", category: "Audio" },
  { id: 19, name: "Soundbar Samsung HW-K360", price: 2200000, image: "https://images.unsplash.com/random?query=soundbar,audio&w=400&h=300", category: "Audio" },
  { id: 20, name: "Microphone Shure SM7B", price: 5000000, image: "https://images.unsplash.com/random?query=microphone,audio&w=400&h=300", category: "Audio" },

  // Accessories (4+)
  { id: 7, name: "Keyboard Razer BlackWidow", price: 750000, image: "https://images.unsplash.com/random?query=keyboard,accessories&w=400&h=300", category: "Accessories" },
  { id: 8, name: "Mouse Logitech G305", price: 450000, image: "https://images.unsplash.com/random?query=mouse,accessories&w=400&h=300", category: "Accessories" },
  { id: 9, name: "Webcam Logitech C920", price: 600000, image: "https://images.unsplash.com/random?query=webcam,accessories&w=400&h=300", category: "Accessories" },
  { id: 21, name: "Mouse Pad SteelSeries", price: 200000, image: "https://images.unsplash.com/random?query=mousepad,accessories&w=400&h=300", category: "Accessories" },
  { id: 22, name: "USB Hub Anker", price: 350000, image: "https://images.unsplash.com/random?query=usbhub,accessories&w=400&h=300", category: "Accessories" },

  // Storage (4+)
  { id: 10, name: "SSD Samsung 1TB", price: 1500000, image: "https://images.unsplash.com/random?query=ssd,storage&w=400&h=300", category: "Storage" },
  { id: 23, name: "HDD Seagate 2TB", price: 800000, image: "https://images.unsplash.com/random?query=hdd,storage&w=400&h=300", category: "Storage" },
  { id: 24, name: "External SSD WD 500GB", price: 1200000, image: "https://images.unsplash.com/random?query=externalssd,storage&w=400&h=300", category: "Storage" },
  { id: 25, name: "USB Flash Drive 64GB", price: 150000, image: "https://images.unsplash.com/random?query=usbflash,storage&w=400&h=300", category: "Storage" },
  { id: 26, name: "NAS Synology 2-Bay", price: 4000000, image: "https://images.unsplash.com/random?query=nas,storage&w=400&h=300", category: "Storage" },

  // Networking (4+)
  { id: 11, name: "Router TP-Link Archer", price: 800000, image: "https://images.unsplash.com/random?query=router,networking&w=400&h=300", category: "Networking" },
  { id: 27, name: "WiFi Extender Netgear", price: 500000, image: "https://images.unsplash.com/random?query=wifi,networking&w=400&h=300", category: "Networking" },
  { id: 28, name: "Ethernet Cable Cat6 10m", price: 100000, image: "https://images.unsplash.com/random?query=ethernet,networking&w=400&h=300", category: "Networking" },
  { id: 29, name: "Network Switch 8-Port", price: 600000, image: "https://images.unsplash.com/random?query=switch,networking&w=400&h=300", category: "Networking" },
  { id: 30, name: "Modem Huawei", price: 700000, image: "https://images.unsplash.com/random?query=modem,networking&w=400&h=300", category: "Networking" },

  // Peripherals (4+)
  { id: 12, name: "Printer Epson L3150", price: 2500000, image: "https://images.unsplash.com/random?query=printer,peripherals&w=400&h=300", category: "Peripherals" },
  { id: 31, name: "Scanner Canon CanoScan", price: 1500000, image: "https://images.unsplash.com/random?query=scanner,peripherals&w=400&h=300", category: "Peripherals" },
  { id: 32, name: "Projector Epson EB-S41", price: 3500000, image: "https://images.unsplash.com/random?query=projector,peripherals&w=400&h=300", category: "Peripherals" },
  { id: 33, name: "Graphics Tablet Wacom", price: 2000000, image: "https://images.unsplash.com/random?query=tablet,peripherals&w=400&h=300", category: "Peripherals" },
  { id: 34, name: "External DVD Drive", price: 300000, image: "https://images.unsplash.com/random?query=dvd,peripherals&w=400&h=300", category: "Peripherals" },

  // Furniture (4+)
  { id: 13, name: "Gaming Chair Secretlab", price: 5000000, image: "https://images.unsplash.com/random?query=gamingchair,furniture&w=400&h=300", category: "Furniture" },
  { id: 35, name: "Desk Lamp LED", price: 250000, image: "https://images.unsplash.com/random?query=desk,furniture&w=400&h=300", category: "Furniture" },
  { id: 36, name: "Standing Desk Adjustable", price: 3000000, image: "https://images.unsplash.com/random?query=standingdesk,furniture&w=400&h=300", category: "Furniture" },
  { id: 37, name: "Office Chair Ergonomic", price: 1500000, image: "https://images.unsplash.com/random?query=officechair,furniture&w=400&h=300", category: "Furniture" },
  { id: 38, name: "Bookshelf Wooden", price: 800000, image: "https://images.unsplash.com/random?query=bookshelf,furniture&w=400&h=300", category: "Furniture" },

  // Gaming (4+)
  { id: 14, name: "VR Headset Oculus Quest", price: 7000000, image: "https://images.unsplash.com/random?query=vr,gaming&w=400&h=300", category: "Gaming" },
  { id: 39, name: "Gaming Mouse Razer DeathAdder", price: 600000, image: "https://images.unsplash.com/random?query=gamingmouse,gaming&w=400&h=300", category: "Gaming" },
  { id: 40, name: "Gaming Keyboard Corsair", price: 1000000, image: "https://images.unsplash.com/random?query=gamingkeyboard,gaming&w=400&h=300", category: "Gaming" },
  { id: 41, name: "Gaming Monitor 144Hz", price: 4000000, image: "https://images.unsplash.com/random?query=gamingmonitor,gaming&w=400&h=300", category: "Gaming" },
  { id: 42, name: "Console PlayStation 5", price: 8000000, image: "https://images.unsplash.com/random?query=playstation,gaming&w=400&h=300", category: "Gaming" },

  // Wearables (4+)
  { id: 15, name: "Smartwatch Apple Watch", price: 6000000, image: "https://images.unsplash.com/random?query=smartwatch,wearables&w=400&h=300", category: "Wearables" },
  { id: 43, name: "Fitness Tracker Fitbit", price: 1500000, image: "https://images.unsplash.com/random?query=fitnesstracker,wearables&w=400&h=300", category: "Wearables" },
  { id: 44, name: "Wireless Earbuds Samsung", price: 1200000, image: "https://images.unsplash.com/random?query=wirelessearbuds,wearables&w=400&h=300", category: "Wearables" },
  { id: 45, name: "Smart Glasses Ray-Ban", price: 5000000, image: "https://images.unsplash.com/random?query=smartglasses,wearables&w=400&h=300", category: "Wearables" },
  { id: 46, name: "Bluetooth Headset Jabra", price: 800000, image: "https://images.unsplash.com/random?query=bluetoothheadset,wearables&w=400&h=300", category: "Wearables" },
];

export default products;

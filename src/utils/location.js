// 📍 STORE
export const STORE_NODE = "ISBT Dehradun";

export const GRAPH = {
  // ===== 🚉 ISBT BASE & EXIT LOOP =====
  "ISBT Dehradun": {
    coords: { lat: 30.2879, lng: 77.9981 },
    connected_to: ["ISBT_Service_Lane"]
  },
  "ISBT_Service_Lane": {
    coords: { lat: 30.2885, lng: 77.9995 },
    connected_to: ["ISBT Dehradun", "ISBT_Exit_Curve"]
  },
  "ISBT_Exit_Curve": {
    coords: { lat: 30.2865, lng: 77.9978 },
    connected_to: ["ISBT_Service_Lane", "Shimla Bypass Chowk"]
  },
  "Shimla Bypass Chowk": {
    coords: { lat: 30.2852, lng: 77.9975 },
    connected_to: ["ISBT_Exit_Curve", "Saharanpur_Rd_SMR_1", "Turner_Rd_Entry", "Majra_Main_Road"]
  },

  // ===== 🛣️ TURNER ROAD & BACK-LANE NETWORK =====
  "Turner_Rd_Entry": {
    coords: { lat: 30.2812, lng: 77.9958 },
    connected_to: ["Shimla Bypass Chowk", "Turner_Lane_21_Start", "Air_Force_Perimeter_1"]
  },
  "Turner_Lane_21_Start": {
    coords: { lat: 30.2790, lng: 77.9980 },
    connected_to: ["Turner_Rd_Entry", "Lane_21_Inner_Curve"]
  },
  "Lane_21_Inner_Curve": {
    coords: { lat: 30.2765, lng: 77.9992 },
    connected_to: ["Turner_Lane_21_Start", "Subhash Nagar"]
  },
  "Air_Force_Perimeter_1": {
    coords: { lat: 30.2780, lng: 78.0020 },
    connected_to: ["Turner_Rd_Entry", "Air_Force_Perimeter_2"]
  },
  "Air_Force_Perimeter_2": {
    coords: { lat: 30.2740, lng: 78.0055 },
    connected_to: ["Air_Force_Perimeter_1", "Gheel_Backroad_Entry"]
  },
  "Gheel_Backroad_Entry": {
    coords: { lat: 30.2715, lng: 78.0030 },
    connected_to: ["Air_Force_Perimeter_2", "Gheel_Curve_SMR"]
  },
  "Gheel_Curve_SMR": {
    coords: { lat: 30.2695, lng: 77.9995 },
    connected_to: ["Gheel_Backroad_Entry", "Buddha_Lane_SMR_2", "Bell Road T-Point"]
  },

  // ===== 🎓 GRAPHIC ERA ROUTES =====
  "Saharanpur_Rd_SMR_1": {
    coords: { lat: 30.2835, lng: 77.9970 },
    connected_to: ["Shimla Bypass Chowk", "Subhash Nagar Entry"]
  },
  "Subhash Nagar Entry": {
    coords: { lat: 30.2785, lng: 77.9955 },
    connected_to: ["Saharanpur_Rd_SMR_1", "Subhash Nagar"]
  },
  "Subhash Nagar": {
    coords: { lat: 30.2745, lng: 77.9940 },
    connected_to: ["Subhash Nagar Entry", "Clement_Town_Curve_A", "Buddha_Route_Start", "Lane_21_Inner_Curve", "Ballupur_Route_Link"]
  },
  "Clement_Town_Curve_A": {
    coords: { lat: 30.2730, lng: 77.9945 },
    connected_to: ["Subhash Nagar", "Clement_Town_Curve_B"]
  },
  "Clement_Town_Curve_B": {
    coords: { lat: 30.2720, lng: 77.9958 },
    connected_to: ["Clement_Town_Curve_A", "Bell Road T-Point"]
  },
  "Bell Road T-Point": {
    coords: { lat: 30.2710, lng: 77.9965 },
    connected_to: ["Clement_Town_Curve_B", "Bell_Road_Curve_Final", "Gheel_Curve_SMR"]
  },
  "Bell_Road_Curve_Final": {
    coords: { lat: 30.2692, lng: 77.9948 },
    connected_to: ["Bell Road T-Point", "Graphic Era (GEU)"]
  },
  "Graphic Era (GEU)": {
    coords: { lat: 30.2685, lng: 77.9937 },
    connected_to: ["Bell_Road_Curve_Final"]
  },

  // ===== 🔔 CLOCK TOWER ROUTES (North Dehradun) =====

  // Path 1: Via Rajpur Road (Descending into Clock Tower)
  "Majra_Main_Road": {
    coords: { lat: 30.2910, lng: 78.0080 },
    connected_to: ["Shimla Bypass Chowk", "Niranjanpur_Mandi", "Rajpur_Road_Start"]
  },
  "Rajpur_Road_Start": {
    coords: { lat: 30.3050, lng: 78.0250 },
    connected_to: ["Majra_Main_Road", "Rajpur_SMR_1"]
  },
  "Rajpur_SMR_1": {
    coords: { lat: 30.3120, lng: 78.0320 },
    connected_to: ["Rajpur_Road_Start", "Rajpur_SMR_2"]
  },
  "Rajpur_SMR_2": {
    coords: { lat: 30.3180, lng: 78.0380 },
    connected_to: ["Rajpur_SMR_1", "Clock Tower"]
  },

  // Path 2: Via Ballupur & Chakrata Road
  "Ballupur_Route_Link": {
    coords: { lat: 30.2950, lng: 78.0010 },
    connected_to: ["Subhash Nagar", "Ballupur_Chowk"]
  },
  "Ballupur_Chowk": {
    coords: { lat: 30.3225, lng: 78.0075 },
    connected_to: ["Ballupur_Route_Link", "Chakrata_Rd_SMR_1"]
  },
  "Chakrata_Rd_SMR_1": {
    coords: { lat: 30.3245, lng: 78.0180 }, // Smoothing the stretch near Kishan Nagar
    connected_to: ["Ballupur_Chowk", "Chakrata_Rd_SMR_2"]
  },
  "Chakrata_Rd_SMR_2": {
    coords: { lat: 30.3262, lng: 78.0320 }, // Near Bindal Bridge area
    connected_to: ["Chakrata_Rd_SMR_1", "Clock Tower"]
  },

  // The Main Destination: Clock Tower (Ghanta Ghar)
  "Clock Tower": {
    coords: { lat: 30.3242, lng: 78.0416 }, 
    connected_to: ["Rajpur_SMR_2", "Chakrata_Rd_SMR_2", "Paltan_Bazar_Entry"]
  },
  "Paltan_Bazar_Entry": {
    coords: { lat: 30.3220, lng: 78.0405 },
    connected_to: ["Clock Tower", "Prince_Chowk"]
  },
  "Prince_Chowk": {
    coords: { lat: 30.3185, lng: 78.0385 },
    connected_to: ["Paltan_Bazar_Entry", "Railway_Station_SMR"]
  },
  "Railway_Station_SMR": {
    coords: { lat: 30.3155, lng: 78.0330 }, 
    connected_to: ["Prince_Chowk", "Niranjanpur_Mandi"]
  },
  "Niranjanpur_Mandi": {
    coords: { lat: 30.2925, lng: 78.0125 },
    connected_to: ["Railway_Station_SMR", "Majra_Main_Road"]
  },
  

  // ===== 🛕 BUDDHA TEMPLE ROUTES =====
  "Buddha_Route_Start": {
    coords: { lat: 30.2760, lng: 77.9950 },
    connected_to: ["Subhash Nagar", "Buddha_Lane_SMR_1"]
  },
  "Buddha_Lane_SMR_1": {
    coords: { lat: 30.2725, lng: 77.9970 },
    connected_to: ["Buddha_Route_Start", "Buddha_Lane_SMR_2"]
  },
  "Buddha_Lane_SMR_2": {
    coords: { lat: 30.2680, lng: 77.9985 },
    connected_to: ["Buddha_Lane_SMR_1", "Buddha_Lane_SMR_3", "Gheel_Curve_SMR"]
  },
  "Buddha_Lane_SMR_3": {
    coords: { lat: 30.2640, lng: 77.9975 },
    connected_to: ["Buddha_Lane_SMR_2", "Buddha Temple"]
  },
  "Buddha Temple": {
    coords: { lat: 30.260882313442316, lng: 77.9970094247929 },
    connected_to: ["Buddha_Lane_SMR_3"]
  }
};

// 🎯 DESTINATIONS
export const DESTINATIONS = ["Graphic Era (GEU)", "Clock Tower", "Buddha Temple"];

// 📏 UTILS
export function distance(a, b) {
  const R = 6371; 
  const dLat = (b.lat - a.lat) * Math.PI / 180;
  const dLng = (b.lng - a.lng) * Math.PI / 180;
  const lat1 = a.lat * Math.PI / 180;
  const lat2 = b.lat * Math.PI / 180;
  const aVal = Math.sin(dLat / 2) ** 2 + Math.sin(dLng / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
  return R * 2 * Math.atan2(Math.sqrt(aVal), Math.sqrt(1 - aVal));
}

export function getTimeFromDistance(km) {
  const speed = 300; 
  return (km / speed) * 60;
}
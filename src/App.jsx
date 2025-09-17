// src/App.jsx
import React, { useEffect, useRef, useState } from "react";

/*
  FarmAssist - Single-file React app (No external libraries)
  - Save as src/App.jsx
  - Works in online compilers without installing packages
  - Persisted state uses localStorage (demo)
  - To enable nicer charts/PDF/XLSX install libraries and I can update code
*/

/* -------------------------
   EDIT / INTEGRATION POINTS
   -------------------------
  1) PRODUCTS:
     Edit the PRODUCTS array below to add your product catalog.
     Each product: { id: 'p1', name: 'Urea 50kg', price: 1200, stock: 50, desc: '...' }

  2) ECOMMERCE / CHECKOUT:
     - Replace checkoutCart() placeholder with a POST to your backend (/api/create-order).
     - Backend validates order, creates an order with your payment gateway (Razorpay/Stripe/etc.)
     - Backend returns payment token/order data to frontend; frontend opens gateway UI.
     - Backend should verify payment via webhook and mark order as paid.
     - DO NOT put secret keys in frontend.

  3) WEATHER:
     - Using wttr.in for weather data (no API key required).

  4) AUTH:
     - Current demo stores password locally for demo only. Use server-side auth (bcrypt + JWT/session) in production.

  5) PDF/Excel:
     - For PDF with chart image use html2canvas + jsPDF (requires npm installs).
     - For Excel use SheetJS (xlsx) (requires npm installs).

  6) Deployment:
     - This file runs in browser-only environments. For production create a backend for checkout, auth & weather.
*/

const PRODUCTS = [
  {
    id: "p1",
    name: "Urea 50kg Bag",
    price: 1200,
    stock: 50,
    desc: "Nitrogen fertiliser",
  },
  {
    id: "p2",
    name: "DAP 50kg",
    price: 1400,
    stock: 30,
    desc: "Phosphorus fertiliser",
  },
  {
    id: "p3",
    name: "Hand Sprayer",
    price: 800,
    stock: 20,
    desc: "Manual sprayer",
  },
  {
    id: "p4",
    name: "Compost Fertiliser",
    price: 890,
    stock: 50,
    desc: "Natural Fertiliser",
  },
];

// List of all districts of India for dropdown, grouped by state
const DISTRICTS = {
  "Andhra Pradesh": [
    "Anantapur",
    "Chittoor",
    "East Godavari",
    "Guntur",
    "Kadapa",
    "Krishna",
    "Kurnool",
    "Nellore",
    "Prakasam",
    "Srikakulam",
    "Visakhapatnam",
    "Vizianagaram",
    "West Godavari",
  ],
  Telangana: [
    "Adilabad",
    "Bhadradri Kothagudem",
    "Hyderabad",
    "Jagtial",
    "Jangaon",
    "Jayashankar Bhupalpally",
    "Jogulamba Gadwal",
    "Kamareddy",
    "Karimnagar",
    "Khammam",
    "Komaram Bheem Asifabad",
    "Mahabubabad",
    "Mahabubnagar",
    "Mancherial",
    "Medak",
    "Medchal Malkajgiri",
    "Mulugu",
    "Nagarkurnool",
    "Nalgonda",
    "Narayanpet",
    "Nirmal",
    "Nizamabad",
    "Peddapalli",
    "Rajanna Sircilla",
    "Rangareddy",
    "Sangareddy",
    "Siddipet",
    "Suryapet",
    "Vikarabad",
    "Wanaparthy",
    "Warangal Rural",
    "Warangal Urban",
    "Yadadri Bhuvanagiri",
  ],
  "Arunachal Pradesh": [
    "Tawang",
    "West Kameng",
    "East Kameng",
    "Papum Pare",
    "Kurung Kumey",
    "Kra Daadi",
    "Lower Subansiri",
    "Upper Subansiri",
    "West Siang",
    "East Siang",
    "Siang",
    "Upper Siang",
    "Lower Siang",
    "Lower Dibang Valley",
    "Dibang Valley",
    "Anjaw",
    "Lohit",
    "Namsai",
    "Changlang",
    "Tirap",
    "Longding",
  ],
  Assam: [
    "Baksa",
    "Barpeta",
    "Biswanath",
    "Bongaigaon",
    "Cachar",
    "Charaideo",
    "Chirang",
    "Darrang",
    "Dhemaji",
    "Dhubri",
    "Dibrugarh",
    "Goalpara",
    "Golaghat",
    "Hailakandi",
    "Hojai",
    "Jorhat",
    "Kamrup Metropolitan",
    "Kamrup Rural",
    "Karbi Anglong",
    "Karimganj",
    "Kokrajhar",
    "Lakhimpur",
    "Majuli",
    "Morigaon",
    "Nagaon",
    "Nalbari",
    "Sivasagar",
    "Sonitpur",
    "South Salmara-Mankachar",
    "Tinsukia",
    "Udalguri",
    "West Karbi Anglong",
  ],
  Bihar: [
    "Araria",
    "Arwal",
    "Aurangabad",
    "Banka",
    "Begusarai",
    "Bhagalpur",
    "Bhojpur",
    "Buxar",
    "Darbhanga",
    "East Champaran",
    "Gaya",
    "Gopalganj",
    "Jamui",
    "Jehanabad",
    "Kaimur",
    "Katihar",
    "Khagaria",
    "Kishanganj",
    "Lakhisarai",
    "Madhepura",
    "Madhubani",
    "Munger",
    "Muzaffarpur",
    "Nalanda",
    "Nawada",
    "Patna",
    "Purnia",
    "Rohtas",
    "Saharsa",
    "Samastipur",
    "Saran",
    "Sheikhpura",
    "Sheohar",
    "Sitamarhi",
    "Siwan",
    "Supaul",
    "Vaishali",
    "West Champaran",
  ],
  Goa: [
    ["North Goa", "South Goa"],
    "Balod",
    "Baloda Bazar",
    "Balrampur",
    "Bastar",
    "Bemetara",
    "Bijapur",
    "Bilaspur",
    "Dantewada",
    "Dhamtari",
    "Durg",
    "Gariaband",
    "Janjgir-Champa",
    "Jashpur",
    "Kabirdham",
    "Kanker",
    "Kondagaon",
    "Korba",
    "Koriya",
    "Mahasamund",
    "Mungeli",
    "Narayanpur",
    "Raigarh",
    "Raipur",
    "Rajnandgaon",
    "Sukma",
    "Surajpur",
    "Surguja",
  ],

  Gujarat: [
    "Ahmedabad",
    "Amreli",
    "Anand",
    "Aravalli",
    "Banaskantha",
    "Bharuch",
    "Bhavnagar",
    "Botad",
    "Chhota Udaipur",
    "Dahod",
    "Dang",
    "Devbhoomi Dwarka",
    "Gandhinagar",
    "Gir Somnath",
    "Jamnagar",
    "Junagadh",
    "Kheda",
    "Kutch",
    "Mahisagar",
    "Mehsana",
    "Morbi",
    "Narmada",
    "Navsari",
    "Panchmahal",
    "Patan",
    "Porbandar",
    "Rajkot",
    "Sabarkantha",
    "Surat",
    "Surendranagar",
    "Tapi",
    "Vadodara",
    "Valsad",
  ],
  Haryana: [
    "Ambala",
    "Bhiwani",
    "Charkhi Dadri",
    "Faridabad",
    "Fatehabad",
    "Gurugram",
    "Hisar",
    "Jhajjar",
    "Jind",
    "Kaithal",
    "Karnal",
    "Kurukshetra",
    "Mahendragarh",
    "Nuh",
    "Palwal",
    "Panchkula",
    "Panipat",
    "Rewari",
    "Rohtak",
    "Sirsa",
    "Sonipat",
    "Yamunanagar",
  ],
  Himachal_Pradesh: [
    "Bilaspur",
    "Chamba",
    "Hamirpur",
    "Kangra",
    "Kinnaur",
    "Kullu",
    "Lahaul and Spiti",
    "Mandi",
    "Shimla",
    "Sirmaur",
    "Solan",
    "Una",
  ],
  Jharkhand: [
    "Bokaro",
    "Chatra",
    "Deoghar",
    "Dhanbad",
    "Dumka",
    "East Singhbhum",
    "Garhwa",
    "Giridih",
    "Godda",
    "Gumla",
    "Hazaribagh",
    "Jamtara",
    "Khunti",
    "Koderma",
    "Latehar",
    "Lohardaga",
    "Pakur",
    "Palamu",
    "Ramgarh",
    "Ranchi",
    "Sahibganj",
    "Seraikela Kharsawan",
    "Simdega",
    "West Singhbhum",
  ],
  Karnataka: [
    "Bagalkot",
    "Ballari",
    "Belagavi",
    "Bengaluru Rural",
    "Bengaluru Urban",
    "Bidar",
    "Chamarajanagar",
    "Chikballapur",
    "Chikkamagaluru",
    "Chitradurga",
    "Dakshina Kannada",
    "Davangere",
    "Dharwad",
    "Gadag",
    "Hassan",
    "Haveri",
    "Kalaburagi",
    "Kodagu",
    "Kolar",
    "Koppal",
    "Mandya",
    "Mysuru",
    "Raichur",
    "Ramanagara",
    "Shivamogga",
    "Tumakuru",
    "Udupi",
    "Uttara Kannada",
    "Vijayapura",
    "Yadgir",
  ],
  Kerala: [
    "Alappuzha",
    "Ernakulam",
    "Idukki",
    "Kannur",
    "Kasaragod",
    "Kollam",
    "Kottayam",
    "Kozhikode",
    "Malappuram",
    "Palakkad",
    "Pathanamthitta",
    "Thiruvananthapuram",
    "Thrissur",
    "Wayanad",
  ],
  Uttarakhand: [
    "Almora",
    "Bageshwar",
    "Champawat",
    "Chamoli",
    "Dehradun",
    "Nainital",
    "Haridwar",
    "Pauri Garhwal",
    "Pithoragarh",
    "Rudraprayag",
    "Tehri Garhwal",
    "Udham Singh Nagar",
    "Uttarkashi",
  ],
  Madhya_Pradesh: [
    "Agar Malwa",
    "Alirajpur",
    "Anuppur",
    "Ashoknagar",
    "Balaghat",
    "Barwani",
    "Betul",
    "Bhind",
    "Bhopal",
    "Burhanpur",
    "Chhatarpur",
    "Chhindwara",
    "Damoh",
    "Datia",
    "Dewas",
    "Dhar",
    "Dindori",
    "Guna",
    "Gwalior",
    "Harda",
    "Hoshangabad",
    "Indore",
    "Jabalpur",
    "Jhabua",
    "Katni",
    "Khandwa",
    "Khargone",
    "Mandla",
    "Mandsaur",
    "Morena",
    "Narsinghpur",
    "Neemuch",
    "Panna",
    "Raisen",
    "Rajgarh",
    "Ratlam",
    "Rewa",
    "Sagar",
    "Satna",
    "Sehore",
    "Seoni",
    "Shahdol",
    "Shajapur",
    "Sheopur",
    "Shivpuri",
    "Sidhi",
    "Singrauli",
    "Tikamgarh",
    "Ujjain",
    "Umaria",
    "Vidisha",
  ],
  Maharashtra: [
    "Ahmednagar",
    "Akola",
    "Amravati",
    "Aurangabad",
    "Beed",
    "Bhandara",
    "Buldhana",
    "Chandrapur",
    "Dhule",
    "Gadchiroli",
    "Gondia",
    "Hingoli",
    "Jalgaon",
    "Jalna",
    "Kolhapur",
    "Latur",
    "Mumbai City",
    "Mumbai Suburban",
    "Nagpur",
    "Nanded",
    "Nandurbar",
    "Nashik",
    "Osmanabad",
    "Palghar",
    "Parbhani",
    "Pune",
    "Raigad",
    "Ratnagiri",
    "Sangli",
    "Satara",
    "Sindhudurg",
    "Solapur",
    "Thane",
    "Wardha",
    "Washim",
    "Yavatmal",
  ],
  Manipur: [
    "Bishnupur",
    "Chandel",
    "Churachandpur",
    "Imphal East",
    "Imphal West",
    "Jiribam",
    "Kakching",
    "Kamjong",
    "Kangpokpi",
    "Noney",
    "Pherzawl",
    "Senapati",
    "Tamenglong",
    "Tengnoupal",
    "Thoubal",
    "Ukhrul",
  ],
  Meghalaya: [
    "East Garo Hills",
    "East Jaintia Hills",
    "East Khasi Hills",
    "North Garo Hills",
    "Ri Bhoi",
    "South Garo Hills",
    "South West Garo Hills",
    "South West Khasi Hills",
    "West Garo Hills",
    "West Jaintia Hills",
    "West Khasi Hills",
  ],
  Mizoram: [
    "Aizawl",
    "Champhai",
    "Kolasib",
    "Lawngtlai",
    "Lunglei",
    "Mamit",
    "Saiha",
    "Serchhip",
  ],
  Nagaland: [
    "Dimapur",
    "Kiphire",
    "Kohima",
    "Longleng",
    "Mokokchung",
    "Mon",
    "Peren",
    "Phek",
    "Tuensang",
    "Wokha",
    "Zunheboto",
  ],
  Odisha: [
    "Angul",
    "Balangir",
    "Balasore",
    "Bargarh",
    "Bhadrak",
    "Boudh",
    "Cuttack",
    "Deogarh",
    "Dhenkanal",
    "Gajapati",
    "Ganjam",
    "Jagatsinghpur",
    "Jajpur",
    "Jharsuguda",
    "Kalahandi",
    "Kandhamal",
    "Kendrapara",
    "Kendujhar",
    "Khordha",
    "Koraput",
    "Malkangiri",
    "Mayurbhanj",
    "Nabarangpur",
    "Nayagarh",
    "Nuapada",
    "Puri",
    "Rayagada",
    "Sambalpur",
    "Subarnapur",
    "Sundargarh",
  ],
  Punjab: [
    "Amritsar",
    "Barnala",
    "Bathinda",
    "Faridkot",
    "Fatehgarh Sahib",
    "Fazilka",
    "Ferozepur",
    "Gurdaspur",
    "Hoshiarpur",
    "Jalandhar",
    "Kapurthala",
    "Ludhiana",
    "Mansa",
    "Moga",
    "Muktsar",
    "Nawanshahr",
    "Pathankot",
    "Patiala",
    "Rupnagar",
    "Sahibzada Ajit Singh Nagar",
    "Sangrur",
    "Sri Muktsar Sahib",
    "Tarn Taran",
  ],
  Rajasthan: [
    "Ajmer",
    "Alwar",
    "Banswara",
    "Baran",
    "Barmer",
    "Bharatpur",
    "Bhilwara",
    "Bikaner",
    "Bundi",
    "Chittorgarh",
    "Churu",
    "Dausa",
    "Dholpur",
    "Dungarpur",
    "Hanumangarh",
    "Jaipur",
    "Jaisalmer",
    "Jalore",
    "Jhalawar",
    "Jhunjhunu",
    "Jodhpur",
    "Karauli",
    "Kota",
    "Nagaur",
    "Pali",
    "Pratapgarh",
    "Rajsamand",
    "Sawai Madhopur",
    "Sikar",
    "Sirohi",
    "Sri Ganganagar",
    "Tonk",
    "Udaipur",
  ],
  Sikkim: ["East Sikkim", "North Sikkim", "South Sikkim", "West Sikkim"],
  Tamil_Nadu: [
    "Ariyalur",
    "Chengalpattu",
    "Chennai",
    "Coimbatore",
    "Cuddalore",
    "Dharmapuri",
    "Dindigul",
    "Erode",
    "Kallakurichi",
    "Kancheepuram",
    "Kanyakumari",
    "Karur",
    "Krishnagiri",
    "Madurai",
    "Nagapattinam",
    "Namakkal",
    "Nilgiris",
    "Perambalur",
    "Pudukkottai",
    "Ramanathapuram",
    "Ranipet",
    "Salem",
    "Sivaganga",
    "Tenkasi",
    "Thanjavur",
    "Theni",
    "Thoothukudi",
    "Tiruchirappalli",
    "Tirunelveli",
    "Tirupathur",
    "Tiruppur",
    "Tiruvallur",
    "Tiruvannamalai",
    "Tiruvarur",
    "Vellore",
    "Viluppuram",
    "Virudhunagar",
  ],
};
export default function App() {
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
    familyID: "",
    district: "",
    fatherName: "",
    phone: "",
    state: "",
  });
  const [availableDistricts, setAvailableDistricts] = useState([]);
  const [districtSearch, setDistrictSearch] = useState("");
  const [authMsg, setAuthMsg] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [aiBotMessages, setAiBotMessages] = useState([]);
  const [aiBotInput, setAiBotInput] = useState("");
  const [weatherInterval, setWeatherInterval] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [error, setError] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [preview, setPreview] = useState(null);
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [userText, setUserText] = useState("");
  const [botText, setBotText] = useState("");
  const [botAudio, setBotAudio] = useState(null);
  const [lang, setLang] = useState("en");


  // --- App data (persisted) ---
  const [crops, setCrops] = useState(() =>
    JSON.parse(localStorage.getItem("fa_crops") || "[]")
  );
  const [expenses, setExpenses] = useState(() =>
    JSON.parse(localStorage.getItem("fa_expenses") || "[]")
  );
  const [inventory, setInventory] = useState(() =>
    JSON.parse(localStorage.getItem("fa_inventory") || "[]")
  );
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("fa_cart") || "[]")
  );
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(JSON.parse(localStorage.getItem("fa_users") || "[]"));
  const [searchTerm, setSearchTerm] = useState("");
  const [showCartModal, setShowCartModal] = useState(false);
  const [profile, setProfile] = useState(() => {
    const savedProfile = JSON.parse(localStorage.getItem("fa_profile") || "{}");
    // Merge user details into profile for display
    if (user) {
      return {
        ...savedProfile,
        name: user.name || savedProfile.name,
        email: user.email || savedProfile.email,
        familyID: user.familyID || savedProfile.familyID,
        district: user.district || savedProfile.district,
        fatherName: user.fatherName || savedProfile.fatherName,
        phone: user.phone || savedProfile.phone,
      };
    }
    return savedProfile;
  });
  const [weather, setWeather] = useState(null);
  const TIPS = [
    "Water crops early in the morning to reduce evaporation.",
    "Use organic compost to improve soil fertility.",
    "Monitor weather forecasts to protect crops from storms.",
    "Rotate crops annually to prevent soil depletion.",
    "Use pest-resistant crop varieties for better yield.",
    "Keep tools clean to prevent disease spread.",
    "Harvest crops at the right time for best quality.",
    "Maintain proper spacing between plants for air circulation.",
    "Use drip irrigation to conserve water.",
    "Regularly check for signs of pests and diseases.",
  ];

  const [footerTip, setFooterTip] = useState("");

  useEffect(() => {
    let idx = 0;
    setFooterTip(TIPS[idx]);
    const interval = setInterval(() => {
      idx = (idx + 1) % TIPS.length;
      setFooterTip(TIPS[idx]);
    }, 10000);
    return () => clearInterval(interval);
  }, []);


  useEffect(
    () => localStorage.setItem("fa_crops", JSON.stringify(crops)),
    [crops]
  );
  useEffect(
    () => localStorage.setItem("fa_expenses", JSON.stringify(expenses)),
    [expenses]
  );
  useEffect(
    () => localStorage.setItem("fa_inventory", JSON.stringify(inventory)),
    [inventory]
  );
  useEffect(
    () => localStorage.setItem("fa_cart", JSON.stringify(cart)),
    [cart]
  );
  useEffect(() => {
    localStorage.setItem("fa_profile", JSON.stringify(profile));
  }, [profile]);
  useEffect(() => {
    localStorage.setItem("fa_user", JSON.stringify(user));
  }, [user]);

  // --- UI routing / forms ---
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignUpModal, setShowSignUpModal] = useState(false);
  const [activeTab, setActiveTab] = useState(user ? "dashboard" : "landing");
  const [selectedCropIdx, setSelectedCropIdx] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  const [cropForm, setCropForm] = useState({
    name: "",
    plantedOn: "",
    expectedCutDate: "",
  });
  const [updateForm, setUpdateForm] = useState({
    date: "",
    note: "",
    addedItems: [],
    expectedCutDate: "",
  });
  const [growthForm, setGrowthForm] = useState({ date: "", heightCm: "" });

  const [expenseForm, setExpenseForm] = useState({
    date: "",
    type: "Seeds",
    itemName: "",
    amount: "",
    note: "",
    usedProductId: "",
    usedQty: "",
  });
  const [inventoryForm, setInventoryForm] = useState({
    name: "",
    price: "",
    qty: "",
  });

  // profit estimator
  const [profitForm, setProfitForm] = useState({
    acres: "",
    investment: "",
    salePerAcre: "",
  });
  const [profitResult, setProfitResult] = useState(null);
  const canvasRef = useRef(null);

  const EXPENSE_TYPES = [
    "Seeds",
    "Fertilizer",
    "Pesticide",
    "Labour",
    "Irrigation",
    "Transport",
    "Other",
  ];
  const shopItems = inventory.length ? inventory : PRODUCTS;

  // utilities
  const formatDate = (d) => (d ? d.slice(0, 10) : "");
  const passwordValid = (pw) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(pw);

  // --- AUTH (demo) ---

  function handleSignup(e) {
    e.preventDefault();
    setAuthMsg("");
    if (
      !authForm.name ||
      !authForm.email ||
      !authForm.password ||
      !authForm.familyID ||
      !authForm.district ||
      !authForm.fatherName ||
      !authForm.phone
    ) {
      setAuthMsg("Fill all fields");
      return false;
    }
    if (!passwordValid(authForm.password)) {
      setAuthMsg("Password: min 8 chars, 1 upper, 1 lower, 1 number");
      return false;
    }
    // Validate familyID pattern: starts with number, then 3 alphabets, then 4 numbers
    if (!/^[0-9][A-Za-z]{3}[0-9]{4}$/.test(authForm.familyID)) {
      setAuthMsg(
        "Family ID must start with a number, followed by 3 letters, then 4 numbers"
      );
      return false;
    }
    if (!/^[0-9]{10}$/.test(authForm.phone)) {
      setAuthMsg(
        "phone number must be a ten digit number without country code"
      );
      return false;
    }
    // demo store
    if (users.find((u) => u.email === authForm.email)) {
      setAuthMsg("Email already registered");
      return false;
    }
    const newUser = {
      id: Date.now(),
      name: authForm.name,
      email: authForm.email,
      familyID: authForm.familyID,
      district: authForm.district,
      fatherName: authForm.fatherName,
      phone: authForm.phone,
    };
    setUsers(prev => {
      const newUsers = [...prev, newUser];
      localStorage.setItem("fa_users", JSON.stringify(newUsers));
      localStorage.setItem("pw_" + authForm.email, authForm.password); // demo only! don't do in prod
      return newUsers;
    });
    setUser(newUser);
    setActiveTab("dashboard");
    setAuthForm({
      name: "",
      email: "",
      password: "",
      familyID: "",
      district: "",
      fatherName: "",
      phone: "",
    });
    return true;
  }

  function handleLogin(e) {
    e.preventDefault();
    setAuthMsg("");
    const found = users.find((u) => u.email === authForm.email);
    const stored = localStorage.getItem("pw_" + authForm.email);
    if (!found || stored !== authForm.password) {
      setAuthMsg("Invalid credentials (demo). If new, sign up.");
      return false;
    }
    setUser(found);
    setActiveTab("dashboard");
    setAuthForm({ name: "", email: "", password: "" });
    return true;
  }

  function handleLogout() {
    setUser(null);
    setActiveTab("landing");
  }

  // --- CROPS ---
  function validateCropDates(plantedOn, expectedCutDate) {
    if (!plantedOn || !expectedCutDate) return null;
    const plantedDate = new Date(plantedOn);
    const expectedDate = new Date(expectedCutDate);
    if (expectedDate < plantedDate) {
      return "Harvesting date cannot be before seeding date.";
    }
    const diffTime = expectedDate.getTime() - plantedDate.getTime();
    const diffMonths = diffTime / (1000 * 60 * 60 * 24 * 30.44);
    if (diffMonths < 1) {
      return "Harvesting date must be at least 1 month after seeding date.";
    }
    if (diffMonths > 9) {
      return "Harvesting date should not exceed 9 months from seeding date.";
    }
    return null;
  }

  function addCrop(form) {
    if (!form.name) {
      alert("Enter crop name");
      return;
    }
    const error = validateCropDates(form.plantedOn, form.expectedCutDate);
    if (error) {
      alert(error);
      return;
    }
    const crop = {
      id: Date.now(),
      name: form.name,
      plantedOn: form.plantedOn || new Date().toISOString().slice(0, 10),
      expectedCutDate: form.expectedCutDate || "",
      updates: [],
      growthRecords: [],
      usedItems: [],
    };
    setCrops((p) => [crop, ...p]);
  }

  function addCropUpdate(cropId, upd) {
    setCrops((p) =>
      p.map((c) =>
        c.id === cropId ? { ...c, updates: [...c.updates, upd] } : c
      )
    );
  }

  function addGrowth(cropId, rec) {
    setCrops((p) =>
      p.map((c) =>
        c.id === cropId ? { ...c, growthRecords: [...c.growthRecords, rec] } : c
      )
    );
  }

  function addItemToCrop(cropId, item) {
    setCrops((p) =>
      p.map((c) =>
        c.id === cropId ? { ...c, usedItems: [...(c.usedItems || []), item] } : c
      )
    );
    // Reduce inventory if applicable
    if (item.id.startsWith('inv_')) {
      setInventory((prev) =>
        prev.map((it) =>
          it.id === item.id
            ? { ...it, qty: (it.qty || 0) - item.qty }
            : it
        )
      );
    }
  }

  // --- EXPENSES ---
  function addExpense(exp) {
    const e = { id: Date.now(), ...exp };
    setExpenses((p) => [e, ...p]);
    if (exp.usedProductId && exp.usedQty) {
      setInventory((prev) =>
        prev.map((it) =>
          it.id === exp.usedProductId
            ? { ...it, qty: (it.qty || it.stock || 0) - Number(exp.usedQty) }
            : it
        )
      );
    }
  }

  // --- INVENTORY / SHOP / CART ---
  function addInventoryItem(it) {
    const item = {
      id: "inv_" + Date.now(),
      name: it.name,
      price: Number(it.price || 0),
      qty: Number(it.qty || 0),
    };
    setInventory((p) => [item, ...p]);
  }

  function addToCart(product) {
    setCart((p) => {
      const f = p.find((x) => x.id === product.id);
      if (f)
        return p.map((x) =>
          x.id === product.id ? { ...x, qty: x.qty + 1 } : x
        );
      return [...p, { ...product, qty: 1 }];
    });
  }

  function changeCartQty(id, qty) {
    if (qty <= 0) setCart((p) => p.filter((x) => x.id !== id));
    else setCart((p) => p.map((x) => (x.id === id ? { ...x, qty } : x)));
  }

  function removeFromCart(id) {
    setCart((p) => p.filter((x) => x.id !== id));
  }

  // checkout placeholder - replace with backend + gateway
  async function checkoutCart() {
    if (cart.length === 0) {
      alert("Cart empty");
      return;
    }
    const order = {
      id: "order_" + Date.now(),
      userId: user?.id,
      items: cart.map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        qty: p.qty,
      })),
      total: cart.reduce((s, p) => s + (p.price || 0) * p.qty, 0),
    };
    console.log("ORDER_PLACEHOLDER", order);
    alert(
      "Checkout placeholder” implement server /create-order + gateway. Order total:" +
      order.total
    );
    setCart([]);
  }

  // --- WEATHER ---
  async function fetchWeather(loc) {
    if (!loc) {
      alert("Set location first in profile");
      return;
    }

    try {
      // Append timestamp to prevent caching and ensure latest data fetch
      const response = await fetch(`https://wttr.in/${loc}?format=j1&_=${Date.now()}`, { cache: "no-store" });
      const data = await response.json();
      setWeather({
        name: loc,
        main: { temp: data.current_condition[0].temp_C },
        weather: [{ main: data.current_condition[0].weatherDesc[0].value, description: data.current_condition[0].weatherDesc[0].value }],
        wind: { speed: data.current_condition[0].windspeedKmph },
      });
    } catch (error) {
      alert("Failed to fetch weather");
    }
  }
  // --- CROP HEALTH ANALYSIS (simple rules) ---
  function analyzeCrop(c) {
    const latest = (c.growthRecords || []).slice(-1)[0];
    let status = "No data";
    const advice = [];
    if (!latest) {
      status = "No readings";
      advice.push("Add weekly growth readings.");
    } else {
      const h = Number(latest.heightCm || 0);
      if (h <= 0) status = "No data";
      else if (h < 10) {
        status = "Poor";
        advice.push("Very low growth\" check water & nutrients.");
      } else if (h < 30) {
        status = "Below Average";
        advice.push("Growth slow &\" consider fertiliser & pest check.");
      } else {
        status = "Good";
        advice.push("Growth OK &\" continue current care.");
      }
    }
    if (weather && weather.weather && /rain/i.test(weather.weather[0].main))
      advice.push("Rain predicted &\" check drainage.");
    if (c.expectedCutDate) {
      const daysLeft = Math.ceil(
        (new Date(c.expectedCutDate) - new Date()) / (1000 * 60 * 60 * 24)
      );
      if (daysLeft <= 7)
        advice.push("Harvest window approaching &\" prepare labour & transport.");
    }
    return { status, advice };
  }

  // --- PROFIT ESTIMATOR + chart on canvas ---
  function calculateProfit() {
    const acres = Number(profitForm.acres || 0);
    const invest = Number(profitForm.investment || 0);
    const sale = Number(profitForm.salePerAcre || 0);
    const revenue = acres * sale;
    const profit = revenue - invest;
    setProfitResult({ acres, invest, sale, revenue, profit });
  }

  function drawProfitChart(revenue, profit) {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, c.width, c.height);
    // simple scale
    const maxVal = Math.max(Math.abs(revenue), Math.abs(profit), 1);
    const scale = (c.height - 40) / maxVal;
    // draw bars
    ctx.fillStyle = "#e6ffed";
    ctx.fillRect(0, 0, c.width, c.height);
    // Revenue bar
    ctx.fillStyle = "#16a34a";
    const revH = revenue * scale;
    ctx.fillRect(60, c.height - revH - 20, 80, revH);
    // Profit bar
    ctx.fillStyle = profit >= 0 ? "#059669" : "#ef4444";
    const pH = Math.abs(profit) * scale;
    ctx.fillRect(180, c.height - pH - 20, 80, pH);
    // labels
    ctx.fillStyle = "#000";
    ctx.fillText("Revenue", 80, c.height - 2);
    ctx.fillText("Profit", 200, c.height - 2);
  }

  React.useEffect(() => {
    if (profitResult) {
      drawProfitChart(profitResult.revenue, profitResult.profit);
    }
  }, [profitResult]);

  function exportProfitCSV() {
    if (!profitResult) {
      alert("Calculate first");
      return;
    }
    const rows = [
      ["Acres", profitResult.acres],
      ["Investment", profitResult.invest],
      ["SalePerAcre", profitResult.sale],
      ["Revenue", profitResult.revenue],
      ["Profit", profitResult.profit],
    ];
    let csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "profit_report.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  // --- Render ---
  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        minHeight: "100vh",
        background: "linear-gradient(180deg,#ecfdf5,#fff7ed)",
      }}
    >
      <style>
        {`
          .nav {
            maxWidth: 1100px;
            margin: 0 auto;
            padding: 16px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          @media (max-width: 768px) {
            .nav {
              flex-direction: column;
              gap: 12px;
            }
          }
          .header {
            maxWidth: 1100px;
            margin: 20px auto;
            padding: 16px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            align-items: center;
          }
          @media (max-width: 768px) {
            .header {
              grid-template-columns: 1fr;
              text-align: center;
            }
          }
          .features {
            maxWidth: 1100px;
            margin: 40px auto;
            padding: 16px;
          }
          .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
          }
          @media (max-width: 480px) {
            .features-grid {
              grid-template-columns: 1fr;
            }
          }
          .quick-facts {
            maxWidth: 1100px;
            margin: 40px auto;
            padding: 16px;
          }
          .facts-container {
            display: flex;
            flex-direction: column;
            gap: 8px;
            maxWidth: 400px;
            margin: 20px auto;
          }
          @media (min-width: 481px) {
            .facts-container {
              flex-direction: row;
              flex-wrap: wrap;
              justify-content: center;
            }
          }
          .footer {
            width: 100%;
            maxWidth: 1100px;
            margin: 20px auto;
            padding: 16px;
            text-align: center;
            color: #363637ff;
          }
          .footer-bottom {
            background: #757a82ff;
            color: white;
            padding: 24px 0;
            margin-top: 40px;
          }
          .footer-links {
            margin-top: 12px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
          }
          @media (min-width: 481px) {
            .footer-links {
              flex-direction: row;
              justify-content: center;
            }
          }
          .features h3:hover,
          .features p:hover {
            outline: none;
            box-shadow: none !important;
            border: none !important;
          }
          .features div:hover {
            outline: none;
            box-shadow: none !important;
            border: none !important;
          }
          .logged-nav {
            maxWidth: 1100px;
            margin: 0 auto;
            padding: 12px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          @media (max-width: 768px) {
            .logged-nav {
              flex-direction: column;
              gap: 12px;
            }
          }
          .main {
            maxWidth: 1100px;
            margin: 20px auto;
            padding: 12px;
          }
          .dashboard-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }
          @media (max-width: 768px) {
            .dashboard-grid {
              grid-template-columns: 1fr;
            }
          }
          .crop-detail-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-top: 12px;
          }
          @media (max-width: 768px) {
            .crop-detail-grid {
              grid-template-columns: 1fr;
            }
          }
          .shop-grid {
            display: grid;
            grid-template-columns: 1fr 380px;
            gap: 12px;
          }
          @media (max-width: 768px) {
            .shop-grid {
              grid-template-columns: 1fr;
            }
          }
          .health-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 12px;
          }
          @media (max-width: 480px) {
            .health-grid {
              grid-template-columns: 1fr;
            }
          }
          .profit-inputs {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 8px;
          }
          @media (max-width: 480px) {
            .profit-inputs {
              grid-template-columns: 1fr;
            }
          }
          .modal {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.4);
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .modal-content {
            background: white;
            padding: 16px;
            border-radius: 8px;
            width: 360px;
          }
          @media (max-width: 480px) {
            .modal-content {
              width: 90%;
              max-width: 360px;
            }
          }
          .profile-modal-content {
            width: 480px;
            background: white;
            padding: 12px;
            border-radius: 8px;
          }
          @media (max-width: 768px) {
            .profile-modal-content {
              width: 90%;
              max-width: 480px;
            }
          }
          .auth-modal-content {
            background: white;
            padding: 16px;
            border-radius: 8px;
            width: 360px;
          }
          @media (max-width: 480px) {
            .auth-modal-content {
              width: 90%;
              max-width: 360px;
            }
          }
          .ai-bot-messages {
            height: 400px;
            overflow-y: auto;
            border: 1px solid #eee;
            padding: 8px;
            margin-bottom: 8px;
          }
          @media (max-width: 480px) {
            .ai-bot-messages {
              height: 300px;
            }
          }
          @media print {
            * { display: none !important; }
            .profit-print, .profit-print * { display: block !important; }
          }
        `}
      </style>
      {/* NAV + Landing */}
      {!user ? (
        <>
          <nav
            style={{
              maxWidth: 1100,
              margin: "0 auto",
              padding: 16,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <img
                src="https://image2url.com/images/1758022113404-4c593157-1889-470a-b9b9-ba343b319caf.png"
                alt="E-Upaj Logo"
                style={{ width: 56, height: 56, borderRadius: 10 }}
              />
              <div>
                <div style={{ fontWeight: 700, color: "#064e3b" }}>E-Upaj</div>
                <div style={{ fontSize: 12, color: "#6b7280" }}>
                  Bridging Farmers and Government with AI
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => setShowLoginModal(true)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 8,
                  background: "white",
                }}
              >
                Login
              </button>
              <button
                onClick={() => setShowSignUpModal(true)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 8,
                  background: "#16a34a",
                  color: "white",
                }}
              >
                Sign up
              </button>
            </div>
          </nav>

          <header
            style={{
              maxWidth: 1100,
              margin: "20px auto",
              padding: 16,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
              alignItems: "center",
            }}
          >
            <div>
              <h1 style={{ color: "#065f46", fontSize: 32 }}>
                Bridging Farmers and Government with AI
              </h1>
              <p style={{ color: "#374151" }}>
                Track crop growth, manage expenses, buy supplies and get crop
                health suggestions — all in one place.
              </p>
              <div style={{ marginTop: 12 }}>
                <button
                  onClick={() => setShowSignUpModal(true)}
                  style={{
                    padding: "10px 14px",
                    borderRadius: 8,
                    background: "#16a34a",
                    color: "white",
                  }}
                >
                  Get Started
                </button>
                <button
                  onClick={() => {
                    document
                      .getElementById("features")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    padding: "10px 14px",
                    borderRadius: 8,
                    marginLeft: 8,
                  }}
                >
                  Explore features
                </button>
              </div>
            </div>
            <div
              style={{
                borderRadius: 12,
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <img
                alt="farm"
                src="https://i.ibb.co/mVNB6Gjr/Whats-App-Image-2025-09-16-at-12-34-40-PM.jpg"
                style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 30 }}
              />
            </div>
          </header>

          <section
            id="features"
            style={{
              maxWidth: 1100,
              margin: "40px auto",
              padding: 16,
              background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)",
              borderRadius: 20,
              boxShadow: "inset 0 0 20px rgba(0,0,0,0.05)",
            }}
          >
            <h2 style={{ color: "#065f46", textAlign: "center", marginBottom: 30, fontSize: 36, fontWeight: "bold", textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>Empowering Farmers with Smart Features</h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: 30,
              }}
            >
              <div
                style={{
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  className="feature-card"
                  style={{
                    background: "linear-gradient(145deg, #ffffff, #f8fafc)",
                    padding: 25,
                    borderRadius: 20,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1), 0 1px 8px rgba(0,0,0,0.1)",
                    border: "1px solid #e2e8f0",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, background: "linear-gradient(135deg, #10b981, #059669)", borderRadius: "50%", opacity: 0.1 }}></div>
                  <div style={{ fontSize: 48, marginBottom: 15, textAlign: "center" }}>🌱</div>
                  <h3 style={{ color: "#065f46", textAlign: "center", marginBottom: 10, fontSize: 22, fontWeight: "bold" }}>Crop Tracking</h3>
                  <p style={{ color: "#374151", textAlign: "center", lineHeight: 1.6 }}>
                    Monitor your crop growth from planting to harvest. Add updates, track growth records, and manage used items for better yield prediction.
                  </p>
                </div>
              </div>
              <div
                style={{
                  background: "linear-gradient(145deg, #ffffff, #f8fafc)",
                  padding: 25,
                  borderRadius: 20,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1), 0 1px 8px rgba(0,0,0,0.1)",
                  transition: "all 0.3s ease",
                  border: "1px solid #e2e8f0",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, background: "linear-gradient(135deg, #f59e0b, #d97706)", borderRadius: "50%", opacity: 0.1 }}></div>
                <div style={{ fontSize: 48, marginBottom: 15, textAlign: "center" }}>💰</div>
                <h3 style={{ color: "#065f46", textAlign: "center", marginBottom: 10, fontSize: 22, fontWeight: "bold" }}>Expense Management</h3>
                <p style={{ color: "#374151", textAlign: "center", lineHeight: 1.6 }}>
                  Keep track of all farming expenses including seeds, fertilizers, labor, and more. Categorize and analyze your spending to optimize costs.
                </p>
              </div>
              <div
                style={{
                  background: "linear-gradient(145deg, #ffffff, #f8fafc)",
                  padding: 25,
                  borderRadius: 20,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1), 0 1px 8px rgba(0,0,0,0.1)",
                  transition: "all 0.3s ease",
                  border: "1px solid #e2e8f0",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, background: "linear-gradient(135deg, #3b82f6, #2563eb)", borderRadius: "50%", opacity: 0.1 }}></div>
                <div style={{ fontSize: 48, marginBottom: 15, textAlign: "center" }}>🛒</div>
                <h3 style={{ color: "#065f46", textAlign: "center", marginBottom: 10, fontSize: 22, fontWeight: "bold" }}>Shop</h3>
                <p style={{ color: "#374151", textAlign: "center", lineHeight: 1.6 }}>
                  Buy fertilizers, seeds, and farming supplies directly from the app. Manage inventory and cart for easy ordering.
                </p>
              </div>
              <div
                style={{
                  background: "linear-gradient(145deg, #ffffff, #f8fafc)",
                  padding: 25,
                  borderRadius: 20,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1), 0 1px 8px rgba(0,0,0,0.1)",
                  transition: "all 0.3s ease",
                  border: "1px solid #e2e8f0",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, background: "linear-gradient(135deg, #8b5cf6, #7c3aed)", borderRadius: "50%", opacity: 0.1 }}></div>
                <div style={{ fontSize: 48, marginBottom: 15, textAlign: "center" }}>🤖</div>
                <h3 style={{ color: "#065f46", textAlign: "center", marginBottom: 10, fontSize: 22, fontWeight: "bold" }}>Krishi Sahayak</h3>
                <p style={{ color: "#374151", textAlign: "center", lineHeight: 1.6 }}>
                  AI-powered assistant for farming advice and recommendations tailored to Indian agriculture.
                </p>
              </div>
              <div
                style={{
                  background: "linear-gradient(145deg, #ffffff, #f8fafc)",
                  padding: 25,
                  borderRadius: 20,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1), 0 1px 8px rgba(0,0,0,0.1)",
                  transition: "all 0.3s ease",
                  border: "1px solid #e2e8f0",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, background: "linear-gradient(135deg, #06b6d4, #0891b2)", borderRadius: "50%", opacity: 0.1 }}></div>
                <div style={{ fontSize: 48, marginBottom: 15, textAlign: "center" }}>🔍</div>
                <h3 style={{ color: "#065f46", textAlign: "center", marginBottom: 10, fontSize: 22, fontWeight: "bold" }}>Crop Recognition & Health Updates</h3>
                <p style={{ color: "#374151", textAlign: "center", lineHeight: 1.6 }}>
                  Use image recognition to identify crops and get real-time health updates and disease alerts.
                </p>
              </div>
              <div
                style={{
                  background: "linear-gradient(145deg, #ffffff, #f8fafc)",
                  padding: 25,
                  borderRadius: 20,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1), 0 1px 8px rgba(0,0,0,0.1)",
                  transition: "all 0.3s ease",
                  border: "1px solid #e2e8f0",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, background: "linear-gradient(135deg, #10b981, #059669)", borderRadius: "50%", opacity: 0.1 }}></div>
                <div style={{ fontSize: 48, marginBottom: 15, textAlign: "center" }}>📊</div>
                <h3 style={{ color: "#065f46", textAlign: "center", marginBottom: 10, fontSize: 22, fontWeight: "bold" }}>Crop Health</h3>
                <p style={{ color: "#374151", textAlign: "center", lineHeight: 1.6 }}>
                  Analyze crop health based on growth data, weather, and provide actionable advice.
                </p>
              </div>
            </div>
          </section>
          <section
            style={{
              maxWidth: 1100,
              margin: "40px auto",
              padding: 16,
            }}
          >
            <h3 style={{ color: "#065f46", textAlign: "center", marginBottom: 20, fontSize: 28, fontWeight: "bold" }}>Key Challenges in Indian Agriculture</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20, maxWidth: 1000, margin: "0 auto" }}>
              <div
                style={{
                  background: "linear-gradient(135deg, #ff6b6b, #ee5a24)",
                  color: "white",
                  padding: 20,
                  borderRadius: 16,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => e.target.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
              >
                <div style={{ fontSize: 24, marginBottom: 10 }}>🌾</div>
                <h4 style={{ margin: 0, fontSize: 18 }}>Water Scarcity Crisis</h4>
                <p style={{ margin: "10px 0 0 0", fontSize: 14 }}>Over 50% of Indian farmers face water scarcity, leading to crop failures in drought-prone areas and reduced yields.</p>
              </div>
              <div
                style={{
                  background: "linear-gradient(135deg, #4ecdc4, #44a08d)",
                  color: "white",
                  padding: 20,
                  borderRadius: 16,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => e.target.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
              >
                <div style={{ fontSize: 24, marginBottom: 10 }}>🐛</div>
                <h4 style={{ margin: 0, fontSize: 18 }}>Pest & Disease Outbreaks</h4>
                <p style={{ margin: "10px 0 0 0", fontSize: 14 }}>Pest infestations and diseases destroy up to 30% of crops annually due to inadequate pest management and climate change impacts.</p>
              </div>
              <div
                style={{
                  background: "linear-gradient(135deg, #ffeaa7, #fab1a0)",
                  color: "#333",
                  padding: 20,
                  borderRadius: 16,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => e.target.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
              >
                <div style={{ fontSize: 24, marginBottom: 10 }}>🏞️</div>
                <h4 style={{ margin: 0, fontSize: 18 }}>Land Fragmentation Issues</h4>
                <p style={{ margin: "10px 0 0 0", fontSize: 14 }}>Inheritance laws cause land fragmentation, resulting in uneconomical small holdings that hinder modern farming techniques and productivity.</p>
              </div>
              <div
                style={{
                  background: "linear-gradient(135deg, #a29bfe, #6c5ce7)",
                  color: "white",
                  padding: 20,
                  borderRadius: 16,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => e.target.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
              >
                <div style={{ fontSize: 24, marginBottom: 10 }}>🏛️</div>
                <h4 style={{ margin: 0, fontSize: 18 }}>Government Subsidy Delays</h4>
                <p style={{ margin: "10px 0 0 0", fontSize: 14 }}>Bureaucratic delays in government subsidies leave farmers without timely support for seeds, fertilizers, and essential inputs.</p>
              </div>
              <div
                style={{
                  background: "linear-gradient(135deg, #fd79a8, #fdcb6e)",
                  color: "white",
                  padding: 20,
                  borderRadius: 16,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => e.target.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
              >
                <div style={{ fontSize: 24, marginBottom: 10 }}>📦</div>
                <h4 style={{ margin: 0, fontSize: 18 }}>Post-Harvest Losses</h4>
                <p style={{ margin: "10px 0 0 0", fontSize: 14 }}>Lack of proper storage facilities leads to significant post-harvest losses, wasting up to 30% of produce and reducing farmer income.</p>
              </div>
              <div
                style={{
                  background: "linear-gradient(135deg, #00cec9, #55a3ff)",
                  color: "white",
                  padding: 20,
                  borderRadius: 16,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => e.target.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
              >
                <div style={{ fontSize: 24, marginBottom: 10 }}>🎓</div>
                <h4 style={{ margin: 0, fontSize: 18 }}>Limited Education and Training</h4>
                <p style={{ margin: "10px 0 0 0", fontSize: 14 }}>Many farmers lack access to modern agricultural education and training, hindering adoption of sustainable and efficient farming practices.</p>
              </div>
            </div>
          </section>

          <footer
            style={{
              width: "100%",
              textAlign: "center",
              color: "#363637ff",
            }}
          >
            <div
              style={{
                maxWidth: 1100,
                margin: "20px auto",
                padding: 16,
              }}
            >
              <div
                style={{
                  fontWeight: "bold",
                  marginBottom: 8,
                  fontSize: 16,
                  color: "#065f46",
                }}
              >
                Tip: {footerTip}
              </div>
              <b>E-UPAJ</b>
            </div>
            <div
              style={{
                background: "#252525ff",
                color: "white",
                padding: "24px 0",
              }}
            >
              <div
                style={{
                  maxWidth: 1200,
                  margin: "0 auto",
                  textAlign: "center",
                }}
              >
                <p style={{ fontSize: 14 }}>
                  &copy; {new Date().getFullYear()} E-Upaj. All rights reserved.
                </p>
                <div
                  style={{
                    marginTop: 12,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <a href="https://facebook.com" style={{ color: "white" }}>
                    Facebook
                  </a>
                  <a href="https://twitter.com" style={{ color: "white" }}>
                    Twitter
                  </a>
                  <a href="https://instagram.com" style={{ color: "white" }}>
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </footer>

          {showAuth && (
            <div
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  background: "white",
                  padding: 16,
                  borderRadius: 8,
                  width: 360,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <strong>{authMode === "login" ? "Login" : "Sign up"}</strong>
                  <button onClick={() => setShowAuth(false)}>Close</button>
                </div>
                {authMode === "signup" ? (
                  <form
                    onSubmit={handleSignup}
                    style={{ display: "grid", gap: 8, marginTop: 8 }}
                  >
                    <input
                      placeholder="Full name"
                      value={authForm.name}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, name: e.target.value })
                      }
                    />
                    <input
                      placeholder="Father Name"
                      value={authForm.fatherName}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, fatherName: e.target.value })
                      }
                    />
                    <input
                      placeholder="Family ID (e.g. 1ABC1234)"
                      value={authForm.familyID}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, familyID: e.target.value })
                      }
                    />
                    <input
                      placeholder="Phone"
                      value={authForm.phone}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, phone: e.target.value })
                      }
                    />
                    <select
                      value={authForm.district}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, district: e.target.value })
                      }
                    >
                      <option value="">Select District</option>
                      {Object.entries(DISTRICTS).map(([state, districts]) => (
                        <optgroup key={state} label={state}>
                          {districts.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <input
                      placeholder="Email"
                      value={authForm.email}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, email: e.target.value })
                      }
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      value={authForm.password}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, password: e.target.value })
                      }
                    />
                    {authMsg && <div style={{ color: "red" }}>{authMsg}</div>}
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        type="submit"
                        style={{
                          background: "#16a34a",
                          color: "white",
                          padding: 8,
                        }}
                      >
                        Create account
                      </button>
                      <button
                        type="button"
                        onClick={() => setAuthMode("login")}
                      >
                        Switch to login
                      </button>
                    </div>
                  </form>
                ) : (
                  <form
                    onSubmit={handleLogin}
                    style={{ display: "grid", gap: 8, marginTop: 8 }}
                  >
                    <input
                      placeholder="Email"
                      value={authForm.email}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, email: e.target.value })
                      }
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      value={authForm.password}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, password: e.target.value })
                      }
                    />
                    {authMsg && <div style={{ color: "red" }}>{authMsg}</div>}
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        type="submit"
                        style={{
                          background: "#16a34a",
                          color: "white",
                          padding: 8,
                        }}
                      >
                        Login
                      </button>
                      <button
                        type="button"
                        onClick={() => setAuthMode("signup")}
                      >
                        Switch to sign up
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          {/* Logged in UI */}
          <nav
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              padding: "20px 24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "linear-gradient(135deg, #065f46 0%, #047857 100%)",
              borderRadius: 12,
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              marginBottom: 24,
              border: "1px solid #22c55e",
            }}
          >
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <img
                src="https://image2url.com/images/1758022113404-4c593157-1889-470a-b9b9-ba343b319caf.png"
                alt="E-Upaj Logo"
                style={{ width: 56, height: 56, borderRadius: 10 }}
              />
              <div>
                <div style={{ fontWeight: 700, color: "white" }}>E-Upaj</div>
                <div style={{ fontSize: 12, color: "#e0f2fe" }}>
                  Bridging Farmers and Government with AI
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button
                onClick={() => setActiveTab("dashboard")}
                style={{
                  padding: "8px 12px",
                  background: activeTab === "dashboard" ? "#dbeafe" : "rgba(255,255,255,0.2)",
                  color: activeTab === "dashboard" ? "#1e40af" : "white",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab("expenses")}
                style={{
                  padding: "8px 12px",
                  background: activeTab === "expenses" ? "#dbeafe" : "rgba(255,255,255,0.2)",
                  color: activeTab === "expenses" ? "#1e40af" : "white",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Expenses
              </button>
              <button
                onClick={() => setActiveTab("shop")}
                style={{
                  padding: "8px 12px",
                  background: activeTab === "shop" ? "#dbeafe" : "rgba(255,255,255,0.2)",
                  color: activeTab === "shop" ? "#1e40af" : "white",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Shop
              </button>
              <button
                onClick={() => setActiveTab("health")}
                style={{
                  padding: "8px 12px",
                  background: activeTab === "health" ? "#dbeafe" : "rgba(255,255,255,0.2)",
                  color: activeTab === "health" ? "#1e40af" : "white",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Crop Health
              </button>
              <button
                onClick={() => setActiveTab("profit")}
                style={{
                  padding: "8px 12px",
                  background: activeTab === "profit" ? "#dbeafe" : "rgba(255,255,255,0.2)",
                  color: activeTab === "profit" ? "#1e40af" : "white",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Profit Estimator
              </button>
              <button
                onClick={() => setActiveTab("AI BOT")}
                style={{
                  padding: "8px 12px",
                  background: activeTab === "AI BOT" ? "#bbf7d0" : "rgba(255,255,255,0.2)",
                  color: activeTab === "AI BOT" ? "#065f46" : "white",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                AI Crop Recognition
              </button>
              <button
                onClick={() => setShowProfile(true)}
                style={{
                  padding: "8px 12px",
                  background: "rgba(255,255,255,0.2)",
                  color: "white",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Profile
              </button>
              <button
                onClick={handleLogout}
                style={{
                  padding: "8px 12px",
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Logout
              </button>
            </div>
          </nav>


          <main style={{ maxWidth: 1200, margin: "24px auto", padding: 24, background: "#f8fafc", borderRadius: 16, boxShadow: "0 8px 24px rgba(0,0,0,0.08)", border: "1px solid #e2e8f0" }}>
            {/* Dashboard */}
            {activeTab === "dashboard" && (
              <section
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    background: "white",
                    padding: 40,
                    borderRadius: 16,
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <h3 style={{ color: "#0f172a", marginBottom: 20, fontSize: 36, fontWeight: "bold" }}>
                    Quick Insights
                  </h3>
                  <div style={{ display: "grid", gap: 8 }}>
                    <div>
                      Total crops: <strong>{crops.length}</strong>
                    </div>
                    <div>
                      Total expenses:{" "}
                      <strong>
                        ₹
                        {expenses.reduce(
                          (s, e) => s + Number(e.amount || 0),
                          0
                        )}
                      </strong>
                    </div>
                    <div>
                      Items in cart:{" "}
                      <strong>
                        {cart.reduce((s, p) => s + (p.qty || 0), 0)}
                      </strong>
                    </div>
                    <div>
                      Location: <strong>{profile.location || "Not set"}</strong>
                    </div>
                    <div>
                      Weather:{" "}
                      <strong>
                        {weather
                          ? `${weather.main.temp}°C, ${weather.weather[0].main}`
                          : "Not fetched"}
                      </strong>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: "white",
                    padding: 40,
                    borderRadius: 16,
                    border: "1px solid #e2e8f0",
                  }}
                >

                  <h3 style={{ color: "#0f172a", marginBottom: 20, fontSize: 36, fontWeight: "bold" }}>
                    Crop Management
                  </h3>
                  <div>
                    {crops.length === 0 && <div>No crops yet.</div>}
                    {crops.map((c, idx) => (
                      <div
                        key={c.id}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          padding: 8,
                          border: "1px solid #eef2e7",
                          borderRadius: 6,
                          marginTop: 8,
                        }}
                      >
                        <div>
                          <strong>{c.name}</strong>
                          <div style={{ fontSize: 12, color: "#6b7280" }}>
                            Planted: {formatDate(c.plantedOn)} • Expected:{" "}
                            {c.expectedCutDate || "—"}
                          </div>
                        </div>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button
                            onClick={() => {
                              setSelectedCropIdx(idx);
                              setActiveTab("crop");
                            }}
                          >
                            Open
                          </button>
                          <button
                            onClick={() =>
                              setCrops((p) => p.filter((_, i) => i !== idx))
                            }
                            style={{ color: "#b91c1c" }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      marginTop: 12,
                      borderTop: "1px solid #eef2e7",
                      paddingTop: 12,
                    }}
                  >
                    <h4>Add Crop</h4>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        addCrop(cropForm);
                        setCropForm({
                          name: "",
                          plantedOn: "",
                          expectedCutDate: "",
                        });
                      }}
                      style={{ display: "grid", gap: 12 }}
                    >
                      <div>
                        <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Crop Name</label>
                        <input
                          placeholder="Enter crop name"
                          value={cropForm.name}
                          onChange={(e) =>
                            setCropForm({ ...cropForm, name: e.target.value })
                          }
                          style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }}
                          onFocus={(e) => e.target.style.borderColor = '#10b981'}
                          onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                        />
                      </div>
                      <div style={{ display: "flex", gap: 12 }}>
                        <div style={{ flex: 1 }}>
                          <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Seeding Date</label>
                          <input
                            type="date"
                            value={cropForm.plantedOn}
                            onChange={(e) =>
                              setCropForm({ ...cropForm, plantedOn: e.target.value })
                            }
                            style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }}
                            onFocus={(e) => e.target.style.borderColor = '#10b981'}
                            onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                          />
                        </div>
                        <div style={{ flex: 1 }}>
                          <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Expected Harvesting Date</label>
                          <input
                            type="date"
                            value={cropForm.expectedCutDate}
                            onChange={(e) =>
                              setCropForm({ ...cropForm, expectedCutDate: e.target.value })
                            }
                            style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }}
                            onFocus={(e) => e.target.style.borderColor = '#10b981'}
                            onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        style={{
                          background: "linear-gradient(135deg, #10b981, #059669)",
                          color: "white",
                          padding: 12,
                          borderRadius: 8,
                          border: "none",
                          cursor: "pointer",
                          fontSize: 16,
                          fontWeight: "bold",
                          transition: "background 0.3s ease",
                        }}
                        onMouseEnter={(e) => e.target.style.background = "linear-gradient(135deg, #059669, #047857)"}
                        onMouseLeave={(e) => e.target.style.background = "linear-gradient(135deg, #10b981, #059669)"}
                      >
                        Add Crop
                      </button>
                    </form>
                  </div>
                </div>
              </section>
            )}

            {/* Crop detail */}
            {activeTab === "crop" &&
              selectedCropIdx != null &&
              crops[selectedCropIdx] && (
                <section style={{ background: "linear-gradient(145deg, #ecfdf5, #f0fdf4)", padding: 24, borderRadius: 16, border: "1px solid #e2e8f0" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <h3>{crops[selectedCropIdx].name}</h3>
                    <button onClick={() => setActiveTab("dashboard")}>
                      Back
                    </button>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 12,
                      marginTop: 12,
                    }}
                  >
                    <div
                      style={{
                        background: "white",
                        padding: 12,
                        borderRadius: 8,
                      }}
                    >
                      <h4>Updates</h4>
                      {crops[selectedCropIdx].updates.length === 0 && (
                        <div>No updates yet.</div>
                      )}
                      {crops[selectedCropIdx].updates.map((u, i) => (
                        <div
                          key={i}
                          style={{
                            padding: 8,
                            border: "1px solid #eef2e7",
                            borderRadius: 6,
                            marginTop: 8,
                          }}
                        >
                          <div style={{ fontSize: 12, color: "#6b7280" }}>
                            {u.date}
                          </div>
                          <div>{u.note}</div>
                          {u.addedItems && u.addedItems.length > 0 && (
                            <div
                              style={{
                                fontSize: 13,
                                color: "#6b7280",
                                marginTop: 6,
                              }}
                            >
                              Added:{" "}
                              {u.addedItems
                                .map((it) => `${it.name} x${it.qty}`)
                                .join(", ")}
                            </div>
                          )}
                          {u.expectedCutDate && (
                            <div
                              style={{
                                fontSize: 13,
                                color: "#6b7280",
                                marginTop: 6,
                              }}
                            >
                              Expected cut: {u.expectedCutDate}
                            </div>
                          )}
                        </div>
                      ))}

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const cropId = crops[selectedCropIdx].id;
                          const u = {
                            date:
                              updateForm.date ||
                              new Date().toISOString().slice(0, 10),
                            note: updateForm.note,
                            addedItems: updateForm.addedItems,
                            expectedCutDate: updateForm.expectedCutDate,
                          };
                          addCropUpdate(cropId, u);
                          setUpdateForm({
                            date: "",
                            note: "",
                            addedItems: [],
                            expectedCutDate: "",
                          });
                        }}
                        style={{ marginTop: 12, display: "grid", gap: 12 }}
                      >
                        <div>
                          <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Update Note</label>
                          <textarea
                            placeholder="Describe what you did..."
                            value={updateForm.note}
                            onChange={(e) =>
                              setUpdateForm({
                                ...updateForm,
                                note: e.target.value,
                              })
                            }
                            style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s', resize: 'vertical' }}
                            onFocus={(e) => e.target.style.borderColor = '#10b981'}
                            onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                            rows={3}
                          />
                        </div>
                        <div style={{ display: "flex", gap: 12 }}>
                          <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Date</label>
                            <input
                              type="date"
                              value={updateForm.date}
                              onChange={(e) =>
                                setUpdateForm({
                                  ...updateForm,
                                  date: e.target.value,
                                })
                              }
                              style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }}
                              onFocus={(e) => e.target.style.borderColor = '#10b981'}
                              onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                            />
                          </div>
                          <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Expected Cut Date</label>
                            <input
                              type="date"
                              value={updateForm.expectedCutDate}
                              onChange={(e) =>
                                setUpdateForm({
                                  ...updateForm,
                                  expectedCutDate: e.target.value,
                                })
                              }
                              style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }}
                              onFocus={(e) => e.target.style.borderColor = '#10b981'}
                              onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                            />
                          </div>
                        </div>
                        <div>
                          <div
                            style={{
                              fontSize: 13,
                              color: "#6b7280",
                              marginBottom: 6,
                            }}
                          >
                            Add items used (tap)
                          </div>
                          <div
                            style={{
                              display: "flex",
                              gap: 8,
                              flexWrap: "wrap",
                            }}
                          >
                            {shopItems.map((it) => (
                              <button
                                key={it.id}
                                type="button"
                                onClick={() => {
                                  const found = (
                                    updateForm.addedItems || []
                                  ).find((a) => a.id === it.id);
                                  if (found)
                                    setUpdateForm((prev) => ({
                                      ...prev,
                                      addedItems: prev.addedItems.map((a) =>
                                        a.id === it.id
                                          ? { ...a, qty: a.qty + 1 }
                                          : a
                                      ),
                                    }));
                                  else
                                    setUpdateForm((prev) => ({
                                      ...prev,
                                      addedItems: [
                                        ...(prev.addedItems || []),
                                        { id: it.id, name: it.name, qty: 1 },
                                      ],
                                    }));
                                }}
                                style={{ padding: 6 }}
                              >
                                {it.name}
                              </button>
                            ))}
                          </div>
                        </div>

                        <button
                          type="submit"
                          style={{
                            background: "#16a34a",
                            color: "white",
                            padding: 8,
                          }}
                        >
                          Add Update
                        </button>
                      </form>
                    </div>

                    <div
                      style={{
                        background: "white",
                        padding: 12,
                        borderRadius: 8,
                      }}
                    >
                      <h4>Growth Records</h4>
                      {crops[selectedCropIdx].growthRecords.length === 0 && (
                        <div>No growth readings yet.</div>
                      )}
                      {crops[selectedCropIdx].growthRecords.map((g, i) => (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            padding: 8,
                            border: "1px solid #eef2e7",
                            borderRadius: 6,
                            marginTop: 8,
                          }}
                        >
                          <div style={{ fontSize: 13 }}>{g.date}</div>
                          <div style={{ fontWeight: 700 }}>{g.heightCm} cm</div>
                        </div>
                      ))}

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          addGrowth(crops[selectedCropIdx].id, {
                            date:
                              growthForm.date ||
                              new Date().toISOString().slice(0, 10),
                            heightCm: growthForm.heightCm,
                          });
                          setGrowthForm({ date: "", heightCm: "" });
                        }}
                        style={{ marginTop: 12, display: "flex", gap: 8 }}
                      >
                        <input
                          type="date"
                          value={growthForm.date}
                          onChange={(e) =>
                            setGrowthForm({
                              ...growthForm,
                              date: e.target.value,
                            })
                          }
                        />
                        <input
                          placeholder="Height (cm)"
                          value={growthForm.heightCm}
                          onChange={(e) =>
                            setGrowthForm({
                              ...growthForm,
                              heightCm: e.target.value,
                            })
                          }
                        />
                        <button
                          type="submit"
                          style={{
                            background: "#16a34a",
                            color: "white",
                            padding: 8,
                          }}
                        >
                          Add
                        </button>
                      </form>
                    </div>

                    <div
                      style={{
                        background: "white",
                        padding: 12,
                        borderRadius: 8,
                      }}
                    >
                      <h4>Used Items</h4>
                      {crops[selectedCropIdx].usedItems.length === 0 && (
                        <div>No items added yet.</div>
                      )}
                      {crops[selectedCropIdx].usedItems.map((it, i) => (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            padding: 8,
                            border: "1px solid #eef2e7",
                            borderRadius: 6,
                            marginTop: 8,
                          }}
                        >
                          <div>{it.name}</div>
                          <div>Qty: {it.qty}</div>
                        </div>
                      ))}

                      <div style={{ marginTop: 12 }}>
                        <div
                          style={{
                            fontSize: 13,
                            color: "#6b7280",
                            marginBottom: 6,
                          }}
                        >
                          Add items (tap)
                        </div>
                        <div
                          style={{
                            display: "flex",
                            gap: 8,
                            flexWrap: "wrap",
                          }}
                        >
                          {shopItems.map((it) => (
                            <button
                              key={it.id}
                              type="button"
                              onClick={() =>
                                addItemToCrop(crops[selectedCropIdx].id, {
                                  id: it.id,
                                  name: it.name,
                                  qty: 1,
                                })
                              }
                              style={{ padding: 6 }}
                            >
                              {it.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )}

            {/* Expenses */}
            {activeTab === "expenses" && (
              <section
                style={{
                  background: "white",
                  padding: 32,
                  borderRadius: 20,
                  border: "1px solid #e2e8f0",
                }}
              >
                <h3 style={{ color: "#0f172a", marginBottom: 24, fontSize: 32, fontWeight: "bold" }}>
                  Expense Tracking
                </h3>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addExpense(expenseForm);
                    setExpenseForm({
                      date: "",
                      type: "Seeds",
                      itemName: "",
                      amount: "",
                      note: "",
                      usedProductId: "",
                      usedQty: "",
                    });
                  }}
                  style={{ display: "grid", gap: 12 }}
                >
                  <div style={{ display: "flex", gap: 12 }}>
                    <input
                      type="date"
                      value={expenseForm.date}
                      onChange={(e) =>
                        setExpenseForm({ ...expenseForm, date: e.target.value })
                      }
                      style={{ flex: 1, padding: 8, borderRadius: 8, border: "1px solid #d1d5db" }}
                    />
                    <select
                      value={expenseForm.type}
                      onChange={(e) =>
                        setExpenseForm({ ...expenseForm, type: e.target.value })
                      }
                      style={{ flex: 1, padding: 8, borderRadius: 8, border: "1px solid #d1d5db" }}
                    >
                      {EXPENSE_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <input
                      placeholder="Amount"
                      type="number"
                      value={expenseForm.amount}
                      onChange={(e) =>
                        setExpenseForm({
                          ...expenseForm,
                          amount: e.target.value,
                        })
                      }
                      style={{ flex: 1, padding: 8, borderRadius: 8, border: "1px solid #d1d5db" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <input
                      placeholder="Item / Product name"
                      value={expenseForm.itemName}
                      onChange={(e) =>
                        setExpenseForm({
                          ...expenseForm,
                          itemName: e.target.value,
                        })
                      }
                      style={{ flex: 2, padding: 8, borderRadius: 8, border: "1px solid #d1d5db" }}
                    />
                    <select
                      value={expenseForm.usedProductId}
                      onChange={(e) =>
                        setExpenseForm({
                          ...expenseForm,
                          usedProductId: e.target.value,
                        })
                      }
                      style={{ flex: 1, padding: 8, borderRadius: 8, border: "1px solid #d1d5db" }}
                    >
                      <option value="">Use product (optional)</option>
                      {shopItems.map((it) => (
                        <option key={it.id} value={it.id}>
                          {it.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    placeholder="Note"
                    value={expenseForm.note}
                    onChange={(e) =>
                      setExpenseForm({ ...expenseForm, note: e.target.value })
                    }
                    style={{ padding: 8, borderRadius: 8, border: "1px solid #d1d5db", marginBottom: 12 }}
                  />
                  <div style={{ display: "flex", gap: 12 }}>
                    <input
                      placeholder="Used qty (if chosen)"
                      value={expenseForm.usedQty}
                      onChange={(e) =>
                        setExpenseForm({
                          ...expenseForm,
                          usedQty: e.target.value,
                        })
                      }
                      style={{ flex: 1, padding: 8, borderRadius: 8, border: "1px solid #d1d5db" }}
                    />
                    <button
                      type="submit"
                      style={{
                        background: "#16a34a",
                        color: "white",
                        padding: 12,
                        borderRadius: 8,
                        border: "none",
                        cursor: "pointer",
                        transition: "background 0.3s ease",
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = "#059669"}
                      onMouseLeave={e => e.currentTarget.style.background = "#16a34a"}
                    >
                      Add Expense
                    </button>
                  </div>
                </form>

                <div style={{ marginTop: 20 }}>
                  {expenses.length === 0 && <div>No expenses recorded.</div>}
                  {expenses.map((e) => (
                    <div
                      key={e.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: 12,
                        border: "1px solid #eef2e7",
                        borderRadius: 8,
                        marginTop: 12,
                        background: "white",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, color: "#065f46" }}>
                          {e.itemName || e.type}
                        </div>
                        <div style={{ fontSize: 12, color: "#6b7280" }}>
                          {e.date} • {e.note}
                        </div>
                      </div>
                      <div style={{ fontWeight: 700, color: "#065f46" }}>₹{e.amount}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Shop */}
            {activeTab === "shop" && !showCartModal && (
              <section
                style={{
                  position: "relative",
                }}
              >
                <div
                  style={{
                    background: "white",
                    padding: 32,
                    borderRadius: 20,
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <h3 style={{ color: "#0f172a", marginBottom: 24, fontSize: 32, fontWeight: "bold" }}>
                    Agricultural Marketplace
                  </h3>
                  <button onClick={() => setShowCartModal(true)} style={{ position: 'absolute', top: 20, right: 20, background: '#2563eb', color: 'white', border: 'none', borderRadius: 50, width: 50, height: 50, fontSize: 20, cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>🛒</button>
                  <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: 20, fontWeight: "bold", color: "#0f172a" }}>Products</div>
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={{ padding: 8, borderRadius: 8, border: "1px solid #d1d5db", width: 200 }}
                    />
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                      gap: 15,
                    }}
                  >
                    {shopItems.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map((p) => (
                      <div
                        key={p.id}
                        style={{
                          padding: 15,
                          borderRadius: 12,
                          background: "white",
                          border: "1px solid #d1d5db",
                        }}
                      >
                        <img src="https://via.placeholder.com/200x150?text=Product" alt={p.name} style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 8, marginBottom: 12 }} />
                        <div style={{ fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>{p.name}</div>
                        <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 8 }}>{p.desc}</p>
                        <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
                          <span style={{ color: "#fbbf24", fontSize: 16 }}>★★★★☆</span>
                          <span style={{ fontSize: 12, color: "#6b7280", marginLeft: 4 }}>(4.5)</span>
                        </div>
                        <div style={{ fontSize: 13, color: "#4b5563", marginBottom: 12 }}>
                          ₹{p.price} • Stock: {p.qty ?? p.stock ?? "—"}
                        </div>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button
                            onClick={() => addToCart(p)}
                            style={{
                              padding: "8px 12px",
                              background: "#2563eb",
                              color: "white",
                              border: "none",
                              borderRadius: 8,
                              cursor: "pointer",
                            }}
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}
            {activeTab === "shop" && showCartModal && (
              <section
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: "rgba(0,0,0,0.5)",
                  zIndex: 1000,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    background: "white",
                    padding: 32,
                    borderRadius: 20,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                    maxWidth: 400,
                    width: "90%",
                    position: "relative",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <button
                    onClick={() => setShowCartModal(false)}
                    style={{
                      position: "absolute",
                      top: 20,
                      right: 20,
                      background: "none",
                      border: "none",
                      fontSize: 24,
                      color: "#6b7280",
                      cursor: "pointer",
                    }}
                  >
                    ×
                  </button>
                  <h4 style={{ color: "#0f172a", marginBottom: 24, fontSize: 28, fontWeight: "bold" }}>
                    Shopping Cart
                  </h4>
                  {cart.length === 0 && <div style={{ color: "#6b7280" }}>Cart is empty</div>}
                  {cart.map((it) => (
                    <div
                      key={it.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: 12,
                        borderRadius: 8,
                        border: "1px solid #eef2e7",
                        marginTop: 12,
                        background: "white",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, color: "#1e40af" }}>{it.name}</div>
                        <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>
                          Qty:{" "}
                          <input
                            style={{ width: 60, padding: 4, borderRadius: 4, border: "1px solid #d1d5db" }}
                            type="number"
                            value={it.qty}
                            min={1}
                            onChange={(e) =>
                              changeCartQty(it.id, Number(e.target.value))
                            }
                          />
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontWeight: 700, color: "#1e40af" }}>₹{(it.price || 0) * it.qty}</div>
                        <div>
                          <button
                            onClick={() => removeFromCart(it.id)}
                            style={{
                              marginTop: 6,
                              color: "#dc2626",
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              textDecoration: "underline",
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  {cart.length > 0 && (
                    <div style={{ marginTop: 20 }}>
                      <div style={{ fontWeight: 700, fontSize: 18, color: "#1e40af" }}>
                        Total: ₹
                        {cart.reduce((s, p) => s + (p.price || 0) * p.qty, 0)}
                      </div>
                      <div style={{ marginTop: 12, display: "flex", gap: 12 }}>
                        <button
                          onClick={checkoutCart}
                          style={{
                            background: "#2563eb",
                            color: "white",
                            padding: "10px 16px",
                            borderRadius: 8,
                            border: "none",
                            cursor: "pointer",
                            transition: "background 0.3s ease",
                          }}
                          onMouseEnter={e => e.currentTarget.style.background = "#1e40af"}
                          onMouseLeave={e => e.currentTarget.style.background = "#2563eb"}
                        >
                          Checkout
                        </button>
                        <button
                          onClick={() => setCart([])}
                          style={{
                            padding: "10px 16px",
                            borderRadius: 8,
                            border: "1px solid #d1d5db",
                            background: "white",
                            cursor: "pointer",
                            transition: "background 0.3s ease",
                          }}
                          onMouseEnter={e => e.currentTarget.style.background = "#f3f4f6"}
                          onMouseLeave={e => e.currentTarget.style.background = "white"}
                        >
                          Clear
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}
            {/*footer*/}
            {/* Crop Health */}
            {activeTab === "health" && (
              <section
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
                  gap: 24,
                  background: "white",
                  padding: 24,
                  borderRadius: 16,
                  border: "1px solid #e2e8f0",
                }}
              >
                {crops.map((c) => {
                  const a = analyzeCrop(c);
                  return (
                    <div
                      key={c.id}
                      style={{
                        background: "white",
                        padding: 12,
                        borderRadius: 8,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700 }}>{c.name}</div>
                          <div style={{ fontSize: 12, color: "#6b7280" }}>
                            Planted: {formatDate(c.plantedOn)}
                          </div>
                        </div>
                        <div
                          style={{
                            padding: "4px 8px",
                            borderRadius: 8,
                            background:
                              a.status === "Good"
                                ? "#bbf7d0"
                                : a.status === "Below Average"
                                  ? "#fde68a"
                                  : "#fecaca",
                          }}
                        >
                          {a.status}
                        </div>
                      </div>
                      <div style={{ marginTop: 8 }}>
                        {a.advice.map((ad, i) => (
                          <div key={i}>• {ad}</div>
                        ))}
                      </div>
                      <div style={{ marginTop: 8 }}>
                        <button
                          onClick={() => {
                            const idx = crops.findIndex((x) => x.id === c.id);
                            setSelectedCropIdx(idx);
                            setActiveTab("crop");
                          }}
                          style={{ padding: 6 }}
                        >
                          Open
                        </button>
                      </div>
                    </div>
                  );
                })}
                {crops.length === 0 && (
                  <div style={{ color: "#6b7280" }}>
                    Add crops to start health tracking.
                  </div>
                )}
              </section>
            )}

            {/* Profit Estimator */}
            {activeTab === "profit" && (
              <section
                className="profit-print"
                style={{
                  background: "linear-gradient(135deg, #ffffffff, #ffffffff)",
                  padding: 24,
                  borderRadius: 20,
                  border: "1px solid #ffffffff",
                  boxShadow: "0 8px 24px rgba(255, 255, 255, 0.3)",
                  color: "#064e3b",
                  fontWeight: "600",
                }}
              >
                <h3 style={{ fontSize: 32, marginBottom: 20, fontWeight: "bold", textAlign: "center" }}>
                  Profit Estimator
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                    gap: 16,
                    marginBottom: 20,
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <label htmlFor="acres" style={{ marginBottom: 6, fontWeight: "bold" }}>🌾 Acres</label>
                    <input
                      id="acres"
                      placeholder="Enter acres"
                      value={profitForm.acres}
                      onChange={(e) =>
                        setProfitForm({ ...profitForm, acres: e.target.value })
                      }
                      style={{
                        padding: 12,
                        borderRadius: 8,
                        border: "1px solid #34d399",
                        fontSize: 16,
                        outline: "none",
                        transition: "border-color 0.3s",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#059669")}
                      onBlur={(e) => (e.target.style.borderColor = "#34d399")}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <label htmlFor="investment" style={{ marginBottom: 6, fontWeight: "bold" }}>💰 Total Investment (₹)</label>
                    <input
                      id="investment"
                      placeholder="Enter investment"
                      value={profitForm.investment}
                      onChange={(e) =>
                        setProfitForm({
                          ...profitForm,
                          investment: e.target.value,
                        })
                      }
                      style={{
                        padding: 12,
                        borderRadius: 8,
                        border: "1px solid #34d399",
                        fontSize: 16,
                        outline: "none",
                        transition: "border-color 0.3s",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#059669")}
                      onBlur={(e) => (e.target.style.borderColor = "#34d399")}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <label htmlFor="salePerAcre" style={{ marginBottom: 6, fontWeight: "bold" }}>📈 Expected Sale per Acre (₹)</label>
                    <input
                      id="salePerAcre"
                      placeholder="Enter sale per acre"
                      value={profitForm.salePerAcre}
                      onChange={(e) =>
                        setProfitForm({
                          ...profitForm,
                          salePerAcre: e.target.value,
                        })
                      }
                      style={{
                        padding: 12,
                        borderRadius: 8,
                        border: "1px solid #34d399",
                        fontSize: 16,
                        outline: "none",
                        transition: "border-color 0.3s",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#059669")}
                      onBlur={(e) => (e.target.style.borderColor = "#34d399")}
                    />
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <button
                    onClick={calculateProfit}
                    style={{
                      background: "#059669",
                      color: "white",
                      padding: "12px 24px",
                      borderRadius: 12,
                      border: "none",
                      cursor: "pointer",
                      fontWeight: "bold",
                      fontSize: 18,
                      transition: "background 0.3s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#047857")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "#059669")}
                  >
                    Calculate
                  </button>
                </div>

                {profitResult ? (
                  <div
                    style={{
                      marginTop: 24,
                      background: "white",
                      borderRadius: 12,
                      padding: 20,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      color: profitResult.profit >= 0 ? "#059669" : "#dc2626",
                      fontWeight: "bold",
                      fontSize: 20,
                      textAlign: "center",
                    }}
                  >
                    <div>Revenue: ₹{profitResult.revenue}</div>
                    <div>Profit: ₹{profitResult.profit}</div>
                    <canvas
                      ref={canvasRef}
                      width={420}
                      height={220}
                      style={{ marginTop: 12, borderRadius: 12, border: "1px solid #e6f4ea" }}
                    />
                    <div style={{ marginTop: 16, display: "flex", justifyContent: "center", gap: 16 }}>
                      <button
                        onClick={exportProfitCSV}
                        style={{
                          padding: "10px 16px",
                          background: "#2563eb",
                          color: "white",
                          borderRadius: 8,
                          border: "none",
                          cursor: "pointer",
                          fontWeight: "bold",
                          transition: "background 0.3s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "#1e40af")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "#2563eb")}
                      >
                        Download CSV
                      </button>
                      <button
                        onClick={() => window.print()}
                        style={{
                          padding: "10px 16px",
                          borderRadius: 8,
                          border: "1px solid #d1d5db",
                          cursor: "pointer",
                          fontWeight: "bold",
                          background: "white",
                          color: "#064e3b",
                          transition: "background 0.3s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "#f3f4f6")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
                      >
                        Print / Save PDF
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={{ marginTop: 12, color: "#064e3b", fontWeight: "600", textAlign: "center" }}>
                    Enter inputs and press Calculate to see results and chart.
                  </div>
                )}
              </section>
            )}

            {/* AI BOT */}
            {activeTab === "AI BOT" && (
              <section
                style={{
                  background: "white",
                  padding: 20,
                  borderRadius: 12,
                  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                  maxWidth: 900, // increased width for side-by-side layout
                  margin: "20px auto",
                  textAlign: "center",
                }}
              >
                <h3 style={{ marginBottom: 12 }}>🌱 Crop Diagnosis</h3>
                <p style={{ color: "#555", marginBottom: 16 }}>
                  Upload a photo of your crop and let AI detect diseases & remedies.
                </p>

                {/* Upload Button */}
                <label
                  style={{
                    display: "inline-block",
                    padding: "10px 18px",
                    background: loading ? "#9E9E9E" : "#4CAF50",
                    color: "white",
                    borderRadius: 8,
                    cursor: loading ? "not-allowed" : "pointer",
                    fontWeight: "bold",
                    transition: "0.3s",
                    marginBottom: 20,
                  }}
                >
                  📷 {loading ? "Analyzing..." : "Upload Crop Image"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (event) => {
                      const file = event.target.files[0];
                      if (!file) return;

                      setLoading(true);
                      setError("");
                      setDisplayedText("");

                      try {
                        // Convert image → base64
                        const toBase64 = (file) =>
                          new Promise((resolve, reject) => {
                            const reader = new FileReader();
                            reader.readAsDataURL(file);
                            reader.onload = () =>
                              resolve(reader.result.split(",")[1]); // remove prefix
                            reader.onerror = (error) => reject(error);
                          });
                        setPreview(URL.createObjectURL(file));
                        const base64Image = await toBase64(file);

                        // Send to FastAPI API
                        const response = await fetch("http://127.0.0.1:8000/diagnose", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ image_base64: base64Image }),
                        });

                        if (!response.ok) throw new Error("Failed to analyze image");

                        const data = await response.json();

                        // Format output text
                        const formatted = `
🌱 Crop: ${data.crop}
😷 Disease: ${data.disease}
📖 Description: ${data.description}

🛠 Remedies:
${data.remedies.map((r, i) => `  ${i + 1}. ${r}`).join("\n")}

💊 Medicines:
${data.medicines.map((m, i) => `  ${i + 1}. ${m}`).join("\n")}

⏳ Harvest Time: ${data.harvest_time}
            `;

                        setDisplayedText(formatted);
                      } catch (err) {
                        setError(err.message || "Something went wrong");
                      } finally {
                        setLoading(false);
                      }
                    }}
                    disabled={loading}
                    style={{ display: "none" }}
                  />
                </label>

                {/* Flexbox Layout: Analysis (Left) + Image (Right) */}
                <div style={{ display: "flex", gap: "20px", alignItems: "flex-start", justifyContent: "center" }}>
                  {/* Left side - Text Results */}
                  <div style={{ flex: 1, textAlign: "left" }}>
                    {loading && (
                      <p style={{ marginTop: 20, color: "#666" }}>⏳ Analyzing your crop...</p>
                    )}

                    {error && (
                      <p style={{ marginTop: 20, color: "red", fontWeight: "bold" }}>{error}</p>
                    )}

                    {displayedText && (
                      <div
                        style={{
                          marginTop: 0,
                          padding: 16,
                          borderRadius: 8,
                          background: "#f9f9f9",
                          fontFamily: "monospace",
                          whiteSpace: "pre-wrap",
                        }}
                      >
                        {displayedText}
                      </div>
                    )}
                  </div>

                  {/* Right side - Image Preview */}
                  {preview && (
                    <div style={{ flex: 1 }}>
                      <img
                        src={preview}
                        alt="Uploaded Crop"
                        style={{
                          width: "80%",
                          borderRadius: 8,
                          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                  )}
                </div>
              </section>
            )}


          </main>

          {/* Profile modal */}
          {showProfile && (
            <div
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 500,
                  background: "white",
                  padding: 30,
                  borderRadius: 16,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                  border: "1px solid #e2e8f0",
                  position: "relative",
                }}
              >
                <button
                  onClick={() => setShowProfile(false)}
                  style={{
                    position: "absolute",
                    top: 20,
                    right: 20,
                    background: "none",
                    border: "none",
                    fontSize: 24,
                    color: "#6b7280",
                    cursor: "pointer",
                  }}
                >
                  ×
                </button>
                <div style={{ textAlign: 'center', marginBottom: 30 }}>
                  <img src="https://image2url.com/images/1758022113404-4c593157-1889-470a-b9b9-ba343b319caf.png" alt="E-Upaj Logo" style={{ width: 64, height: 64, marginBottom: 15 }} />
                  <h3 style={{ color: '#065f46', fontWeight: 'bold', fontSize: 24, margin: 0 }}>Profile</h3>
                  <p style={{ color: '#6b7280', fontSize: 14, margin: '10px 0 0 0' }}>View your personal information.</p>
                </div>

                <div style={{ display: "grid", gap: 20 }}>
                  <div style={{ display: "flex", gap: 15 }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Name</label>
                      <input
                        value={profile.name || user.name || ""}
                        disabled
                        style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, backgroundColor: '#f9fafb', color: '#374151' }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Father Name</label>
                      <input
                        value={profile.fatherName || ""}
                        disabled
                        style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, backgroundColor: '#f9fafb', color: '#374151' }}
                      />
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 15 }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Family ID</label>
                      <input
                        value={profile.familyID || ""}
                        disabled
                        style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, backgroundColor: '#f9fafb', color: '#374151' }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Phone</label>
                      <input
                        value={profile.phone || user.phone || ""}
                        disabled
                        style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, backgroundColor: '#f9fafb', color: '#374151' }}
                      />
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 15 }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>District</label>
                      <input
                        value={profile.district || ""}
                        disabled
                        style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, backgroundColor: '#f9fafb', color: '#374151' }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Email</label>
                      <input
                        value={profile.email || user.email || ""}
                        disabled
                        style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, backgroundColor: '#f9fafb', color: '#374151' }}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Location</label>
                    <select
                      value={profile.location || ""}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          location: e.target.value,
                        }))
                      }
                      style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }}
                      onFocus={(e) => e.target.style.borderColor = '#10b981'}
                      onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    >
                      <option value="">Select Location</option>
                      {Object.entries(DISTRICTS).map(([state, districts]) => (
                        <optgroup key={state} label={state}>
                          {districts.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                  <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                    <button
                      onClick={() => fetchWeather(profile.location)}
                      style={{
                        flex: 1,
                        padding: 12,
                        background: "linear-gradient(135deg, #10b981, #059669)",
                        color: "white",
                        border: "none",
                        borderRadius: 8,
                        fontSize: 16,
                        fontWeight: "bold",
                        cursor: "pointer",
                        transition: "background 0.3s ease",
                      }}
                      onMouseEnter={(e) => e.target.style.background = 'linear-gradient(135deg, #059669, #047857)'}
                      onMouseLeave={(e) => e.target.style.background = 'linear-gradient(135deg, #10b981, #059669)'}
                    >
                      Fetch Weather
                    </button>
                  </div>

                  <div
                    style={{
                      padding: 16,
                      borderRadius: 8,
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                    }}
                  >
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#065f46', marginBottom: 8 }}>Weather Information</div>
                    {weather ? (
                      <div style={{ fontSize: 14, color: '#374151' }}>
                        {weather.name}: {weather.main.temp}°C — {weather.weather[0].description}
                      </div>
                    ) : (
                      <div style={{ fontSize: 14, color: "#6b7280" }}>
                        No weather data available. Enter location and fetch weather.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {showLoginModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'white', padding: 40, borderRadius: 16, boxShadow: '0 20px 40px rgba(0,0,0,0.15)', maxWidth: 400, width: '90%', position: 'relative', border: '1px solid #e2e8f0' }}>
            <button onClick={() => setShowLoginModal(false)} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', fontSize: 24, color: '#6b7280', cursor: 'pointer' }}>×</button>
            <div style={{ textAlign: 'center', marginBottom: 30 }}>
              <img src="https://image2url.com/images/1758022113404-4c593157-1889-470a-b9b9-ba343b319caf.png" alt="E-Upaj Logo" style={{ width: 64, height: 64, marginBottom: 15 }} />
              <h3 style={{ color: '#065f46', fontWeight: 'bold', fontSize: 24, margin: 0 }}>Login to E-Upaj</h3>
              <p style={{ color: '#6b7280', fontSize: 14, margin: '10px 0 0 0' }}>Welcome back! Please sign in to your account.</p>
            </div>
            <form onSubmit={(e) => { if (handleLogin(e)) setShowLoginModal(false); }}>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Email</label>
                <input type="email" placeholder="Enter your email" value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#10b981'} onBlur={(e) => e.target.style.borderColor = '#d1d5db'} />
              </div>
              <div style={{ marginBottom: 30 }}>
                <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Password</label>
                <input type="password" placeholder="Enter your password" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#10b981'} onBlur={(e) => e.target.style.borderColor = '#d1d5db'} />
              </div>
              <button type="submit" style={{ width: '100%', padding: 12, background: 'linear-gradient(135deg, #10b981, #059669)', color: 'white', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 'bold', cursor: 'pointer', transition: 'background 0.3s ease' }} onMouseEnter={(e) => e.target.style.background = 'linear-gradient(135deg, #059669, #047857)'} onMouseLeave={(e) => e.target.style.background = 'linear-gradient(135deg, #10b981, #059669)'}>Login</button>
            </form>
            <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#6b7280' }}>Don't have an account? <button onClick={() => { setShowLoginModal(false); setShowSignUpModal(true); }} style={{ background: 'none', border: 'none', color: '#10b981', cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }}>Sign Up</button></p>
          </div>
        </div>
      )}

      {showSignUpModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'white', padding: 30, borderRadius: 16, boxShadow: '0 20px 40px rgba(0,0,0,0.15)', maxWidth: 400, width: '90%', maxHeight: '90vh', overflowY: 'auto', position: 'relative', border: '1px solid #e2e8f0' }}>
            <button onClick={() => setShowSignUpModal(false)} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', fontSize: 24, color: '#6b7280', cursor: 'pointer' }}>×</button>
            <div style={{ textAlign: 'center', marginBottom: 30 }}>
              <img src="https://image2url.com/images/1758022113404-4c593157-1889-470a-b9b9-ba343b319caf.png" alt="E-Upaj Logo" style={{ width: 64, height: 64, marginBottom: 15 }} />
              <h3 style={{ color: '#065f46', fontWeight: 'bold', fontSize: 24, margin: 0 }}>Sign Up for E-Upaj</h3>
              <p style={{ color: '#6b7280', fontSize: 14, margin: '10px 0 0 0' }}>Create your account to get started.</p>
            </div>
            <form onSubmit={(e) => { if (handleSignup(e)) setShowSignUpModal(false); }}>
              <div style={{ marginBottom: 15 }}>
                <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Full Name</label>
                <input placeholder="Enter your full name" value={authForm.name} onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })} style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#10b981'} onBlur={(e) => e.target.style.borderColor = '#d1d5db'} />
              </div>
              <div style={{ marginBottom: 15 }}>
                <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Father Name</label>
                <input placeholder="Enter father's name" value={authForm.fatherName} onChange={(e) => setAuthForm({ ...authForm, fatherName: e.target.value })} style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#10b981'} onBlur={(e) => e.target.style.borderColor = '#d1d5db'} />
              </div>
              <div style={{ marginBottom: 15 }}>
                <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Family ID</label>
                <input placeholder="e.g. 1ABC1234" value={authForm.familyID} onChange={(e) => setAuthForm({ ...authForm, familyID: e.target.value })} style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#10b981'} onBlur={(e) => e.target.style.borderColor = '#d1d5db'} />
              </div>
              <div style={{ marginBottom: 15 }}>
                <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Phone</label>
                <input placeholder="Enter phone number" value={authForm.phone} onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })} style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#10b981'} onBlur={(e) => e.target.style.borderColor = '#d1d5db'} />
              </div>
              <div style={{ marginBottom: 15 }}>
                <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>District</label>
                <select value={authForm.district} onChange={(e) => setAuthForm({ ...authForm, district: e.target.value })} style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#10b981'} onBlur={(e) => e.target.style.borderColor = '#d1d5db'}>
                  <option value="">Select District</option>
                  {Object.entries(DISTRICTS).map(([state, districts]) => (
                    <optgroup key={state} label={state}>
                      {districts.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div style={{ marginBottom: 15 }}>
                <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Email</label>
                <input type="email" placeholder="Enter your email" value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#10b981'} onBlur={(e) => e.target.style.borderColor = '#d1d5db'} />
              </div>
              <div style={{ marginBottom: 30 }}>
                <label style={{ display: 'block', fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Password</label>
                <input type="password" placeholder="Create a password" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} style={{ width: '100%', padding: 12, border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16, outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#10b981'} onBlur={(e) => e.target.style.borderColor = '#d1d5db'} />
              </div>
              <button type="submit" style={{ width: '100%', padding: 12, background: 'linear-gradient(135deg, #10b981, #059669)', color: 'white', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 'bold', cursor: 'pointer', transition: 'background 0.3s ease' }} onMouseEnter={(e) => e.target.style.background = 'linear-gradient(135deg, #059669, #047857)'} onMouseLeave={(e) => e.target.style.background = 'linear-gradient(135deg, #10b981, #059669)'}>Sign Up</button>
            </form>
            <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#6b7280' }}>Already have an account? <button onClick={() => { setShowSignUpModal(false); setShowLoginModal(true); }} style={{ background: 'none', border: 'none', color: '#10b981', cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }}>Login</button></p>
          </div>
        </div>
      )}
    </div>
  );
}

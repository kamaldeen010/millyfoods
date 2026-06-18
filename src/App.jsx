import React, { useState, useEffect } from "react";

const WHATSAPP_NUMBER = "2349071395377";

export default function App() {

  const [currentPage, setCurrentPage] = useState("home"); 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  
  const [searchQuery, setSearchQuery] = useState("");


  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");

  
  const [order, setOrder] = useState(() => {
    const savedOrder = localStorage.getItem("order");
    return savedOrder ? JSON.parse(savedOrder) : [];
  });

 
  useEffect(() => {
    localStorage.setItem("order", JSON.stringify(order));
  }, [order]);

  
  const handleAddToOrder = (name, price) => {
    setOrder((prevOrder) => {
      const existing = prevOrder.find((item) => item.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        return prevOrder.map((item) =>
          item.name.toLowerCase() === name.toLowerCase() ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        return [...prevOrder, { name, price, qty: 1 }];
      }
    });
    alert(`${name} added to order!`);
  };

  
  const totalAmount = order.reduce((sum, item) => sum + item.price * item.qty, 0);

  
  const menuItems = [
    { name: "Amala", desc: "Party taste delicious meal", price: 500, img: "assets/amala.jpeg" },
    { name: "Semo", desc: "Finely prepared semo meal", price: 500, img: "assets/semo.jpeg" },
    { name: "fried rice", desc: "Finely prepared fried rice", price: 500, img: "assets/fried.jpeg" },
    { name: "Ancheke", desc: "Finely prepared fried rice", price: 500, img: "assets/ancheke.jpeg" },
    { name: "eba", desc: "Finely prepared fried rice", price: 500, img: "assets/eba.jpeg" },
    { name: "Spaghetti", desc: "Finely prepared fried rice", price: 500, img: "assets/spaghetti .jpeg" },
    { name: "small chops", desc: "Finely prepared fried rice", price: 500, img: "assets/small chops.jpeg" },
    { name: "Chin Chin", desc: "Finely prepared fried rice", price: 500, img: "assets/chinchin.jpeg" },
    { name: "Shawarma", desc: "Finely prepared fried rice", price: 500, img: "assets/shawarma.jpeg" },
    { name: "Jollof rice", desc: "Finely prepared fried rice", price: 500, img: "assets/jollof.jpeg" },
    { name: "Popcorn", desc: "Finely prepared fried rice", price: 500, img: "assets/popcorn.jpeg" },
    { name: "Tuwo", desc: "Finely prepared fried rice", price: 500, img: "assets/tuwo.jpeg" },
    { name: "Pie", desc: "Finely prepared fried rice", price: 500, img: "assets/pie.jpeg" },
    { name: "Softdrinks ", desc: "Finely prepared fried rice", price: 500, img: "assets/softdrinks.jpeg" },
    { name: "Zobo", desc: "Finely prepared fried rice", price: 500, img: "assets/zobo.jpeg" },
    { name: "Tigernut", desc: "Finely prepared fried rice", price: 500, img: "assets/tigernut.jpeg" },
    { name: "Zomkom", desc: "Finely prepared fried rice", price: 500, img: "assets/zoomkoom.jpeg" },
    { name: "Beans Stew", desc: "Finely prepared fried rice", price: 500, img: "assets/beans.jpeg" },
    { name: "Beans Porridge", desc: "Finely prepared fried rice", price: 500, img: "assets/beanspo.jpeg" },
    { name: "Couscous", desc: "Finely prepared fried rice", price: 500, img: "assets/couscous.jpeg" },
    { name: "Fried Yam", desc: "Finely prepared fried rice", price: 500, img: "assets/fried yam.jpeg" },
    { name: "Fruitb juice", desc: "Finely prepared fried rice", price: 500, img: "assets/fruitjuice.jpeg" },
    { name: "Yamacu", desc: "Finely prepared fried rice", price: 500, img: "assets/ginger.jpeg" },
    { name: "White rice", desc: "Finely prepared fried rice", price: 500, img: "assets/whiterice.jpeg" },
    { name: "Yam with egg sauce", desc: "Finely prepared fried rice", price: 500, img: "assets/yam.jpeg" },
    { name: "Yam porridge", desc: "Finely prepared fried rice", price: 500, img: "assets/yamporridge.jpeg" }
  ];

  
  const filteredMenuItems = menuItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (order.length === 0) {
      alert("Your order list is empty. Please add items from the menu first.");
      return;
    }

    
    let itemBreakdown = "";
    order.forEach((item, index) => {
      itemBreakdown += `${index + 1}. *${item.name}* (Qty: ${item.qty}) -> ₦${(item.price * item.qty).toLocaleString()}\n`;
    });

    
    const message = encodeURIComponent(
      `--- *NEW MILLYFOODS ORDER* ---\n\n` +
      `👤 *Customer Details:*\n` +
      `• *Name:* ${customerName}\n` +
      `• *Phone:* ${customerPhone}\n` +
      `• *Address:* ${customerAddress}\n\n` +
      `🛒 *Order Summary:*\n` +
      `${itemBreakdown}\n` +
      `💰 *Total Amount:* ₦${totalAmount.toLocaleString()}\n\n` +
      `Thank you! Please confirm my order.`
    );

  
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");


    setOrder([]);
    setCustomerName("");
    setCustomerPhone("");
    setCustomerAddress("");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#1d3557] font-sans antialiased flex flex-col justify-between overflow-x-hidden selection:bg-[#e63946] selection:text-white">
      
      
      <nav className="bg-white px-5 md:px-10 py-4 flex justify-between items-center sticky top-0 z-50 shadow-md transition-all duration-300">
        <h2 
          className="text-2xl md:text-3xl font-black text-[#e63946] cursor-pointer tracking-tight hover:scale-105 transition-transform duration-300" 
          onClick={() => { setCurrentPage("home"); setIsMobileMenuOpen(false); }}
        >
          MILLYFOODS
        </h2>

    
        <div className="hidden md:flex space-x-[35px]">
          {["home", "menu", "order"].map((page) => (
            <button 
              key={page}
              onClick={() => setCurrentPage(page)} 
              className={`font-bold capitalize transition-all duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#e63946] after:transform after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 ${
                currentPage === page ? "text-[#e63946] after:scale-x-100" : "text-[#1d3557] hover:text-[#e63946]"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex flex-col justify-between w-6 h-4 z-50 relative focus:outline-none"
          aria-label="Toggle menu"
        >
          <span className={`h-[2px] bg-[#1d3557] rounded-full transition-all duration-300 w-full ${isMobileMenuOpen ? "transform rotate-45 translate-y-[7px]" : ""}`}></span>
          <span className={`h-[2px] bg-[#1d3557] rounded-full transition-all duration-300 w-full ${isMobileMenuOpen ? "opacity-0" : ""}`}></span>
          <span className={`h-[2px] bg-[#1d3557] rounded-full transition-all duration-300 w-full ${isMobileMenuOpen ? "transform -rotate-45 translate-y-[-7px]" : ""}`}></span>
        </button>

      
        <div className={`fixed top-0 right-0 h-screen w-[260px] bg-white shadow-2xl z-40 p-8 pt-24 flex flex-col space-y-6 transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}>
          {["home", "menu", "order"].map((page) => (
            <button 
              key={page}
              onClick={() => { setCurrentPage(page); setIsMobileMenuOpen(false); }}
              className={`text-left text-xl font-bold capitalize border-b border-gray-100 pb-2 transition-colors duration-300 ${
                currentPage === page ? "text-[#e63946]" : "text-[#1d3557]"
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </nav>

      
      <main className="flex-grow">
        
      
        {currentPage === "home" && (
          <div className="animate-fade-in duration-500">
          
            <section className="py-12 md:py-[80px] px-5 md:px-10 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-10">
              <div className="flex-1 space-y-6 text-center md:text-left order-2 md:order-1">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#1d3557] leading-tight animate-slide-up">
                  Fresh. Hot.<br/><span className="text-[#e63946]">Delicious.</span>
                </h1>
                <p className="text-[#6c757d] text-base sm:text-lg max-w-md mx-auto md:mx-0">
                  Order tasty homemade meals delivered straight to your doorstep without stress.
                </p>
                <button 
                  onClick={() => setCurrentPage("menu")} 
                  className="bg-[#e63946] text-white px-8 py-3.5 rounded-xl font-bold text-lg inline-block shadow-lg shadow-red-200 hover:shadow-red-400 hover:bg-red-600 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0"
                >
                  Explore Menu
                </button>
              </div>
              <div className="flex-1 w-full max-w-[480px] order-1 md:order-2 px-4 sm:px-0">
                <img 
                  src="assets/head.jpeg" 
                  alt="Hero food view" 
                  className="w-full rounded-3xl object-cover shadow-2xl hover:scale-[1.02] transition-transform duration-500 animate-float"
                />
              </div>
            </section>

        
            <section className="bg-white py-[60px] px-5 md:px-10 shadow-inner">
              <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
                <div className="bg-[#f8f9fa] p-8 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow duration-300 transform hover:-translate-y-1 transition-transform">
                  <div className="w-12 h-12 bg-red-100 text-[#e63946] flex items-center justify-center rounded-full mx-auto mb-4 text-xl font-bold">⚡</div>
                  <h3 className="text-xl font-bold text-[#1d3557] mb-2">Fast Orders</h3>
                  <p className="text-[#6c757d] text-sm sm:text-base">Place orders instantly without checking in or passwords.</p>
                </div>
                <div className="bg-[#f8f9fa] p-8 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow duration-300 transform hover:-translate-y-1 transition-transform">
                  <div className="w-12 h-12 bg-red-100 text-[#e63946] flex items-center justify-center rounded-full mx-auto mb-4 text-xl font-bold">🍳</div>
                  <h3 className="text-xl font-bold text-[#1d3557] mb-2">Fresh Meals</h3>
                  <p className="text-[#6c757d] text-sm sm:text-base">Prepared hot, fresh, and hygienic every single day.</p>
                </div>
                <div className="bg-[#f8f9fa] p-8 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow duration-300 transform hover:-translate-y-1 transition-transform">
                  <div className="w-12 h-12 bg-red-100 text-[#e63946] flex items-center justify-center rounded-full mx-auto mb-4 text-xl font-bold">📍</div>
                  <h3 className="text-xl font-bold text-[#1d3557] mb-2">Easy Delivery</h3>
                  <p className="text-[#6c757d] text-sm sm:text-base">Quick, hassle-free logistics routing straight to your location.</p>
                </div>
              </div>
            </section>

          
            <section className="py-[60px] px-5 md:px-10 max-w-7xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-black mb-8 text-center md:text-left tracking-tight relative inline-block">
                Popular Meals
                <span className="absolute bottom-[-6px] left-1/2 md:left-0 transform -translate-x-1/2 md:translate-x-0 w-12 h-1 bg-[#e63946] rounded-full"></span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mt-4">
                {[
                  { name: "Jollof Rice", price: "₦2,500", img: "assets/jollof.jpeg" },
                  { name: "Amala", price: "₦2,500", img: "assets/amala.jpeg" },
                  { name: "Eba with egusi soup", price: "₦2,500", img: "assets/eba.jpeg" },
                  { name: "Ancheke", price: "₦2,500", img: "assets/ancheke.jpeg" },
                  { name: "Spaghetti", price: "₦2,500", img: "assets/spaghetti .jpeg" },
                  { name: "Fried Rice", price: "₦2,500", img: "assets/fried.jpeg" },
                  { name: "Semo", price: "₦2,800", img: "assets/semo.jpeg" },
                  { name: "Tuwo with groundnut soup", price: "₦3,000", img: "assets/tuwo.jpeg" },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-3 md:p-4 rounded-2xl shadow-sm hover:shadow-xl flex flex-col items-center text-center transition-all duration-300 transform hover:-translate-y-2 group">
                    <div className="w-full h-32 sm:h-40 overflow-hidden rounded-xl mb-3">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <h3 className="font-bold text-sm md:text-base text-[#1d3557] line-clamp-1">{item.name}</h3>
                    <p className="text-[#e63946] font-bold text-xs md:text-sm mt-1">{item.price}</p>
                  </div>
                ))}
              </div>
            </section>

        
            <section className="py-[60px] px-5 md:px-10 max-w-7xl mx-auto border-t border-gray-100">
              <h2 className="text-2xl md:text-3xl font-black mb-8 text-center md:text-left tracking-tight relative inline-block">
                Snacks and Chops
                <span className="absolute bottom-[-6px] left-1/2 md:left-0 transform -translate-x-1/2 md:translate-x-0 w-12 h-1 bg-[#e63946] rounded-full"></span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mt-4">
                {[
                  { name: "Chin Chin", price: "₦2,500", img: "assets/chinchin.jpeg" },
                  { name: "Mince Pie", price: "₦2,500", img: "assets/pie.jpeg" },
                  { name: "Small Chops", price: "₦2,800", img: "assets/small chops.jpeg" },
                  { name: "Popcorn", price: "₦3,000", img: "assets/popcorn.jpeg" },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-3 md:p-4 rounded-2xl shadow-sm hover:shadow-xl flex flex-col items-center text-center transition-all duration-300 transform hover:-translate-y-2 group">
                    <div className="w-full h-32 sm:h-40 overflow-hidden rounded-xl mb-3">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <h3 className="font-bold text-sm md:text-base text-[#1d3557] line-clamp-1">{item.name}</h3>
                    <p className="text-[#e63946] font-bold text-xs md:text-sm mt-1">{item.price}</p>
                  </div>
                ))}
              </div>
            </section>

          
            <section className="py-[60px] px-5 md:px-10 max-w-7xl mx-auto border-t border-gray-100">
              <h2 className="text-2xl md:text-3xl font-black mb-8 text-center md:text-left tracking-tight relative inline-block">
                Drinks
                <span className="absolute bottom-[-6px] left-1/2 md:left-0 transform -translate-x-1/2 md:translate-x-0 w-12 h-1 bg-[#e63946] rounded-full"></span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mt-4">
                {[
                  { name: "Tiger nut", price: "₦2,500", img: "assets/tigernut.jpeg" },
                  { name: "Zomkom", price: "₦2,500", img: "assets/zoomkoom.jpeg" },
                  { name: "Zobo", price: "₦2,800", img: "assets/zobo.jpeg" },
                  { name: "Soft drinks", price: "₦3,000", img: "assets/softdrinks.jpeg" },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-3 md:p-4 rounded-2xl shadow-sm hover:shadow-xl flex flex-col items-center text-center transition-all duration-300 transform hover:-translate-y-2 group">
                    <div className="w-full h-32 sm:h-40 overflow-hidden rounded-xl mb-3">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <h3 className="font-bold text-sm md:text-base text-[#1d3557] line-clamp-1">{item.name}</h3>
                    <p className="text-[#e63946] font-bold text-xs md:text-sm mt-1">{item.price}</p>
                  </div>
                ))}
              </div>
            </section>

          
            <section className="bg-white py-[60px] px-5 text-center shadow-inner">
              <div className="max-w-xl mx-auto space-y-4">
                <h2 className="text-2xl md:text-3xl font-black text-[#1d3557]">Hungry already?</h2>
                <p className="text-[#6c757d] text-sm md:text-base">Let’s get your food ready and dispatched immediately.</p>
                <button 
                  onClick={() => setCurrentPage("menu")} 
                  className="bg-[#e63946] text-white px-8 py-3 rounded-xl font-bold shadow-md shadow-red-100 hover:bg-red-600 transition-colors duration-300 mt-2 transform hover:scale-105"
                >
                  Order Now
                </button>
              </div>
            </section>
          </div>
        )}

        
        {currentPage === "menu" && (
          <div className="py-8 px-4 md:px-10 max-w-4xl mx-auto animate-fade-in duration-300">

            <div className="mb-8 max-w-md mx-auto relative">
              <input
                type="text"
                placeholder="🔍 Search standard menu items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-4 pl-5 border border-gray-200 bg-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#e63946] text-base transition-all duration-300 shadow-sm"
              />
            </div>

          
            <div className="space-y-4">
              {filteredMenuItems.length === 0 ? (
                <p className="text-center text-gray-400 py-12">No menu match found for "{searchQuery}"</p>
              ) : (
                filteredMenuItems.map((item, index) => (
                  <div 
                    key={index} 
                    className="bg-white p-4 md:p-5 rounded-2xl shadow-sm hover:shadow-lg flex justify-between items-center gap-4 md:gap-6 border border-gray-50 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <div className="flex-1 space-y-1">
                      <h3 className="text-lg md:text-xl font-bold text-[#1d3557] capitalize">{item.name}</h3>
                      <p className="text-[#6c757d] text-xs md:text-sm line-clamp-2">{item.desc}</p>
                      <p className="text-[#e63946] font-black text-base md:text-lg pt-1">₦{item.price.toLocaleString()}</p>
                      <button
                        onClick={() => handleAddToOrder(item.name, item.price)}
                        className="bg-[#e63946] text-white font-bold px-4 md:px-5 py-2 rounded-xl text-xs md:text-sm mt-2 transition-all duration-300 hover:bg-red-600 shadow-sm hover:shadow-md transform hover:scale-[1.02] active:scale-95"
                      >
                        Add to order
                      </button>
                    </div>
                    <div className="w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 rounded-xl overflow-hidden shadow-inner bg-gray-50">
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=200"; }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
        {currentPage === "order" && (
          <div className="max-w-[700px] mx-auto px-4 md:px-5 py-8 animate-fade-in duration-300">
          
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-black text-[#1d3557]">Your Order</h1>
              <p className="text-[#6c757d] text-sm mt-1">Review your selected meals and complete dispatch request</p>
            </div>

          
            {order.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
                <p className="text-[#6c757d] font-medium text-lg">
                  You haven’t added any delicious meals yet.
                </p>
                <button 
                  onClick={() => setCurrentPage("menu")}
                  className="bg-[#e63946] text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-md hover:bg-red-600 transition-colors"
                >
                  Browse Menu Grid
                </button>
              </div>
            )}

        
            {order.length > 0 && (
              <div className="flex flex-col gap-3 mb-6">
                {order.map((item, index) => (
                  <div 
                    key={index} 
                    className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm border border-gray-50 hover:border-red-100 transition-all"
                  >
                    <div>
                      <h3 className="font-bold text-base md:text-lg text-[#1d3557] capitalize">{item.name}</h3>
                      <p className="text-[#6c757d] text-xs md:text-sm">₦{item.price.toLocaleString()} × {item.qty}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="font-black text-base text-[#1d3557]">
                        ₦{(item.price * item.qty).toLocaleString()}
                      </span>
                  
                      <button 
                        onClick={() => setOrder(order.filter((_, i) => i !== index))}
                        className="text-gray-300 hover:text-red-500 font-bold transition-colors text-sm px-1"
                        aria-label="Remove item"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

          
            {order.length > 0 && (
              <div className="bg-white p-5 rounded-2xl mb-6 shadow-sm border border-gray-50">
                <h3 className="font-bold text-base text-gray-400 uppercase tracking-wider mb-2">Order Summary</h3>
                <div className="flex justify-between items-center font-black text-xl md:text-2xl text-[#1d3557]">
                  <span>Total Due</span>
                  <span className="text-[#e63946]">₦{totalAmount.toLocaleString()}</span>
                </div>
              </div>
            )}

          
            {order.length > 0 && (
              <form className="bg-white p-5 md:p-6 rounded-2xl shadow-md border border-gray-50 space-y-4" onSubmit={handlePlaceOrder}>
                <h3 className="font-bold text-lg text-[#1d3557] border-b border-gray-100 pb-2">Delivery & Customer Details</h3>
                
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your first and last name" 
                    required 
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full p-3.5 border border-gray-200 bg-[#f8f9fa] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#e63946] focus:bg-white text-sm md:text-base transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="e.g. 08012345678" 
                    required 
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full p-3.5 border border-gray-200 bg-[#f8f9fa] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#e63946] focus:bg-white text-sm md:text-base transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Delivery Address</label>
                  <textarea 
                    placeholder="Provide your accurate delivery street details, block numbers, or landmarks" 
                    rows="3"
                    required
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    className="w-full p-3.5 border border-gray-200 bg-[#f8f9fa] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#e63946] focus:bg-white text-sm md:text-base transition-all resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#e63946] text-white p-4 rounded-xl font-bold tracking-wide shadow-md hover:shadow-xl transition-all duration-300 hover:bg-red-600 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2 text-base"
                >
                  <span>💬 Place Order via WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        )}

      </main>

    
      <footer className="bg-white border-t border-gray-100 py-6 text-center text-[#6c757d] text-xs md:text-sm mt-12">
        <p>© 2026 millyfoods. All rights reserved.</p>
      </footer>

    </div>
  );
}
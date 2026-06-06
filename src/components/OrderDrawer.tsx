import { MenuItem, AddOnItem } from "../data";
import { useState } from "react";
import { X, ShoppingBag, Plus, Minus, Trash2, Send, PhoneCall, CheckCircle, Truck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface CartItem {
  cartId: string; // Unique ID representing this specific customized product
  item: MenuItem;
  quantity: number;
  addOns: AddOnItem[];
  itemPriceWithAddOns: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
  phone: string;
}

export default function OrderDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  phone
}: OrderDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderType, setOrderType] = useState<"delivery" | "pickup">("delivery");
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  if (!isOpen) return null;

  // Compute pricing totals
  const subtotal = cartItems.reduce((acc, curr) => acc + curr.itemPriceWithAddOns * curr.quantity, 0);
  const deliveryCharges = orderType === "delivery" && subtotal > 0 ? (subtotal > 15 ? 0 : 1.99) : 0; // free delivery over £15
  const grandTotal = subtotal + deliveryCharges;

  // Format order description into a bullet-proof WhatsApp message
  const handleProceedWhatsApp = () => {
    if (!customerName.trim()) {
      alert("Please provide a name for the order receipt.");
      return;
    }
    if (orderType === "delivery" && !customerAddress.trim()) {
      alert("Please enter a UK delivery address.");
      return;
    }

    const orderHeader = `🍷 *CAFE DE PROVENCE - DIGITAL ORDER* \n`;
    const orderAgent = `━━━━━━━━━━━━━━━━━━━━\n👤 *Customer Name:* ${customerName}\n📞 *Contact:* ${customerPhone || "N/A"}\n🚪 *Type:* ${orderType.toUpperCase()}\n${
      orderType === "delivery" ? `📍 *UK Delivery Address:* ${customerAddress}\n` : ""
    }━━━━━━━━━━━━━━━━━━━━\n\n`;

    let itemsList = `📝 *ORDERED DETAILS:*\n`;
    cartItems.forEach((cartItem, idx) => {
      itemsList += `${idx + 1}. *${cartItem.quantity}x ${cartItem.item.name}*\n   ↳ Base: £${cartItem.item.price.toFixed(2)}\n`;
      if (cartItem.addOns.length > 0) {
        itemsList += `   ↳ _Add-ons:_ ${cartItem.addOns.map((a) => `${a.name} (+£${a.price.toFixed(2)})`).join(", ")}\n`;
      }
      itemsList += `   ↳ _Subtotal:_ *£${(cartItem.itemPriceWithAddOns * cartItem.quantity).toFixed(2)}*\n\n`;
    });

    const summary = `━━━━━━━━━━━━━━━━━━━━\n💰 *Menu Subtotal:* £${subtotal.toFixed(2)}\n🏍️ *Delivery Charge:* ${
      deliveryCharges === 0 ? "FREE" : `£${deliveryCharges.toFixed(2)}`
    }\n⭐️ *Total Pay:* *£${grandTotal.toFixed(2)}*\n━━━━━━━━━━━━━━━━━━━━\n_Order filed via digital menu. Please coordinate preparing times!_`;

    const fullMessage = encodeURIComponent(orderHeader + orderAgent + itemsList + summary);
    
    // Formulate final URL with local Pakistan phone number 
    const cleanedPhone = phone.replace("+", "").replace(/\s+/g, "");
    const whatsappUrl = `https://wa.me/${cleanedPhone}?text=${fullMessage}`;
    
    // Open in separate window to ensure seamless dispatch
    window.open(whatsappUrl, "_blank");
    setOrderSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-natural-primary/30 backdrop-blur-sm"
        />

        {/* Drawer container from right side */}
        <div className="absolute inset-y-0 right-0 max-w-full pl-10 flex">
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="w-screen max-w-md bg-natural-bg border-l border-natural-border flex flex-col shadow-2xl relative z-10 text-natural-text font-sans"
          >
            {/* Header banner */}
            <div className="p-6 border-b border-natural-border bg-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-natural-primary/5 rounded-full border border-natural-primary/20 text-natural-primary">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-serif font-bold text-natural-primary">Your Order</h2>
                  <p className="text-[10px] font-sans font-bold uppercase tracking-widest text-stone-500">
                    {cartItems.length} items selected
                  </p>
                </div>
              </div>
              <button
                id="close-order-drawer-btn"
                onClick={onClose}
                className="p-2 hover:bg-natural-muted rounded-full text-stone-500 hover:text-natural-primary transition-colors cursor-pointer"
                title="Close Drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inner Drawer body: empty / listed / receipt */}
            {orderSubmitted ? (
              <div className="flex-grow flex flex-col items-center justify-center p-8 text-center space-y-6 overflow-y-auto">
                <div className="w-16 h-16 bg-natural-secondary/10 border border-natural-secondary/20 rounded-full flex items-center justify-center text-natural-secondary">
                  <CheckCircle className="w-10 h-10 animate-bounce" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-serif font-bold text-natural-primary">Message Dispatched!</h3>
                  <p className="text-xs text-stone-600 leading-relaxed max-w-xs font-sans">
                    We have compiled your items into a customized WhatsApp receipt. If WhatsApp did not open automatically, you can also directly call our command center.
                  </p>
                </div>

                <div className="w-full bg-white p-5 rounded-[24px] border border-natural-border text-left font-mono text-xs text-stone-700 space-y-2 shadow-sm">
                  <p className="text-natural-secondary font-bold mb-1 font-sans">Direct Hotline info:</p>
                  <p>☎️ Call: {phone}</p>
                  <p>🍟 Base Amount: £{grandTotal.toFixed(2)}</p>
                  <p>📍 Recipient: {customerName}</p>
                </div>

                <div className="flex flex-col gap-3 w-full">
                  <a
                    id="submit-call-hotline-btn"
                    href={`tel:${phone}`}
                    className="flex items-center justify-center gap-2 w-full py-4 bg-natural-primary hover:bg-natural-primary/95 text-white font-bold rounded-full text-xs uppercase tracking-wider transition-all shadow-md active:scale-98"
                  >
                    <PhoneCall className="w-4 h-4" />
                    Direct Action Call
                  </a>
                  <button
                    id="continue-ordering-btn"
                    onClick={() => {
                      setOrderSubmitted(false);
                      onClearCart();
                      onClose();
                    }}
                    className="w-full py-3.5 border border-natural-border bg-white hover:bg-natural-muted text-natural-primary font-bold rounded-full text-xs uppercase tracking-wider transition-all cursor-pointer font-sans"
                  >
                    Start a New Order
                  </button>
                </div>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="flex-grow flex flex-col items-center justify-center p-8 text-center space-y-4 font-sans">
                <div className="w-16 h-16 border border-natural-border bg-white rounded-full flex items-center justify-center text-stone-400 shadow-sm">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-natural-primary">Your bag is empty</h3>
                  <p className="text-xs text-stone-500 font-sans max-w-[240px] mx-auto mt-2 leading-relaxed">
                    Browse the delicious menu, customize your favorite dishes, and add them to your order.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* Scrollable list of items */}
                <div className="flex-grow overflow-y-auto p-6 space-y-4">
                  {cartItems.map((cartItem) => (
                    <motion.div
                      key={cartItem.cartId}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 border border-natural-border bg-white rounded-[24px] flex flex-col gap-3 shadow-sm"
                    >
                      {/* Title row */}
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h4 className="font-serif font-bold text-sm text-natural-primary">
                            {cartItem.item.name}
                          </h4>
                          {/* Addons summary */}
                          {cartItem.addOns.length > 0 && (
                            <p className="text-[10.5px] text-stone-600 mt-1.5 font-sans leading-relaxed">
                              <span className="text-natural-secondary font-bold font-sans uppercase tracking-widest text-[9px] mr-1">Extras:</span>{" "}
                              {cartItem.addOns.map((a) => a.name).join(", ")}
                            </p>
                          )}
                        </div>
                        <button
                          id={`remove-cart-item-${cartItem.cartId}`}
                          onClick={() => onRemoveItem(cartItem.cartId)}
                          className="p-1 text-stone-450 hover:text-natural-secondary transition-colors cursor-pointer shrink-0"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Controls and Price row */}
                      <div className="flex items-center justify-between pt-3 border-t border-natural-border/60">
                        {/* Quantity picker */}
                        <div className="flex items-center gap-1.5 bg-natural-muted border border-natural-border rounded-full p-0.5">
                          <button
                            id={`qty-minus-${cartItem.cartId}`}
                            onClick={() => onUpdateQuantity(cartItem.cartId, -1)}
                            className="p-1 hover:bg-white text-stone-500 hover:text-natural-primary rounded-full transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-serif text-xs font-bold w-6 text-center text-natural-primary">
                            {cartItem.quantity}
                          </span>
                          <button
                            id={`qty-plus-${cartItem.cartId}`}
                            onClick={() => onUpdateQuantity(cartItem.cartId, 1)}
                            className="p-1 hover:bg-white text-stone-500 hover:text-natural-primary rounded-full transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Price multiply */}
                        <div className="text-right font-serif text-sm font-semibold text-stone-650">
                          <span className="text-xs text-stone-500 mr-1.5 font-sans">Total:</span>
                          <span className="text-natural-secondary font-bold">
                            £{(cartItem.itemPriceWithAddOns * cartItem.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Delivery vs Takeaway slider picker */}
                  <div className="p-1 bg-natural-muted border border-natural-border rounded-full grid grid-cols-2 mt-4 text-xs font-semibold relative z-10 select-none">
                    <button
                      id="order-type-delivery-btn"
                      onClick={() => setOrderType("delivery")}
                      className={`py-2 rounded-full transition-all cursor-pointer text-center flex items-center justify-center gap-1.5 ${
                        orderType === "delivery"
                          ? "bg-natural-primary text-white font-bold shadow-sm"
                          : "text-stone-500 hover:text-natural-primary"
                      }`}
                    >
                      <Truck className="w-3.5 h-3.5" />
                      Home Delivery
                    </button>
                    <button
                      id="order-type-pickup-btn"
                      onClick={() => setOrderType("pickup")}
                      className={`py-2 rounded-full transition-all cursor-pointer text-center flex items-center justify-center gap-1.5 ${
                        orderType === "pickup"
                          ? "bg-natural-primary text-white font-bold shadow-sm"
                          : "text-stone-500 hover:text-natural-primary"
                      }`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Self Takeaway
                    </button>
                  </div>

                  {/* Form fields */}
                  <div className="space-y-4 pt-4 border-t border-natural-border/60">
                    <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-[#5A5A40] border-l-2 border-[#5A5A40] pl-2 mb-1">
                      Customer Details
                    </h4>

                    <div>
                      <label className="block text-[11px] font-sans font-semibold text-stone-600 mb-1">
                        Your Name *
                      </label>
                      <input
                        id="customer-name-input"
                        type="text"
                        placeholder="e.g. Muhammed Khalid"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-white border border-natural-border focus:border-natural-primary rounded-full px-4.5 py-3 text-xs text-stone-900 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-sans font-semibold text-stone-600 mb-1">
                        Contact Number (Optional)
                      </label>
                      <input
                        id="customer-phone-input"
                        type="tel"
                        placeholder="e.g. 020 7946 0007"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-white border border-natural-border focus:border-natural-primary rounded-full px-4.5 py-3 text-xs text-stone-950 focus:outline-none transition-colors font-serif"
                      />
                    </div>

                    {orderType === "delivery" && (
                      <div>
                        <label className="block text-[11px] font-sans font-semibold text-stone-600 mb-1">
                          Delivery Address & Landmarks (UK) *
                        </label>
                        <textarea
                          id="customer-address-input"
                          rows={2}
                          required={orderType === "delivery"}
                          placeholder="e.g. 10 Downing Street, Westminster, London"
                          value={customerAddress}
                          onChange={(e) => setCustomerAddress(e.target.value)}
                          className="w-full bg-white border border-natural-border focus:border-natural-primary rounded-[20px] px-4.5 py-3 text-xs text-stone-900 focus:outline-none transition-colors resize-none font-sans leading-relaxed"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom billing block and action keys */}
                <div className="shrink-0 p-6 border-t border-natural-border bg-white space-y-4">
                  {/* Ledger lines */}
                  <div className="space-y-2.5 text-xs font-sans text-stone-600">
                    <div className="flex justify-between">
                      <span>Menu Items Subtotal</span>
                      <span className="font-serif font-semibold text-stone-800">£{subtotal.toFixed(2)}</span>
                    </div>

                    {orderType === "delivery" && (
                      <div className="flex justify-between items-center">
                        <span className="flex items-center gap-1.5">
                          Delivery Fee
                          {subtotal > 15 && (
                            <span className="text-[9px] bg-natural-secondary/15 text-natural-secondary px-2 py-0.5 rounded-full font-serif uppercase tracking-wider font-bold">
                              Over £15.00
                            </span>
                          )}
                        </span>
                        <span className="font-serif font-semibold text-stone-800">
                          {deliveryCharges === 0 ? "FREE" : `£${deliveryCharges.toFixed(2)}`}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between text-base font-bold text-stone-900 pt-3 border-t border-natural-border/60">
                      <span>Total Amount</span>
                      <span className="font-serif text-xl font-bold text-natural-secondary">£{grandTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Order Submission Keys */}
                  <div className="grid grid-cols-1 gap-2.5">
                    <button
                      id="proceed-whatsapp-btn"
                      onClick={handleProceedWhatsApp}
                      className="w-full flex items-center justify-center gap-2 py-4 bg-natural-primary hover:bg-natural-primary/95 text-white font-bold rounded-full text-xs uppercase tracking-wider transition-all cursor-pointer font-sans active:scale-98 shadow-md hover:shadow-natural-primary/10"
                    >
                      <Send className="w-4 h-4 text-white" />
                      Submit Order via WhatsApp
                    </button>

                    <div className="flex justify-between items-center text-[10px] font-sans font-bold uppercase tracking-wider text-stone-400 py-1">
                      <span>⚡ Safe Protocol</span>
                      <span>🍔 Free above £15.00</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}

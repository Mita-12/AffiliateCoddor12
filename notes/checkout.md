<!-- // import React, { useState } from 'react';
// import swal from 'sweetalert';
// import axios from "axios"
// import { useParams } from 'react-router-dom';

// const CheckoutPage = () => {
//   const [paymentMethod, setPaymentMethod] = useState('credit-card');
//   const [cardDetails, setCardDetails] = useState({
//     name: '',
//     number: '',
//     expiry: '',
//     cvv: ''
//   });
//   const [bankDetails, setBankDetails] = useState({
//     accountHolder: '',
//     accountNumber: '',
//     ifscCode: ''
//   });
//   const [cartItems, setCartItems] = useState([]);
//   const [upiId, setUpiId] = useState('');
//    const { userId } = useParams();
//   // // const userId = localStorage.getItem("id")
//    console.log(userId);
//   //  const userId = 12

//   // Sample cart items with image URLs (placeholder in this case)
  // const cartItems = [
  //   { id: 1, name: 'E-commerce ', price: 110.99, image: '' },
  //   { id: 2, name: 'Seller Dashboard', price: 259.99, image: '' },
  //   { id: 3, name: 'Admin Dashboard', price: 109.99, image: '' }
  // ];

//   const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
//   const shipping = 0; // Free shipping
//   const total = subtotal + shipping;

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setCardDetails(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleBankDetailsChange = (e) => {
//     const { name, value } = e.target;
//     setBankDetails(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleRemoveItem = (itemId) => {
//     // In a real app, you would update the cart state here
//     console.log('Removing item:', itemId);
//   };

//   // const handleSubmit = (e) => {
//   //   e.preventDefault();
//   //   // Handle checkout logic here
//   //   const paymentData = {
//   //     method: paymentMethod,
//   //     details: paymentMethod === 'credit-card' ? cardDetails : 
//   //              paymentMethod === 'bank-transfer' ? bankDetails :
//   //              { upiId }
//   //   };
//   //   swal({
//   //         title: "Success!",
//   //         text: `Order  completed `,
//   //         icon: "success"
//   //       });
//   //   console.log('Checkout submitted:', paymentData);
//   // };

// const handleSubmit = async (e) => {
//   e.preventDefault();
// console.log(userId);

//   try {
//     const response = await axios.post('http://localhost:3000/api/order/create', {
//       userId,
//       cartItems: cartItems.map(item => ({
//         productId: item.id,
//         price: item.price,
//       })),
//       totalAmount: total
//     });

//     if (response.data.success) {
//       swal({
//         title: "Order Placed!",
//         text: "Your order has been successfully created.",
//         icon: "success",
//       });

     
//        setCartItems([]); 

//     } else {
//       swal({
//         title: "Failed!",
//         text: response.data.error || "Order could not be placed.",
//         icon: "error",
//       });
//     }

//   } catch (error) {
//     console.error("Order Error:", error);
//     swal({
//       title: "Error!",
//       text: "Something went wrong while placing the order.",
//       icon: "error",
//     });
//   }
// };

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-4xl mx-auto">
//         <h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart</h1>
        
//         {/* Cart Items Table */}
//         <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Remove</th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {cartItems.map((item) => (
//                 <tr key={item.id}>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <div className="flex items-center">
//                       <div className="flex-shrink-0 h-16 w-16 rounded-full overflow-hidden border border-gray-200">
//                         <img
//                           className="h-full w-full object-cover"
//                           src={item.image}
//                           alt={item.name}
//                         />
//                       </div>
//                       <div className="ml-4">
//                         <div className="text-sm font-medium text-gray-900">{item.name}</div>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${item.price.toFixed(2)}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                     <button 
//                       onClick={() => handleRemoveItem(item.id)}
//                       className="inline-flex items-center justify-center p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-red-100 hover:text-red-600 transition-colors duration-200"
//                       title="Remove item"
//                     >
//                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                         <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
//                       </svg>
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Payment Section */}
//         <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8 p-6">
//           <h2 className="text-lg font-medium text-gray-900 mb-4">Payment Method</h2>
          
//           <div className="space-y-4">
//             <div className="flex items-center">
//               <input
//                 id="credit-card"
//                 name="payment-method"
//                 type="radio"
//                 checked={paymentMethod === 'credit-card'}
//                 onChange={() => setPaymentMethod('credit-card')}
//                 className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
//               />
//               <label htmlFor="credit-card" className="ml-3 block text-sm font-medium text-gray-700">
//                 Credit/Debit Card
//               </label>
//             </div>

//             {paymentMethod === 'credit-card' && (
//               <div className="mt-6 grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
//                 <div className="sm:col-span-2">
//                   <label htmlFor="name" className="block text-sm font-medium text-gray-700">
//                     Name On Card
//                   </label>
//                   <input
//                     type="text"
//                     id="name"
//                     name="name"
//                     value={cardDetails.name}
//                     onChange={handleInputChange}
//                     placeholder="Enter name on card"
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   />
//                 </div>

//                 <div className="sm:col-span-2">
//                   <label htmlFor="number" className="block text-sm font-medium text-gray-700">
//                     Card Number
//                   </label>
//                   <input
//                     type="text"
//                     id="number"
//                     name="number"
//                     value={cardDetails.number}
//                     onChange={handleInputChange}
//                     placeholder="Enter card number"
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="expiry" className="block text-sm font-medium text-gray-700">
//                     Expiration Date
//                   </label>
//                   <input
//                     type="text"
//                     id="expiry"
//                     name="expiry"
//                     value={cardDetails.expiry}
//                     onChange={handleInputChange}
//                     placeholder="MM/YY"
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="cvv" className="block text-sm font-medium text-gray-700">
//                     CVV
//                   </label>
//                   <input
//                     type="text"
//                     id="cvv"
//                     name="cvv"
//                     value={cardDetails.cvv}
//                     onChange={handleInputChange}
//                     placeholder="123"
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   />
//                 </div>
//               </div>
//             )}

//             <div className="flex items-center">
//               <input
//                 id="bank-transfer"
//                 name="payment-method"
//                 type="radio"
//                 checked={paymentMethod === 'bank-transfer'}
//                 onChange={() => setPaymentMethod('bank-transfer')}
//                 className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
//               />
//               <label htmlFor="bank-transfer" className="ml-3 block text-sm font-medium text-gray-700">
//                 Bank Transfer
//               </label>
//             </div>

//             {paymentMethod === 'bank-transfer' && (
//               <div className="mt-6 grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
//                 <div className="sm:col-span-2">
//                   <label htmlFor="accountHolder" className="block text-sm font-medium text-gray-700">
//                     Account Holder Name
//                   </label>
//                   <input
//                     type="text"
//                     id="accountHolder"
//                     name="accountHolder"
//                     value={bankDetails.accountHolder}
//                     onChange={handleBankDetailsChange}
//                     placeholder="Enter account holder name"
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="accountNumber" className="block text-sm font-medium text-gray-700">
//                     Account Number
//                   </label>
//                   <input
//                     type="text"
//                     id="accountNumber"
//                     name="accountNumber"
//                     value={bankDetails.accountNumber}
//                     onChange={handleBankDetailsChange}
//                     placeholder="Enter account number"
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="ifscCode" className="block text-sm font-medium text-gray-700">
//                     IFSC Code
//                   </label>
//                   <input
//                     type="text"
//                     id="ifscCode"
//                     name="ifscCode"
//                     value={bankDetails.ifscCode}
//                     onChange={handleBankDetailsChange}
//                     placeholder="Enter IFSC code"
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   />
//                 </div>
//               </div>
//             )}

//             <div className="flex items-center">
//               <input
//                 id="upi"
//                 name="payment-method"
//                 type="radio"
//                 checked={paymentMethod === 'upi'}
//                 onChange={() => setPaymentMethod('upi')}
//                 className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
//               />
//               <label htmlFor="upi" className="ml-3 block text-sm font-medium text-gray-700">
//                 UPI Payment
//               </label>
//             </div>

//             {paymentMethod === 'upi' && (
//               <div className="mt-6">
//                 <label htmlFor="upiId" className="block text-sm font-medium text-gray-700">
//                   UPI ID
//                 </label>
//                 <input
//                   type="text"
//                   id="upiId"
//                   name="upiId"
//                   value={upiId}
//                   onChange={(e) => setUpiId(e.target.value)}
//                   placeholder="yourname@upi"
//                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                 />
//                 <p className="mt-2 text-sm text-gray-500">e.g. yourname@upi or 1234567890@upi</p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Order Summary */}
//         <div className="bg-white rounded-lg shadow-md overflow-hidden p-6">
//           <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
          
//           <div className="space-y-4">
//             <div className="flex justify-between">
//               <span className="text-sm text-gray-600">Subtotal ({cartItems.length} items)</span>
//               <span className="text-sm font-medium text-gray-900">${subtotal.toFixed(2)}</span>
//             </div>
            
//             <div className="flex justify-between">
//               <span className="text-sm text-gray-600">Shipping</span>
//               <span className="text-sm font-medium text-gray-900">Free</span>
//             </div>
            
//             <div className="border-t border-gray-200 pt-4 flex justify-between">
//               <span className="text-base font-medium text-gray-900">Total</span>
//               <span className="text-base font-bold text-gray-900">${total.toFixed(2)}</span>
//             </div>
//           </div>

//           <button
//             onClick={handleSubmit}
//             className="mt-6 w-full bg-[#087096] border border-transparent rounded-md py-3 px-4 flex items-center justify-center text-base font-medium text-white hover:bg-[#087096]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
//           >
//             Place Order
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CheckoutPage; -->
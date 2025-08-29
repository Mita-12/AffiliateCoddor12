import React,{ useState } from 'react';

const PaymentMethod = () => {
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      type: 'bank',
      name: 'Bank of America',
      lastFour: '5421',
      verified: true
    },
    {
      id: 2,
      type: 'card',
      name: 'Master Card',
      lastFour: '5478',
      verified: true
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [paymentType, setPaymentType] = useState('bank');
  const [formData, setFormData] = useState({
    bankName: '',
    routingNumber: '',
    accountNumber: '',
    accountType: 'checking',
    cardNumber: '',
    expiry: '',
    cvv: '',
    nameOnCard: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form data
    if (paymentType === 'bank') {
      if (!formData.bankName || !formData.routingNumber || !formData.accountNumber) {
        alert('Please fill all bank account details');
        return;
      }
      
      // Add new bank account
      const newBankAccount = {
        id: paymentMethods.length + 1,
        type: 'bank',
        name: formData.bankName,
        lastFour: formData.accountNumber.slice(-4),
        verified: false // Would be verified through backend process
      };
      
      setPaymentMethods([...paymentMethods, newBankAccount]);
    } else {
      if (!formData.cardNumber || !formData.expiry || !formData.cvv || !formData.nameOnCard) {
        alert('Please fill all card details');
        return;
      }
      
      // Add new card
      const newCard = {
        id: paymentMethods.length + 1,
        type: 'card',
        name: formData.nameOnCard + ' ' + getCardType(formData.cardNumber),
        lastFour: formData.cardNumber.slice(-4),
        verified: false
      };
      
      setPaymentMethods([...paymentMethods, newCard]);
    }
    
    // Reset form and close modal
    setFormData({
      bankName: '',
      routingNumber: '',
      accountNumber: '',
      accountType: 'checking',
      cardNumber: '',
      expiry: '',
      cvv: '',
      nameOnCard: ''
    });
    setShowModal(false);
  };

  const getCardType = (number) => {
    // Simple card type detection
    if (/^4/.test(number)) return 'Visa';
    if (/^5[1-5]/.test(number)) return 'Master Card';
    if (/^3[47]/.test(number)) return 'American Express';
    if (/^6(?:011|5)/.test(number)) return 'Discover';
    return 'Card';
  };

  const formatCardNumber = (number) => {
    return number.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
  };

  const removePaymentMethod = (id) => {
    setPaymentMethods(paymentMethods.filter(method => method.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Payment Methods</h2>
        <p className="text-gray-600">Manage your bank accounts and credit cards for payouts</p>
      </div>

      {/* Current Payment Methods */}
      <div className="space-y-4 mb-8">
        {paymentMethods.map((method) => (
          <div key={method.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-full ${
                method.type === 'bank' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
              }`}>
                {method.type === 'bank' ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path>
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                  </svg>
                )}
              </div>
              <div>
                <h3 className="font-medium text-gray-900">{method.name}</h3>
                <p className="text-gray-500 text-sm">
                  {method.type === 'bank' ? 'Bank' : method.name.split(' ').pop()} •••• •••• •••• {method.lastFour}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {method.verified ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Verified
                </span>
              ) : (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  Pending
                </span>
              )}
              <button 
                onClick={() => removePaymentMethod(method.id)}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Payment Method Button */}
      <div>
        <button 
          onClick={() => setShowModal(true)}
          className="w-full flex justify-center items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          <span>Add Payment Method</span>
        </button>
      </div>

      {/* Add Payment Method Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Add Payment Method</h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700">Payment Type</label>
                  <select 
                    value={paymentType}
                    onChange={(e) => setPaymentType(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="bank">Bank Account</option>
                    <option value="card">Credit/Debit Card</option>
                  </select>
                </div>

                {/* Bank Account Fields */}
                {paymentType === 'bank' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">Bank Name</label>
                      <input 
                        type="text" 
                        name="bankName"
                        value={formData.bankName}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        placeholder="e.g. Chase, Bank of America"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">Routing Number</label>
                      <input 
                        type="text" 
                        name="routingNumber"
                        value={formData.routingNumber}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        placeholder="9-digit routing number"
                        pattern="\d{9}"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">Account Number</label>
                      <input 
                        type="text" 
                        name="accountNumber"
                        value={formData.accountNumber}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        placeholder="Account number"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">Account Type</label>
                      <select 
                        name="accountType"
                        value={formData.accountType}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="checking">Checking</option>
                        <option value="savings">Savings</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Credit Card Fields */}
                {paymentType === 'card' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">Card Number</label>
                      <input 
                        type="text" 
                        name="cardNumber"
                        value={formatCardNumber(formData.cardNumber)}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '');
                          if (value.length <= 16) {
                            setFormData(prev => ({ ...prev, cardNumber: value }));
                          }
                        }}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">Expiration</label>
                        <input 
                          type="text" 
                          name="expiry"
                          value={formData.expiry}
                          onChange={(e) => {
                            let value = e.target.value.replace(/\D/g, '');
                            if (value.length > 2) {
                              value = value.slice(0, 2) + '/' + value.slice(2, 4);
                            }
                            if (value.length <= 5) {
                              setFormData(prev => ({ ...prev, expiry: value }));
                            }
                          }}
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                          placeholder="MM/YY"
                          maxLength={5}
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">Security Code</label>
                        <input 
                          type="text" 
                          name="cvv"
                          value={formData.cvv}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, '');
                            if (value.length <= 4) {
                              setFormData(prev => ({ ...prev, cvv: value }));
                            }
                          }}
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                          placeholder="CVC"
                          maxLength={4}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">Name on Card</label>
                      <input 
                        type="text" 
                        name="nameOnCard"
                        value={formData.nameOnCard}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        placeholder="Full name"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
                  >
                    Add Payment Method
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentMethod;
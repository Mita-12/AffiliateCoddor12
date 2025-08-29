// Withdraw.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'; // Removed ArrowUpDown from here
import { DollarSign, CreditCard, Loader2, ArrowLeft, Plus, ArrowUpDown } from 'lucide-react'; // Added ArrowUpDown here
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import axios from 'axios';
// Update this import line

const Withdraw = () => {
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('');
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [isAddingMethod, setIsAddingMethod] = useState(false);
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [payoutMethods, setPayoutMethods] = useState([]);
  const [newMethodType, setNewMethodType] = useState('paypal');
  const [newMethodDetails, setNewMethodDetails] = useState('');
  const [showAddMethodForm, setShowAddMethodForm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const userId = localStorage.getItem('userId');

        if (!token || !userId) {
          navigate('/affiliate/login');
          return;
        }

        const [walletRes, methodsRes] = await Promise.all([
          axios.get('http://localhost:3000/api/affiliate/wallet/balance', {
            headers: { Authorization: `Bearer ${token}` },
            params: { userId }
          }),
          axios.get('http://localhost:3000/api/affiliate/wallet/methods', {
            headers: { Authorization: `Bearer ${token}` },
            params: { userId }
          })
        ]);

        setWallet(walletRes.data.wallet);
        setPayoutMethods(methodsRes.data.methods || []);
        if (methodsRes.data.methods.length > 0) {
          setSelectedMethod(methodsRes.data.methods[0].id);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleWithdraw = async () => {
    if (!withdrawAmount || !selectedMethod) {
      toast.error('Please enter amount and select payment method');
      return;
    }

    const amount = parseFloat(withdrawAmount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    if (!wallet || amount > wallet.balance) {
      toast.error('Insufficient balance');
      return;
    }

    setIsWithdrawing(true);
    try {
      const token = localStorage.getItem('token');
      const userId = localStorage.getItem('userId');

      const response = await axios.post(
        'http://localhost:3000/api/affiliate/wallet/withdraw',
        {
          amount: amount,
          methodId: selectedMethod
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          params: { userId }
        }
      );

      if (response.data.success) {
        toast.success(`Withdrawal request of $${amount.toFixed(2)} submitted successfully!`);
        setWithdrawAmount('');

        // Refresh data
        const [walletRes, methodsRes] = await Promise.all([
          axios.get('http://localhost:3000/api/affiliate/wallet/balance', {
            headers: { Authorization: `Bearer ${token}` },
            params: { userId }
          }),
          axios.get('http://localhost:3000/api/affiliate/wallet/methods', {
            headers: { Authorization: `Bearer ${token}` },
            params: { userId }
          })
        ]);

        setWallet(walletRes.data.wallet);
        setPayoutMethods(methodsRes.data.methods);
      }
    } catch (error) {
      console.error('Withdrawal error:', error);
      toast.error(error.response?.data?.error || error.message || 'Withdrawal failed');
    } finally {
      setIsWithdrawing(false);
    }
  };

  const handleAddMethod = async () => {
    if (!newMethodDetails) {
      toast.error('Please enter payment method details');
      return;
    }

    setIsAddingMethod(true);
    try {
      const token = localStorage.getItem('token');
      const userId = localStorage.getItem('userId');

      const response = await axios.post(
        'http://localhost:3000/api/affiliate/wallet/methods',
        {
          type: newMethodType,
          details: newMethodDetails
        },
        {
          headers: { Authorization: `Bearer ${token}` },
          params: { userId }
        }
      );

      if (response.data.success) {
        toast.success(response.data.message || 'Payment method added successfully!');
        setShowAddMethodForm(false);
        setNewMethodDetails('');
        // Refresh payment methods
        const methodsResponse = await axios.get('http://localhost:3000/api/affiliate/wallet/methods', {
          headers: { Authorization: `Bearer ${token}` },
          params: { userId }
        });
        setPayoutMethods(methodsResponse.data.methods);
        if (methodsResponse.data.methods.length > 0) {
          setSelectedMethod(methodsResponse.data.methods[methodsResponse.data.methods.length - 1].id);
        }
      } else {
        toast.error(response.data.error || 'Failed to add payment method');
      }
    } catch (error) {
      console.error('Add method error:', error);
      toast.error(error.response?.data?.error || 'Failed to add payment method');
    } finally {
      setIsAddingMethod(false);
    }
  };

  const handleMakePrimary = async (methodId) => {
    try {
      const token = localStorage.getItem('token');
      const userId = localStorage.getItem('userId');

      const response = await axios.put(
        'http://localhost:3000/api/affiliate/wallet/methods/primary',
        { userId, methodId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        toast.success('Primary payment method updated!');
        // Refresh payment methods
        const methodsResponse = await axios.get('http://localhost:3000/api/affiliate/wallet/methods', {
          headers: { Authorization: `Bearer ${token}` },
          params: { userId }
        });
        setPayoutMethods(methodsResponse.data.methods);
      } else {
        toast.error(response.data.error || 'Failed to update payment method');
      }
    } catch (error) {
      console.error('Make primary error:', error);
      toast.error(error.response?.data?.error || 'Failed to update payment method');
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6 flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 ml-55">
      
      <Button
        variant="ghost"
        onClick={() => navigate('/affiliate/wallet')}
        className="mb-4"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Wallet
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Withdraw Funds Card */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowUpDown className="w-5 h-5 text-blue-600" />
              <span>Withdraw Funds</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                <Input
                  type="number"
                  placeholder="0.00"
                  className="pl-8 bg-gray-50"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  min="0"
                  step="0.01"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Available: ${wallet.balance}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
              <Select onValueChange={setSelectedMethod} value={selectedMethod}>
                <SelectTrigger className="bg-gray-50">
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  {payoutMethods.map((method) => (
                    <SelectItem key={method.id} value={method.id}>
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4" />
                        <span>{method.type}</span>
                        {method.isPrimary && (
                          <Badge variant="outline" className="text-xs">
                            Primary
                          </Badge>
                        )}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900"
              onClick={handleWithdraw}
              disabled={isWithdrawing || !withdrawAmount || !selectedMethod}
            >
              {isWithdrawing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                'Request Withdrawal'
              )}
            </Button>
          </CardContent>
          <CardFooter className="text-xs text-gray-500">
            Withdrawals typically process within 3-5 business days
          </CardFooter>
        </Card>

        {/* Payment Methods Card */}
        <Card className="shadow-sm">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-purple-600" />
                <span>Payment Methods</span>
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAddMethodForm(!showAddMethodForm)}
                disabled={isAddingMethod}
              >
                {isAddingMethod ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    {showAddMethodForm ? 'Cancel' : 'Add Method'}
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {showAddMethodForm && (
              <div className="mb-6 space-y-4 p-4 border rounded-lg bg-gray-50">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Method Type</label>
                  <Select onValueChange={setNewMethodType} value={newMethodType}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select method type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="paypal">PayPal</SelectItem>
                      <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                      <SelectItem value="crypto">Crypto Wallet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {newMethodType === 'paypal' ? 'PayPal Email' :
                      newMethodType === 'bank_transfer' ? 'Bank Account Details' :
                        'Crypto Wallet Address'}
                  </label>
                  <Input
                    type="text"
                    placeholder={
                      newMethodType === 'paypal' ? 'email@example.com' :
                        newMethodType === 'bank_transfer' ? 'Account number, routing, etc.' :
                          '0x... or bc1...'
                    }
                    className="bg-white"
                    value={newMethodDetails}
                    onChange={(e) => setNewMethodDetails(e.target.value)}
                  />
                </div>
                <Button
                  className="w-full"
                  onClick={handleAddMethod}
                  disabled={isAddingMethod || !newMethodDetails}
                >
                  {isAddingMethod ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    'Add Payment Method'
                  )}
                </Button>
              </div>
            )}

            <div className="space-y-4">
              {payoutMethods.length > 0 ? (
                payoutMethods.map((method) => (
                  <div
                    key={method.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-blue-100 text-blue-600">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium">
                          {method.type === 'paypal' ? 'PayPal' :
                            method.type === 'bank_transfer' ? 'Bank Transfer' :
                              'Crypto Wallet'}
                        </p>
                        <p className="text-sm text-gray-500">{method.details}</p>
                      </div>
                    </div>
                    {method.isPrimary ? (
                      <Badge variant="default">Primary</Badge>
                    ) : (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleMakePrimary(method.id)}
                      >
                        Make Primary
                      </Button>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-gray-500">
                  No payment methods added yet
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Withdraw;
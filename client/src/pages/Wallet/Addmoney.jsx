import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DollarSign, Loader2, ArrowLeft, CreditCard, Plus, ArrowUpDown } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { Badge } from '@/components/ui/badge';

const AddMoney = () => {
    const [amount, setAmount] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [payoutMethods, setPayoutMethods] = useState([]);
    const [selectedMethod, setSelectedMethod] = useState('');
    const [isAddingMethod, setIsAddingMethod] = useState(false);
    const [showAddMethodForm, setShowAddMethodForm] = useState(false);
    const [newMethodType, setNewMethodType] = useState('paypal');
    const [newMethodDetails, setNewMethodDetails] = useState('');
    const [wallet, setWallet] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchPaymentMethods = async () => {
            try {
                const token = localStorage.getItem('token');
                const userId = localStorage.getItem('userId');

                const response = await axios.get('http://localhost:3000/api/affiliate/wallet/methods', {
                    headers: { Authorization: `Bearer ${token}` },
                    params: { userId }
                });

                if (response.data.success) {
                    setPayoutMethods(response.data.methods || []);
                    if (response.data.methods.length > 0) {
                        setSelectedMethod(response.data.methods[0].id);
                    }
                }
            } catch (error) {
                console.error('Error fetching payment methods:', error);
                toast.error('Failed to load payment methods');
            }
        };

        fetchPaymentMethods();
    }, []);

    useEffect(() => {
        const fetchWalletData = async () => {
            try {
                setIsLoading(true);
                const token = localStorage.getItem('token');
                const userId = localStorage.getItem('userId');

                if (!token || !userId) {
                    navigate('/affiliate/login');
                    return;
                }

                const [walletRes] = await Promise.all([
                    axios.get('http://localhost:3000/api/affiliate/wallet/balance', {
                        headers: { Authorization: `Bearer ${token}` },
                        params: { userId }
                    }),

                ]);

                setWallet(walletRes.data.wallet);

            } catch (error) {
                console.error('Error fetching wallet data:', error);
                toast.error('Failed to load wallet data');
            } finally {
                setIsLoading(false);
            }
        };

        fetchWalletData();
    }, [navigate]);

    const handleAddMoney = async () => {
        if (!amount) {
            toast.error('Please enter an amount');
            return;
        }

        const numericAmount = parseFloat(amount);
        if (isNaN(numericAmount)) {
            toast.error('Please enter a valid number');
            return;
        }

        if (numericAmount <= 0) {
            toast.error('Amount must be greater than 0');
            return;
        }

        if (!selectedMethod) {
            toast.error('Please select a payment method');
            return;
        }

        setIsLoading(true);
        try {
            const token = localStorage.getItem('token');
            const userId = localStorage.getItem('userId');

            const response = await axios.post(
                'http://localhost:3000/api/affiliate/wallet/deposit',
                {
                    amount: numericAmount,
                    payment_method_id: selectedMethod,
                    userId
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
                toast.success(`$${numericAmount.toFixed(2)} deposit initiated successfully!`);
                navigate('/affiliate/wallet');
            } else {
                toast.error(response.data.error || 'Failed to initiate deposit');
            }
        } catch (error) {
            console.error('Deposit error:', error);
            toast.error(error.response?.data?.error || 'Failed to initiate deposit');
        } finally {
            setIsLoading(false);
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
                toast.success('Payment method added successfully!');
                setShowAddMethodForm(false);
                setNewMethodDetails('');
                const methodsResponse = await axios.get('http://localhost:3000/api/affiliate/wallet/methods', {
                    headers: { Authorization: `Bearer ${token}` },
                    params: { userId }
                });
                setPayoutMethods(methodsResponse.data.methods || []);
                if (methodsResponse.data.methods.length > 0) {
                    setSelectedMethod(methodsResponse.data.methods[methodsResponse.data.methods.length - 1].id);
                }
            }
        } catch (error) {
            console.error('Add method error:', error);
            toast.error(error.response?.data?.error || 'Failed to add payment method');
        } finally {
            setIsAddingMethod(false);
        }
    };

    const handleMakePrimary = () => {
        console.log("handel make primary");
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
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <ArrowUpDown className="w-5 h-5 text-blue-600" />
                            <span>Add Money</span>
                        </CardTitle>                </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <h3 className="text-sm font-medium">Amount</h3>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    className="pl-8"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    min="0.01"
                                    step="0.01"
                                />
                            </div>
                            <p className="text-xs text-gray-500">Available: {wallet?.balance}</p>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-sm font-medium">Payment Method</h3>
                            <Select
                                onValueChange={setSelectedMethod}
                                value={selectedMethod}
                                disabled={payoutMethods.length === 0}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder={payoutMethods.length === 0 ? "No methods available" : "Select payment method"} />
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
                            className="w-full bg-green-600 hover:bg-green-700"
                            onClick={handleAddMoney}
                            disabled={isLoading || !amount || !selectedMethod}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                'Add Money'
                            )}
                        </Button>
                    </CardContent>
                    <CardFooter className="text-xs text-gray-500">
                        Deposits typically process within 1-3 business days
                    </CardFooter>
                </Card>

                <Card className="shadow-sm mt-6">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold">Payment Methods</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {payoutMethods.map((method) => (
                            <div key={method.id} className="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                    <p className="font-medium">
                                        {method.type === 'paypal' ? 'PayPal' :
                                            method.type === 'bank_transfer' ? 'Bank Transfer' :
                                                'Crypto Wallet'}
                                    </p>
                                    <p className="text-sm text-gray-500">{method.details}</p>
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
                        ))}

                        {showAddMethodForm ? (
                            <div className="space-y-4 p-4 border rounded-lg bg-gray-50">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Method Type</label>
                                    <Select onValueChange={setNewMethodType} value={newMethodType}>
                                        <SelectTrigger>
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
                                        value={newMethodDetails}
                                        onChange={(e) => setNewMethodDetails(e.target.value)}
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        className="w-full"
                                        onClick={() => setShowAddMethodForm(false)}
                                    >
                                        Cancel
                                    </Button>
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
                                            'Add Method'
                                        )}
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => setShowAddMethodForm(true)}
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                Add Method
                            </Button>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default AddMoney; 

import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useOrder } from '../context/OrderContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { ArrowLeft, CheckCircle, Trash2, ShoppingBag } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { motion, AnimatePresence } from 'motion/react';

export const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, clearCart, getCartTotal } = useOrder();
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    note: '',
  });

  const total = getCartTotal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setShowSuccess(true);
  };

  const handleClose = () => {
    setShowSuccess(false);
    clearCart();
    navigate('/');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-orange-50 flex items-center justify-center py-8">
        <div className="text-center px-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
          >
            <ShoppingBag className="h-24 w-24 mx-auto mb-6 text-gray-300" />
          </motion.div>
          <h2 className="text-3xl mb-3">Korpa je prazna</h2>
          <p className="text-gray-600 mb-8">
            Dodaj neke deserte u svoju korpu da bi mogao da naručiš
          </p>
          <Button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
          >
            Vrati se na početnu
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-orange-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl mb-2">
            Tvoja korpa
          </h1>
          <p className="text-gray-600">Proveri detalje i završi poručivanje</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {cart.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          <div className="flex-1">
                            <h3 className="text-xl mb-1">{item.name}</h3>
                            {item.type === 'premade' ? (
                              <p className="text-sm text-gray-600 mb-2">Gotov desert</p>
                            ) : (
                              <div className="text-sm text-gray-600 space-y-1">
                                <p>Custom desert</p>
                                {item.customOrder?.step1 && (
                                  <p>• Osnova: {item.customOrder.step1.name}</p>
                                )}
                                {item.customOrder?.step2 && (
                                  <p>• Krem: {item.customOrder.step2.name}</p>
                                )}
                                {item.customOrder?.step3 && item.customOrder.step3.length > 0 && (
                                  <p>• Posip: {item.customOrder.step3.map(i => i.name).join(', ')}</p>
                                )}
                                {item.customOrder?.step4 && item.customOrder.step4.length > 0 && (
                                  <p>• Dodaci: {item.customOrder.step4.map(i => i.name).join(', ')}</p>
                                )}
                              </div>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="text-2xl text-pink-600">{item.price} RSD</p>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item.id)}
                        className="ml-4 text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Total Summary for Mobile */}
            <Card className="p-6 bg-gradient-to-br from-pink-100 to-purple-100 lg:hidden">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-600">Ukupno ({cart.length} {cart.length === 1 ? 'stavka' : 'stavke'})</p>
                  <p className="text-3xl text-pink-600">{total} RSD</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar - Order Summary & Form */}
          <div className="lg:col-span-1 space-y-4">
            {/* Summary Card - Desktop Only */}
            <Card className="p-6 bg-gradient-to-br from-pink-100 to-purple-100 sticky top-20 hidden lg:block">
              <h3 className="text-lg mb-4">Pregled</h3>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Stavki:</span>
                  <span>{cart.length}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Ukupno:</span>
                    <span className="text-3xl text-pink-600">{total} RSD</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Contact Form */}
            <Card className="p-6 sticky top-20">
              <h2 className="text-xl mb-4">Podaci za dostavu</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Ime i prezime *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Unesite vaše ime"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Telefon *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="06x xxx xxxx"
                  />
                </div>

                <div>
                  <Label htmlFor="address">Adresa *</Label>
                  <Input
                    id="address"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Ulica i broj"
                  />
                </div>

                <div>
                  <Label htmlFor="note">Napomena</Label>
                  <Textarea
                    id="note"
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    placeholder="Dodatne instrukcije..."
                    rows={3}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-lg py-6"
                >
                  Poruči ({total} RSD)
                </Button>
              </form>
            </Card>
          </div>
        </div>

        <div className="mt-6">
          <Button
            variant="outline"
            onClick={() => navigate('/')}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Nastavi sa kupovinom
          </Button>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl">
              <CheckCircle className="h-8 w-8 text-green-500" />
              Uspešno poručeno!
            </DialogTitle>
          </DialogHeader>
          <div className="text-center py-6">
            <p className="text-lg mb-4">
              Hvala vam na narudžbini!
            </p>
            <p className="text-gray-600 mb-2">
              Vaša narudžbina ({cart.length} {cart.length === 1 ? 'stavka' : 'stavke'}) je primljena i uskoro će biti dostavljena.
            </p>
            <p className="text-2xl text-pink-600 mb-6">
              Ukupno: {total} RSD
            </p>
            <Button 
              onClick={handleClose}
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
            >
              Zatvori
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

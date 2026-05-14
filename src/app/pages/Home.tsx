import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { motion } from 'motion/react';
import { ShoppingCart, Sparkles } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import pancakeHeroImage from '@/imports/image-1.png';
import dessert1 from '@/imports/image-3.png';
import dessert2 from '@/imports/image-2.png';
import dessert3 from '@/imports/image-3.png';
import dessert4 from '@/imports/image-4.png';
import dessert5 from '@/imports/image-5.png';
import dessert6 from '@/imports/image-6.png';

// Premade desserts data
const cheesecakeDesserts = [
  {
    id: 1,
    name: 'PISTACHIO & FRUIT MIX',
    price: 730,
    description: 'Vanila krem, voćni fil, bela čokolada i pistaći',
    image: dessert1
  },
  {
    id: 2,
    name: 'RAFFAELLO CRUNCH',
    price: 730,
    description: 'Mus od bele čokolade, Crunch Raffaello krem, kokos i badem',
    image: dessert2
  },
  {
    id: 3,
    name: 'CAPPUCCINO KITKAT CHEESECAKE',
    price: 730,
    description: 'Cheesecake fil, kapućino krem, bela čokolada i KitKat',
    image: dessert3
  },
  {
    id: 4,
    name: 'DARK CHOCO & CHERRY',
    price: 730,
    description: 'Mus od crne čokolade, višnje, crna čokolada i čoko pločice',
    image: dessert4
  },
  {
    id: 5,
    name: 'SIGNATURE CHEESECAKE STACK',
    price: 730,
    description: 'Cheesecake fil, voćni preliv i mlevena Plazma',
    image: dessert5
  }
];

const pancakeDesserts = [
  {
    id: 6,
    name: 'DULCE DE LECHE & PLAZMA',
    price: 850,
    description: 'Dulce de Leche sos, banana, Plazma mus i bela čokolada',
    image: dessert6
  },
  {
    id: 7,
    name: 'DUBAI GOLD',
    price: 920,
    description: 'Dubai krem (pistać & kadaif), mlečna čokolada',
    image: dessert1,
    special: true
  },
  {
    id: 8,
    name: 'FERRERO ROCHER NUTELLA',
    price: 920,
    description: 'Mus od lešnika, Ferrero krem, Nutella i lešnik',
    image: dessert2
  },
  {
    id: 9,
    name: 'EXOTIC MANGO & LAVENDER',
    price: 920,
    description: 'Vanila fil, Tropiko krem, 100% mango, lavanda i badem',
    image: dessert3
  },
  {
    id: 10,
    name: 'ROYAL DUBAI RASPBERRY',
    price: 950,
    description: 'Dubai palačinke (pistać i kadaif) sa nadevom od maline',
    image: dessert4,
    special: true
  },
  {
    id: 11,
    name: 'THE MOLECULE EXPLOSION',
    price: 1150,
    description: 'Beli/crni mus, karamelizovane smokve, pomorandža, marakuja, karamelizovani lešnik, sladoled u kornetu i jestivo cveće',
    image: dessert5,
    special: true
  }
];

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useOrder();
  const [addedToCart, setAddedToCart] = useState<number | null>(null);

  useEffect(() => {
    const id = location.hash.replace(/^#/, '');
    if (!id) return;
    const scroll = () => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    scroll();
    const t1 = window.setTimeout(scroll, 80);
    const t2 = window.setTimeout(scroll, 220);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [location.hash, location.pathname]);

  const handleAddToCart = (dessert: typeof cheesecakeDesserts[0]) => {
    addToCart({
      id: `premade-${dessert.id}`,
      name: dessert.name,
      price: dessert.price,
      type: 'premade'
    });
    setAddedToCart(dessert.id);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF5F7] via-[#FFF0F3] to-[#FFE8ED] relative overflow-hidden">
      {/* Global Decorative floating elements scattered throughout page */}
      <motion.div
        className="absolute top-[15%] right-[8%] w-16 h-16 rounded-full bg-[#FFB4A9] opacity-25 pointer-events-none"
        animate={{ y: [0, -25, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 6, delay: 0.5 }}
      />
      <motion.div
        className="absolute top-[40%] left-[5%] w-20 h-20 rounded-full bg-[#FFC4BC] opacity-20 pointer-events-none"
        animate={{ y: [0, 20, 0], x: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 7, delay: 1 }}
      />
      <motion.div
        className="absolute top-[65%] right-[12%] w-14 h-14 rounded-full bg-[#FFD4CC] opacity-30 pointer-events-none"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 5.5, delay: 0.8 }}
      />
      <motion.div
        className="absolute top-[25%] left-[15%] w-12 h-12 rounded-full bg-[#FFB4A9] opacity-20 pointer-events-none"
        animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 6.5, delay: 1.5 }}
      />
      <motion.div
        className="absolute top-[80%] left-[20%] w-18 h-18 rounded-full bg-[#E85D75] opacity-15 pointer-events-none"
        animate={{ y: [0, -18, 0] }}
        transition={{ repeat: Infinity, duration: 6, delay: 2 }}
      />
      <motion.div
        className="absolute top-[55%] right-[25%] w-10 h-10 rounded-full bg-[#FFC4BC] opacity-25 pointer-events-none"
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 5, delay: 0.3 }}
      />
      <motion.div
        className="absolute top-[90%] right-[5%] w-16 h-16 rounded-full bg-[#FFD4CC] opacity-20 pointer-events-none"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 7, delay: 1.2 }}
      />
      <motion.div
        className="absolute top-[10%] left-[30%] w-12 h-12 rounded-full bg-[#FFB4A9] opacity-25 pointer-events-none"
        animate={{ y: [0, 18, 0], x: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 6.2, delay: 0.7 }}
      />

      {/* Additional circles */}
      <motion.div
        className="absolute top-[5%] right-[30%] w-24 h-24 rounded-full bg-[#E85D75] opacity-10 pointer-events-none"
        animate={{ y: [0, -20, 0], x: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 8, delay: 0.4 }}
      />
      <motion.div
        className="absolute top-[35%] right-[5%] w-14 h-14 rounded-full bg-[#FFB4A9] opacity-20 pointer-events-none"
        animate={{ y: [0, 25, 0] }}
        transition={{ repeat: Infinity, duration: 6.8, delay: 1.8 }}
      />
      <motion.div
        className="absolute top-[70%] left-[8%] w-16 h-16 rounded-full bg-[#FFC4BC] opacity-15 pointer-events-none"
        animate={{ y: [0, -22, 0], x: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 7.5, delay: 2.2 }}
      />
      <motion.div
        className="absolute top-[48%] left-[35%] w-20 h-20 rounded-full bg-[#FFD4CC] opacity-18 pointer-events-none"
        animate={{ y: [0, 18, 0] }}
        transition={{ repeat: Infinity, duration: 6.3, delay: 0.9 }}
      />
      <motion.div
        className="absolute top-[85%] right-[20%] w-12 h-12 rounded-full bg-[#E85D75] opacity-12 pointer-events-none"
        animate={{ y: [0, -16, 0], x: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 7.2, delay: 1.6 }}
      />
      <motion.div
        className="absolute top-[20%] right-[15%] w-10 h-10 rounded-full bg-[#FFB4A9] opacity-22 pointer-events-none"
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 5.8, delay: 2.5 }}
      />
      <motion.div
        className="absolute top-[60%] right-[35%] w-18 h-18 rounded-full bg-[#FFC4BC] opacity-16 pointer-events-none"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6.6, delay: 1.3 }}
      />
      <motion.div
        className="absolute top-[95%] left-[40%] w-14 h-14 rounded-full bg-[#FFD4CC] opacity-20 pointer-events-none"
        animate={{ y: [0, 12, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 7.8, delay: 0.6 }}
      />
      <motion.div
        className="absolute top-[30%] left-[25%] w-16 h-16 rounded-full bg-[#E85D75] opacity-14 pointer-events-none"
        animate={{ y: [0, -18, 0] }}
        transition={{ repeat: Infinity, duration: 6.4, delay: 2.8 }}
      />
      <motion.div
        className="absolute top-[75%] right-[40%] w-12 h-12 rounded-full bg-[#FFB4A9] opacity-18 pointer-events-none"
        animate={{ y: [0, 22, 0], x: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 5.5, delay: 1.1 }}
      />

      {/* Sprinkles - small decorative elements */}
      <motion.div
        className="absolute top-[12%] left-[18%] w-1.5 h-5 bg-[#E85D75] rounded-full opacity-40 pointer-events-none"
        style={{ transform: 'rotate(25deg)' }}
        animate={{ y: [0, -8, 0], rotate: [25, 35, 25] }}
        transition={{ repeat: Infinity, duration: 4, delay: 0.2 }}
      />
      <motion.div
        className="absolute top-[28%] right-[22%] w-1.5 h-6 bg-[#FFB4A9] rounded-full opacity-45 pointer-events-none"
        style={{ transform: 'rotate(-40deg)' }}
        animate={{ y: [0, 10, 0], rotate: [-40, -30, -40] }}
        transition={{ repeat: Infinity, duration: 4.5, delay: 1.2 }}
      />
      <motion.div
        className="absolute top-[45%] left-[10%] w-1.5 h-5 bg-[#FFC4BC] rounded-full opacity-50 pointer-events-none"
        style={{ transform: 'rotate(60deg)' }}
        animate={{ y: [0, -6, 0], rotate: [60, 70, 60] }}
        transition={{ repeat: Infinity, duration: 3.8, delay: 0.8 }}
      />
      <motion.div
        className="absolute top-[62%] right-[15%] w-2 h-6 bg-[#FFD4CC] rounded-full opacity-40 pointer-events-none"
        style={{ transform: 'rotate(-15deg)' }}
        animate={{ y: [0, 12, 0], rotate: [-15, -5, -15] }}
        transition={{ repeat: Infinity, duration: 5, delay: 1.8 }}
      />
      <motion.div
        className="absolute top-[18%] right-[8%] w-1.5 h-5 bg-[#E85D75] rounded-full opacity-35 pointer-events-none"
        style={{ transform: 'rotate(45deg)' }}
        animate={{ y: [0, -10, 0], rotate: [45, 55, 45] }}
        transition={{ repeat: Infinity, duration: 4.2, delay: 0.5 }}
      />
      <motion.div
        className="absolute top-[72%] left-[28%] w-2 h-6 bg-[#FFB4A9] rounded-full opacity-45 pointer-events-none"
        style={{ transform: 'rotate(-50deg)' }}
        animate={{ y: [0, 8, 0], rotate: [-50, -40, -50] }}
        transition={{ repeat: Infinity, duration: 4.8, delay: 2.1 }}
      />
      <motion.div
        className="absolute top-[38%] right-[30%] w-1.5 h-5 bg-[#FFC4BC] rounded-full opacity-40 pointer-events-none"
        style={{ transform: 'rotate(20deg)' }}
        animate={{ y: [0, -7, 0], rotate: [20, 30, 20] }}
        transition={{ repeat: Infinity, duration: 3.5, delay: 1.5 }}
      />
      <motion.div
        className="absolute top-[52%] left-[22%] w-2 h-5 bg-[#FFD4CC] rounded-full opacity-50 pointer-events-none"
        style={{ transform: 'rotate(-35deg)' }}
        animate={{ y: [0, 11, 0], rotate: [-35, -25, -35] }}
        transition={{ repeat: Infinity, duration: 4.6, delay: 0.9 }}
      />
      <motion.div
        className="absolute top-[82%] right-[18%] w-1.5 h-6 bg-[#E85D75] rounded-full opacity-38 pointer-events-none"
        style={{ transform: 'rotate(55deg)' }}
        animate={{ y: [0, -9, 0], rotate: [55, 65, 55] }}
        transition={{ repeat: Infinity, duration: 4.3, delay: 1.7 }}
      />
      <motion.div
        className="absolute top-[8%] left-[38%] w-2 h-5 bg-[#FFB4A9] rounded-full opacity-42 pointer-events-none"
        style={{ transform: 'rotate(-25deg)' }}
        animate={{ y: [0, 9, 0], rotate: [-25, -15, -25] }}
        transition={{ repeat: Infinity, duration: 4.1, delay: 0.3 }}
      />
      <motion.div
        className="absolute top-[92%] left-[12%] w-1.5 h-6 bg-[#FFC4BC] rounded-full opacity-45 pointer-events-none"
        style={{ transform: 'rotate(35deg)' }}
        animate={{ y: [0, -8, 0], rotate: [35, 45, 35] }}
        transition={{ repeat: Infinity, duration: 5.2, delay: 2.3 }}
      />
      <motion.div
        className="absolute top-[42%] right-[8%] w-2 h-5 bg-[#FFD4CC] rounded-full opacity-40 pointer-events-none"
        style={{ transform: 'rotate(-60deg)' }}
        animate={{ y: [0, 10, 0], rotate: [-60, -50, -60] }}
        transition={{ repeat: Infinity, duration: 3.9, delay: 1.4 }}
      />
      <motion.div
        className="absolute top-[68%] left-[35%] w-1.5 h-6 bg-[#E85D75] rounded-full opacity-48 pointer-events-none"
        style={{ transform: 'rotate(15deg)' }}
        animate={{ y: [0, -7, 0], rotate: [15, 25, 15] }}
        transition={{ repeat: Infinity, duration: 4.7, delay: 0.7 }}
      />
      <motion.div
        className="absolute top-[25%] left-[42%] w-2 h-5 bg-[#FFB4A9] rounded-full opacity-43 pointer-events-none"
        style={{ transform: 'rotate(-45deg)' }}
        animate={{ y: [0, 12, 0], rotate: [-45, -35, -45] }}
        transition={{ repeat: Infinity, duration: 4.4, delay: 1.9 }}
      />
      <motion.div
        className="absolute top-[88%] right-[28%] w-1.5 h-5 bg-[#FFC4BC] rounded-full opacity-40 pointer-events-none"
        style={{ transform: 'rotate(50deg)' }}
        animate={{ y: [0, -11, 0], rotate: [50, 60, 50] }}
        transition={{ repeat: Infinity, duration: 5.1, delay: 2.6 }}
      />
      <motion.div
        className="absolute top-[55%] right-[38%] w-2 h-6 bg-[#FFD4CC] rounded-full opacity-46 pointer-events-none"
        style={{ transform: 'rotate(-20deg)' }}
        animate={{ y: [0, 8, 0], rotate: [-20, -10, -20] }}
        transition={{ repeat: Infinity, duration: 3.7, delay: 0.4 }}
      />
      <motion.div
        className="absolute top-[15%] right-[42%] w-1.5 h-5 bg-[#E85D75] rounded-full opacity-44 pointer-events-none"
        style={{ transform: 'rotate(40deg)' }}
        animate={{ y: [0, -10, 0], rotate: [40, 50, 40] }}
        transition={{ repeat: Infinity, duration: 4.9, delay: 1.3 }}
      />
      <motion.div
        className="absolute top-[78%] left-[45%] w-2 h-6 bg-[#FFB4A9] rounded-full opacity-42 pointer-events-none"
        style={{ transform: 'rotate(-55deg)' }}
        animate={{ y: [0, 9, 0], rotate: [-55, -45, -55] }}
        transition={{ repeat: Infinity, duration: 4.5, delay: 2.4 }}
      />
      <motion.div
        className="absolute top-[35%] left-[5%] w-1.5 h-6 bg-[#FFC4BC] rounded-full opacity-47 pointer-events-none"
        style={{ transform: 'rotate(30deg)' }}
        animate={{ y: [0, -8, 0], rotate: [30, 40, 30] }}
        transition={{ repeat: Infinity, duration: 3.6, delay: 0.6 }}
      />
      <motion.div
        className="absolute top-[95%] right-[35%] w-2 h-5 bg-[#FFD4CC] rounded-full opacity-40 pointer-events-none"
        style={{ transform: 'rotate(-30deg)' }}
        animate={{ y: [0, 11, 0], rotate: [-30, -20, -30] }}
        transition={{ repeat: Infinity, duration: 5.3, delay: 2.7 }}
      />
      <motion.div
        className="absolute top-[14%] left-[48%] w-1.5 h-5 bg-[#E85D75] rounded-full opacity-38 pointer-events-none"
        style={{ transform: 'rotate(28deg)' }}
        animate={{ y: [0, -9, 0], rotate: [28, 38, 28] }}
        transition={{ repeat: Infinity, duration: 4.1, delay: 0.9 }}
      />
      <motion.div
        className="absolute top-[32%] right-[12%] w-2 h-6 bg-[#FFB4A9] rounded-full opacity-44 pointer-events-none"
        style={{ transform: 'rotate(-38deg)' }}
        animate={{ y: [0, 10, 0], rotate: [-38, -28, -38] }}
        transition={{ repeat: Infinity, duration: 4.6, delay: 1.4 }}
      />
      <motion.div
        className="absolute top-[50%] left-[14%] w-1.5 h-5 bg-[#FFC4BC] rounded-full opacity-42 pointer-events-none"
        style={{ transform: 'rotate(58deg)' }}
        animate={{ y: [0, -7, 0], rotate: [58, 68, 58] }}
        transition={{ repeat: Infinity, duration: 3.9, delay: 0.5 }}
      />
      <motion.div
        className="absolute top-[67%] right-[19%] w-2 h-6 bg-[#FFD4CC] rounded-full opacity-39 pointer-events-none"
        style={{ transform: 'rotate(-18deg)' }}
        animate={{ y: [0, 11, 0], rotate: [-18, -8, -18] }}
        transition={{ repeat: Infinity, duration: 5.1, delay: 2.0 }}
      />
      <motion.div
        className="absolute top-[21%] right-[5%] w-1.5 h-5 bg-[#E85D75] rounded-full opacity-36 pointer-events-none"
        style={{ transform: 'rotate(42deg)' }}
        animate={{ y: [0, -8, 0], rotate: [42, 52, 42] }}
        transition={{ repeat: Infinity, duration: 4.3, delay: 0.7 }}
      />
      <motion.div
        className="absolute top-[76%] left-[31%] w-2 h-6 bg-[#FFB4A9] rounded-full opacity-43 pointer-events-none"
        style={{ transform: 'rotate(-52deg)' }}
        animate={{ y: [0, 9, 0], rotate: [-52, -42, -52] }}
        transition={{ repeat: Infinity, duration: 4.7, delay: 2.3 }}
      />
      <motion.div
        className="absolute top-[41%] right-[33%] w-1.5 h-5 bg-[#FFC4BC] rounded-full opacity-41 pointer-events-none"
        style={{ transform: 'rotate(22deg)' }}
        animate={{ y: [0, -6, 0], rotate: [22, 32, 22] }}
        transition={{ repeat: Infinity, duration: 3.7, delay: 1.6 }}
      />
      <motion.div
        className="absolute top-[56%] left-[26%] w-2 h-5 bg-[#FFD4CC] rounded-full opacity-48 pointer-events-none"
        style={{ transform: 'rotate(-33deg)' }}
        animate={{ y: [0, 10, 0], rotate: [-33, -23, -33] }}
        transition={{ repeat: Infinity, duration: 4.8, delay: 1.0 }}
      />
      <motion.div
        className="absolute top-[84%] right-[22%] w-1.5 h-6 bg-[#E85D75] rounded-full opacity-37 pointer-events-none"
        style={{ transform: 'rotate(53deg)' }}
        animate={{ y: [0, -10, 0], rotate: [53, 63, 53] }}
        transition={{ repeat: Infinity, duration: 4.4, delay: 1.9 }}
      />
      <motion.div
        className="absolute top-[10%] left-[41%] w-2 h-5 bg-[#FFB4A9] rounded-full opacity-41 pointer-events-none"
        style={{ transform: 'rotate(-27deg)' }}
        animate={{ y: [0, 8, 0], rotate: [-27, -17, -27] }}
        transition={{ repeat: Infinity, duration: 4.2, delay: 0.4 }}
      />
      <motion.div
        className="absolute top-[94%] left-[16%] w-1.5 h-6 bg-[#FFC4BC] rounded-full opacity-44 pointer-events-none"
        style={{ transform: 'rotate(37deg)' }}
        animate={{ y: [0, -7, 0], rotate: [37, 47, 37] }}
        transition={{ repeat: Infinity, duration: 5.4, delay: 2.5 }}
      />
      <motion.div
        className="absolute top-[46%] right-[10%] w-2 h-5 bg-[#FFD4CC] rounded-full opacity-39 pointer-events-none"
        style={{ transform: 'rotate(-58deg)' }}
        animate={{ y: [0, 11, 0], rotate: [-58, -48, -58] }}
        transition={{ repeat: Infinity, duration: 4.0, delay: 1.5 }}
      />
      <motion.div
        className="absolute top-[71%] left-[38%] w-1.5 h-6 bg-[#E85D75] rounded-full opacity-46 pointer-events-none"
        style={{ transform: 'rotate(17deg)' }}
        animate={{ y: [0, -8, 0], rotate: [17, 27, 17] }}
        transition={{ repeat: Infinity, duration: 4.9, delay: 0.8 }}
      />
      <motion.div
        className="absolute top-[27%] left-[44%] w-2 h-5 bg-[#FFB4A9] rounded-full opacity-42 pointer-events-none"
        style={{ transform: 'rotate(-43deg)' }}
        animate={{ y: [0, 10, 0], rotate: [-43, -33, -43] }}
        transition={{ repeat: Infinity, duration: 4.5, delay: 2.1 }}
      />
      <motion.div
        className="absolute top-[90%] right-[31%] w-1.5 h-5 bg-[#FFC4BC] rounded-full opacity-38 pointer-events-none"
        style={{ transform: 'rotate(48deg)' }}
        animate={{ y: [0, -9, 0], rotate: [48, 58, 48] }}
        transition={{ repeat: Infinity, duration: 5.2, delay: 2.8 }}
      />
      <motion.div
        className="absolute top-[58%] right-[41%] w-2 h-6 bg-[#FFD4CC] rounded-full opacity-45 pointer-events-none"
        style={{ transform: 'rotate(-22deg)' }}
        animate={{ y: [0, 9, 0], rotate: [-22, -12, -22] }}
        transition={{ repeat: Infinity, duration: 3.8, delay: 0.6 }}
      />
      <motion.div
        className="absolute top-[17%] right-[45%] w-1.5 h-5 bg-[#E85D75] rounded-full opacity-43 pointer-events-none"
        style={{ transform: 'rotate(38deg)' }}
        animate={{ y: [0, -11, 0], rotate: [38, 48, 38] }}
        transition={{ repeat: Infinity, duration: 5.0, delay: 1.4 }}
      />
      <motion.div
        className="absolute top-[80%] left-[47%] w-2 h-6 bg-[#FFB4A9] rounded-full opacity-41 pointer-events-none"
        style={{ transform: 'rotate(-57deg)' }}
        animate={{ y: [0, 8, 0], rotate: [-57, -47, -57] }}
        transition={{ repeat: Infinity, duration: 4.6, delay: 2.6 }}
      />
      <motion.div
        className="absolute top-[37%] left-[7%] w-1.5 h-6 bg-[#FFC4BC] rounded-full opacity-46 pointer-events-none"
        style={{ transform: 'rotate(32deg)' }}
        animate={{ y: [0, -7, 0], rotate: [32, 42, 32] }}
        transition={{ repeat: Infinity, duration: 3.8, delay: 0.8 }}
      />
      <motion.div
        className="absolute top-[97%] right-[37%] w-2 h-5 bg-[#FFD4CC] rounded-full opacity-39 pointer-events-none"
        style={{ transform: 'rotate(-28deg)' }}
        animate={{ y: [0, 10, 0], rotate: [-28, -18, -28] }}
        transition={{ repeat: Infinity, duration: 5.5, delay: 2.9 }}
      />
      <motion.div
        className="absolute top-[6%] left-[20%] w-1.5 h-5 bg-[#E85D75] rounded-full opacity-40 pointer-events-none"
        style={{ transform: 'rotate(26deg)' }}
        animate={{ y: [0, -8, 0], rotate: [26, 36, 26] }}
        transition={{ repeat: Infinity, duration: 4.1, delay: 0.3 }}
      />
      <motion.div
        className="absolute top-[23%] right-[26%] w-2 h-6 bg-[#FFB4A9] rounded-full opacity-44 pointer-events-none"
        style={{ transform: 'rotate(-41deg)' }}
        animate={{ y: [0, 9, 0], rotate: [-41, -31, -41] }}
        transition={{ repeat: Infinity, duration: 4.7, delay: 1.7 }}
      />
      <motion.div
        className="absolute top-[49%] left-[32%] w-1.5 h-5 bg-[#FFC4BC] rounded-full opacity-42 pointer-events-none"
        style={{ transform: 'rotate(61deg)' }}
        animate={{ y: [0, -6, 0], rotate: [61, 71, 61] }}
        transition={{ repeat: Infinity, duration: 4.0, delay: 1.1 }}
      />
      <motion.div
        className="absolute top-[64%] right-[14%] w-2 h-6 bg-[#FFD4CC] rounded-full opacity-38 pointer-events-none"
        style={{ transform: 'rotate(-16deg)' }}
        animate={{ y: [0, 11, 0], rotate: [-16, -6, -16] }}
        transition={{ repeat: Infinity, duration: 5.3, delay: 2.2 }}
      />
      <motion.div
        className="absolute top-[19%] right-[3%] w-1.5 h-5 bg-[#E85D75] rounded-full opacity-37 pointer-events-none"
        style={{ transform: 'rotate(44deg)' }}
        animate={{ y: [0, -10, 0], rotate: [44, 54, 44] }}
        transition={{ repeat: Infinity, duration: 4.5, delay: 0.9 }}
      />
      <motion.div
        className="absolute top-[74%] left-[29%] w-2 h-6 bg-[#FFB4A9] rounded-full opacity-43 pointer-events-none"
        style={{ transform: 'rotate(-54deg)' }}
        animate={{ y: [0, 8, 0], rotate: [-54, -44, -54] }}
        transition={{ repeat: Infinity, duration: 4.9, delay: 2.4 }}
      />
      <motion.div
        className="absolute top-[39%] right-[36%] w-1.5 h-5 bg-[#FFC4BC] rounded-full opacity-41 pointer-events-none"
        style={{ transform: 'rotate(24deg)' }}
        animate={{ y: [0, -7, 0], rotate: [24, 34, 24] }}
        transition={{ repeat: Infinity, duration: 3.6, delay: 1.3 }}
      />
      <motion.div
        className="absolute top-[54%] left-[24%] w-2 h-5 bg-[#FFD4CC] rounded-full opacity-47 pointer-events-none"
        style={{ transform: 'rotate(-36deg)' }}
        animate={{ y: [0, 9, 0], rotate: [-36, -26, -36] }}
        transition={{ repeat: Infinity, duration: 5.0, delay: 1.2 }}
      />
      <motion.div
        className="absolute top-[86%] right-[24%] w-1.5 h-6 bg-[#E85D75] rounded-full opacity-36 pointer-events-none"
        style={{ transform: 'rotate(51deg)' }}
        animate={{ y: [0, -11, 0], rotate: [51, 61, 51] }}
        transition={{ repeat: Infinity, duration: 4.6, delay: 2.1 }}
      />
      <motion.div
        className="absolute top-[11%] left-[43%] w-2 h-5 bg-[#FFB4A9] rounded-full opacity-40 pointer-events-none"
        style={{ transform: 'rotate(-29deg)' }}
        animate={{ y: [0, 10, 0], rotate: [-29, -19, -29] }}
        transition={{ repeat: Infinity, duration: 4.3, delay: 0.5 }}
      />
      <motion.div
        className="absolute top-[96%] left-[19%] w-1.5 h-6 bg-[#FFC4BC] rounded-full opacity-43 pointer-events-none"
        style={{ transform: 'rotate(39deg)' }}
        animate={{ y: [0, -8, 0], rotate: [39, 49, 39] }}
        transition={{ repeat: Infinity, duration: 5.6, delay: 2.7 }}
      />
      <motion.div
        className="absolute top-[44%] right-[7%] w-2 h-5 bg-[#FFD4CC] rounded-full opacity-38 pointer-events-none"
        style={{ transform: 'rotate(-62deg)' }}
        animate={{ y: [0, 12, 0], rotate: [-62, -52, -62] }}
        transition={{ repeat: Infinity, duration: 4.2, delay: 1.8 }}
      />
      <motion.div
        className="absolute top-[69%] left-[40%] w-1.5 h-6 bg-[#E85D75] rounded-full opacity-45 pointer-events-none"
        style={{ transform: 'rotate(19deg)' }}
        animate={{ y: [0, -9, 0], rotate: [19, 29, 19] }}
        transition={{ repeat: Infinity, duration: 5.1, delay: 1.0 }}
      />
      <motion.div
        className="absolute top-[29%] left-[46%] w-2 h-5 bg-[#FFB4A9] rounded-full opacity-41 pointer-events-none"
        style={{ transform: 'rotate(-46deg)' }}
        animate={{ y: [0, 11, 0], rotate: [-46, -36, -46] }}
        transition={{ repeat: Infinity, duration: 4.7, delay: 2.3 }}
      />
      <motion.div
        className="absolute top-[91%] right-[29%] w-1.5 h-5 bg-[#FFC4BC] rounded-full opacity-39 pointer-events-none"
        style={{ transform: 'rotate(46deg)' }}
        animate={{ y: [0, -10, 0], rotate: [46, 56, 46] }}
        transition={{ repeat: Infinity, duration: 5.4, delay: 3.0 }}
      />
      <motion.div
        className="absolute top-[59%] right-[43%] w-2 h-6 bg-[#FFD4CC] rounded-full opacity-44 pointer-events-none"
        style={{ transform: 'rotate(-24deg)' }}
        animate={{ y: [0, 8, 0], rotate: [-24, -14, -24] }}
        transition={{ repeat: Infinity, duration: 3.9, delay: 0.7 }}
      />
      <motion.div
        className="absolute top-[16%] right-[48%] w-1.5 h-5 bg-[#E85D75] rounded-full opacity-42 pointer-events-none"
        style={{ transform: 'rotate(36deg)' }}
        animate={{ y: [0, -12, 0], rotate: [36, 46, 36] }}
        transition={{ repeat: Infinity, duration: 5.2, delay: 1.6 }}
      />
      <motion.div
        className="absolute top-[81%] left-[49%] w-2 h-6 bg-[#FFB4A9] rounded-full opacity-40 pointer-events-none"
        style={{ transform: 'rotate(-59deg)' }}
        animate={{ y: [0, 9, 0], rotate: [-59, -49, -59] }}
        transition={{ repeat: Infinity, duration: 4.8, delay: 2.8 }}
      />
      <motion.div
        className="absolute top-[36%] left-[9%] w-1.5 h-6 bg-[#FFC4BC] rounded-full opacity-45 pointer-events-none"
        style={{ transform: 'rotate(34deg)' }}
        animate={{ y: [0, -6, 0], rotate: [34, 44, 34] }}
        transition={{ repeat: Infinity, duration: 4.0, delay: 1.0 }}
      />
      <motion.div
        className="absolute top-[98%] right-[39%] w-2 h-5 bg-[#FFD4CC] rounded-full opacity-38 pointer-events-none"
        style={{ transform: 'rotate(-31deg)' }}
        animate={{ y: [0, 11, 0], rotate: [-31, -21, -31] }}
        transition={{ repeat: Infinity, duration: 5.7, delay: 3.1 }}
      />
      <motion.div
        className="absolute top-[4%] left-[15%] w-1.5 h-5 bg-[#E85D75] rounded-full opacity-39 pointer-events-none"
        style={{ transform: 'rotate(29deg)' }}
        animate={{ y: [0, -7, 0], rotate: [29, 39, 29] }}
        transition={{ repeat: Infinity, duration: 4.4, delay: 0.2 }}
      />
      <motion.div
        className="absolute top-[31%] right-[20%] w-2 h-6 bg-[#FFB4A9] rounded-full opacity-43 pointer-events-none"
        style={{ transform: 'rotate(-39deg)' }}
        animate={{ y: [0, 10, 0], rotate: [-39, -29, -39] }}
        transition={{ repeat: Infinity, duration: 4.9, delay: 1.9 }}
      />
      <motion.div
        className="absolute top-[47%] left-[34%] w-1.5 h-5 bg-[#FFC4BC] rounded-full opacity-41 pointer-events-none"
        style={{ transform: 'rotate(63deg)' }}
        animate={{ y: [0, -8, 0], rotate: [63, 73, 63] }}
        transition={{ repeat: Infinity, duration: 4.2, delay: 1.3 }}
      />
      <motion.div
        className="absolute top-[66%] right-[11%] w-2 h-6 bg-[#FFD4CC] rounded-full opacity-37 pointer-events-none"
        style={{ transform: 'rotate(-19deg)' }}
        animate={{ y: [0, 9, 0], rotate: [-19, -9, -19] }}
        transition={{ repeat: Infinity, duration: 5.5, delay: 2.5 }}
      />
      <motion.div
        className="absolute top-[22%] right-[1%] w-1.5 h-5 bg-[#E85D75] rounded-full opacity-36 pointer-events-none"
        style={{ transform: 'rotate(47deg)' }}
        animate={{ y: [0, -11, 0], rotate: [47, 57, 47] }}
        transition={{ repeat: Infinity, duration: 4.7, delay: 1.1 }}
      />
      <motion.div
        className="absolute top-[77%] left-[27%] w-2 h-6 bg-[#FFB4A9] rounded-full opacity-42 pointer-events-none"
        style={{ transform: 'rotate(-56deg)' }}
        animate={{ y: [0, 7, 0], rotate: [-56, -46, -56] }}
        transition={{ repeat: Infinity, duration: 5.1, delay: 2.6 }}
      />
      <motion.div
        className="absolute top-[33%] right-[39%] w-1.5 h-5 bg-[#FFC4BC] rounded-full opacity-40 pointer-events-none"
        style={{ transform: 'rotate(27deg)' }}
        animate={{ y: [0, -9, 0], rotate: [27, 37, 27] }}
        transition={{ repeat: Infinity, duration: 3.7, delay: 1.5 }}
      />
      <motion.div
        className="absolute top-[51%] left-[21%] w-2 h-5 bg-[#FFD4CC] rounded-full opacity-46 pointer-events-none"
        style={{ transform: 'rotate(-39deg)' }}
        animate={{ y: [0, 10, 0], rotate: [-39, -29, -39] }}
        transition={{ repeat: Infinity, duration: 5.2, delay: 1.4 }}
      />
      <motion.div
        className="absolute top-[87%] right-[27%] w-1.5 h-6 bg-[#E85D75] rounded-full opacity-35 pointer-events-none"
        style={{ transform: 'rotate(54deg)' }}
        animate={{ y: [0, -10, 0], rotate: [54, 64, 54] }}
        transition={{ repeat: Infinity, duration: 4.8, delay: 2.3 }}
      />
      <motion.div
        className="absolute top-[13%] left-[45%] w-2 h-5 bg-[#FFB4A9] rounded-full opacity-39 pointer-events-none"
        style={{ transform: 'rotate(-32deg)' }}
        animate={{ y: [0, 11, 0], rotate: [-32, -22, -32] }}
        transition={{ repeat: Infinity, duration: 4.5, delay: 0.6 }}
      />

      {/* Hero Banner */}
      <motion.div
        className="relative min-h-[80vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden py-12 md:py-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Content - Two Column Layout */}
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            {/* Left Side - Text Content */}
            <motion.div
              className="flex-1 text-center lg:text-left w-full"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl mb-4 md:mb-6 text-[#6B3E3E] leading-tight font-bold font-[Dela_Gothic_One]">
                Kreiraj savršenu<br />kombinaciju
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl mb-8 md:mb-10 text-[#8B6B6F] font-light max-w-xl mx-auto lg:mx-0">
                Izaberi osnovu, preliv i dodatke po svojoj želji
              </p>

              {/* Main CTA */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mb-8 md:mb-10"
              >
                <Button
                  size="lg"
                  className="bg-[#E85D75] hover:bg-[#D54D65] text-white px-8 md:px-12 py-5 md:py-6 text-base md:text-lg shadow-xl rounded-full font-semibold"
                  onClick={() => navigate('/korak1')}
                >
                  Započni kreiranje
                </Button>
              </motion.div>

              {/* Category Cloud Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 md:gap-4">
                <motion.button
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                    rotate: [-1, 1, -1, 0],
                    boxShadow: "0 20px 40px rgba(232, 93, 117, 0.3), 0 10px 20px rgba(255, 180, 169, 0.4)"
                  }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => document.getElementById('gotovi-deserti')?.scrollIntoView({ behavior: 'smooth' })}
                  className="relative overflow-hidden bg-gradient-to-br from-[#FFE8ED] via-[#FFF0F3] to-[#FFF5F7] text-[#6B3E3E] px-4 md:px-5 py-2.5 md:py-3 rounded-[2rem] shadow-[0_8px_24px_rgba(232,93,117,0.15),0_4px_12px_rgba(255,180,169,0.2),inset_0_1px_0_rgba(255,255,255,0.8)] border border-[#FFD4CC]/40 font-bold flex items-center gap-2 transition-all backdrop-blur-sm before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/60 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity"
                  style={{
                    backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255, 228, 237, 0.8) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255, 240, 243, 0.8) 0%, transparent 50%)"
                  }}
                >
                  <span className="text-xl md:text-2xl drop-shadow-sm relative z-10">🧇</span>
                  <span className="text-sm md:text-base relative z-10">Wafle</span>
                </motion.button>

                <motion.button
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                    rotate: [-1, 1, -1, 0],
                    boxShadow: "0 20px 40px rgba(232, 93, 117, 0.3), 0 10px 20px rgba(255, 180, 169, 0.4)"
                  }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => document.getElementById('pancake-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="relative overflow-hidden bg-gradient-to-br from-[#FFF5F7] via-[#FFE8ED] to-[#FFF0F3] text-[#6B3E3E] px-4 md:px-5 py-2.5 md:py-3 rounded-[2rem] shadow-[0_8px_24px_rgba(232,93,117,0.15),0_4px_12px_rgba(255,180,169,0.2),inset_0_1px_0_rgba(255,255,255,0.8)] border border-[#FFB4A9]/40 font-bold flex items-center gap-2 transition-all backdrop-blur-sm before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/60 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity"
                  style={{
                    backgroundImage: "radial-gradient(circle at 30% 40%, rgba(255, 180, 169, 0.7) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(255, 196, 188, 0.7) 0%, transparent 50%)"
                  }}
                >
                  <span className="text-xl md:text-2xl drop-shadow-sm relative z-10">🥞</span>
                  <span className="text-sm md:text-base relative z-10">Palačinke</span>
                </motion.button>

                <motion.button
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                    rotate: [-1, 1, -1, 0],
                    boxShadow: "0 20px 40px rgba(232, 93, 117, 0.3), 0 10px 20px rgba(255, 180, 169, 0.4)"
                  }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => document.getElementById('gelato-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="relative overflow-hidden bg-gradient-to-br from-[#FFD4CC] via-[#FFC4BC] to-[#FFE8ED] text-[#6B3E3E] px-4 md:px-5 py-2.5 md:py-3 rounded-[2rem] shadow-[0_8px_24px_rgba(232,93,117,0.15),0_4px_12px_rgba(255,180,169,0.2),inset_0_1px_0_rgba(255,255,255,0.8)] border border-[#E85D75]/40 font-bold flex items-center gap-2 transition-all backdrop-blur-sm before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/60 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity"
                  style={{
                    backgroundImage: "radial-gradient(circle at 40% 30%, rgba(232, 93, 117, 0.5) 0%, transparent 50%), radial-gradient(circle at 60% 70%, rgba(255, 212, 204, 0.8) 0%, transparent 50%)"
                  }}
                >
                  <span className="text-xl md:text-2xl drop-shadow-sm relative z-10">🍨</span>
                  <span className="text-sm md:text-base relative z-10">Gelato</span>
                </motion.button>
              </div>
            </motion.div>

            {/* Right Side - Image */}
            <motion.div
              className="flex-1 relative w-full"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <motion.div
                className="relative w-full max-w-md md:max-w-lg lg:max-w-2xl mx-auto"
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              >
                {/* Background circle decoration */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFD4CC] to-[#FFB4A9] rounded-full blur-3xl opacity-50" />

                {/* Pancake image */}
                <img
                  src={pancakeHeroImage}
                  alt="Delicious pancakes"
                  className="relative w-full h-auto mx-auto drop-shadow-2xl"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Premade Desserts Sections */}
      <div id="gotovi-deserti" className="container mx-auto px-4 py-16 max-w-6xl">
        {/* Cheesecake Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <motion.div
              className="inline-block mb-4"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
            >
              <span className="text-6xl">🧁</span>
            </motion.div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-3 text-[#6B3E3E] font-bold">
              CHEESECAKE & FRUIT GARDEN
            </h2>
            <p className="text-[#8B6B6F] text-sm md:text-base max-w-2xl mx-auto mb-4 font-light">
              Rafinirana kombinacija kremastih cheesecake osnova i svežeg voća
            </p>
          </div>

          <div className="space-y-12 md:space-y-16">
            {cheesecakeDesserts.map((dessert, index) => (
              <motion.div
                key={dessert.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative"
              >
                {/* Mobile: Stacked Card Layout */}
                <div className="md:hidden">
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-[#FFE8ED]/50"
                  >
                    {/* Image Section */}
                    <div className="relative h-64 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FFD4CC] to-[#FFB4A9] opacity-20" />
                      <img
                        src={dessert.image}
                        alt={dessert.name}
                        className="w-full h-full object-cover"
                      />
                      {/* Floating price badge */}
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring" }}
                        className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg"
                      >
                        <span className="text-lg font-bold text-[#E85D75]">{dessert.price} RSD</span>
                      </motion.div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 text-[#6B3E3E]">
                        {dessert.name}
                      </h3>
                      <p className="text-sm text-[#8B6B6F] mb-4 leading-relaxed">
                        {dessert.description}
                      </p>
                      <Button
                        onClick={() => handleAddToCart(dessert)}
                        className={`w-full rounded-full font-semibold py-6 text-base ${
                          addedToCart === dessert.id
                            ? 'bg-green-500 hover:bg-green-600 text-white'
                            : 'bg-[#E85D75] hover:bg-[#D54D65] text-white'
                        }`}
                      >
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        {addedToCart === dessert.id ? 'Dodato!' : 'Dodaj'}
                      </Button>
                    </div>
                  </motion.div>
                </div>

                {/* Desktop: Original Horizontal Layout */}
                <div className={`hidden md:flex flex-col ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center gap-8 md:gap-12`}>
                  {/* Image Side */}
                  <div className="w-full md:w-1/2 relative">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      {/* Pink circle background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FFD4CC] to-[#FFB4A9] rounded-full scale-90 -z-10" />
                      <img
                        src={dessert.image}
                        alt={dessert.name}
                        className="w-full object-contain"
                      />
                    </motion.div>
                  </div>

                  {/* Text Side */}
                  <div className="w-full md:w-1/2 text-center md:text-left">
                    <h3 className="text-2xl md:text-3xl font-bold mb-3 text-[#6B3E3E]">
                      {dessert.name}
                    </h3>
                    <p className="text-sm md:text-base text-[#8B6B6F] mb-4 leading-relaxed font-light">
                      {dessert.description}
                    </p>
                    <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                      <span className="text-3xl text-[#E85D75] font-bold">
                        {dessert.price} RSD
                      </span>
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        onClick={() => handleAddToCart(dessert)}
                        className={`rounded-full font-semibold px-8 py-6 text-base ${
                          addedToCart === dessert.id
                            ? 'bg-green-500 hover:bg-green-600 text-white'
                            : 'bg-[#E85D75] hover:bg-[#D54D65] text-white'
                        }`}
                      >
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        {addedToCart === dessert.id ? 'Dodato u korpu!' : 'Dodaj u korpu'}
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pancakes Section */}
        <motion.div
          id="pancake-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <motion.div
              className="inline-block mb-4"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
            >
              <span className="text-6xl">🥞</span>
            </motion.div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-3 text-[#6B3E3E] font-bold">
              THE FLUFFY ARCHITECTURE
            </h2>
            <p className="text-base text-[#E85D75] mb-2 font-semibold tracking-wide">
              AMERICAN PANCAKES - FLUFFY
            </p>
            <p className="text-sm text-[#8B6B6F] max-w-3xl mx-auto mb-4 font-light leading-relaxed">
              Naše američke palačinke su rezultat precizne formule za savršenu mekoću.
              Svaki "stack" gradimo slojevito, birajući sastojke koji se prožimaju kroz toplu
              teksturu testa, stvarajući vertikalnu simfoniju ukusa.
            </p>
            <Badge className="bg-gradient-to-r from-[#FFB4A9] to-[#E85D75] text-white font-semibold border-0 px-4 py-1 rounded-full">
              EXECUTIVE CHEF'S SELECTION
            </Badge>
          </div>

          <div className="space-y-12 md:space-y-16">
            {pancakeDesserts.map((dessert, index) => (
              <motion.div
                key={dessert.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="relative"
              >
                {/* Mobile: Glass Card with Overlay Text */}
                <div className="md:hidden">
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="relative rounded-[2rem] overflow-hidden shadow-2xl"
                  >
                    {/* Background Image */}
                    <div className="relative h-80">
                      <img
                        src={dessert.image}
                        alt={dessert.name}
                        className="w-full h-full object-cover"
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#6B3E3E]/95 via-[#6B3E3E]/70 to-transparent" />

                      {/* Premium Badge */}
                      {dessert.special && (
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          transition={{ delay: 0.4, type: "spring" }}
                          className="absolute top-4 left-4 bg-gradient-to-r from-[#FFB4A9] to-[#E85D75] text-white font-bold px-3 py-1.5 rounded-full text-xs flex items-center gap-1 shadow-lg"
                        >
                          <Sparkles className="h-3 w-3" />
                          PREMIUM
                        </motion.div>
                      )}

                      {/* Content Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-xl font-bold mb-2">
                          {dessert.name}
                        </h3>
                        <p className="text-sm mb-3 text-white/90 leading-relaxed">
                          {dessert.description}
                        </p>
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-2xl font-bold text-[#FFB4A9]">
                            {dessert.price} RSD
                          </span>
                          <Button
                            onClick={() => handleAddToCart(dessert)}
                            size="sm"
                            className={`rounded-full font-semibold ${
                              addedToCart === dessert.id
                                ? 'bg-green-500 hover:bg-green-600'
                                : 'bg-[#E85D75] hover:bg-[#D54D65]'
                            } text-white`}
                          >
                            <ShoppingCart className="mr-1.5 h-4 w-4" />
                            {addedToCart === dessert.id ? 'Dodato!' : 'Dodaj'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Desktop: Original Layout */}
                <div className={`hidden md:flex flex-col ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center gap-8 md:gap-12 relative`}>
                  {/* Image Side */}
                  <div className="w-full md:w-1/2 relative">
                    {dessert.special && (
                      <Badge className="absolute top-4 right-4 z-10 bg-gradient-to-r from-[#FFB4A9] to-[#E85D75] text-white font-semibold border-0 rounded-full px-3 py-1">
                        <Sparkles className="h-3 w-3 mr-1" />
                        PREMIUM
                      </Badge>
                    )}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      {/* Pink circle background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FFD4CC] to-[#FFB4A9] rounded-full scale-90 -z-10" />
                      <img
                        src={dessert.image}
                        alt={dessert.name}
                        className="w-full object-contain"
                      />
                    </motion.div>
                  </div>

                  {/* Text Side */}
                  <div className="w-full md:w-1/2 text-center md:text-left">
                    <h3 className="text-2xl md:text-3xl font-bold mb-3 text-[#6B3E3E]">
                      {dessert.name}
                    </h3>
                    <p className="text-sm md:text-base text-[#8B6B6F] mb-4 leading-relaxed font-light">
                      {dessert.description}
                    </p>
                    <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                      <span className="text-3xl text-[#E85D75] font-bold">
                        {dessert.price} RSD
                      </span>
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        onClick={() => handleAddToCart(dessert)}
                        className={`rounded-full font-semibold px-8 py-6 text-base ${
                          addedToCart === dessert.id
                            ? 'bg-green-500 hover:bg-green-600 text-white'
                            : 'bg-[#E85D75] hover:bg-[#D54D65] text-white'
                        }`}
                      >
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        {addedToCart === dessert.id ? 'Dodato u korpu!' : 'Dodaj u korpu'}
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Custom Dessert CTA */}
        <motion.div
          id="gelato-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 mb-16"
        >
          <Card className="bg-gradient-to-br from-[#FFF5F7] to-[#FFE8ED] border-0 shadow-xl rounded-3xl overflow-hidden relative">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFB4A9] opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#E85D75] opacity-10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative p-12 text-center">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              >
                <span className="text-6xl inline-block mb-6">🍨</span>
              </motion.div>
              <h3 className="text-3xl md:text-4xl mb-4 text-[#6B3E3E] font-bold">
                Ili kreiraj potpuno svoj desert!
              </h3>
              <p className="text-lg text-[#8B6B6F] mb-8 max-w-2xl mx-auto font-light">
                Izaberi osnovu, krem, posip i dodatke. Napravi desert po svojoj meri.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-[#E85D75] hover:bg-[#D54D65] text-white px-12 py-6 text-lg font-semibold rounded-full shadow-lg"
                  onClick={() => navigate('/korak1')}
                >
                  Kreiraj custom desert
                </Button>
              </motion.div>
            </div>
          </Card>
        </motion.div>

        <section
          id="o-nama"
          className="container mx-auto max-w-6xl scroll-mt-24 px-4 pb-8 pt-4"
          aria-labelledby="o-nama-heading"
        >
          <h2 id="o-nama-heading" className="mb-3 text-center text-2xl font-bold text-[#2D1B1E]">
            O nama
          </h2>
          <p className="mx-auto max-w-2xl text-center text-[#8B6B6F]">
            molekul je food &amp; soul lab — pravimo deserte koji spajaju ukus, teksturu i malo ludila. Izaberi gotovu
            kombinaciju ili složi svoju, korak po korak.
          </p>
          <p className="mt-4 text-center">
            <Link
              to="/o-nama"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#E85D75] underline-offset-2 hover:underline"
            >
              Saznaj više o nama
            </Link>
          </p>
        </section>

        <section
          id="kontakt"
          className="container mx-auto max-w-6xl scroll-mt-24 px-4 pb-20 pt-8"
          aria-labelledby="kontakt-heading"
        >
          <h2 id="kontakt-heading" className="mb-4 text-center text-2xl font-bold text-[#2D1B1E]">
            Kontakt
          </h2>
          <p className="text-center text-[#8B6B6F]">
            Piši nam na{' '}
            <a href="mailto:hello@molekul.rs" className="font-semibold text-[#E85D75] underline-offset-2 hover:underline">
              hello@molekul.rs
            </a>{' '}
            ili na društvenim mrežama — odgovaramo što pre možemo.
          </p>
          <p className="mt-4 text-center">
            <Link
              to="/kontakt"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#E85D75] underline-offset-2 hover:underline"
            >
              Otvori stranicu Kontakt
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
};
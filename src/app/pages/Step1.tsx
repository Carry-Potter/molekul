import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useOrder, MenuItem } from '../context/OrderContext';
import { step1Items } from '../data/menuData';
import { Button } from '../components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Step1: React.FC = () => {
  const navigate = useNavigate();
  const { order, updateOrder } = useOrder();
  const [selected, setSelected] = useState<MenuItem | undefined>(order.step1);
  const [centerItem, setCenterItem] = useState<MenuItem | null>(order.step1 || null);

  const handleSelect = (item: MenuItem) => {
    setSelected(item);
    setCenterItem(item);
    updateOrder('step1', item);
  };

  const handleContinue = () => {
    if (selected) {
      navigate('/korak2');
    }
  };

  // Calculate positions for items in a circle - responsive radius
  const getCirclePosition = (index: number, total: number, radius: number) => {
    const angle = (index * 2 * Math.PI) / total - Math.PI / 2;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  };

  // Responsive radius based on screen size
  const getRadius = () => {
    if (typeof window !== 'undefined') {
      const w = window.innerWidth;
      if (w < 640) return Math.max(110, Math.min(150, (w - 110) / 2));
      if (w < 1024) return 220;
      return 240;
    }
    return 240;
  };

  const [radius, setRadius] = React.useState(getRadius());

  React.useEffect(() => {
    const handleResize = () => setRadius(getRadius());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF5F7] via-[#FFF0F3] to-[#FFE8ED] flex flex-col">
      {/* Fixed Header */}
      <div className="sticky top-14 z-40 border-b bg-white/80 px-4 py-3 backdrop-blur-sm sm:top-16 md:py-4">
        <div className="container mx-auto max-w-7xl">
          {/* Progress */}
          <div className="mb-3 md:mb-4">
            <div className="flex items-center justify-center gap-1.5 md:gap-3">
              <motion.div
                className="relative"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-[#E85D75] to-[#D54D65] text-white flex items-center justify-center font-bold text-xs md:text-lg shadow-lg">
                  1
                </div>
                <motion.div
                  className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#E85D75] to-[#D54D65] opacity-30 blur-md"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <div className="w-8 md:w-24 h-1 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#E85D75] to-[#D54D65]"
                  initial={{ width: 0 }}
                  animate={{ width: selected ? '100%' : '0%' }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center font-bold text-xs md:text-lg">2</div>
              <div className="w-8 md:w-24 h-1 bg-gray-200 rounded-full"></div>
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center font-bold text-xs md:text-lg">3</div>
              <div className="w-8 md:w-24 h-1 bg-gray-200 rounded-full"></div>
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center font-bold text-xs md:text-lg">4</div>
            </div>
          </div>

          {/* Title */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-xl md:text-3xl lg:text-4xl mb-1 text-[#6B3E3E] font-bold">
              Izaberi svoju osnovu
            </h1>
            <p className="text-[#8B6B6F] text-xs md:text-sm lg:text-base">Klikni na proizvod</p>
          </motion.div>
        </div>
      </div>

      {/* Main Content - Scrollable */}
      <div className="flex-1 overflow-hidden py-4 px-4">
        <div className="w-full max-w-7xl mx-auto">
          {/* Circular Selector */}
          <div className="relative flex items-center justify-center min-h-[500px] md:min-h-[600px]" style={{ height: 'auto' }}>
            {/* Center Display */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              <AnimatePresence mode="wait">
                {centerItem ? (
                  <motion.div
                    key={centerItem.id}
                    initial={{ scale: 0, rotate: -180, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0, rotate: 180, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 150, damping: 20 }}
                    className="relative pointer-events-auto"
                  >
                    {/* Glow effect */}
                    <motion.div
                      className="absolute -inset-4 md:-inset-8 bg-gradient-to-r from-[#FFB4A9] to-[#E85D75] rounded-full blur-xl md:blur-3xl opacity-40"
                      animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />

                    {/* Image container */}
                    <div className="relative w-32 h-32 md:w-48 md:h-48 lg:w-52 lg:h-52 rounded-full overflow-hidden shadow-2xl border-4 md:border-6 border-white">
                      <img
                        src={centerItem.image}
                        alt={centerItem.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      {/* Floating price tag */}
                      <motion.div
                        className="absolute top-2 right-2 md:top-4 md:right-4 bg-white rounded-full px-2 py-1 md:px-4 md:py-2 shadow-xl"
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        <p className="text-sm md:text-xl font-bold text-[#E85D75]">
                          {centerItem.price} RSD
                        </p>
                      </motion.div>

                      {/* Selected checkmark */}
                      <motion.div
                        className="absolute top-2 left-2 md:top-4 md:left-4 w-8 h-8 md:w-12 md:h-12 bg-green-500 rounded-full flex items-center justify-center shadow-xl"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                      >
                        <span className="text-white text-lg md:text-2xl">✓</span>
                      </motion.div>
                    </div>

                    {/* Product name */}
                    <motion.div
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-max max-w-[200px] md:max-w-sm z-10"
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <div className="bg-white rounded-xl md:rounded-2xl px-3 py-1.5 md:px-6 md:py-3 shadow-xl border-2 border-white">
                        <h3 className="text-sm md:text-xl text-center text-[#6B3E3E] font-semibold">{centerItem.name}</h3>
                      </div>
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center"
                  >
                    <div className="w-32 h-32 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full border-4 border-dashed border-gray-300 flex items-center justify-center bg-[#7b36367d]">
                      <p className="px-4 text-[#ffffff] text-[20px]">Izaberi osnovu</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Circular orbit items */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              {step1Items.map((item, index) => {
                const position = getCirclePosition(index, step1Items.length, radius);
                const isSelected = selected?.id === item.id;
                const isInCenter = centerItem?.id === item.id;
                // Label goes outward (above for upper-half items, below for lower-half) so it never overlaps the center circle
                const labelAbove = position.y < -10;

                return (
                  <motion.div
                    key={item.id}
                    className="absolute cursor-pointer touch-manipulation"
                    style={{
                      left: '50%',
                      top: '50%',
                    }}
                    initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                    animate={{
                      x: position.x,
                      y: position.y,
                      scale: isInCenter ? 0 : 1,
                      opacity: isInCenter ? 0 : 1,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                      delay: index * 0.1,
                    }}
                    whileHover={{ scale: isInCenter ? 0 : 1.1 }}
                    whileTap={{ scale: isInCenter ? 0 : 0.9 }}
                    onClick={() => handleSelect(item)}
                  >
                    {/* Item circle with label */}
                    <div className={`relative -translate-x-1/2 -translate-y-1/2 flex ${labelAbove ? 'flex-col-reverse' : 'flex-col'} items-center`}>
                      <motion.div
                        className={`w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden shadow-xl border-2 md:border-3 transition-colors ${
                          isSelected ? 'border-green-500' : 'border-white'
                        }`}
                        whileHover={{ borderColor: '#ec4899' }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                      
                      {/* Label below image */}
                      <motion.div
                        className={`${labelAbove ? 'mb-2 md:mb-3' : 'mt-2 md:mt-3'} bg-white/95 backdrop-blur-sm rounded-md md:rounded-lg px-1.5 py-0.5 md:px-2 md:py-1 shadow-md`}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 + 0.5 }}
                      >
                        <p className="text-[10px] md:text-xs text-center max-w-[70px] md:max-w-[90px] text-[#6B3E3E] font-semibold leading-tight">
                          {item.name}
                        </p>
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Decorative circle */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div 
                className="border border-dashed border-pink-200 rounded-full"
                style={{ width: radius * 2, height: radius * 2 }}
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Fixed Footer Navigation */}
      <div className="bg-white/80 backdrop-blur-sm border-t sticky bottom-0 z-50 py-3 md:py-4 px-4 safe-bottom">
        <div className="container mx-auto max-w-4xl">
          <div className="flex justify-between items-center gap-3">
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/')}
              className="gap-2 px-3 md:px-6 h-10 md:h-11"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm md:text-base">Nazad</span>
            </Button>

            <AnimatePresence>
              {selected && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <Button
                    size="lg"
                    onClick={handleContinue}
                    className="gap-2 px-3 md:px-6 h-10 md:h-11 bg-gradient-to-r from-[#E85D75] to-[#D54D65] hover:from-[#D54D65] hover:to-[#E85D75] shadow-lg text-sm md:text-base"
                  >
                    <span>Nastavi</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
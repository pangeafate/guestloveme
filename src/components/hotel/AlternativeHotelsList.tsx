/**
 * AlternativeHotelsList Component - SP_002: Hotel Identification Flow
 *
 * Displays a grid of alternative hotel matches when search is ambiguous.
 * Each hotel card is clickable and features hover effects with neobrutalism styling.
 *
 * @see SP_002_Hotel_Identification_Flow.md - Section 3 (AlternativeHotelsList)
 *
 * Design Specifications:
 * - Grid: 1 column mobile, 2 tablet, 3 desktop
 * - Cards: Clickable with 4px lift hover effect
 * - Bottom button: "None of these - Search again"
 * - Neobrutalism: 2px border, 8px shadow, rounded corners
 *
 * User Flow:
 * 1. User sees 2-5 alternative hotels
 * 2. User clicks a hotel card -> flows to confirmation
 * 3. User clicks "Search again" -> returns to input form
 *
 * @example
 * <AlternativeHotelsList
 *   hotels={alternativeHotels}
 *   onSelectHotel={(hotel) => setSelectedHotel(hotel)}
 *   onRegenerate={() => resetFlow()}
 * />
 */

import { motion } from 'framer-motion';
import { MapPin, ExternalLink, Star } from 'lucide-react';
import { Button } from '@/components/shared/Button';
import type { Hotel } from '@/types/hotel.types';

interface AlternativeHotelsListProps {
  /**
   * Array of hotel options to display (typically 2-5 hotels)
   */
  hotels: Hotel[];

  /**
   * Callback fired when user selects a hotel
   */
  onSelectHotel: (hotel: Hotel) => void;

  /**
   * Callback fired when user wants to search again
   */
  onRegenerate: () => void;
}

export const AlternativeHotelsList = ({
  hotels,
  onSelectHotel,
  onRegenerate,
}: AlternativeHotelsListProps) => {
  /**
   * Container animation with staggered children
   */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  /**
   * Individual hotel card animation
   */
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="w-full px-4 py-12 md:px-8 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-2">
            We found {hotels.length} hotels matching your search
          </h2>
          <p className="text-gray-600">
            Select the correct one:
          </p>
        </motion.div>

        {/* Hotels Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        >
          {hotels.map((hotel) => (
            <motion.button
              key={hotel.id}
              variants={cardVariants}
              whileHover={{
                y: -4,
                transition: { duration: 0.2 },
              }}
              onClick={() => onSelectHotel(hotel)}
              className="text-left bg-white border-2 border-black rounded-base shadow-shadow p-6 transition-all duration-200 hover:shadow-none focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
              aria-label={`Select ${hotel.fullName}`}
            >
              {/* Hotel Icon */}
              <div className="text-3xl mb-3" aria-hidden="true">
                🏨
              </div>

              {/* Hotel Name */}
              <h3 className="font-heading font-bold text-lg mb-2 line-clamp-2">
                {hotel.fullName}
              </h3>

              {/* Address */}
              <div className="flex items-start gap-2 text-sm text-gray-600 mb-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="line-clamp-2">
                  {hotel.address.street}, {hotel.address.city}, {hotel.address.state}
                </span>
              </div>

              {/* Rating (if available) */}
              {hotel.rating && (
                <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
                  <Star className="w-4 h-4 fill-yellow-400 stroke-yellow-400" aria-hidden="true" />
                  <span className="font-medium">{hotel.rating}</span>
                  {hotel.reviewCount && (
                    <span className="text-gray-500">
                      ({hotel.reviewCount} reviews)
                    </span>
                  )}
                </div>
              )}

              {/* Website */}
              <div className="flex items-center gap-2 text-sm text-gray-500 truncate">
                <ExternalLink className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span className="truncate">{hotel.website}</span>
              </div>

              {/* Select Label */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <span className="text-sm font-semibold text-black">
                  Select this hotel →
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Regenerate Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <Button
            variant="secondary"
            size="large"
            onClick={onRegenerate}
            className="inline-flex items-center gap-2"
          >
            <span className="text-lg" aria-hidden="true">↻</span>
            None of these - Search again
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

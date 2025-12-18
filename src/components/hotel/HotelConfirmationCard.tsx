/**
 * HotelConfirmationCard Component - SP_002
 *
 * Displays identified hotel details for user confirmation.
 * Shows hotel name, address, website, rating, and reviews with clear action buttons.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_002_Hotel_Identification_Flow.md
 * @see DESIGN_GUIDELINES.md - Card Component Pattern
 *
 * Design Specifications:
 * - Card with 4px emphasis border
 * - 8px hard shadow
 * - Icons before each detail (using lucide-react)
 * - Two buttons: Primary (confirm) and Secondary (regenerate)
 * - Fade-in animation on mount
 * - Disabled state during loading
 *
 * @example
 * <HotelConfirmationCard
 *   hotel={hotelData}
 *   onConfirm={() => console.log('Confirmed')}
 *   onRegenerate={() => console.log('Regenerate')}
 *   isLoading={false}
 * />
 */

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  MapPin,
  Globe,
  Star,
  MessageCircle,
  Phone,
  Check,
  RotateCcw,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { Hotel } from '@/types/hotel.types';
import { cn } from '@/lib/utils';

interface HotelConfirmationCardProps {
  hotel: Hotel;
  onConfirm: () => void;
  onRegenerate: () => void;
  isLoading?: boolean;
}

export const HotelConfirmationCard: React.FC<HotelConfirmationCardProps> = ({
  hotel,
  onConfirm,
  onRegenerate,
  isLoading = false,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="min-h-screen w-full flex items-center justify-center px-4 py-12 bg-white"
    >
      <div className="w-full max-w-[700px] flex flex-col gap-6">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2">
            Hotel Identified
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            Please confirm this is your hotel
          </p>
        </div>

        {/* Hotel Details Card */}
        <Card emphasis className="p-6 md:p-8">
          {/* Hotel Name */}
          <CardHeader>
            <div className="flex items-start gap-3">
              <Building2 className="w-6 h-6 text-black shrink-0 mt-1" />
              <div className="flex-1">
                <CardTitle className="text-2xl md:text-3xl mb-1">
                  {hotel.fullName || hotel.name}
                </CardTitle>
                {hotel.confidence && (
                  <span
                    className={cn(
                      'inline-flex items-center px-2 py-1 text-xs font-bold uppercase border-2 border-black rounded-base',
                      hotel.confidence === 'high' && 'bg-accent-lime',
                      hotel.confidence === 'medium' && 'bg-accent-blue',
                      hotel.confidence === 'low' && 'bg-accent-pink'
                    )}
                  >
                    {hotel.confidence} confidence
                  </span>
                )}
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {/* Address */}
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-black shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-base font-base">
                  {hotel.address.street}
                  <br />
                  {hotel.address.city}, {hotel.address.state} {hotel.address.zip}
                  <br />
                  {hotel.address.country}
                </p>
              </div>
            </div>

            {/* Website */}
            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-black shrink-0 mt-0.5" />
              <div className="flex-1">
                <a
                  href={hotel.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-base text-black underline hover:no-underline transition-all"
                >
                  {hotel.website}
                </a>
              </div>
            </div>

            {/* Rating & Reviews */}
            {(hotel.rating || hotel.reviewCount) && (
              <div className="flex items-start gap-3">
                <Star className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <div className="flex-1 flex items-center gap-3 flex-wrap">
                  {hotel.rating && (
                    <span className="text-base font-base font-semibold">
                      {hotel.rating.toFixed(1)} stars
                    </span>
                  )}
                  {hotel.reviewCount && (
                    <span className="text-base font-base text-gray-600 flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      {hotel.reviewCount.toLocaleString()} reviews
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Phone (if available) */}
            {hotel.phone && (
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <div className="flex-1">
                  <a
                    href={`tel:${hotel.phone}`}
                    className="text-base font-base text-black hover:underline transition-all"
                  >
                    {hotel.phone}
                  </a>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Confirmation Question */}
        <div className="text-center">
          <p className="text-lg md:text-xl font-heading font-semibold mb-4">
            Is this your hotel?
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row gap-4 w-full">
          {/* Confirm Button */}
          <Button
            variant="primary"
            size="large"
            fullWidth
            onClick={onConfirm}
            disabled={isLoading}
            className="md:flex-1"
          >
            <Check className="w-5 h-5" />
            Yes, this is my hotel
          </Button>

          {/* Regenerate Button */}
          <Button
            variant="secondary"
            size="large"
            fullWidth
            onClick={onRegenerate}
            disabled={isLoading}
            className="md:flex-1"
          >
            <RotateCcw className="w-5 h-5" />
            No, search again
          </Button>
        </div>

        {/* Loading State Indicator */}
        {isLoading && (
          <div className="text-center">
            <p className="text-sm text-gray-600 font-base">Processing...</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

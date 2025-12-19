/**
 * EvaluationTable Usage Examples
 *
 * This file demonstrates how to use the EvaluationTable component
 * with various configurations and use cases.
 */

import React from 'react';
import { EvaluationTable } from './EvaluationTable';
import type { Hotel } from '@/types/hotel.types';
import type { Category } from '@/types/category.types';
import type { Assessment } from '@/types/evaluation.types';
import type { Criterion } from '@/types/criteria.types';

// Example 1: Basic usage with mock data
export const BasicExample: React.FC = () => {
  const hotel: Hotel = {
    id: 'hotel-001',
    name: 'Grand Conference Hotel',
    fullName: 'Grand Conference Hotel & Spa',
    address: {
      street: '123 Main Street',
      city: 'San Francisco',
      state: 'CA',
      zip: '94102',
      country: 'USA',
    },
    website: 'https://grandconference.example.com',
    rating: 4.5,
    reviewCount: 1250,
  };

  const category: Category = {
    id: 'conference-hotel',
    name: 'Conference Hotel',
    description: 'Hotels specialized in hosting conferences and business events',
    confidence: 0.95,
  };

  const criteria: Criterion[] = [
    {
      id: 'facilities-001',
      name: 'Large Conference Rooms',
      description: 'Multiple conference rooms with capacity for 100+ people',
      importance: 'high',
      importanceScore: 9,
      category: 'facilities',
      icon: '🏛️',
    },
    {
      id: 'facilities-002',
      name: 'Breakout Rooms',
      description: 'Smaller rooms for breakout sessions',
      importance: 'medium',
      importanceScore: 7,
      category: 'facilities',
      icon: '🚪',
    },
    {
      id: 'services-001',
      name: 'Catering Services',
      description: 'On-site catering for events',
      importance: 'high',
      importanceScore: 8,
      category: 'services',
      icon: '🍽️',
    },
    {
      id: 'technology-001',
      name: 'AV Equipment',
      description: 'Professional audio-visual equipment',
      importance: 'high',
      importanceScore: 9,
      category: 'technology',
      icon: '🎥',
    },
    {
      id: 'location-001',
      name: 'Airport Proximity',
      description: 'Close to major airport',
      importance: 'medium',
      importanceScore: 6,
      category: 'location',
      icon: '✈️',
    },
  ];

  const assessments: Assessment[] = [
    {
      criterionId: 'facilities-001',
      level: 'great',
      score: 95,
      summary: 'Hotel has 15 conference rooms, with the largest accommodating 500 people',
      evidence: [
        {
          source: 'Hotel Website',
          url: 'https://example.com/conference',
          excerpt: 'Our Grand Ballroom seats up to 500 guests theater-style',
          relevance: 0.95,
        },
      ],
      synthesis: 'Excellent variety of meeting spaces with multiple large rooms.',
    },
    {
      criterionId: 'facilities-002',
      level: 'ok',
      score: 75,
      summary: 'Has 8 breakout rooms with capacity of 20-30 people each',
      evidence: [
        {
          source: 'TripAdvisor Review',
          url: 'https://example.com/review',
          excerpt: 'Good selection of breakout rooms for smaller groups',
          relevance: 0.80,
        },
      ],
      synthesis: 'Adequate breakout space, though could benefit from more variety in sizes.',
    },
    {
      criterionId: 'services-001',
      level: 'great',
      score: 90,
      summary: 'Full-service catering with customizable menus',
      evidence: [
        {
          source: 'Hotel Website',
          url: 'https://example.com/catering',
          excerpt: 'Our award-winning culinary team creates custom menus',
          relevance: 0.92,
        },
      ],
      synthesis: 'Outstanding catering services with flexible options.',
    },
    {
      criterionId: 'technology-001',
      level: 'needs_improvement',
      score: 60,
      summary: 'Basic AV equipment available, but not state-of-the-art',
      evidence: [
        {
          source: 'Event Planner Review',
          url: 'https://example.com/review2',
          excerpt: 'AV equipment works but could use an upgrade',
          relevance: 0.75,
        },
      ],
      synthesis: 'Technology needs upgrading to meet modern conference standards.',
    },
    {
      criterionId: 'location-001',
      level: 'no_evidence',
      score: 0,
      summary: 'No clear information found about airport proximity',
      evidence: [],
      synthesis: 'Unable to find specific distance or shuttle information.',
    },
  ];

  return (
    <EvaluationTable
      hotel={hotel}
      category={category}
      assessments={assessments}
      criteria={criteria}
    />
  );
};

// Example 2: With click handler for viewing details
export const WithClickHandlerExample: React.FC = () => {
  const hotel: Hotel = {
    id: 'hotel-002',
    name: 'Boutique Business Hotel',
    fullName: 'Boutique Business Hotel Downtown',
    address: {
      street: '456 Market Street',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'USA',
    },
    website: 'https://boutiquebusiness.example.com',
  };

  const category: Category = {
    id: 'boutique-hotel',
    name: 'Boutique Hotel',
    description: 'Intimate, design-focused hotels',
    confidence: 0.88,
  };

  const criteria: Criterion[] = [
    {
      id: 'facilities-001',
      name: 'Meeting Rooms',
      description: 'Availability of meeting spaces',
      importance: 'high',
      importanceScore: 8,
      category: 'facilities',
    },
  ];

  const assessments: Assessment[] = [
    {
      criterionId: 'facilities-001',
      level: 'ok',
      score: 72,
      summary: 'Two small meeting rooms with modern design',
      evidence: [
        {
          source: 'Hotel Website',
          url: 'https://example.com/meetings',
          excerpt: 'Stylish meeting spaces for up to 20 people',
          relevance: 0.85,
        },
      ],
      synthesis: 'Limited but well-designed meeting facilities.',
    },
  ];

  const handleViewDetails = (assessment: Assessment) => {
    console.log('View details for:', assessment);
    // Open modal, navigate to detail page, etc.
  };

  return (
    <EvaluationTable
      hotel={hotel}
      category={category}
      assessments={assessments}
      criteria={criteria}
      onViewDetails={handleViewDetails}
    />
  );
};

// Example 3: Empty state (no assessments)
export const EmptyStateExample: React.FC = () => {
  const hotel: Hotel = {
    id: 'hotel-003',
    name: 'New Hotel',
    fullName: 'New Hotel Pending Evaluation',
    address: {
      street: '789 Broadway',
      city: 'Chicago',
      state: 'IL',
      zip: '60601',
      country: 'USA',
    },
    website: 'https://newhotel.example.com',
  };

  const category: Category = {
    id: 'resort',
    name: 'Resort',
    description: 'Leisure and recreation focused properties',
    confidence: 0.90,
  };

  const criteria: Criterion[] = [
    {
      id: 'facilities-001',
      name: 'Pool',
      description: 'Swimming pool facilities',
      importance: 'high',
      importanceScore: 8,
      category: 'facilities',
    },
  ];

  const assessments: Assessment[] = [];

  return (
    <EvaluationTable
      hotel={hotel}
      category={category}
      assessments={assessments}
      criteria={criteria}
    />
  );
};

// Example 4: Integration with EvaluationFlow
export const IntegrationExample: React.FC = () => {
  // This example shows how EvaluationTable is used within EvaluationFlow
  // See EvaluationFlow.tsx lines 287-292 for actual implementation

  const mockHotel: Hotel = {
    id: 'hotel-001',
    name: 'Example Hotel',
    fullName: 'Example Hotel & Conference Center',
    address: {
      street: '100 Example St',
      city: 'Example City',
      state: 'EX',
      zip: '12345',
      country: 'USA',
    },
    website: 'https://example.com',
  };

  const mockCategory: Category = {
    id: 'conference',
    name: 'Conference Hotel',
    description: 'Hotels for conferences',
    confidence: 0.9,
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl md:text-3xl font-heading font-bold text-black text-center">
        Detailed Assessments
      </h2>
      <EvaluationTable
        hotel={mockHotel}
        category={mockCategory}
        assessments={[]}
        criteria={[]}
      />
    </div>
  );
};

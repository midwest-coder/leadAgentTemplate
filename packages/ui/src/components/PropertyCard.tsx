import React from 'react';
import { Property } from "@repo/api";
import { BedDouble, Bath, Square } from 'lucide-react';
// Next.js images handles web optimization natively, but we abstract image tags here for structural NativeWind readiness.

interface PropertyCardProps {
    property: Property;
    onSelect?: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onSelect }) => {
    const imageUrl = property.images && property.images.length > 0 ? property.images[0] : '/placeholder-house.webp';

    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    });

    return (
        <div
            onClick={() => onSelect && onSelect(property)}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border border-slate-100 cursor-pointer flex flex-col h-full"
        >
            <div className="relative aspect-[4/3] w-full bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={imageUrl}
                    alt={property.address}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm capitalize">
                    {property.status}
                </div>
            </div>

            <div className="p-4 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-slate-800 mb-1">
                    {formatter.format(property.price)}
                </h3>
                <p className="text-slate-500 text-sm mb-4 line-clamp-1 flex-grow">
                    {property.address}
                </p>

                <div className="flex items-center justify-between text-slate-500 text-sm border-t border-slate-100 pt-3 mt-auto">
                    <div className="flex items-center gap-1.5">
                        <BedDouble className="w-4 h-4" />
                        <span>{property.bedrooms || '-'}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Bath className="w-4 h-4" />
                        <span>{property.bathrooms || '-'}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Square className="w-4 h-4" />
                        <span>{property.sqft ? property.sqft.toLocaleString() : '-'} sqft</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

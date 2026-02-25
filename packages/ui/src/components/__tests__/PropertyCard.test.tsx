import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { PropertyCard } from '../PropertyCard';
import { Property } from '@repo/api';

const mockProperty: Property = {
    id: 'test_doc_1',
    mls_id: 'MLS_001',
    organization_id: 'org_test',
    address: '456 Main St, Testville',
    price: 750000,
    status: 'active',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2500,
    images: ['https://example.com/mockImage.jpg'],
    agent_notes: [],
    createdAt: { seconds: 1600000000, nanoseconds: 0 } as any,
    updatedAt: { seconds: 1600000000, nanoseconds: 0 } as any,
};

describe('PropertyCard Component', () => {
    it('renders property details correctly', () => {
        render(<PropertyCard property={mockProperty} />);

        // Address
        expect(screen.getByText('456 Main St, Testville')).toBeInTheDocument();

        // Price formatted ($750,000)
        expect(screen.getByText('$750,000')).toBeInTheDocument();

        // Stats
        expect(screen.getByText('4')).toBeInTheDocument(); // Beds
        expect(screen.getByText('3')).toBeInTheDocument(); // Baths
        expect(screen.getByText('2,500 sqft')).toBeInTheDocument();

        // Status
        expect(screen.getByText('active')).toBeInTheDocument();
    });

    it('renders fallback image when none provided', () => {
        const noImageProperty = { ...mockProperty, images: [] };
        render(<PropertyCard property={noImageProperty} />);

        const image = screen.getByRole('img');
        expect(image).toHaveAttribute('src', '/placeholder-house.webp');
    });

    it('matches snapshot', () => {
        const { container } = render(<PropertyCard property={mockProperty} />);
        expect(container).toMatchSnapshot();
    });
});

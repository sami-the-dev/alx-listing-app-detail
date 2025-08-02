import { PROPERTYLISTINGSAMPLE } from "@/constants/index";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import { PropertyProps } from "@/interfaces";
import ReviewSection from "@/components/property/ReviewSection";
import BookingSection from "@/components/property/BookingSection";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;
  const property:PropertyProps | undefined = PROPERTYLISTINGSAMPLE.find((item) => item.id === id);

  if (!property) return <p>Property not found</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <PropertyDetail property={property} />
          <div className="mt-8">
            <ReviewSection reviews={property.reviews} />
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="sticky top-4">
            <BookingSection price={property.price} />
          </div>
        </div>
      </div>
    </div>
  );
}
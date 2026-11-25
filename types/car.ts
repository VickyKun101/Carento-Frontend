

export type CarStatus = "available" | "rented" | "maintenance";
export type TransmissionType = "automatic" | "manual";
export type FuelType = "petrol" | "diesel" | "electric" | "hybrid";

export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  licensePlate: string;
  category: "Sedan" | "SUV" | "Luxury" | "Sports" | "Hatchback";
  pricePerDay: number;
  status: CarStatus;
  transmission: TransmissionType;
  fuelType: FuelType;
  seats: number;
  mileage: number; // in km
  imageUrl: string;
  featured?: boolean;
  createdAt: string;
}

export type CarFormData = Omit<Car, "id" | "createdAt">;
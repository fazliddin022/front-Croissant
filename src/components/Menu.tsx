import { SimpleGrid, Box } from "@chakra-ui/react";
import { products } from "../data/products";
import { ProductCard } from "./ProductCard";
import { useCountry } from "../context/CountryContext";

export const Menu = () => {
  const { country } = useCountry();
  const visibleProducts = products.filter((p) =>
    p.availableIn.includes(country)
  );

  return (
    <Box p={6}>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
        {visibleProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </SimpleGrid>
    </Box>
  );
};

import {
  Box, Image, Heading, Text, Button, VStack, HStack, Checkbox, useToast
} from "@chakra-ui/react";
import { useState } from "react";
import type { Product } from "../data/products";
import { useCountry } from "../context/CountryContext";
import { useCurrencySymbol } from "../context/CountryContext";

type Props = { product: Product };

export const ProductCard = ({ product }: Props) => {
  const { country } = useCountry();
  const currency = useCurrencySymbol(country);
  const toast = useToast();

  const [selectedMods, setSelectedMods] = useState<number[]>([]);

  const toggleModifier = (index: number) => {
    setSelectedMods((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const finalPrice =
    product.basePrice +
    selectedMods.reduce(
      (sum, i) => sum + (product.modifiers?.[i]?.price || 0),
      0
    );

  const handleAdd = () => {
    toast({
      title: `${product.name} added to cart`,
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  return (
    <Box
      as="article"
      role="group"
      borderWidth="1px"
      borderRadius="2xl"
      overflow="hidden"
      _hover={{ shadow: "lg" }}
      tabIndex={0}
    >
      <Image
        src={product.image}
        alt={`Photo of ${product.name}`}
        w="100%"
        h="400px"
        objectFit="cover"
      />
      <VStack p={4} align="stretch">
        <Heading as="h3" size="md">
          {product.name}
        </Heading>
        <Text>{product.description}</Text>

        {product.modifiers && (
          <VStack align="start">
            {product.modifiers.map((mod, i) => (
              <Checkbox
                key={i}
                onChange={() => toggleModifier(i)}
                isChecked={selectedMods.includes(i)}
              >
                {mod.label} (+{mod.price} {currency})
              </Checkbox>
            ))}
          </VStack>
        )}

        <HStack justify="space-between">
          <Text fontWeight="bold">
            {finalPrice.toLocaleString()} {currency}
          </Text>
          <Button colorScheme="teal" onClick={handleAdd}>
            Add to Cart
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
};

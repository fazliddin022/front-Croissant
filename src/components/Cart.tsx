import { Box, Text } from "@chakra-ui/react";

const Cart = () => {
  return (
    <Box as="aside" mt={8}>
      <Text fontSize="lg" tabIndex={0}>
        Cart (Empty)
      </Text>
    </Box>
  );
};

export default Cart;

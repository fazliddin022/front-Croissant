import { Box, Container } from "@chakra-ui/react";
import Header from "../components/Header";
import { Menu } from "../components/Menu";
import Cart from "../components/Cart";

const Home = () => {
  return (
    <Container maxW="1200px" p={4}>
      <Header />
      <Box as="main" mt={6}>
        <Menu />
      </Box>
      <Cart />
    </Container>
  );
};

export default Home;

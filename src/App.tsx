import { Box, Heading } from "@chakra-ui/react";
import { Menu } from "./components/Menu";
import Header from "./components/Header";

export default function App() {
  return (
    <Box>
      <Header />
      <Heading textAlign="center" my={8}>
        🥐 Our Menu
      </Heading>
      <Menu />
    </Box>
  );
}

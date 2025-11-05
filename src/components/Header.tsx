import { Flex, Heading, Spacer } from "@chakra-ui/react";
import CountrySwitcher from "./CountrySwitcher";

const Header = () => {
  return (
    <Flex
      as="header"
      align="center"
      justify="space-between"
      py={4}
      px={6}
      bg="teal.50"
      boxShadow="md"
      role="banner"
    >
      <Heading as="h1" size="md" tabIndex={0}>
        🥐 MR Croissant Café
      </Heading>

      <Spacer />

      <CountrySwitcher />
    </Flex>
  );
};

export default Header;

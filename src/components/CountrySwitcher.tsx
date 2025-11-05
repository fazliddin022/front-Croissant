import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Button,
  VisuallyHidden,
  useToast
} from "@chakra-ui/react";
import { ChevronDownIcon } from "@chakra-ui/icons";
import { useCountry } from "../context/CountryContext";

const countries = ["UZB", "KAZ", "GEO", "UKR", "CHN"] as const;

const CountrySwitcher = () => {
  const { country, setCountry } = useCountry();
  const toast = useToast();

  const handleChange = (selected: typeof countries[number]) => {
    setCountry(selected);
    toast({
      title: `Country changed to ${selected}`,
      status: "info",
      duration: 2000,
      isClosable: true,
    });
  };

  return (
    <Menu>
      <VisuallyHidden>
        <p>Choose your country</p>
      </VisuallyHidden>

      <MenuButton
        as={Button}
        rightIcon={<ChevronDownIcon />}
        aria-label="Select country"
        variant="outline"
      >
        {country}
      </MenuButton>

      <MenuList>
        {countries.map((c) => (
          <MenuItem
            key={c}
            onClick={() => handleChange(c)}
            aria-pressed={country === c}
          >
            {c}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};

export default CountrySwitcher;

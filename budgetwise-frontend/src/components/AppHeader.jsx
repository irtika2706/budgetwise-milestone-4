// AppHeader.jsx - Updated: Removed dark mode toggle, smaller logo, hover underline on Profile
import { Box, Flex, Text, Button } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const MotionBox = motion(Box);
const MotionText = motion(Text);
const MotionButton = motion(Button);

export default function AppHeader({ isAuthenticated }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <MotionBox
      bg="white"
      px={{ base: 4, md: 8 }}
      py={4}
      borderBottom="1px solid"
      borderColor="gray.200"
      boxShadow="sm"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      position="sticky"
      top={0}
      zIndex="banner"
    >
      <Flex align="center" justify="space-between" maxW="1400px" mx="auto">
        {/* Logo - Smaller */}
        <MotionBox
          whileHover={{ scale: 1.05 }}
          cursor="pointer"
          onClick={() => navigate("/dashboard")}
        >
          <Text
            fontSize={{ base: "2xl", md: "2.5xl" }}  // Slightly smaller than before
            fontWeight="extrabold"
            bgGradient="linear(to-r, teal.500, cyan.500)"
            bgClip="text"
            letterSpacing="tight"
          >
            BudgetWise
          </Text>
        </MotionBox>

        {/* Right Side */}
        {isAuthenticated && (
          <Flex align="center" gap={{ base: 4, md: 8 }}>
            {/* Profile with hover underline */}
            <MotionText
              fontWeight="medium"
              color="gray.800"
              cursor="pointer"
              fontSize="lg"
              position="relative"
              _hover={{ color: "teal.500" }}
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/profile")}
            >
              Profile
              <MotionBox
                position="absolute"
                bottom="-4px"
                left="0"
                height="2px"
                bg="teal.500"
                initial={{ width: "0%" }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </MotionText>

            {/* Logout Button */}
            <MotionButton
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              colorScheme="teal"
              variant="solid"
              rounded="full"
              px={6}
              fontWeight="semibold"
              boxShadow="md"
              onClick={handleLogout}
              _hover={{ boxShadow: "lg" }}
            >
              Logout
            </MotionButton>
          </Flex>
        )}
      </Flex>
    </MotionBox>
  );
}
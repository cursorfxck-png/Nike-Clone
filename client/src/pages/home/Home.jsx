import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Flex, Heading, Image, Text, useColorMode, useToast } from "@chakra-ui/react";
import { landingPageAPI, productsAPI } from "../../services/api";
import { setToast } from "../../utils/extraFunctions";
import { Loading } from "../../components/loading/Loading.jsx";
import { Error } from "../../components/loading/Error.jsx";

export const Home = () => {
    const navigate = useNavigate();
    const { colorMode } = useColorMode();
    const toast = useToast();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [sections, setSections] = useState([]);
    const [featuredProducts, setFeaturedProducts] = useState([]);

    useEffect(() => {
        loadLandingContent();
    }, []);

    const loadLandingContent = async () => {
        try {
            setLoading(true);
            // Fetch landing page sections
            const landingData = await landingPageAPI.getAll();
            setSections(landingData);

            // Fetch featured products
            const productsData = await productsAPI.getAll();
            setFeaturedProducts(productsData.slice(0, 6)); // Show first 6 products
        } catch (error) {
            console.error("Error loading landing content:", error);
            setError(true);
            setToast(toast, "Failed to load page content", "error");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loading />;
    if (error) return <Error />;

    return (
        <Box bg={colorMode === "light" ? "white" : "#1a202c"}>
            {/* Hero Section - Default if no custom hero */}
            {sections.length === 0 ? (
                <Flex
                    direction="column"
                    align="center"
                    justify="center"
                    minH="400px"
                    bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                    color="white"
                    textAlign="center"
                    p={8}
                >
                    <Heading size="2xl" mb={4}>
                        Welcome to Astra
                    </Heading>
                    <Text fontSize="xl" mb={8}>
                        Discover premium products crafted for excellence
                    </Text>
                    <Button
                        colorScheme="whiteAlpha"
                        size="lg"
                        onClick={() => navigate("/store")}
                    >
                        Explore Products
                    </Button>
                </Flex>
            ) : (
                /* Render Custom Sections */
                sections.map((section, index) => (
                    <Box
                        key={section.id}
                        minH="300px"
                        p={8}
                        bg={section.background_color || (colorMode === "light" ? "#f7f7f7" : "#2d3748")}
                        color={section.text_color || (colorMode === "light" ? "black" : "white")}
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        flexDirection={index % 2 === 0 ? "row" : "row-reverse"}
                        gap={8}
                        mb={8}
                    >
                        {section.image_url && (
                            <Image
                                src={section.image_url}
                                alt={section.section_name}
                                maxW="400px"
                                borderRadius="md"
                                boxShadow="lg"
                            />
                        )}
                        <Flex direction="column" justifyContent="center" flex={1}>
                            {section.title && (
                                <Heading size="lg" mb={4}>
                                    {section.title}
                                </Heading>
                            )}
                            {section.description && (
                                <Text fontSize="lg" mb={6}>
                                    {section.description}
                                </Text>
                            )}
                            {section.button_text && (
                                <Button
                                    w="fit-content"
                                    colorScheme="blue"
                                    size="lg"
                                    onClick={() => {
                                        if (section.button_link) {
                                            navigate(section.button_link);
                                        } else {
                                            navigate("/store");
                                        }
                                    }}
                                >
                                    {section.button_text}
                                </Button>
                            )}
                        </Flex>
                    </Box>
                ))
            )}

            {/* Featured Products Section */}
            {featuredProducts.length > 0 && (
                <Box p={8} bg={colorMode === "light" ? "white" : "#1a202c"}>
                    <Heading textAlign="center" mb={8} color={colorMode === "light" ? "black" : "white"}>
                        Featured Products
                    </Heading>
                    <Flex
                        wrap="wrap"
                        gap={6}
                        justify="center"
                    >
                        {featuredProducts.map((product) => (
                            <Box
                                key={product.id}
                                w="250px"
                                bg={colorMode === "light" ? "#f7f7f7" : "#2d3748"}
                                borderRadius="md"
                                overflow="hidden"
                                boxShadow="md"
                                cursor="pointer"
                                transition="transform 0.3s"
                                _hover={{ transform: "scale(1.05)" }}
                                onClick={() => navigate("/store")}
                            >
                                {product.image_url && (
                                    <Image
                                        src={product.image_url}
                                        alt={product.name}
                                        w="100%"
                                        h="200px"
                                        objectFit="cover"
                                    />
                                )}
                                <Box p={4}>
                                    <Heading size="sm" mb={2}>
                                        {product.name}
                                    </Heading>
                                    <Text fontSize="sm" mb={2} opacity={0.7}>
                                        {product.category}
                                    </Text>
                                    <Heading size="md" color="blue.500">
                                        ₹{product.price}
                                    </Heading>
                                </Box>
                            </Box>
                        ))}
                    </Flex>
                    <Flex justify="center" mt={8}>
                        <Button
                            colorScheme="blue"
                            size="lg"
                            onClick={() => navigate("/store")}
                        >
                            View All Products
                        </Button>
                    </Flex>
                </Box>
            )}
        </Box>
    );
};

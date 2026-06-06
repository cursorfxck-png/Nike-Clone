import { Box, Button, Flex, Grid, Heading, Input, Textarea, useColorMode, useToast, Select, VStack, HStack } from "@chakra-ui/react";
import { useState, useEffect } from "react";
import { productsAPI, landingPageAPI } from "../../services/api";
import { setToast } from "../../utils/extraFunctions";

export const AdminDashboard = () => {
    const { colorMode } = useColorMode();
    const toast = useToast();
    const [activeTab, setActiveTab] = useState('products');
    const [products, setProducts] = useState([]);
    const [landingPages, setLandingPages] = useState([]);
    const [loading, setLoading] = useState(false);

    // Product Form State
    const [productForm, setProductForm] = useState({
        name: '',
        price: '',
        description: '',
        category: 'shoe',
        image_url: '',
        brand: '',
        color: '',
        size: '',
        stock_quantity: 0
    });

    // Landing Page Form State
    const [landingForm, setLandingForm] = useState({
        section_name: '',
        title: '',
        description: '',
        image_url: '',
        background_color: '#ffffff',
        text_color: '#000000',
        button_text: '',
        button_link: '',
        display_order: 0
    });

    // Load Products
    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const data = await productsAPI.getAll();
            setProducts(data);
        } catch (error) {
            console.error('Error loading products:', error);
            setToast(toast, 'Failed to load products', 'error');
        } finally {
            setLoading(false);
        }
    };

    const loadLandingPages = async () => {
        try {
            setLoading(true);
            const data = await landingPageAPI.getAll();
            setLandingPages(data);
        } catch (error) {
            console.error('Error loading landing pages:', error);
            setToast(toast, 'Failed to load landing pages', 'error');
        } finally {
            setLoading(false);
        }
    };

    // Handle Product Form Change
    const handleProductChange = (e) => {
        const { name, value } = e.target;
        setProductForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle Landing Page Form Change
    const handleLandingChange = (e) => {
        const { name, value } = e.target;
        setLandingForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Create Product
    const handleCreateProduct = async (e) => {
        e.preventDefault();
        try {
            if (!productForm.name || !productForm.price) {
                setToast(toast, 'Please fill all required fields', 'warning');
                return;
            }
            await productsAPI.create(productForm);
            setToast(toast, 'Product created successfully', 'success');
            setProductForm({
                name: '',
                price: '',
                description: '',
                category: 'shoe',
                image_url: '',
                brand: '',
                color: '',
                size: '',
                stock_quantity: 0
            });
            loadProducts();
        } catch (error) {
            console.error('Error creating product:', error);
            setToast(toast, error.message, 'error');
        }
    };

    // Delete Product
    const handleDeleteProduct = async (id) => {
        try {
            await productsAPI.delete(id);
            setToast(toast, 'Product deleted successfully', 'success');
            loadProducts();
        } catch (error) {
            console.error('Error deleting product:', error);
            setToast(toast, error.message, 'error');
        }
    };

    // Create Landing Page Section
    const handleCreateLanding = async (e) => {
        e.preventDefault();
        try {
            if (!landingForm.section_name) {
                setToast(toast, 'Section name is required', 'warning');
                return;
            }
            await landingPageAPI.create(landingForm);
            setToast(toast, 'Landing page section created successfully', 'success');
            setLandingForm({
                section_name: '',
                title: '',
                description: '',
                image_url: '',
                background_color: '#ffffff',
                text_color: '#000000',
                button_text: '',
                button_link: '',
                display_order: 0
            });
            loadLandingPages();
        } catch (error) {
            console.error('Error creating landing page:', error);
            setToast(toast, error.message, 'error');
        }
    };

    // Delete Landing Page
    const handleDeleteLanding = async (id) => {
        try {
            await landingPageAPI.delete(id);
            setToast(toast, 'Landing page section deleted successfully', 'success');
            loadLandingPages();
        } catch (error) {
            console.error('Error deleting landing page:', error);
            setToast(toast, error.message, 'error');
        }
    };

    return (
        <Box p={8} bg={colorMode === 'light' ? 'white' : '#1a202c'} minH="100vh">
            <Heading mb={8} color={colorMode === 'light' ? 'black' : 'white'}>
                Astra Admin Dashboard
            </Heading>

            {/* Tabs */}
            <HStack mb={8} spacing={4}>
                <Button
                    onClick={() => {
                        setActiveTab('products');
                        loadProducts();
                    }}
                    variant={activeTab === 'products' ? 'solid' : 'outline'}
                >
                    Products Management
                </Button>
                <Button
                    onClick={() => {
                        setActiveTab('landing');
                        loadLandingPages();
                    }}
                    variant={activeTab === 'landing' ? 'solid' : 'outline'}
                >
                    Landing Page Editor
                </Button>
            </HStack>

            {/* Products Tab */}
            {activeTab === 'products' && (
                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={8}>
                    {/* Create Product Form */}
                    <Box
                        p={6}
                        bg={colorMode === 'light' ? '#f7f7f7' : '#2d3748'}
                        borderRadius="md"
                    >
                        <Heading size="md" mb={4}>Add New Product</Heading>
                        <VStack spacing={4} as="form" onSubmit={handleCreateProduct}>
                            <Input
                                placeholder="Product Name *"
                                name="name"
                                value={productForm.name}
                                onChange={handleProductChange}
                            />
                            <Input
                                placeholder="Price *"
                                name="price"
                                type="number"
                                step="0.01"
                                value={productForm.price}
                                onChange={handleProductChange}
                            />
                            <Textarea
                                placeholder="Description"
                                name="description"
                                value={productForm.description}
                                onChange={handleProductChange}
                            />
                            <Select
                                name="category"
                                value={productForm.category}
                                onChange={handleProductChange}
                            >
                                <option value="shoe">Shoe</option>
                                <option value="cloth">Cloth</option>
                                <option value="accessory">Accessory</option>
                            </Select>
                            <Input
                                placeholder="Image URL"
                                name="image_url"
                                value={productForm.image_url}
                                onChange={handleProductChange}
                            />
                            <Input
                                placeholder="Brand"
                                name="brand"
                                value={productForm.brand}
                                onChange={handleProductChange}
                            />
                            <Input
                                placeholder="Color"
                                name="color"
                                value={productForm.color}
                                onChange={handleProductChange}
                            />
                            <Input
                                placeholder="Size"
                                name="size"
                                value={productForm.size}
                                onChange={handleProductChange}
                            />
                            <Input
                                placeholder="Stock Quantity"
                                name="stock_quantity"
                                type="number"
                                value={productForm.stock_quantity}
                                onChange={handleProductChange}
                            />
                            <Button type="submit" w="100%" colorScheme="blue">
                                Create Product
                            </Button>
                        </VStack>
                    </Box>

                    {/* Products List */}
                    <Box>
                        <Heading size="md" mb={4}>Products ({products.length})</Heading>
                        <VStack spacing={4} maxH="600px" overflowY="auto">
                            {products.map(product => (
                                <Box
                                    key={product.id}
                                    p={4}
                                    bg={colorMode === 'light' ? '#f7f7f7' : '#2d3748'}
                                    borderRadius="md"
                                    w="100%"
                                >
                                    <Heading size="sm">{product.name}</Heading>
                                    <p>₹{product.price}</p>
                                    <p>{product.category}</p>
                                    <Button
                                        size="sm"
                                        colorScheme="red"
                                        mt={2}
                                        onClick={() => handleDeleteProduct(product.id)}
                                    >
                                        Delete
                                    </Button>
                                </Box>
                            ))}
                        </VStack>
                    </Box>
                </Grid>
            )}

            {/* Landing Page Tab */}
            {activeTab === 'landing' && (
                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={8}>
                    {/* Create Landing Page Form */}
                    <Box
                        p={6}
                        bg={colorMode === 'light' ? '#f7f7f7' : '#2d3748'}
                        borderRadius="md"
                    >
                        <Heading size="md" mb={4}>Add Landing Page Section</Heading>
                        <VStack spacing={4} as="form" onSubmit={handleCreateLanding}>
                            <Input
                                placeholder="Section Name (e.g., hero, featured) *"
                                name="section_name"
                                value={landingForm.section_name}
                                onChange={handleLandingChange}
                            />
                            <Input
                                placeholder="Title"
                                name="title"
                                value={landingForm.title}
                                onChange={handleLandingChange}
                            />
                            <Textarea
                                placeholder="Description"
                                name="description"
                                value={landingForm.description}
                                onChange={handleLandingChange}
                            />
                            <Input
                                placeholder="Image URL"
                                name="image_url"
                                value={landingForm.image_url}
                                onChange={handleLandingChange}
                            />
                            <Input
                                placeholder="Background Color"
                                name="background_color"
                                type="color"
                                value={landingForm.background_color}
                                onChange={handleLandingChange}
                            />
                            <Input
                                placeholder="Text Color"
                                name="text_color"
                                type="color"
                                value={landingForm.text_color}
                                onChange={handleLandingChange}
                            />
                            <Input
                                placeholder="Button Text"
                                name="button_text"
                                value={landingForm.button_text}
                                onChange={handleLandingChange}
                            />
                            <Input
                                placeholder="Button Link"
                                name="button_link"
                                value={landingForm.button_link}
                                onChange={handleLandingChange}
                            />
                            <Input
                                placeholder="Display Order"
                                name="display_order"
                                type="number"
                                value={landingForm.display_order}
                                onChange={handleLandingChange}
                            />
                            <Button type="submit" w="100%" colorScheme="blue">
                                Create Section
                            </Button>
                        </VStack>
                    </Box>

                    {/* Landing Pages List */}
                    <Box>
                        <Heading size="md" mb={4}>Landing Page Sections ({landingPages.length})</Heading>
                        <VStack spacing={4} maxH="600px" overflowY="auto">
                            {landingPages.map(section => (
                                <Box
                                    key={section.id}
                                    p={4}
                                    bg={colorMode === 'light' ? '#f7f7f7' : '#2d3748'}
                                    borderRadius="md"
                                    w="100%"
                                >
                                    <Heading size="sm">{section.section_name}</Heading>
                                    <p>{section.title}</p>
                                    <p>{section.description}</p>
                                    <Button
                                        size="sm"
                                        colorScheme="red"
                                        mt={2}
                                        onClick={() => handleDeleteLanding(section.id)}
                                    >
                                        Delete
                                    </Button>
                                </Box>
                            ))}
                        </VStack>
                    </Box>
                </Grid>
            )}
        </Box>
    );
};

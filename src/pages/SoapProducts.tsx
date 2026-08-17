import React, { useEffect, useState } from 'react';
import SoapHero from '../components/hero/SoapHero';
import SectionHeader from '../components/shared/SectionHeader';
import SustainabilitySection from '../components/soap/SustainabilitySection';
import Button from '../components/ui/Button';
import { ArrowRight, MessageSquare, ShoppingCart, Star, Heart, Eye } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  image: string;
  tagline: string;
  ingredients: string[];
  scent: string;
  suitableFor: string;
  price: string;
  originalPrice: string;
  rating: number;
  reviews: number;
}



const SoapProducts: React.FC = () => {
  // const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  useEffect(() => {
    document.title = 'SOAP 8 Products - Vivekanandar Tuition';
  }, []);

  const products: Product[] = [
   {
  id: 1,
  name: "Multani Soap",
  image: "/images/multani3.png",
  tagline: "Deep Cleansing & Oil Control with Natural Clay",
  ingredients: ["Multani Mitti (Fuller's Earth)", "Neem",],
  scent: "Earthy & Herbal",
  suitableFor: "Oily & Acne-Prone Skin",
  price: "₹60",
  originalPrice: "₹200",
  rating: 4.6,
  reviews: 98
},

    {
  id: 2,
  name: "Papaya Soap",
  image: "/images/papaya2.png",
  tagline: "Brightening & Exfoliating Herbal Soap",
  ingredients: ["Papaya Extract","Vitamin E"],
  scent: "Fruity & Mild",
  suitableFor: "All Skin Types",
  price: "₹60",
  originalPrice: "₹200",
  rating: 4.7,
  reviews: 38,
},

  {
  id: 3,
  name: "Sandalwood Soap",
  image: "/images/sandal3.png",
  tagline: "Soothing, Aromatic & Skin-Balancing Soap",
  ingredients: ["Sandalwood Oil", "Turmeric",],
  scent: "Warm, Woody",
  suitableFor: "Sensitive & Dry Skin",
  price: "₹60",
  originalPrice: "₹200",
  rating: 4.9,
  reviews: 56
},

  {
  id: 4,
  name: "Neem Soap",
  image: "/images/neem.png",
  tagline: "Antibacterial & Clarifying Cleansing Bar",
  ingredients: ["Neem", "Tea Tree Oil", "Coconut Oil"],
  scent: "Medicinal, Earthy",
  suitableFor: "Acne-Prone Skin",
  price: "₹60",
  originalPrice: "₹200",
  rating: 4.7,
  reviews: 89
},
{
  id: 5,
  name: "Kuppaimeni Soap",
  image: "/images/kuppaimeni.png",
  tagline: "Natural Skin Toning & Anti-Itch Remedy",
  ingredients: ["Kuppaimeni Extract", "Aloe Vera", "Glycerin"],
  scent: "Mild Herbal",
  suitableFor: "Sensitive & Itchy Skin",
  price: "₹60",
  originalPrice: "₹200",
  rating: 4.8,
  reviews: 142
},
{
  id: 6,
  name: "Kadalaimavu Soap",
  image: "/images/kadalai.png",
  tagline: "Tan Removal & Skin Brightening Soap",
  ingredients: ["Gram Flour (Besan)", "Turmeric", "Jojoba Oil"],
  scent: "Mild, Nutty",
  suitableFor: "All Skin Types",
  price: "₹60",
  originalPrice: "₹200",
  rating: 4.5,
  reviews: 76
},
{
  id: 7,
  name: "Nalangumavu Soap",
  image: "/images/nalangu.png",
  tagline: "Brightening & Anti-Pigmentation Herbal Soap",
  ingredients: ["Wild Turmeric (Nalangumavu)", "Sandalwood", "Coconut Oil"],
  scent: "Woody, Warm",
  suitableFor: "Mature & Dull Skin",
  price: "₹60",
  originalPrice: "₹200",
  rating: 4.9,
  reviews: 203
},
{
  id: 8,
  name: "Paasipyru Soap",
  image: "images/paasi.png",
  tagline: "Detoxifying & Cooling Herbal Bath Bar",
  ingredients: ["Pasipayaru (Green Gram)", "Tulsi", "Coconut Oil"],
  scent: "Herbal, Earthy",
  suitableFor: "Problematic & Irritated Skin",
  price: "₹60",
  originalPrice: "₹200",
  rating: 4.6,
  reviews: 112
}

  ];

  const addToCart = (product: Product) => {
    const phoneNumber = "919003101223"; 
    const message = encodeURIComponent(`Hello, I'm interested in buying the ${product.name} soap. Please deliver as soon as possible.`);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const SoapProductCard: React.FC<{ product: Product }> = ({ product }) => {
    const isInWishlist = wishlist.includes(product.id);
    
    return (
      <div className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200">
        <div className="relative overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <button 
                onClick={() => toggleWishlist(product.id)}
                className={`p-2 rounded-full backdrop-blur-sm border border-white/30 transition-all duration-200 ${
                  isInWishlist 
                    ? 'bg-red-500 text-white' 
                    : 'bg-white/90 text-gray-700 hover:bg-white'
                }`}
              >
                <Heart size={16} fill={isInWishlist ? 'currentColor' : 'none'} />
              </button>
              <button className="p-2 bg-white/90 rounded-full backdrop-blur-sm border border-white/30 text-gray-700 hover:bg-white transition-all duration-200">
                <Eye size={16} />
              </button>
            </div>
          </div>
          <div className="absolute top-4 left-4">
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              {Math.round(((parseInt(product.originalPrice.slice(1)) - parseInt(product.price.slice(1))) / parseInt(product.originalPrice.slice(1))) * 100)}% OFF
            </span>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium text-gray-700">{product.rating}</span>
            </div>
            <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
            {product.name}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {product.tagline}
          </p>
          <div className="mb-4">
            <div className="flex flex-wrap gap-1 mb-2">
              {product.ingredients.slice(0, 2).map((ingredient, idx) => (
                <span key={idx} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                  {ingredient}
                </span>
              ))}
              {product.ingredients.length > 2 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  +{product.ingredients.length - 2} more
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500">
              <span className="font-medium">Suitable for:</span> {product.suitableFor}
            </p>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl font-bold text-gray-900">{product.price}</span>
            <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
          </div>
          <Button
            variant="primary"
            size="sm"
            icon={<ShoppingCart size={16} />}
            className="w-full py-2 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 hover:bg-blue-700 hover:shadow-lg"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    );
  };


  return (
    <div className="min-h-screen bg-gray-50">
      <SoapHero />
      
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Soap Collections"
            subtitle="Handcrafted with care using the finest natural ingredients to nourish and protect your skin."
          />
          
          {/* Cart section removed because cart state is unused */}
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <SoapProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
       <SustainabilitySection />
      
       <section className="section bg-white">
        <div className="container-custom max-w-7xl">
          <div className="bg-gradient-to-r from-secondary-600 to-secondary-800 rounded-xl p-6 md:p-8 text-white w-full">
            <div className="grid md:grid-cols-2 gap-4 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-3">Looking for Bulk Orders?</h2>
                <p className="text-white/90 text-base mb-5">
                  Our SOAP 8 products are perfect for schools, organizations, and businesses.
                  Get in touch for customized solutions and wholesale pricing.
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Button 
                    variant="accent" 
                    size="sm"
                    icon={<MessageSquare size={16} />}
                  >
                    Partner With Us
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-white text-white hover:bg-white/10"
                    icon={<ArrowRight size={16} />}
                  >
                    Bulk Order
                  </Button>
                </div>
              </div>
              <div className="hidden md:flex justify-end">
                <img 
                  src="/images/soaphero2.png" 
                  alt="Soap collection" 
                  className="rounded-lg shadow-lg w-56 h-56 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SoapProducts;
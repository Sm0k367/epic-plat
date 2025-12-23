import React from 'react'
import { FiShoppingCart, FiStar } from 'react-icons/fi'

const Products = () => {
  const products = [
    {
      id: 1,
      name: 'AI Model Hub Pro',
      price: '$99/month',
      rating: 4.8,
      description: 'Access to premium AI models and advanced features',
      features: ['Unlimited generations', 'Priority support', 'Custom models'],
    },
    {
      id: 2,
      name: 'Creator Bundle',
      price: '$49/month',
      rating: 4.6,
      description: 'Perfect for content creators and designers',
      features: ['Image generation', 'Audio synthesis', 'Batch processing'],
    },
    {
      id: 3,
      name: 'Enterprise Suite',
      price: 'Custom',
      rating: 5.0,
      description: 'Complete solution for large organizations',
      features: ['Dedicated support', 'Custom integration', 'SLA guarantee'],
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 py-12">
      <div className="container-epic">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">AI Development Tools</h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Powerful tools and resources for AI-powered development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="card-epic flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-2xl font-bold">{product.name}</h2>
                <div className="flex items-center gap-1">
                  <FiStar className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold">{product.rating}</span>
                </div>
              </div>

              <p className="text-neutral-600 dark:text-neutral-400 mb-4 flex-1">
                {product.description}
              </p>

              <ul className="space-y-2 mb-6">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm">
                    <span className="w-2 h-2 bg-epic-500 rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-epic-600 dark:text-epic-400">
                  {product.price}
                </span>
                <button className="btn-epic-primary flex items-center gap-2">
                  <FiShoppingCart className="w-5 h-5" />
                  Buy
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Products

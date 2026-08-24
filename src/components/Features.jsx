import react from 'react'
import {Truck, Lock, RotateCcw, Clock} from 'lucide-react'

const features = [
  {icon: Truck, text: 'Free Shipping', subtext: 'On orders over $100'},
  {icon: Lock, text: 'Secure Payment', subtext: '100% protected payments'},
  {icon: RotateCcw, text: 'Easy Returns', subtext: '30-day return policy'},
  {icon: Clock, text: '24/7 Support', subtext: 'Dedicated customer service'},
]

const Features = () => {
  return (
    <div className='bg-gray-100 py-16 px-6 sm:px-6 lg:px-8'>
      <div className='max-w-6xl mx-auto'>
        <div className='grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8'>
          {features.map((feature, index)=>{
            return <div key={index} className='flex items-center justify-center text-center gap-4 sm:text-left'> 
              <feature.icon className='flex-shrink-0 h-10 w-10 text-gray-600' aria-hidden="true" /> 
              <h3 className='text-sm font-semibold text-gray-800'>{feature.text}</h3>
              <p className='mt-1 text-xs text-gray-500'>{feature.subtext}</p>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default Features;
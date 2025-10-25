import { Plant } from '../store/cartSlice';

export const plants: Plant[] = [
  {
    id: '1',
    name: 'Monstera Deliciosa',
    price: 45.99,
    thumbnail: 'https://images.pexels.com/photos/6913594/pexels-photo-6913594.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
    category: 'Indoor',
  },
  {
    id: '2',
    name: 'Snake Plant',
    price: 29.99,
    thumbnail: 'https://images.pexels.com/photos/2123482/pexels-photo-2123482.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
    category: 'Indoor',
  },
  {
    id: '3',
    name: 'Aloe Vera',
    price: 19.99,
    thumbnail: 'https://images.pexels.com/photos/4751274/pexels-photo-4751274.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
    category: 'Succulent',
  },
  {
    id: '4',
    name: 'Jade Plant',
    price: 24.99,
    thumbnail: 'https://images.pexels.com/photos/3076899/pexels-photo-3076899.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
    category: 'Succulent',
  },
  {
    id: '5',
    name: 'Peace Lily',
    price: 34.99,
    thumbnail: 'https://images.pexels.com/photos/6297520/pexels-photo-6297520.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
    category: 'Flowering',
  },
  {
    id: '6',
    name: 'Orchid',
    price: 49.99,
    thumbnail: 'https://images.pexels.com/photos/5825527/pexels-photo-5825527.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
    category: 'Flowering',
  },
];

export const categories = ['Indoor', 'Succulent', 'Flowering'];

import { collection, getDocs, doc, setDoc, writeBatch } from 'firebase/firestore'
import { db } from '../firebase'

export const INITIAL_EXPERTS = [
  {
    id: 'expert-1',
    name: 'Dr. Rajesh Kumar',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop',
    qualification: 'Ph.D. Agriculture Science',
    specialization: 'Rice & Wheat Diseases',
    experience: '15+ years',
    rating: 4.9,
    reviews: 234,
    languages: 'Hindi, English, Punjabi',
    location: 'Punjab',
    fee: '₹500',
    available: true,
    category: 'cereals',
    bio: 'Expert in cereal crop diseases with specialization in rice blast, leaf spot, and blight management. Published researcher with 50+ papers on crop disease management.',
    availability: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Saturday'],
    responseTime: '2 hours average',
    consultations: 1200,
    successRate: 96,
  },
  {
    id: 'expert-2',
    name: 'Ms. Priya Sharma',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=600&fit=crop',
    qualification: 'M.Sc. Plant Pathology',
    specialization: 'Vegetable Diseases',
    experience: '10+ years',
    rating: 4.8,
    reviews: 189,
    languages: 'Hindi, English, Gujarati',
    location: 'Gujarat',
    fee: '₹400',
    available: true,
    category: 'vegetables',
    bio: 'Specialist in greenhouse and open-field vegetable cultivation diseases including tomato late blight and chilli leaf curl virus.',
    availability: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
    responseTime: '1 hour average',
    consultations: 850,
    successRate: 94,
  },
  {
    id: 'expert-3',
    name: 'Mr. Vikram Singh',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop',
    qualification: 'B.Sc. Horticulture',
    specialization: 'Citrus & Fruit Diseases',
    experience: '12+ years',
    rating: 4.7,
    reviews: 156,
    languages: 'Hindi, English, Marathi',
    location: 'Maharashtra',
    fee: '₹450',
    available: true,
    category: 'fruits',
    bio: 'Horticulture advisor specializing in mango malformation, citrus greening, and organic pest barriers for orchards.',
    availability: ['Tuesday', 'Thursday', 'Saturday', 'Sunday'],
    responseTime: '3 hours average',
    consultations: 740,
    successRate: 92,
  },
  {
    id: 'expert-4',
    name: 'Dr. Neha Gupta',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=600&fit=crop',
    qualification: 'Ph.D. Plant Pathology',
    specialization: 'Organic Farming & Bio-Control',
    experience: '8+ years',
    rating: 4.6,
    reviews: 142,
    languages: 'Hindi, English, Bengali',
    location: 'West Bengal',
    fee: '₹350',
    available: false,
    category: 'organic',
    bio: 'Pioneer in organic bio-fungicides and zero-chemical disease interventions for sustainable farming.',
    availability: ['Monday', 'Tuesday', 'Friday'],
    responseTime: '4 hours average',
    consultations: 610,
    successRate: 91,
  },
  {
    id: 'expert-5',
    name: 'Mr. Arjun Desai',
    image: 'https://images.unsplash.com/photo-1500595046891-20b62c0f3b7f?w=600&h=600&fit=crop',
    qualification: 'M.Sc. Entomology',
    specialization: 'Pest Management & IPM',
    experience: '11+ years',
    rating: 4.8,
    reviews: 198,
    languages: 'Hindi, English, Marathi',
    location: 'Karnataka',
    fee: '₹480',
    available: true,
    category: 'pests',
    bio: 'Entomologist with extensive field expertise in fall armyworm control, bollworm eradication, and integrated pest management (IPM).',
    availability: ['Monday', 'Wednesday', 'Thursday', 'Friday'],
    responseTime: '2 hours average',
    consultations: 980,
    successRate: 95,
  },
  {
    id: 'expert-6',
    name: 'Ms. Anjali Singh',
    image: 'https://images.unsplash.com/photo-1534528741775-53a8c3fbd78d?w=600&h=600&fit=crop',
    qualification: 'B.Sc. Agriculture',
    specialization: 'Soil & Nutrient Management',
    experience: '9+ years',
    rating: 4.7,
    reviews: 167,
    languages: 'Hindi, English, Punjabi',
    location: 'Haryana',
    fee: '₹400',
    available: true,
    category: 'soil',
    bio: 'Soil health scientist offering NPK optimization, pH balancing, micro-nutrient deficiency diagnosis, and bio-fertilizer plans.',
    availability: ['Monday', 'Tuesday', 'Wednesday', 'Saturday'],
    responseTime: '1 hour average',
    consultations: 690,
    successRate: 93,
  },
]

export const INITIAL_COMMUNITY_POSTS = [
  {
    id: 'post-1',
    authorName: 'Ramesh Patel',
    authorRole: 'Farmer',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53a8c3fbd78d?w=100&h=100&fit=crop',
    title: 'How to control Early Blight in Tomato crops during rainy season?',
    content: 'My tomato crop is showing brown concentric rings on lower leaves after heavy rains. Looking for effective organic or chemical solutions to stop the spread.',
    category: 'Vegetables',
    tags: ['tomato', 'early-blight', 'fungicide'],
    upvotes: 24,
    upvotedBy: [],
    repliesCount: 3,
    createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
  },
  {
    id: 'post-2',
    authorName: 'Suresh Kumar',
    authorRole: 'Wheat Farmer',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    title: 'Yellowing of Wheat leaf tips in North Punjab region',
    content: 'Has anyone else noticed yellowing at wheat leaf tips this week? Is it nitrogen deficiency or cold shock?',
    category: 'Cereals',
    tags: ['wheat', 'yellowing', 'nitrogen'],
    upvotes: 18,
    upvotedBy: [],
    repliesCount: 5,
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: 'post-3',
    authorName: 'Dr. Rajesh Kumar',
    authorRole: 'Verified Expert',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    title: 'Best Practices for Paddy Nursery Preparation before Monsoon',
    content: 'Key advice for all rice growers: Ensure proper seed treatment with Trichoderma viride and seed bed drainage to prevent root rot.',
    category: 'Expert Tips',
    tags: ['paddy', 'nursery', 'seed-treatment'],
    upvotes: 56,
    upvotedBy: [],
    repliesCount: 8,
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
]

export async function seedFirestoreDatabase(force = false) {
  try {
    const expertsRef = collection(db, 'experts')
    const expertsSnap = await getDocs(expertsRef)

    if (expertsSnap.empty || force) {
      console.log('Seeding initial experts into Firestore...')
      const batch = writeBatch(db)
      INITIAL_EXPERTS.forEach((expert) => {
        const docRef = doc(db, 'experts', expert.id)
        batch.set(docRef, expert, { merge: true })
      })
      await batch.commit()
      console.log('Successfully seeded experts.')
    }

    const postsRef = collection(db, 'communityPosts')
    const postsSnap = await getDocs(postsRef)

    if (postsSnap.empty || force) {
      console.log('Seeding initial community posts into Firestore...')
      const batch = writeBatch(db)
      INITIAL_COMMUNITY_POSTS.forEach((post) => {
        const docRef = doc(db, 'communityPosts', post.id)
        batch.set(docRef, post, { merge: true })
      })
      await batch.commit()
      console.log('Successfully seeded community posts.')
    }

    return { success: true }
  } catch (error) {
    console.error('Error seeding Firestore database:', error)
    return { error }
  }
}
